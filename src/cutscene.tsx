import { useEffect, useMemo, useRef, useState } from "react";
import { Flame } from "./yart";
import { currentStreak, yartKeyOf } from "./yart";
import type { YartState } from "./yart";
import { loadCalendar } from "./calendar";
import { planDayForWeekday } from "./plan";
import { getSettings, motionReduced } from "./settings";
import { hasGesture, holdIdle, loadAudio, play, playBuffer, startMusic } from "./sound";
import type { Music } from "./sound";

/* =====================================================================
   Morning cutscene: plays on the first open of each day at/after 6 AM.
   New versioned key only. Never touches any existing data.
   ===================================================================== */

export const KEY_CUTSCENE = "habits-v2-cutscene";
export const MISSION_START = "2026-12-07"; // Day 1
export const MISSION_DAYS = 365;

export const IDENTITY =
  "I am the type of person who sets goals, makes plans, and follows through with them to the end, whether it works or not, because either way it's a win or a learning experience.";
export const VOW = "I don't go back on my word against the plans I make for my goals.";

const pad = (n: number): string => (n < 10 ? "0" + n : String(n));

export function shouldPlayCutscene(now: Date = new Date()): boolean {
  const st = getSettings();
  if (!st.intro) return false;
  if (now.getHours() < st.introHour) return false;
  try {
    const raw = localStorage.getItem(KEY_CUTSCENE);
    if (!raw) return true;
    const p = JSON.parse(raw);
    return !(p && p.last === yartKeyOf(now));
  } catch {
    return true;
  }
}
export function markCutscene(now: Date = new Date()): void {
  try {
    localStorage.setItem(KEY_CUTSCENE, JSON.stringify({ v: 1, last: yartKeyOf(now) }));
  } catch {
    /* ignore */
  }
}

function localMidnight(key: string): Date {
  const p = key.split("-").map((n) => parseInt(n, 10));
  return new Date(p[0], p[1] - 1, p[2]);
}
export function dayNumber(now: Date = new Date()): number {
  const a = localMidnight(MISSION_START).getTime();
  const b = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.max(1, Math.round((b - a) / 86400000) + 1);
}
export function missionEnd(): string {
  const d = localMidnight(MISSION_START);
  d.setDate(d.getDate() + MISSION_DAYS - 1);
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function fmtTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  return (h % 12 || 12) + ":" + pad(m) + " " + (h >= 12 ? "PM" : "AM");
}

export type Objective = { time: string; title: string };
export function todaysObjectives(now: Date = new Date()): Objective[] {
  let list;
  try {
    const cal = loadCalendar();
    const wd = now.getDay();
    list = wd === 0 || wd === 6 ? cal.weekend : cal.weekday;
  } catch {
    return [];
  }
  const min = (b: any): number => {
    const t = b.time || b.anchor;
    if (t) {
      const [h, m] = String(t).split(":").map(Number);
      return h * 60 + m;
    }
    return b.period === "morning" ? 480 : b.period === "evening" ? 1170 : b.period === "night" ? 1260 : 1439;
  };
  const prio = (b: any): number => {
    const t = (b.label || "").toLowerCase();
    if (/prompt/.test(t)) return 99;
    if (b.habit === "gym") return 0;
    if (/cart unlock|unlock/.test(t)) return 1;
    if (/clock in/.test(t)) return 2;
    if (b.habit === "steps" || /steps/.test(t)) return 3;
    if (/lock the cart|lock the box|set tomorrow/.test(t)) return 4;
    if (/sober|active/.test(t)) return 5;
    return 9;
  };
  const picked = list
    .filter((b) => prio(b) < 9)
    .sort((a, b) => prio(a) - prio(b))
    .slice(0, 4)
    .sort((a, b) => min(a) - min(b));
  const plan = planDayForWeekday(now.getDay());
  return picked.map((b) => ({
    time: b.time ? fmtTime(b.time) : b.period === "morning" ? "Morning" : b.period === "evening" ? "Evening" : b.period === "night" ? "Night" : b.anchor ? fmtTime(b.anchor) : "",
    title: b.habit === "gym" && plan ? "Gym · " + plan.title : b.label,
  }));
}

