import { useState, useEffect, useRef, useMemo } from "react";
import { createRoot } from "react-dom/client";

/* =====================================================================
   Bare-minimums Habits app (v2).
   Uses NEW localStorage keys so the full-app v1 data stays untouched.
   Do not reuse raphael-weekday-habits-v1 / config-v2 / migration-v3.
   ===================================================================== */

const KEY_DAYS = "habits-v2-days";
const KEY_HERO = "habits-v2-hero";
const KEY_TASKS = "habits-v2-tasks";
const TRACKING_START = "2026-11-30";

type HabitId = "gym" | "cook" | "hygiene" | "steps" | "pray";
type CookKey = "breakfast" | "lunch" | "dinner";
type DayLog = {
  gym: boolean;
  steps: boolean;
  pray: boolean;
  cook: Record<CookKey, boolean>;
  hygiene: { shower: boolean; brushAm: boolean; brushPm: boolean };
};
type TaskItem = { id: string; label: string; done: boolean; source: "steve" | "local" };
type DayMap = Record<string, DayLog>;
type TaskMap = Record<string, TaskItem[]>;
type Sheet = "cook" | "hygiene" | "brush" | "tasks" | "hero" | null;

const HABIT_ORDER: HabitId[] = ["gym", "cook", "hygiene", "steps", "pray"];

const COLORS: Record<HabitId, { accent: string; soft: string; deep: string }> = {
  gym: { accent: "#3DCF7A", soft: "rgba(61,207,122,.18)", deep: "#1B8A4A" },
  cook: { accent: "#E8A03D", soft: "rgba(232,160,61,.18)", deep: "#A66B14" },
  hygiene: { accent: "#3DB8C8", soft: "rgba(61,184,200,.18)", deep: "#1A7A88" },
  steps: { accent: "#8B84F0", soft: "rgba(139,132,240,.18)", deep: "#534BC0" },
  pray: { accent: "#D4B15A", soft: "rgba(212,177,90,.20)", deep: "#8A6E22" },
};

const LABELS: Record<HabitId, string> = {
  gym: "Gym",
  cook: "Cook",
  hygiene: "Hygiene",
  steps: "Steps",
  pray: "Pray",
};

const COOK_ITEMS: { key: CookKey; label: string }[] = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "dinner", label: "Dinner" },
];

function emptyDay(): DayLog {
  return {
    gym: false,
    steps: false,
    pray: false,
    cook: { breakfast: false, lunch: false, dinner: false },
    hygiene: { shower: false, brushAm: false, brushPm: false },
  };
}

const pad = (n: number): string => String(n).padStart(2, "0");
function keyOf(d: Date): string {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}
function msUntilMidnight(from: Date): number {
  const next = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  return next.getTime() - from.getTime();
}
function slug(s: string): string {
  return s.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").slice(0, 60);
}
function newId(): string {
  return "t" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
}

function cookDone(d: DayLog): number {
  return COOK_ITEMS.filter((i) => d.cook[i.key]).length;
}
function hygDone(d: DayLog): number {
  return (d.hygiene.shower ? 1 : 0) + (d.hygiene.brushAm ? 1 : 0) + (d.hygiene.brushPm ? 1 : 0);
}
function isHabitDone(id: HabitId, d: DayLog): boolean {
  if (id === "gym") return d.gym;
  if (id === "steps") return d.steps;
  if (id === "pray") return d.pray;
  if (id === "cook") return cookDone(d) === 3;
  return hygDone(d) === 3;
}
function habitProgress(id: HabitId, d: DayLog): { done: number; total: number } | null {
  if (id === "cook") return { done: cookDone(d), total: 3 };
  if (id === "hygiene") return { done: hygDone(d), total: 3 };
  return null;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    /* ignore */
  }
  return fallback;
}
function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

function buzz(ms = 10): void {
  try {
    if ("vibrate" in navigator) navigator.vibrate(ms);
  } catch {
    /* not supported */
  }
}

