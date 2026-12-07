import { useState, useEffect, useMemo } from "react";
import type { Dispatch, SetStateAction } from "react";
import { burst } from "./fx";
import { getSettings } from "./settings";
import { play } from "./sound";

/* =====================================================================
   Lock the Yart — daily cart-lock log, streak, and achievements.
   New versioned key only. Existing habit data is never touched.
   ===================================================================== */

export const KEY_YART = "habits-v2-yartlock";
export const RYAN_UNLOCK_STREAK = 7;

export type YartMark = "locked" | "not";
export type AchievementDef = {
  id: string;
  title: string;
  blurb: string;
  unlockStreak: number;
  usesPerWeek: number;
};
export type YartState = {
  v: 1;
  marks: Record<string, YartMark>;
  unlocked: Record<string, string>; // achievement id -> first unlock date
  uses: Record<string, string[]>; // achievement id -> use dates
};

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: "ryan-morning",
    title: "Morning rip at Ryan's",
    blurb: "The only sanctioned morning exception. Earn it with a lock streak, then use it at most once a week.",
    unlockStreak: RYAN_UNLOCK_STREAK,
    usesPerWeek: 1,
  },
];

function emptyState(): YartState {
  return { v: 1, marks: {}, unlocked: {}, uses: {} };
}

const pad = (n: number): string => (n < 10 ? "0" + n : String(n));
export function yartKeyOf(d: Date): string {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}
export function yartParse(k: string): Date {
  const p = k.split("-").map((n) => parseInt(n, 10));
  return new Date(p[0], p[1] - 1, p[2]);
}
function shiftKey(k: string, days: number): string {
  const d = yartParse(k);
  d.setDate(d.getDate() + days);
  return yartKeyOf(d);
}
function eachDate(from: string, to: string): string[] {
  const keys: string[] = [];
  const d = yartParse(from);
  const end = yartParse(to);
  if (d.getTime() > end.getTime()) return keys;
  while (d.getTime() <= end.getTime()) {
    keys.push(yartKeyOf(d));
    d.setDate(d.getDate() + 1);
  }
  return keys;
}
/** Monday (ET / local) of the week containing key. */
export function weekStart(key: string): string {
  const d = yartParse(key);
  const wd = d.getDay();
  d.setDate(d.getDate() - (wd === 0 ? 6 : wd - 1));
  return yartKeyOf(d);
}
export function fmtShort(k: string): string {
  return yartParse(k).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function currentStreak(marks: Record<string, YartMark>, todayKey: string): number {
  let k = todayKey;
  if (!marks[k]) k = shiftKey(todayKey, -1);
  else if (marks[k] === "not") return 0;
  let n = 0;
  while (marks[k] === "locked") {
    n += 1;
    k = shiftKey(k, -1);
  }
  return n;
}
export function bestStreak(marks: Record<string, YartMark>): number {
  const keys = Object.keys(marks).filter((k) => marks[k] === "locked").sort();
  if (!keys.length) return 0;
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  keys.forEach((k) => {
    if (prev && k === shiftKey(prev, 1)) run += 1;
    else run = 1;
    if (run > best) best = run;
    prev = k;
  });
  return best;
}

function maybeUnlock(state: YartState, todayKey: string): YartState {
  const cur = currentStreak(state.marks, todayKey);
  const best = bestStreak(state.marks);
  const reached = Math.max(cur, best);
  let changed = false;
  const unlocked = { ...state.unlocked };
  ACHIEVEMENTS.forEach((a) => {
    if (!unlocked[a.id] && reached >= a.unlockStreak) {
      unlocked[a.id] = todayKey;
      changed = true;
    }
  });
  return changed ? { ...state, unlocked } : state;
}

export function usesThisWeek(state: YartState, id: string, todayKey: string): string[] {
  const start = weekStart(todayKey);
  const end = shiftKey(start, 6);
  return (state.uses[id] || []).filter((d) => d >= start && d <= end).sort();
}
export function usesLeft(state: YartState, def: AchievementDef, todayKey: string): number {
  return Math.max(0, def.usesPerWeek - usesThisWeek(state, def.id, todayKey).length);
}

function readMark(v: any): YartMark | null {
  return v === "locked" || v === "not" ? v : null;
}
export function loadYart(): YartState {
  try {
    const raw = localStorage.getItem(KEY_YART);
    if (!raw) return emptyState();
    const p = JSON.parse(raw);
    const marks: Record<string, YartMark> = {};
    const src = p && p.marks && typeof p.marks === "object" ? p.marks : {};
    Object.keys(src).forEach((k) => {
      const m = readMark(src[k]);
      if (m && /^\d{4}-\d{2}-\d{2}$/.test(k)) marks[k] = m;
    });
    const unlocked: Record<string, string> = {};
    const uSrc = p && p.unlocked && typeof p.unlocked === "object" ? p.unlocked : {};
    Object.keys(uSrc).forEach((id) => {
      if (typeof uSrc[id] === "string" && /^\d{4}-\d{2}-\d{2}$/.test(uSrc[id])) unlocked[id] = uSrc[id];
    });
    const uses: Record<string, string[]> = {};
    const useSrc = p && p.uses && typeof p.uses === "object" ? p.uses : {};
    Object.keys(useSrc).forEach((id) => {
      if (!Array.isArray(useSrc[id])) return;
      uses[id] = useSrc[id].filter((d: any) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d));
    });
    return maybeUnlock({ v: 1, marks, unlocked, uses }, yartKeyOf(new Date()));
  } catch {
    return emptyState();
  }
}
export function saveYart(state: YartState): void {
  try {
    localStorage.setItem(KEY_YART, JSON.stringify({ v: 1, marks: state.marks, unlocked: state.unlocked, uses: state.uses }));
  } catch {
    /* ignore */
  }
}
export function setMark(state: YartState, date: string, mark: YartMark | null, todayKey: string): YartState {
  const marks = { ...state.marks };
  if (mark) marks[date] = mark;
  else delete marks[date];
  return maybeUnlock({ ...state, marks }, todayKey);
}
export function useAchievement(state: YartState, def: AchievementDef, todayKey: string): YartState | null {
  if (!state.unlocked[def.id]) return null;
  if (usesLeft(state, def, todayKey) <= 0) return null;
  const list = (state.uses[def.id] || []).concat([todayKey]);
  return { ...state, uses: { ...state.uses, [def.id]: list } };
}

