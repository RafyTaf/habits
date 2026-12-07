import { useState, useEffect, useMemo } from "react";
import { planDayForWeekday } from "./plan";
import { ApartmentView, hasWebGL, zoneOf, APT_CSS } from "./apartment";
import type { Zone } from "./apartment";

/* =====================================================================
   Daily calendar (Extras). Two editable templates, weekday and weekend,
   persisted under a new versioned key. Existing habit data is untouched.
   ===================================================================== */

export const KEY_CAL = "habits-v2-calendar";
export const KEY_CAL_VIEW = "habits-v2-cal-view";
export function loadCalView(): "apt" | "list" {
  try {
    const v = localStorage.getItem(KEY_CAL_VIEW);
    if (v === "list" || v === "apt") return v;
  } catch {
    /* ignore */
  }
  return "apt";
}
export function saveCalView(v: "apt" | "list"): void {
  try {
    localStorage.setItem(KEY_CAL_VIEW, v);
  } catch {
    /* ignore */
  }
}

export type CalKind = "weekday" | "weekend";
export type CalPeriod = "morning" | "evening" | "night";
export type CalHabit = "gym" | "breakfast" | "lunch" | "dinner" | "steps" | "food";
export type CalBlock = {
  id: string;
  time: string | null; // "HH:MM" 24h; null = untimed
  approx?: boolean;
  label: string;
  note?: string;
  habit?: CalHabit;
  period?: CalPeriod;
  anchor?: string; // hidden sort/now key for untimed blocks, never shown
};
export type CalTemplates = { weekday: CalBlock[]; weekend: CalBlock[] };
type DayLike = {
  gym?: boolean;
  steps?: boolean;
  cook?: { breakfast?: boolean; lunch?: boolean; dinner?: boolean };
};

const PERIODS: { id: CalPeriod; label: string }[] = [
  { id: "morning", label: "Morning" },
  { id: "evening", label: "Evening" },
  { id: "night", label: "Night" },
];

export const SEED_WEEKDAY: CalBlock[] = [
  { id: "wd-clockin-prompt", time: "08:13", label: "Clock-in prompt" },
  { id: "wd-clockin", time: "08:20", label: "Clock in" },
  { id: "wd-breakfast", time: "08:30", label: "Breakfast: protein bar", note: "Log in Food", habit: "breakfast" },
  { id: "wd-lunch", time: "12:30", label: "Lunch: Costco chicken", note: "Log in Food", habit: "lunch" },
  { id: "wd-clockout", time: "16:15", approx: true, label: "Clock out" },
  { id: "wd-gym", time: "17:00", label: "Gym", note: "Today's workout", habit: "gym" },
  { id: "wd-cart", time: "18:00", label: "Cart unlocks", note: "Locked until then, no exceptions" },
  { id: "wd-dinner", time: "18:30", label: "Dinner", note: "Log in Food · protein shake if short on protein", habit: "dinner" },
  { id: "wd-evening", time: null, period: "evening", anchor: "19:30", label: "Hit 8–10k steps", note: "No night snacks", habit: "steps" },
  { id: "wd-lockbox", time: null, anchor: "22:00", label: "Lock the cart box before bed" },
];

export const SEED_WEEKEND: CalBlock[] = [
  { id: "we-morning", time: null, period: "morning", anchor: "08:00", label: "Sober morning", note: "Eat, get outside / golf" },
  { id: "we-cart", time: "12:00", label: "Earliest cart unlock", note: "Decided the night before · 6 PM if no plans" },
  { id: "we-active", time: null, anchor: "15:00", label: "Stay active", note: "Log food", habit: "food" },
  { id: "we-night", time: null, period: "night", anchor: "21:00", label: "Set tomorrow’s unlock time", note: "Lock the box" },
];

const SEED: CalTemplates = { weekday: SEED_WEEKDAY, weekend: SEED_WEEKEND };