const CSS = `
:root {
  --bg: #0B0C0E;
  --bg-elev: #121417;
  --card: #181B20;
  --card-2: #1E2228;
  --line: rgba(255,255,255,.08);
  --line-strong: rgba(255,255,255,.14);
  --text: #F4F4F5;
  --text-2: #9A9AA3;
  --text-3: #6E6E76;
  --red: #FF453A;
  --shadow: 0 18px 40px rgba(0,0,0,.38);
  --radius-xl: 28px;
  --radius-lg: 22px;
  --ease: cubic-bezier(.22,.9,.28,1);
  --spring: cubic-bezier(.34,1.4,.64,1);
}
* { box-sizing: border-box; }
html, body, #root {
  margin: 0; padding: 0;
  min-height: 100%; min-height: 100dvh;
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: transparent;
  color-scheme: dark;
  overflow-x: hidden;
}
body { overscroll-behavior: none; }
button { font-family: inherit; cursor: pointer; border: none; background: none; color: inherit; -webkit-touch-callout: none; user-select: none; }
input { font-family: inherit; font-size: 16px; }

.app {
  min-height: 100dvh;
  padding-top: calc(env(safe-area-inset-top, 0px) + 18px);
  padding-left: calc(env(safe-area-inset-left, 0px) + 20px);
  padding-right: calc(env(safe-area-inset-right, 0px) + 20px);
  padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 118px);
  max-width: 430px;
  margin: 0 auto;
  position: relative;
}
.header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 22px;
}
.kicker {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--text-3);
  margin: 0 0 4px;
}
.title {
  margin: 0;
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.05;
}
.date {
  margin: 6px 0 0;
  font-size: 16px;
  color: var(--text-2);
  font-weight: 500;
}
.icon-btn {
  width: 44px; height: 44px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: var(--card);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 220ms var(--spring), background 200ms var(--ease);
}
.icon-btn:active { transform: scale(.92); background: var(--card-2); }

.hero, .tile, .row, .chip, .fab, .add-btn, .icon-btn, .sheet-close {
  transition: transform 280ms var(--spring), box-shadow 220ms var(--ease), background 280ms var(--ease), border-color 280ms var(--ease);
}
.pressable:active { transform: scale(.96); }

.hero {
  position: relative;
  width: 100%;
  min-height: 200px;
  border-radius: var(--radius-xl);
  border: 1px solid var(--line);
  background: var(--card);
  padding: 22px 22px 20px;
  text-align: left;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(0,0,0,.22);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}
.hero.done { border-color: transparent; }
.hero-glow {
  position: absolute; inset: -40% -20% auto auto;
  width: 240px; height: 240px; border-radius: 50%;
  filter: blur(40px); opacity: .35; pointer-events: none;
  transition: opacity 400ms var(--ease);
}
.hero.done .hero-glow { opacity: .55; }
.hero-top { position: relative; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.hero-well {
  width: 56px; height: 56px; border-radius: 18px;
  display: flex; align-items: center; justify-content: center;
}
.focus {
  font-size: 12px; font-weight: 600; letter-spacing: .14em;
  text-transform: uppercase; color: var(--text-2);
  margin: 0 0 6px;
}
.hero-name { margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -.03em; line-height: 1.05; }
.hero-sub { margin: 6px 0 0; font-size: 15px; color: var(--text-2); font-weight: 500; }
.bar { height: 6px; border-radius: 99px; background: rgba(255,255,255,.08); overflow: hidden; }
.bar > span { display: block; height: 100%; border-radius: 99px; transition: width 500ms var(--ease); }

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 14px;
}
.tile {
  position: relative;
  min-height: 176px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  background: var(--card);
  padding: 16px;
  text-align: left;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 8px 20px rgba(0,0,0,.16);
}
.tile.done { border-color: transparent; }
.tile-well {
  width: 40px; height: 40px; border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
}
.tile-name { margin: 0; font-size: 18px; font-weight: 650; letter-spacing: -.02em; }
.tile-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.prog {
  font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums;
  color: var(--text-2);
}
.check {
  width: 28px; height: 28px; border-radius: 99px;
  display: inline-flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.check.pop { animation: pop 420ms var(--spring); }
@keyframes pop { 0% { transform: scale(.6); } 60% { transform: scale(1.12); } 100% { transform: scale(1); } }

.fab-space { height: 0; }
.fab {
  position: fixed;
  right: calc(env(safe-area-inset-right, 0px) + 20px);
  bottom: calc(env(safe-area-inset-bottom, 0px) + 22px);
  width: 56px; height: 56px;
  border-radius: 20px;
  background: #F4F4F5;
  color: #111;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 10px 28px rgba(0,0,0,.4);
  z-index: 30;
}
.fab:active { transform: scale(.92); }
.badge {
  position: absolute; top: -5px; right: -5px;
  min-width: 22px; height: 22px; padding: 0 6px;
  border-radius: 99px; background: var(--red); color: #fff;
  font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid var(--bg);
}

.backdrop {
  position: fixed; inset: 0; z-index: 40;
  background: rgba(0,0,0,.52);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  animation: fade .24s var(--ease);
}
.backdrop.nested { background: rgba(0,0,0,.25); }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }

.sheet {
  position: fixed; left: 0; right: 0; bottom: 0;
  max-width: 430px; margin: 0 auto;
  background: #16181C;
  border: 1px solid var(--line);
  border-bottom: none;
  border-radius: 28px 28px 0 0;
  padding: 10px 20px calc(env(safe-area-inset-bottom, 0px) + 20px);
  z-index: 41;
  box-shadow: 0 -16px 50px rgba(0,0,0,.45);
  animation: up 380ms var(--spring);
  max-height: min(86dvh, 720px);
  display: flex; flex-direction: column;
}
.sheet.nested { z-index: 43; }
@keyframes up { from { transform: translateY(110%); } to { transform: none; } }
.handle { width: 40px; height: 5px; border-radius: 99px; background: rgba(255,255,255,.22); margin: 0 auto 14px; flex-shrink: 0; }
.sheet-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.sheet-title { margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -.02em; }
.sheet-close {
  min-width: 44px; height: 36px; padding: 0 12px;
  border-radius: 12px; background: var(--card-2); color: var(--text-2);
  font-size: 15px; font-weight: 600;
}
.sheet-close:active { transform: scale(.95); }
.rows { display: flex; flex-direction: column; gap: 10px; overflow: auto; }
.row {
  width: 100%;
  min-height: 64px;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: var(--card);
  padding: 12px 14px;
  display: flex; align-items: center; gap: 14px;
  text-align: left;
}
.row:active { transform: scale(.98); }
.row.done { background: var(--card-2); }
.row-label { flex: 1; min-width: 0; font-size: 17px; font-weight: 600; }
.row-note { display: block; margin-top: 2px; font-size: 13px; font-weight: 500; color: var(--text-3); }
.chev { color: var(--text-3); }

.composer { display: flex; gap: 8px; margin-top: 14px; }
.composer input {
  flex: 1; min-width: 0; min-height: 46px; padding: 0 14px;
  border-radius: 14px; border: 1px solid var(--line); background: var(--bg-elev); color: var(--text);
  outline: none;
}
.composer input:focus { border-color: var(--line-strong); }
.add-btn {
  min-width: 64px; height: 46px; padding: 0 16px;
  border-radius: 14px; background: #F4F4F5; color: #111; font-weight: 650; font-size: 15px;
}
.add-btn:active { transform: scale(.96); }
.empty { text-align: center; color: var(--text-3); font-size: 15px; padding: 22px 8px; }

.toast {
  position: fixed; left: 20px; right: 20px;
  bottom: calc(env(safe-area-inset-bottom, 0px) + 92px);
  max-width: 390px; margin: 0 auto;
  background: #F4F4F5; color: #111;
  border-radius: 16px; padding: 12px 16px;
  font-size: 15px; font-weight: 600;
  box-shadow: var(--shadow); z-index: 50;
  animation: toast 360ms var(--spring);
  text-align: center;
}
@keyframes toast { from { opacity: 0; transform: translateY(16px) scale(.96); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .hero, .tile, .row, .chip, .fab, .add-btn, .icon-btn, .sheet-close, .bar > span, .hero-glow { transition: none !important; }
  .sheet, .backdrop, .toast, .check.pop { animation: none !important; }
  .pressable:active, .fab:active, .icon-btn:active, .row:active, .add-btn:active { transform: none; }
}
`;