function Ico({ children, size = 22 }: { children: any; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
function IcoLock({ size = 18 }: { size?: number }) {
  return (
    <Ico size={size}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </Ico>
  );
}
function IcoLockOpen({ size = 18 }: { size?: number }) {
  return (
    <Ico size={size}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 7.5-1.9" />
    </Ico>
  );
}
function IcoChev() {
  return (
    <Ico size={16}>
      <path d="M9 6l6 6-6 6" />
    </Ico>
  );
}
function IcoCheck({ size = 14 }: { size?: number }) {
  return (
    <Ico size={size}>
      <path d="M5 12.5l4.2 4.2L19 7.2" />
    </Ico>
  );
}


export const bountyOf = (days: number): string => "$" + (days * 10000).toLocaleString("en-US");

/* Power-up tier by streak: more days = bigger, hotter aura. */
export function flameTier(streak: number): number {
  if (streak >= 30) return 5;
  if (streak >= 14) return 4;
  if (streak >= 7) return 3;
  if (streak >= 3) return 2;
  if (streak >= 1) return 1;
  return 0;
}
const FLAME_COLORS: [string, string, string][] = [
  ["#6b6b73", "#3a3a40", "#6b6b73"],
  ["#FF9A3C", "#E8420F", "#FF6B2B"],
  ["#FFB02E", "#F0230F", "#FF4A1F"],
  ["#FFD23F", "#E10600", "#FF3B1F"],
  ["#FFF2B0", "#FF4A1F", "#FFB02E"],
  ["#FFFFFF", "#FFC83D", "#FFE27A"],
];
export function Flame({ streak, size = 52, label = true }: { streak: number; size?: number; label?: boolean }) {
  const tier = flameTier(streak);
  const [a, b, glow] = FLAME_COLORS[tier];
  const gid = "fl" + tier + "-" + size;
  return (
    <span
      className={"yt-flame t" + tier}
      style={{ width: size, height: Math.round(size * 1.18), ["--fa" as any]: glow, ["--fs" as any]: String(0.5 + tier * 0.22), ["--sz" as any]: size + "px" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 60 72" width="100%" height="100%" overflow="visible">
        <defs>
          <linearGradient id={gid} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={b} />
            <stop offset="1" stopColor={a} />
          </linearGradient>
        </defs>
        <path
          className="yt-flame-body"
          d="M30 3 C34 15 50 22 50 42 C50 58 41 69 30 69 C19 69 10 58 10 42 C10 34 14 28 18 24 C18 31 22 34 25 34 C23 22 26 11 30 3 Z"
          fill={"url(#" + gid + ")"}
          stroke="#0a0103"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          className="yt-flame-core"
          d="M30 30 C33 38 40 41 40 52 C40 60 35 65 30 65 C25 65 20 60 20 52 C20 44 27 40 30 30 Z"
          fill={tier >= 3 ? "#FFF6CC" : a}
          opacity={tier === 0 ? 0.35 : 0.9}
        />
      </svg>
      {label ? <b className="yt-flame-n">{streak}</b> : null}
      {tier >= 2 ? <i className="yt-spark s1" /> : null}
      {tier >= 3 ? <i className="yt-spark s2" /> : null}
      {tier >= 4 ? <i className="yt-spark s3" /> : null}
    </span>
  );
}

function buzz(ms = 10): void {
  try {
    if (getSettings().haptics && "vibrate" in navigator) navigator.vibrate(ms);
  } catch {
    /* ignore */
  }
}

export function YartBar(props: {
  date: string;
  todayKey: string;
  past: boolean;
  state: YartState;
  setState: Dispatch<SetStateAction<YartState>>;
  onOpen?: () => void;
}) {
  const mark = props.state.marks[props.date] || null;
  const streak = currentStreak(props.state.marks, props.todayKey);
  const best = bestStreak(props.state.marks);
  const [snap, setSnap] = useState(0);
  const set = (next: YartMark | null): void => {
    props.setState((s) => setMark(s, props.date, next, props.todayKey));
    buzz(next === "locked" ? 14 : 8);
    play(next === "locked" ? "lock" : next === "not" ? "unlockBad" : "undo");
    if (next === "locked") setSnap((n) => n + 1);
    if (next === "locked") {
      const after = currentStreak({ ...props.state.marks, [props.date]: "locked" }, props.todayKey);
      if ([3, 7, 14, 21, 30, 60, 100].indexOf(after) >= 0 && after > streak) burst("POWER UP!", { big: true, center: true });
      else burst("CLICK!");
    }
  };
  const streakLabel = streak === 1 ? "1 day" : streak + " days";
  return (
    <div className={"yt-bar" + (mark === "locked" ? " on" : "") + (mark === "not" ? " off" : "")}>
      <button className="yt-left" onClick={props.onOpen} aria-label={"Lock the Yart, " + streakLabel + " streak, best " + best + ". Open achievements."}>
        <span className="yt-ico">
          <Flame streak={streak} size={44} />
        </span>
        <span className="yt-copy">
          <b>Lock the Yart</b>
          <em>
            {props.past ? "This day" : "Today"}
            {" · "}
            {streak > 0 ? streakLabel + " streak" : "No streak yet"}
            {best > 0 ? " · best " + best : ""}
          </em>
        </span>
        <IcoChev />
      </button>
      <div className="yt-toggles" role="group" aria-label="Lock the Yart for this day">
        <button
          className={"yt-lockbtn" + (mark === "locked" ? " on" : "") + (snap && mark === "locked" ? " snap" : "")}
          key={"lk" + snap}
          aria-pressed={mark === "locked"}
          aria-label={mark === "locked" ? "Locked for this day. Tap to clear." : "Lock it for this day"}
          data-nosfx=""
          onClick={() => set(mark === "locked" ? null : "locked")}
        >
          <span className="yt-lk" aria-hidden="true">
            <svg viewBox="0 0 24 26" width="22" height="24">
              <path className="yt-lk-sh" d="M7 12V8.2a5 5 0 0 1 10 0V12" fill="none" strokeWidth="3" strokeLinecap="round" />
              <rect className="yt-lk-body" x="3.5" y="11.5" width="17" height="13" rx="3" strokeWidth="2.2" />
              <path className="yt-lk-hole" d="M12 16.2v3.2" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
            <i className="yt-lk-ring" />
          </span>
          <span className="yt-lk-t">{mark === "locked" ? "Locked" : "Lock it"}</span>
          <i className="yt-lk-shine" aria-hidden="true" />
          <i className="yt-lk-sp a" aria-hidden="true" />
          <i className="yt-lk-sp b" aria-hidden="true" />
          <i className="yt-lk-sp c" aria-hidden="true" />
          <i className="yt-lk-sp d" aria-hidden="true" />
        </button>
        <button
          className={mark === "not" ? "off" : ""}
          aria-pressed={mark === "not"}
          onClick={() => set(mark === "not" ? null : "not")}
        >
          Not locked
        </button>
      </div>
    </div>
  );
}

function AchievementCard(props: {
  def: AchievementDef;
  state: YartState;
  todayKey: string;
  onUse: () => void;
}) {
  const { def, state, todayKey } = props;
  const unlocked = !!state.unlocked[def.id];
  const streak = currentStreak(state.marks, todayKey);
  const best = bestStreak(state.marks);
  const progress = Math.min(def.unlockStreak, unlocked ? def.unlockStreak : Math.max(streak, 0));
  const left = usesLeft(state, def, todayKey);
  const used = usesThisWeek(state, def.id, todayKey);
  const [confirm, setConfirm] = useState(false);
  useEffect(() => setConfirm(false), [left]);

  const bounty = bountyOf(def.unlockStreak);
  const nodes = def.unlockStreak <= 14 ? def.unlockStreak : 0;
  return (
    <article className={"yt-ach" + (unlocked ? " open" : "")} aria-label={def.title}>
      <span className="yt-nail l" />
      <span className="yt-nail r" />
      <div className="yt-ach-top">
        <span className="yt-wanted">{unlocked ? "CLAIMED" : "REWARD"}</span>
      </div>
      <header className="yt-ach-h">
        <div className="yt-emblem" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="100%" height="100%">
            <circle cx="32" cy="32" r="28" fill="#f4e2b0" stroke="#3a1f10" strokeWidth="3" />
            <circle cx="32" cy="32" r="22" fill="none" stroke="#b8862b" strokeWidth="2" strokeDasharray="3 3" />
            <path d="M32 11l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z" fill="#C41E3A" stroke="#3a1f10" strokeWidth="2" strokeLinejoin="round" />
            <rect x="24" y="36" width="16" height="13" rx="2" fill="#E8B84A" stroke="#3a1f10" strokeWidth="2.4" />
            <path d="M27 36v-4a5 5 0 0110 0v4" fill="none" stroke="#3a1f10" strokeWidth="2.6" />
          </svg>
        </div>
        <div className="yt-ach-txt">
          <h3>{def.title}</h3>
          <p>{def.blurb}</p>
        </div>
      </header>
      <div className="yt-bounty-row">
        <span>Bounty</span>
        <b>{bounty}</b>
        {unlocked ? <span className="yt-badge ok">Unlocked</span> : <span className="yt-badge">Locked</span>}
      </div>

      {!unlocked ? (
        <div className="yt-prog">
          <div className="yt-prog-top">
            <span>Lock streak to unlock</span>
            <b>
              {progress}/{def.unlockStreak} days
            </b>
          </div>
          <div className={"yt-prog-bar" + (nodes ? " trail" : "")} role="progressbar" aria-valuemin={0} aria-valuemax={def.unlockStreak} aria-valuenow={progress} aria-label={"Progress, " + progress + " of " + def.unlockStreak + " days"}>
            <span style={{ width: (progress / def.unlockStreak) * 100 + "%" }} />
            {nodes
              ? Array.from({ length: nodes }).map((_, i) => (
                  <i key={i} className={"yt-stop" + (i < progress ? " on" : "") + (i === nodes - 1 ? " end" : "")} style={{ left: ((i + 1) / nodes) * 100 + "%" }}>
                    {i === nodes - 1 ? "X" : ""}
                  </i>
                ))
              : null}
          </div>
          {best > 0 && best !== streak ? <p className="yt-prog-note">Best streak so far: {best} days</p> : null}
        </div>
      ) : (
        <div className="yt-use">
          <div className="yt-prog-top">
            <span>Uses left this week</span>
            <b>
              {left}/{def.usesPerWeek}
            </b>
          </div>
          <p className="yt-prog-note">Resets every Monday. This is the only sanctioned morning exception.</p>
          {used.length ? (
            <p className="yt-prog-note">Last used {fmtShort(used[used.length - 1])}.</p>
          ) : null}
          <button
            className={"yt-go" + (confirm ? " sure" : "")}
            disabled={left <= 0 && !confirm}
            onClick={() => {
              if (left <= 0) return;
              if (!confirm) {
                setConfirm(true);
                return;
              }
              props.onUse();
              setConfirm(false);
              burst("BOUNTY!", { big: true, center: true });
            }}
          >
            {left <= 0 ? "Used this week" : confirm ? "Tap again to use it" : "Use it"}
          </button>
        </div>
      )}
    </article>
  );
}

export function AchievementsScreen(props: {
  todayKey: string;
  state: YartState;
  setState: Dispatch<SetStateAction<YartState>>;
  onJumpDay?: (date: string) => void;
  onClose: () => void;
}) {
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 1600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const streak = currentStreak(props.state.marks, props.todayKey);
  const best = bestStreak(props.state.marks);
  const history = useMemo(() => {
    const keys = new Set(Object.keys(props.state.marks));
    eachDate(shiftKey(props.todayKey, -20), props.todayKey).forEach((k) => keys.add(k));
    return Array.from(keys)
      .filter((k) => k <= props.todayKey)
      .sort()
      .reverse();
  }, [props.state.marks, props.todayKey]);

  const setDay = (date: string, mark: YartMark | null): void => {
    props.setState((s) => setMark(s, date, mark, props.todayKey));
    buzz();
    play(mark === "locked" ? "lock" : mark === "not" ? "unlockBad" : "undo");
    if (mark === "locked") burst("CLICK!");
  };
  const useIt = (def: AchievementDef): void => {
    props.setState((s) => {
      const next = useAchievement(s, def, props.todayKey);
      return next || s;
    });
    setToast("Logged for this week");
    play("treasure");
    buzz(16);
  };

  return (
    <div className="yt-screen" role="dialog" aria-label="Achievements">
      <div className="yt-top">
        <button className="yt-back" onClick={props.onClose}>
          Close
        </button>
        <div className="yt-top-mid">
          <h2>Achievements</h2>
          <p>Lock the Yart</p>
        </div>
        <div className="yt-top-r" />
      </div>

      <div className="yt-scroll">
        <div className="yt-hero">
          <div className="yt-poster-wrap">
          <div className="yt-poster">
            <span className="yt-nail l" />
            <span className="yt-nail r" />
            <p className="yt-poster-k">WANTED</p>
            <p className="yt-poster-s">for locking the yart</p>
            <div className="yt-poster-mid">
              <Flame streak={streak} size={74} label={false} />
              <div className="yt-poster-nums">
                <div>
                  <b>{streak}</b>
                  <span>Current streak</span>
                </div>
                <div>
                  <b>{best}</b>
                  <span>Best streak</span>
                </div>
              </div>
            </div>
            <p className="yt-poster-bounty">
              <small>Bounty</small>
              {bountyOf(streak)}
            </p>
            <p className="yt-poster-rec">Record bounty {bountyOf(best)}</p>
          </div>
          </div>
          <p className="yt-hero-sub">Tap Locked at the top of each day when the box stays locked until unlock time.</p>
        </div>

        <p className="yt-sec">Rewards</p>
        {ACHIEVEMENTS.map((def) => (
          <AchievementCard key={def.id} def={def} state={props.state} todayKey={props.todayKey} onUse={() => useIt(def)} />
        ))}

        <p className="yt-sec">History</p>
        <p className="yt-sec-note">Fix a past day here if you forgot to mark it.</p>
        <div className="yt-hist">
          {history.map((k) => {
            const mark = props.state.marks[k] || null;
            const isToday = k === props.todayKey;
            return (
              <div key={k} className={"yt-hrow" + (mark === "locked" ? " on" : "") + (mark === "not" ? " off" : "")}>
                <button className="yt-hday" onClick={() => props.onJumpDay && props.onJumpDay(k)} disabled={!props.onJumpDay}>
                  <b>{isToday ? "Today" : fmtShort(k)}</b>
                  <em>{mark === "locked" ? "Locked" : mark === "not" ? "Not locked" : "Unmarked"}</em>
                </button>
                <div className="yt-toggles slim" role="group" aria-label={"Lock the Yart for " + (isToday ? "today" : fmtShort(k))}>
                  <button className={mark === "locked" ? "on" : ""} aria-pressed={mark === "locked"} onClick={() => setDay(k, mark === "locked" ? null : "locked")}>
                    Locked
                  </button>
                  <button className={mark === "not" ? "off" : ""} aria-pressed={mark === "not"} onClick={() => setDay(k, mark === "not" ? null : "not")}>
                    Not
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {toast ? (
        <div className="yt-toast" role="status">
          {toast}
        </div>
      ) : null}
    </div>
  );
}

export const YART_CSS = `
.yt-bar {
  display: flex; flex-direction: column; gap: 8px;
  margin: 0 0 16px; padding: 8px 8px 8px 4px;
  border-radius: 18px; background: var(--card); border: 1px solid var(--line);
}
.yt-bar.on {
  border-color: rgba(212,177,90,.42);
  background: linear-gradient(180deg, rgba(212,177,90,.12), var(--card) 74%);
}
.yt-bar.off { border-color: rgba(255,69,58,.28); }
.yt-left {
  display: flex; align-items: center; gap: 8px;
  width: 100%; padding: 4px 6px 2px 8px; text-align: left; color: inherit;
}
.yt-ico {
  width: 32px; height: 32px; border-radius: 10px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(212,177,90,.12); color: #E8C87A;
}
.yt-bar.off .yt-ico { background: rgba(255,69,58,.12); color: #FF7A73; }
.yt-copy { flex: 1; min-width: 0; }
.yt-copy b { display: block; font-size: 14.5px; font-weight: 750; letter-spacing: -.01em; }
.yt-copy em { display: block; margin-top: 1px; font-style: normal; font-size: 12px; font-weight: 550; color: var(--text-2); }
.yt-left .yt-copy + svg { color: var(--text-3); flex-shrink: 0; }
.yt-toggles { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 0 4px 2px; }
.yt-toggles button {
  height: 36px; border-radius: 12px;
  background: var(--card-2); border: 1px solid var(--line);
  font-size: 13px; font-weight: 700; color: var(--text-2);
}
.yt-toggles button.on {
  background: rgba(212,177,90,.16); border-color: rgba(212,177,90,.5);
  color: #E8C87A;
}
.yt-toggles button.off {
  background: rgba(255,69,58,.12); border-color: rgba(255,69,58,.4);
  color: #FF7A73;
}
.yt-toggles button:active { transform: scale(.97); }
.yt-toggles.slim button { height: 32px; font-size: 12px; padding: 0 8px; }

.yt-screen {
  position: fixed; inset: 0; z-index: 44;
  background: var(--bg);
  display: flex; flex-direction: column;
  max-width: 430px; margin: 0 auto;
  padding-top: env(safe-area-inset-top, 0px);
  animation: yt-in 320ms var(--ease);
}
@keyframes yt-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.yt-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px 8px; flex-shrink: 0; }
.yt-back { min-width: 62px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); font-size: 15px; font-weight: 600; }
.yt-back:active { transform: scale(.93); }
.yt-top-mid { text-align: center; }
.yt-top-mid h2 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
.yt-top-mid p { margin: 2px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.yt-top-r { min-width: 62px; }
.yt-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 8px 16px 28px; -webkit-overflow-scrolling: touch; }

.yt-hero {
  border-radius: 22px; padding: 18px 16px 16px;
  background: radial-gradient(120% 90% at 50% 0%, rgba(212,177,90,.14), var(--card) 64%);
  border: 1px solid rgba(212,177,90,.22);
  box-shadow: 0 10px 28px rgba(0,0,0,.22);
}
.yt-hero-nums { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; text-align: center; }
.yt-hero-nums b { display: block; font-size: 36px; font-weight: 800; letter-spacing: -.04em; font-variant-numeric: tabular-nums; color: #E8C87A; text-shadow: 0 0 18px rgba(212,177,90,.35); }
.yt-hero-nums span { display: block; margin-top: 2px; font-size: 11px; font-weight: 650; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); }
.yt-hero-sub { margin: 12px 2px 0; font-size: 13px; font-weight: 500; color: var(--text-2); line-height: 1.4; text-align: center; }

.yt-sec { margin: 22px 4px 8px; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--text-3); }
.yt-sec-note { margin: -4px 4px 10px; font-size: 13px; font-weight: 500; color: var(--text-3); }

.yt-ach {
  border-radius: 20px; padding: 16px 14px 14px;
  background: var(--card); border: 1px solid var(--line);
  margin-bottom: 10px;
}
.yt-ach.open { border-color: rgba(255,200,61,.28); }
.yt-ach-h { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.yt-ach-h h3 { margin: 0; font-size: 17px; font-weight: 750; letter-spacing: -.02em; }
.yt-ach-h p { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); line-height: 1.4; }
.yt-badge {
  flex-shrink: 0; padding: 4px 8px; border-radius: 99px;
  background: rgba(255,255,255,.06); color: var(--text-3);
  font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
}
.yt-badge.ok { background: rgba(255,200,61,.16); color: #FFC83D; }
.yt-prog, .yt-use { margin-top: 14px; }
.yt-prog-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 8px; }
.yt-prog-top span { font-size: 12px; font-weight: 600; color: var(--text-3); }
.yt-prog-top b { font-size: 14px; font-weight: 750; font-variant-numeric: tabular-nums; }
.yt-prog-bar { height: 8px; border-radius: 99px; background: var(--card-2); overflow: hidden; }
.yt-prog-bar span { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #C4A056, #E8C87A); }
.yt-prog-note { margin: 8px 0 0; font-size: 12px; font-weight: 500; color: var(--text-3); line-height: 1.4; }
.yt-go {
  width: 100%; height: 48px; margin-top: 12px; border-radius: 16px;
  background: #FFC83D; color: #0B0C0E; font-size: 16px; font-weight: 800;
  box-shadow: 0 0 18px rgba(255,200,61,.25);
}
.yt-go:active { transform: scale(.97); }
.yt-go:disabled { background: var(--card-2); color: var(--text-3); box-shadow: none; transform: none; }
.yt-go.sure { background: #E8C87A; box-shadow: 0 0 18px rgba(212,177,90,.25); }

.yt-hist { display: flex; flex-direction: column; gap: 8px; }
.yt-hrow {
  display: flex; align-items: center; gap: 8px;
  padding: 8px 8px 8px 12px; border-radius: 16px;
  background: var(--card); border: 1px solid var(--line);
}
.yt-hrow.on { border-color: rgba(212,177,90,.3); }
.yt-hrow.off { border-color: rgba(255,69,58,.22); }
.yt-hday { flex: 1; min-width: 0; text-align: left; }
.yt-hday b { display: block; font-size: 14px; font-weight: 700; }
.yt-hday em { display: block; margin-top: 1px; font-style: normal; font-size: 12px; font-weight: 500; color: var(--text-3); }
.yt-hrow .yt-toggles { flex: 0 0 auto; width: 148px; padding: 0; }

.yt-toast {
  position: fixed; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 24px);
  transform: translateX(-50%);
  padding: 10px 16px; border-radius: 99px;
  background: #1E2228; border: 1px solid var(--line); color: var(--text);
  font-size: 13px; font-weight: 650; z-index: 50;
  animation: yt-in 240ms var(--ease);
  white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) {
  .yt-screen, .yt-toast, .yt-go, .yt-toggles button, .yt-back { animation: none !important; transition: none !important; }
}
`;
