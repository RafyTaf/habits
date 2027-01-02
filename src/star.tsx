import { useEffect, useMemo, useRef, useState } from "react";
import type { Dispatch, SetStateAction, PointerEvent as ReactPointerEvent } from "react";
import { motionReduced } from "./settings";
import { play } from "./sound";
import { setMark } from "./yart";
import type { YartState } from "./yart";

/* =====================================================================
   v30: Celestial Star Habits Screen & 30-Day Period (Jan 1 – Jan 30, 2027)
   v31: 30-day period moved to Jan 2 – Jan 31, 2027 (Day 1 = Sat Jan 2, Day 30 = Sun Jan 31)
   - Brand-new storage key ("habits-v3-star30") so old Dec data stays
     untouched in localStorage and never shows in the new period's counts.
   - Five star points: Gym, Pray, Brush Teeth, Cook, Yart Locked.
   - Press and hold each circle for 3 seconds (3000ms) -> progress ring +
     haptics -> "Are you sure you completed it?" confirm.
   - When all 5 points are filled, the whole star ignites with a glowing
     celestial animation and stays lit for the rest of that ET day.
   - Backfill: earlier blank days (Day 1 .. yesterday) cannot be skipped;
     opens on the oldest blank earlier day with a missed-day banner and
     prev/next + dot navigation.
   ===================================================================== */

export const KEY_STAR = "habits-v3-star30";
const ET = "America/New_York";
export const STAR_START_KEY = "2027-01-02"; // Day 1: Saturday, Jan 2, 2027 (v31)
export const STAR_END_KEY = "2027-01-31";   // Day 30: Sunday, Jan 31, 2027 (v31)
export const STAR_DAYS = 30;
export const STAR_START_MS = Date.UTC(2027, 0, 2, 5, 0, 0); // Jan 2, 2027 12:00 AM ET (EST = UTC-5) (v31)
export const HOLD_MS = 3000;

export type StarHabitId = "gym" | "pray" | "brush" | "cook" | "yart";
export type StarAnswer = "yes" | "no" | null;

export interface StarHabitDef {
  id: StarHabitId;
  label: string;
  short: string;
  angleDeg: number; // vertex angle in degrees (-90 = 12 o'clock)
  labelPos: "top" | "right" | "bottom-right" | "bottom-left" | "left";
}

export const STAR_HABITS: readonly StarHabitDef[] = [
  { id: "gym",   label: "Gym",         short: "Gym",   angleDeg: -90, labelPos: "top" },
  { id: "pray",  label: "Pray",        short: "Pray",  angleDeg: -18, labelPos: "right" },
  { id: "brush", label: "Brush Teeth", short: "Brush", angleDeg: 54,  labelPos: "bottom-right" },
  { id: "cook",  label: "Cook",        short: "Cook",  angleDeg: 126, labelPos: "bottom-left" },
  { id: "yart",  label: "Yart Locked", short: "Yart",  angleDeg: 198, labelPos: "left" },
] as const;

export type StarDay = {
  points: Partial<Record<StarHabitId, "yes" | "no">>;
  at?: Partial<Record<StarHabitId, number>>;
  completedAt?: number;
};

export type StarState = {
  v: 1;
  days: Record<string, StarDay>;
  doneSeen: boolean;
};

export type Phase = "before" | "during" | "after";

/* ---------- Timezone helpers (always America/New_York) ---------- */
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
  return {
    key: p.year + "-" + p.month + "-" + p.day,
    minutes: parseInt(p.hour, 10) * 60 + parseInt(p.minute, 10),
  };
}

export function keyMs(k: string): number {
  const p = k.split("-").map((n) => parseInt(n, 10));
  return Date.UTC(p[0], p[1] - 1, p[2]);
}

export function shiftKey(k: string, n: number): string {
  const d = new Date(keyMs(k) + n * 86400000);
  return d.toISOString().slice(0, 10);
}

export function starDayNumber(key: string): number {
  return Math.round((keyMs(key) - keyMs(STAR_START_KEY)) / 86400000) + 1;
}

export function phaseOf(now: Date = new Date()): Phase {
  if (now.getTime() < STAR_START_MS) return "before";
  return etNow(now).key <= STAR_END_KEY ? "during" : "after";
}

export function labelDate(k: string, long = false): string {
  return new Date(keyMs(k) + 12 * 3600000).toLocaleDateString("en-US", {
    timeZone: "UTC",
    weekday: long ? "long" : "short",
    month: long ? "long" : "short",
    day: "numeric",
  });
}

/* ---------- Pure state helpers ---------- */
export function emptyStarState(): StarState {
  return { v: 1, days: {}, doneSeen: false };
}

export function pointAnswer(day: StarDay | undefined, id: StarHabitId): StarAnswer {
  const v = day?.points?.[id];
  return v === "yes" ? "yes" : v === "no" ? "no" : null;
}

export function yesCount(day: StarDay | undefined): number {
  if (!day) return 0;
  let n = 0;
  for (const h of STAR_HABITS) if (day.points[h.id] === "yes") n++;
  return n;
}

export function isDayComplete(day: StarDay | undefined): boolean {
  return yesCount(day) === STAR_HABITS.length;
}

/** A past day is answered once all 5 points have an explicit Yes or No. */
export function isPastDayAnswered(day: StarDay | undefined): boolean {
  if (!day) return false;
  for (const h of STAR_HABITS) {
    const a = day.points[h.id];
    if (a !== "yes" && a !== "no") return false;
  }
  return true;
}

export function lastEditableKey(today: string): string {
  return today > STAR_END_KEY ? STAR_END_KEY : today;
}

/** Earlier days in the 30-day period [STAR_START_KEY, today) that are still blank, oldest first. */
export function missedDays(state: StarState, today: string): string[] {
  if (today <= STAR_START_KEY) return [];
  const out: string[] = [];
  const last = lastEditableKey(today);
  for (let k = STAR_START_KEY; k < today && k <= last; k = shiftKey(k, 1)) {
    if (!isPastDayAnswered(state.days[k])) out.push(k);
  }
  return out;
}

export function periodStarsCount(state: StarState): number {
  let n = 0;
  for (let i = 0; i < STAR_DAYS; i++) {
    if (isDayComplete(state.days[shiftKey(STAR_START_KEY, i)])) n++;
  }
  return n;
}

export function periodStreak(state: StarState, today: string): number {
  if (today < STAR_START_KEY) return 0;
  const end = today > STAR_END_KEY ? STAR_END_KEY : today;
  let cur = end;
  if (!isDayComplete(state.days[cur])) cur = shiftKey(cur, -1);
  let streak = 0;
  while (cur >= STAR_START_KEY && isDayComplete(state.days[cur])) {
    streak++;
    cur = shiftKey(cur, -1);
  }
  return streak;
}

export function withPointAnswer(
  s: StarState,
  dateKey: string,
  id: StarHabitId,
  answer: "yes" | "no",
  nowMs: number = Date.now()
): StarState {
  const prev: StarDay = s.days[dateKey] || { points: {} };
  const nextPoints = { ...prev.points, [id]: answer };
  const nextAt = { ...(prev.at || {}), [id]: nowMs };
  const nextDay: StarDay = { points: nextPoints, at: nextAt };
  if (isDayComplete(nextDay)) {
    nextDay.completedAt = prev.completedAt || nowMs;
  }
  return { ...s, days: { ...s.days, [dateKey]: nextDay } };
}