/* ---------- icons ---------- */
function Svg(props: { children: any; size?: number; stroke?: string }) {
  const s = props.size || 22;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {props.children}
    </svg>
  );
}
function IconGym({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <Svg size={size}>
      <path d="M3.5 10.5v3M6.5 8.5v7M17.5 8.5v7M20.5 10.5v3M6.5 12h11" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
    </Svg>
  );
}
function IconCook({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <Svg size={size}>
      <path d="M5 14c0-3.2 2.8-6 7-6s7 2.8 7 6v1H5v-1z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 16.5h16M8 8.5V6.5M12 7.5V5M16 8.5V6.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}
function IconHygiene({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <Svg size={size}>
      <path d="M12 3.5s5 5.2 5 9a5 5 0 1 1-10 0c0-3.8 5-9 5-9z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    </Svg>
  );
}
function IconSteps({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <Svg size={size}>
      <path d="M8.4 6.2c1.15 0 2.05.95 2.05 2.15 0 1.85-1.2 3.55-2.3 3.55-1.15 0-2.05-.95-2.05-2.15 0-1.85 1.2-3.55 2.3-3.55z" fill={color} />
      <path d="M8.15 12.5c.85 0 1.45.55 1.45 1.2 0 1-.7 1.85-1.5 1.85-.85 0-1.45-.55-1.45-1.2 0-1 .7-1.85 1.5-1.85z" fill={color} />
      <path d="M15.7 10.1c1.15 0 2.05.95 2.05 2.15 0 1.85-1.2 3.55-2.3 3.55-1.15 0-2.05-.95-2.05-2.15 0-1.85 1.2-3.55 2.3-3.55z" fill={color} />
      <path d="M15.45 16.4c.85 0 1.45.55 1.45 1.2 0 1-.7 1.85-1.5 1.85-.85 0-1.45-.55-1.45-1.2 0-1 .7-1.85 1.5-1.85z" fill={color} />
    </Svg>
  );
}
function IconPray({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <Svg size={size}>
      <path d="M12 3.5l.7 2.1H15l-1.8 1.3.7 2.1L12 7.7 10.1 9l.7-2.1L9 5.6h2.3L12 3.5z" fill={color} />
      <path d="M9.2 12.2c0-1.2.8-2.2 2-2.6.3 1.3 1.4 2.3 2.8 2.6 0 3.2-1.4 6.3-4.8 8-3.4-1.7-4.8-4.8-4.8-8 .9.1 1.8-.3 2.4-.9.6.8 1.5 1.3 2.4 1.5z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
    </Svg>
  );
}
function IconCheck({ size = 16, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <svg className="check-svg" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5.5 12.8l4.2 4.2L18.8 7.6" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconGear({ size = 20 }: { size?: number }) {
  return (
    <Svg size={size}>
      <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M19.2 13.3a7.6 7.6 0 0 0 0-2.6l1.7-1.3-1.6-2.8-2 .6a7.7 7.7 0 0 0-2.2-1.3L14.6 3h-3.2l-.5 2-2.2 1.2-2-.6L5.1 8.4 6.8 9.7a7.6 7.6 0 0 0 0 2.6L5.1 13.6l1.6 2.8 2-.6 2.2 1.3.5 1.9h3.2l.5-2 2.2-1.2 2 .6 1.6-2.8-1.7-1.3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </Svg>
  );
}
function IconList({ size = 22 }: { size?: number }) {
  return (
    <Svg size={size}>
      <path d="M9 7h11M9 12h11M9 17h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 7h.01M4 12h.01M4 17h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  );
}
function IconChevron() {
  return (
    <svg className="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
const ICONS: Record<HabitId, (p: { size?: number; color?: string }) => any> = {
  gym: IconGym,
  cook: IconCook,
  hygiene: IconHygiene,
  steps: IconSteps,
  pray: IconPray,
};

function CheckBadge({ on, color, size = 28 }: { on: boolean; color: string; size?: number }) {
  return (
    <span
      className={"check" + (on ? " pop" : "")}
      style={{
        width: size,
        height: size,
        border: on ? "none" : "2px solid rgba(255,255,255,.22)",
        background: on ? color : "transparent",
      }}
    >
      {on ? <IconCheck size={Math.round(size * 0.58)} /> : null}
    </span>
  );
}

/* ---------- app ---------- */
function App() {
  const [today, setToday] = useState<Date>(() => new Date());
  const todayKey = keyOf(today);
  const [days, setDays] = useState<DayMap>(() => readJson<DayMap>(KEY_DAYS, {}));
  const [hero, setHero] = useState<HabitId>(() => {
    const v = readJson<string>(KEY_HERO, "gym");
    return HABIT_ORDER.indexOf(v as HabitId) >= 0 ? (v as HabitId) : "gym";
  });
  const [tasks, setTasks] = useState<TaskMap>(() => readJson<TaskMap>(KEY_TASKS, {}));
  const [sheet, setSheet] = useState<Sheet>(null);
  const [toast, setToast] = useState<string>("");
  const [draft, setDraft] = useState<string>("");
  const hold = useRef<number | null>(null);
  const held = useRef(false);

  const day: DayLog = days[todayKey] || emptyDay();
  const todayTasks: TaskItem[] = tasks[todayKey] || [];
  const openTasks = todayTasks.filter((t) => !t.done).length;

  useEffect(() => writeJson(KEY_DAYS, days), [days]);
  useEffect(() => writeJson(KEY_HERO, hero), [hero]);
  useEffect(() => writeJson(KEY_TASKS, tasks), [tasks]);

  useEffect(() => {
    const t = window.setTimeout(() => setToday(new Date()), msUntilMidnight(new Date()) + 250);
    return () => window.clearTimeout(t);
  }, [todayKey]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 1800);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    let cancelled = false;
    fetch("./tasks.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : {}))
      .then((data: Record<string, string[]>) => {
        if (cancelled || !data || typeof data !== "object") return;
        setTasks((prev) => {
          const next: TaskMap = { ...prev };
          Object.keys(data).forEach((date) => {
            if (date < TRACKING_START) return;
            const labels = Array.isArray(data[date]) ? data[date] : [];
            const existing = next[date] ? next[date].slice() : [];
            const locals = existing.filter((t) => t.source === "local");
            const merged: TaskItem[] = labels.map((label) => {
              const id = "steve:" + date + ":" + slug(label);
              const found = existing.find((t) => t.id === id || (t.source === "steve" && t.label === label));
              return { id, label, done: found ? found.done : false, source: "steve" as const };
            });
            next[date] = merged.concat(locals);
          });
          return next;
        });
      })
      .catch(() => {
        /* offline: keep local */
      });
    return () => {
      cancelled = true;
    };
  }, [todayKey]);

  const patchDay = (fn: (d: DayLog) => DayLog): void => {
    setDays((prev) => {
      const cur = prev[todayKey] || emptyDay();
      return { ...prev, [todayKey]: fn({ ...cur, cook: { ...cur.cook }, hygiene: { ...cur.hygiene } }) };
    });
  };

  const toggleSimple = (id: "gym" | "steps" | "pray"): void => {
    patchDay((d) => ({ ...d, [id]: !d[id] }));
    buzz();
  };
  const setHeroTo = (id: HabitId): void => {
    setHero(id);
    setToast(LABELS[id] + " is now emphasized");
    buzz(16);
  };

  const onCardClick = (id: HabitId): void => {
    if (held.current) {
      held.current = false;
      return;
    }
    if (id === "cook") setSheet("cook");
    else if (id === "hygiene") setSheet("hygiene");
    else toggleSimple(id);
  };
  const clearHold = (): void => {
    if (hold.current !== null) {
      window.clearTimeout(hold.current);
      hold.current = null;
    }
  };
  const startHold = (id: HabitId): void => {
    held.current = false;
    clearHold();
    hold.current = window.setTimeout(() => {
      held.current = true;
      setHeroTo(id);
    }, 520);
  };

  const toggleTask = (id: string): void => {
    setTasks((prev) => {
      const list = (prev[todayKey] || []).map((t) => (t.id === id ? { ...t, done: !t.done } : t));
      return { ...prev, [todayKey]: list };
    });
    buzz();
  };
  const addTask = (): void => {
    const label = draft.trim();
    if (!label) return;
    setTasks((prev) => {
      const list = (prev[todayKey] || []).concat([{ id: "local:" + newId(), label, done: false, source: "local" }]);
      return { ...prev, [todayKey]: list };
    });
    setDraft("");
    buzz();
  };

  const dateLabel = today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const gridIds = HABIT_ORDER.filter((id) => id !== hero);

  const renderIcon = (id: HabitId, size: number) => {
    const I = ICONS[id];
    return <I size={size} color={COLORS[id].accent} />;
  };

  const cardInner = (id: HabitId, heroCard: boolean) => {
    const c = COLORS[id];
    const done = isHabitDone(id, day);
    const prog = habitProgress(id, day);
    const hasMenu = id === "cook" || id === "hygiene";
    return (
      <>
        <div className={heroCard ? "hero-top" : "tile-meta"} style={heroCard ? undefined : { alignItems: "flex-start" }}>
          <div className={heroCard ? "hero-well" : "tile-well"} style={{ background: c.soft }}>
            {renderIcon(id, heroCard ? 28 : 22)}
          </div>
          {heroCard ? <CheckBadge on={done} color={c.accent} size={34} /> : <CheckBadge on={done} color={c.accent} />}
        </div>
        <div>
          {heroCard ? <p className="focus">Today's focus</p> : null}
          <p className={heroCard ? "hero-name" : "tile-name"}>{LABELS[id]}</p>
          {heroCard && prog ? (
            <p className="hero-sub">
              {prog.done} of {prog.total} done
            </p>
          ) : null}
          {!heroCard ? (
            <div className="tile-meta" style={{ marginTop: 8 }}>
              <span className="prog">{prog ? prog.done + "/" + prog.total : ""}</span>
              {hasMenu ? <IconChevron /> : null}
            </div>
          ) : null}
          {heroCard && prog ? (
            <div className="bar" style={{ marginTop: 14 }}>
              <span style={{ width: (prog.done / prog.total) * 100 + "%", background: c.accent }} />
            </div>
          ) : null}
        </div>
      </>
    );
  };

  const cardStyle = (id: HabitId, done: boolean): any => {
    const c = COLORS[id];
    return {
      background: done ? "linear-gradient(180deg, " + c.soft + " 0%, #181B20 100%)" : undefined,
      boxShadow: done ? "0 10px 28px " + c.soft + ", 0 0 0 1px " + c.accent + "55" : undefined,
      borderColor: done ? c.accent + "66" : undefined,
    };
  };

  return (
    <div className="app">
      <style>{CSS}</style>
      <header className="header">
        <div>
          <p className="kicker">Habits</p>
          <h1 className="title">Today</h1>
          <p className="date">{dateLabel}</p>
        </div>
        <button className="icon-btn" aria-label="Choose emphasized habit" onClick={() => setSheet("hero")}>
          <IconGear />
        </button>
      </header>

      <button
        className={"hero pressable" + (isHabitDone(hero, day) ? " done" : "")}
        style={cardStyle(hero, isHabitDone(hero, day))}
        onClick={() => onCardClick(hero)}
        onPointerDown={() => startHold(hero)}
        onPointerUp={clearHold}
        onPointerLeave={clearHold}
        onPointerCancel={clearHold}
        onContextMenu={(e) => e.preventDefault()}
        aria-pressed={isHabitDone(hero, day)}
      >
        <span className="hero-glow" style={{ background: COLORS[hero].accent }} />
        {cardInner(hero, true)}
      </button>

      <div className="grid">
        {gridIds.map((id) => (
          <button
            key={id}
            className={"tile pressable" + (isHabitDone(id, day) ? " done" : "")}
            style={cardStyle(id, isHabitDone(id, day))}
            onClick={() => onCardClick(id)}
            onPointerDown={() => startHold(id)}
            onPointerUp={clearHold}
            onPointerLeave={clearHold}
            onPointerCancel={clearHold}
            onContextMenu={(e) => e.preventDefault()}
            aria-pressed={isHabitDone(id, day)}
            aria-label={LABELS[id]}
          >
            {cardInner(id, false)}
          </button>
        ))}
      </div>

      <button className="fab" aria-label={"Today's tasks, " + openTasks + " open"} onClick={() => setSheet("tasks")}>
        <IconList size={24} />
        {openTasks > 0 ? <span className="badge">{openTasks > 9 ? "9+" : openTasks}</span> : null}
      </button>

      {sheet === "cook" || sheet === "hygiene" || sheet === "brush" || sheet === "tasks" || sheet === "hero" ? (
        <div
          className={"backdrop" + (sheet === "brush" ? " nested" : "")}
          onClick={() => setSheet(sheet === "brush" ? "hygiene" : null)}
        />
      ) : null}

      {sheet === "cook" ? (
        <div className="sheet" role="dialog" aria-label="Cook">
          <div className="handle" />
          <div className="sheet-head">
            <h2 className="sheet-title">Cook</h2>
            <button className="sheet-close" onClick={() => setSheet(null)}>
              Done
            </button>
          </div>
          <div className="rows">
            {COOK_ITEMS.map((item) => {
              const on = day.cook[item.key];
              return (
                <button
                  key={item.key}
                  className={"row" + (on ? " done" : "")}
                  onClick={() => {
                    patchDay((d) => ({ ...d, cook: { ...d.cook, [item.key]: !d.cook[item.key] } }));
                    buzz();
                  }}
                  aria-pressed={on}
                >
                  <CheckBadge on={on} color={COLORS.cook.accent} />
                  <span className="row-label">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {sheet === "hygiene" || sheet === "brush" ? (
        <div className="sheet" role="dialog" aria-label="Hygiene">
          <div className="handle" />
          <div className="sheet-head">
            <h2 className="sheet-title">Hygiene</h2>
            <button className="sheet-close" onClick={() => setSheet(null)}>
              Done
            </button>
          </div>
          <div className="rows">
            <button
              className={"row" + (day.hygiene.shower ? " done" : "")}
              onClick={() => {
                patchDay((d) => ({ ...d, hygiene: { ...d.hygiene, shower: !d.hygiene.shower } }));
                buzz();
              }}
              aria-pressed={day.hygiene.shower}
            >
              <CheckBadge on={day.hygiene.shower} color={COLORS.hygiene.accent} />
              <span className="row-label">Shower</span>
            </button>
            <button className="row" onClick={() => setSheet("brush")} aria-label="Brush teeth">
              <CheckBadge on={day.hygiene.brushAm && day.hygiene.brushPm} color={COLORS.hygiene.accent} />
              <span className="row-label">
                Brush teeth
                <span className="row-note">
                  {(day.hygiene.brushAm ? 1 : 0) + (day.hygiene.brushPm ? 1 : 0)} of 2
                </span>
              </span>
              <IconChevron />
            </button>
          </div>
        </div>
      ) : null}

      {sheet === "brush" ? (
        <>
          <div className="backdrop nested" onClick={() => setSheet("hygiene")} />
          <div className="sheet nested" role="dialog" aria-label="Brush teeth">
            <div className="handle" />
            <div className="sheet-head">
              <h2 className="sheet-title">Brush teeth</h2>
              <button className="sheet-close" onClick={() => setSheet("hygiene")}>
                Back
              </button>
            </div>
            <div className="rows">
              <button
                className={"row" + (day.hygiene.brushAm ? " done" : "")}
                onClick={() => {
                  patchDay((d) => ({ ...d, hygiene: { ...d.hygiene, brushAm: !d.hygiene.brushAm } }));
                  buzz();
                }}
                aria-pressed={day.hygiene.brushAm}
              >
                <CheckBadge on={day.hygiene.brushAm} color={COLORS.hygiene.accent} />
                <span className="row-label">Morning</span>
              </button>
              <button
                className={"row" + (day.hygiene.brushPm ? " done" : "")}
                onClick={() => {
                  patchDay((d) => ({ ...d, hygiene: { ...d.hygiene, brushPm: !d.hygiene.brushPm } }));
                  buzz();
                }}
                aria-pressed={day.hygiene.brushPm}
              >
                <CheckBadge on={day.hygiene.brushPm} color={COLORS.hygiene.accent} />
                <span className="row-label">Night</span>
              </button>
            </div>
          </div>
        </>
      ) : null}

      {sheet === "tasks" ? (
        <div className="sheet" role="dialog" aria-label="Today's tasks">
          <div className="handle" />
          <div className="sheet-head">
            <h2 className="sheet-title">Today's tasks</h2>
            <button className="sheet-close" onClick={() => setSheet(null)}>
              Done
            </button>
          </div>
          <div className="rows">
            {todayTasks.length === 0 ? <div className="empty">Nothing on the list yet. Add one below.</div> : null}
            {todayTasks.map((t) => (
              <button key={t.id} className={"row" + (t.done ? " done" : "")} onClick={() => toggleTask(t.id)} aria-pressed={t.done}>
                <CheckBadge on={t.done} color="#FF453A" />
                <span className="row-label" style={t.done ? { color: "#9A9AA3", textDecoration: "line-through" } : undefined}>
                  {t.label}
                </span>
              </button>
            ))}
          </div>
          <div className="composer">
            <input
              aria-label="New task"
              placeholder="Add a task"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addTask();
              }}
            />
            <button className="add-btn" onClick={addTask}>
              Add
            </button>
          </div>
        </div>
      ) : null}

      {sheet === "hero" ? (
        <div className="sheet" role="dialog" aria-label="Choose emphasized habit">
          <div className="handle" />
          <div className="sheet-head">
            <h2 className="sheet-title">Emphasize</h2>
            <button className="sheet-close" onClick={() => setSheet(null)}>
              Done
            </button>
          </div>
          <p style={{ margin: "0 0 12px", color: "var(--text-2)", fontSize: 15 }}>
            The one on top is today's focus. You can also hold any card to change it.
          </p>
          <div className="rows">
            {HABIT_ORDER.map((id) => {
              const on = hero === id;
              const c = COLORS[id];
              const I = ICONS[id];
              return (
                <button
                  key={id}
                  className={"row" + (on ? " done" : "")}
                  onClick={() => {
                    setHeroTo(id);
                    setSheet(null);
                  }}
                  aria-pressed={on}
                >
                  <span className="tile-well" style={{ background: c.soft, width: 36, height: 36, borderRadius: 12 }}>
                    <I size={20} color={c.accent} />
                  </span>
                  <span className="row-label">{LABELS[id]}</span>
                  {on ? <CheckBadge on color={c.accent} /> : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  );
}

const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
