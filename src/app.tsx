import { useState, useEffect, useRef, useMemo } from "react";
import { createRoot } from "react-dom/client";
import { WORKOUT_CSS, GymMenuSheet, DayPickerSheet, WorkoutScreen, loadSessions, saveSessions, loadDraft, saveDraft, buildDraft } from "./workout";
import type { Session, Draft } from "./workout";
import { FOOD_CSS, FoodScreen, loadFood, saveFood, loadPresets, savePresets, loadTargets, saveTargets } from "./food";
import { CAL_CSS, CalendarScreen } from "./calendar";
import { YART_CSS, AchievementsScreen, loadYart, saveYart, currentStreak, bestStreak } from "./yart";
import { THEME_CSS } from "./theme";
import { burst, initFx, FX_CSS } from "./fx";
import { getSettings, motionReduced } from "./settings";
import { initSound, play } from "./sound";
import { SettingsPanel, SETTINGS_CSS } from "./settings-ui";
import { Cutscene, CUTSCENE_CSS, shouldPlayCutscene } from "./cutscene";
import type { YartState } from "./yart";
import { ChallengeLayer, CHALLENGE_CSS, challengeActive, etNow } from "./challenge";
import { ProgressPhotoLayer, PHOTO_CSS } from "./photo";
import type { FoodLog, FoodEntry, Preset, Targets } from "./food";

/* =====================================================================
   Bare-minimums Habits app (v2).
   Uses NEW localStorage keys so the full-app v1 data stays untouched.
   Do not reuse raphael-weekday-habits-v1 / config-v2 / migration-v3.
   ===================================================================== */

const KEY_DAYS = "habits-v2-days";
const KEY_HERO = "habits-v2-hero";
const KEY_TASKS = "habits-v2-tasks";
const KEY_SPENDS = "habits-v2-spends";
const KEY_GOAL = "habits-v2-goal";
const KEY_LINKS = "habits-v2-links";
const KEY_CONFIRMED = "habits-v2-confirmed";
const TRACKING_START = "2026-11-30";
const DAY_PAY = 10;
const EARN_GREEN = "#3DCF7A";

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
type Sheet = "cook" | "hygiene" | "brush" | "tasks" | "hero" | "earn" | "goal" | "spend" | "menu" | "history" | "links" | "confirm" | "gym" | "wkday" | null;
type LinkItem = { id: string; label: string; url: string };
type Spend = { id: string; date: string; amount: number; note: string };
type Goal = { name: string; amount: number };

const HABIT_ORDER: HabitId[] = ["gym", "cook", "hygiene", "steps", "pray"];

const COLORS: Record<HabitId, { accent: string; soft: string; deep: string }> = {
  gym: { accent: "#FF3B3B", soft: "rgba(255,59,59,.22)", deep: "#B0122A" },
  cook: { accent: "#FFB020", soft: "rgba(255,176,32,.2)", deep: "#B07400" },
  hygiene: { accent: "#3A9BFF", soft: "rgba(58,155,255,.22)", deep: "#1B5FB8" },
  steps: { accent: "#2ED3A8", soft: "rgba(46,211,168,.2)", deep: "#14917A" },
  pray: { accent: "#F7DE9A", soft: "rgba(247,222,154,.2)", deep: "#B5963C" },
};