function pad(n: number): string {
  return n < 10 ? "0" + n : String(n);
}
function cloneBlock(b: CalBlock): CalBlock {
  return { ...b };
}
function cloneTemplates(t: CalTemplates): CalTemplates {
  return { weekday: t.weekday.map(cloneBlock), weekend: t.weekend.map(cloneBlock) };
}
function validTime(s: any): s is string {
  return typeof s === "string" && /^\d{2}:\d{2}$/.test(s);
}
function validPeriod(s: any): s is CalPeriod {
  return s === "morning" || s === "evening" || s === "night";
}
function validHabit(s: any): s is CalHabit {
  return s === "gym" || s === "breakfast" || s === "lunch" || s === "dinner" || s === "steps" || s === "food";
}
function readBlock(x: any, i: number): CalBlock | null {
  if (!x || typeof x.label !== "string" || !x.label.trim()) return null;
  const time = validTime(x.time) ? x.time : null;
  const block: CalBlock = {
    id: String(x.id || "b" + i),
    time,
    label: String(x.label).trim(),
  };
  if (x.approx && time) block.approx = true;
  if (typeof x.note === "string" && x.note.trim()) block.note = x.note.trim();
  if (validHabit(x.habit)) block.habit = x.habit;
  if (validPeriod(x.period)) block.period = x.period;
  if (validTime(x.anchor)) block.anchor = x.anchor;
  return block;
}
export function loadCalendar(): CalTemplates {
  try {
    const raw = localStorage.getItem(KEY_CAL);
    if (!raw) return cloneTemplates(SEED);
    const p = JSON.parse(raw);
    const wd = Array.isArray(p && p.weekday) ? p.weekday.map(readBlock).filter(Boolean) as CalBlock[] : [];
    const we = Array.isArray(p && p.weekend) ? p.weekend.map(readBlock).filter(Boolean) as CalBlock[] : [];
    return {
      weekday: wd.length ? wd : SEED_WEEKDAY.map(cloneBlock),
      weekend: we.length ? we : SEED_WEEKEND.map(cloneBlock),
    };
  } catch {
    return cloneTemplates(SEED);
  }
}
export function saveCalendar(t: CalTemplates): void {
  try {
    localStorage.setItem(KEY_CAL, JSON.stringify({ v: 1, weekday: t.weekday, weekend: t.weekend }));
  } catch {
    /* ignore */
  }
}

function toMin(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}
function effectiveMin(b: CalBlock): number {
  if (b.time) return toMin(b.time);
  if (b.anchor) return toMin(b.anchor);
  if (b.period === "morning") return 8 * 60;
  if (b.period === "evening") return 19 * 60 + 30;
  if (b.period === "night") return 21 * 60;
  return 24 * 60 - 1;
}
function sortBlocks(list: CalBlock[]): CalBlock[] {
  return list
    .map((b, i) => ({ b, i }))
    .sort((a, b) => effectiveMin(a.b) - effectiveMin(b.b) || a.i - b.i)
    .map((x) => x.b);
}
function fmtTime(hhmm: string, approx?: boolean): string {
  const [h, m] = hhmm.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  const core = h12 + ":" + pad(m) + " " + ap;
  return (approx ? "~" : "") + core;
}
function fmtNow(d: Date): string {
  return fmtTime(pad(d.getHours()) + ":" + pad(d.getMinutes()));
}
function fmtDate(d: Date): string {
  return d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
}
function isWeekendDate(d: Date): boolean {
  const wd = d.getDay();
  return wd === 0 || wd === 6;
}
function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = window.setInterval(tick, 15000);
    const onVis = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return now;
}

function habitDone(day: DayLike | undefined, habit: CalHabit | undefined): boolean {
  if (!day || !habit) return false;
  if (habit === "gym") return !!day.gym;
  if (habit === "steps") return !!day.steps;
  if (habit === "breakfast" || habit === "lunch" || habit === "dinner") return !!(day.cook && day.cook[habit]);
  if (habit === "food") return !!(day.cook && (day.cook.breakfast || day.cook.lunch || day.cook.dinner));
  return false;
}

