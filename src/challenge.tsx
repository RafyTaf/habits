import { useEffect, useMemo, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { burst } from "./fx";
import { motionReduced } from "./settings";
import { play } from "./sound";
import { setMark } from "./yart";
import type { YartState } from "./yart";

/* =====================================================================
   30-day challenge: LOCKED screen before the start, a daily loading
   splash + two one-way check-ins during it, and a short finish screen.
   Own versioned key only. Existing data is never touched (the lock answer
   also writes the usual Lock the Yart mark so streaks and achievements
   keep working).
   ===================================================================== */

export const KEY_CHALLENGE = "habits-v2-challenge30";
const ET = "America/New_York";
export const CH_START_KEY = "2026-12-28"; // Day 1 (v28: moved from the earlier start)
export const CH_END_KEY = "2027-01-26"; // Day 30 (v28: moved from the earlier end)
export const CH_DAYS = 30;
const START_MS = Date.UTC(2026, 11, 28, 5, 0, 0); // Dec 28 12:00 AM ET (EST = UTC-5)
const CUTOFF_MIN = 18 * 60 + 30; // 6:30 PM ET (moved from 5:30 PM in v26)
// "No smoking before 6:30 PM?" can only honestly be answered once 6:30 PM has passed.
const NOSMOKE_WAITS_FOR_CUTOFF = true;

export type ChallengeDay = {
  lock: boolean;
  nosmoke: boolean;
  lockAt?: number;
  nosmokeAt?: number;
  workout?: boolean;
  workoutAt?: number;
  // v29: past days can be filled in later. "No" answers are stored separately so a day can be
  // marked as answered without counting as locked / clean. Older saves simply don't have these.
  lockNo?: boolean;
  nosmokeNo?: boolean;
  workoutNo?: boolean;
};
export type ChallengeState = { v: 1; days: Record<string, ChallengeDay>; doneSeen: boolean };
export type Phase = "before" | "during" | "after";

/* ---------- time (always America/New_York) ---------- */
const fmtET = new Intl.DateTimeFormat("en-CA", {
  timeZone: ET,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
export function etNow(now: Date = new Date()): { key: string; minutes: number } {
  const p: Record<string, string> = {};
  fmtET.formatToParts(now).forEach((x) => {
    p[x.type] = x.value;
  });
  return { key: p.year + "-" + p.month + "-" + p.day, minutes: parseInt(p.hour, 10) * 60 + parseInt(p.minute, 10) };
}
function keyMs(k: string): number {
  const p = k.split("-").map((n) => parseInt(n, 10));
  return Date.UTC(p[0], p[1] - 1, p[2]);
}
export function challengeDay(key: string): number {
  return Math.round((keyMs(key) - keyMs(CH_START_KEY)) / 86400000) + 1;
}
export function phaseOf(now: Date = new Date()): Phase {
  if (now.getTime() < START_MS) return "before";
  return etNow(now).key <= CH_END_KEY ? "during" : "after";
}
function shiftKey(k: string, n: number): string {
  const d = new Date(keyMs(k) + n * 86400000);
  return d.toISOString().slice(0, 10);
}
/** v26: workout check-in is Monday-Friday only, by the ET day key. */
export function isWorkoutDay(k: string): boolean {
  const dow = new Date(keyMs(k)).getUTCDay();
  return dow >= 1 && dow <= 5;
}
/* ---------- v29: backfill helpers ---------- */
export type Answer = "yes" | "no" | null;
export function lockAnswer(d?: ChallengeDay): Answer {
  if (!d) return null;
  return d.lock ? "yes" : d.lockNo ? "no" : null;
}
export function nosmokeAnswer(d?: ChallengeDay): Answer {
  if (!d) return null;
  return d.nosmoke ? "yes" : d.nosmokeNo ? "no" : null;
}
export function workoutAnswer(d?: ChallengeDay): Answer {
  if (!d) return null;
  return d.workout ? "yes" : d.workoutNo ? "no" : null;
}
/** A past challenge day is "answered" once both main check-ins have a Yes or a No. */
export function isPastDayAnswered(d?: ChallengeDay): boolean {
  return lockAnswer(d) !== null && nosmokeAnswer(d) !== null;
}
/** Last challenge day that can be viewed/edited: today, capped at Day 30, never before Day 1. */
export function lastEditableKey(today: string): string {
  return today > CH_END_KEY ? CH_END_KEY : today;
}
/** Earlier challenge days (Day 1 .. before today) whose check-ins are still blank, oldest first. */
export function missedDays(state: ChallengeState, today: string): string[] {
  const out: string[] = [];
  const last = lastEditableKey(today);
  for (let k = CH_START_KEY; k < today && k <= last; k = shiftKey(k, 1)) {
    if (!isPastDayAnswered(state.days[k])) out.push(k);
  }
  return out;
}
/** Clamp a viewed day to [Day 1, last editable day]. Future days are never reachable. */
export function clampViewKey(k: string, today: string): string {
  const last = lastEditableKey(today);
  if (last < CH_START_KEY) return CH_START_KEY;
  if (k < CH_START_KEY) return CH_START_KEY;
  if (k > last) return last;
  return k;
}
/** Pure: set a Yes/No answer on one check-in of a past day. */
export function withPastAnswer(s: ChallengeState, k: string, which: "lock" | "nosmoke" | "workout", yes: boolean, at: number): ChallengeState {
  const cur: ChallengeDay = s.days[k] || { lock: false, nosmoke: false };
  const next: ChallengeDay = { ...cur };
  if (which === "lock") {
    next.lock = yes;
    if (yes) delete next.lockNo;
    else next.lockNo = true;
    next.lockAt = at;
  } else if (which === "nosmoke") {
    next.nosmoke = yes;
    if (yes) delete next.nosmokeNo;
    else next.nosmokeNo = true;
    next.nosmokeAt = at;
  } else {
    if (yes) {
      next.workout = true;
      delete next.workoutNo;
    } else {
      delete next.workout;
      next.workoutNo = true;
    }
    next.workoutAt = at;
  }
  return { ...s, days: { ...s.days, [k]: next } };
}

function labelDate(k: string, long = false): string {
  return new Date(keyMs(k) + 12 * 3600000).toLocaleDateString("en-US", {
    timeZone: "UTC",
    weekday: long ? "long" : "short",
    month: long ? "long" : "short",
    day: "numeric",
  });
}

/* ---------- storage ---------- */
function empty(): ChallengeState {
  return { v: 1, days: {}, doneSeen: false };
}
export function loadChallenge(): ChallengeState {
  try {
    const raw = localStorage.getItem(KEY_CHALLENGE);
    if (!raw) return empty();
    const p = JSON.parse(raw);
    const days: Record<string, ChallengeDay> = {};
    const src = p && p.days && typeof p.days === "object" ? p.days : {};
    Object.keys(src).forEach((k) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !src[k]) return;
      const d: ChallengeDay = { lock: !!src[k].lock, nosmoke: !!src[k].nosmoke };
      if (typeof src[k].lockAt === "number") d.lockAt = src[k].lockAt;
      if (typeof src[k].nosmokeAt === "number") d.nosmokeAt = src[k].nosmokeAt;
      // v26: optional "Did you work out?" check-in. Older saves simply don't have it.
      if (src[k].workout === true) d.workout = true;
      if (typeof src[k].workoutAt === "number") d.workoutAt = src[k].workoutAt;
      // v29: explicit "No" answers on backfilled past days
      if (src[k].lockNo === true && !d.lock) d.lockNo = true;
      if (src[k].nosmokeNo === true && !d.nosmoke) d.nosmokeNo = true;
      if (src[k].workoutNo === true && !d.workout) d.workoutNo = true;
      days[k] = d;
    });
    return { v: 1, days, doneSeen: !!(p && p.doneSeen) };
  } catch {
    return empty();
  }
}
export function saveChallenge(s: ChallengeState): void {
  try {
    localStorage.setItem(KEY_CHALLENGE, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}
/** Should the challenge layer be up right now? */
export function challengeActive(now: Date = new Date()): boolean {
  const ph = phaseOf(now);
  if (ph === "after") return !loadChallenge().doneSeen;
  return true;
}

function buzz(ms = 12): void {
  try {
    if ("vibrate" in navigator) navigator.vibrate(ms);
  } catch {
    /* ignore */
  }
}
const p2 = (n: number): string => (n < 10 ? "0" + n : String(n));

/* ---------- small pieces ---------- */
function Padlock({ open = false, size = 56 }: { open?: boolean; size?: number }) {
  return (
    <svg className="ch-padlock" viewBox="0 0 24 26" width={size} height={Math.round(size * 1.08)} aria-hidden="true">
      <path d={open ? "M7 12V8.2a5 5 0 0 1 9.4-2.3" : "M7 12V8.2a5 5 0 0 1 10 0V12"} fill="none" strokeWidth="3" strokeLinecap="round" />
      <rect x="3.5" y="11.5" width="17" height="13" rx="3" strokeWidth="2.2" />
      <path d="M12 16.2v3.2" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
function Dots({ state, today, view, onPick }: { state: ChallengeState; today: string; view?: string; onPick?: (k: string) => void }) {
  const items = [];
  for (let i = 0; i < CH_DAYS; i++) {
    const k = shiftKey(CH_START_KEY, i);
    const d = state.days[k];
    const both = !!(d && d.lock && d.nosmoke);
    const some = !!(d && (d.lock || d.nosmoke));
    let cls = "ch-dot";
    if (k === today) cls += " now";
    else if (k > today) cls += " fut";
    else if (both) cls += " ok";
    else if (some) cls += " part";
    else cls += " miss";
    if (k === today && both) cls += " ok";
    // v29: a past day answered "No" on both is still answered, so it isn't shown as a blank
    if (k < today && !both && isPastDayAnswered(d)) cls += " answered";
    if (view && k === view && k !== today) cls += " view";
    if (onPick && k >= CH_START_KEY && k <= lastEditableKey(today)) {
      items.push(
        <button key={k} type="button" className={cls + " pick"} aria-label={"Day " + (i + 1)} data-nosfx="" onClick={() => onPick(k)} />
      );
    } else items.push(<i key={k} className={cls} />);
  }
  return (
    <div className="ch-dots" aria-hidden={onPick ? undefined : "true"}>
      {items}
    </div>
  );
}

function Dumbbell({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M7 12h10" />
      <path d="M5 8v8M3 9.5v5M19 8v8M21 9.5v5" />
    </svg>
  );
}

function ppPending(): boolean {
  return document.documentElement.hasAttribute("data-pp-pending") || !!document.querySelector(".pp-root");
}
function introShowing(): boolean {
  const el = document.getElementById("intro-lock");
  return !!el && !el.hidden;
}

type Stage = "locked" | "splash" | "gate" | "done";

export function ChallengeLayer(props: {
  setYart: Dispatch<SetStateAction<YartState>>;
  onExit: () => void;
}) {
  const reduced = useMemo(() => motionReduced(), []);
  const [now, setNow] = useState(() => new Date());
  const [st, setSt] = useState<ChallengeState>(() => loadChallenge());
  const [stage, setStage] = useState<Stage>(() => {
    const ph = phaseOf();
    return ph === "before" ? "locked" : ph === "during" ? "splash" : "done";
  });
  const [ask, setAsk] = useState<"lock" | "nosmoke" | "workout" | null>(null);
  // v29: which day the gate is showing (null = today), and a pending Yes/No answer on a past day
  const [viewKey, setViewKey] = useState<string | null>(null);
  const [pastAsk, setPastAsk] = useState<{ which: "lock" | "nosmoke" | "workout"; yes: boolean } | null>(null);
  const landed = useRef(false);
  const exited = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const et = etNow(now);
  const phase = phaseOf(now);
  // the countdown hit zero while the app was open
  useEffect(() => {
    if (stage === "locked" && phase === "during") setStage("splash");
  }, [stage, phase]);

  // v27: the "Day X of 30" splash waits (and restarts) until the opener video has ended and the
  // progress photo screen has been passed, so the order is: video, photo, Day X of 30, check-in.
  const [hold, setHold] = useState<boolean>(() => introShowing() || ppPending());
  useEffect(() => {
    const root = document.getElementById("intro-lock");
    const app = document.getElementById("root");
    const check = (): void => {
      const intro = introShowing();
      const photo = ppPending();
      if (intro) setStage((st) => (st === "gate" ? "splash" : st));
      setHold(intro || photo);
    };
    const obs: MutationObserver[] = [];
    if (root) {
      const mo = new MutationObserver(check);
      mo.observe(root, { attributes: true, attributeFilter: ["hidden"] });
      obs.push(mo);
    }
    if (app) {
      const mo = new MutationObserver(check);
      mo.observe(app, { childList: true, subtree: true });
      obs.push(mo);
    }
    const mh = new MutationObserver(check);
    mh.observe(document.documentElement, { attributes: true, attributeFilter: ["data-pp-pending"] });
    obs.push(mh);
    window.addEventListener("habits-intro-ended", check);
    check();
    return () => {
      window.removeEventListener("habits-intro-ended", check);
      obs.forEach((o) => o.disconnect());
    };
  }, []);

  // splash: auto-advance, tap to skip
  useEffect(() => {
    if (stage !== "splash" || hold) return;
    play("slam");
    const t = window.setTimeout(() => setStage("gate"), reduced ? 900 : 2100);
    return () => window.clearTimeout(t);
  }, [stage, reduced, hold]);

  const exit = (): void => {
    if (exited.current) return;
    exited.current = true;
    props.onExit();
  };
  const update = (fn: (s: ChallengeState) => ChallengeState): void => {
    const next = fn(loadChallenge());
    saveChallenge(next);
    setSt(next);
  };

  const key = et.key;
  const dayNo = challengeDay(key);
  // v29: missed earlier days, and the day currently shown on the gate
  const missed = missedDays(st, key);
  const shown = viewKey ? clampViewKey(viewKey, key) : key;
  const viewingPast = shown !== key;
  const rec: ChallengeDay = st.days[shown] || { lock: false, nosmoke: false };
  const afterCutoff = et.minutes >= CUTOFF_MIN;
  const nosmokeOpen = viewingPast ? shown < key : !NOSMOKE_WAITS_FOR_CUTOFF || afterCutoff;

  // v29: on open, if an earlier challenge day is still blank, land on the oldest blank day
  // (with the banner offering today's view) instead of silently rolling over to today.
  useEffect(() => {
    if (stage !== "gate" || landed.current) return;
    landed.current = true;
    const m = missedDays(loadChallenge(), etNow().key);
    if (m.length) setViewKey(m[0]);
  }, [stage]);
  // a new ET day while the gate is open: go back to showing today
  const lastKey = useRef(key);
  useEffect(() => {
    if (lastKey.current === key) return;
    lastKey.current = key;
    setViewKey(null);
    setPastAsk(null);
    setAsk(null);
  }, [key]);

  const goTo = (k: string): void => {
    const c = clampViewKey(k, key);
    setViewKey(c === key ? null : c);
    setPastAsk(null);
    setAsk(null);
    play("toggle");
  };

  const answerPast = (which: "lock" | "nosmoke" | "workout", yes: boolean): void => {
    const target = shown;
    if (!(target >= CH_START_KEY && target < key && target <= CH_END_KEY)) return; // past challenge days only
    const at = Date.now();
    const before = loadChallenge().days[target];
    const wasLockYes = !!(before && before.lock);
    update((s) => withPastAnswer(s, target, which, yes, at));
    if (which === "lock") {
      // keep the Lock the Yart streak and achievements in step with the backfilled day
      if (yes) props.setYart((y) => setMark(y, target, "locked", key));
      else if (wasLockYes) props.setYart((y) => (y.marks[target] === "locked" ? setMark(y, target, null, key) : y));
    }
    play(which === "lock" && yes ? "lock" : "chime");
    buzz(18);
    setPastAsk(null);
    const d = withPastAnswer(loadChallenge(), target, which, yes, at).days[target];
    if (which !== "workout" && d.lock && d.nosmoke) {
      window.setTimeout(() => {
        play("fanfare");
        burst("DAY LOCKED!", { big: true, center: true });
      }, 350);
    }
  };

  const confirm = (which: "lock" | "nosmoke"): void => {
    const at = Date.now();
    update((s) => {
      const cur = s.days[key] || { lock: false, nosmoke: false };
      if (cur[which]) return s; // one-way: never undone
      const next: ChallengeDay = { ...cur, [which]: true, [which === "lock" ? "lockAt" : "nosmokeAt"]: at };
      return { ...s, days: { ...s.days, [key]: next } };
    });
    if (which === "lock") {
      // keep the Lock the Yart streak and achievements in step
      props.setYart((y) => setMark(y, key, "locked", key));
      play("lock");
      burst("CLICK!");
    } else {
      play("chime");
      burst("CLEAN!");
    }
    buzz(18);
    setAsk(null);
    const after = rec[which === "lock" ? "nosmoke" : "lock"];
    if (after) {
      window.setTimeout(() => {
        play("fanfare");
        burst("DAY LOCKED!", { big: true, center: true });
      }, 350);
    }
  };

  const confirmWorkout = (): void => {
    const at = Date.now();
    update((s) => {
      const cur = s.days[key] || { lock: false, nosmoke: false };
      if (cur.workout) return s; // one-way: never undone
      const next: ChallengeDay = { ...cur, workout: true, workoutAt: at };
      return { ...s, days: { ...s.days, [key]: next } };
    });
    play("chime");
    burst("GAINS!");
    buzz(18);
    setAsk(null);
  };
  const finishDone = (): void => {
    update((s) => ({ ...s, doneSeen: true }));
    exit();
  };

  /* ---------- LOCKED (before the start) ---------- */
  if (stage === "locked") {
    const ms = Math.max(0, START_MS - now.getTime());
    const s = Math.floor(ms / 1000);
    const parts: [string, string][] = [
      [p2(Math.floor(s / 86400)), "days"],
      [p2(Math.floor((s % 86400) / 3600)), "hrs"],
      [p2(Math.floor((s % 3600) / 60)), "min"],
      [p2(s % 60), "sec"],
    ];
    return (
      <div className="ch-root ch-locked" role="dialog" aria-label="Locked">
        <div className="ch-bg" />
        <div className="ch-web" />
        <div className="ch-col">
          <span className="ch-lockico">
            <Padlock size={92} />
          </span>
          <h1 className="ch-big">Locked</h1>
          <p className="ch-line">30-day challenge starts Dec 28.</p>
          <p className="ch-line sub">Weed locked and no smoking till 6:30 PM daily.</p>
          <div className="ch-count" role="timer" aria-label="Time until the challenge starts">
            {parts.map((x) => (
              <div className="ch-tile" key={x[1]}>
                <b>{x[0]}</b>
                <span>{x[1]}</span>
              </div>
            ))}
          </div>
          <button className="ch-link" onClick={exit}>
            Open app
          </button>
        </div>
      </div>
    );
  }

  /* ---------- Day X of 30 (loading screen) ---------- */
  if (stage === "splash") {
    return (
      <div className="ch-root ch-splash" role="dialog" aria-label={"Day " + dayNo + " of " + CH_DAYS} onClick={() => setStage("gate")}>
        <div className="ch-bg hot" />
        <div className="ch-rays" />
        <div className="ch-col">
          <span className="ch-cap">Day</span>
          <b className={"ch-daynum" + (reduced ? " still" : "")}>{dayNo}</b>
          <span className="ch-of">of {CH_DAYS}</span>
          <span className="ch-date">{labelDate(key, true)}</span>
          <Dots state={st} today={key} />
        </div>
      </div>
    );
  }

  /* ---------- finish ---------- */
  if (stage === "done") {
    let lockN = 0;
    let smokeN = 0;
    let bothN = 0;
    for (let i = 0; i < CH_DAYS; i++) {
      const d = st.days[shiftKey(CH_START_KEY, i)];
      if (!d) continue;
      if (d.lock) lockN++;
      if (d.nosmoke) smokeN++;
      if (d.lock && d.nosmoke) bothN++;
    }
    return (
      <div className="ch-root ch-finish" role="dialog" aria-label="Challenge complete">
        <div className="ch-bg hot" />
        <div className="ch-rays" />
        <div className="ch-col">
          <span className="ch-cap">Challenge</span>
          <h1 className="ch-big gold">Done</h1>
          <p className="ch-line">{bothN === CH_DAYS ? "30 of 30. Every day." : "30 days finished."}</p>
          {bothN === CH_DAYS ? null : (
            <p className="ch-line sub">
              Locked {lockN}/{CH_DAYS} · No smoking {smokeN}/{CH_DAYS}
            </p>
          )}
          <Dots state={st} today="9999-99-99" />
          <button className="ch-go" onClick={finishDone}>
            Continue
          </button>
        </div>
      </div>
    );
  }

  /* ---------- the daily gate ---------- */
  const row = (
    which: "lock" | "nosmoke",
    title: string,
    on: boolean,
    enabled: boolean,
    note: string
  ) => {
    const asking = ask === which;
    return (
      <div className={"ch-card" + (on ? " on" : "") + (asking ? " ask" : "") + (!enabled && !on ? " wait" : "")} key={which}>
        <div className="ch-card-top">
          <span className="ch-card-ico">
            <Padlock open={!on && which === "lock"} size={30} />
          </span>
          <div className="ch-card-t">
            <h2>{title}</h2>
            <p>{on ? "Locked in for today." : note}</p>
          </div>
          <button
            className={"ch-switch" + (on ? " on" : "")}
            role="switch"
            aria-checked={on}
            aria-label={title}
            disabled={on || !enabled}
            data-nosfx=""
            onClick={() => {
              if (on || !enabled) return;
              play("toggle");
              setAsk(asking ? null : which);
            }}
          >
            <i />
          </button>
        </div>
        {asking ? (
          <div className="ch-ask" role="alertdialog" aria-label="Are you sure?">
            <b>Are you sure?</b>
            <span>Can't be undone today.</span>
            <div className="ch-ask-btns">
              <button className="ch-yes" onClick={() => confirm(which)} data-nosfx="">
                Yes
              </button>
              <button className="ch-no" onClick={() => setAsk(null)}>
                Cancel
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  };
  // v26: third, smaller check-in. Weekdays only; weekends are rest days. Never affects the challenge.
  const workoutCard = () => {
    if (!isWorkoutDay(key)) {
      return (
        <div className="ch-card mini rest" data-workout="rest">
          <div className="ch-card-top">
            <span className="ch-card-ico">
              <Dumbbell />
            </span>
            <div className="ch-card-t">
              <h2>Rest day</h2>
              <p>No workout check on weekends.</p>
            </div>
          </div>
        </div>
      );
    }
    const on = !!rec.workout;
    const asking = ask === "workout";
    return (
      <div className={"ch-card mini" + (on ? " on" : "") + (asking ? " ask" : "")} data-workout={on ? "done" : "open"}>
        <div className="ch-card-top">
          <span className="ch-card-ico">
            <Dumbbell />
          </span>
          <div className="ch-card-t">
            <h2>Did you work out?</h2>
            <p>{on ? "Done for today." : "Weekdays. Any time today."}</p>
          </div>
          <button
            className={"ch-switch" + (on ? " on" : "")}
            role="switch"
            aria-checked={on}
            aria-label="Did you work out?"
            disabled={on}
            data-nosfx=""
            onClick={() => {
              if (on) return;
              play("toggle");
              setAsk(asking ? null : "workout");
            }}
          >
            <i />
          </button>
        </div>
        {asking ? (
          <div className="ch-ask" role="alertdialog" aria-label="Are you sure?">
            <b>Are you sure?</b>
            <span>Can't be undone today.</span>
            <div className="ch-ask-btns">
              <button className="ch-yes" onClick={confirmWorkout} data-nosfx="">
                Yes
              </button>
              <button className="ch-no" onClick={() => setAsk(null)}>
                Cancel
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  };
  const both = rec.lock && rec.nosmoke;

  // v29: a check-in card for a past day, answerable Yes or No and changeable later
  const pastRow = (which: "lock" | "nosmoke" | "workout", title: string, ans: Answer, yesText: string, noText: string, mini = false) => {
    const asking = pastAsk && pastAsk.which === which ? pastAsk : null;
    const pick = (yes: boolean): void => {
      if ((yes && ans === "yes") || (!yes && ans === "no")) return;
      play("toggle");
      setPastAsk(asking && asking.yes === yes ? null : { which, yes });
    };
    return (
      <div
        className={"ch-card past" + (mini ? " mini" : "") + (ans === "yes" ? " on" : "") + (ans === "no" ? " no" : "") + (asking ? " ask" : "")}
        data-past={which}
        data-answer={ans || "blank"}
        key={which}
      >
        <div className="ch-card-top">
          <span className="ch-card-ico">{mini ? <Dumbbell /> : <Padlock open={ans !== "yes" && which === "lock"} size={mini ? 24 : 30} />}</span>
          <div className="ch-card-t">
            <h2>{title}</h2>
            <p>{ans === "yes" ? yesText : ans === "no" ? noText : "Not answered yet."}</p>
          </div>
          <div className="ch-yn" role="group" aria-label={title}>
            <button className={"ch-yn-btn yes" + (ans === "yes" ? " sel" : "")} aria-pressed={ans === "yes"} data-nosfx="" onClick={() => pick(true)}>
              Yes
            </button>
            <button className={"ch-yn-btn no" + (ans === "no" ? " sel" : "")} aria-pressed={ans === "no"} data-nosfx="" onClick={() => pick(false)}>
              No
            </button>
          </div>
        </div>
        {asking ? (
          <div className="ch-ask" role="alertdialog" aria-label="Are you sure?">
            <b>Are you sure?</b>
            <span>
              {asking.yes ? "Yes" : "No"} for {labelDate(shown)}. You can change it later.
            </span>
            <div className="ch-ask-btns">
              <button className="ch-yes" onClick={() => answerPast(which, asking.yes)} data-nosfx="">
                Yes
              </button>
              <button className="ch-no" onClick={() => setPastAsk(null)}>
                Cancel
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  };
  const pastWorkout = () => {
    if (!isWorkoutDay(shown)) {
      return (
        <div className="ch-card mini rest" data-workout="rest">
          <div className="ch-card-top">
            <span className="ch-card-ico">
              <Dumbbell />
            </span>
            <div className="ch-card-t">
              <h2>Rest day</h2>
              <p>No workout check on weekends.</p>
            </div>
          </div>
        </div>
      );
    }
    return pastRow("workout", "Did you work out?", workoutAnswer(rec), "Worked out.", "No workout.", true);
  };

  const shownNo = challengeDay(shown);
  const canPrev = shown > CH_START_KEY;
  const canNext = shown < key && shown < CH_END_KEY;
  const oldest = missed.length ? missed[0] : null;
  const pastAnswered = isPastDayAnswered(rec);
  const nextMissed = missed.find((k) => k !== shown) || null;

  const banner = oldest ? (
    <div className="ch-missed" role="status" data-missed={missed.length}>
      <span className="ch-missed-t">
        {missed.length === 1
          ? "You missed " + labelDate(oldest) + " (Day " + challengeDay(oldest) + ")"
          : "You missed " + missed.length + " days. Oldest: " + labelDate(oldest) + " (Day " + challengeDay(oldest) + ")"}
      </span>
      {shown === oldest ? (
        <span className="ch-missed-sub">Fill it in below.</span>
      ) : (
        <button className="ch-missed-btn" data-nosfx="" onClick={() => goTo(oldest)}>
          Fill it in
        </button>
      )}
    </div>
  ) : null;

  const nav = (
    <div className="ch-nav">
      <button className="ch-navbtn" aria-label="Previous day" disabled={!canPrev} data-nosfx="" onClick={() => canPrev && goTo(shiftKey(shown, -1))}>
        ‹
      </button>
      <div className="ch-head">
        <span className="ch-cap sm">
          Day {shownNo} of {CH_DAYS}
        </span>
        <span className="ch-headdate">
          {labelDate(shown, true)}
          {viewingPast ? <em className="ch-pasttag">Past day</em> : null}
        </span>
      </div>
      <button className="ch-navbtn" aria-label="Next day" disabled={!canNext} data-nosfx="" onClick={() => canNext && goTo(shiftKey(shown, 1))}>
        ›
      </button>
    </div>
  );

  if (viewingPast) {
    return (
      <div className="ch-root ch-gate ch-pastview" role="dialog" aria-label={"Check-in for " + labelDate(shown)}>
        <div className="ch-bg" />
        <div className="ch-web" />
        <div className="ch-col top">
          {banner}
          {nav}
          <Dots state={st} today={key} view={shown} onPick={goTo} />
          <div className="ch-cards">
            {pastRow("lock", "Did you lock the Yart?", lockAnswer(rec), "Locked in for this day.", "Not locked this day.")}
            {pastRow("nosmoke", "No smoking before 6:30 PM?", nosmokeAnswer(rec), "Not a single one.", "Smoked before 6:30 PM.")}
            {pastWorkout()}
          </div>
          <p className={"ch-foot" + (both ? " ok" : "")}>{both ? "Day locked. 💪" : pastAnswered ? "Filled in." : "Tap Yes or No for each."}</p>
          {nextMissed ? (
            <button className="ch-today" data-nosfx="" onClick={() => goTo(nextMissed)}>
              Next blank day: {labelDate(nextMissed)}
            </button>
          ) : null}
          <button className="ch-today" data-nosfx="" onClick={() => goTo(key)}>
            Back to today
          </button>
          <button className="ch-link" onClick={exit}>
            Continue to app
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="ch-root ch-gate" role="dialog" aria-label="Daily check-in">
      <div className="ch-bg" />
      <div className="ch-web" />
      <div className="ch-col top">
        {banner}
        {nav}
        <Dots state={st} today={key} view={shown} onPick={goTo} />
        <div className="ch-cards">
          {row("lock", "Did you lock the Yart?", rec.lock, true, "Locked till 6:30 PM.")}
          {row(
            "nosmoke",
            "No smoking before 6:30 PM?",
            rec.nosmoke,
            nosmokeOpen,
            nosmokeOpen ? "Not a single one." : "Answer after 6:30 PM."
          )}
          {workoutCard()}
        </div>
        <p className={"ch-foot" + (both ? " ok" : "")}>{both ? "Day locked. 💪" : "One tap each. No undo."}</p>
        <button className="ch-link" onClick={exit}>
          Continue to app
        </button>
      </div>
    </div>
  );
}

export const CHALLENGE_CSS = `
.ch-root { position: fixed; inset: 0; z-index: 300; background: #060103; color: #fff; overflow: hidden; font-family: var(--font-display, "Oswald"); animation: ch-in 360ms var(--ease, ease-out); }
@keyframes ch-in { from { opacity: 0; } to { opacity: 1; } }
.ch-bg { position: absolute; inset: 0; background: radial-gradient(90% 60% at 50% 38%, #4a0813 0%, #1e050c 58%, #060103 100%); }
.ch-bg.hot { background: radial-gradient(90% 60% at 50% 42%, #ff3b2a 0%, #c20a1f 45%, #4a0610 100%); }
.ch-web { position: absolute; top: 0; right: 0; width: 300px; height: 300px; background: var(--web) right top / 100% 100% no-repeat; opacity: .3; pointer-events: none; }
.ch-rays { position: absolute; left: 50%; top: 42%; width: 220vmax; height: 220vmax; margin: -110vmax 0 0 -110vmax; opacity: .9;
  background: repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,.18) 0 1.6deg, transparent 1.6deg 6deg);
  -webkit-mask-image: radial-gradient(circle, transparent 7%, #000 22%); mask-image: radial-gradient(circle, transparent 7%, #000 22%);
  animation: ch-spin 24s linear infinite; }
@keyframes ch-spin { to { transform: rotate(360deg); } }
.ch-col { position: relative; z-index: 2; max-width: 430px; height: 100%; margin: 0 auto; box-sizing: border-box;
  padding: calc(env(safe-area-inset-top, 0px) + 24px) 26px calc(env(safe-area-inset-bottom, 0px) + 22px);
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.ch-col.top { justify-content: flex-start; padding-top: calc(env(safe-area-inset-top, 0px) + 34px); }
.ch-cap { display: inline-block; margin: 0 0 14px; padding: 3px 18px 4px; background: var(--gold, #FFC83D); color: #0a0103; border: 2.5px solid #0a0103; box-shadow: 3px 3px 0 #B3061B; transform: skew(-8deg); font-family: var(--font-impact, "Bangers"); font-size: 24px; letter-spacing: .16em; text-transform: uppercase; }
.ch-cap.sm { font-size: 20px; margin: 0; }
.ch-big { margin: 0; font-family: var(--font-impact, "Bangers"); font-weight: 400; font-size: 92px; line-height: 1; letter-spacing: .04em; text-transform: uppercase; color: #fff;
  text-shadow: 5px 6px 0 #0a0103, 9px 10px 0 #B3061B; -webkit-text-stroke: 3px #0a0103; paint-order: stroke fill; }
.ch-big.gold { color: var(--gold, #FFC83D); }
.ch-line { margin: 16px 0 0; font-size: 21px; font-weight: 600; letter-spacing: .02em; color: #fff; line-height: 1.25; }
.ch-line.sub { margin-top: 8px; font-size: 17px; font-weight: 500; color: var(--text-2, #E2C6C3); }
.ch-lockico { display: inline-flex; margin-bottom: 14px; color: var(--gold, #FFC83D); filter: drop-shadow(0 0 16px rgba(255,59,59,.65)); animation: ch-bob 2.6s ease-in-out infinite; }
@keyframes ch-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
.ch-padlock { display: block; stroke: currentColor; }
.ch-padlock rect { fill: #0a0103; }
.ch-padlock path { stroke: currentColor; }
.ch-lockico .ch-padlock rect { fill: var(--gold, #FFC83D); stroke: #0a0103; }
.ch-lockico .ch-padlock path:first-child { stroke: var(--gold, #FFC83D); }
.ch-lockico .ch-padlock path:last-child { stroke: #0a0103; }
.ch-count { display: flex; gap: 10px; margin: 30px 0 26px; }
.ch-tile { width: 74px; padding: 10px 0 8px; background: #0a0103; border: 2.5px solid var(--gold, #FFC83D); border-radius: 14px; box-shadow: 3px 4px 0 #B3061B; display: flex; flex-direction: column; align-items: center; gap: 2px; }
.ch-tile b { font-family: var(--font-impact, "Bangers"); font-weight: 400; font-size: 36px; line-height: 1; letter-spacing: .04em; font-variant-numeric: tabular-nums; }
.ch-tile span { font-size: 11px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--text-3, #A98583); }
.ch-link { margin-top: 6px; padding: 10px 18px; background: none; border: none; color: var(--text-2, #E2C6C3); font-family: var(--font-display, "Oswald"); font-size: 15px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; text-decoration: underline; text-underline-offset: 5px; text-decoration-color: rgba(255,255,255,.3); }
.ch-go { margin-top: 28px; padding: 0 34px; height: 52px; border-radius: 14px; background: var(--gold, #FFC83D); color: #0a0103; border: 3px solid #0a0103; box-shadow: 3px 4px 0 #B3061B; font-family: var(--font-impact, "Bangers"); font-size: 24px; letter-spacing: .12em; text-transform: uppercase; }

/* splash */
.ch-splash .ch-col { justify-content: center; }
.ch-daynum { display: block; margin: -4px 0 0; font-family: var(--font-impact, "Bangers"); font-weight: 400; font-size: 250px; line-height: .95; color: #fff; letter-spacing: .02em;
  text-shadow: 8px 9px 0 #0a0103, 14px 16px 0 #B3061B; -webkit-text-stroke: 5px #0a0103; paint-order: stroke fill; animation: ch-slam 900ms cubic-bezier(.2,1.4,.4,1) 120ms both; }
.ch-daynum.still { animation: none; }
@keyframes ch-slam { 0% { opacity: 0; transform: scale(3.2) rotate(-10deg); } 55% { opacity: 1; transform: scale(.94) rotate(1deg); } 75% { transform: scale(1.04); } 100% { opacity: 1; transform: scale(1); } }
.ch-of { margin-top: 2px; font-family: var(--font-impact, "Bangers"); font-size: 42px; letter-spacing: .2em; text-indent: .2em; color: var(--gold, #FFC83D); text-shadow: 3px 3px 0 #0a0103; animation: ch-fade 700ms ease-out 700ms both; }
.ch-date { margin-top: 16px; padding: 4px 16px; background: #0a0103; color: var(--gold, #FFC83D); transform: skew(-9deg); font-weight: 600; font-size: 14px; letter-spacing: .14em; text-transform: uppercase; box-shadow: 3px 3px 0 #B3061B; animation: ch-fade 700ms ease-out 900ms both; }
@keyframes ch-fade { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

/* progress dots */
.ch-dots { display: grid; grid-template-columns: repeat(15, 1fr); gap: 5px; width: 100%; max-width: 330px; margin: 22px auto 0; }
.ch-dot { display: block; aspect-ratio: 1; border-radius: 50%; border: 2px solid rgba(255,255,255,.28); box-sizing: border-box; }
.ch-dot.ok { background: var(--gold, #FFC83D); border-color: #0a0103; }
.ch-dot.part { background: rgba(255,200,61,.35); border-color: rgba(255,200,61,.6); }
.ch-dot.miss { background: rgba(0,0,0,.35); border-color: rgba(255,255,255,.18); }
.ch-dot.fut { opacity: .45; }
.ch-dot.now { border-color: #fff; box-shadow: 0 0 0 2px #B3061B; }
.ch-dot.now.ok { background: var(--gold, #FFC83D); }
.ch-splash .ch-dot { border-color: rgba(255,255,255,.55); }
.ch-splash .ch-dot.miss { background: rgba(0,0,0,.4); }

/* gate */
.ch-head { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.ch-headdate { font-size: 15px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--text-2, #E2C6C3); }
.ch-cards { display: flex; flex-direction: column; gap: 16px; width: 100%; margin-top: 26px; }
.ch-card { text-align: left; padding: 18px 16px; border-radius: 20px; background: linear-gradient(180deg, #2a0a12, #190509); border: 3px solid rgba(255,255,255,.18); box-shadow: 4px 5px 0 rgba(179,6,27,.75); transition: border-color 260ms, background 260ms; }
.ch-card.ask { border-color: #fff; }
.ch-card.on { border-color: var(--gold, #FFC83D); background: linear-gradient(180deg, #3a0d17, #1d060b); box-shadow: 4px 5px 0 #B3061B, 0 0 26px rgba(255,200,61,.28); }
.ch-card.wait { opacity: .62; }
.ch-card-top { display: flex; align-items: center; gap: 14px; }
.ch-card-ico { flex-shrink: 0; width: 52px; height: 52px; border-radius: 14px; background: #0a0103; border: 2.5px solid var(--gold, #FFC83D); color: var(--gold, #FFC83D); display: inline-flex; align-items: center; justify-content: center; }
.ch-card-ico .ch-padlock rect { fill: none; }
.ch-card-t { flex: 1; min-width: 0; }
.ch-card-t h2 { margin: 0; font-size: 21px; font-weight: 700; line-height: 1.12; letter-spacing: .01em; }
.ch-card-t p { margin: 5px 0 0; font-size: 14px; font-weight: 500; color: var(--text-3, #A98583); }
.ch-card.on .ch-card-t p { color: var(--gold, #FFC83D); }
.ch-switch { flex-shrink: 0; position: relative; width: 70px; height: 40px; padding: 0; border-radius: 99px; background: #0a0103; border: 3px solid rgba(255,255,255,.35); transition: background 240ms, border-color 240ms; }
.ch-switch i { position: absolute; top: 3px; left: 3px; width: 28px; height: 28px; border-radius: 50%; background: #fff; border: 2.5px solid #0a0103; transition: left 260ms var(--spring, ease-out), background 240ms; }
.ch-switch.on { background: #E10600; border-color: var(--gold, #FFC83D); }
.ch-switch.on i { left: 33px; background: var(--gold, #FFC83D); }
.ch-switch:disabled:not(.on) { opacity: .55; }
.ch-ask { margin-top: 14px; padding: 12px 14px; border-radius: 14px; background: #0a0103; border: 2.5px solid var(--gold, #FFC83D); display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; animation: ch-fade 240ms ease-out both; }
.ch-ask b { font-family: var(--font-impact, "Bangers"); font-weight: 400; font-size: 24px; letter-spacing: .08em; color: var(--gold, #FFC83D); }
.ch-ask span { font-size: 14px; color: var(--text-2, #E2C6C3); }
.ch-ask-btns { display: flex; gap: 10px; width: 100%; margin-top: 8px; }
.ch-ask-btns button { flex: 1; height: 44px; border-radius: 12px; font-family: var(--font-impact, "Bangers"); font-size: 21px; letter-spacing: .12em; text-transform: uppercase; border: 2.5px solid #0a0103; }
.ch-yes { background: #E10600; color: #fff; box-shadow: 2px 3px 0 #0a0103; }
.ch-no { background: #fff; color: #0a0103; }
.ch-foot { margin: 22px 0 0; font-size: 15px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--text-3, #A98583); }
.ch-foot.ok { color: var(--gold, #FFC83D); }
.ch-gate .ch-link { margin-top: auto; }
/* v26: smaller, secondary workout card (or rest-day note) */
.ch-card.mini { padding: 11px 14px; border-radius: 16px; border-width: 2.5px; box-shadow: 3px 4px 0 rgba(179,6,27,.55); }
.ch-card.mini .ch-card-top { gap: 12px; }
.ch-card.mini .ch-card-ico { width: 40px; height: 40px; border-radius: 11px; border-width: 2px; }
.ch-card.mini .ch-card-t h2 { font-size: 18px; }
.ch-card.mini .ch-card-t p { font-size: 13px; margin-top: 3px; }
.ch-card.mini .ch-switch { width: 60px; height: 34px; border-width: 2.5px; }
.ch-card.mini .ch-switch i { top: 3px; left: 3px; width: 23px; height: 23px; border-width: 2px; }
.ch-card.mini .ch-switch.on i { left: 28px; }
.ch-card.mini .ch-ask { margin-top: 10px; padding: 10px 12px; }
.ch-card.rest { opacity: .7; border-style: dashed; }
@media (max-height: 700px) { .ch-daynum { font-size: 190px; } .ch-big { font-size: 72px; } .ch-cards { margin-top: 16px; gap: 12px; } }
@media (max-height: 700px) { .ch-gate .ch-col.top { padding-top: calc(env(safe-area-inset-top, 0px) + 22px); } .ch-gate .ch-dots { margin-top: 14px; } .ch-gate .ch-foot { margin-top: 14px; } }
/* v26: on short phones, tighten the gate a little while an "Are you sure?" box is open so nothing is cut off */
@media (max-height: 700px) {
  .ch-gate:has(.ch-ask) .ch-col.top { padding-top: calc(env(safe-area-inset-top, 0px) + 14px); }
  .ch-gate:has(.ch-ask) .ch-dots { margin-top: 10px; }
  .ch-gate:has(.ch-ask) .ch-cards { margin-top: 12px; gap: 10px; }
  .ch-gate:has(.ch-ask) .ch-card:not(.mini) { padding: 14px 16px; }
  .ch-gate:has(.ch-ask) .ch-card.mini { padding: 9px 14px; }
  .ch-gate:has(.ch-ask) .ch-ask { margin-top: 10px; padding: 10px 12px; }
  .ch-gate:has(.ch-ask) .ch-ask-btns { margin-top: 6px; }
  .ch-gate:has(.ch-ask) .ch-ask-btns button { height: 40px; }
  .ch-gate:has(.ch-ask) .ch-foot { margin-top: 10px; }
  .ch-gate:has(.ch-ask) .ch-link { padding-top: 6px; padding-bottom: 6px; }
}
@media (prefers-reduced-motion: reduce) { .ch-root, .ch-rays, .ch-lockico, .ch-daynum, .ch-of, .ch-date, .ch-ask { animation: none !important; } }

/* v29: go back to earlier challenge days and fill in blanks */
.ch-gate { overflow-y: auto; -webkit-overflow-scrolling: touch; }
.ch-gate .ch-col.top { height: auto; min-height: 100%; }
.ch-nav { display: flex; align-items: center; justify-content: center; gap: 14px; width: 100%; }
.ch-nav .ch-head { flex: 1; min-width: 0; }
.ch-navbtn { flex-shrink: 0; width: 44px; height: 44px; border-radius: 12px; background: #0a0103; color: var(--gold, #FFC83D); border: 2.5px solid var(--gold, #FFC83D); box-shadow: 2px 3px 0 #B3061B; font-family: var(--font-impact, "Bangers"); font-size: 30px; line-height: 1; padding: 0 0 4px; }
.ch-navbtn:disabled { opacity: .45; box-shadow: none; border-color: rgba(255,255,255,.3); color: rgba(255,255,255,.5); }
.ch-pasttag { display: inline-block; margin-left: 8px; padding: 1px 7px 2px; border-radius: 6px; background: #B3061B; color: #fff; font-style: normal; font-size: 11px; letter-spacing: .12em; }
.ch-missed { display: flex; align-items: center; gap: 10px; width: 100%; box-sizing: border-box; margin: 0 0 14px; padding: 9px 10px 9px 14px; border-radius: 14px; background: #0a0103; border: 2.5px solid var(--gold, #FFC83D); box-shadow: 3px 3px 0 #B3061B; text-align: left; }
.ch-missed-t { flex: 1; font-size: 15px; font-weight: 600; letter-spacing: .03em; color: #fff; line-height: 1.2; }
.ch-missed-sub { flex-shrink: 0; font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--gold, #FFC83D); }
.ch-missed-btn { flex-shrink: 0; height: 36px; padding: 0 14px; border-radius: 10px; background: var(--gold, #FFC83D); color: #0a0103; border: 2.5px solid #0a0103; font-family: var(--font-impact, "Bangers"); font-size: 18px; letter-spacing: .1em; text-transform: uppercase; }
.ch-dot.pick { padding: 0; margin: 0; cursor: pointer; -webkit-appearance: none; appearance: none; background-color: transparent; }
.ch-dot.pick.ok { background-color: var(--gold, #FFC83D); }
.ch-dot.pick.part { background-color: rgba(255,200,61,.35); }
.ch-dot.pick.miss { background-color: rgba(0,0,0,.35); }
.ch-dot.answered { border-style: dashed; border-color: rgba(255,255,255,.55); }
.ch-dot.view { border-color: #fff; box-shadow: 0 0 0 2px var(--gold, #FFC83D); }
.ch-yn { flex-shrink: 0; display: flex; gap: 6px; }
.ch-yn-btn { width: 46px; height: 38px; border-radius: 10px; background: #0a0103; color: #fff; border: 2.5px solid rgba(255,255,255,.35); font-family: var(--font-impact, "Bangers"); font-size: 18px; letter-spacing: .08em; text-transform: uppercase; padding: 0; }
.ch-card.mini .ch-yn-btn { width: 42px; height: 32px; font-size: 16px; }
.ch-yn-btn.yes.sel { background: #E10600; border-color: var(--gold, #FFC83D); color: var(--gold, #FFC83D); }
.ch-yn-btn.no.sel { background: #fff; border-color: #0a0103; color: #0a0103; }
.ch-card.past.no { border-color: rgba(255,255,255,.4); }
.ch-today { margin-top: 12px; height: 42px; padding: 0 22px; border-radius: 12px; background: #0a0103; color: var(--gold, #FFC83D); border: 2.5px solid var(--gold, #FFC83D); box-shadow: 2px 3px 0 #B3061B; font-family: var(--font-impact, "Bangers"); font-size: 19px; letter-spacing: .1em; text-transform: uppercase; }
.ch-pastview .ch-cards { margin-top: 18px; }
@media (max-height: 700px) { .ch-missed { margin-bottom: 10px; padding-top: 7px; padding-bottom: 7px; } .ch-pastview .ch-cards { margin-top: 12px; } }
`;