export function gymStreak(days: Record<string, any>, now: Date = new Date()): number {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const key = (x: Date) => yartKeyOf(x);
  if (!(days[key(d)] && days[key(d)].gym)) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days[key(d)] && days[key(d)].gym && n < 1000) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/* Timeline (ms). Each screen lingers ~1.3-1.8s after its last word / voice line. */
const T = { b2: 2900, b3: 12000, b4: 17500, b5: 23200, b6: 28000, end: 33300 };
const TYPE_START = 3150;
const TYPE_MS = 40;
const HILITE = ["sets goals", "makes plans", "follows through", "to the end"];

/* Narration (ElevenLabs, generated once and shipped as static files). Missing files are skipped. */
const VO_BASE = "./audio/";
const VO: { id: string; at: number; file: string; when?: "streak" }[] = [
  { id: "day", at: 350, file: "vo-day.mp3" },
  { id: "identity", at: TYPE_START, file: "vo-identity.mp3" },
  { id: "vow", at: T.b3 + 250, file: "vo-vow.mp3" },
  { id: "mission", at: T.b4 + 250, file: "vo-mission.mp3" },
  { id: "streak", at: T.b5 + 250, file: "vo-streak.mp3", when: "streak" },
  { id: "objectives", at: T.b6 + 300, file: "vo-objectives.mp3" },
];

function Typed({ text, n, cursor }: { text: string; n: number; cursor: boolean }) {
  const shown = text.slice(0, n);
  const ranges: [number, number][] = HILITE.map((h) => {
    const i = text.indexOf(h);
    return [i, i + h.length] as [number, number];
  }).filter((r) => r[0] >= 0);
  const parts: any[] = [];
  let at = 0;
  const sorted = ranges.sort((a, b) => a[0] - b[0]);
  sorted.forEach(([s, e], i) => {
    if (s > shown.length) return;
    if (s > at) parts.push(<span key={"p" + i}>{shown.slice(at, s)}</span>);
    parts.push(
      <mark key={"m" + i} className="cs-mark">
        {shown.slice(s, Math.min(e, shown.length))}
      </mark>
    );
    at = Math.min(e, shown.length);
  });
  if (at < shown.length) parts.push(<span key="tail">{shown.slice(at)}</span>);
  return (
    <p className="cs-typed" aria-label={text}>
      {parts}
      {cursor ? <i className="cs-cursor" /> : null}
    </p>
  );
}