/* ---------- Storage ---------- */
export function loadStarState(): StarState {
  try {
    const raw = localStorage.getItem(KEY_STAR);
    if (!raw) return emptyStarState();
    const p = JSON.parse(raw);
    const days: Record<string, StarDay> = {};
    const src = p && p.days && typeof p.days === "object" ? p.days : {};
    Object.keys(src).forEach((k) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !src[k]) return;
      const pts: Partial<Record<StarHabitId, "yes" | "no">> = {};
      const srcPts = src[k].points && typeof src[k].points === "object" ? src[k].points : {};
      for (const h of STAR_HABITS) {
        if (srcPts[h.id] === "yes" || srcPts[h.id] === "no") pts[h.id] = srcPts[h.id];
      }
      const d: StarDay = { points: pts };
      if (src[k].at && typeof src[k].at === "object") d.at = src[k].at;
      if (typeof src[k].completedAt === "number") d.completedAt = src[k].completedAt;
      days[k] = d;
    });
    return { v: 1, days, doneSeen: !!(p && p.doneSeen) };
  } catch {
    return emptyStarState();
  }
}

export function saveStarState(s: StarState): void {
  try {
    localStorage.setItem(KEY_STAR, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

function buzz(pattern: number | number[] = 12): void {
  try {
    if ("vibrate" in navigator) navigator.vibrate(pattern);
  } catch {
    /* ignore */
  }
}

const p2 = (n: number): string => (n < 10 ? "0" + n : String(n));

/* ---------- Star Geometry (360x360 coordinate space) ---------- */
const CX = 180;
const CY = 180;
const OUTER_R = 128;
const INNER_R = 52;

type Pt = { x: number; y: number };

function polar(r: number, deg: number): Pt {
  const rad = (deg * Math.PI) / 180;
  return { x: +(CX + r * Math.cos(rad)).toFixed(2), y: +(CY + r * Math.sin(rad)).toFixed(2) };
}

const OUTER_PTS: Pt[] = STAR_HABITS.map((h) => polar(OUTER_R, h.angleDeg));
const INNER_PTS: Pt[] = STAR_HABITS.map((h) => polar(INNER_R, h.angleDeg + 36));

const STAR_POLYGON_POINTS = OUTER_PTS.map((o, i) => `${o.x},${o.y} ${INNER_PTS[i].x},${INNER_PTS[i].y}`).join(" ");

/* ---------- Habit Icons (crisp celestial linework) ---------- */
export function HabitIcon({ id, size = 22 }: { id: StarHabitId; size?: number }) {
  switch (id) {
    case "gym":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6.5 12h11" />
          <path d="M5 8.5v7M3 10v4M19 8.5v7M21 10v4" />
        </svg>
      );
    case "pray":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v3" />
          <path d="M12 21c-2.5-3-5-6.5-5-10.2a2.2 2.2 0 0 1 4.2-.9L12 12l.8-2.1a2.2 2.2 0 0 1 4.2.9C17 14.5 14.5 18 12 21z" />
          <path d="M7.5 6.5l1.5 1.2M16.5 6.5L15 7.7" />
        </svg>
      );
    case "brush":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" />
          <path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
          <path d="M5.5 16l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4z" />
        </svg>
      );
    case "cook":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3c2 3 4.5 5 4.5 8.5a4.5 4.5 0 0 1-9 0c0-1.9.8-3.5 1.8-4.8.4 1.3 1.4 2 2.2 2-.4-2.1-.2-4.1.5-5.7z" />
          <path d="M6 19.5h12" />
        </svg>
      );
    case "yart":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4.5" y="11" width="15" height="10" rx="2.5" />
          <path d="M8 11V7.8a4 4 0 0 1 8 0V11" />
          <circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

function CheckIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.6 4.6L19 7.8" />
    </svg>
  );
}

/* ---------- 30-Day Progress Dots ---------- */
function PeriodDots({
  state,
  today,
  view,
  onPick,
}: {
  state: StarState;
  today: string;
  view?: string;
  onPick?: (k: string) => void;
}) {
  const items = [];
  const lastEdit = lastEditableKey(today);
  for (let i = 0; i < STAR_DAYS; i++) {
    const k = shiftKey(STAR_START_KEY, i);
    const d = state.days[k];
    const full = isDayComplete(d);
    const count = yesCount(d);
    const answered = isPastDayAnswered(d);
    let cls = "st-dot";
    if (k === today) cls += " now";
    else if (k > today) cls += " fut";
    else if (full) cls += " ok";
    else if (count > 0) cls += " part";
    else if (answered) cls += " answered";
    else cls += " miss";
    if (k === today && full) cls += " ok";
    if (view && k === view) cls += " view";

    const clickable = !!onPick && today >= STAR_START_KEY && k >= STAR_START_KEY && k <= lastEdit;
    if (clickable) {
      items.push(
        <button
          key={k}
          type="button"
          className={cls + " pick"}
          aria-label={"Day " + (i + 1) + (full ? ", complete" : "")}
          data-nosfx=""
          onClick={() => onPick!(k)}
        />
      );
    } else {
      items.push(<i key={k} className={cls} />);
    }
  }
  return <div className="st-dots">{items}</div>;
}

function ppPending(): boolean {
  return document.documentElement.hasAttribute("data-pp-pending") || !!document.querySelector(".pp-root");
}
function introShowing(): boolean {
  const el = document.getElementById("intro-lock");
  return !!el && !el.hidden;
}

