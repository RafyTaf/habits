import { useState, useMemo } from "react";
import type { Dispatch, SetStateAction } from "react";
import { PLAN, planDayById, planDayForWeekday, exerciseCount } from "./plan";
import { play } from "./sound";
import type { PlanDay, PlanEx } from "./plan";

/* =====================================================================
   Workout logger. Self-contained so it can't disturb the habit data.
   Logs live under their own versioned key.
   ===================================================================== */

export const KEY_WORKOUTS = "habits-v2-workouts"; // { v: 1, sessions: Session[] }
export const KEY_WK_DRAFT = "habits-v2-workout-draft"; // in-progress session

export type SetLog = { w: number | null; r: number };
export type ExLog = { id: string; name: string; sets: SetLog[] };
export type Session = {
  id: string;
  date: string; // yyyy-mm-dd (the day it counts for)
  dayId: string;
  title: string; // "Wed Pull"
  startedAt: number;
  finishedAt: number;
  exercises: ExLog[];
};
export type DraftRow = { w: string; r: string };
export type DraftEx = {
  id: string;
  name: string;
  group: number;
  ss: boolean;
  sets: number;
  lo: number;
  hi: number;
  rest: string;
  unit?: string;
  note?: string;
  rows: DraftRow[];
};
export type Draft = { date: string; dayId: string; title: string; startedAt: number; exercises: DraftEx[] };

const WEIGHT_STEP = 5;

/* ---------- storage ---------- */
function num(v: any): number | null {
  return typeof v === "number" && isFinite(v) ? v : null;
}
export function loadSessions(): Session[] {
  try {
    const raw = localStorage.getItem(KEY_WORKOUTS);
    if (!raw) return [];
    const p = JSON.parse(raw);
    const list: any[] = Array.isArray(p) ? p : p && Array.isArray(p.sessions) ? p.sessions : [];
    const out: Session[] = [];
    list.forEach((s) => {
      if (!s || typeof s.date !== "string" || !Array.isArray(s.exercises)) return;
      const exercises: ExLog[] = [];
      s.exercises.forEach((e: any) => {
        if (!e || typeof e.id !== "string" || !Array.isArray(e.sets)) return;
        const sets: SetLog[] = [];
        e.sets.forEach((x: any) => {
          const r = num(x && x.r);
          if (r !== null && r > 0) sets.push({ w: num(x.w), r });
        });
        if (sets.length) exercises.push({ id: e.id, name: String(e.name || e.id), sets });
      });
      out.push({
        id: String(s.id || "w" + out.length),
        date: s.date,
        dayId: String(s.dayId || ""),
        title: String(s.title || "Workout"),
        startedAt: num(s.startedAt) || 0,
        finishedAt: num(s.finishedAt) || 0,
        exercises,
      });
    });
    return out;
  } catch {
    return [];
  }
}
export function saveSessions(sessions: Session[]): void {
  try {
    if (sessions.length === 0 && localStorage.getItem(KEY_WORKOUTS) === null) return;
    localStorage.setItem(KEY_WORKOUTS, JSON.stringify({ v: 1, sessions }));
  } catch {
    /* ignore */
  }
}
export function loadDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(KEY_WK_DRAFT);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || typeof d.date !== "string" || !Array.isArray(d.exercises)) return null;
    return d as Draft;
  } catch {
    return null;
  }
}
export function saveDraft(d: Draft | null): void {
  try {
    if (d) localStorage.setItem(KEY_WK_DRAFT, JSON.stringify(d));
    else localStorage.removeItem(KEY_WK_DRAFT);
  } catch {
    /* ignore */
  }
}

/* ---------- helpers ---------- */
function parseKey(k: string): Date {
  const p = k.split("-").map((n) => parseInt(n, 10));
  return new Date(p[0], p[1] - 1, p[2]);
}
function fmtDate(k: string): string {
  return parseKey(k).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}
function fmtW(w: number | null): string {
  if (w === null || w === 0) return "BW";
  return (Number.isInteger(w) ? String(w) : w.toFixed(1)) + " lb";
}
function fmtSet(s: SetLog): string {
  return fmtW(s.w) + " × " + s.r;
}
function fmtLast(s: SetLog): string {
  return "Last: " + fmtSet(s);
}
function sortKey(s: Session): string {
  return s.date + "|" + String(s.finishedAt).padStart(15, "0");
}
function history(sessions: Session[], exId: string, upToDate?: string): { session: Session; ex: ExLog }[] {
  const out: { session: Session; ex: ExLog }[] = [];
  sessions
    .slice()
    .sort((a, b) => (sortKey(a) < sortKey(b) ? 1 : -1))
    .forEach((s) => {
      if (upToDate && s.date > upToDate) return;
      const ex = s.exercises.find((e) => e.id === exId);
      if (ex && ex.sets.length) out.push({ session: s, ex });
    });
  return out;
}
function betterSet(a: SetLog, b: SetLog): boolean {
  const aw = a.w || 0;
  const bw = b.w || 0;
  return aw > bw || (aw === bw && a.r > b.r);
}
function bestSetOf(list: { session: Session; ex: ExLog }[]): { set: SetLog; date: string } | null {
  let best: { set: SetLog; date: string } | null = null;
  list.forEach((h) => {
    h.ex.sets.forEach((s) => {
      if (!best || betterSet(s, best.set)) best = { set: s, date: h.session.date };
    });
  });
  return best;
}
function rowNums(r: DraftRow): { w: number | null; r: number } {
  const w = parseFloat(r.w);
  const reps = parseInt(r.r, 10);
  return { w: isFinite(w) && w > 0 ? w : null, r: isFinite(reps) && reps > 0 ? reps : 0 };
}
export function draftLoggedSets(d: Draft): number {
  return d.exercises.reduce((n, e) => n + e.rows.filter((r) => rowNums(r).r > 0).length, 0);
}
export function buildDraft(dayId: string, date: string): Draft | null {
  const day = planDayById(dayId);
  if (!day) return null;
  const exercises: DraftEx[] = [];
  day.blocks.forEach((b, gi) => {
    b.items.forEach((it) => {
      exercises.push({
        id: it.id,
        name: it.name,
        group: gi,
        ss: !!b.superset,
        sets: it.sets,
        lo: it.lo,
        hi: it.hi,
        rest: it.rest,
        unit: it.unit,
        note: it.note,
        rows: Array.from({ length: it.sets }, () => ({ w: "", r: "" })),
      });
    });
  });
  return { date, dayId, title: day.short + " " + day.title, startedAt: Date.now(), exercises };
}
export function draftToSession(d: Draft): Session {
  const exercises: ExLog[] = [];
  d.exercises.forEach((e) => {
    const sets: SetLog[] = [];
    e.rows.forEach((row) => {
      const n = rowNums(row);
      if (n.r > 0) sets.push({ w: n.w, r: n.r });
    });
    if (sets.length) exercises.push({ id: e.id, name: e.name, sets });
  });
  return {
    id: "w" + Date.now().toString(36),
    date: d.date,
    dayId: d.dayId,
    title: d.title,
    startedAt: d.startedAt,
    finishedAt: Date.now(),
    exercises,
  };
}