export function Cutscene(props: { days: Record<string, any>; yart: YartState; replay: boolean; onDone: () => void }) {
  const now = useMemo(() => new Date(), []);
  const reduced = useMemo(() => motionReduced(), []);
  const day = useMemo(() => dayNumber(now), [now]);
  const todayKey = yartKeyOf(now);
  const streak = useMemo(() => currentStreak(props.yart.marks, todayKey), [props.yart, todayKey]);
  const gym = useMemo(() => gymStreak(props.days, now), [props.days, now]);
  const objectives = useMemo(() => todaysObjectives(now), [now]);
  const dateLabel = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  // iOS only allows audio after a tap, so with sound on and no tap yet we show a one-tap gate first.
  // If the browser lets audio start on its own, the gate is skipped.
  const [started, setStarted] = useState(() => !getSettings().sound || hasGesture());
  useEffect(() => {
    if (started) return;
    const id = window.setInterval(() => {
      if (hasGesture()) setStarted(true);
    }, 200);
    return () => window.clearInterval(id);
  }, [started]);
  const [beat, setBeat] = useState(1);
  const [chars, setChars] = useState(0);
  const [canSkip, setCanSkip] = useState(false);
  const [shake, setShake] = useState(0);
  const finished = useRef(false);
  const timers = useRef<number[]>([]);
  const holdTimer = useRef(0);
  const music = useRef<Music | null>(null);
  const voices = useRef<{ stop: () => void }[]>([]);

  const stopAudio = (): void => {
    if (music.current) music.current.stop();
    music.current = null;
    voices.current.forEach((v) => v.stop());
    voices.current = [];
  };

  const finish = (): void => {
    if (finished.current) return;
    finished.current = true;
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    stopAudio();
    setBeat(7);
    window.setTimeout(() => props.onDone(), 520);
  };

  useEffect(() => {
    if (!props.replay) markCutscene(now);
    holdIdle(true);
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
      stopAudio();
      holdIdle(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!started) return;
    const at = (ms: number, fn: () => void) => {
      timers.current.push(window.setTimeout(fn, ms));
    };
    const bump = () => {
      if (reduced) return;
      setShake((s) => s + 1);
    };
    const st = getSettings();
    // music + narration
    const m = startMusic();
    music.current = m;
    if (st.sound && st.voice) {
      VO.forEach((v) => {
        if (v.when === "streak" && streak <= 0) return;
        const p = loadAudio(VO_BASE + v.file);
        at(v.at, () => {
          void p.then((buf) => {
            if (finished.current || !buf) return;
            const h = playBuffer(buf, 1);
            if (!h) return;
            voices.current.push(h);
            if (m) {
              m.duck(true);
              window.setTimeout(() => m.duck(false), buf.duration * 1000 + 150);
            }
          });
        });
      });
    }
    // beat 1: DAY N
    play("whoosh");
    at(320, () => play("slam"));
    // beat 2: identity
    at(T.b2, () => {
      setBeat(2);
      play("whooshBack");
    });
    // beat 3: vow
    at(T.b3 - 900, () => play("riser"));
    at(T.b3, () => {
      setBeat(3);
      bump();
      play("slam");
      if (m) m.phase(1);
    });
    at(T.b3 + 720, () => play("thwack"));
    // beat 4: mission
    at(T.b4, () => {
      setBeat(4);
      play("whoosh");
    });
    at(T.b4 + 500, () => play("riser"));
    at(T.b4 + 1600, () => play("coin"));
    // beat 5: streak
    at(T.b5, () => {
      setBeat(5);
      bump();
      play("boing");
    });
    at(T.b5 + 320, () => play("chime"));
    // beat 6: impact frame + objectives
    at(T.b6 - 1100, () => play("riser"));
    at(T.b6, () => {
      setBeat(6);
      bump();
      play("pow");
      if (m) m.phase(2);
    });
    at(T.b6 + 360, () => play("slam"));
    objectives.forEach((_, i) => at(T.b6 + 650 + i * 260, () => play("thwack")));
    at(T.end - 700, () => play("fanfare"));
    at(2000, () => setCanSkip(true));
    at(T.end, finish);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started]);

  // typewriter for the identity statement
  useEffect(() => {
    if (!started) return;
    if (reduced) {
      setChars(IDENTITY.length);
      return;
    }
    let id = 0;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => {
        setChars((c) => {
          if (c >= IDENTITY.length) {
            window.clearInterval(id);
            return c;
          }
          if (c % 4 === 0) play("tick");
          return c + 1;
        });
      }, TYPE_MS);
    }, TYPE_START);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [reduced, started]);

  const missionDay = Math.min(day, MISSION_DAYS);
  const pct = Math.max(2.5, (missionDay / MISSION_DAYS) * 100);
  const dayCls = String(day).length >= 3 ? " long" : "";

  if (!started) {
    return (
      <div className="cs-root cs-gate" role="dialog" aria-label="Morning intro">
        <div className="cs-shaker">
          <div className="cs-bg" />
          <div className="cs-web" />
          <div className="cs-dots" />
          <button className="cs-begin" onClick={() => setStarted(true)}>
            <span className="cs-begin-k">Day {day}</span>
            <span className="cs-begin-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="34" height="34">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            </span>
            <span className="cs-begin-t">Tap to begin</span>
            <span className="cs-begin-s">Sound on</span>
          </button>
          <button className="cs-gate-skip" onClick={finish}>
            Skip intro
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={"cs-root" + (reduced ? " calm" : "") + (beat === 7 ? " out" : "")}
      data-beat={beat}
      role="dialog"
      aria-label="Morning intro"
      onClick={() => {
        if (canSkip) finish();
      }}
      onPointerDown={() => {
        // hold to skip as well (tap is handled by click so no tap leaks to the screen below)
        if (!canSkip) return;
        holdTimer.current = window.setTimeout(finish, 450);
      }}
      onPointerUp={() => window.clearTimeout(holdTimer.current)}
      onPointerCancel={() => window.clearTimeout(holdTimer.current)}
    >
      <div className={"cs-shaker" + (shake ? " shake" : "")} key={"sh" + shake}>
        <div className="cs-bg" />
        <div className="cs-lines" />
        <div className="cs-web" />
        <div className="cs-dots" />

        <section className={"cs-beat b1" + (beat === 1 ? " on" : "")} aria-hidden={beat !== 1}>
          <p className="cs-dayk">Day</p>
          <p className={"cs-daynum" + dayCls}>{day}</p>
          <p className="cs-date">{dateLabel}</p>
        </section>

        <section className={"cs-beat b2" + (beat === 2 ? " on" : "")} aria-hidden={beat !== 2}>
          <p className="cs-cap">Who I am</p>
          <Typed text={IDENTITY} n={chars} cursor={chars < IDENTITY.length} />
        </section>

        <section className={"cs-beat b3" + (beat === 3 ? " on" : "")} aria-hidden={beat !== 3}>
          <p className="cs-cap red">My vow</p>
          <p className="cs-vow">
            <span className="v1">I don't go back on my word</span>{" "}
            <span className="v2">against the plans I make for my goals.</span>
          </p>
        </section>

        <section className={"cs-beat b4" + (beat === 4 ? " on" : "")} aria-hidden={beat !== 4}>
          <p className="cs-cap">1-year mission</p>
          <p className="cs-mission">
            Keep my word <span>for {MISSION_DAYS} days</span>
          </p>
          <div className="cs-meter">
            <div className="cs-meter-bar">
              <span style={{ ["--w" as any]: pct + "%" }} />
            </div>
            <p className="cs-meter-t">
              {day > MISSION_DAYS ? "Mission complete" : "Day " + missionDay + " of " + MISSION_DAYS}
            </p>
            <p className="cs-meter-s">Ends {missionEnd()}</p>
          </div>
        </section>

        <section className={"cs-beat b5" + (beat === 5 ? " on" : "")} aria-hidden={beat !== 5}>
          <p className="cs-cap">Lock the Yart</p>
          <div className="cs-flame">
            <Flame streak={streak} size={156} />
          </div>
          <p className="cs-streak">
            {streak > 0 ? (
              <>
                <b>{streak}</b> day streak
              </>
            ) : (
              <>Day one. Start it today.</>
            )}
          </p>
          {gym > 0 ? (
            <p className="cs-gym">
              Gym streak <b>{gym}</b>
            </p>
          ) : null}
        </section>

        <div className={"cs-flash" + (beat === 6 ? " on" : "")} />
        <section className={"cs-beat b6" + (beat === 6 ? " on" : "")} aria-hidden={beat !== 6}>
          <p className="cs-obj-title">
            <span>Today's</span> Objectives
          </p>
          <ul className="cs-obj">
            {objectives.map((o, i) => (
              <li key={i} style={{ ["--i" as any]: i }}>
                <b>{o.time}</b>
                <span>{o.title}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="cs-prog">
          <span style={{ animationDuration: T.end + "ms" }} />
        </div>
        <p className={"cs-skip" + (canSkip && beat < 7 ? " on" : "")}>Tap to skip</p>
      </div>
    </div>
  );
}

export const CUTSCENE_CSS = `
.cs-root { position: fixed; inset: 0; z-index: 200; background: #060103; overflow: hidden; color: #fff; touch-action: manipulation; }
.cs-root.out { animation: cs-out 520ms cubic-bezier(.6,0,.9,.4) forwards; }
@keyframes cs-out { from { clip-path: circle(110% at 50% 50%); } to { clip-path: circle(0% at 50% 50%); } }
.cs-shaker { position: absolute; inset: 0; max-width: 430px; margin: 0 auto; }
.cs-shaker.shake { animation: cs-shake 420ms linear; }
@keyframes cs-shake {
  0% { transform: translate(0,0); } 10% { transform: translate(-9px, 5px); } 20% { transform: translate(8px, -6px); }
  35% { transform: translate(-6px, -4px); } 50% { transform: translate(5px, 4px); } 70% { transform: translate(-3px, 2px); } 100% { transform: translate(0,0); }
}
.cs-bg { position: absolute; inset: 0; background: radial-gradient(90% 60% at 50% 45%, #5a0a17 0%, #1e050c 55%, #060103 100%); transition: background 700ms ease; animation: cs-breathe 4s ease-in-out infinite alternate; }
@keyframes cs-breathe { from { filter: brightness(.85); } to { filter: brightness(1.2); } }
.cs-root[data-beat="3"] .cs-bg, .cs-root[data-beat="4"] .cs-bg, .cs-root[data-beat="5"] .cs-bg { background: radial-gradient(90% 60% at 50% 45%, #ff3b2a 0%, #c20a1f 45%, #4a0610 100%); }
.cs-root[data-beat="6"] .cs-bg { background: radial-gradient(90% 60% at 50% 40%, #e10600 0%, #7d0a1d 60%, #1e050c 100%); }
.cs-lines { position: absolute; left: 50%; top: 45%; width: 220vmax; height: 220vmax; margin: -110vmax 0 0 -110vmax; opacity: 0; transition: opacity 500ms;
  background: repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,.2) 0 1.6deg, transparent 1.6deg 6deg);
  -webkit-mask-image: radial-gradient(circle, transparent 7%, #000 22%); mask-image: radial-gradient(circle, transparent 7%, #000 22%);
  animation: cs-spin 14s linear infinite; }
@keyframes cs-spin { to { transform: rotate(360deg); } }
.cs-root[data-beat="3"] .cs-lines, .cs-root[data-beat="4"] .cs-lines, .cs-root[data-beat="5"] .cs-lines, .cs-root[data-beat="6"] .cs-lines { opacity: 1; }
.cs-web { position: absolute; top: 0; right: 0; width: 300px; height: 300px; background: var(--web) right top / 100% 100% no-repeat; opacity: .35; }
.cs-dots { position: absolute; inset: 0; background: radial-gradient(rgba(255, 90, 80, .2) 1.2px, transparent 1.7px) 0 0 / 10px 10px; -webkit-mask-image: radial-gradient(120% 90% at 50% 50%, transparent 40%, #000 100%); mask-image: radial-gradient(120% 90% at 50% 50%, transparent 40%, #000 100%); pointer-events: none; }

.cs-beat { position: absolute; inset: 0; padding: 0 28px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; opacity: 0; pointer-events: none; transition: opacity 320ms ease; }
.cs-beat.on { opacity: 1; }
.cs-cap { margin: 0 0 18px; padding: 3px 16px 4px; background: var(--gold, #FFC83D); color: #0a0103; border: 2.5px solid #0a0103; box-shadow: 3px 3px 0 #B3061B; transform: skew(-8deg); font-family: var(--font-impact, "Bangers"); font-size: 22px; letter-spacing: .14em; text-transform: uppercase; }
.cs-cap.red { background: #fff; box-shadow: 3px 3px 0 #0a0103; color: #c20a1f; }

/* beat 1: DAY N */
.cs-dayk { margin: 0; font-family: var(--font-display, "Oswald"); font-weight: 700; font-size: 26px; letter-spacing: .9em; text-indent: .9em; color: #FFC83D; }
.cs-beat.b1.on .cs-dayk { animation: cs-fade-up 1100ms ease-out both; }
.cs-daynum { margin: -6px 0 0; font-family: var(--font-impact, "Bangers"); font-size: 300px; line-height: .9; letter-spacing: .02em; color: #fff;
  text-shadow: 8px 9px 0 #0a0103, 14px 16px 0 #B3061B; -webkit-text-stroke: 5px #0a0103; paint-order: stroke fill; }
.cs-daynum.long { font-size: 190px; }
.cs-beat.b1.on .cs-daynum { animation: cs-slam 900ms cubic-bezier(.2,1.4,.4,1) 250ms both, cs-drift 2600ms ease-in-out 1100ms both; }
.cs-date { margin: 18px 0 0; padding: 4px 16px; background: #0a0103; color: #FFC83D; transform: skew(-9deg); font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 14px; letter-spacing: .14em; text-transform: uppercase; box-shadow: 3px 3px 0 #B3061B; }
.cs-beat.b1.on .cs-date { animation: cs-fade-up 800ms ease-out 900ms both; }
@keyframes cs-slam { 0% { opacity: 0; transform: scale(3.2) rotate(-10deg); } 55% { opacity: 1; transform: scale(.94) rotate(1deg); } 75% { transform: scale(1.04); } 100% { opacity: 1; transform: scale(1); } }
@keyframes cs-drift { from { transform: scale(1); } to { transform: scale(1.06); } }
@keyframes cs-fade-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* beat 2: identity */
.cs-typed { margin: 0; font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 27px; line-height: 1.34; letter-spacing: .01em; color: #fff; text-align: left; text-shadow: 2px 2px 0 rgba(0,0,0,.55); min-height: 12.5em; }
.cs-mark { background: none; color: #FFC83D; }
.cs-cursor { display: inline-block; width: 3px; height: 1em; margin-left: 3px; vertical-align: -2px; background: #FFC83D; animation: cs-blink .7s steps(1) infinite; }
@keyframes cs-blink { 50% { opacity: 0; } }
.cs-beat.b2.on .cs-cap { animation: cs-fade-up 600ms ease-out both; }

/* beat 3: vow */
.cs-vow { margin: 0; font-family: var(--font-impact, "Bangers"); color: #fff; text-transform: uppercase; }
.cs-vow .v1 { display: block; font-size: 66px; line-height: .98; letter-spacing: .03em; text-shadow: 4px 5px 0 #0a0103; -webkit-text-stroke: 2.5px #0a0103; paint-order: stroke fill; }
.cs-vow .v2 { display: block; margin-top: 18px; font-size: 30px; letter-spacing: .06em; color: #FFE27A; text-shadow: 3px 3px 0 #0a0103; }
.cs-beat.b3.on .v1 { animation: cs-slam 700ms cubic-bezier(.2,1.4,.4,1) 100ms both; }
.cs-beat.b3.on .v2 { animation: cs-slam 600ms cubic-bezier(.2,1.4,.4,1) 700ms both; }
.cs-beat.b3.on .cs-cap { animation: cs-fade-up 400ms ease-out both; }

/* beat 4: mission */
.cs-mission { margin: 0; font-family: var(--font-impact, "Bangers"); font-size: 58px; line-height: 1; letter-spacing: .04em; text-transform: uppercase; text-shadow: 4px 5px 0 #0a0103; -webkit-text-stroke: 2px #0a0103; paint-order: stroke fill; }
.cs-mission span { display: block; color: #FFE27A; font-size: 70px; }
.cs-beat.b4.on .cs-mission { animation: cs-slam 650ms cubic-bezier(.2,1.4,.4,1) 80ms both; }
.cs-meter { width: 100%; margin-top: 34px; }
.cs-meter-bar { height: 28px; border: 3.5px solid #0a0103; border-radius: 10px; background: rgba(0,0,0,.55); box-shadow: 4px 5px 0 #0a0103; overflow: hidden; transform: skew(-8deg); }
.cs-meter-bar span { display: block; height: 100%; width: 0; background: repeating-linear-gradient(135deg, #FFD23F 0 10px, #FFAA00 10px 20px); border-right: 3px solid #0a0103; }
.cs-beat.b4.on .cs-meter-bar span { animation: cs-fill 1100ms cubic-bezier(.2,.8,.2,1) 500ms forwards; }
@keyframes cs-fill { to { width: var(--w); } }
.cs-meter-t { margin: 16px 0 0; font-family: var(--font-impact, "Bangers"); font-size: 40px; letter-spacing: .08em; text-transform: uppercase; text-shadow: 3px 3px 0 #0a0103; }
.cs-meter-s { margin: 4px 0 0; font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 14px; letter-spacing: .16em; text-transform: uppercase; color: #ffd9d4; }
.cs-beat.b4.on .cs-meter { animation: cs-fade-up 600ms ease-out 400ms both; }

/* beat 5: streak */
.cs-flame { transform: scale(1.5); margin: 26px 0 40px; }
.cs-beat.b5.on .cs-flame { animation: cs-flame-in 800ms cubic-bezier(.2,1.5,.4,1) both; }
@keyframes cs-flame-in { 0% { opacity: 0; transform: scale(.2) rotate(-12deg); } 100% { opacity: 1; transform: scale(1.5); } }
.cs-streak { margin: 0; font-family: var(--font-impact, "Bangers"); font-size: 44px; letter-spacing: .06em; text-transform: uppercase; text-shadow: 3px 4px 0 #0a0103; }
.cs-streak b { font-weight: 400; font-size: 76px; color: #FFE27A; margin-right: 6px; }
.cs-beat.b5.on .cs-streak { animation: cs-slam 600ms cubic-bezier(.2,1.4,.4,1) 300ms both; }
.cs-gym { margin: 14px 0 0; padding: 4px 18px; background: #0a0103; border: 2.5px solid #FFC83D; transform: skew(-8deg); font-family: var(--font-display, "Oswald"); font-weight: 700; font-size: 16px; letter-spacing: .16em; text-transform: uppercase; box-shadow: 3px 3px 0 #B3061B; }
.cs-gym b { color: #FFC83D; font-family: var(--font-impact, "Bangers"); font-size: 24px; margin-left: 6px; font-weight: 400; }
.cs-beat.b5.on .cs-gym { animation: cs-fade-up 500ms ease-out 700ms both; }
.cs-beat.b5.on .cs-cap { animation: cs-fade-up 400ms ease-out both; }

/* beat 6: impact frame + objectives */
.cs-flash { position: absolute; inset: 0; opacity: 0; pointer-events: none; background: #fff;
  background-image: repeating-conic-gradient(from 0deg at 50% 42%, #0a0103 0 2.2deg, transparent 2.2deg 7deg); }
.cs-flash.on { animation: cs-flash 360ms steps(1) forwards; }
@keyframes cs-flash { 0% { opacity: 1; } 30% { opacity: 1; filter: invert(1); } 55% { opacity: 1; filter: none; } 80% { opacity: .8; } 100% { opacity: 0; } }
.cs-obj-title { margin: 0 0 26px; padding: 8px 22px 12px; background: #0a0103; color: #fff; transform: rotate(-3deg) skew(-6deg); font-family: var(--font-impact, "Bangers"); font-size: 54px; line-height: .95; letter-spacing: .05em; text-transform: uppercase; box-shadow: 6px 7px 0 #FFC83D; }
.cs-obj-title span { display: block; font-size: 30px; color: #FFC83D; letter-spacing: .14em; }
.cs-beat.b6.on .cs-obj-title { animation: cs-slam 520ms cubic-bezier(.2,1.4,.4,1) 330ms both; }
.cs-obj { list-style: none; margin: 0; padding: 0; width: 100%; display: flex; flex-direction: column; gap: 12px; }
.cs-obj li { display: flex; align-items: center; gap: 12px; padding: 10px 14px; background: #fff6dc; color: #0a0103; border: 3px solid #0a0103; border-radius: 12px; box-shadow: 5px 6px 0 #0a0103; text-align: left; opacity: 0; }
.cs-obj li:nth-child(odd) { rotate: -1.2deg; } .cs-obj li:nth-child(even) { rotate: 1deg; }
.cs-obj b { flex-shrink: 0; min-width: 84px; padding: 3px 8px; background: #E10600; color: #fff; border: 2px solid #0a0103; transform: skew(-8deg); text-align: center; font-family: var(--font-impact, "Bangers"); font-weight: 400; font-size: 20px; letter-spacing: .06em; }
.cs-obj span { font-family: var(--font-display, "Oswald"); font-weight: 700; font-size: 20px; letter-spacing: .03em; text-transform: uppercase; line-height: 1.1; }
.cs-beat.b6.on .cs-obj li { animation: cs-obj-in 460ms cubic-bezier(.2,1.3,.4,1) calc(650ms + var(--i) * 260ms) both; }
@keyframes cs-obj-in { from { opacity: 0; transform: translateX(-90px) scale(1.1); } to { opacity: 1; transform: none; } }
.cs-obj li:nth-child(even) { --dir: 1; }

.cs-prog { position: absolute; left: 0; right: 0; top: calc(env(safe-area-inset-top, 0px) + 6px); height: 4px; background: rgba(255,255,255,.12); }
.cs-prog span { display: block; height: 100%; width: 100%; background: #FFC83D; transform-origin: left; transform: scaleX(0); animation: cs-prog linear forwards; }
@keyframes cs-prog { to { transform: scaleX(1); } }
.cs-skip { position: absolute; left: 0; right: 0; bottom: calc(env(safe-area-inset-bottom, 0px) + 22px); margin: 0; text-align: center; font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; color: rgba(255,255,255,.7); opacity: 0; transition: opacity 400ms; }
.cs-skip.on { opacity: 1; }

/* one-tap gate (needed so iPhone allows the intro's sound) */
.cs-gate .cs-shaker { display: flex; flex-direction: column; align-items: center; justify-content: center; }
.cs-begin { position: relative; display: flex; flex-direction: column; align-items: center; gap: 14px; background: none; border: 0; color: #fff; padding: 30px; }
.cs-begin-k { font-family: var(--font-impact, "Bangers"); font-size: 64px; letter-spacing: .06em; line-height: 1; text-shadow: 4px 5px 0 #0a0103, 8px 9px 0 #B3061B; -webkit-text-stroke: 2px #0a0103; paint-order: stroke fill; animation: cs-fade-up 600ms ease-out both; }
.cs-begin-play { display: flex; align-items: center; justify-content: center; width: 96px; height: 96px; border-radius: 50%; color: #0a0103; padding-left: 6px;
  background: radial-gradient(circle at 35% 30%, #FFF3B0, #FFC83D 55%, #E08A00); border: 4px solid #0a0103; box-shadow: 5px 6px 0 #0a0103, 0 0 0 0 rgba(255,200,61,.6); animation: cs-begin-pulse 1.4s ease-out infinite; }
@keyframes cs-begin-pulse { 0% { box-shadow: 5px 6px 0 #0a0103, 0 0 0 0 rgba(255,200,61,.65); } 100% { box-shadow: 5px 6px 0 #0a0103, 0 0 0 26px rgba(255,200,61,0); } }
.cs-begin:active .cs-begin-play { transform: scale(.93); }
.cs-begin-t { font-family: var(--font-impact, "Bangers"); font-size: 30px; letter-spacing: .16em; text-transform: uppercase; color: #FFE27A; text-shadow: 3px 3px 0 #0a0103; }
.cs-begin-s { margin-top: -10px; font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; color: rgba(255,255,255,.65); }
.cs-gate-skip { position: absolute; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 22px); transform: translateX(-50%); background: none; border: 0; color: rgba(255,255,255,.6); font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; padding: 10px 16px; }
html.rm .cs-lines, html.rm .cs-bg, html.rm .cs-shaker.shake { animation: none !important; }

/* hold the Today screen back until the cutscene releases it */
.app[data-intro] .header, .app[data-intro] .yt-bar, .app[data-intro] .hero, .app[data-intro] .tile { animation: none; opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .cs-root.out { animation: cs-fade-out 360ms linear forwards; }
  @keyframes cs-fade-out { to { opacity: 0; } }
  .cs-lines, .cs-bg, .cs-shaker.shake { animation: none !important; }
  .cs-beat.on *, .cs-beat.on { animation-duration: .01ms !important; }
  .cs-beat.on .cs-meter-bar span { animation-duration: .01ms !important; animation-delay: 0ms !important; }
  .cs-flash.on { animation: none; opacity: 0; }
  .cs-obj li { opacity: 1; }
  .cs-daynum, .cs-vow .v1, .cs-vow .v2, .cs-mission { animation: none !important; }
}
`;