/* ---------- Main Star Screen Component ---------- */
export function StarHome(props: {
  setYart: Dispatch<SetStateAction<YartState>>;
  openTasks: number;
  onOpenWorkouts: () => void;
  onOpenFood: () => void;
  onOpenCalendar: () => void;
  onOpenTasks: () => void;
  onOpenSettings: () => void;
  onOpenAchievements: () => void;
}) {
  const reduced = useMemo(() => motionReduced(), []);
  const [now, setNow] = useState<Date>(() => new Date());
  const [state, setState] = useState<StarState>(() => loadStarState());

  // Overlay stage: "countdown" (before Jan 2), "splash" (Day X of 30 on open), "done" (after Day 30), "main"
  const [overlay, setOverlay] = useState<"countdown" | "splash" | "done" | "main">(() => {
    const ph = phaseOf();
    if (ph === "before") return "countdown";
    if (ph === "after") return loadStarState().doneSeen ? "main" : "done";
    return "splash";
  });

  // Backfill navigation: which date key is being viewed (null = today)
  const [viewKey, setViewKey] = useState<string | null>(null);
  const landedRef = useRef(false);

  // Hold-to-fill state (for today / preview)
  const [holding, setHolding] = useState<{ id: StarHabitId; progress: number } | null>(null);
  const holdRef = useRef<{
    id: StarHabitId;
    start: number;
    raf: number;
    ticks: number;
    pointerId: number;
  } | null>(null);

  // Confirmation modal (after 3s hold on today, or quick Yes/No on past day)
  const [confirmHabit, setConfirmHabit] = useState<StarHabitId | null>(null);
  const [pastConfirm, setPastConfirm] = useState<{ id: StarHabitId; answer: "yes" | "no" } | null>(null);

  // Full-star ignition animation trigger
  const [justIgnited, setJustIgnited] = useState(false);

  // Live clock tick (1s for countdown & midnight ET rollover)
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const et = etNow(now);
  const todayKey = et.key;
  const phase = phaseOf(now);
  const isPreview = phase === "before";

  // Wait behind intro video + progress photo screen before running the Day X of 30 splash
  const [holdBehind, setHoldBehind] = useState<boolean>(() => introShowing() || ppPending());
  useEffect(() => {
    const root = document.getElementById("intro-lock");
    const app = document.getElementById("root");
    const check = (): void => {
      const i = introShowing();
      const p = ppPending();
      setHoldBehind(i || p);
    };
    const obs: MutationObserver[] = [];
    if (root) {
      const o = new MutationObserver(check);
      o.observe(root, { attributes: true, attributeFilter: ["hidden"] });
      obs.push(o);
    }
    if (app) {
      const o = new MutationObserver(check);
      o.observe(app, { childList: true, subtree: true });
      obs.push(o);
    }
    const oDoc = new MutationObserver(check);
    oDoc.observe(document.documentElement, { attributes: true, attributeFilter: ["data-pp-pending"] });
    obs.push(oDoc);
    check();
    return () => obs.forEach((o) => o.disconnect());
  }, []);

  // Auto-advance countdown when midnight Jan 2 arrives while app is open
  useEffect(() => {
    if (overlay === "countdown" && phase === "during") setOverlay("splash");
  }, [overlay, phase]);

  // Auto-advance Day X of 30 splash after 1.9s once intro & photo screens are cleared
  useEffect(() => {
    if (overlay !== "splash" || holdBehind) return;
    play("riser");
    const t = window.setTimeout(() => setOverlay("main"), reduced ? 700 : 1900);
    return () => window.clearTimeout(t);
  }, [overlay, holdBehind, reduced]);

  // Midnight ET rollover: if day advances while open, reset viewKey and bring splash back
  const lastDayRef = useRef(todayKey);
  useEffect(() => {
    if (todayKey !== lastDayRef.current) {
      lastDayRef.current = todayKey;
      setViewKey(null);
      setJustIgnited(false);
      landedRef.current = false;
      if (phaseOf(now) === "during") setOverlay("splash");
    }
  }, [todayKey, now]);

  // Missed days in the new 30-day period (Jan 2 .. yesterday)
  const missed = useMemo(() => missedDays(state, todayKey), [state, todayKey]);

  // Never skip past an unanswered earlier day on first landing
  useEffect(() => {
    if (overlay !== "main" || landedRef.current || isPreview) return;
    landedRef.current = true;
    if (missed.length > 0) setViewKey(missed[0]);
  }, [overlay, missed, isPreview]);

  // Determine which day key is currently shown
  const shownKey = useMemo(() => {
    if (isPreview) return todayKey; // pre-start preview (Dec 31 / Jan 1) uses its own key outside Jan 2–31
    if (viewKey && viewKey >= STAR_START_KEY && viewKey <= lastEditableKey(todayKey)) return viewKey;
    return phase === "after" ? STAR_END_KEY : todayKey;
  }, [isPreview, viewKey, todayKey, phase]);

  const viewingPast = !isPreview && shownKey < todayKey;
  const dayRec: StarDay = state.days[shownKey] || { points: {} };
  const doneCount = yesCount(dayRec);
  const fullStar = isDayComplete(dayRec);
  const totalStars = useMemo(() => periodStarsCount(state), [state]);
  const streak = useMemo(() => periodStreak(state, todayKey), [state, todayKey]);

  const updateState = (fn: (s: StarState) => StarState): void => {
    setState((prev) => {
      const next = fn(prev);
      saveStarState(next);
      return next;
    });
  };

  const cancelHold = (): void => {
    if (holdRef.current) {
      cancelAnimationFrame(holdRef.current.raf);
      holdRef.current = null;
    }
    setHolding(null);
  };

  // Cleanup RAF on unmount or day change
  useEffect(() => cancelHold, [shownKey]);

  const startHold = (id: StarHabitId, e: ReactPointerEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    if (confirmHabit || pastConfirm) return;
    // On a past day, quick tap opens Yes/No confirm directly
    if (viewingPast) {
      const cur = pointAnswer(dayRec, id);
      play("tap");
      setPastConfirm({ id, answer: cur === "yes" ? "no" : "yes" });
      return;
    }
    // On today, already-completed point stays lit
    if (pointAnswer(dayRec, id) === "yes") {
      buzz(8);
      return;
    }

    cancelHold();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    buzz(10);
    play("tap");
    const start = performance.now();
    const rec = { id, start, raf: 0, ticks: 0, pointerId: e.pointerId };
    holdRef.current = rec;
    setHolding({ id, progress: 0 });

    const step = (ts: number): void => {
      if (!holdRef.current || holdRef.current !== rec) return;
      const elapsed = ts - rec.start;
      const progress = Math.min(1, elapsed / HOLD_MS);
      setHolding({ id, progress });

      const secPassed = Math.floor(elapsed / 1000);
      if (secPassed > rec.ticks && secPassed < 3) {
        rec.ticks = secPassed;
        buzz(14);
        play("tick");
      }

      if (progress >= 1) {
        holdRef.current = null;
        setHolding(null);
        buzz([24, 30, 40]);
        play("chime");
        setConfirmHabit(id);
        return;
      }
      rec.raf = requestAnimationFrame(step);
    };
    rec.raf = requestAnimationFrame(step);
  };

  const endHold = (e: ReactPointerEvent<HTMLButtonElement>): void => {
    if (!holdRef.current) return;
    if (holdRef.current.pointerId === e.pointerId) {
      cancelHold();
    }
  };

  const commitTodayYes = (id: StarHabitId): void => {
    const wasComplete = isDayComplete(state.days[shownKey]);
    const nextState = withPointAnswer(state, shownKey, id, "yes", Date.now());
    const nowComplete = isDayComplete(nextState.days[shownKey]);
    setState(nextState);
    saveStarState(nextState);

    if (id === "yart" && shownKey >= STAR_START_KEY) {
      props.setYart((y) => setMark(y, shownKey, "locked", todayKey));
    }

    setConfirmHabit(null);

    if (!wasComplete && nowComplete) {
      setJustIgnited(true);
      play("fanfare");
      buzz([30, 45, 70]);
      window.setTimeout(() => setJustIgnited(false), 3200);
    } else {
      play("lock");
      buzz(22);
    }
  };

  const commitPastAnswer = (id: StarHabitId, answer: "yes" | "no"): void => {
    const wasComplete = isDayComplete(state.days[shownKey]);
    const nextState = withPointAnswer(state, shownKey, id, answer, Date.now());
    const nowComplete = isDayComplete(nextState.days[shownKey]);
    setState(nextState);
    saveStarState(nextState);

    if (id === "yart" && shownKey >= STAR_START_KEY) {
      props.setYart((y) => setMark(y, shownKey, answer === "yes" ? "locked" : "not", todayKey));
    }

    setPastConfirm(null);
    if (!wasComplete && nowComplete) {
      setJustIgnited(true);
      play("fanfare");
      buzz([25, 35, 55]);
      window.setTimeout(() => setJustIgnited(false), 2600);
    } else {
      play(answer === "yes" ? "chime" : "tap");
      buzz(14);
    }
  };

  const goToDay = (k: string): void => {
    cancelHold();
    setConfirmHabit(null);
    setPastConfirm(null);
    setJustIgnited(false);
    if (k === todayKey) setViewKey(null);
    else setViewKey(k);
    play("tap");
  };

  /* ---------- Overlay 1: Countdown before Jan 2, 2027 ---------- */
  if (overlay === "countdown") {
    const ms = Math.max(0, STAR_START_MS - now.getTime());
    const s = Math.floor(ms / 1000);
    const parts: [string, string][] = [
      [p2(Math.floor(s / 86400)), "days"],
      [p2(Math.floor((s % 86400) / 3600)), "hrs"],
      [p2(Math.floor((s % 3600) / 60)), "min"],
      [p2(s % 60), "sec"],
    ];
    return (
      <div className="st-root st-overlay" role="dialog" aria-label="New period starts Jan 2">
        <div className="st-sky" />
        <div className="st-stars-bg" />
        <div className="st-ov-col">
          <div className="st-emblem" aria-hidden="true">
            <svg viewBox="0 0 120 120" width="96" height="96">
              <defs>
                <linearGradient id="stEmblemG" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF3C4" />
                  <stop offset="55%" stopColor="#FFD166" />
                  <stop offset="100%" stopColor="#D98B1C" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,209,102,0.2)" strokeDasharray="3 5" />
              <polygon
                points="60,12 72,44 106,44 79,64 89,97 60,77 31,97 41,64 14,44 48,44"
                fill="url(#stEmblemG)"
                fillOpacity="0.18"
                stroke="url(#stEmblemG)"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="st-badge">Fresh Start · 30 Days</span>
          <h1 className="st-ov-title">Starts Jan 2</h1>
          <p className="st-ov-sub">Five daily points. Light the star every day.</p>
          <div className="st-count" role="timer" aria-label="Time until Jan 2">
            {parts.map(([val, unit]) => (
              <div className="st-tile" key={unit}>
                <b>{val}</b>
                <span>{unit}</span>
              </div>
            ))}
          </div>
          <div className="st-pill-list" aria-label="Five daily habits">
            {STAR_HABITS.map((h) => (
              <span className="st-mini-pill" key={h.id}>{h.label}</span>
            ))}
          </div>
          <button className="st-primary-btn" data-nosfx="" onClick={() => { play("chime"); setOverlay("main"); }}>
            Preview Star Screen
          </button>
        </div>
      </div>
    );
  }

  /* ---------- Overlay 2: Day X of 30 Splash ---------- */
  if (overlay === "splash") {
    const dayNo = Math.min(STAR_DAYS, Math.max(1, starDayNumber(todayKey)));
    return (
      <div
        className="st-root st-overlay st-splash"
        role="dialog"
        aria-label={"Day " + dayNo + " of " + STAR_DAYS}
        onClick={() => setOverlay("main")}
      >
        <div className="st-sky hot" />
        <div className="st-stars-bg" />
        <div className="st-ov-col">
          <span className="st-badge">30-Day Period</span>
          <b className={"st-daynum" + (reduced ? " still" : "")}>{dayNo}</b>
          <span className="st-of">of {STAR_DAYS}</span>
          <span className="st-ov-date">{labelDate(todayKey, true)}</span>
          <PeriodDots state={state} today={todayKey} />
        </div>
      </div>
    );
  }

  /* ---------- Overlay 3: 30-Day Finish ---------- */
  if (overlay === "done") {
    return (
      <div className="st-root st-overlay" role="dialog" aria-label="30 days complete">
        <div className="st-sky hot" />
        <div className="st-stars-bg" />
        <div className="st-ov-col">
          <span className="st-badge">30 Days Complete</span>
          <h1 className="st-ov-title gold">{totalStars} / {STAR_DAYS}</h1>
          <p className="st-ov-sub">
            {totalStars === STAR_DAYS ? "Every single star lit. Legendary." : "Full stars lit across 30 days."}
          </p>
          <PeriodDots state={state} today="9999-99-99" />
          <button
            className="st-primary-btn"
            onClick={() => {
              updateState((s) => ({ ...s, doneSeen: true }));
              setOverlay("main");
            }}
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  /* ---------- Main Star Screen ---------- */
  const dayNo = starDayNumber(shownKey);
  const canPrev = !isPreview && shownKey > STAR_START_KEY;
  const canNext = !isPreview && shownKey < todayKey && shownKey < STAR_END_KEY;
  const oldestMissed = missed.length ? missed[0] : null;
  const nextMissed = missed.find((k) => k !== shownKey) || null;
  const activeHoldHabit = holding ? STAR_HABITS.find((h) => h.id === holding.id) : null;
  const confirmDef = confirmHabit ? STAR_HABITS.find((h) => h.id === confirmHabit) : null;
  const pastConfirmDef = pastConfirm ? STAR_HABITS.find((h) => h.id === pastConfirm.id) : null;

  // Ring math for 3-second hold progress circle
  const RING_R = 30;
  const RING_C = 2 * Math.PI * RING_R;

  return (
    <div className={"st-root st-main" + (fullStar ? " is-lit" : "") + (justIgnited ? " is-igniting" : "") + (viewingPast ? " is-past" : "")}>
      <div className="st-sky" />
      <div className="st-stars-bg" />

      <div className="st-shell">
        {/* Top bar */}
        <header className="st-topbar">
          <div className="st-brand">
            <span className="st-brand-star" aria-hidden="true">✦</span>
            <div>
              <p className="st-kicker">
                {isPreview ? "Preview · Resets Jan 2" : viewingPast ? "Past Day · Backfill" : `Day ${Math.min(STAR_DAYS, Math.max(1, dayNo))} of ${STAR_DAYS}`}
              </p>
              <h1 className="st-date-title">{labelDate(shownKey, true)}</h1>
            </div>
          </div>

          <div className="st-top-actions">
            {!isPreview && (
              <button
                type="button"
                className="st-stat-pill"
                onClick={props.onOpenAchievements}
                aria-label={`${totalStars} full stars lit, ${streak} day streak`}
              >
                <span className="st-stat-star">★</span>
                <b>{totalStars}</b>
                {streak > 0 ? <span className="st-stat-sep">· {streak}d</span> : null}
              </button>
            )}
            <button
              type="button"
              className="st-icon-btn"
              aria-label="Settings"
              onClick={props.onOpenSettings}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </button>
          </div>
        </header>

        {/* Missed-day backfill banner */}
        {oldestMissed ? (
          <div className="st-missed" role="status" data-missed={missed.length}>
            <span className="st-missed-t">
              {missed.length === 1
                ? "You missed " + labelDate(oldestMissed) + " (Day " + starDayNumber(oldestMissed) + ")"
                : "You missed " + missed.length + " days · Oldest: " + labelDate(oldestMissed)}
            </span>
            {shownKey === oldestMissed ? (
              <span className="st-missed-sub">Fill it in below</span>
            ) : (
              <button type="button" className="st-missed-btn" data-nosfx="" onClick={() => goToDay(oldestMissed)}>
                Fill it in
              </button>
            )}
          </div>
        ) : null}

        {/* Period navigation & 30-day dot strip */}
        {!isPreview ? (
          <div className="st-nav-wrap">
            <div className="st-nav-row">
              <button
                type="button"
                className="st-navbtn"
                aria-label="Previous day"
                disabled={!canPrev}
                data-nosfx=""
                onClick={() => canPrev && goToDay(shiftKey(shownKey, -1))}
              >
                ‹
              </button>
              <PeriodDots state={state} today={todayKey} view={shownKey} onPick={goToDay} />
              <button
                type="button"
                className="st-navbtn"
                aria-label="Next day"
                disabled={!canNext}
                data-nosfx=""
                onClick={() => canNext && goToDay(shiftKey(shownKey, 1))}
              >
                ›
              </button>
            </div>
          </div>
        ) : null}

        {/* Hero Star Constellation Stage */}
        <section className="st-stage-wrap" aria-label="Daily 5-point star">
          <div className={"st-stage" + (fullStar ? " lit" : "") + (justIgnited ? " ignite" : "")}>
            {/* Ambient golden aura & rotating rays when all 5 are filled */}
            <div className="st-aura" aria-hidden="true" />
            <div className="st-rays" aria-hidden="true" />
            {justIgnited ? <div className="st-shockwave" aria-hidden="true" /> : null}
            {fullStar ? (
              <div className="st-motes" aria-hidden="true">
                <i className="m1" /><i className="m2" /><i className="m3" />
                <i className="m4" /><i className="m5" /><i className="m6" />
              </div>
            ) : null}

            {/* SVG Constellation & Faceted Star */}
            <svg className="st-svg" viewBox="0 0 360 360" aria-hidden="true">
              <defs>
                <radialGradient id="stCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.98" />
                  <stop offset="40%" stopColor="#FFD166" stopOpacity="0.92" />
                  <stop offset="78%" stopColor="#F5A623" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#C9760C" stopOpacity="0.95" />
                </radialGradient>
                <linearGradient id="stFacetLight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF9E2" />
                  <stop offset="55%" stopColor="#FFD166" />
                  <stop offset="100%" stopColor="#E6951A" />
                </linearGradient>
                <linearGradient id="stFacetDeep" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F8BC48" />
                  <stop offset="100%" stopColor="#B86B0A" />
                </linearGradient>
                <filter id="stGlowFilter" x="-35%" y="-35%" width="170%" height="170%">
                  <feGaussianBlur stdDeviation="7" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Outer celestial orbital ring */}
              <circle
                cx={CX}
                cy={CY}
                r={OUTER_R}
                fill="none"
                stroke={fullStar ? "rgba(255, 214, 112, 0.34)" : "rgba(180, 198, 238, 0.12)"}
                strokeWidth="1"
                strokeDasharray="2 6"
              />
              {/* Inner pentagon subtle compass ring */}
              <circle
                cx={CX}
                cy={CY}
                r={INNER_R}
                fill="none"
                stroke={fullStar ? "rgba(255, 224, 145, 0.38)" : "rgba(180, 198, 238, 0.1)"}
                strokeWidth="1"
              />

              {/* Base unlit star outline */}
              <polygon
                points={STAR_POLYGON_POINTS}
                fill={fullStar ? "url(#stCoreGlow)" : "rgba(18, 25, 52, 0.55)"}
                stroke={fullStar ? "#FFE699" : "rgba(195, 210, 245, 0.18)"}
                strokeWidth={fullStar ? "2.4" : "1.4"}
                strokeLinejoin="round"
                filter={fullStar ? "url(#stGlowFilter)" : undefined}
                className="st-poly-base"
              />

              {/* 10 Faceted Star Triangles (2 per vertex: left facet + right facet) */}
              {STAR_HABITS.map((h, i) => {
                const isYes = pointAnswer(dayRec, h.id) === "yes";
                const isHolding = holding?.id === h.id;
                const outer = OUTER_PTS[i];
                const innerRight = INNER_PTS[i];
                const innerLeft = INNER_PTS[(i + 4) % 5];
                const opacity = fullStar ? 1 : isYes ? 0.52 : isHolding ? 0.18 + (holding?.progress || 0) * 0.4 : 0.04;
                return (
                  <g key={h.id} className={"st-arm" + (isYes ? " on" : "") + (isHolding ? " charging" : "")}>
                    {/* Left facet */}
                    <polygon
                      points={`${CX},${CY} ${outer.x},${outer.y} ${innerLeft.x},${innerLeft.y}`}
                      fill="url(#stFacetLight)"
                      fillOpacity={opacity}
                      stroke={isYes || fullStar ? "rgba(255, 242, 198, 0.55)" : "rgba(185, 202, 240, 0.09)"}
                      strokeWidth={isYes || fullStar ? "1" : "0.7"}
                    />
                    {/* Right facet */}
                    <polygon
                      points={`${CX},${CY} ${outer.x},${outer.y} ${innerRight.x},${innerRight.y}`}
                      fill="url(#stFacetDeep)"
                      fillOpacity={opacity * 0.88}
                      stroke={isYes || fullStar ? "rgba(255, 216, 120, 0.45)" : "rgba(185, 202, 240, 0.09)"}
                      strokeWidth={isYes || fullStar ? "1" : "0.7"}
                    />
                    {/* Glowing edge rays from vertex when lit or charging */}
                    {(isYes || isHolding || fullStar) ? (
                      <polyline
                        points={`${innerLeft.x},${innerLeft.y} ${outer.x},${outer.y} ${innerRight.x},${innerRight.y}`}
                        fill="none"
                        stroke={fullStar ? "#FFF4CE" : "#FFD166"}
                        strokeWidth={fullStar ? "2.4" : isHolding ? "2.2" : "1.8"}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={isHolding ? 0.5 + (holding?.progress || 0) * 0.5 : 0.92}
                      />
                    ) : null}
                  </g>
                );
              })}

              {/* Center core emblem */}
              <circle
                cx={CX}
                cy={CY}
                r={fullStar ? 22 : 16 + doneCount * 1.5}
                fill={fullStar ? "#FFF7D6" : "rgba(255, 209, 102, " + (0.06 + doneCount * 0.06) + ")"}
                opacity={fullStar ? 0.28 : 1}
              />
            </svg>

            {/* Center counter inside the star */}
            <div className={"st-center" + (fullStar ? " lit" : "")} aria-live="polite">
              {fullStar ? (
                <>
                  <span className="st-center-star">✦</span>
                  <span className="st-center-lbl">Lit</span>
                </>
              ) : (
                <>
                  <b className="st-center-num">{doneCount}<span>/5</span></b>
                </>
              )}
            </div>

            {/* Five Interactive Point Circles positioned at exact star vertices */}
            {STAR_HABITS.map((h, i) => {
              const pt = OUTER_PTS[i];
              const ans = pointAnswer(dayRec, h.id);
              const isYes = ans === "yes";
              const isNo = ans === "no";
              const isHolding = holding?.id === h.id;
              const prog = isHolding ? holding.progress : 0;
              const leftPct = (pt.x / 360) * 100;
              const topPct = (pt.y / 360) * 100;

              return (
                <div
                  key={h.id}
                  className={
                    "st-node-wrap pos-" +
                    h.labelPos +
                    (isYes ? " yes" : "") +
                    (isNo ? " no" : "") +
                    (isHolding ? " holding" : "")
                  }
                  style={{ left: leftPct + "%", top: topPct + "%" }}
                >
                  <button
                    type="button"
                    className="st-node"
                    data-habit={h.id}
                    data-state={isYes ? "yes" : isNo ? "no" : "open"}
                    data-nosfx=""
                    aria-label={
                      h.label +
                      (isYes ? ", completed" : isNo ? ", marked no" : viewingPast ? ", tap to answer" : ", press and hold 3 seconds to complete")
                    }
                    onPointerDown={(e) => startHold(h.id, e)}
                    onPointerUp={endHold}
                    onPointerCancel={endHold}
                    onContextMenu={(e) => e.preventDefault()}
                  >
                    {/* 3-second hold progress ring */}
                    <svg className="st-ring" viewBox="0 0 68 68" aria-hidden="true">
                      <circle className="st-ring-track" cx="34" cy="34" r={RING_R} />
                      <circle
                        className="st-ring-fill"
                        cx="34"
                        cy="34"
                        r={RING_R}
                        strokeDasharray={RING_C}
                        strokeDashoffset={isYes ? 0 : RING_C * (1 - prog)}
                      />
                    </svg>
                    <span className="st-node-core">
                      {isYes ? <CheckIcon size={22} /> : <HabitIcon id={h.id} size={22} />}
                    </span>
                  </button>
                  <span className="st-node-lbl">{h.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Live Hold Feedback / Completion Status */}
        <div className="st-status-area">
          {activeHoldHabit && holding ? (
            <div className="st-hold-pill" role="status" aria-live="polite">
              <span>
                Holding <b>{activeHoldHabit.label}</b> · {Math.max(0.1, (HOLD_MS * (1 - holding.progress)) / 1000).toFixed(1)}s
              </span>
              <div className="st-hold-bar">
                <i style={{ width: Math.round(holding.progress * 100) + "%" }} />
              </div>
            </div>
          ) : fullStar ? (
            <div className="st-complete-banner" data-day-complete="true">
              <span className="st-cb-ico">✦</span>
              <div>
                <b>Day Complete</b>
                <span>All 5 points lit · Stays glowing all day</span>
              </div>
            </div>
          ) : (
            <p className="st-hint">
              {viewingPast
                ? "Tap any habit below or on the star to mark Yes or No."
                : "Press & hold any circle for 3 seconds to fill it."}
            </p>
          )}
        </div>

        {/* Past-Day Backfill Quick Checklist */}
        {viewingPast ? (
          <div className="st-backfill-panel" aria-label="Backfill habits for past day">
            <div className="st-bf-grid">
              {STAR_HABITS.map((h) => {
                const ans = pointAnswer(dayRec, h.id);
                return (
                  <div className={"st-bf-row" + (ans ? " " + ans : "")} key={h.id}>
                    <span className="st-bf-name">
                      <HabitIcon id={h.id} size={16} />
                      {h.label}
                    </span>
                    <div className="st-bf-btns">
                      <button
                        type="button"
                        className={"st-bf-btn yes" + (ans === "yes" ? " on" : "")}
                        data-bf-yes={h.id}
                        data-nosfx=""
                        onClick={() => commitPastAnswer(h.id, "yes")}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        className={"st-bf-btn no" + (ans === "no" ? " on" : "")}
                        data-bf-no={h.id}
                        data-nosfx=""
                        onClick={() => commitPastAnswer(h.id, "no")}
                      >
                        No
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="st-bf-actions">
              {nextMissed ? (
                <button type="button" className="st-secondary-btn" data-nosfx="" onClick={() => goToDay(nextMissed)}>
                  Next blank day: {labelDate(nextMissed)}
                </button>
              ) : null}
              <button type="button" className="st-primary-btn sm" data-nosfx="" onClick={() => goToDay(todayKey)}>
                Back to Today
              </button>
            </div>
          </div>
        ) : null}

        {/* Bottom Dock for existing companion screens */}
        <nav className="st-dock" aria-label="Tools">
          <button type="button" className="st-dock-btn" onClick={props.onOpenWorkouts}>
            <HabitIcon id="gym" size={18} />
            <span>Workouts</span>
          </button>
          <button type="button" className="st-dock-btn" onClick={props.onOpenFood}>
            <HabitIcon id="cook" size={18} />
            <span>Food</span>
          </button>
          <button type="button" className="st-dock-btn" onClick={props.onOpenCalendar}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="16" rx="2.5" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
            <span>Calendar</span>
          </button>
          <button type="button" className="st-dock-btn" onClick={props.onOpenTasks}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
            </svg>
            <span>Tasks</span>
            {props.openTasks > 0 ? <em className="st-dock-badge">{props.openTasks > 9 ? "9+" : props.openTasks}</em> : null}
          </button>
        </nav>
      </div>

      {/* Confirmation Modal after 3-second hold */}
      {confirmDef ? (
        <div className="st-modal-backdrop" role="presentation" onClick={() => setConfirmHabit(null)}>
          <div
            className="st-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="st-confirm-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="st-modal-ico">
              <HabitIcon id={confirmDef.id} size={28} />
            </div>
            <h2 id="st-confirm-title">Are you sure you completed it?</h2>
            <p className="st-modal-sub">
              <b>{confirmDef.label}</b> · {isPreview ? "Preview mode" : labelDate(shownKey)}
            </p>
            <div className="st-modal-btns">
              <button type="button" className="st-modal-no" onClick={() => setConfirmHabit(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="st-modal-yes"
                data-confirm-yes=""
                data-nosfx=""
                onClick={() => commitTodayYes(confirmDef.id)}
              >
                Yes, Completed
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Past-day point tap Yes/No Modal */}
      {pastConfirmDef && pastConfirm ? (
        <div className="st-modal-backdrop" role="presentation" onClick={() => setPastConfirm(null)}>
          <div
            className="st-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="st-past-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="st-modal-ico">
              <HabitIcon id={pastConfirmDef.id} size={28} />
            </div>
            <h2 id="st-past-title">{pastConfirmDef.label}</h2>
            <p className="st-modal-sub">Did you complete this on {labelDate(shownKey)}?</p>
            <div className="st-modal-btns">
              <button
                type="button"
                className="st-modal-no"
                data-nosfx=""
                onClick={() => commitPastAnswer(pastConfirmDef.id, "no")}
              >
                No
              </button>
              <button
                type="button"
                className="st-modal-yes"
                data-nosfx=""
                onClick={() => commitPastAnswer(pastConfirmDef.id, "yes")}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* =====================================================================
   Celestial Obsidian & Starlight Gold CSS
   ===================================================================== */
export const STAR_CSS = `
.st-root {
  position: relative;
  min-height: 100dvh;
  width: 100%;
  background: #070914;
  color: #F7F5EE;
  overflow-x: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.st-overlay {
  position: fixed;
  inset: 0;
  z-index: 320;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: st-fade-in 360ms ease-out;
}
@keyframes st-fade-in { from { opacity: 0; } to { opacity: 1; } }

.st-sky {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(80% 52% at 50% 36%, rgba(35, 48, 102, 0.52) 0%, rgba(12, 17, 38, 0.85) 55%, #060812 100%);
  transition: background 900ms ease;
}
.st-root.is-lit .st-sky, .st-sky.hot {
  background:
    radial-gradient(76% 52% at 50% 40%, rgba(255, 198, 76, 0.24) 0%, rgba(42, 34, 68, 0.62) 48%, #070914 100%);
}
.st-stars-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.65;
  background-image:
    radial-gradient(1.2px 1.2px at 14% 18%, rgba(255, 248, 224, 0.85), transparent),
    radial-gradient(1px 1px at 82% 14%, rgba(255, 224, 150, 0.7), transparent),
    radial-gradient(1.4px 1.4px at 26% 68%, rgba(210, 225, 255, 0.65), transparent),
    radial-gradient(1px 1px at 74% 72%, rgba(255, 240, 200, 0.7), transparent),
    radial-gradient(1.2px 1.2px at 90% 42%, rgba(255, 255, 255, 0.6), transparent),
    radial-gradient(1px 1px at 9% 46%, rgba(255, 220, 140, 0.55), transparent),
    radial-gradient(1.2px 1.2px at 52% 9%, rgba(255, 248, 220, 0.75), transparent),
    radial-gradient(1px 1px at 44% 88%, rgba(190, 212, 255, 0.5), transparent);
}

/* ---------- Overlay Screens ---------- */
.st-ov-col {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 400px;
  padding: calc(env(safe-area-inset-top, 0px) + 28px) 26px calc(env(safe-area-inset-bottom, 0px) + 28px);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.st-emblem {
  margin-bottom: 18px;
  filter: drop-shadow(0 0 26px rgba(255, 209, 102, 0.32));
  animation: st-float 4.2s ease-in-out infinite;
}
@keyframes st-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.st-badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(255, 209, 102, 0.12);
  border: 1px solid rgba(255, 209, 102, 0.34);
  color: #FFE08C;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 14px;
}
.st-ov-title {
  margin: 0;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 52px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #FFFDF7;
}
.st-ov-title.gold {
  color: #FFD166;
  text-shadow: 0 0 36px rgba(255, 209, 102, 0.45);
}
.st-ov-sub {
  margin: 12px 0 0;
  font-size: 15px;
  line-height: 1.45;
  color: #B8C2DC;
  max-width: 280px;
}
.st-count {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  width: 100%;
}
.st-tile {
  background: rgba(18, 25, 50, 0.78);
  border: 1px solid rgba(255, 214, 120, 0.22);
  border-radius: 16px;
  padding: 13px 6px 11px;
  backdrop-filter: blur(12px);
}
.st-tile b {
  display: block;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 30px;
  line-height: 1;
  color: #FFD166;
  font-variant-numeric: tabular-nums;
}
.st-tile span {
  display: block;
  margin-top: 5px;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8E9BBE;
}
.st-pill-list {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
}
.st-mini-pill {
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #D5DDF0;
  font-size: 12px;
  font-weight: 600;
}
.st-daynum {
  display: block;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 128px;
  line-height: 0.92;
  color: #FFD166;
  text-shadow: 0 0 48px rgba(255, 209, 102, 0.45);
  animation: st-pop-in 520ms cubic-bezier(.2, 1.3, .4, 1);
}
.st-daynum.still { animation: none; }
@keyframes st-pop-in {
  from { opacity: 0; transform: scale(0.75); }
  to { opacity: 1; transform: scale(1); }
}
.st-of {
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 20px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #B8C2DC;
  margin-top: 6px;
}
.st-ov-date {
  margin: 12px 0 22px;
  font-size: 15px;
  color: #96A3C4;
}

.st-primary-btn {
  margin-top: 26px;
  width: 100%;
  max-width: 280px;
  padding: 15px 22px;
  border-radius: 16px;
  border: 1px solid rgba(255, 236, 179, 0.55);
  background: linear-gradient(135deg, #FFE08A 0%, #F5B038 100%);
  color: #140D02;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(245, 176, 56, 0.3);
  transition: transform 120ms ease, filter 120ms ease;
}
.st-primary-btn.sm {
  margin-top: 0;
  max-width: none;
  padding: 12px 18px;
  font-size: 15px;
}
.st-primary-btn:active { transform: scale(0.97); }
.st-secondary-btn {
  width: 100%;
  padding: 12px 16px;
  border-radius: 14px;
  border: 1px solid rgba(255, 209, 102, 0.34);
  background: rgba(255, 209, 102, 0.1);
  color: #FFE49E;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

/* ---------- Main Star Shell ---------- */
.st-shell {
  position: relative;
  z-index: 2;
  max-width: 440px;
  min-height: 100dvh;
  margin: 0 auto;
  box-sizing: border-box;
  padding: calc(env(safe-area-inset-top, 0px) + 14px) 18px calc(env(safe-area-inset-bottom, 0px) + 18px);
  display: flex;
  flex-direction: column;
}

.st-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}
.st-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.st-brand-star {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  font-size: 17px;
  color: #FFD166;
  background: rgba(255, 209, 102, 0.12);
  border: 1px solid rgba(255, 209, 102, 0.28);
  flex-shrink: 0;
}
.st-kicker {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: #FFD166;
}
.st-date-title {
  margin: 2px 0 0;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 21px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #FFFDF7;
  line-height: 1.1;
}
.st-top-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.st-stat-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 38px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 209, 102, 0.28);
  background: rgba(18, 25, 50, 0.78);
  color: #FFFDF7;
  font-size: 14px;
  cursor: pointer;
}
.st-stat-star { color: #FFD166; font-size: 14px; }
.st-stat-sep { color: #9AA6C8; font-size: 12px; font-weight: 600; }
.st-icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(18, 25, 50, 0.76);
  color: #D5DDF0;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.st-icon-btn:active, .st-stat-pill:active { transform: scale(0.95); }

/* Missed-day Banner */
.st-missed {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 13px;
  margin-bottom: 10px;
  border-radius: 14px;
  background: rgba(245, 166, 35, 0.13);
  border: 1px solid rgba(255, 209, 102, 0.36);
}
.st-missed-t {
  font-size: 13px;
  font-weight: 600;
  color: #FFE7AC;
  line-height: 1.3;
}
.st-missed-sub {
  font-size: 12px;
  font-weight: 600;
  color: #FFD166;
  white-space: nowrap;
}
.st-missed-btn {
  padding: 6px 12px;
  border-radius: 999px;
  border: 0;
  background: #FFD166;
  color: #160F02;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

/* Period Nav & Dots */
.st-nav-wrap {
  margin-bottom: 4px;
}
.st-nav-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.st-navbtn {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(18, 25, 50, 0.72);
  color: #E7ECF8;
  font-size: 18px;
  line-height: 1;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
}
.st-navbtn:disabled { opacity: 0.25; cursor: default; }
.st-dots {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(15, 1fr);
  gap: 5px;
  padding: 4px 2px;
}
.st-dot {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  max-width: 10px;
  margin: 0 auto;
  border-radius: 50%;
  border: 0;
  padding: 0;
  background: rgba(180, 198, 238, 0.16);
}
.st-dot.pick { cursor: pointer; }
.st-dot.ok {
  background: #FFD166;
  box-shadow: 0 0 8px rgba(255, 209, 102, 0.75);
}
.st-dot.part { background: rgba(255, 209, 102, 0.45); }
.st-dot.answered { background: rgba(145, 160, 195, 0.42); }
.st-dot.miss {
  background: rgba(240, 100, 100, 0.75);
  box-shadow: 0 0 6px rgba(240, 100, 100, 0.45);
}
.st-dot.now {
  box-shadow: 0 0 0 2px #FFFDF7;
}
.st-dot.now.ok {
  background: #FFD166;
  box-shadow: 0 0 0 2px #FFFDF7, 0 0 10px rgba(255, 209, 102, 0.9);
}
.st-dot.view {
  transform: scale(1.28);
  box-shadow: 0 0 0 2px #FFD166;
}

/* ---------- Hero Star Constellation Stage ---------- */
.st-stage-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 0 6px;
}
.st-root.is-past .st-stage-wrap { flex: 0 0 auto; padding: 6px 0 2px; }
.st-root.is-past .st-stage { width: min(268px, calc(100vw - 64px)); }
.st-root.is-past .st-status-area { min-height: 32px; margin: 4px 0 6px; }
.st-stage {
  position: relative;
  width: min(352px, calc(100vw - 24px));
  aspect-ratio: 1;
  margin: 0 auto;
  touch-action: none;
}

.st-aura {
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 209, 102, 0.42) 0%, rgba(245, 166, 35, 0.14) 48%, transparent 72%);
  opacity: 0;
  transform: scale(0.82);
  pointer-events: none;
  transition: opacity 700ms ease, transform 700ms ease;
}
.st-stage.lit .st-aura {
  opacity: 1;
  transform: scale(1.1);
  animation: st-breathe 3.8s ease-in-out infinite;
}
@keyframes st-breathe {
  0%, 100% { transform: scale(1.06); opacity: 0.88; }
  50% { transform: scale(1.18); opacity: 1; }
}

.st-rays {
  position: absolute;
  inset: -4%;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  background: repeating-conic-gradient(
    from 0deg at 50% 50%,
    rgba(255, 224, 140, 0.16) 0deg 5deg,
    transparent 5deg 18deg
  );
  -webkit-mask-image: radial-gradient(circle, transparent 16%, #000 44%, transparent 72%);
  mask-image: radial-gradient(circle, transparent 16%, #000 44%, transparent 72%);
  transition: opacity 800ms ease;
}
.st-stage.lit .st-rays {
  opacity: 1;
  animation: st-spin 36s linear infinite;
}
@keyframes st-spin { to { transform: rotate(360deg); } }

.st-shockwave {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 64px;
  height: 64px;
  margin: -32px 0 0 -32px;
  border-radius: 50%;
  border: 3px solid #FFF2BE;
  box-shadow: 0 0 28px rgba(255, 209, 102, 0.85);
  pointer-events: none;
  animation: st-wave 1.1s cubic-bezier(.16, .84, .3, 1) forwards;
}
@keyframes st-wave {
  0% { transform: scale(0.5); opacity: 1; }
  100% { transform: scale(6.2); opacity: 0; }
}

.st-motes {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.st-motes i {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #FFF2BE;
  box-shadow: 0 0 10px #FFD166;
  animation: st-mote 3.6s ease-in-out infinite;
}
.st-motes .m1 { left: 22%; top: 24%; animation-delay: 0s; }
.st-motes .m2 { left: 78%; top: 22%; animation-delay: 0.7s; }
.st-motes .m3 { left: 16%; top: 68%; animation-delay: 1.4s; }
.st-motes .m4 { left: 82%; top: 66%; animation-delay: 2.1s; }
.st-motes .m5 { left: 50%; top: 10%; animation-delay: 1.1s; }
.st-motes .m6 { left: 50%; top: 86%; animation-delay: 2.6s; }
@keyframes st-mote {
  0%, 100% { transform: translateY(0) scale(0.6); opacity: 0.25; }
  50% { transform: translateY(-10px) scale(1.25); opacity: 1; }
}

.st-svg {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.st-stage.ignite .st-svg {
  animation: st-star-pop 760ms cubic-bezier(.2, 1.45, .35, 1);
}
@keyframes st-star-pop {
  0% { transform: scale(0.92); }
  45% { transform: scale(1.08); }
  100% { transform: scale(1); }
}

.st-center {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.st-center-num {
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: #FFFDF7;
  letter-spacing: 0.04em;
  line-height: 1;
}
.st-center-num span {
  font-size: 16px;
  color: #93A0C2;
  font-weight: 500;
}
.st-center.lit .st-center-star {
  font-size: 26px;
  line-height: 1;
  color: #2B1A02;
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.85);
}
.st-center.lit .st-center-lbl {
  margin-top: 2px;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #3D2504;
}

/* ---------- The 5 Interactive Point Nodes ---------- */
.st-node-wrap {
  position: absolute;
  z-index: 5;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.st-node {
  position: relative;
  width: 66px;
  height: 66px;
  border-radius: 50%;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  touch-action: none;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
  display: grid;
  place-items: center;
  transition: transform 180ms cubic-bezier(.2, 1.3, .4, 1);
}
.st-node-wrap.holding .st-node {
  transform: scale(1.13);
}
.st-node-core {
  position: relative;
  z-index: 2;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 35% 30%, #1F2A52 0%, #101730 100%);
  border: 1.5px solid rgba(190, 208, 248, 0.28);
  color: #CBD6F2;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.14);
  transition: background 240ms ease, border-color 240ms ease, color 240ms ease, box-shadow 240ms ease;
}
.st-node-wrap.holding .st-node-core {
  background: radial-gradient(circle at 35% 30%, #523B12 0%, #241A08 100%);
  border-color: #FFD166;
  color: #FFF3C4;
  box-shadow: 0 0 26px rgba(255, 209, 102, 0.55);
}
.st-node-wrap.yes .st-node-core {
  background: radial-gradient(circle at 30% 25%, #FFF4CE 0%, #FFD166 55%, #D98B1C 100%);
  border-color: #FFF7DC;
  color: #1C1102;
  box-shadow: 0 0 24px rgba(255, 209, 102, 0.65), inset 0 1px 2px rgba(255, 255, 255, 0.7);
}
.st-node-wrap.no .st-node-core {
  background: rgba(24, 30, 50, 0.9);
  border-color: rgba(240, 100, 100, 0.45);
  color: #E08A8A;
}

.st-ring {
  position: absolute;
  inset: -1px;
  width: 68px;
  height: 68px;
  transform: rotate(-90deg);
  pointer-events: none;
}
.st-ring-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.08);
  stroke-width: 3.5;
}
.st-ring-fill {
  fill: none;
  stroke: #FFD166;
  stroke-width: 4;
  stroke-linecap: round;
  filter: drop-shadow(0 0 6px rgba(255, 209, 102, 0.85));
}
.st-node-wrap.yes .st-ring-fill {
  stroke: #FFF0B8;
  opacity: 0.7;
}

.st-node-lbl {
  position: absolute;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: #D5DDF2;
  text-shadow: 0 2px 8px rgba(4, 6, 16, 0.95);
  pointer-events: none;
}
.st-node-wrap.yes .st-node-lbl { color: #FFE39A; }
.st-node-wrap.pos-top .st-node-lbl { bottom: calc(100% + 4px); left: 50%; transform: translateX(-50%); }
.st-node-wrap.pos-right .st-node-lbl { top: calc(100% + 3px); left: 50%; transform: translateX(-50%); }
.st-node-wrap.pos-left .st-node-lbl { top: calc(100% + 3px); left: 50%; transform: translateX(-50%); }
.st-node-wrap.pos-bottom-right .st-node-lbl { top: calc(100% + 4px); left: 50%; transform: translateX(-50%); }
.st-node-wrap.pos-bottom-left .st-node-lbl { top: calc(100% + 4px); left: 50%; transform: translateX(-50%); }

/* ---------- Live Status Area ---------- */
.st-status-area {
  min-height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 12px 0 8px;
}
.st-hint {
  margin: 0;
  font-size: 13px;
  color: #93A0C2;
  text-align: center;
}
.st-hold-pill {
  width: 100%;
  max-width: 300px;
  padding: 10px 14px;
  border-radius: 14px;
  background: rgba(255, 209, 102, 0.12);
  border: 1px solid rgba(255, 209, 102, 0.42);
  text-align: center;
  font-size: 13px;
  color: #FFE7A8;
}
.st-hold-bar {
  margin-top: 7px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}
.st-hold-bar > i {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #F5A623, #FFF2BE);
}
.st-complete-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 16px;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(255, 209, 102, 0.2) 0%, rgba(217, 139, 28, 0.12) 100%);
  border: 1px solid rgba(255, 219, 128, 0.48);
  box-shadow: 0 8px 26px rgba(255, 209, 102, 0.16);
}
.st-cb-ico {
  font-size: 22px;
  color: #FFD166;
  text-shadow: 0 0 12px rgba(255, 209, 102, 0.8);
}
.st-complete-banner b {
  display: block;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 16px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #FFF4CE;
}
.st-complete-banner span {
  display: block;
  font-size: 12px;
  color: #D8C59A;
}

/* ---------- Past-Day Backfill Panel ---------- */
.st-backfill-panel {
  margin: 4px 0 12px;
  padding: 12px;
  border-radius: 18px;
  background: rgba(16, 22, 46, 0.82);
  border: 1px solid rgba(255, 214, 120, 0.18);
  backdrop-filter: blur(12px);
}
.st-bf-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.st-bf-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
}
.st-bf-row.yes { background: rgba(255, 209, 102, 0.1); }
.st-bf-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #EDF1FA;
}
.st-bf-btns {
  display: flex;
  gap: 6px;
}
.st-bf-btn {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: #AEB8D4;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.st-bf-btn.yes.on {
  background: #FFD166;
  border-color: #FFF0B8;
  color: #1A1102;
}
.st-bf-btn.no.on {
  background: rgba(240, 100, 100, 0.25);
  border-color: rgba(240, 100, 100, 0.6);
  color: #FFC6C6;
}
.st-bf-actions {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* ---------- Bottom Tool Dock ---------- */
.st-dock {
  margin-top: auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  padding: 8px;
  border-radius: 20px;
  background: rgba(15, 21, 43, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.09);
  backdrop-filter: blur(16px);
}
.st-dock-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 9px 4px;
  border-radius: 14px;
  border: 0;
  background: transparent;
  color: #B4C0DE;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}
.st-dock-btn:active {
  background: rgba(255, 209, 102, 0.12);
  color: #FFE49E;
}
.st-dock-badge {
  position: absolute;
  top: 4px;
  right: 12px;
  min-width: 17px;
  height: 17px;
  padding: 0 5px;
  border-radius: 999px;
  background: #FFD166;
  color: #160F02;
  font-style: normal;
  font-size: 10px;
  font-weight: 800;
  display: grid;
  place-items: center;
}

/* ---------- Confirm Modal ---------- */
.st-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 400;
  background: rgba(4, 6, 15, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  animation: st-fade-in 180ms ease-out;
}
.st-modal {
  width: 100%;
  max-width: 330px;
  padding: 24px 22px 20px;
  border-radius: 24px;
  background: linear-gradient(165deg, #161E3C 0%, #0C1124 100%);
  border: 1px solid rgba(255, 214, 120, 0.34);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.7), 0 0 40px rgba(255, 209, 102, 0.12);
  text-align: center;
}
.st-modal-ico {
  width: 56px;
  height: 56px;
  margin: 0 auto 14px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(255, 209, 102, 0.16);
  border: 1.5px solid rgba(255, 209, 102, 0.48);
  color: #FFD166;
}
.st-modal h2 {
  margin: 0;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 23px;
  font-weight: 600;
  color: #FFFDF7;
  letter-spacing: 0.02em;
}
.st-modal-sub {
  margin: 8px 0 20px;
  font-size: 14px;
  color: #AEB8D4;
}
.st-modal-sub b { color: #FFE49E; }
.st-modal-btns {
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 10px;
}
.st-modal-no {
  padding: 13px 14px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #CBD4EC;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}
.st-modal-yes {
  padding: 13px 14px;
  border-radius: 14px;
  border: 1px solid rgba(255, 240, 184, 0.65);
  background: linear-gradient(135deg, #FFE08A 0%, #F5B038 100%);
  color: #1A1102;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(245, 176, 56, 0.3);
}
.st-modal-yes:active, .st-modal-no:active { transform: scale(0.97); }

/* Reduced motion */
html.rm .st-emblem, html.rm .st-aura, html.rm .st-rays, html.rm .st-motes i, html.rm .st-shockwave { animation: none !important; }
@media (prefers-reduced-motion: reduce) {
  .st-emblem, .st-aura, .st-rays, .st-motes i, .st-shockwave { animation: none !important; }
}
`;