/* Build an editable draft from a saved session (for editing past workouts).
   Plan info (goal reps, rest) is looked up by exercise id; the saved sets become the rows. */
function planInfoFor(dayId: string, exId: string): { ex: PlanEx; group: number; ss: boolean } | null {
  const days = [planDayById(dayId)].concat(PLAN).filter(Boolean) as PlanDay[];
  for (const d of days) {
    for (let gi = 0; gi < d.blocks.length; gi++) {
      const b = d.blocks[gi];
      const it = b.items.find((x) => x.id === exId);
      if (it) return { ex: it, group: gi, ss: !!b.superset };
    }
  }
  return null;
}
export function sessionToDraft(s: Session): Draft {
  const exercises: DraftEx[] = s.exercises.map((e, i) => {
    const m = planInfoFor(s.dayId, e.id);
    const rows: DraftRow[] = e.sets.map((x) => ({ w: x.w ? String(x.w) : "", r: String(x.r) }));
    if (!rows.length) rows.push({ w: "", r: "" });
    return {
      id: e.id,
      name: e.name,
      group: m ? m.group : 1000 + i,
      ss: m ? m.ss : false,
      sets: m ? m.ex.sets : Math.max(1, e.sets.length),
      lo: m ? m.ex.lo : 0,
      hi: m ? m.ex.hi : 0,
      rest: m ? m.ex.rest : "",
      unit: m ? m.ex.unit : undefined,
      note: m ? m.ex.note : undefined,
      rows,
    };
  });
  return { date: s.date, dayId: s.dayId, title: s.title, startedAt: s.startedAt, exercises };
}