const LABELS: Record<HabitId, string> = {
  gym: "Gym",
  cook: "Food",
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
function habitsDoneCount(d: DayLog): number {
  return HABIT_ORDER.filter((id) => isHabitDone(id, d)).length;
}
function isDayComplete(d: DayLog | undefined): boolean {
  if (!d) return false;
  return HABIT_ORDER.every((id) => isHabitDone(id, d));
}
function cloneDay(d: DayLog): DayLog {
  return { ...d, cook: { ...d.cook }, hygiene: { ...d.hygiene } };
}
function isDayEarned(d: DayLog | undefined, ok: boolean | undefined): boolean {
  return !!ok && isDayComplete(d);
}
function confirmedStreak(days: DayMap, confirmed: Record<string, boolean>, endKey: string): number {
  let n = 0;
  const d = parseKey(endKey);
  while (true) {
    const k = keyOf(d);
    if (k < TRACKING_START) break;
    if (isDayEarned(days[k], confirmed[k])) {
      n += 1;
      d.setDate(d.getDate() - 1);
    } else break;
  }
  return n;
}
function parseKey(k: string): Date {
  const p = k.split("-").map((n) => parseInt(n, 10));
  return new Date(p[0], p[1] - 1, p[2]);
}
function eachDate(from: string, to: string): string[] {
  const keys: string[] = [];
  const d = parseKey(from);
  const end = parseKey(to);
  if (d.getTime() > end.getTime()) return keys;
  while (d.getTime() <= end.getTime()) {
    keys.push(keyOf(d));
    d.setDate(d.getDate() + 1);
  }
  return keys;
}
function prettyDate(k: string): string {
  return parseKey(k).toLocaleDateString("en-US", { month: "long", day: "numeric" });
}
function money(n: number): string {
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  const body = Number.isInteger(abs) ? String(abs) : abs.toFixed(2);
  return sign + "$" + body;
}
function parseMoney(s: string): number | null {
  const n = parseFloat(s.replace(/[^0-9.]/g, ""));
  if (!isFinite(n) || n <= 0) return null;
  return Math.round(n * 100) / 100;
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
function loadConfirmed(days: DayMap): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(KEY_CONFIRMED);
    if (raw === null) {
      const migrated: Record<string, boolean> = {};
      Object.keys(days).forEach((k) => {
        if (isDayComplete(days[k])) migrated[k] = true;
      });
      writeJson(KEY_CONFIRMED, migrated);
      return migrated;
    }
    const parsed = JSON.parse(raw);
    const out: Record<string, boolean> = {};
    if (Array.isArray(parsed)) {
      parsed.forEach((k) => {
        if (typeof k === "string" && k) out[k] = true;
      });
      return out;
    }
    if (parsed && typeof parsed === "object") {
      Object.keys(parsed).forEach((k) => {
        if (parsed[k]) out[k] = true;
      });
      return out;
    }
  } catch {
    /* ignore */
  }
  return {};
}
const KRILLION_URL = "https://krillion.io/";
const DEFAULT_LINKS: LinkItem[] = [{ id: "link:krilion", label: "Krillion", url: KRILLION_URL }];
function isKrilionTypoUrl(url: string): boolean {
  try {
    const host = new URL(url).host.replace(/^www\./, "");
    return /^krilion\.io$/i.test(host);
  } catch {
    return false;
  }
}
function migrateLinks(list: LinkItem[]): { list: LinkItem[]; changed: boolean } {
  let changed = false;
  const next = list.map((l) => {
    let label = l.label;
    let url = l.url;
    if (l.id === "link:krilion") {
      if (label !== "Krillion") {
        label = "Krillion";
        changed = true;
      }
      if (url !== KRILLION_URL) {
        url = KRILLION_URL;
        changed = true;
      }
    } else {
      if (isKrilionTypoUrl(url)) {
        url = KRILLION_URL;
        changed = true;
      }
      if (/^krilion$/i.test(label.trim())) {
        label = "Krillion";
        changed = true;
      }
    }
    return label !== l.label || url !== l.url ? { ...l, label, url } : l;
  });
  return { list: next, changed };
}
function normalizeUrl(raw: string): string | null {
  let s = raw.trim();
  if (!s) return null;
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    return u.href;
  } catch {
    return null;
  }
}
function hostOf(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}
function loadLinks(): LinkItem[] {
  try {
    const raw = localStorage.getItem(KEY_LINKS);
    if (raw === null) {
      writeJson(KEY_LINKS, DEFAULT_LINKS);
      return DEFAULT_LINKS.slice();
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_LINKS.slice();
    const cleaned = parsed
      .filter((l: any) => l && typeof l.label === "string" && typeof l.url === "string" && normalizeUrl(l.url))
      .map((l: any) => ({
        id: String(l.id || "link:" + newId()),
        label: String(l.label).trim() || hostOf(l.url),
        url: normalizeUrl(l.url) as string,
      }));
    const { list, changed } = migrateLinks(cleaned);
    if (changed) writeJson(KEY_LINKS, list);
    return list;
  } catch {
    return DEFAULT_LINKS.slice();
  }
}

function buzz(ms = 10): void {
  try {
    if (getSettings().haptics && "vibrate" in navigator) navigator.vibrate(ms);
  } catch {
    /* not supported */
  }
}

const CSS = `
:root {
  --bg: #110609;
  --bg-elev: #1A0A0E;
  --card: #1E0C10;
  --card-2: #2A1216;
  --line: rgba(255,72,72,.13);
  --line-strong: rgba(255,92,92,.26);
  --text: #F8F1F1;
  --text-2: #C9B4B4;
  --text-3: #8E7373;
  --red: #FF3B3B;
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
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  grid-template-rows: auto auto auto;
  column-gap: 10px;
  align-items: start;
  margin-bottom: 22px;
}
.kicker { grid-column: 1; grid-row: 1; }
.title { grid-column: 1; grid-row: 2; }
.date { grid-column: 1; grid-row: 3; }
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
  grid-column: 3; grid-row: 1;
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
  transition: scale 260ms var(--spring), transform 280ms var(--spring), box-shadow 220ms var(--ease), background 280ms var(--ease), border-color 280ms var(--ease);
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
.extras-fab {
  position: fixed;
  left: calc(env(safe-area-inset-left, 0px) + 20px);
  bottom: calc(env(safe-area-inset-bottom, 0px) + 22px);
  width: 52px; height: 52px;
  border-radius: 16px;
  background: linear-gradient(160deg, #3A3220 0%, #1A1814 72%);
  color: #E8C87A;
  border: 1px solid rgba(212,177,90,.48);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 0 16px rgba(212,177,90,.24), 0 10px 24px rgba(0,0,0,.32);
  z-index: 37;
}
.extras-fab:active { transform: scale(.92); }
.extras-fab.open {
  border-color: rgba(232,200,122,.75);
  box-shadow: 0 0 22px rgba(212,177,90,.36), 0 10px 24px rgba(0,0,0,.32);
}
.backdrop.extras-dim {
  background: rgba(0,0,0,.32);
  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
  z-index: 34;
}
.extras-menu {
  position: fixed;
  left: calc(env(safe-area-inset-left, 0px) + 20px);
  bottom: calc(env(safe-area-inset-bottom, 0px) + 84px);
  width: 228px;
  background: #16181C;
  border: 1px solid rgba(212,177,90,.24);
  border-radius: 20px;
  padding: 8px;
  box-shadow: 0 18px 44px rgba(0,0,0,.5);
  z-index: 36;
  animation: extras-in 280ms var(--spring);
}
@keyframes extras-in {
  from { opacity: 0; transform: translateY(12px) scale(.96); }
  to { opacity: 1; transform: none; }
}
.extras-head {
  font-size: 11px; font-weight: 600; letter-spacing: .14em;
  text-transform: uppercase; color: #D4B15A;
  padding: 6px 10px 8px;
}
.extras-row { display: flex; align-items: center; width: 100%; }
.extras-item {
  flex: 1;
  min-width: 0;
  min-height: 46px;
  padding: 0 12px;
  border-radius: 14px;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  font-size: 16px; font-weight: 650;
  text-align: left; color: var(--text);
}
.extras-item:active { background: var(--card-2); }
.extras-item span { color: var(--text-3); font-size: 14px; font-weight: 600; }
.extras-add {
  width: 100%;
  min-height: 40px;
  padding: 0 12px;
  border-radius: 14px;
  display: flex; align-items: center; gap: 6px;
  font-size: 14px; font-weight: 600; color: var(--text-3);
  text-align: left;
}
.extras-add:active { background: var(--card-2); }
.extras-form { padding: 6px 4px 4px; display: flex; flex-direction: column; gap: 8px; }
.extras-form .field { height: 42px; font-size: 16px; }
.extras-form .primary-btn { height: 40px; }
.extras-remove {
  width: 28px; height: 28px; border-radius: 9px; flex-shrink: 0;
  color: var(--text-3); font-size: 18px; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
}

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

.earn-chip-wrap {
  grid-column: 2; grid-row: 1 / 4;
  align-self: center;
  position: relative;
  justify-self: end;
}
.earn-chip {
  min-width: 86px;
  padding: 8px 12px 7px;
  border-radius: 16px;
  background: radial-gradient(120% 140% at 50% 0%, rgba(61,207,122,.18), var(--card) 64%);
  border: 1px solid rgba(61,207,122,.34);
  box-shadow: 0 0 18px rgba(61,207,122,.22), 0 6px 16px rgba(0,0,0,.18);
  text-align: left;
  display: block;
}
.earn-chip.open {
  border-color: rgba(61,207,122,.6);
  box-shadow: 0 0 24px rgba(61,207,122,.32), 0 6px 16px rgba(0,0,0,.18);
}
.earn-chip.pop { animation: earn-pop 620ms var(--spring); }
@keyframes earn-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.08); }
  100% { transform: scale(1); }
}
.earn-k {
  margin: 0;
  font-size: 10px; font-weight: 600; letter-spacing: .12em;
  text-transform: uppercase; color: var(--text-3);
}
.earn-amt {
  margin: 1px 0 0;
  font-size: 22px; font-weight: 700; letter-spacing: -.04em;
  font-variant-numeric: tabular-nums; line-height: 1.1;
  color: #3DCF7A;
  text-shadow: 0 0 16px rgba(61,207,122,.65), 0 0 2px rgba(61,207,122,.4);
}
.earn-plus {
  position: absolute; left: 50%; top: -2px;
  transform: translate(-50%, 0);
  color: #3DCF7A; font-weight: 800; font-size: 15px; letter-spacing: -.02em;
  text-shadow: 0 0 12px rgba(61,207,122,.9);
  animation: plus-fly 1100ms var(--ease) forwards;
  pointer-events: none; white-space: nowrap; z-index: 5;
}
@keyframes plus-fly {
  0% { opacity: 0; transform: translate(-50%, 10px) scale(.85); }
  18% { opacity: 1; }
  100% { opacity: 0; transform: translate(-50%, -30px) scale(1); }
}
.earn-dot {
  position: absolute; left: 50%; top: 50%;
  width: 7px; height: 7px; border-radius: 50%;
  animation: earn-dot 820ms var(--ease) forwards;
  pointer-events: none; z-index: 4;
}
@keyframes earn-dot {
  0% { opacity: 1; transform: translate(-50%,-50%) scale(1); }
  100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(.35); }
}

.goal-block { text-align: center; margin: 2px 0 12px; }
.ring-wrap { width: 148px; height: 148px; margin: 0 auto 10px; position: relative; }
.ring-center {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  pointer-events: none;
}
.ring-amt {
  margin: 0; font-size: 26px; font-weight: 700; letter-spacing: -.04em;
  font-variant-numeric: tabular-nums; line-height: 1; color: #3DCF7A;
  text-shadow: 0 0 16px rgba(61,207,122,.55);
}
.ring-of { margin: 3px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.goal-name-row { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; }
.goal-name { margin: 0; font-size: 17px; font-weight: 650; letter-spacing: -.02em; }
.edit-btn {
  font-size: 13px; font-weight: 650; color: var(--text);
  color: #D4B15A;
  padding: 4px 8px; border-radius: 8px; background: rgba(212,177,90,.12);
}
.goal-sub { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.stats {
  display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px;
  margin: 0 0 12px;
}
.stat {
  background: rgba(255,255,255,.04);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 8px 8px 9px;
  text-align: center;
}
.stat b { display: block; font-size: 16px; font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
.stat b.earn { color: #3DCF7A; text-shadow: 0 0 10px rgba(61,207,122,.4); }
.stat span { font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); }
.spend-btn, .primary-btn {
  width: 100%; height: 44px; border-radius: 14px;
  background: #F4F4F5; color: #111;
  font-size: 15px; font-weight: 650;
  display: flex; align-items: center; justify-content: center; gap: 6px;
  flex-shrink: 0;
}
.spend-btn:active, .primary-btn:active { transform: scale(.96); }
.spend-btn:disabled, .primary-btn:disabled { opacity: .45; transform: none; }
.ledger { display: flex; flex-direction: column; gap: 7px; margin-top: 14px; overflow: auto; }
.led {
  display: flex; align-items: center; gap: 12px;
  min-height: 52px; padding: 8px 12px;
  border-radius: 16px; background: var(--card); border: 1px solid var(--line);
}
.led.today { background: var(--bg-elev); }
.led-mark {
  width: 34px; height: 34px; border-radius: 11px;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700; flex-shrink: 0;
}
.led-mark.plus { background: rgba(61,207,122,.18); color: #3DCF7A; }
.led-mark.minus { background: rgba(255,69,58,.16); color: #FF7A73; }
.led-mark.wait { background: rgba(255,255,255,.06); color: var(--text-3); }
.led-body { flex: 1; min-width: 0; }
.led-title { margin: 0; font-size: 15px; font-weight: 650; }
.led-note { margin: 2px 0 0; font-size: 12px; font-weight: 500; color: var(--text-3); }
.led-amt { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
.led-amt.plus { color: #3DCF7A; }
.led-amt.minus { color: #FF7A73; }
.led-amt.wait { color: var(--text-3); }
.led-bal { display: block; text-align: right; font-size: 11px; font-weight: 600; color: var(--text-3); margin-top: 2px; font-variant-numeric: tabular-nums; }
.field-label { margin: 14px 0 6px; font-size: 13px; font-weight: 600; color: var(--text-2); }
.field-label:first-of-type { margin-top: 2px; }
.field {
  width: 100%; height: 48px; padding: 0 14px;
  border-radius: 14px; border: 1px solid var(--line); background: var(--bg-elev);
  color: var(--text); font-size: 16px; font-weight: 550;
  outline: none; font-variant-numeric: tabular-nums;
}
.field:focus { border-color: var(--line-strong); }
.hint-card {
  margin: 16px 0 18px;
  border-radius: 20px;
  border: 1px solid rgba(212,177,90,.28);
  background: linear-gradient(180deg, rgba(212,177,90,.14) 0%, #181B20 100%);
  padding: 14px 16px;
  display: flex; align-items: center; gap: 14px;
}
.hint-copy { flex: 1; min-width: 0; }
.hint-days { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.03em; line-height: 1.15; }
.hint-sub { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.mini-ring { flex-shrink: 0; position: relative; width: 72px; height: 72px; }
.mini-center {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700; letter-spacing: -.02em; color: #D4B15A;
}
.ghost-btn {
  width: 100%; margin-top: 10px; height: 40px;
  font-size: 14px; font-weight: 600; color: var(--text-3);
}

.back-day {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  margin: -6px 0 14px;
  padding: 10px 12px;
  border-radius: 16px;
  background: var(--card);
  border: 1px solid var(--line);
  width: 100%;
  text-align: left;
  color: var(--text);
  font-size: 14px; font-weight: 650;
}
.back-day:active { transform: scale(.98); }
.back-day span { color: var(--text-2); font-weight: 600; }
.hist-meta { font-size: 13px; font-weight: 650; font-variant-numeric: tabular-nums; color: var(--text-2); flex-shrink: 0; }
.hist-meta.plus { color: #3DCF7A; }

/* confirm + celebration */
.confirm-card {
  width: 100%; max-width: 342px;
  background: #16181C;
  border: 1px solid var(--line-strong);
  border-radius: 28px;
  padding: 28px 22px 20px;
  box-shadow: var(--shadow);
  text-align: center;
  animation: extras-in 280ms var(--spring);
  z-index: 61;
  position: relative;
}
.confirm-card h2 {
  margin: 0 0 8px;
  font-size: 24px; font-weight: 700; letter-spacing: -.03em; line-height: 1.2;
}
.confirm-card .confirm-sub {
  margin: 0 0 22px;
  font-size: 16px; font-weight: 500; color: var(--text-2); line-height: 1.4;
}
.confirm-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.confirm-no, .confirm-yes {
  height: 54px; border-radius: 16px;
  font-size: 17px;
}
.confirm-no {
  background: var(--card-2); border: 1px solid var(--line);
  font-weight: 650; color: var(--text);
}
.confirm-yes {
  background: #3DCF7A; color: #0B0C0E;
  font-weight: 800;
  box-shadow: 0 0 18px rgba(61,207,122,.28);
}
.confirm-no:active, .confirm-yes:active { transform: scale(.96); }
.backdrop.confirm-dim { z-index: 60; background: rgba(0,0,0,.62); }

.cele-overlay {
  position: fixed; inset: 0; z-index: 70;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: calc(env(safe-area-inset-top, 0px) + 118px) 20px calc(env(safe-area-inset-bottom, 0px) + 28px);
  background: rgba(6,8,10,.72);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  animation: fade .4s var(--ease);
  overflow: hidden;
  cursor: pointer;
}
.cele-overlay.out { animation: cele-out .32s var(--ease) forwards; }
@keyframes cele-out { to { opacity: 0; } }
.header.cele-front {
  position: relative;
  z-index: 86;
  pointer-events: none;
}
.header.cele-front .kicker,
.header.cele-front .title,
.header.cele-front .date,
.header.cele-front .icon-btn {
  opacity: 0;
  transition: opacity .35s var(--ease);
}
.earn-chip-wrap.front { z-index: 86; }
.earn-chip.boom {
  animation: earn-boom 720ms var(--spring);
  box-shadow: 0 0 36px rgba(61,207,122,.7), 0 0 0 10px rgba(61,207,122,.18), 0 6px 16px rgba(0,0,0,.18);
}
@keyframes earn-boom {
  0% { transform: scale(1); box-shadow: 0 0 18px rgba(61,207,122,.22), 0 6px 16px rgba(0,0,0,.18); }
  35% { transform: scale(1.16); box-shadow: 0 0 42px rgba(61,207,122,.85), 0 0 0 14px rgba(61,207,122,.22), 0 6px 16px rgba(0,0,0,.18); }
  100% { transform: scale(1); }
}
.cele-title {
  margin: 0;
  font-size: 36px; font-weight: 700; letter-spacing: -.045em; line-height: 1;
  text-align: center;
  animation: cele-pop 700ms var(--spring) both;
  text-shadow: 0 0 28px rgba(61,207,122,.35);
}
.cele-sub {
  margin: 10px 0 0;
  font-size: 17px; font-weight: 600; color: var(--text-2);
  text-align: center;
  animation: cele-pop 700ms var(--spring) 80ms both;
}
.cele-streak {
  margin: 8px 0 0;
  font-size: 14px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  color: #D4B15A;
  animation: cele-pop 700ms var(--spring) 140ms both;
}
@keyframes cele-pop {
  from { opacity: 0; transform: translateY(14px) scale(.94); }
  to { opacity: 1; transform: none; }
}
.cele-stage { position: relative; margin: 18px 0 8px; width: 200px; height: 210px; }
.mascot {
  width: 200px; height: 210px;
  transform-origin: 50% 88%;
  position: relative;
}
.mascot-hand {
  position: absolute; width: 6px; height: 6px;
  left: 158px; top: 70px;
  pointer-events: none;
}
.cele-stage:has(.pose-windup) .mascot-hand { left: 36px; top: 28px; }
.cele-stage:has(.pose-throw) .mascot-hand { left: 176px; top: 52px; }
.mascot.pose-in { animation: mascot-in 560ms var(--spring) both; }
.mascot.pose-party { animation: mascot-dance 700ms var(--ease) infinite; }
.mascot.pose-windup { transform: rotate(-16deg) translate(-6px, 4px) scale(1.04); transition: transform 280ms var(--ease); }
.mascot.pose-throw { transform: rotate(14deg) translate(10px, -8px); transition: transform 160ms var(--spring); }
.mascot.pose-cheer { animation: mascot-cheer 700ms var(--spring) infinite; }
@keyframes mascot-in {
  from { opacity: 0; transform: translateY(36px) scale(.8); }
  to { opacity: 1; transform: none; }
}
@keyframes mascot-dance {
  0%, 100% { transform: translateY(0) rotate(-5deg); }
  25% { transform: translateY(-20px) rotate(4deg); }
  50% { transform: translateY(0) rotate(-3deg); }
  75% { transform: translateY(-14px) rotate(5deg); }
}
@keyframes mascot-cheer {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-10px) scale(1.05); }
}
.mascot .arm-l, .mascot .arm-r, .mascot .leg-l, .mascot .leg-r { transform-box: fill-box; }
.mascot.pose-party .arm-l { animation: arm-l 700ms var(--ease) infinite; transform-origin: 90% 20%; }
.mascot.pose-party .arm-r { animation: arm-r 700ms var(--ease) infinite; transform-origin: 10% 20%; }
.mascot.pose-windup .arm-r { transform-origin: 16px 58px; transform: rotate(-70deg); transition: transform 280ms var(--ease); }
.mascot.pose-throw .arm-r { transform-origin: 16px 58px; transform: rotate(55deg); transition: transform 160ms var(--spring); }
.mascot.pose-cheer .arm-l, .mascot.pose-cheer .arm-r { animation: arms-up 700ms var(--spring) infinite; transform-origin: 50% 20%; }
@keyframes arm-l {
  0%, 100% { transform: rotate(12deg); }
  50% { transform: rotate(-18deg); }
}
@keyframes arm-r {
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(22deg); }
}
@keyframes arms-up {
  0%, 100% { transform: rotate(-8deg); }
  50% { transform: rotate(8deg); }
}
.confetti { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.confetti-bit {
  position: absolute; top: -16px;
  animation-name: confetti-fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  border-radius: 2px;
}
.confetti-bit.circle { border-radius: 50%; }
.confetti-bit.strip { border-radius: 8px; }
@keyframes confetti-fall {
  0% { transform: translate3d(0, -10vh, 0) rotate(0deg); opacity: 1; }
  85% { opacity: 1; }
  100% { transform: translate3d(var(--drift), 110vh, 0) rotate(360deg); opacity: 0; }
}
.money-bag {
  position: fixed; left: 0; top: 0;
  width: 58px; height: 58px;
  margin-left: -29px; margin-top: -29px;
  z-index: 90;
  pointer-events: none;
  will-change: transform;
  filter: drop-shadow(0 8px 12px rgba(0,0,0,.35));
}
.cele-goal { margin-top: 6px; text-align: center; animation: cele-pop 700ms var(--spring) 200ms both; }
.cele-goal-name { margin: 4px 0 0; font-size: 14px; font-weight: 650; color: var(--text-2); }
.cele-skip {
  margin-top: auto;
  padding-top: 16px;
  font-size: 13px; font-weight: 600; letter-spacing: .08em;
  text-transform: uppercase; color: var(--text-3);
}

@media (prefers-reduced-motion: reduce) {

  .hero, .tile, .row, .chip, .fab, .extras-fab, .add-btn, .icon-btn, .sheet-close, .bar > span, .hero-glow, .earn-chip, .spend-btn, .primary-btn { transition: none !important; }
  .sheet, .backdrop, .toast, .check.pop, .earn-chip.pop, .earn-plus, .earn-dot, .extras-menu, .cele-overlay, .mascot, .confetti-bit, .cele-title, .cele-sub, .cele-streak, .earn-chip.boom { animation: none !important; }
  .pressable:active, .fab:active, .extras-fab:active, .icon-btn:active, .row:active, .add-btn:active, .spend-btn:active, .primary-btn:active, .row-edit:active { transform: none; }
  .earn-plus, .earn-dot { display: none; }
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
function IconSpark({ size = 22 }: { size?: number }) {
  return (
    <Svg size={size}>
      <path d="M12 3.2l1.85 6.15L20 11.2l-6.15 1.85L12 19.2l-1.85-6.15L4 11.2l6.15-1.85L12 3.2z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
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
function IconPlus({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function CountUp({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const reduce = motionReduced();
    if (reduce || shown === value) {
      setShown(value);
      return;
    }
    const from = shown;
    const t0 = performance.now();
    const dur = 560;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const raw = from + (value - from) * eased;
      const next = Number.isInteger(value) && Number.isInteger(from) ? Math.round(raw) : Math.round(raw * 100) / 100;
      setShown(next);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setShown(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{money(shown)}</>;
}

const BURST_DOTS: { dx: string; dy: string; color: string }[] = [
  { dx: "18px", dy: "-28px", color: "#3DCF7A" },
  { dx: "-20px", dy: "-24px", color: "#D4B15A" },
  { dx: "28px", dy: "-8px", color: "#8B84F0" },
  { dx: "-30px", dy: "-4px", color: "#3DB8C8" },
  { dx: "10px", dy: "-36px", color: "#E8A03D" },
  { dx: "-8px", dy: "-34px", color: "#3DCF7A" },
  { dx: "26px", dy: "16px", color: "#D4B15A" },
  { dx: "-24px", dy: "18px", color: "#8B84F0" },
  { dx: "34px", dy: "4px", color: "#3DCF7A" },
  { dx: "-16px", dy: "8px", color: "#E8A03D" },
];

function EarnBurst() {
  return (
    <>
      <span className="earn-plus">+$10</span>
      {BURST_DOTS.map((d, i) => (
        <span key={i} className="earn-dot" style={{ background: d.color, ["--dx" as any]: d.dx, ["--dy" as any]: d.dy, animationDelay: i * 18 + "ms" }} />
      ))}
    </>
  );
}

function GoalRing({ size, value, total, stroke }: { size: number; value: number; total: number; stroke: number }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = total > 0 ? Math.max(0, Math.min(1, value / total)) : 0;
  const dash = c * pct;
  return (
    <svg width={size} height={size} viewBox={"0 0 " + size + " " + size} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#D4B15A"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={dash + " " + (c - dash)}
        style={{ transition: "stroke-dasharray 1.1s cubic-bezier(.22,.9,.28,1)" }}
        transform={"rotate(-90 " + size / 2 + " " + size / 2 + ")"}
      />
    </svg>
  );
}
function MoneyBagSvg() {
  return (
    <svg width="58" height="58" viewBox="0 0 58 58" fill="none" aria-hidden="true">
      <path d="M23 16c0-5 4-9 6.5-9s6.5 4 6.5 9c3.5 1 8 5 10 11 2.2 6.2 1.8 16.5-1.5 22-2.8 4.6-8.4 7-15 7s-12.2-2.4-15-7c-3.3-5.5-3.7-15.8-1.5-22 2-6 6.5-10 10-11z" fill="#D4B15A" />
      <path d="M23 16c2.4 1.2 5.2 1.8 6.5 1.8S33.6 17.2 36 16c.6 2.2-.4 4.6-2.4 5.4-2 .8-5.2.8-7.2 0-2-.8-3-3.2-2.4-5.4z" fill="#8A6E22" />
      <path d="M20.5 28c2.6 4.2 10.6 4.2 17 0" stroke="#E8C87A" strokeWidth="2" strokeLinecap="round" />
      <text x="29" y="44" textAnchor="middle" fill="#5C4A14" fontSize="16" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">$</text>
    </svg>
  );
}

function FlyingBag({ from, to, duration, onDone }: { from: { x: number; y: number }; to: { x: number; y: number }; duration: number; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cx = (from.x + to.x) / 2 + Math.max(24, (to.x - from.x) * 0.12);
    const cy = Math.min(from.y, to.y) - Math.max(130, Math.abs(from.y - to.y) * 0.42);
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const e = p * p;
      const x = (1 - e) * (1 - e) * from.x + 2 * (1 - e) * e * cx + e * e * to.x;
      const y = (1 - e) * (1 - e) * from.y + 2 * (1 - e) * e * cy + e * e * to.y;
      el.style.transform = "translate(" + x + "px," + y + "px) rotate(" + e * 400 + "deg) scale(" + (1.08 - e * 0.28) + ")";
      if (p < 1) raf = requestAnimationFrame(tick);
      else doneRef.current();
    };
    el.style.transform = "translate(" + from.x + "px," + from.y + "px)";
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from.x, from.y, to.x, to.y, duration]);
  return (
    <div ref={ref} className="money-bag">
      <MoneyBagSvg />
    </div>
  );
}

function ConfettiField() {
  const bits = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        left: (i * 19 + 7) % 100,
        delay: ((i * 0.14) % 2.6).toFixed(2) + "s",
        dur: (2.5 + (i % 6) * 0.35).toFixed(2) + "s",
        color: [EARN_GREEN, "#D4B15A", "#8B84F0", "#3DB8C8", "#E8A03D"][i % 5],
        size: 6 + (i % 4) * 2,
        drift: ((i % 7) - 3) * 18 + "px",
        kind: i % 3 === 0 ? "circle" : i % 3 === 1 ? "strip" : "",
        h: i % 3 === 1 ? 12 + (i % 3) * 3 : 6 + (i % 4) * 2,
      })),
    []
  );
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <span
          key={i}
          className={"confetti-bit " + b.kind}
          style={{
            left: b.left + "%",
            width: b.size,
            height: b.h,
            background: b.color,
            animationDuration: b.dur,
            animationDelay: b.delay,
            ["--drift" as any]: b.drift,
          }}
        />
      ))}
    </div>
  );
}

function Mascot({ pose, showBag }: { pose: "in" | "party" | "windup" | "throw" | "cheer"; showBag?: boolean }) {
  const lean = pose === "windup" ? "rotate(-18 100 140)" : pose === "throw" ? "rotate(16 100 140)" : undefined;
  return (
    <svg className={"mascot pose-" + pose} viewBox="0 0 200 220" width="200" height="210" aria-hidden="true">
      <ellipse cx="100" cy="204" rx="42" ry="8" fill="rgba(0,0,0,.28)" />
      <g transform={lean}>
        <g className="leg-l">
          <rect x="70" y="168" width="16" height="28" rx="8" fill="#2AA862" />
          <rect x="66" y="188" width="22" height="10" rx="5" fill="#1B8A4A" />
        </g>
        <g className="leg-r">
          <rect x="114" y="168" width="16" height="28" rx="8" fill="#2AA862" />
          <rect x="112" y="188" width="22" height="10" rx="5" fill="#1B8A4A" />
        </g>
        {pose === "windup" ? (
          <g>
            <rect x="36" y="100" width="18" height="40" rx="9" fill="#3DCF7A" transform="rotate(24 45 100)" />
            <circle cx="40" cy="142" r="10" fill="#2AA862" />
            <g transform="rotate(-125 152 100)">
              <rect x="144" y="68" width="18" height="52" rx="9" fill="#3DCF7A" />
              <circle cx="153" cy="68" r="10" fill="#2AA862" />
            </g>
          </g>
        ) : pose === "throw" || pose === "cheer" ? (
          <g>
            <rect x="36" y="70" width="18" height="48" rx="9" fill="#3DCF7A" transform="rotate(-28 45 70)" />
            <circle cx="34" cy="68" r="10" fill="#2AA862" />
            <rect x="146" y="58" width="18" height="56" rx="9" fill="#3DCF7A" transform="rotate(42 155 58)" />
            <circle cx="178" cy="62" r="10" fill="#2AA862" />
          </g>
        ) : (
          <g>
            <g className="arm-l">
              <rect x="38" y="96" width="18" height="44" rx="9" fill="#3DCF7A" />
              <circle cx="47" cy="142" r="10" fill="#2AA862" />
            </g>
            <g className="arm-r">
              <rect x="144" y="96" width="18" height="44" rx="9" fill="#3DCF7A" />
              <circle cx="153" cy="142" r="10" fill="#2AA862" />
            </g>
          </g>
        )}
        <ellipse cx="100" cy="118" rx="58" ry="62" fill="#3DCF7A" />
        <ellipse cx="100" cy="132" rx="34" ry="28" fill="#6FE09A" />
        <path d="M86 46c-2-16 10-28 14-18 4-10 16 2 14 18" fill="#3DCF7A" />
        <circle cx="100" cy="34" r="7" fill="#D4B15A" />
        <circle cx="82" cy="104" r="8.5" fill="#0B0C0E" />
        <circle cx="118" cy="104" r="8.5" fill="#0B0C0E" />
        <circle cx="84.5" cy="101.5" r="3" fill="#fff" />
        <circle cx="120.5" cy="101.5" r="3" fill="#fff" />
        <path d={pose === "windup" ? "M88 128c5 6 19 6 24 0" : "M86 126c6 10 22 10 28 0"} stroke="#0B0C0E" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <ellipse cx="70" cy="118" rx="8" ry="5" fill="#E8A03D" opacity=".5" />
        <ellipse cx="130" cy="118" rx="8" ry="5" fill="#E8A03D" opacity=".5" />
        {showBag && pose === "windup" ? (
          <g transform="translate(28 18) scale(.72)">
            <path d="M23 16c0-5 4-9 6.5-9s6.5 4 6.5 9c3.5 1 8 5 10 11 2.2 6.2 1.8 16.5-1.5 22-2.8 4.6-8.4 7-15 7s-12.2-2.4-15-7c-3.3-5.5-3.7-15.8-1.5-22 2-6 6.5-10 10-11z" fill="#D4B15A" />
            <path d="M23 16c2.4 1.2 5.2 1.8 6.5 1.8S33.6 17.2 36 16c.6 2.2-.4 4.6-2.4 5.4-2 .8-5.2.8-7.2 0-2-.8-3-3.2-2.4-5.4z" fill="#8A6E22" />
            <text x="29" y="44" textAnchor="middle" fill="#5C4A14" fontSize="16" fontWeight="800">$</text>
          </g>
        ) : null}
      </g>
    </svg>
  );
}

function DayCompleteShow({
  chipRef,
  streak,
  goal,
  fromAmt,
  toAmt,
  onHit,
  onDone,
}: {
  chipRef: { current: HTMLElement | null };
  streak: number;
  goal: Goal | null;
  fromAmt: number;
  toAmt: number;
  onHit: () => void;
  onDone: () => void;
}) {
  const [phase, setPhase] = useState<"in" | "party" | "windup" | "throw" | "impact" | "out">("in");
  const [bag, setBag] = useState<{ from: { x: number; y: number }; to: { x: number; y: number } } | null>(null);
  const [ringVal, setRingVal] = useState(fromAmt);
  const handRef = useRef<HTMLSpanElement>(null);
  const hitRef = useRef(false);
  const doneRef = useRef(false);
  const timers = useRef<number[]>([]);

  const later = (ms: number, fn: () => void): void => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
  };
  const clearTimers = (): void => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };
  const hit = (): void => {
    if (hitRef.current) return;
    hitRef.current = true;
    onHit();
  };
  const close = (): void => {
    if (doneRef.current) return;
    setPhase("out");
    later(320, () => {
      if (doneRef.current) return;
      doneRef.current = true;
      onDone();
    });
  };
  const startThrow = (): void => {
    const hand = handRef.current ? handRef.current.getBoundingClientRect() : null;
    const chip = chipRef.current ? chipRef.current.getBoundingClientRect() : null;
    const from = hand
      ? { x: hand.left + hand.width / 2, y: hand.top + hand.height / 2 }
      : { x: window.innerWidth / 2 + 60, y: window.innerHeight * 0.52 };
    const to = chip
      ? { x: chip.left + chip.width / 2, y: chip.top + chip.height / 2 }
      : { x: window.innerWidth - 90, y: 72 };
    setBag({ from, to });
    setPhase("throw");
  };
  const bagLanded = (): void => {
    setBag(null);
    setPhase("impact");
    hit();
    later(1800, close);
  };
  const skip = (): void => {
    clearTimers();
    setBag(null);
    setRingVal(toAmt);
    hit();
    setPhase("impact");
    later(550, close);
  };

  useEffect(() => {
    const reduce = motionReduced();
    later(500, () => setRingVal(toAmt));
    if (reduce) {
      later(350, () => {
        hit();
        setPhase("impact");
      });
      later(1400, close);
    } else {
      later(450, () => setPhase("party"));
      later(5000, () => setPhase("windup"));
      later(6400, startThrow);
      later(13000, () => {
        hit();
        close();
      });
    }
    return clearTimers;
  }, []);

  const pose = phase === "out" ? "cheer" : phase === "impact" ? "cheer" : phase === "in" ? "in" : phase === "party" ? "party" : phase === "windup" ? "windup" : "throw";

  return (
    <div
      className={"cele-overlay" + (phase === "out" ? " out" : "")}
      role="dialog"
      aria-label="Day complete"
      data-cele-phase={phase}
      onClick={skip}
    >
      <ConfettiField />
      <h2 className="cele-title">Day complete</h2>
      <p className="cele-sub">You earned $10</p>
      {streak > 0 ? <p className="cele-streak">{streak}-day streak</p> : null}
      <div className="cele-stage">
        <Mascot pose={pose} showBag={phase === "windup"} />
        <span ref={handRef} className="mascot-hand" />
      </div>
      {goal ? (
        <div className="cele-goal">
          <div className="mini-ring" style={{ margin: "0 auto", width: 86, height: 86 }}>
            <GoalRing size={86} value={ringVal} total={goal.amount} stroke={7} />
            <div className="mini-center">{Math.round(Math.max(0, Math.min(100, (ringVal / goal.amount) * 100)))}%</div>
          </div>
          <p className="cele-goal-name">{goal.name}</p>
        </div>
      ) : null}
      <p className="cele-skip">Tap to skip</p>
      {bag ? <FlyingBag from={bag.from} to={bag.to} duration={1100} onDone={bagLanded} /> : null}
    </div>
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
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>(() => loadConfirmed(readJson<DayMap>(KEY_DAYS, {})));
  const [hero, setHero] = useState<HabitId>(() => {
    const v = readJson<string>(KEY_HERO, "gym");
    return HABIT_ORDER.indexOf(v as HabitId) >= 0 ? (v as HabitId) : "gym";
  });
  const [tasks, setTasks] = useState<TaskMap>(() => readJson<TaskMap>(KEY_TASKS, {}));
  const [sheet, setSheet] = useState<Sheet>(null);
  const [toast, setToast] = useState<string>("");
  const [draft, setDraft] = useState<string>("");
  const [spends, setSpends] = useState<Spend[]>(() => readJson<Spend[]>(KEY_SPENDS, []));
  const [goal, setGoal] = useState<Goal | null>(() => readJson<Goal | null>(KEY_GOAL, null));
  const [celebrate, setCelebrate] = useState(false);
  const [showCele, setShowCele] = useState(false);
  const [sessions, setSessions] = useState<Session[]>(() => loadSessions());
  const [wkDraft, setWkDraft] = useState<Draft | null>(() => loadDraft());
  const [wk, setWk] = useState<"log" | "history" | null>(null);
  const [food, setFood] = useState(false);
  const [cal, setCal] = useState(false);
  const [ach, setAch] = useState(false);
  // 30-day challenge layer (locked screen / Day X of 30 / daily gate / finish). The morning intro waits behind it.
  const [chalOpen, setChalOpen] = useState<boolean>(() => challengeActive());
  const [intro, setIntro] = useState<{ replay: boolean } | null>(() => (!challengeActive() && shouldPlayCutscene() ? { replay: false } : null));
  const [yart, setYart] = useState<YartState>(() => loadYart());
  const [foodLog, setFoodLog] = useState<FoodLog>(() => loadFood());
  const [presets, setPresets] = useState<Preset[]>(() => loadPresets());
  const [targets, setTargets] = useState<Targets>(() => loadTargets());
  const [chipHold, setChipHold] = useState<number | null>(null);
  const [spendAmount, setSpendAmount] = useState("");
  const [spendNote, setSpendNote] = useState("");
  const [goalName, setGoalName] = useState("");
  const [goalPrice, setGoalPrice] = useState("");
  // transition sounds for sheets and full screens (sound only, no behavior change)
  const sfxPrev = useRef<{ sheet: Sheet; scr: string } | null>(null);
  useEffect(() => {
    const scr = (wk ? "wk" : "") + (food ? "f" : "") + (cal ? "c" : "") + (ach ? "a" : "");
    const p = sfxPrev.current;
    sfxPrev.current = { sheet, scr };
    if (!p) return;
    if (scr.length > p.scr.length) play("whoosh");
    else if (scr.length < p.scr.length) play("whooshBack");
    else if (sheet && sheet !== p.sheet && sheet !== "confirm") play("sheet");
  }, [sheet, wk, food, cal, ach]);
  const [viewKey, setViewKey] = useState<string | null>(null);
  const [links, setLinks] = useState<LinkItem[]>(() => loadLinks());
  const [addingLink, setAddingLink] = useState(false);
  const [linkLabel, setLinkLabel] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const hold = useRef<number | null>(null);
  const held = useRef(false);
  const pendingRevert = useRef<{ key: string; before: DayLog } | null>(null);
  const chipRef = useRef<HTMLButtonElement | null>(null);
  const confirmedRef = useRef(confirmed);
  confirmedRef.current = confirmed;

  const activeKey = viewKey && viewKey >= TRACKING_START && viewKey <= todayKey ? viewKey : todayKey;
  const viewingPast = activeKey !== todayKey;
  const day: DayLog = days[activeKey] || emptyDay();
  const todayTasks: TaskItem[] = tasks[activeKey] || [];
  const openTasks = todayTasks.filter((t) => !t.done).length;

  useEffect(() => writeJson(KEY_DAYS, days), [days]);
  useEffect(() => writeJson(KEY_HERO, hero), [hero]);
  useEffect(() => writeJson(KEY_TASKS, tasks), [tasks]);
  useEffect(() => writeJson(KEY_SPENDS, spends), [spends]);
  useEffect(() => writeJson(KEY_GOAL, goal), [goal]);
  useEffect(() => writeJson(KEY_LINKS, links), [links]);
  useEffect(() => writeJson(KEY_CONFIRMED, confirmed), [confirmed]);
  useEffect(() => saveSessions(sessions), [sessions]);
  useEffect(() => saveDraft(wkDraft), [wkDraft]);
  useEffect(() => saveFood(foodLog), [foodLog]);
  useEffect(() => savePresets(presets), [presets]);
  useEffect(() => saveTargets(targets), [targets]);
  useEffect(() => saveYart(yart), [yart]);

  // challenge: if the app was left open overnight, bring the Day X splash and daily gate back
  const chalDay = useRef(etNow().key);
  useEffect(() => {
    const onVis = (): void => {
      if (document.visibilityState !== "visible") return;
      const k = etNow().key;
      if (k === chalDay.current) return;
      chalDay.current = k;
      if (challengeActive()) setChalOpen(true);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setToday(new Date()), msUntilMidnight(new Date()) + 250);
    return () => window.clearTimeout(t);
  }, [todayKey]);

  useEffect(() => {
    setViewKey(null);
  }, [todayKey]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 1800);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!celebrate) return;
    const t = window.setTimeout(() => setCelebrate(false), 1200);
    return () => window.clearTimeout(t);
  }, [celebrate]);

  useEffect(() => {
    if (isDayComplete(days[todayKey]) && !confirmed[todayKey] && !showCele) {
      setSheet((s) => (s ? s : "confirm"));
    }
    // only on mount / today change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todayKey]);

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

  const patchDay = (fn: (d: DayLog) => DayLog): void => patchDayKey(activeKey, fn);
  const patchDayKey = (key: string, fn: (d: DayLog) => DayLog): void => {
    const cur = days[key] || emptyDay();
    const next = fn(cloneDay(cur));
    const becameComplete = !isDayComplete(cur) && isDayComplete(next);
    const leftComplete = isDayComplete(cur) && !isDayComplete(next);
    if (HABIT_ORDER.some((hid) => !isHabitDone(hid, cur) && isHabitDone(hid, next))) {
      burst();
      play("pow");
    } else if (HABIT_ORDER.some((hid) => isHabitDone(hid, cur) && !isHabitDone(hid, next))) play("undo");
    else if (JSON.stringify(cur) !== JSON.stringify(next)) play("toggle");
    setDays((prev) => ({ ...prev, [key]: next }));
    if (leftComplete && confirmedRef.current[key]) {
      setConfirmed((c) => {
        if (!c[key]) return c;
        const n = { ...c };
        delete n[key];
        return n;
      });
    }
    if (becameComplete && !confirmedRef.current[key]) {
      pendingRevert.current = { key, before: cloneDay(cur) };
      setSheet("confirm");
    }
  };

  const foodSlotCheck = (key: string, slot: "breakfast" | "lunch" | "dinner", on: boolean): void => {
    if ((days[key] || emptyDay()).cook[slot] === on) return;
    patchDayKey(key, (d) => ({ ...d, cook: { ...d.cook, [slot]: on } }));
  };
  const foodLogEntry = (key: string, e: FoodEntry): void => {
    setFoodLog((prev) => ({ ...prev, [key]: (prev[key] || []).concat([e]) }));
    if (e.slot !== "snack") foodSlotCheck(key, e.slot, true);
    play("chime");
    buzz(12);
  };
  const foodRemoveEntry = (key: string, id: string): void => {
    const list = foodLog[key] || [];
    const gone = list.find((x) => x.id === id);
    setFoodLog((prev) => {
      const rest = (prev[key] || []).filter((x) => x.id !== id);
      const next = { ...prev };
      if (rest.length) next[key] = rest;
      else delete next[key];
      return next;
    });
    if (gone && gone.slot !== "snack" && !list.some((x) => x.id !== id && x.slot === gone.slot)) foodSlotCheck(key, gone.slot, false);
    play("undo");
    buzz();
  };
  const foodAllMeals = (key: string, on: boolean): void => {
    patchDayKey(key, (d) => ({ ...d, cook: { breakfast: on, lunch: on, dinner: on } }));
    buzz();
  };

  const confirmNo = (): void => {
    const pending = pendingRevert.current;
    pendingRevert.current = null;
    if (pending) {
      setDays((prev) => ({ ...prev, [pending.key]: pending.before }));
    }
    setSheet(null);
    buzz();
  };

  const confirmYes = (): void => {
    const key = pendingRevert.current?.key || activeKey;
    pendingRevert.current = null;
    setConfirmed((c) => (c[key] ? c : { ...c, [key]: true }));
    setSheet(null);
    if (key === todayKey) {
      setChipHold(pot.available);
      setShowCele(true);
      play("treasure");
      buzz(24);
    }
  };

  const onBagHit = (): void => {
    setChipHold(null);
    setCelebrate(true);
    play("coin");
    buzz(24);
  };

  const finishCelebration = (): void => {
    setShowCele(false);
    setChipHold(null);
    // Hook: a "Play today's minigame?" prompt can be opened here later.
  };

  const toggleSimple = (id: "gym" | "steps" | "pray"): void => {
    patchDay((d) => ({ ...d, [id]: !d[id] }));
    buzz();
  };
  const gymToggleFromMenu = (): void => {
    setSheet(null);
    patchDay((d) => ({ ...d, gym: !d.gym }));
    buzz();
  };
  const startWorkout = (dayId: string): void => {
    const d = buildDraft(dayId, activeKey);
    if (!d) return;
    setWkDraft(d);
    setSheet(null);
    setWk("log");
    play("whoosh");
    buzz(12);
  };
  const resumeWorkout = (): void => {
    setSheet(null);
    setWk("log");
  };
  const finishWorkout = (s: Session): void => {
    setSessions((prev) => prev.concat([s]));
    setWkDraft(null);
    setWk(null);
    const wasDone = day.gym;
    patchDay((d) => (d.gym ? d : { ...d, gym: true }));
    if (wasDone || !isDayComplete({ ...day, gym: true })) setToast(wasDone ? "Workout saved" : "Workout saved. Gym checked off");
    window.setTimeout(() => play("fanfare"), 60);
    buzz(24);
  };
  const discardWorkout = (): void => {
    setWkDraft(null);
    setWk(null);
    setToast("Workout discarded");
  };
  const setHeroTo = (id: HabitId): void => {
    setHero(id);
    setToast(LABELS[id] + " is now emphasized");
    play("boing");
    buzz(16);
  };

  const onCardClick = (id: HabitId): void => {
    if (held.current) {
      held.current = false;
      return;
    }
    if (id === "cook") setFood(true);
    else if (id === "hygiene") setSheet("hygiene");
    else if (id === "gym") setSheet("gym");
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
      const list = (prev[activeKey] || []).map((t) => (t.id === id ? { ...t, done: !t.done } : t));
      return { ...prev, [activeKey]: list };
    });
    const tk = (tasks[activeKey] || []).find((t) => t.id === id);
    play(tk && !tk.done ? "thwack" : "undo");
    buzz();
  };
  const addTask = (): void => {
    const label = draft.trim();
    if (!label) return;
    setTasks((prev) => {
      const list = (prev[activeKey] || []).concat([{ id: "local:" + newId(), label, done: false, source: "local" }]);
      return { ...prev, [activeKey]: list };
    });
    setDraft("");
    buzz();
  };

  const pot = useMemo(() => {
    type Ev = { kind: "earn" | "spend" | "today"; date: string; amount: number; note: string; id: string; balance: number };
    const events: Ev[] = [];
    for (const k of eachDate(TRACKING_START, todayKey)) {
      if (isDayEarned(days[k], confirmed[k])) {
        events.push({ kind: "earn", date: k, amount: DAY_PAY, note: "All 5 habits done", id: "earn:" + k, balance: 0 });
      }
    }
    spends.forEach((s) => {
      if (!s || typeof s.amount !== "number" || s.amount <= 0) return;
      if (s.date < TRACKING_START) return;
      events.push({ kind: "spend", date: s.date, amount: s.amount, note: s.note || "Spend", id: s.id, balance: 0 });
    });
    events.sort((a, b) => {
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      if (a.kind === b.kind) return 0;
      return a.kind === "earn" ? -1 : 1;
    });
    let bal = 0;
    let earned = 0;
    let spent = 0;
    events.forEach((e) => {
      if (e.kind === "earn") {
        earned += e.amount;
        bal += e.amount;
      } else {
        spent += e.amount;
        bal -= e.amount;
      }
      e.balance = bal;
    });
    const list = events.slice().reverse();
    if (!isDayEarned(days[todayKey], confirmed[todayKey])) {
      const done = habitsDoneCount(days[todayKey] || emptyDay());
      list.unshift({
        kind: "today",
        date: todayKey,
        amount: 0,
        note: done + " of 5 done · $10 waiting",
        id: "today:" + todayKey,
        balance: bal,
      });
    }
    return { earned, spent, available: earned - spent, events: list };
  }, [days, spends, todayKey, confirmed]);

  const openGoalSheet = (): void => {
    setGoalName(goal ? goal.name : "");
    setGoalPrice(goal ? String(goal.amount) : "");
    setSheet("goal");
  };
  const saveGoal = (): void => {
    const name = goalName.trim();
    const amount = parseMoney(goalPrice);
    if (!name || !amount) return;
    setGoal({ name, amount });
    setSheet("earn");
    play("chime");
    buzz(16);
  };
  const clearGoal = (): void => {
    setGoal(null);
    setSheet("earn");
    buzz();
  };
  const addSpend = (): void => {
    const amount = parseMoney(spendAmount);
    if (!amount) return;
    if (amount > pot.available + 1e-9) {
      setToast("That's more than you have in the pot");
      return;
    }
    const rec: Spend = {
      id: "s" + newId(),
      date: todayKey,
      amount,
      note: spendNote.trim() || "Spend",
    };
    setSpends((prev) => prev.concat([rec]));
    setSpendAmount("");
    setSpendNote("");
    setSheet("earn");
    play("coin");
    buzz(16);
  };

  const openLink = (url: string): void => {
    const href = normalizeUrl(url);
    if (!href) return;
    window.open(href, "_blank", "noopener,noreferrer");
  };
  const startAddLink = (): void => {
    setLinkLabel("");
    setLinkUrl("");
    setAddingLink(true);
  };
  const saveLink = (): void => {
    const href = normalizeUrl(linkUrl);
    const name = linkLabel.trim() || (href ? hostOf(href) : "");
    if (!href || !name) {
      setToast("Add a name and a valid link");
      return;
    }
    setLinks((prev) => prev.concat([{ id: "link:" + newId(), label: name, url: href }]));
    setLinkLabel("");
    setLinkUrl("");
    setAddingLink(false);
    play("chime");
    buzz(16);
  };
  const removeLink = (id: string): void => {
    setLinks((prev) => prev.filter((l) => l.id !== id));
    buzz();
  };
  const toggleExtras = (): void => {
    if (sheet === "links") {
      setAddingLink(false);
      setSheet(null);
    } else {
      setAddingLink(false);
      setSheet("links");
    }
  };
  const closeExtras = (): void => {
    setAddingLink(false);
    setSheet(null);
  };

  const viewDate = parseKey(activeKey);
  const dateLabel = viewDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const titleLabel = viewingPast
    ? viewDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "Today";
  const historyDays = eachDate(TRACKING_START, todayKey).slice().reverse();
  const gridIds = HABIT_ORDER.filter((id) => id !== hero);

  const renderIcon = (id: HabitId, size: number) => {
    const I = ICONS[id];
    return <I size={size} color={COLORS[id].accent} />;
  };

  const cardInner = (id: HabitId, heroCard: boolean) => {
    const c = COLORS[id];
    const done = isHabitDone(id, day);
    const prog = habitProgress(id, day);
    const hasMenu = id === "cook" || id === "hygiene" || id === "gym";
    const gymLogged = id === "gym" && sessions.some((s) => s.date === activeKey);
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
          {heroCard && id === "gym" ? <p className="hero-sub">{gymLogged ? "Workout logged" : "Tap to log your workout"}</p> : null}
          {!heroCard ? (
            <div className="tile-meta" style={{ marginTop: 8 }}>
              <span className="prog">{prog ? prog.done + "/" + prog.total : gymLogged ? "Logged" : ""}</span>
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
      "--acc": c.accent,
      "--acc-soft": c.soft,
      background: done ? "linear-gradient(150deg, " + c.accent + "66 0%, " + c.accent + "26 42%, #1a0710 100%)" : undefined,
      boxShadow: done ? "5px 6px 0 " + c.accent + ", 0 0 30px " + c.accent + "55, inset 0 0 0 1.5px rgba(255,255,255,.14)" : undefined,
    };
  };

  return (
    <div className="app" data-intro={intro ? "1" : undefined}>
      <style>{CSS + WORKOUT_CSS + FOOD_CSS + CAL_CSS + YART_CSS + THEME_CSS + FX_CSS + CUTSCENE_CSS + SETTINGS_CSS + CHALLENGE_CSS + PHOTO_CSS}</style>
      <header className={"header" + (showCele ? " cele-front" : "")}>
        <p className="kicker">{viewingPast ? "Past day" : "Habits"}</p>
        <h1 className="title">{titleLabel}</h1>
        <p className="date">{dateLabel}</p>
        <div className={"earn-chip-wrap" + (showCele ? " front" : "")}>
          <button
            ref={chipRef}
            className={
              "earn-chip pressable" +
              (sheet === "earn" || sheet === "goal" || sheet === "spend" ? " open" : "") +
              (celebrate ? " pop boom" : "")
            }
            onClick={() => {
              if (showCele || sheet === "confirm") return;
              setSheet("earn");
            }}
            aria-label={"Earnings, " + money(chipHold !== null ? chipHold : pot.available) + " available"}
          >
            <p className="earn-k">Earnings</p>
            <p className="earn-amt">
              <CountUp value={chipHold !== null ? chipHold : pot.available} />
            </p>
          </button>
          {celebrate ? <EarnBurst /> : null}
        </div>
        <button className="icon-btn" aria-label="Settings" onClick={() => { if (showCele || sheet === "confirm") return; setSheet("menu"); }}>
          <IconGear />
        </button>
      </header>

      {viewingPast ? (
        <button className="back-day pressable" onClick={() => setViewKey(null)}>
          Back to today
          <span>{isDayEarned(day, confirmed[activeKey]) ? "+$10 earned" : habitsDoneCount(day) + " of 5 done"}</span>
        </button>
      ) : null}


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

      <button
        className={"extras-fab pressable" + (sheet === "links" ? " open" : "")}
        aria-label="Extras"
        aria-expanded={sheet === "links"}
        onClick={toggleExtras}
      >
        <IconSpark size={22} />
      </button>

      <button className="fab" aria-label={(viewingPast ? "This day's tasks, " : "Today's tasks, ") + openTasks + " open"} onClick={() => setSheet("tasks")}>
        <IconList size={24} />
        {openTasks > 0 ? <span className="badge">{openTasks > 9 ? "9+" : openTasks}</span> : null}
      </button>

      {sheet === "cook" ||
      sheet === "hygiene" ||
      sheet === "brush" ||
      sheet === "tasks" ||
      sheet === "hero" ||
      sheet === "menu" ||
      sheet === "history" ||
      sheet === "gym" ||
      sheet === "wkday" ||
      sheet === "earn" ||
      sheet === "goal" ||
      sheet === "spend" ? (
        <div
          className={"backdrop" + (sheet === "brush" || sheet === "goal" || sheet === "spend" ? " nested" : "")}
          onClick={() =>
            setSheet(sheet === "brush" ? "hygiene" : sheet === "goal" || sheet === "spend" ? "earn" : null)
          }
        />
      ) : null}

      {sheet === "confirm" ? (
        <>
          <div className="backdrop confirm-dim" />
          <div style={{ position: "fixed", inset: 0, zIndex: 61, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} role="presentation">
            <div className="confirm-card" role="dialog" aria-labelledby="confirm-title" aria-modal="true">
              <h2 id="confirm-title">{viewingPast || (pendingRevert.current && pendingRevert.current.key !== todayKey) ? "Are you sure you finished this day?" : "Are you sure you finished today?"}</h2>
              <p className="confirm-sub">Yes adds $10 to your earnings. No takes back that last check so you can fix it.</p>
              <div className="confirm-actions">
                <button className="confirm-no" onClick={confirmNo}>
                  No
                </button>
                <button className="confirm-yes" onClick={confirmYes}>
                  Yes
                </button>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {intro ? <Cutscene days={days as any} yart={yart} replay={intro.replay} onDone={() => setIntro(null)} /> : null}

      <ProgressPhotoLayer />

      {chalOpen ? (
        <ChallengeLayer
          setYart={setYart}
          onExit={() => {
            setChalOpen(false);
            if (shouldPlayCutscene()) setIntro({ replay: false });
          }}
        />
      ) : null}

      {showCele ? (
        <DayCompleteShow
          chipRef={chipRef}
          streak={confirmedStreak(days, { ...confirmed, [todayKey]: true }, todayKey)}
          goal={goal}
          fromAmt={chipHold !== null ? chipHold : Math.max(0, pot.available - DAY_PAY)}
          toAmt={pot.available}
          onHit={onBagHit}
          onDone={finishCelebration}
        />
      ) : null}

      {sheet === "gym" ? (
        <GymMenuSheet
          done={day.gym}
          dateLabel={dateLabel}
          sessions={sessions}
          draft={wkDraft}
          onLog={() => setSheet("wkday")}
          onResume={resumeWorkout}
          onToggle={gymToggleFromMenu}
          onHistory={() => {
            setSheet(null);
            setWk("history");
          }}
          onClose={() => setSheet(null)}
        />
      ) : null}

      {sheet === "wkday" ? (
        <DayPickerSheet
          date={activeKey}
          sessions={sessions}
          draft={wkDraft}
          onStart={startWorkout}
          onBack={() => setSheet("gym")}
          onClose={() => setSheet(null)}
        />
      ) : null}

      {wk ? (
        <WorkoutScreen
          mode={wk}
          sessions={sessions}
          draft={wkDraft}
          setDraft={setWkDraft}
          onFinish={finishWorkout}
          onClose={() => setWk(null)}
          onDiscard={discardWorkout}
          onUpdateSession={(next) => setSessions((prev) => prev.map((x) => (x.id === next.id ? next : x)))}
          onDeleteSession={(id) => setSessions((prev) => prev.filter((x) => x.id !== id))}
        />
      ) : null}

      {food ? (
        <FoodScreen
          date={activeKey}
          todayKey={todayKey}
          days={days}
          log={foodLog}
          presets={presets}
          setPresets={setPresets}
          targets={targets}
          setTargets={setTargets}
          onLog={foodLogEntry}
          onRemove={foodRemoveEntry}
          onToggleSlot={foodSlotCheck}
          onAllMeals={foodAllMeals}
          onClose={() => setFood(false)}
        />
      ) : null}

      {cal ? (
        <CalendarScreen
          todayKey={todayKey}
          days={days}
          onOpenGym={() => {
            setCal(false);
            setSheet("gym");
          }}
          onOpenFood={() => {
            setCal(false);
            setFood(true);
          }}
          onClose={() => setCal(false)}
          yartStreak={currentStreak(yart.marks, todayKey)}
          yartBest={bestStreak(yart.marks)}
          onOpenYart={() => {
            setCal(false);
            setAch(true);
          }}
        />
      ) : null}

      {ach ? (
        <AchievementsScreen
          todayKey={todayKey}
          state={yart}
          setState={setYart}
          onJumpDay={(k) => {
            setAch(false);
            setViewKey(k === todayKey ? null : k);
          }}
          onClose={() => setAch(false)}
        />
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
            <h2 className="sheet-title">{viewingPast ? "Tasks" : "Today's tasks"}</h2>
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

      {sheet === "links" ? (
        <>
          <div className="backdrop extras-dim" onClick={closeExtras} />
          <div className="extras-menu" role="menu" aria-label="Extras">
            <p className="extras-head">Extras</p>
            {addingLink ? (
              <div className="extras-form">
                <input
                  className="field"
                  aria-label="Name"
                  placeholder="Name"
                  value={linkLabel}
                  onChange={(e) => setLinkLabel(e.target.value)}
                />
                <input
                  className="field"
                  aria-label="Website"
                  placeholder="krillion.io"
                  value={linkUrl}
                  autoCapitalize="none"
                  autoCorrect="off"
                  onChange={(e) => setLinkUrl(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveLink();
                  }}
                />
                <button className="primary-btn" onClick={saveLink} disabled={!normalizeUrl(linkUrl)}>
                  Add
                </button>
                <button className="extras-add" onClick={() => setAddingLink(false)}>
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="extras-row">
                  <button
                    className="extras-item"
                    role="menuitem"
                    onClick={() => {
                      closeExtras();
                      setCal(true);
                    }}
                  >
                    Calendar
                    <span aria-hidden="true">›</span>
                  </button>
                </div>
                <div className="extras-row">
                  <button
                    className="extras-item"
                    role="menuitem"
                    onClick={() => {
                      closeExtras();
                      setAch(true);
                    }}
                  >
                    Achievements
                    <span aria-hidden="true">›</span>
                  </button>
                </div>
                <div className="extras-row">
                  <button
                    className="extras-item"
                    role="menuitem"
                    onClick={() => {
                      closeExtras();
                      setIntro({ replay: true });
                    }}
                  >
                    Replay intro
                    <span aria-hidden="true">›</span>
                  </button>
                </div>
                {links.map((item) => (
                  <div key={item.id} className="extras-row">
                    <button className="extras-item" role="menuitem" onClick={() => openLink(item.url)}>
                      {item.label}
                      <span aria-hidden="true">↗</span>
                    </button>
                    {item.id !== "link:krilion" ? (
                      <button className="extras-remove" aria-label={"Remove " + item.label} onClick={() => removeLink(item.id)}>
                        ×
                      </button>
                    ) : null}
                  </div>
                ))}
                <button className="extras-add" onClick={startAddLink}>
                  <IconPlus size={14} />
                  Add
                </button>
              </>
            )}
          </div>
        </>
      ) : null}

      {sheet === "menu" ? (
        <div className="sheet" role="dialog" aria-label="Settings">
          <div className="handle" />
          <div className="sheet-head">
            <h2 className="sheet-title">Settings</h2>
            <button className="sheet-close" onClick={() => setSheet(null)}>
              Done
            </button>
          </div>
          <div className="rows">
            <button className="row" onClick={() => setSheet("hero")}>
              <span className="row-label">
                Change emphasis
                <span className="row-note">Choose which habit sits on top</span>
              </span>
              <IconChevron />
            </button>
            <button className="row" onClick={() => setSheet("history")}>
              <span className="row-label">
                View previous days
                <span className="row-note">See a day's habits and pot earnings</span>
              </span>
              <IconChevron />
            </button>
            <SettingsPanel
              onReplayIntro={() => {
                setSheet(null);
                setIntro({ replay: true });
              }}
            />
          </div>
        </div>
      ) : null}

      {sheet === "history" ? (
        <div className="sheet" role="dialog" aria-label="Previous days">
          <div className="handle" />
          <div className="sheet-head">
            <h2 className="sheet-title">Previous days</h2>
            <button className="sheet-close" onClick={() => setSheet("menu")}>
              Back
            </button>
          </div>
          <div className="rows">
            {historyDays.length === 0 ? <div className="empty">Tracking starts {prettyDate(TRACKING_START)}.</div> : null}
            {historyDays.map((k) => {
              const log = days[k] || emptyDay();
              const done = habitsDoneCount(log);
              const complete = isDayComplete(log);
              const earned = isDayEarned(log, confirmed[k]);
              const isToday = k === todayKey;
              const isViewing = k === activeKey;
              return (
                <button
                  key={k}
                  className={"row" + (isViewing ? " done" : "")}
                  onClick={() => {
                    setViewKey(isToday ? null : k);
                    setSheet(null);
                  }}
                >
                  <span className="row-label">
                    {isToday ? "Today" : prettyDate(k)}
                    <span className="row-note">{parseKey(k).toLocaleDateString("en-US", { weekday: "long" })}</span>
                  </span>
                  <span className={"hist-meta" + (earned ? " plus" : "")}>{earned ? "+$10" : done + "/5"}</span>
                  <IconChevron />
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {sheet === "hero" ? (
        <div className="sheet" role="dialog" aria-label="Choose emphasized habit">
          <div className="handle" />
          <div className="sheet-head">
            <h2 className="sheet-title">Emphasize</h2>
            <button className="sheet-close" onClick={() => setSheet("menu")}>
              Back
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

      {sheet === "earn" || sheet === "goal" || sheet === "spend" ? (
        <div className="sheet" role="dialog" aria-label="Earnings">
          <div className="handle" />
          <div className="sheet-head">
            <h2 className="sheet-title">Earnings</h2>
            <button className="sheet-close" onClick={() => setSheet(null)}>
              Done
            </button>
          </div>

          <div className="goal-block">
            <div className="ring-wrap">
              <GoalRing size={148} value={pot.available} total={goal ? goal.amount : 0} stroke={12} />
              <div className="ring-center">
                <p className="ring-amt">
                  <CountUp value={pot.available} />
                </p>
                <p className="ring-of">{goal ? "of " + money(goal.amount) : "available"}</p>
              </div>
            </div>
            {goal ? (
              <>
                <div className="goal-name-row">
                  <p className="goal-name">{goal.name}</p>
                  <button className="edit-btn" onClick={openGoalSheet}>
                    Edit goal
                  </button>
                </div>
                <p className="goal-sub">
                  {Math.round(Math.max(0, Math.min(1, pot.available / goal.amount)) * 100)}%
                  {pot.available >= goal.amount
                    ? " · you can afford this"
                    : " · " + Math.ceil((goal.amount - pot.available) / DAY_PAY) + " more perfect days"}
                </p>
              </>
            ) : (
              <>
                <div className="goal-name-row">
                  <button className="edit-btn" onClick={openGoalSheet}>
                    Set a goal
                  </button>
                </div>
                <p className="goal-sub">Save toward something you want</p>
              </>
            )}
          </div>

          <div className="stats">
            <div className="stat">
              <span>Available</span>
              <b className="earn">{money(pot.available)}</b>
            </div>
            <div className="stat">
              <span>Earned</span>
              <b>{money(pot.earned)}</b>
            </div>
            <div className="stat">
              <span>Spent</span>
              <b>{money(pot.spent)}</b>
            </div>
          </div>

          <button className="spend-btn" onClick={() => setSheet("spend")} disabled={pot.available <= 0}>
            <IconPlus />
            Spend
          </button>

          <div className="ledger">
            {pot.events.length === 0 ? <div className="empty">Complete all 5 habits to earn $10.</div> : null}
            {pot.events.map((e) => (
              <div key={e.id} className={"led" + (e.kind === "today" ? " today" : "")}>
                <div className={"led-mark " + (e.kind === "earn" ? "plus" : e.kind === "spend" ? "minus" : "wait")}>
                  {e.kind === "earn" ? "+$" : e.kind === "spend" ? "−$" : "··"}
                </div>
                <div className="led-body">
                  <p className="led-title">{e.kind === "today" ? "Today" : e.kind === "spend" ? e.note : prettyDate(e.date)}</p>
                  <p className="led-note">
                    {e.kind === "today" ? e.note : e.kind === "spend" ? prettyDate(e.date) : e.note}
                  </p>
                </div>
                <div>
                  <div className={"led-amt " + (e.kind === "earn" ? "plus" : e.kind === "spend" ? "minus" : "wait")}>
                    {e.kind === "today" ? money(0) : (e.kind === "spend" ? "−" : "+") + money(e.amount)}
                  </div>
                  <span className="led-bal">{money(e.balance)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {sheet === "spend" ? (
        <>
          <div className="backdrop nested" onClick={() => setSheet("earn")} />
          <div className="sheet nested" role="dialog" aria-label="Log a spend">
            <div className="handle" />
            <div className="sheet-head">
              <h2 className="sheet-title">Log a spend</h2>
              <button className="sheet-close" onClick={() => setSheet("earn")}>
                Back
              </button>
            </div>
            <p className="field-label">Amount</p>
            <input
              className="field"
              aria-label="Spend amount"
              inputMode="decimal"
              placeholder="$0"
              value={spendAmount}
              onChange={(e) => setSpendAmount(e.target.value)}
            />
            <p className="field-label">What did you buy?</p>
            <input
              className="field"
              aria-label="Spend note"
              placeholder="Golf balls"
              value={spendNote}
              onChange={(e) => setSpendNote(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addSpend();
              }}
            />
            <p className="goal-sub" style={{ margin: "12px 0 16px" }}>
              {money(pot.available)} available
            </p>
            <button className="primary-btn" onClick={addSpend} disabled={!parseMoney(spendAmount)}>
              Spend
            </button>
          </div>
        </>
      ) : null}

      {sheet === "goal" ? (
        <>
          <div className="backdrop nested" onClick={() => setSheet("earn")} />
          <div className="sheet nested" role="dialog" aria-label="Set a goal">
            <div className="handle" />
            <div className="sheet-head">
              <h2 className="sheet-title">Set a goal</h2>
              <button className="sheet-close" onClick={() => setSheet("earn")}>
                Cancel
              </button>
            </div>
            <p className="field-label">What are you saving for?</p>
            <input
              className="field"
              aria-label="Goal name"
              placeholder="Golf driver"
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
            />
            <p className="field-label">How much does it cost?</p>
            <input
              className="field"
              aria-label="Goal price"
              inputMode="decimal"
              placeholder="$200"
              value={goalPrice}
              onChange={(e) => setGoalPrice(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveGoal();
              }}
            />
            {parseMoney(goalPrice) ? (
              <div className="hint-card">
                <div className="mini-ring">
                  <GoalRing size={72} value={pot.available} total={parseMoney(goalPrice) || 0} stroke={7} />
                  <div className="mini-center">
                    {Math.round(Math.max(0, Math.min(1, pot.available / (parseMoney(goalPrice) || 1))) * 100)}%
                  </div>
                </div>
                <div className="hint-copy">
                  <p className="hint-days">{Math.ceil((parseMoney(goalPrice) || 0) / DAY_PAY)} perfect days</p>
                  <p className="hint-sub">
                    {pot.available <= 0
                      ? "at $10 a day."
                      : pot.available >= (parseMoney(goalPrice) || 0)
                        ? "You already have enough for this."
                        : "at $10 a day. You already have " +
                          money(pot.available) +
                          ", so that's " +
                          Math.ceil(((parseMoney(goalPrice) || 0) - pot.available) / DAY_PAY) +
                          " more days to go."}
                  </p>
                </div>
              </div>
            ) : (
              <p className="hint-sub" style={{ margin: "16px 0 18px" }}>
                At $10 a day, the number of perfect days will show up here.
              </p>
            )}
            <button className="primary-btn" onClick={saveGoal} disabled={!goalName.trim() || !parseMoney(goalPrice)}>
              Set goal
            </button>
            {goal ? (
              <button className="ghost-btn" onClick={clearGoal}>
                Remove goal
              </button>
            ) : null}
          </div>
        </>
      ) : null}

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  );
}

const root = document.getElementById("root");
initFx();
initSound();
if (root) createRoot(root).render(<App />);