function Ico({ children, size = 22 }: { children: any; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
function IcoPlus() {
  return (
    <Ico>
      <path d="M12 5v14M5 12h14" />
    </Ico>
  );
}
function IcoCheck({ size = 13 }: { size?: number }) {
  return (
    <Ico size={size}>
      <path d="M5 12.5l4.2 4.2L19 7.2" />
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

type EditState = { block: CalBlock | null }; // null = new

function EditSheet(props: {
  kind: CalKind;
  initial: CalBlock | null;
  planLabel: string | null;
  onSave: (b: CalBlock) => void;
  onDelete?: (id: string) => void;
  onOpenGym?: () => void;
  onOpenFood?: () => void;
  onClose: () => void;
}) {
  const adding = !props.initial;
  const src = props.initial;
  const [label, setLabel] = useState(src ? src.label : "");
  const [note, setNote] = useState(src && src.note ? src.note : "");
  const [timed, setTimed] = useState(src ? !!src.time : true);
  const [time, setTime] = useState(src && src.time ? src.time : "12:00");
  const [approx, setApprox] = useState(!!(src && src.approx));
  const [period, setPeriod] = useState<CalPeriod | "">(src && src.period ? src.period : "");
  const [confirmDel, setConfirmDel] = useState(false);
  const habit = src && src.habit;
  const canSave = label.trim().length > 0 && (!timed || validTime(time));

  const save = (): void => {
    if (!canSave) return;
    const next: CalBlock = {
      id: src ? src.id : "b-" + uid(),
      time: timed ? time : null,
      label: label.trim(),
    };
    if (timed && approx) next.approx = true;
    if (note.trim()) next.note = note.trim();
    if (habit) next.habit = habit;
    if (!timed && period) next.period = period;
    if (!timed) next.anchor = src && src.anchor ? src.anchor : undefined;
    if (!timed && !next.anchor) {
      if (period === "morning") next.anchor = "08:00";
      else if (period === "evening") next.anchor = "19:30";
      else if (period === "night") next.anchor = "21:00";
    }
    props.onSave(next);
  };

  return (
    <>
      <div className="backdrop nested" onClick={props.onClose} />
      <div className="sheet cal-sheet" role="dialog" aria-label={adding ? "Add block" : "Edit block"}>
        <div className="handle" />
        <div className="sheet-head">
          <h2 className="sheet-title">{adding ? "Add block" : "Edit block"}</h2>
          <button className="sheet-close" onClick={props.onClose}>
            Cancel
          </button>
        </div>
        <div className="cal-form">
          <label className="cal-field">
            <span>Label</span>
            <input className="field" aria-label="Label" value={label} onChange={(e) => setLabel(e.target.value.slice(0, 80))} placeholder="What’s happening" />
          </label>
          <label className="cal-field">
            <span>Note</span>
            <input className="field" aria-label="Note" value={note} onChange={(e) => setNote(e.target.value.slice(0, 140))} placeholder="Optional" />
          </label>

          <button className="cal-switch" role="switch" aria-checked={timed} onClick={() => setTimed((v) => !v)}>
            <span>
              <b>Specific time</b>
              <em>Turn off for Morning, Evening, or anytime</em>
            </span>
            <i className={"cal-sw" + (timed ? " on" : "")} />
          </button>

          {timed ? (
            <>
              <label className="cal-field">
                <span>Time</span>
                <input className="field cal-time-in" type="time" aria-label="Time" value={time} onChange={(e) => setTime(e.target.value)} />
              </label>
              <button className="cal-switch" role="switch" aria-checked={approx} onClick={() => setApprox((v) => !v)}>
                <span>
                  <b>Approximate</b>
                  <em>Shows a ~ before the time, like ~4:15 PM</em>
                </span>
                <i className={"cal-sw" + (approx ? " on" : "")} />
              </button>
            </>
          ) : (
            <div className="cal-field">
              <span>Period</span>
              <div className="cal-chips" role="group" aria-label="Period">
                {PERIODS.map((p) => (
                  <button key={p.id} type="button" aria-pressed={period === p.id} onClick={() => setPeriod((cur) => (cur === p.id ? "" : p.id))}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {habit === "gym" && props.onOpenGym ? (
            <button className="cal-linkbtn" onClick={props.onOpenGym}>
              Open gym logger{props.planLabel ? " · " + props.planLabel : ""}
              <IcoChev />
            </button>
          ) : null}
          {(habit === "breakfast" || habit === "lunch" || habit === "dinner" || habit === "food") && props.onOpenFood ? (
            <button className="cal-linkbtn" onClick={props.onOpenFood}>
              Open Food
              <IcoChev />
            </button>
          ) : null}

          <button className="cal-go" disabled={!canSave} onClick={save}>
            {adding ? "Add to " + (props.kind === "weekday" ? "weekday" : "weekend") : "Save changes"}
          </button>
          {!adding && props.onDelete ? (
            <button
              className={"cal-del" + (confirmDel ? " sure" : "")}
              onClick={() => {
                if (!confirmDel) setConfirmDel(true);
                else props.onDelete!(src!.id);
              }}
            >
              {confirmDel ? "Tap again to delete" : "Remove block"}
            </button>
          ) : null}
        </div>
      </div>
    </>
  );
}

function isCartBlock(b: CalBlock): boolean {
  return /cart unlock/i.test(b.label);
}
function cartCountdown(b: CalBlock, now: Date): string | undefined {
  if (!isCartBlock(b) || !b.time) return undefined;
  const [h, m] = b.time.split(":").map(Number);
  const t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0, 0);
  const diff = t.getTime() - now.getTime();
  if (diff <= 0) return "Unlocked";
  const s = Math.floor(diff / 1000);
  const pad2 = (n: number) => (n < 10 ? "0" + n : String(n));
  return "Unlocks in " + pad2(Math.floor(s / 3600)) + ":" + pad2(Math.floor((s % 3600) / 60)) + ":" + pad2(s % 60);
}

export function CalendarScreen(props: {
  todayKey: string;
  days: Record<string, DayLike | undefined>;
  onOpenGym: () => void;
  onOpenFood: () => void;
  onClose: () => void;
  yartStreak?: number;
  yartBest?: number;
  onOpenYart?: () => void;
}) {
  const now = useNow();
  const [tick, setTick] = useState(0);
  const todayIsWeekend = isWeekendDate(now);
  const [kind, setKind] = useState<CalKind>(todayIsWeekend ? "weekend" : "weekday");
  const [templates, setTemplates] = useState<CalTemplates>(() => loadCalendar());
  const [edit, setEdit] = useState<EditState | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState("");
  const webgl = useMemo(() => hasWebGL(), []);
  const [view, setViewState] = useState<"apt" | "list">(() => (webgl ? loadCalView() : "list"));
  const [pick, setPick] = useState<{ zone: Zone; list: CalBlock[] } | null>(null);
  const setView = (v: "apt" | "list"): void => {
    const next = v === "apt" && !webgl ? "list" : v;
    if (v === "apt" && !webgl) setToast("3D isn’t available on this device");
    setViewState(next);
    saveCalView(next);
  };
  const aptOn = view === "apt" && webgl;

  useEffect(() => {
    saveCalendar(templates);
  }, [templates]);
  useEffect(() => {
    if (!aptOn) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 1000);
    return () => window.clearInterval(id);
  }, [aptOn]);
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 1600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const isTodayKind = (kind === "weekend") === todayIsWeekend;
  const blocks = useMemo(() => sortBlocks(templates[kind]), [templates, kind]);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const plan = planDayForWeekday(now.getDay());
  const planLabel = plan ? plan.short + " " + plan.title : null;
  const day = isTodayKind ? props.days[props.todayKey] : undefined;

  const currentId = useMemo(() => {
    if (!isTodayKind || !blocks.length) return null;
    let cur: string | null = null;
    for (const b of blocks) {
      if (effectiveMin(b) <= nowMin) cur = b.id;
      else break;
    }
    return cur;
  }, [blocks, nowMin, isTodayKind]);

  const nowAfterLast = isTodayKind && blocks.length > 0 && nowMin >= effectiveMin(blocks[blocks.length - 1]);
  const nowBeforeFirst = isTodayKind && blocks.length > 0 && nowMin < effectiveMin(blocks[0]);

  const saveBlock = (b: CalBlock): void => {
    setTemplates((prev) => {
      const list = prev[kind].slice();
      const i = list.findIndex((x) => x.id === b.id);
      if (i >= 0) list[i] = b;
      else list.push(b);
      return { ...prev, [kind]: sortBlocks(list) };
    });
    setEdit(null);
    setToast(templates[kind].some((x) => x.id === b.id) ? "Saved" : "Added");
  };
  const deleteBlock = (id: string): void => {
    setTemplates((prev) => ({ ...prev, [kind]: prev[kind].filter((x) => x.id !== id) }));
    setEdit(null);
    setToast("Removed");
  };
  const resetKind = (): void => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setTemplates((prev) => ({ ...prev, [kind]: (kind === "weekday" ? SEED_WEEKDAY : SEED_WEEKEND).map(cloneBlock) }));
    setConfirmReset(false);
    setToast("Reset to default");
  };

  const displayOf = (b: CalBlock): { title: string; note?: string } => {
    if (b.habit === "gym") {
      if (isTodayKind && plan) return { title: "Gym · " + plan.title, note: plan.short + " · " + plan.focus };
      if (!isTodayKind) return { title: "Gym", note: "Mon Push · Tue Legs A · Wed Pull · Thu Legs B · Fri Upper" };
      return { title: b.label, note: b.note };
    }
    return { title: b.label, note: b.note };
  };

  const timeCol = (b: CalBlock): string => {
    if (b.time) return fmtTime(b.time, b.approx);
    if (b.period) return PERIODS.find((p) => p.id === b.period)!.label;
    return "";
  };

  const aptLabels = useMemo(() => {
    const zones: Zone[] = ["desk", "kitchen", "gym", "living", "bed"];
    return zones
      .map((zone) => {
        const list = blocks.filter((b) => zoneOf(b) === zone);
        if (!list.length) return null;
        const cur = list.find((b) => b.id === currentId);
        const past = list.filter((b) => effectiveMin(b) <= nowMin);
        const featured = cur || (isTodayKind && past.length ? past[past.length - 1] : list.find((b) => b.time) || list[0]);
        const d = displayOf(featured);
        const done = list.some((b) => habitDone(day, b.habit)) || (cur ? habitDone(day, cur.habit) : habitDone(day, featured.habit));
        const title = d.title.replace(/^Breakfast:\s*/i, "").replace(/^Lunch:\s*/i, "").replace(/^Dinner:\s*/i, "").replace(/^Gym · /i, "");
        const shortTitle =
          featured.habit === "gym" && d.title.startsWith("Gym")
            ? d.title
            : featured.habit === "breakfast"
            ? "Breakfast"
            : featured.habit === "lunch"
            ? "Lunch"
            : featured.habit === "dinner"
            ? "Dinner"
            : /clock in$/i.test(featured.label)
            ? "Clock in"
            : /clock-in prompt/i.test(featured.label)
            ? "Clock-in"
            : /clock out/i.test(featured.label)
            ? "Clock out"
            : /cart unlock/i.test(featured.label)
            ? "Cart unlock"
            : /lock the cart box before bed/i.test(featured.label)
            ? "Lock box"
            : /sober morning/i.test(featured.label)
            ? "Sober morning"
            : /unlock time/i.test(featured.label)
            ? "Set unlock"
            : /stay active/i.test(featured.label)
            ? "Stay active"
            : featured.label.length > 22
            ? d.title.split(":")[0]
            : featured.label;
        return {
          zone,
          title: shortTitle,
          time: featured.time ? fmtTime(featured.time, featured.approx) : "",
          sub: isTodayKind ? cartCountdown(featured, new Date()) : undefined,
          current: !!cur,
          done: !!done && !cur,
          dim: isTodayKind && !cur && effectiveMin(featured) > nowMin,
        };
      })
      .filter(Boolean) as {
      zone: Zone;
      title: string;
      time: string;
      sub?: string;
      current: boolean;
      done: boolean;
      dim: boolean;
    }[];
  }, [blocks, currentId, day, isTodayKind, nowMin, tick, plan, kind]);

  const currentZone: Zone | null = currentId ? zoneOf(blocks.find((b) => b.id === currentId) || blocks[0]) : null;

  const onZone = (zone: Zone): void => {
    const list = blocks.filter((b) => zoneOf(b) === zone);
    if (list.length === 1) setEdit({ block: list[0] });
    else if (list.length > 1) setPick({ zone, list });
    else setToast("Nothing scheduled in this room");
  };

  const ariaOf = (b: CalBlock, done: boolean, current: boolean): string => {
    const d = displayOf(b);
    const t = timeCol(b);
    return [t, d.title, d.note, done ? "done" : "", current ? "current" : ""].filter(Boolean).join(", ");
  };

  const renderNow = (pos: "top" | "mid" | "bottom") => (
    <li key={"now-" + pos} className={"cal-now cal-now-" + pos} aria-label={"Now, " + fmtNow(now)}>
      <div className="cal-time cal-now-t">{fmtNow(now)}</div>
      <div className="cal-track">
        <span className="cal-now-dot" />
      </div>
      <div className="cal-now-line">
        <span>Now</span>
      </div>
    </li>
  );

  return (
    <div className="cal-screen" role="dialog" aria-label="Calendar">
      <div className="cal-top">
        <button className="cal-back" onClick={props.onClose}>
          Close
        </button>
        <div className="cal-top-mid">
          <h2>Calendar</h2>
          <p>{fmtDate(now)}</p>
        </div>
        <div className="cal-top-r">
          {props.yartStreak !== undefined && props.onOpenYart ? (
            <button className="apt-yart" onClick={props.onOpenYart} aria-label={"Lock the Yart, " + props.yartStreak + " day streak" + (props.yartBest ? ", best " + props.yartBest : "")}>
              Lock the Yart <b>{props.yartStreak}</b>
            </button>
          ) : null}
          <button className="cal-icon" aria-label="Add block" onClick={() => setEdit({ block: null })}>
            <IcoPlus />
          </button>
        </div>
      </div>

      <div className="cal-seg" role="tablist" aria-label="Template">
        <button role="tab" aria-selected={kind === "weekday"} className={kind === "weekday" ? "on" : ""} onClick={() => { setKind("weekday"); setConfirmReset(false); }}>
          Weekday
        </button>
        <button role="tab" aria-selected={kind === "weekend"} className={kind === "weekend" ? "on" : ""} onClick={() => { setKind("weekend"); setConfirmReset(false); }}>
          Weekend
        </button>
      </div>

      <div className="cal-viewseg" role="tablist" aria-label="Calendar view">
        <button role="tab" aria-selected={aptOn} className={aptOn ? "on" : ""} onClick={() => setView("apt")}>
          Apartment
        </button>
        <button role="tab" aria-selected={!aptOn} className={!aptOn ? "on" : ""} onClick={() => setView("list")}>
          List
        </button>
      </div>

      {aptOn ? (
        <ApartmentView labels={aptLabels} currentZone={currentZone} onZone={onZone} />
      ) : null}

      <div className="cal-scroll" hidden={aptOn}>
        {!isTodayKind ? <p className="cal-hint">{kind === "weekday" ? "Weekday template" : "Weekend template"}</p> : null}

        {blocks.length === 0 ? (
          <div className="empty">Nothing on this template yet. Add a block to start the day.</div>
        ) : (
          <ol className="cal-tl">
            {nowBeforeFirst ? renderNow("top") : null}
            {blocks.map((b, i) => {
              const next = blocks[i + 1];
              const showNowAfter = isTodayKind && currentId === b.id && !nowAfterLast && (!next || effectiveMin(next) > nowMin);
              const current = currentId === b.id;
              const past = isTodayKind && effectiveMin(b) <= nowMin && !current;
              const done = habitDone(day, b.habit);
              const d = displayOf(b);
              const linked = b.habit === "gym" || b.habit === "breakfast" || b.habit === "lunch" || b.habit === "dinner" || b.habit === "food";
              const rows = [
                <li key={b.id} className={"cal-row" + (current ? " cur" : "") + (past ? " past" : "") + (done ? " done" : "")}>
                    <div className="cal-time">{timeCol(b)}</div>
                    <div className="cal-track">
                      <span className="cal-dot" />
                    </div>
                    <div
                      className="cal-card"
                      role="button"
                      tabIndex={0}
                      aria-label={ariaOf(b, done, current)}
                      onClick={() => setEdit({ block: b })}
                      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setEdit({ block: b }); } }}
                    >
                      <span className="cal-card-h">
                        <span className="cal-title">{d.title}</span>
                        {done ? (
                          <span className="cal-check" aria-hidden="true">
                            <IcoCheck />
                          </span>
                        ) : null}
                      </span>
                      {d.note ? <span className="cal-note">{d.note}</span> : null}
                      {current ? <span className="cal-nowpill">Now</span> : null}
                      {linked ? (
                        <button
                          className="cal-jump"
                          aria-label={b.habit === "gym" ? "Open gym logger" : "Open Food"}
                          onClick={(e) => { e.stopPropagation(); b.habit === "gym" ? props.onOpenGym() : props.onOpenFood(); }}
                        >
                          {b.habit === "gym" ? "Gym" : "Food"}
                          <IcoChev />
                        </button>
                      ) : null}
                    </div>
                  </li>
              ];
              if (showNowAfter) rows.push(renderNow("mid"));
              return rows;
            })}
            {nowAfterLast ? renderNow("bottom") : null}
          </ol>
        )}

        <button className={"cal-reset" + (confirmReset ? " sure" : "")} onClick={resetKind}>
          {confirmReset ? "Tap again to reset this template" : "Reset " + (kind === "weekday" ? "weekday" : "weekend") + " to default"}
        </button>
      </div>

      {pick ? (
        <>
          <div className="backdrop nested" onClick={() => setPick(null)} />
          <div className="sheet cal-sheet cal-pick" role="dialog" aria-label={"Blocks in " + pick.zone}>
            <div className="handle" />
            <div className="sheet-head">
              <h2 className="sheet-title">{pick.zone === "desk" ? "Office" : pick.zone === "kitchen" ? "Kitchen" : pick.zone === "gym" ? "Gym" : pick.zone === "bed" ? "Bedroom" : "Living room"}</h2>
              <button className="sheet-close" onClick={() => setPick(null)}>
                Close
              </button>
            </div>
            <div className="rows" style={{ overflow: "visible" }}>
              {pick.list.map((b) => {
                const d = displayOf(b);
                const done = habitDone(day, b.habit);
                return (
                  <button
                    key={b.id}
                    className="row"
                    onClick={() => {
                      setPick(null);
                      setEdit({ block: b });
                    }}
                  >
                    <span className="row-label">
                      {d.title}
                      <span className="row-note">{[timeCol(b), d.note, done ? "Done" : ""].filter(Boolean).join(" · ")}</span>
                    </span>
                    <IcoChev />
                  </button>
                );
              })}
            </div>
          </div>
        </>
      ) : null}

      {edit ? (
        <EditSheet
          kind={kind}
          initial={edit.block}
          planLabel={planLabel}
          onSave={saveBlock}
          onDelete={edit.block ? deleteBlock : undefined}
          onOpenGym={props.onOpenGym}
          onOpenFood={props.onOpenFood}
          onClose={() => setEdit(null)}
        />
      ) : null}

      {toast ? <div className="cal-toast" role="status">{toast}</div> : null}
    </div>
  );
}

export const CAL_CSS = `
.cal-screen {
  position: fixed; inset: 0; z-index: 44;
  background: var(--bg);
  display: flex; flex-direction: column;
  max-width: 430px; margin: 0 auto;
  padding-top: env(safe-area-inset-top, 0px);
  animation: cal-in 320ms var(--ease);
}
@keyframes cal-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.cal-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px 8px; flex-shrink: 0; }
.cal-back { min-width: 62px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); font-size: 15px; font-weight: 600; }
.cal-top-mid { text-align: center; }
.cal-top-mid h2 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
.cal-top-mid p { margin: 2px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.cal-top-r { display: flex; gap: 6px; min-width: 62px; justify-content: flex-end; }
.cal-icon { width: 36px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); display: flex; align-items: center; justify-content: center; }
.cal-icon:active, .cal-back:active { transform: scale(.93); }

.cal-seg {
  display: grid; grid-template-columns: 1fr 1fr;
  margin: 6px 16px 4px; padding: 3px;
  border-radius: 14px; background: var(--card); border: 1px solid var(--line);
  flex-shrink: 0;
}
.cal-seg button {
  height: 36px; border-radius: 11px;
  font-size: 14px; font-weight: 650; color: var(--text-3);
}
.cal-seg button.on {
  background: #1E2228; color: var(--text);
  box-shadow: 0 1px 0 rgba(255,255,255,.05), 0 6px 16px rgba(0,0,0,.25);
}

.cal-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 6px 12px 0; -webkit-overflow-scrolling: touch; }
.cal-hint { margin: 2px 8px 10px; text-align: center; font-size: 12px; font-weight: 600; color: var(--text-3); letter-spacing: .04em; text-transform: uppercase; }

.cal-tl { list-style: none; margin: 0; padding: 6px 0 8px; position: relative; }
.cal-row, .cal-now {
  display: grid;
  grid-template-columns: 78px 22px 1fr;
  align-items: stretch;
  position: relative;
}
.cal-row { min-height: 64px; }
.cal-time {
  text-align: right; padding: 16px 10px 0 2px;
  font-size: 11.5px; font-weight: 700; font-variant-numeric: tabular-nums;
  letter-spacing: .01em; color: var(--text-3); line-height: 1.2;
  white-space: nowrap;
}
.cal-row.cur .cal-time, .cal-now-t { color: #D4B15A; }
.cal-row.past .cal-time { color: var(--text-3); }

.cal-track { position: relative; }
.cal-track::before {
  content: "";
  position: absolute; left: 50%; top: 0; bottom: 0;
  width: 2px; transform: translateX(-50%);
  background: rgba(255,255,255,.09);
}
.cal-tl > .cal-now:first-child .cal-track::before,
.cal-tl > .cal-wrap:first-child .cal-row .cal-track::before { top: 20px; }
.cal-tl > .cal-now:last-child .cal-track::before,
.cal-tl > .cal-wrap:last-child .cal-row .cal-track::before { bottom: calc(100% - 22px); }

.cal-dot {
  position: absolute; z-index: 1; left: 50%; top: 18px;
  width: 11px; height: 11px; margin-left: -5.5px;
  border-radius: 50%;
  background: var(--bg);
  border: 2px solid rgba(255,255,255,.28);
  box-sizing: border-box;
}
.cal-row.cur .cal-dot {
  background: #D4B15A; border-color: #D4B15A;
  box-shadow: 0 0 0 4px rgba(212,177,90,.16), 0 0 14px rgba(212,177,90,.55);
}
.cal-row.past .cal-dot { border-color: rgba(255,255,255,.16); background: #1A1D22; }
.cal-row.done .cal-dot { border-color: #3DCF7A; background: #3DCF7A; }
.cal-row.cur.done .cal-dot {
  background: #D4B15A; border-color: #D4B15A;
  box-shadow: 0 0 0 4px rgba(212,177,90,.16), 0 0 14px rgba(212,177,90,.55);
}

.cal-card {
  display: flex; flex-direction: column; align-items: flex-start; gap: 3px;
  margin: 6px 0 8px; padding: 12px 14px;
  border-radius: 16px; text-align: left;
  background: var(--card); border: 1px solid var(--line);
  min-height: 56px; min-width: 0;
}
.cal-row.cur .cal-card {
  background: linear-gradient(180deg, rgba(212,177,90,.12), var(--card) 72%);
  border-color: rgba(212,177,90,.42);
  box-shadow: 0 0 22px rgba(212,177,90,.10), 0 8px 20px rgba(0,0,0,.22);
}
.cal-row.past .cal-card { opacity: .72; }
.cal-card:active { transform: scale(.985); }
.cal-card-h { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; width: 100%; }
.cal-title { font-size: 15.5px; font-weight: 700; letter-spacing: -.015em; line-height: 1.25; }
.cal-note { font-size: 12.5px; font-weight: 500; color: var(--text-2); line-height: 1.35; }
.cal-nowpill {
  margin-top: 4px; padding: 1px 8px; border-radius: 99px;
  background: rgba(212,177,90,.16); color: #E8C87A;
  font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
}
.cal-check {
  width: 22px; height: 22px; border-radius: 99px; flex-shrink: 0;
  background: rgba(61,207,122,.16); color: #3DCF7A;
  display: inline-flex; align-items: center; justify-content: center;
}
.cal-jump {
  display: inline-flex; align-items: center; gap: 2px;
  margin-top: 8px; height: 28px; padding: 0 8px 0 10px; border-radius: 99px;
  background: rgba(255,255,255,.05); border: 1px solid var(--line);
  color: var(--text-2); font-size: 12px; font-weight: 700;
}
.cal-jump:active { background: var(--card-2); color: var(--text); }
.cal-row.cur .cal-jump { border-color: rgba(212,177,90,.28); color: #E8C87A; }

.cal-now { height: 36px; align-items: center; margin: 6px 0; }
.cal-now-t { padding-top: 0; font-size: 11px; }
.cal-now-dot {
  position: absolute; z-index: 2; left: 50%; top: 50%;
  width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px;
  border-radius: 50%; background: #D4B15A;
  box-shadow: 0 0 0 3px rgba(212,177,90,.18), 0 0 12px rgba(212,177,90,.7);
}
.cal-now-line {
  height: 2px; border-radius: 2px;
  background: linear-gradient(90deg, #D4B15A 0%, rgba(212,177,90,.15) 100%);
  display: flex; align-items: center; margin-right: 4px;
}
.cal-now-line span {
  margin-left: 8px; padding: 0 6px;
  background: var(--bg); color: #D4B15A;
  font-size: 10px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
  transform: translateY(0);
}

.cal-reset {
  display: block; width: 100%; margin: 8px 0 28px; padding: 12px;
  font-size: 13px; font-weight: 600; color: var(--text-3); text-align: center;
}
.cal-reset.sure { color: #E86A5A; }

.cal-sheet { z-index: 46; }
.cal-form { display: flex; flex-direction: column; gap: 12px; overflow-y: auto; min-height: 0; padding-bottom: 4px; }
.cal-field { display: flex; flex-direction: column; gap: 6px; }
.cal-field > span { font-size: 11px; font-weight: 650; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); }
.cal-time-in { color-scheme: dark; }
.cal-chips { display: flex; gap: 8px; flex-wrap: wrap; }
.cal-chips button {
  height: 34px; padding: 0 14px; border-radius: 99px;
  background: var(--card-2); border: 1px solid var(--line);
  font-size: 13px; font-weight: 650; color: var(--text-2);
}
.cal-chips button[aria-pressed="true"] {
  background: rgba(212,177,90,.14);
  border-color: rgba(212,177,90,.45);
  color: #E8C87A;
}
.cal-switch {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 10px 12px; border-radius: 14px; background: var(--card); border: 1px solid var(--line);
  text-align: left;
}
.cal-switch b { display: block; font-size: 14px; font-weight: 700; }
.cal-switch em { display: block; margin-top: 2px; font-style: normal; font-size: 12px; font-weight: 500; color: var(--text-3); }
.cal-sw {
  width: 42px; height: 26px; border-radius: 99px; flex-shrink: 0;
  background: var(--card-2); border: 1px solid var(--line); position: relative;
}
.cal-sw::after {
  content: ""; position: absolute; top: 3px; left: 3px;
  width: 18px; height: 18px; border-radius: 50%; background: #F4F4F5;
  transition: transform 180ms var(--ease);
}
.cal-sw.on { background: #D4B15A; border-color: #D4B15A; }
.cal-sw.on::after { transform: translateX(16px); }
.cal-linkbtn {
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; min-height: 44px; padding: 0 14px; border-radius: 14px;
  background: var(--card); border: 1px solid var(--line);
  font-size: 15px; font-weight: 650; color: var(--text);
}
.cal-linkbtn:active { background: var(--card-2); }
.cal-go {
  width: 100%; height: 52px; margin-top: 4px; border-radius: 16px;
  background: #3DCF7A; color: #0B0C0E; font-size: 17px; font-weight: 800;
  box-shadow: 0 0 18px rgba(61,207,122,.25);
}
.cal-go:active { transform: scale(.97); }
.cal-go:disabled { background: var(--card-2); color: var(--text-3); box-shadow: none; transform: none; }
.cal-del { width: 100%; height: 40px; font-size: 14px; font-weight: 650; color: var(--text-3); }
.cal-del.sure { color: #E86A5A; }

.cal-toast {
  position: fixed; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 24px);
  transform: translateX(-50%);
  padding: 10px 16px; border-radius: 99px;
  background: #1E2228; border: 1px solid var(--line); color: var(--text);
  font-size: 13px; font-weight: 650; z-index: 50;
  animation: cal-in 240ms var(--ease);
}

@media (prefers-reduced-motion: reduce) {
  .cal-screen, .cal-toast { animation: none !important; }
  .cal-sw::after, .cal-card, .cal-back, .cal-icon { transition: none !important; }
}
` + APT_CSS;