/* ---------- icons ---------- */
function Ico({ children, size = 22 }: { children: any; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}
function IcoBell({ size = 22 }: { size?: number }) {
  return (
    <Ico size={size}>
      <path d="M3.5 10.5v3M6.5 8.5v7M17.5 8.5v7M20.5 10.5v3M6.5 12h11" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </Ico>
  );
}
function IcoCheck({ size = 22 }: { size?: number }) {
  return (
    <Ico size={size}>
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.9" />
      <path d="M8.4 12.4l2.6 2.6 4.8-5.2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </Ico>
  );
}
function IcoChart({ size = 22 }: { size?: number }) {
  return (
    <Ico size={size}>
      <path d="M5 19V11M12 19V5M19 19v-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </Ico>
  );
}
function IcoClock({ size = 18 }: { size?: number }) {
  return (
    <Ico size={size}>
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.9" />
      <path d="M12 7.6V12l3 1.9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </Ico>
  );
}
function IcoChev() {
  return (
    <svg className="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IcoPlus({ size = 14 }: { size?: number }) {
  return (
    <Ico size={size}>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </Ico>
  );
}
function IcoUp({ size = 12 }: { size?: number }) {
  return (
    <Ico size={size}>
      <path d="M12 19V6M6.5 11.5L12 6l5.5 5.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Ico>
  );
}

/* ---------- Gym menu sheet ---------- */
export function GymMenuSheet(props: {
  done: boolean;
  dateLabel: string;
  sessions: Session[];
  draft: Draft | null;
  onLog: () => void;
  onResume: () => void;
  onToggle: () => void;
  onHistory: () => void;
  onClose: () => void;
}) {
  const last = props.sessions.slice().sort((a, b) => (sortKey(a) < sortKey(b) ? 1 : -1))[0];
  const logged = props.draft ? draftLoggedSets(props.draft) : 0;
  return (
    <div className="sheet" role="dialog" aria-label="Gym">
      <div className="handle" />
      <div className="sheet-head">
        <div>
          <h2 className="sheet-title">Gym</h2>
          <p className="wk-sub">
            {props.dateLabel} · {props.done ? "Checked off" : "Not done yet"}
          </p>
        </div>
        <button className="sheet-close" onClick={props.onClose}>
          Done
        </button>
      </div>
      <div className="rows">
        {props.draft ? (
          <button className="row wk-row-main" onClick={props.onResume}>
            <span className="wk-ico">
              <IcoBell />
            </span>
            <span className="row-label">
              Resume {props.draft.title}
              <span className="row-note">
                {logged} {logged === 1 ? "set" : "sets"} logged so far
              </span>
            </span>
            <IcoChev />
          </button>
        ) : null}
        <button className={"row" + (props.draft ? "" : " wk-row-main")} onClick={props.onLog}>
          <span className="wk-ico">
            <IcoBell />
          </span>
          <span className="row-label">
            Log workout
            <span className="row-note">
              {last ? "Last: " + last.title + ", " + fmtDate(last.date) : "Pick the day, then track sets and reps"}
            </span>
          </span>
          <IcoChev />
        </button>
        <button className="row" onClick={props.onToggle}>
          <span className="wk-ico plain">
            <IcoCheck />
          </span>
          <span className="row-label">
            {props.done ? "Mark Gym not done" : "Check off without logging"}
            <span className="row-note">{props.done ? "Undo the check-off for this day" : "Just tick Gym, no sets or reps"}</span>
          </span>
        </button>
        <button className="row" onClick={props.onHistory}>
          <span className="wk-ico plain">
            <IcoChart />
          </span>
          <span className="row-label">
            Progress and history
            <span className="row-note">Best sets and past sessions</span>
          </span>
          <IcoChev />
        </button>
      </div>
    </div>
  );
}

/* ---------- Day picker sheet ---------- */
export function DayPickerSheet(props: {
  date: string;
  sessions: Session[];
  draft: Draft | null;
  onStart: (dayId: string) => void;
  onBack: () => void;
  onClose: () => void;
}) {
  const wd = parseKey(props.date).getDay();
  const todayDay = planDayForWeekday(wd);
  const weekend = !todayDay;
  const pre = todayDay ? todayDay.id : PLAN[0].id;
  const [pick, setPick] = useState<string>(pre);
  const lastDone = (d: PlanDay): string => {
    const hit = props.sessions
      .filter((s) => s.dayId === d.id)
      .sort((a, b) => (sortKey(a) < sortKey(b) ? 1 : -1))[0];
    return hit ? " · Last " + fmtDate(hit.date) : "";
  };
  return (
    <div className="sheet" role="dialog" aria-label="Pick the day">
      <div className="handle" />
      <div className="sheet-head">
        <div>
          <h2 className="sheet-title">Which day is it?</h2>
          <p className="wk-sub">{weekend ? "It's the weekend, so Monday is up next" : "Today's workout is picked for you"}</p>
        </div>
        <button className="sheet-close" onClick={props.onBack}>
          Back
        </button>
      </div>
      <div className="rows" role="radiogroup" aria-label="Workout day">
        {PLAN.map((d) => {
          const on = pick === d.id;
          const isToday = !!todayDay && todayDay.id === d.id;
          return (
            <button
              key={d.id}
              className={"row wk-day" + (on ? " on" : "")}
              role="radio"
              aria-checked={on}
              onClick={() => setPick(d.id)}
            >
              <span className="wk-badge">{d.short}</span>
              <span className="row-label">
                {d.title}
                {isToday ? <span className="wk-today">Today</span> : null}
                <span className="row-note">
                  {d.focus} · {exerciseCount(d)} exercises{lastDone(d)}
                </span>
              </span>
              <span className={"wk-radio" + (on ? " on" : "")} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <button className="wk-go" onClick={() => props.onStart(pick)}>
        {props.draft && props.draft.dayId !== pick ? "Start fresh workout" : "Start workout"}
      </button>
      {props.draft ? <p className="wk-fine">Starting a new one replaces your saved in-progress {props.draft.title}.</p> : null}
    </div>
  );
}

/* ---------- Exercise history sheet ---------- */
function ExerciseHistorySheet(props: { exId: string; name: string; sessions: Session[]; onClose: () => void }) {
  const list = useMemo(() => history(props.sessions, props.exId), [props.sessions, props.exId]);
  const best = bestSetOf(list);
  const chron = list.slice(0, 10).reverse();
  const tops = chron.map((h) => {
    const tw = Math.max(...h.ex.sets.map((s) => s.w || 0));
    const tr = Math.max(...h.ex.sets.map((s) => s.r));
    return { v: tw > 0 ? tw : tr, date: h.session.date };
  });
  const maxV = Math.max(1, ...tops.map((t) => t.v));
  const minV = Math.min(...tops.map((t) => t.v));
  const barH = (v: number): number => (maxV === minV ? 40 : 16 + ((v - minV) / (maxV - minV)) * 38);
  const useWeight = chron.some((h) => h.ex.sets.some((s) => (s.w || 0) > 0));
  return (
    <>
      <div className="backdrop" onClick={props.onClose} />
      <div className="sheet" role="dialog" aria-label={props.name + " history"}>
        <div className="handle" />
        <div className="sheet-head">
          <h2 className="sheet-title" style={{ fontSize: 20 }}>
            {props.name}
          </h2>
          <button className="sheet-close" onClick={props.onClose}>
            Done
          </button>
        </div>
        {list.length === 0 ? (
          <div className="empty">Nothing logged for this one yet. Your numbers show up here after your first session.</div>
        ) : (
          <div className="wk-hist-body">
            <div className="wk-stats">
              <div className="wk-stat best">
                <b>{best ? fmtSet(best.set) : "-"}</b>
                <span>Best set</span>
              </div>
              <div className="wk-stat">
                <b>{list.length}</b>
                <span>{list.length === 1 ? "Session" : "Sessions"}</span>
              </div>
              <div className="wk-stat">
                <b>{fmtDate(list[0].session.date).replace(/^\w+, /, "")}</b>
                <span>Last done</span>
              </div>
            </div>
            {tops.length > 1 ? (
              <div className="wk-spark" aria-label={useWeight ? "Top weight per session" : "Top reps per session"}>
                {tops.map((t, i) => (
                  <div key={i} className="wk-bar-col">
                    <div className={"wk-sbar" + (i === tops.length - 1 ? " now" : "")} style={{ height: barH(t.v) }} />
                  </div>
                ))}
              </div>
            ) : null}
            {tops.length > 1 ? <p className="wk-spark-note">{useWeight ? "Top weight per session" : "Top reps per session"}</p> : null}
            <div className="wk-hist-list">
              {list.map((h) => (
                <div key={h.session.id} className="wk-hist-item">
                  <div className="wk-hist-top">
                    <span>{fmtDate(h.session.date)}</span>
                    <span className="wk-hist-title">{h.session.title}</span>
                  </div>
                  <div className="wk-chips">
                    {h.ex.sets.map((s, i) => (
                      <span key={i} className={"wk-chip" + (best && s === best.set ? " best" : "")}>
                        {fmtSet(s)}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/* ---------- Logger ---------- */
function Logger(props: {
  draft: Draft;
  setDraft: Dispatch<SetStateAction<Draft | null>>;
  sessions: Session[];
  onFinish: (s: Session) => void;
  onClose: () => void;
  onDiscard: () => void;
  editing?: Session | null; // when set, this is an edit of a saved session
  onSaveEdit?: (s: Session) => void;
}) {
  const { draft, setDraft, sessions } = props;
  const editing = props.editing || null;
  const [hist, setHist] = useState<{ id: string; name: string } | null>(null);
  const [askDiscard, setAskDiscard] = useState(false);
  const [removedLifts, setRemovedLifts] = useState<{ ex: DraftEx; idx: number }[]>([]);
  const removeLift = (idx: number): void => {
    const ex = draft.exercises[idx];
    if (!ex) return;
    setRemovedLifts((r) => r.concat([{ ex, idx }]));
    setDraft((d) => (d ? { ...d, exercises: d.exercises.filter((_, i) => i !== idx) } : d));
    play("undo");
  };
  const undoLift = (): void => {
    const last = removedLifts[removedLifts.length - 1];
    if (!last) return;
    setRemovedLifts((r) => r.slice(0, -1));
    setDraft((d) => {
      if (!d) return d;
      const list = d.exercises.slice();
      list.splice(Math.min(last.idx, list.length), 0, last.ex);
      return { ...d, exercises: list };
    });
    play("toggle");
  };
  const saveEdit = (): void => {
    if (!editing || !props.onSaveEdit) return;
    const next = draftToSession(draft);
    props.onSaveEdit({ ...next, id: editing.id, startedAt: editing.startedAt, finishedAt: editing.finishedAt, date: editing.date });
  };
  const logged = draftLoggedSets(draft);
  const target = draft.exercises.reduce((n, e) => n + e.sets, 0);
  const pct = target > 0 ? Math.min(100, (logged / target) * 100) : 0;

  const upd = (idx: number, fn: (e: DraftEx) => DraftEx): void => {
    setDraft((d) => (d ? { ...d, exercises: d.exercises.map((e, i) => (i === idx ? fn(e) : e)) } : d));
  };
  const setRow = (idx: number, ri: number, patch: Partial<DraftRow>): void => {
    const before = draft.exercises[idx] && draft.exercises[idx].rows[ri];
    const was = before ? rowNums(before).r > 0 : false;
    upd(idx, (e) => ({ ...e, rows: e.rows.map((r, i) => (i === ri ? { ...r, ...patch } : r)) }));
    const after = rowNums({ ...(before || { w: "", r: "" }), ...patch }).r > 0;
    if (!was && after) play("set");
  };
  const addSet = (idx: number): void => {
    upd(idx, (e) => {
      const prev = e.rows[e.rows.length - 1];
      return { ...e, rows: e.rows.concat([{ w: prev ? prev.w : "", r: "" }]) };
    });
  };
  const removeSet = (idx: number, ri: number): void => {
    upd(idx, (e) => (e.rows.length <= 1 ? e : { ...e, rows: e.rows.filter((_, i) => i !== ri) }));
  };

  const groups: { ss: boolean; items: { ex: DraftEx; idx: number }[] }[] = [];
  draft.exercises.forEach((ex, idx) => {
    const g = groups[groups.length - 1];
    if (g && g.items[0].ex.group === ex.group) g.items.push({ ex, idx });
    else groups.push({ ss: ex.ss, items: [{ ex, idx }] });
  });

  const card = (ex: DraftEx, idx: number, tag?: string) => {
    const h = history(sessions, ex.id, draft.date);
    const last = h.length ? h[0].ex : null;
    const hitTop = !!last && last.sets.length > 0 && last.sets.every((s) => s.r >= ex.hi);
    const lastTopW = last ? Math.max(...last.sets.map((s) => s.w || 0)) : 0;
    let beats = 0;
    const rows = ex.rows.map((row, ri) => {
      const ls = last ? last.sets[ri] || last.sets[last.sets.length - 1] : null;
      const n = rowNums(row);
      const filled = n.r > 0;
      const beat = !!ls && filled && betterSet({ w: n.w, r: n.r }, ls);
      if (beat) beats += 1;
      return { row, ri, ls, filled, beat };
    });
    return (
      <div className="wk-card" key={ex.id + idx}>
        <div className="wk-card-head">
          <div className="wk-card-title">
            {tag ? <span className="wk-tag">{tag}</span> : null}
            <h3>{ex.name}</h3>
          </div>
          <span className="wk-card-tools">
            <button className="wk-hist-btn" aria-label={"History for " + ex.name} onClick={() => setHist({ id: ex.id, name: ex.name })}>
              <IcoClock />
            </button>
            <button className="wk-lift-x" aria-label={"Remove " + ex.name + " from this session"} title="Remove from this session" onClick={() => removeLift(idx)}>
              ×
            </button>
          </span>
        </div>
        <div className="wk-meta">
          <span className="wk-pill goal">
            {ex.sets} × {ex.lo === ex.hi ? ex.lo : ex.lo + "-" + ex.hi}
            {ex.unit ? " " + ex.unit : ""}
          </span>
          <span className="wk-pill">{ex.rest}</span>
          {beats > 0 ? (
            <span className="wk-pill beat">
              <IcoUp /> {beats} beat last time
            </span>
          ) : null}
        </div>
        {ex.note ? <p className="wk-note">{ex.note}</p> : null}
        {hitTop ? (
          <p className="wk-hint">
            You hit {ex.hi} reps on every set last time. Add weight today{lastTopW > 0 ? ", try " + (lastTopW + WEIGHT_STEP) + " lb" : ""}.
          </p>
        ) : null}
        <div className="wk-grid wk-grid-head" aria-hidden="true">
          <span>Set</span>
          <span>Last time</span>
          <span>Lb</span>
          <span>Reps</span>
          <span />
        </div>
        {rows.map(({ row, ri, ls, filled, beat }) => (
          <div className={"wk-grid wk-set" + (beat ? " beat" : "") + (filled ? " filled" : "")} key={ri}>
            <span className="wk-n">{beat ? <IcoUp size={13} /> : ri + 1}</span>
            {ls ? (
              <button
                className="wk-last"
                aria-label={fmtLast(ls) + ", set " + (ri + 1) + ", tap to copy"}
                onClick={() => setRow(idx, ri, { w: ls.w ? String(ls.w) : "", r: String(ls.r) })}
              >
                {fmtLast(ls)}
              </button>
            ) : (
              <span className="wk-last none">First time</span>
            )}
            <input
              className="wk-in"
              inputMode="decimal"
              aria-label={ex.name + " set " + (ri + 1) + " weight in pounds"}
              placeholder={ls && ls.w ? String(ls.w) : "0"}
              value={row.w}
              onChange={(e) => setRow(idx, ri, { w: e.target.value.replace(/[^0-9.]/g, "").slice(0, 6) })}
            />
            <input
              className="wk-in"
              inputMode="numeric"
              aria-label={ex.name + " set " + (ri + 1) + " reps"}
              placeholder={ls ? String(ls.r) : String(ex.hi)}
              value={row.r}
              onChange={(e) => setRow(idx, ri, { r: e.target.value.replace(/[^0-9]/g, "").slice(0, 3) })}
            />
            <button
              className="wk-x"
              aria-label={"Remove set " + (ri + 1) + " of " + ex.name}
              onClick={() => removeSet(idx, ri)}
              disabled={ex.rows.length <= 1}
            >
              ×
            </button>
          </div>
        ))}
        <button className="wk-add" onClick={() => addSet(idx)}>
          <IcoPlus /> Add set
        </button>
      </div>
    );
  };

  return (
    <div className="wk-screen" role="dialog" aria-label={"Log " + draft.title}>
      <div className="wk-top">
        <button className="wk-back" onClick={props.onClose}>
          {editing ? "Cancel" : "Close"}
        </button>
        <div className="wk-top-mid">
          <h2>{editing ? "Edit " : ""}{draft.title}</h2>
          <p>
            {fmtDate(draft.date)} · {logged} of {target} sets
          </p>
        </div>
        <span style={{ width: 62 }} />
      </div>
      <div className="wk-progress">
        <span style={{ width: pct + "%" }} />
      </div>
      <div className="wk-scroll">
        {groups.map((g, gi) =>
          g.ss ? (
            <div className="wk-ss" key={gi}>
              <p className="wk-ss-label">Superset · one set of A, then one of B</p>
              {g.items.map((it, i) => card(it.ex, it.idx, i === 0 ? "A" : "B"))}
            </div>
          ) : (
            g.items.map((it) => card(it.ex, it.idx))
          )
        )}
        <p className="wk-fine" style={{ marginTop: 6 }}>
          {editing ? "Save changes updates this saved workout. Cancel leaves it as it was." : "Close saves where you are. Finish adds it to your history and checks off Gym."}
        </p>
        {editing ? null : (
          <button
            className="ghost-btn"
            onClick={() => {
              if (askDiscard) props.onDiscard();
              else setAskDiscard(true);
            }}
          >
            {askDiscard ? "Tap again to discard this workout" : "Discard workout"}
          </button>
        )}
        <div style={{ height: 92 }} />
      </div>
      {removedLifts.length ? (
        <div className="wk-undo" role="status">
          <span>Removed {removedLifts[removedLifts.length - 1].ex.name} from this session</span>
          <button onClick={undoLift}>Undo</button>
        </div>
      ) : null}
      <div className="wk-bar">
        {editing ? (
          <button className="wk-go" onClick={saveEdit}>
            Save changes
          </button>
        ) : (
          <button className="wk-go" disabled={logged === 0} onClick={() => props.onFinish(draftToSession(draft))}>
            {logged === 0 ? "Log a set to finish" : "Finish workout · " + logged + (logged === 1 ? " set" : " sets")}
          </button>
        )}
      </div>
      {hist ? <ExerciseHistorySheet exId={hist.id} name={hist.name} sessions={sessions} onClose={() => setHist(null)} /> : null}
    </div>
  );
}

/* ---------- History home ---------- */
function HistoryHome(props: {
  sessions: Session[];
  onClose: () => void;
  onUpdateSession?: (s: Session) => void;
  onDeleteSession?: (id: string) => void;
}) {
  const [tab, setTab] = useState<"ex" | "sess">("ex");
  const [hist, setHist] = useState<{ id: string; name: string } | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Draft | null>(null);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const editing = editId ? props.sessions.find((s) => s.id === editId) || null : null;
  const flash = (t: string) => {
    setNote(t);
    window.setTimeout(() => setNote((n) => (n === t ? "" : n)), 1800);
  };
  const startEdit = (s: Session) => {
    setConfirmDel(null);
    setEditDraft(sessionToDraft(s));
    setEditId(s.id);
  };
  const askDelete = (s: Session) => {
    if (confirmDel !== s.id) {
      setConfirmDel(s.id);
      return;
    }
    setConfirmDel(null);
    if (props.onDeleteSession) props.onDeleteSession(s.id);
    play("undo");
    flash("Workout deleted");
  };
  const index = useMemo(() => {
    const map = new Map<string, string>();
    PLAN.forEach((d) => d.blocks.forEach((b) => b.items.forEach((it) => map.set(it.id, it.name))));
    props.sessions.forEach((s) => s.exercises.forEach((e) => map.set(e.id, map.get(e.id) || e.name)));
    const rows = Array.from(map.entries()).map(([id, name]) => {
      const h = history(props.sessions, id);
      return { id, name, count: h.length, best: bestSetOf(h), last: h.length ? h[0].session.date : "" };
    });
    rows.sort((a, b) => (a.count > 0 && b.count === 0 ? -1 : a.count === 0 && b.count > 0 ? 1 : a.last < b.last ? 1 : a.last > b.last ? -1 : a.name.localeCompare(b.name)));
    return rows;
  }, [props.sessions]);
  const sess = props.sessions.slice().sort((a, b) => (sortKey(a) < sortKey(b) ? 1 : -1));
  return (
    <div className="wk-screen" role="dialog" aria-label="Progress and history">
      <div className="wk-top">
        <button className="wk-back" onClick={props.onClose}>
          Close
        </button>
        <div className="wk-top-mid">
          <h2>Progress</h2>
          <p>{sess.length} {sess.length === 1 ? "session" : "sessions"} logged</p>
        </div>
        <span style={{ width: 62 }} />
      </div>
      <div className="wk-seg" role="tablist">
        <button className={tab === "ex" ? "on" : ""} role="tab" aria-selected={tab === "ex"} onClick={() => setTab("ex")}>
          Exercises
        </button>
        <button className={tab === "sess" ? "on" : ""} role="tab" aria-selected={tab === "sess"} onClick={() => setTab("sess")}>
          Sessions
        </button>
      </div>
      <div className="wk-scroll">
        {tab === "ex" ? (
          <div className="rows" style={{ overflow: "visible" }}>
            {index.map((r) => (
              <button key={r.id} className="row" onClick={() => setHist({ id: r.id, name: r.name })}>
                <span className="row-label">
                  {r.name}
                  <span className="row-note">
                    {r.count > 0 ? "Best " + (r.best ? fmtSet(r.best.set) : "") + " · " + r.count + (r.count === 1 ? " session" : " sessions") : "Not logged yet"}
                  </span>
                </span>
                <IcoChev />
              </button>
            ))}
          </div>
        ) : sess.length === 0 ? (
          <div className="empty">No sessions yet. Log your first workout and it shows up here.</div>
        ) : (
          sess.map((s) => (
            <div className="wk-card" key={s.id}>
              <div className="wk-hist-top" style={{ marginBottom: 8 }}>
                <b style={{ fontSize: 17 }}>{s.title}</b>
                <span>{fmtDate(s.date)}</span>
              </div>
              {s.exercises.length === 0 ? <p className="wk-sess-line"><span>No sets saved</span></p> : null}
              {s.exercises.map((e) => (
                <p className="wk-sess-line" key={e.id}>
                  <span>{e.name}</span>
                  <span>{e.sets.map((x) => (x.w ? x.w : "BW") + "×" + x.r).join("  ")}</span>
                </p>
              ))}
              <div className="wk-sess-actions">
                <button className="wk-sess-btn" onClick={() => startEdit(s)} aria-label={"Edit " + s.title + " on " + fmtDate(s.date)}>
                  Edit
                </button>
                <button
                  className={"wk-sess-btn del" + (confirmDel === s.id ? " sure" : "")}
                  onClick={() => askDelete(s)}
                  aria-label={(confirmDel === s.id ? "Confirm delete " : "Delete ") + s.title + " on " + fmtDate(s.date)}
                >
                  {confirmDel === s.id ? "Tap again to delete" : "Delete"}
                </button>
              </div>
            </div>
          ))
        )}
        <div style={{ height: 30 }} />
      </div>
      {note ? <div className="wk-note-toast" role="status">{note}</div> : null}
      {hist ? <ExerciseHistorySheet exId={hist.id} name={hist.name} sessions={props.sessions} onClose={() => setHist(null)} /> : null}
      {editing && editDraft ? (
        <Logger
          draft={editDraft}
          setDraft={setEditDraft}
          sessions={props.sessions.filter((x) => x.id !== editing.id)}
          onFinish={() => undefined}
          onClose={() => {
            setEditId(null);
            setEditDraft(null);
          }}
          onDiscard={() => undefined}
          editing={editing}
          onSaveEdit={(next) => {
            if (props.onUpdateSession) props.onUpdateSession(next);
            setEditId(null);
            setEditDraft(null);
            play("chime");
            flash("Changes saved");
          }}
        />
      ) : null}
    </div>
  );
}

/* ---------- Overlay entry ---------- */
export function WorkoutScreen(props: {
  mode: "log" | "history";
  sessions: Session[];
  draft: Draft | null;
  setDraft: Dispatch<SetStateAction<Draft | null>>;
  onFinish: (s: Session) => void;
  onClose: () => void;
  onDiscard: () => void;
  onUpdateSession?: (s: Session) => void;
  onDeleteSession?: (id: string) => void;
}) {
  if (props.mode === "history")
    return <HistoryHome sessions={props.sessions} onClose={props.onClose} onUpdateSession={props.onUpdateSession} onDeleteSession={props.onDeleteSession} />;
  if (!props.draft) return null;
  return (
    <Logger
      draft={props.draft}
      setDraft={props.setDraft}
      sessions={props.sessions}
      onFinish={props.onFinish}
      onClose={props.onClose}
      onDiscard={props.onDiscard}
    />
  );
}

/* ---------- styles ---------- */
export const WORKOUT_CSS = `
.wk-sub { margin: 3px 0 0; font-size: 14px; font-weight: 500; color: var(--text-2); }
.wk-ico {
  width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,200,61,.18); color: #FFC83D;
}
.wk-ico.plain { background: var(--card-2); color: var(--text-2); }
.row.wk-row-main { border-color: rgba(255,200,61,.4); background: linear-gradient(180deg, rgba(255,200,61,.12) 0%, var(--card) 100%); }
.wk-badge {
  width: 48px; height: 48px; border-radius: 15px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: var(--card-2); color: var(--text-2);
  font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
}
.wk-day.on { border-color: rgba(255,200,61,.6); background: linear-gradient(180deg, rgba(255,200,61,.12) 0%, var(--card) 100%); }
.wk-day.on .wk-badge { background: rgba(255,200,61,.2); color: #FFC83D; }
.wk-today {
  margin-left: 8px; padding: 2px 8px; border-radius: 99px;
  font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  background: rgba(255,200,61,.18); color: #FFC83D; vertical-align: 2px;
}
.wk-radio {
  width: 24px; height: 24px; border-radius: 99px; flex-shrink: 0;
  border: 2px solid rgba(255,255,255,.22);
}
.wk-radio.on { border: 7px solid #FFC83D; }
.wk-go {
  width: 100%; height: 52px; margin-top: 14px; flex-shrink: 0;
  border-radius: 16px; background: #FFC83D; color: #0B0C0E;
  font-size: 17px; font-weight: 800;
  box-shadow: 0 0 18px rgba(255,200,61,.25);
}
.wk-go:active { transform: scale(.97); }
.wk-go:disabled { background: var(--card-2); color: var(--text-3); box-shadow: none; transform: none; }
.wk-fine { margin: 10px 4px 0; font-size: 13px; font-weight: 500; color: var(--text-3); text-align: center; line-height: 1.4; }

.wk-screen {
  position: fixed; inset: 0; z-index: 44;
  background: var(--bg);
  display: flex; flex-direction: column;
  max-width: 430px; margin: 0 auto;
  padding-top: env(safe-area-inset-top, 0px);
  animation: wk-in 320ms var(--ease);
}
@keyframes wk-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.wk-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px 10px; flex-shrink: 0; }
.wk-back {
  width: 62px; height: 36px; border-radius: 12px; background: var(--card-2);
  color: var(--text-2); font-size: 15px; font-weight: 600;
}
.wk-top-mid { text-align: center; min-width: 0; }
.wk-top-mid h2 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
.wk-top-mid p { margin: 2px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.wk-progress { height: 4px; margin: 0 16px 6px; border-radius: 99px; background: rgba(255,255,255,.08); overflow: hidden; flex-shrink: 0; }
.wk-progress span { display: block; height: 100%; border-radius: 99px; background: #FFC83D; transition: width 360ms var(--ease); }
.wk-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 8px 16px 0; -webkit-overflow-scrolling: touch; }
.wk-bar {
  position: absolute; left: 0; right: 0; bottom: 0;
  padding: 12px 16px calc(env(safe-area-inset-bottom, 0px) + 14px);
  background: linear-gradient(180deg, rgba(11,12,14,0) 0%, rgba(11,12,14,.94) 34%, #0B0C0E 100%);
  z-index: 5;
}
.wk-bar .wk-go { margin-top: 0; }

.wk-card {
  background: var(--card); border: 1px solid var(--line); border-radius: 22px;
  padding: 14px 14px 10px; margin-bottom: 12px;
}
.wk-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.wk-card-title { display: flex; align-items: center; gap: 8px; min-width: 0; }
.wk-card-title h3 { margin: 0; font-size: 18px; font-weight: 650; letter-spacing: -.02em; line-height: 1.2; }
.wk-tag {
  width: 22px; height: 22px; border-radius: 8px; flex-shrink: 0;
  display: inline-flex; align-items: center; justify-content: center;
  background: rgba(212,177,90,.2); color: #D4B15A; font-size: 12px; font-weight: 800;
}
.wk-hist-btn {
  width: 36px; height: 36px; border-radius: 12px; flex-shrink: 0; margin: -4px -4px 0 0;
  background: var(--card-2); color: var(--text-2);
  display: flex; align-items: center; justify-content: center;
}
.wk-hist-btn:active { transform: scale(.92); }
.wk-meta { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 4px; }
.wk-pill {
  padding: 4px 9px; border-radius: 99px; background: rgba(255,255,255,.06);
  font-size: 12px; font-weight: 600; color: var(--text-2);
  display: inline-flex; align-items: center; gap: 4px;
}
.wk-pill.goal { background: rgba(255,200,61,.14); color: #FFC83D; }
.wk-pill.beat { background: rgba(255,200,61,.2); color: #FFC83D; }
.wk-note { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--text-3); }
.wk-hint {
  margin: 8px 0 2px; padding: 8px 11px; border-radius: 12px;
  background: rgba(212,177,90,.12); border: 1px solid rgba(212,177,90,.28);
  font-size: 13px; font-weight: 600; color: #E8C87A; line-height: 1.35;
}
.wk-grid { display: grid; grid-template-columns: 24px minmax(0, 1fr) 70px 58px 26px; gap: 6px; align-items: center; }
.wk-grid-head { margin: 10px 0 4px; font-size: 10px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--text-3); }
.wk-grid-head span:nth-child(3), .wk-grid-head span:nth-child(4) { text-align: center; }
.wk-set { margin-bottom: 6px; }
.wk-n {
  width: 24px; height: 24px; border-radius: 99px; background: rgba(255,255,255,.07);
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; color: var(--text-2); font-variant-numeric: tabular-nums;
}
.wk-set.filled .wk-n { background: rgba(255,200,61,.18); color: #FFC83D; }
.wk-set.beat .wk-n { background: #FFC83D; color: #0B0C0E; }
.wk-last {
  min-width: 0; text-align: left; font-size: 12px; font-weight: 600; color: var(--text-2);
  padding: 7px 8px; border-radius: 10px; background: rgba(255,255,255,.04);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums;
}
.wk-last:active { background: rgba(255,255,255,.1); }
.wk-last.none { color: var(--text-3); background: none; padding-left: 0; }
.wk-in {
  width: 100%; height: 42px; min-width: 0; padding: 0 6px; text-align: center;
  border-radius: 12px; border: 1px solid var(--line); background: var(--bg-elev);
  color: var(--text); font-size: 17px; font-weight: 650; outline: none; font-variant-numeric: tabular-nums;
}
.wk-in::placeholder { color: rgba(255,255,255,.3); font-weight: 500; }
.wk-in:focus { border-color: var(--line-strong); }
.wk-set.beat .wk-in { border-color: rgba(255,200,61,.55); background: rgba(255,200,61,.08); }
.wk-x { width: 26px; height: 34px; color: var(--text-3); font-size: 20px; line-height: 1; }
.wk-x:disabled { opacity: .25; }
.wk-add {
  width: 100%; height: 40px; margin-top: 2px; border-radius: 12px;
  color: var(--text-2); font-size: 14px; font-weight: 600;
  display: flex; align-items: center; justify-content: center; gap: 6px;
}
.wk-add:active { background: var(--card-2); }
.wk-ss {
  border-left: 3px solid rgba(212,177,90,.55); padding-left: 10px; margin: 0 0 12px -2px;
}
.wk-ss .wk-card { margin-bottom: 10px; }
.wk-ss-label { margin: 0 0 8px; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #D4B15A; }

.wk-seg { display: flex; gap: 4px; margin: 4px 16px 8px; padding: 4px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); flex-shrink: 0; }
.wk-seg button { flex: 1; height: 34px; border-radius: 10px; font-size: 14px; font-weight: 650; color: var(--text-2); }
.wk-seg button.on { background: var(--card-2); color: var(--text); }
.wk-sess-line { display: flex; justify-content: space-between; gap: 12px; margin: 4px 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.wk-sess-line span:last-child { color: var(--text); font-weight: 600; text-align: right; font-variant-numeric: tabular-nums; }

.wk-hist-body { overflow-y: auto; }
.wk-stats { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 8px; margin-bottom: 12px; }
.wk-stat { background: rgba(255,255,255,.04); border: 1px solid var(--line); border-radius: 14px; padding: 9px 8px; text-align: center; }
.wk-stat b { display: block; font-size: 16px; font-weight: 700; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.wk-stat.best b { color: #D4B15A; }
.wk-stat span { font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); }
.wk-spark { display: flex; align-items: flex-end; justify-content: center; gap: 6px; height: 60px; padding: 0 4px; }
.wk-bar-col { flex: 0 1 30px; min-width: 0; display: flex; align-items: flex-end; height: 100%; }
.wk-sbar { width: 100%; border-radius: 6px 6px 3px 3px; background: rgba(255,200,61,.35); }
.wk-sbar.now { background: #FFC83D; }
.wk-spark-note { margin: 6px 0 12px; font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); text-align: center; }
.wk-hist-list { display: flex; flex-direction: column; gap: 8px; }
.wk-hist-item { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 10px 12px; }
.wk-hist-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 14px; font-weight: 650; }
.wk-hist-top span:last-child { font-size: 13px; font-weight: 500; color: var(--text-3); }
.wk-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.wk-chip { padding: 5px 9px; border-radius: 10px; background: rgba(255,255,255,.06); font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }
.wk-chip.best { background: rgba(212,177,90,.2); color: #E8C87A; }

@media (prefers-reduced-motion: reduce) {
  .wk-screen { animation: none !important; }
  .wk-progress span, .wk-go, .wk-hist-btn { transition: none !important; }
}

/* v20: subtle remove-lift, undo bar, session edit/delete */
.wk-card-tools { display: flex; align-items: center; gap: 2px; flex-shrink: 0; margin: -4px -6px 0 0; }
.wk-card-tools .wk-hist-btn { margin: 0; }
.wk-lift-x {
  width: 30px; height: 36px; border-radius: 10px; flex-shrink: 0;
  color: var(--text-3); font-size: 22px; line-height: 1; opacity: .7;
  display: flex; align-items: center; justify-content: center;
}
.wk-lift-x:active { opacity: 1; background: rgba(255,255,255,.08); }
.wk-undo {
  position: absolute; left: 16px; right: 16px; bottom: calc(env(safe-area-inset-bottom, 0px) + 96px);
  z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 10px 12px 10px 16px; border-radius: 14px;
  background: #0a0103; color: #fff; border: 2.5px solid var(--gold, #FFC83D);
  box-shadow: 3px 4px 0 rgba(179,6,27,.8);
  font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 14px;
  animation: toast 300ms var(--spring);
}
.wk-undo span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wk-undo button {
  flex-shrink: 0; padding: 6px 14px; border-radius: 10px;
  background: var(--gold, #FFC83D); color: #0a0103; border: 2px solid #0a0103;
  font-family: var(--font-display, "Oswald"); font-weight: 700; letter-spacing: .1em; text-transform: uppercase; font-size: 13px;
}
.wk-sess-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 10px; }
.wk-sess-btn {
  min-height: 34px; padding: 0 16px; border-radius: 10px;
  background: var(--ink, #0a0103); color: #fff; border: 2px solid var(--gold, #FFC83D);
  box-shadow: 2px 3px 0 rgba(179,6,27,.7);
  font-family: var(--font-display, "Oswald"); font-weight: 700; font-size: 13px; letter-spacing: .1em; text-transform: uppercase;
}
.wk-sess-btn.del { border-color: rgba(255,255,255,.35); color: #ffd9d4; }
.wk-sess-btn.del.sure { background: #E10600; border-color: #0a0103; color: #fff; }
.wk-sess-btn:active { transform: scale(.95); }
.wk-note-toast {
  position: fixed; left: 20px; right: 20px; bottom: calc(env(safe-area-inset-bottom, 0px) + 28px);
  max-width: 390px; margin: 0 auto; z-index: 60; text-align: center;
  padding: 12px 16px; border-radius: 14px;
  background: var(--gold, #FFC83D); color: #0a0103; border: 3px solid #0a0103; box-shadow: 3px 4px 0 #B3061B;
  font-family: var(--font-display, "Oswald"); font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
}
`;
