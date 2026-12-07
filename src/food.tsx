import { useState, useEffect, useMemo, useRef } from "react";
import type { Dispatch, SetStateAction } from "react";

/* =====================================================================
   Food logger (the old "Cook" habit). Self-contained, with its own
   versioned keys, so the habit data is never touched except for the
   three meal check-offs the habit already had.
   ===================================================================== */

export const KEY_FOOD = "habits-v2-food"; // { v: 1, log: { [yyyy-mm-dd]: FoodEntry[] } }
export const KEY_FOOD_PRESETS = "habits-v2-food-presets"; // { v: 1, presets: Preset[] }
export const KEY_FOOD_TARGETS = "habits-v2-food-targets"; // { v: 1, cal, p, c, f }

export type Slot = "breakfast" | "lunch" | "dinner" | "snack";
export type Macros = { cal: number; p: number; c: number; f: number };
export type Preset = Macros & { id: string; name: string; slots: Slot[]; est?: boolean };
export type FoodEntry = Macros & {
  id: string;
  slot: Slot;
  name: string;
  qty: number;
  presetId?: string;
  est?: boolean;
  custom?: boolean;
  at: number;
};
export type Targets = Macros;
export type FoodLog = Record<string, FoodEntry[]>;
type CookFlags = { breakfast: boolean; lunch: boolean; dinner: boolean };
type DayLike = { cook: CookFlags } | undefined;

export const SLOTS: { id: Slot; label: string }[] = [
  { id: "breakfast", label: "Breakfast" },
  { id: "lunch", label: "Lunch" },
  { id: "dinner", label: "Dinner" },
  { id: "snack", label: "Snack" },
];
export const DEFAULT_TARGETS: Targets = { cal: 2550, p: 185, c: 300, f: 70 };

export const SEED_PRESETS: Preset[] = [
  { id: "seed-protein-bar", name: "Protein bar", slots: ["breakfast"], cal: 200, p: 20, c: 22, f: 8, est: true },
  { id: "seed-costco-chicken", name: "Costco frozen chicken", slots: ["lunch"], cal: 140, p: 26, c: 0, f: 3, est: true },
  { id: "seed-protein-shake", name: "Protein shake", slots: ["snack"], cal: 160, p: 30, c: 5, f: 3, est: true },
];

/* ---------- storage ---------- */
function n0(v: any): number {
  const x = typeof v === "number" ? v : parseFloat(v);
  return isFinite(x) && x >= 0 ? x : 0;
}
function slotOk(s: any): s is Slot {
  return s === "breakfast" || s === "lunch" || s === "dinner" || s === "snack";
}
export function loadFood(): FoodLog {
  try {
    const raw = localStorage.getItem(KEY_FOOD);
    if (!raw) return {};
    const p = JSON.parse(raw);
    const src = p && p.log && typeof p.log === "object" ? p.log : {};
    const out: FoodLog = {};
    Object.keys(src).forEach((date) => {
      const list = Array.isArray(src[date]) ? src[date] : [];
      const clean: FoodEntry[] = [];
      list.forEach((e: any) => {
        if (!e || !slotOk(e.slot)) return;
        clean.push({
          id: String(e.id || "f" + clean.length),
          slot: e.slot,
          name: String(e.name || "Food"),
          qty: n0(e.qty) || 1,
          presetId: e.presetId ? String(e.presetId) : undefined,
          est: !!e.est,
          custom: !!e.custom,
          cal: n0(e.cal),
          p: n0(e.p),
          c: n0(e.c),
          f: n0(e.f),
          at: n0(e.at),
        });
      });
      if (clean.length) out[date] = clean;
    });
    return out;
  } catch {
    return {};
  }
}
export function saveFood(log: FoodLog): void {
  try {
    if (Object.keys(log).length === 0 && localStorage.getItem(KEY_FOOD) === null) return;
    localStorage.setItem(KEY_FOOD, JSON.stringify({ v: 1, log }));
  } catch {
    /* ignore */
  }
}
export function loadPresets(): Preset[] {
  try {
    const raw = localStorage.getItem(KEY_FOOD_PRESETS);
    if (raw === null) return SEED_PRESETS.map((p) => ({ ...p, slots: p.slots.slice() }));
    const p = JSON.parse(raw);
    const list: any[] = Array.isArray(p) ? p : p && Array.isArray(p.presets) ? p.presets : [];
    const out: Preset[] = [];
    list.forEach((x) => {
      if (!x || typeof x.name !== "string") return;
      const slots: Slot[] = Array.isArray(x.slots) ? x.slots.filter(slotOk) : [];
      out.push({
        id: String(x.id || "p" + out.length),
        name: x.name,
        slots: slots.length ? slots : ["snack"],
        cal: n0(x.cal),
        p: n0(x.p),
        c: n0(x.c),
        f: n0(x.f),
        est: !!x.est,
      });
    });
    return out;
  } catch {
    return SEED_PRESETS.map((p) => ({ ...p, slots: p.slots.slice() }));
  }
}
export function savePresets(list: Preset[]): void {
  try {
    localStorage.setItem(KEY_FOOD_PRESETS, JSON.stringify({ v: 1, presets: list }));
  } catch {
    /* ignore */
  }
}
export function loadTargets(): Targets {
  try {
    const raw = localStorage.getItem(KEY_FOOD_TARGETS);
    if (!raw) return { ...DEFAULT_TARGETS };
    const p = JSON.parse(raw);
    return {
      cal: n0(p.cal) || DEFAULT_TARGETS.cal,
      p: n0(p.p) || DEFAULT_TARGETS.p,
      c: n0(p.c) || DEFAULT_TARGETS.c,
      f: n0(p.f) || DEFAULT_TARGETS.f,
    };
  } catch {
    return { ...DEFAULT_TARGETS };
  }
}
export function saveTargets(t: Targets): void {
  try {
    localStorage.setItem(KEY_FOOD_TARGETS, JSON.stringify({ v: 1, ...t }));
  } catch {
    /* ignore */
  }
}

/* ---------- helpers ---------- */
function uid(): string {
  return "f" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
}
function parseKey(k: string): Date {
  const p = k.split("-").map((n) => parseInt(n, 10));
  return new Date(p[0], p[1] - 1, p[2]);
}
function fmtDate(k: string): string {
  return parseKey(k).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}
const fmtN = (n: number): string => Math.round(n).toLocaleString("en-US");
function sumOf(entries: FoodEntry[]): Macros {
  const t: Macros = { cal: 0, p: 0, c: 0, f: 0 };
  entries.forEach((e) => {
    t.cal += e.cal * e.qty;
    t.p += e.p * e.qty;
    t.c += e.c * e.qty;
    t.f += e.f * e.qty;
  });
  return t;
}
function macroLine(m: Macros, qty = 1): string {
  return fmtN(m.cal * qty) + " cal · " + fmtN(m.p * qty) + " P · " + fmtN(m.c * qty) + " C · " + fmtN(m.f * qty) + " F";
}
function numField(s: string): number {
  const x = parseFloat(s);
  return isFinite(x) && x >= 0 ? x : 0;
}
function useCount(value: number): number {
  const [shown, setShown] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(value);
      from.current = value;
      return;
    }
    const a = from.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 700);
      const v = a + (value - a) * (1 - Math.pow(1 - p, 3));
      setShown(v);
      from.current = v;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return shown;
}

/* ---------- icons ---------- */
function Ico({ children, size = 22 }: { children: any; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}
function SlotIcon({ slot }: { slot: Slot }) {
  if (slot === "breakfast")
    return (
      <Ico>
        <circle cx="12" cy="13" r="3.6" stroke="currentColor" strokeWidth="2" />
        <path d="M12 5.2v2M5.4 8.4l1.4 1.4M18.6 8.4l-1.4 1.4M3.6 14.6h2M18.4 14.6h2M4 19h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </Ico>
    );
  if (slot === "lunch")
    return (
      <Ico>
        <path d="M5 14c0-3.2 2.8-6 7-6s7 2.8 7 6v1H5v-1z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M4 16.5h16M8 8.5V6.5M12 7.5V5M16 8.5V6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </Ico>
    );
  if (slot === "dinner")
    return (
      <Ico>
        <path d="M19 14.6A7.4 7.4 0 0 1 9.4 5a7.4 7.4 0 1 0 9.6 9.6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </Ico>
    );
  return (
    <Ico>
      <path d="M13 3.6L6.4 13h4.8l-.8 7.4L17.6 11h-4.8l.2-7.4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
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
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </Ico>
  );
}
function IcoCheck({ size = 14 }: { size?: number }) {
  return (
    <Ico size={size}>
      <path d="M5.5 12.8l4.2 4.2L18.8 7.6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Ico>
  );
}
function IcoClock() {
  return (
    <Ico size={19}>
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.9" />
      <path d="M12 7.6V12l3 1.9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </Ico>
  );
}
function IcoSliders() {
  return (
    <Ico size={19}>
      <path d="M5 8h9M18 8h1M5 16h1M10 16h9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="16" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="8" cy="16" r="2.2" stroke="currentColor" strokeWidth="1.9" />
    </Ico>
  );
}
function IcoPencil() {
  return (
    <Ico size={16}>
      <path d="M14.2 5.2l4.6 4.6M5 19l1.7-6.4L16.6 3.7a2.2 2.2 0 0 1 3.1 0l.6.6a2.2 2.2 0 0 1 0 3.1L10.4 17.3 5 19z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </Ico>
  );
}

/* ---------- rings ---------- */
function Ring(props: { value: number; target: number; color: string; label: string; unit: string }) {
  const size = 132;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = props.target > 0 ? props.value / props.target : 0;
  const [arm, setArm] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setArm(true), 60);
    return () => window.clearTimeout(t);
  }, []);
  const over = pct > 1 && props.label === "Calories";
  const dash = c * Math.min(1, Math.max(0, arm ? pct : 0));
  const shown = useCount(props.value);
  const hit = pct >= 1 && props.label === "Protein";
  return (
    <div className="fd-ring-col">
      <div className={"fd-ring" + (hit ? " hit" : "")} role="img" aria-label={props.label + " " + fmtN(props.value) + " of " + fmtN(props.target) + " " + props.unit}>
        <svg width={size} height={size} viewBox={"0 0 " + size + " " + size} aria-hidden="true">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={stroke} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={over ? "#FF7A73" : props.color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={dash + " " + (c - dash)}
            style={{ transition: "stroke-dasharray 900ms cubic-bezier(.22,.9,.28,1)" }}
            transform={"rotate(-90 " + size / 2 + " " + size / 2 + ")"}
          />
        </svg>
        <div className="fd-ring-mid">
          <b style={{ color: over ? "#FF7A73" : props.color }}>{fmtN(shown)}</b>
          <span>of {fmtN(props.target)}</span>
        </div>
      </div>
      <p className="fd-ring-label">
        {props.label} <em>{props.unit}</em>
      </p>
    </div>
  );
}
function MiniBar(props: { label: string; value: number; target: number; color: string }) {
  const pct = props.target > 0 ? Math.min(100, (props.value / props.target) * 100) : 0;
  return (
    <div className="fd-mini">
      <div className="fd-mini-top">
        <span>{props.label}</span>
        <b>
          {fmtN(props.value)} <i>/ {fmtN(props.target)} g</i>
        </b>
      </div>
      <div className="fd-mini-bar">
        <span style={{ width: pct + "%", background: props.color }} />
      </div>
    </div>
  );
}

/* ---------- slot sheet ---------- */
function SlotSheet(props: {
  slot: Slot;
  entries: FoodEntry[];
  dayTotal: Macros;
  targets: Targets;
  presets: Preset[];
  eaten: boolean;
  onLog: (p: Preset, slot: Slot, qty: number) => void;
  onRemove: (id: string) => void;
  onToggleEaten: () => void;
  onCreate: () => void;
  onCustom: () => void;
  onEdit: (p: Preset) => void;
  onClose: () => void;
}) {
  const label = SLOTS.find((s) => s.id === props.slot)!.label;
  const [qty, setQty] = useState<Record<string, number>>({});
  const [flash, setFlash] = useState<string | null>(null);
  const [others, setOthers] = useState(false);
  const mine = props.presets.filter((p) => p.slots.includes(props.slot));
  const rest = props.presets.filter((p) => !p.slots.includes(props.slot));
  const t = sumOf(props.entries);
  useEffect(() => {
    if (!flash) return;
    const id = window.setTimeout(() => setFlash(null), 1100);
    return () => window.clearTimeout(id);
  }, [flash]);

  const row = (p: Preset) => {
    const q = qty[p.id] || 1;
    return (
      <div className={"fd-preset" + (flash === p.id ? " flash" : "")} key={p.id}>
        <div className="fd-preset-main">
          <div className="fd-preset-name">
            <b>{p.name}</b>
            {p.est ? <span className="fd-est">estimate · edit</span> : null}
          </div>
          <p>{macroLine(p)}</p>
        </div>
        <div className="fd-preset-act">
          <div className="fd-step" role="group" aria-label={"Servings of " + p.name}>
            <button aria-label={"Fewer servings of " + p.name} disabled={q <= 1} onClick={() => setQty((m) => ({ ...m, [p.id]: Math.max(1, q - 1) }))}>
              −
            </button>
            <span aria-live="polite">{q}</span>
            <button aria-label={"More servings of " + p.name} disabled={q >= 20} onClick={() => setQty((m) => ({ ...m, [p.id]: Math.min(20, q + 1) }))}>
              +
            </button>
          </div>
          <button
            className="fd-log"
            aria-label={"Log " + (q > 1 ? q + " × " : "") + p.name}
            onClick={() => {
              props.onLog(p, props.slot, q);
              setFlash(p.id);
              setQty((m) => ({ ...m, [p.id]: 1 }));
            }}
          >
            {flash === p.id ? (
              <>
                <IcoCheck /> Logged
              </>
            ) : (
              <>
                <IcoPlus /> Log{q > 1 ? " " + fmtN(p.cal * q) : ""}
              </>
            )}
          </button>
          <button className="fd-edit" aria-label={"Edit " + p.name} onClick={() => props.onEdit(p)}>
            <IcoPencil />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="sheet fd-sheet" role="dialog" aria-label={label}>
      <div className="handle" />
      <div className="sheet-head">
        <div>
          <h2 className="sheet-title">{label}</h2>
          <p className="fd-sub">{props.entries.length ? fmtN(t.cal) + " cal · " + fmtN(t.p) + " g protein" : "Nothing logged yet"}</p>
        </div>
        <button className="sheet-close" onClick={props.onClose}>
          Done
        </button>
      </div>
      <div className="fd-body">
        <div className="fd-strip" aria-label="Day so far">
          <span>
            <b>{fmtN(props.dayTotal.cal)}</b> / {fmtN(props.targets.cal)} cal
          </span>
          <span>
            <b>{fmtN(props.dayTotal.p)}</b> / {fmtN(props.targets.p)} g protein
          </span>
        </div>

        {props.entries.length ? (
          <>
            <p className="fd-label">Logged</p>
            <div className="fd-logged">
              {props.entries.map((e) => (
                <div className="fd-item" key={e.id}>
                  <div className="fd-item-main">
                    <b>
                      {e.name}
                      {e.qty !== 1 ? <em> × {e.qty}</em> : null}
                    </b>
                    <p>
                      {macroLine(e, e.qty)}
                      {e.est ? " · est." : ""}
                    </p>
                  </div>
                  <button className="fd-x" aria-label={"Remove " + e.name} onClick={() => props.onRemove(e.id)}>
                    ×
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : null}

        <p className="fd-label">Quick add</p>
        {mine.length ? (
          mine.map(row)
        ) : (
          <div className="fd-empty">
            <p>No {label.toLowerCase()} meals saved yet.</p>
            <span>Save one and it's a single tap from now on.</span>
            <button className="fd-soft" onClick={props.onCreate}>
              <IcoPlus /> Create a {label.toLowerCase()} meal
            </button>
          </div>
        )}

        {rest.length ? (
          <>
            <button className="fd-link" onClick={() => setOthers((v) => !v)} aria-expanded={others}>
              {others ? "Hide other meals" : "Other meals (" + rest.length + ")"}
            </button>
            {others ? rest.map(row) : null}
          </>
        ) : null}

        <div className="fd-foot">
          <button onClick={props.onCreate}>
            <IcoPlus /> Create meal
          </button>
          <button onClick={props.onCustom}>Log custom food</button>
        </div>
        {props.slot !== "snack" && props.entries.length === 0 ? (
          <button className="ghost-btn" onClick={props.onToggleEaten}>
            {props.eaten ? "Unmark as eaten" : "Ate this, skip logging"}
          </button>
        ) : null}
      </div>
    </div>
  );
}

/* ---------- create / edit meal ---------- */
function MealForm(props: {
  initial: Preset | null;
  defaultSlot: Slot;
  onSave: (p: Preset) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}) {
  const i = props.initial;
  const [name, setName] = useState(i ? i.name : "");
  const [slots, setSlots] = useState<Slot[]>(i ? i.slots : [props.defaultSlot]);
  const [cal, setCal] = useState(i ? String(i.cal) : "");
  const [p, setP] = useState(i ? String(i.p) : "");
  const [c, setC] = useState(i ? String(i.c) : "");
  const [f, setF] = useState(i ? String(i.f) : "");
  const [est, setEst] = useState(i ? !!i.est : false);
  const [askDel, setAskDel] = useState(false);
  const autoCal = Math.round(numField(p) * 4 + numField(c) * 4 + numField(f) * 9);
  const calNum = cal.trim() !== "" ? numField(cal) : autoCal;
  const valid = name.trim() !== "" && slots.length > 0 && (calNum > 0 || numField(p) > 0);
  const toggle = (s: Slot): void => setSlots((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : cur.concat([s])));
  return (
    <div className="sheet fd-sheet" role="dialog" aria-label={i ? "Edit meal" : "Create meal"}>
      <div className="handle" />
      <div className="sheet-head">
        <h2 className="sheet-title">{i ? "Edit meal" : "Create meal"}</h2>
        <button className="sheet-close" onClick={props.onBack}>
          Cancel
        </button>
      </div>
      <div className="fd-body">
        {i && i.est ? <p className="fd-note">These numbers are a placeholder estimate. Put in the real ones when you have them.</p> : null}
        <label className="fd-label" htmlFor="fd-name">
          Name
        </label>
        <input id="fd-name" className="field" placeholder="Chicken burrito bowl" value={name} onChange={(e) => setName(e.target.value)} />
        <p className="fd-label">Shows up under</p>
        <div className="fd-chips" role="group" aria-label="Meal slots">
          {SLOTS.map((s) => (
            <button key={s.id} className={slots.includes(s.id) ? "on" : ""} aria-pressed={slots.includes(s.id)} onClick={() => toggle(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <p className="fd-label">Per serving</p>
        <div className="fd-grid">
          <label>
            <span>Calories</span>
            <input className="field" inputMode="decimal" aria-label="Calories" placeholder={autoCal > 0 ? "~" + autoCal : "0"} value={cal} onChange={(e) => setCal(e.target.value.replace(/[^0-9.]/g, "").slice(0, 6))} />
          </label>
          <label>
            <span>Protein g</span>
            <input className="field" inputMode="decimal" aria-label="Protein grams" placeholder="0" value={p} onChange={(e) => setP(e.target.value.replace(/[^0-9.]/g, "").slice(0, 5))} />
          </label>
          <label>
            <span>Carbs g</span>
            <input className="field" inputMode="decimal" aria-label="Carbs grams" placeholder="0" value={c} onChange={(e) => setC(e.target.value.replace(/[^0-9.]/g, "").slice(0, 5))} />
          </label>
          <label>
            <span>Fat g</span>
            <input className="field" inputMode="decimal" aria-label="Fat grams" placeholder="0" value={f} onChange={(e) => setF(e.target.value.replace(/[^0-9.]/g, "").slice(0, 5))} />
          </label>
        </div>
        <button className="fd-toggle" role="switch" aria-checked={est} onClick={() => setEst((v) => !v)}>
          <span>
            Numbers are an estimate
            <i>Keeps an "estimate" tag on it until you edit</i>
          </span>
          <span className={"fd-sw" + (est ? " on" : "")} aria-hidden="true" />
        </button>
        <button
          className="fd-go"
          disabled={!valid}
          onClick={() =>
            props.onSave({
              id: i ? i.id : "p" + uid(),
              name: name.trim(),
              slots,
              cal: Math.round(calNum),
              p: numField(p),
              c: numField(c),
              f: numField(f),
              est,
            })
          }
        >
          {i ? "Save changes" : "Save meal"}
        </button>
        {i ? (
          <button
            className="ghost-btn"
            onClick={() => {
              if (askDel) props.onDelete(i.id);
              else setAskDel(true);
            }}
          >
            {askDel ? "Tap again to delete this meal" : "Delete meal"}
          </button>
        ) : null}
      </div>
    </div>
  );
}

/* ---------- custom one-off food ---------- */
function CustomForm(props: {
  defaultSlot: Slot;
  onAdd: (e: Omit<FoodEntry, "id" | "at">, saveAs: boolean) => void;
  onBack: () => void;
}) {
  const [name, setName] = useState("");
  const [slot, setSlot] = useState<Slot>(props.defaultSlot);
  const [cal, setCal] = useState("");
  const [p, setP] = useState("");
  const [c, setC] = useState("");
  const [f, setF] = useState("");
  const [save, setSave] = useState(false);
  const autoCal = Math.round(numField(p) * 4 + numField(c) * 4 + numField(f) * 9);
  const calNum = cal.trim() !== "" ? numField(cal) : autoCal;
  const valid = calNum > 0 || numField(p) > 0;
  return (
    <div className="sheet fd-sheet" role="dialog" aria-label="Log custom food">
      <div className="handle" />
      <div className="sheet-head">
        <h2 className="sheet-title">Custom food</h2>
        <button className="sheet-close" onClick={props.onBack}>
          Cancel
        </button>
      </div>
      <div className="fd-body">
        <label className="fd-label" htmlFor="fd-cname">
          What was it? <i>(optional)</i>
        </label>
        <input id="fd-cname" className="field" placeholder="Chipotle bowl" value={name} onChange={(e) => setName(e.target.value)} />
        <p className="fd-label">Meal</p>
        <div className="fd-chips" role="group" aria-label="Meal">
          {SLOTS.map((s) => (
            <button key={s.id} className={slot === s.id ? "on" : ""} aria-pressed={slot === s.id} onClick={() => setSlot(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <p className="fd-label">Macros</p>
        <div className="fd-grid">
          <label>
            <span>Calories</span>
            <input className="field" inputMode="decimal" aria-label="Calories" placeholder={autoCal > 0 ? "~" + autoCal : "0"} value={cal} onChange={(e) => setCal(e.target.value.replace(/[^0-9.]/g, "").slice(0, 6))} />
          </label>
          <label>
            <span>Protein g</span>
            <input className="field" inputMode="decimal" aria-label="Protein grams" placeholder="0" value={p} onChange={(e) => setP(e.target.value.replace(/[^0-9.]/g, "").slice(0, 5))} />
          </label>
          <label>
            <span>Carbs g</span>
            <input className="field" inputMode="decimal" aria-label="Carbs grams" placeholder="0" value={c} onChange={(e) => setC(e.target.value.replace(/[^0-9.]/g, "").slice(0, 5))} />
          </label>
          <label>
            <span>Fat g</span>
            <input className="field" inputMode="decimal" aria-label="Fat grams" placeholder="0" value={f} onChange={(e) => setF(e.target.value.replace(/[^0-9.]/g, "").slice(0, 5))} />
          </label>
        </div>
        <button className="fd-toggle" role="switch" aria-checked={save} onClick={() => setSave((v) => !v)}>
          <span>
            Also save as a meal
            <i>One tap next time</i>
          </span>
          <span className={"fd-sw" + (save ? " on" : "")} aria-hidden="true" />
        </button>
        <button
          className="fd-go"
          disabled={!valid}
          onClick={() =>
            props.onAdd(
              { slot, name: name.trim() || "Custom food", qty: 1, cal: Math.round(calNum), p: numField(p), c: numField(c), f: numField(f), custom: true },
              save
            )
          }
        >
          Add to {SLOTS.find((s) => s.id === slot)!.label.toLowerCase()}
        </button>
      </div>
    </div>
  );
}

/* ---------- targets ---------- */
function TargetsSheet(props: { targets: Targets; onSave: (t: Targets) => void; onBack: () => void }) {
  const [cal, setCal] = useState(String(props.targets.cal));
  const [p, setP] = useState(String(props.targets.p));
  const [c, setC] = useState(String(props.targets.c));
  const [f, setF] = useState(String(props.targets.f));
  const valid = numField(cal) > 0 && numField(p) > 0 && numField(c) > 0 && numField(f) > 0;
  return (
    <div className="sheet fd-sheet" role="dialog" aria-label="Daily targets">
      <div className="handle" />
      <div className="sheet-head">
        <h2 className="sheet-title">Daily targets</h2>
        <button className="sheet-close" onClick={props.onBack}>
          Cancel
        </button>
      </div>
      <div className="fd-body">
        <p className="fd-note" style={{ marginTop: 0 }}>
          Calories and protein are the goals. Carbs and fat are just soft guides.
        </p>
        <div className="fd-grid">
          <label>
            <span>Calories</span>
            <input className="field" inputMode="numeric" aria-label="Calories target" value={cal} onChange={(e) => setCal(e.target.value.replace(/[^0-9]/g, "").slice(0, 5))} />
          </label>
          <label>
            <span>Protein g</span>
            <input className="field" inputMode="numeric" aria-label="Protein target" value={p} onChange={(e) => setP(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))} />
          </label>
          <label>
            <span>Carbs g (guide)</span>
            <input className="field" inputMode="numeric" aria-label="Carbs target" value={c} onChange={(e) => setC(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))} />
          </label>
          <label>
            <span>Fat g (guide)</span>
            <input className="field" inputMode="numeric" aria-label="Fat target" value={f} onChange={(e) => setF(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))} />
          </label>
        </div>
        <button className="fd-go" disabled={!valid} onClick={() => props.onSave({ cal: numField(cal), p: numField(p), c: numField(c), f: numField(f) })}>
          Save targets
        </button>
        <button
          className="ghost-btn"
          onClick={() => {
            setCal(String(DEFAULT_TARGETS.cal));
            setP(String(DEFAULT_TARGETS.p));
            setC(String(DEFAULT_TARGETS.c));
            setF(String(DEFAULT_TARGETS.f));
          }}
        >
          Reset to defaults
        </button>
      </div>
    </div>
  );
}

/* ---------- history ---------- */
function HistorySheet(props: { log: FoodLog; targets: Targets; todayKey: string; onPick: (k: string) => void; onBack: () => void }) {
  const days = Object.keys(props.log)
    .filter((k) => props.log[k].length)
    .sort()
    .reverse();
  return (
    <div className="sheet fd-sheet" role="dialog" aria-label="Food history">
      <div className="handle" />
      <div className="sheet-head">
        <h2 className="sheet-title">Food history</h2>
        <button className="sheet-close" onClick={props.onBack}>
          Done
        </button>
      </div>
      <div className="fd-body">
        {days.length === 0 ? (
          <div className="empty">Nothing logged yet. Each day you log shows up here with its totals.</div>
        ) : (
          <div className="rows" style={{ overflow: "visible" }}>
            {days.map((k) => {
              const t = sumOf(props.log[k]);
              const hit = t.p >= props.targets.p;
              return (
                <button key={k} className="row" onClick={() => props.onPick(k)}>
                  <span className="row-label">
                    {k === props.todayKey ? "Today" : fmtDate(k)}
                    <span className="row-note">
                      {fmtN(t.cal)} cal · {fmtN(t.p)} g protein · {props.log[k].length} {props.log[k].length === 1 ? "item" : "items"}
                    </span>
                  </span>
                  {hit ? <span className="fd-hit">Protein goal</span> : null}
                  <IcoChev />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- screen ---------- */
type Panel =
  | { k: "slot"; slot: Slot }
  | { k: "meal"; edit: Preset | null; slot: Slot; back: Slot | null }
  | { k: "custom"; slot: Slot }
  | { k: "targets" }
  | { k: "history" }
  | null;

export function FoodScreen(props: {
  date: string;
  todayKey: string;
  days: Record<string, DayLike>;
  log: FoodLog;
  presets: Preset[];
  setPresets: Dispatch<SetStateAction<Preset[]>>;
  targets: Targets;
  setTargets: Dispatch<SetStateAction<Targets>>;
  onLog: (date: string, e: FoodEntry) => void;
  onRemove: (date: string, id: string) => void;
  onToggleSlot: (date: string, slot: "breakfast" | "lunch" | "dinner", on: boolean) => void;
  onAllMeals: (date: string, on: boolean) => void;
  onClose: () => void;
}) {
  const [date, setDate] = useState(props.date);
  const [panel, setPanel] = useState<Panel>(null);
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 1600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const entries = props.log[date] || [];
  const total = useMemo(() => sumOf(entries), [entries]);
  const flags: CookFlags = (props.days[date] && props.days[date]!.cook) || { breakfast: false, lunch: false, dinner: false };
  const allEaten = flags.breakfast && flags.lunch && flags.dinner;
  const t = props.targets;
  const calLeft = Math.round(t.cal - total.cal);
  const protLeft = Math.round(t.p - total.p);
  const past = date !== props.todayKey;

  const logPreset = (p: Preset, slot: Slot, qty: number): void => {
    props.onLog(date, {
      id: "e" + uid(),
      slot,
      name: p.name,
      qty,
      presetId: p.id,
      est: !!p.est,
      cal: p.cal,
      p: p.p,
      c: p.c,
      f: p.f,
      at: Date.now(),
    });
  };
  const savePreset = (preset: Preset, back: Slot | null): void => {
    props.setPresets((cur) => (cur.some((x) => x.id === preset.id) ? cur.map((x) => (x.id === preset.id ? preset : x)) : cur.concat([preset])));
    setToast("Meal saved");
    setPanel(back ? { k: "slot", slot: back } : null);
  };

  return (
    <div className="fd-screen" role="dialog" aria-label="Food">
      <div className="fd-top">
        <button className="fd-back" onClick={props.onClose}>
          Close
        </button>
        <div className="fd-top-mid">
          <h2>Food</h2>
          <p>{past ? fmtDate(date) : "Today"}</p>
        </div>
        <div className="fd-top-r">
          <button className="fd-icon" aria-label="Food history" onClick={() => setPanel({ k: "history" })}>
            <IcoClock />
          </button>
          <button className="fd-icon" aria-label="Daily targets" onClick={() => setPanel({ k: "targets" })}>
            <IcoSliders />
          </button>
        </div>
      </div>

      <div className="fd-scroll">
        {past ? (
          <button className="fd-pastbar" onClick={() => setDate(props.todayKey)}>
            Viewing {fmtDate(date)}
            <span>Back to today</span>
          </button>
        ) : null}

        <div className="fd-hero">
          <div className="fd-rings">
            <Ring value={total.cal} target={t.cal} color="#E8A03D" label="Calories" unit="cal" />
            <Ring value={total.p} target={t.p} color="#3DCF7A" label="Protein" unit="g" />
          </div>
          <p className="fd-status">
            {calLeft >= 0 ? (
              <>
                <b>{fmtN(calLeft)}</b> cal left
              </>
            ) : (
              <>
                <b className="over">{fmtN(-calLeft)}</b> cal over
              </>
            )}
            <span> · </span>
            {protLeft > 0 ? (
              <>
                <b>{fmtN(protLeft)} g</b> protein to go
              </>
            ) : (
              <b className="good">Protein goal hit</b>
            )}
          </p>
          <div className="fd-minis">
            <MiniBar label="Carbs" value={total.c} target={t.c} color="#8B84F0" />
            <MiniBar label="Fat" value={total.f} target={t.f} color="#D4B15A" />
          </div>
        </div>

        <div className="fd-slots">
          {SLOTS.map((s) => {
            const list = entries.filter((e) => e.slot === s.id);
            const st = sumOf(list);
            const eaten = s.id !== "snack" && flags[s.id as "breakfast" | "lunch" | "dinner"];
            const names = list.map((e) => (e.qty !== 1 ? e.name + " × " + e.qty : e.name)).join(", ");
            return (
              <button key={s.id} className={"row fd-slot" + (list.length || eaten ? " has" : "")} onClick={() => setPanel({ k: "slot", slot: s.id })}>
                <span className="fd-slot-ico">
                  <SlotIcon slot={s.id} />
                </span>
                <span className="row-label">
                  {s.label}
                  <span className="row-note fd-clip">{list.length ? names : eaten ? "Marked as eaten" : "Tap to add"}</span>
                </span>
                {list.length ? (
                  <span className="fd-slot-num">
                    <b>{fmtN(st.cal)}</b> cal
                    <i>{fmtN(st.p)} g P</i>
                  </span>
                ) : eaten ? (
                  <span className="fd-eaten">
                    <IcoCheck size={13} />
                  </span>
                ) : null}
                <IcoChev />
              </button>
            );
          })}
        </div>

        <button className="ghost-btn" onClick={() => props.onAllMeals(date, !allEaten)}>
          {allEaten ? "Uncheck meals" : "Check off meals without logging"}
        </button>
        <p className="fd-fine">Logging breakfast, lunch and dinner checks them off for the Food habit.</p>
        <div style={{ height: 30 }} />
      </div>

      {panel ? <div className="backdrop" onClick={() => setPanel(null)} /> : null}
      {panel && panel.k === "slot" ? (
        <SlotSheet
          slot={panel.slot}
          entries={entries.filter((e) => e.slot === panel.slot)}
          dayTotal={total}
          targets={t}
          presets={props.presets}
          eaten={panel.slot !== "snack" && flags[panel.slot as "breakfast" | "lunch" | "dinner"]}
          onLog={logPreset}
          onRemove={(id) => props.onRemove(date, id)}
          onToggleEaten={() => props.onToggleSlot(date, panel.slot as "breakfast" | "lunch" | "dinner", !flags[panel.slot as "breakfast" | "lunch" | "dinner"])}
          onCreate={() => setPanel({ k: "meal", edit: null, slot: panel.slot, back: panel.slot })}
          onCustom={() => setPanel({ k: "custom", slot: panel.slot })}
          onEdit={(p) => setPanel({ k: "meal", edit: p, slot: panel.slot, back: panel.slot })}
          onClose={() => setPanel(null)}
        />
      ) : null}
      {panel && panel.k === "meal" ? (
        <MealForm
          initial={panel.edit}
          defaultSlot={panel.slot}
          onSave={(p) => savePreset(p, panel.back)}
          onDelete={(id) => {
            props.setPresets((cur) => cur.filter((x) => x.id !== id));
            setToast("Meal deleted");
            setPanel(panel.back ? { k: "slot", slot: panel.back } : null);
          }}
          onBack={() => setPanel(panel.back ? { k: "slot", slot: panel.back } : null)}
        />
      ) : null}
      {panel && panel.k === "custom" ? (
        <CustomForm
          defaultSlot={panel.slot}
          onBack={() => setPanel({ k: "slot", slot: panel.slot })}
          onAdd={(e, saveAs) => {
            props.onLog(date, { ...e, id: "e" + uid(), at: Date.now() });
            if (saveAs) {
              props.setPresets((cur) =>
                cur.concat([{ id: "p" + uid(), name: e.name, slots: [e.slot], cal: e.cal, p: e.p, c: e.c, f: e.f, est: false }])
              );
            }
            setToast(saveAs ? "Logged and saved as a meal" : "Logged");
            setPanel({ k: "slot", slot: e.slot });
          }}
        />
      ) : null}
      {panel && panel.k === "targets" ? (
        <TargetsSheet
          targets={t}
          onBack={() => setPanel(null)}
          onSave={(nt) => {
            props.setTargets(nt);
            setToast("Targets saved");
            setPanel(null);
          }}
        />
      ) : null}
      {panel && panel.k === "history" ? (
        <HistorySheet
          log={props.log}
          targets={t}
          todayKey={props.todayKey}
          onBack={() => setPanel(null)}
          onPick={(k) => {
            setDate(k);
            setPanel(null);
          }}
        />
      ) : null}
      {toast ? <div className="fd-toast">{toast}</div> : null}
    </div>
  );
}

/* ---------- styles ---------- */
export const FOOD_CSS = `
.fd-screen {
  position: fixed; inset: 0; z-index: 44;
  background: var(--bg);
  display: flex; flex-direction: column;
  max-width: 430px; margin: 0 auto;
  padding-top: env(safe-area-inset-top, 0px);
  animation: fd-in 320ms var(--ease);
}
@keyframes fd-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.fd-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px 8px; flex-shrink: 0; }
.fd-back { min-width: 62px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); font-size: 15px; font-weight: 600; }
.fd-top-mid { text-align: center; }
.fd-top-mid h2 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
.fd-top-mid p { margin: 2px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.fd-top-r { display: flex; gap: 6px; min-width: 62px; justify-content: flex-end; }
.fd-icon { width: 36px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); display: flex; align-items: center; justify-content: center; }
.fd-icon:active, .fd-back:active { transform: scale(.93); }
.fd-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 8px 16px 0; -webkit-overflow-scrolling: touch; }
.fd-pastbar { width: 100%; display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; padding: 10px 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); font-size: 14px; font-weight: 600; }
.fd-pastbar span { color: #D4B15A; }
.fd-hero {
  border-radius: 26px; padding: 18px 14px 16px;
  background: radial-gradient(120% 90% at 50% 0%, rgba(232,160,61,.10), var(--card) 62%);
  border: 1px solid var(--line);
  box-shadow: 0 10px 28px rgba(0,0,0,.22);
}
.fd-rings { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; justify-items: center; }
.fd-ring-col { text-align: center; }
.fd-ring { position: relative; width: 132px; height: 132px; margin: 0 auto; }
.fd-ring.hit { filter: drop-shadow(0 0 12px rgba(61,207,122,.45)); }
.fd-ring-mid { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }
.fd-ring-mid b { font-size: 28px; font-weight: 700; letter-spacing: -.04em; font-variant-numeric: tabular-nums; line-height: 1; }
.fd-ring-mid span { margin-top: 4px; font-size: 12px; font-weight: 500; color: var(--text-2); }
.fd-ring-label { margin: 8px 0 0; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--text-2); }
.fd-ring-label em { font-style: normal; color: var(--text-3); letter-spacing: .04em; }
.fd-status { margin: 14px 0 0; text-align: center; font-size: 14px; font-weight: 500; color: var(--text-2); }
.fd-status b { color: var(--text); font-weight: 700; font-variant-numeric: tabular-nums; }
.fd-status b.over { color: #FF7A73; }
.fd-status b.good { color: #3DCF7A; }
.fd-minis { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 14px; padding: 0 4px; }
.fd-mini-top { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; font-weight: 600; color: var(--text-2); margin-bottom: 6px; }
.fd-mini-top b { color: var(--text); font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums; }
.fd-mini-top i { font-style: normal; color: var(--text-3); font-weight: 500; }
.fd-mini-bar { height: 6px; border-radius: 99px; background: rgba(255,255,255,.08); overflow: hidden; }
.fd-mini-bar span { display: block; height: 100%; border-radius: 99px; transition: width 600ms var(--ease); }
.fd-slots { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
.fd-slot-ico { width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: var(--card-2); color: var(--text-2); }
.fd-slot.has .fd-slot-ico { background: rgba(232,160,61,.18); color: #E8A03D; }
.fd-clip { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 150px; }
.fd-slot-num { text-align: right; font-size: 12px; font-weight: 500; color: var(--text-3); font-variant-numeric: tabular-nums; flex-shrink: 0; }
.fd-slot-num b { display: block; font-size: 15px; color: var(--text); font-weight: 700; }
.fd-slot-num i { display: block; font-style: normal; font-size: 12px; color: #3DCF7A; font-weight: 600; margin-top: 1px; }
.fd-slot-num b + * { }
.fd-eaten { width: 24px; height: 24px; border-radius: 99px; background: #E8A03D; color: #0B0C0E; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.fd-fine { margin: 6px 8px 0; font-size: 12px; font-weight: 500; color: var(--text-3); text-align: center; line-height: 1.4; }
.fd-toast { position: absolute; left: 20px; right: 20px; bottom: calc(env(safe-area-inset-bottom, 0px) + 28px); max-width: 300px; margin: 0 auto; background: #F4F4F5; color: #111; border-radius: 14px; padding: 11px 16px; font-size: 14px; font-weight: 650; text-align: center; z-index: 60; animation: toast 360ms var(--spring); }

.fd-sheet .fd-body { overflow-y: auto; min-height: 0; -webkit-overflow-scrolling: touch; padding-bottom: 4px; }
.fd-sub { margin: 3px 0 0; font-size: 14px; font-weight: 500; color: var(--text-2); }
.fd-strip { display: flex; justify-content: space-between; gap: 10px; padding: 9px 12px; border-radius: 12px; background: rgba(255,255,255,.04); font-size: 12px; font-weight: 500; color: var(--text-3); }
.fd-strip b { color: var(--text); font-weight: 700; font-variant-numeric: tabular-nums; }
.fd-label { margin: 16px 0 8px; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--text-3); display: block; }
.fd-label i { text-transform: none; letter-spacing: 0; font-style: normal; font-weight: 500; }
.fd-note { margin: 10px 0 0; padding: 9px 12px; border-radius: 12px; background: rgba(232,160,61,.12); border: 1px solid rgba(232,160,61,.28); font-size: 13px; font-weight: 600; color: #F0B866; line-height: 1.4; }
.fd-logged { display: flex; flex-direction: column; gap: 8px; }
.fd-item { display: flex; align-items: center; gap: 8px; padding: 10px 6px 10px 14px; border-radius: 16px; background: rgba(61,207,122,.08); border: 1px solid rgba(61,207,122,.25); }
.fd-item-main { flex: 1; min-width: 0; }
.fd-item-main b { font-size: 16px; font-weight: 650; }
.fd-item-main b em { font-style: normal; color: #3DCF7A; }
.fd-item-main p { margin: 2px 0 0; font-size: 12px; font-weight: 500; color: var(--text-2); font-variant-numeric: tabular-nums; }
.fd-x { width: 38px; height: 38px; border-radius: 12px; color: var(--text-2); font-size: 22px; line-height: 1; flex-shrink: 0; }
.fd-x:active { background: var(--card-2); }
.fd-preset { display: flex; flex-direction: column; gap: 10px; padding: 12px 12px 10px 14px; margin-bottom: 8px; border-radius: 18px; background: var(--card); border: 1px solid var(--line); transition: background 240ms var(--ease), border-color 240ms var(--ease); }
.fd-preset.flash { background: rgba(61,207,122,.14); border-color: rgba(61,207,122,.5); }
.fd-preset-name { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.fd-preset-name b { font-size: 17px; font-weight: 650; letter-spacing: -.01em; }
.fd-preset-main p { margin: 3px 0 0; font-size: 12px; font-weight: 500; color: var(--text-2); font-variant-numeric: tabular-nums; }
.fd-est { padding: 2px 8px; border-radius: 99px; background: rgba(232,160,61,.16); color: #F0B866; font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.fd-preset-act { display: flex; align-items: center; gap: 8px; }
.fd-step { display: flex; align-items: center; background: var(--bg-elev); border: 1px solid var(--line); border-radius: 12px; height: 40px; }
.fd-step button { width: 36px; height: 38px; font-size: 20px; font-weight: 600; color: var(--text); }
.fd-step button:disabled { color: var(--text-3); opacity: .5; }
.fd-step button:active:not(:disabled) { background: var(--card-2); border-radius: 10px; }
.fd-step span { min-width: 24px; text-align: center; font-size: 16px; font-weight: 700; font-variant-numeric: tabular-nums; }
.fd-log { flex: 1; height: 40px; border-radius: 12px; background: #3DCF7A; color: #0B0C0E; font-size: 15px; font-weight: 800; display: flex; align-items: center; justify-content: center; gap: 6px; box-shadow: 0 0 14px rgba(61,207,122,.2); }
.fd-log:active { transform: scale(.96); }
.fd-edit { width: 40px; height: 40px; border-radius: 12px; color: var(--text-3); display: flex; align-items: center; justify-content: center; }
.fd-edit:active { background: var(--card-2); }
.fd-empty { text-align: center; padding: 18px 14px; border-radius: 18px; border: 1px dashed rgba(255,255,255,.16); }
.fd-empty p { margin: 0; font-size: 16px; font-weight: 650; }
.fd-empty span { display: block; margin-top: 4px; font-size: 13px; font-weight: 500; color: var(--text-3); }
.fd-soft { margin-top: 12px; height: 40px; padding: 0 16px; border-radius: 12px; background: var(--card-2); font-size: 14px; font-weight: 650; display: inline-flex; align-items: center; gap: 6px; }
.fd-link { width: 100%; height: 40px; font-size: 13px; font-weight: 650; color: var(--text-2); }
.fd-foot { display: flex; justify-content: center; gap: 8px; margin-top: 8px; padding-top: 12px; border-top: 1px solid var(--line); }
.fd-foot button { height: 38px; padding: 0 14px; border-radius: 12px; font-size: 14px; font-weight: 600; color: var(--text-2); display: inline-flex; align-items: center; gap: 6px; }
.fd-foot button:active { background: var(--card-2); }
.fd-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.fd-chips button { height: 38px; padding: 0 14px; border-radius: 99px; background: var(--card-2); border: 1px solid transparent; font-size: 14px; font-weight: 650; color: var(--text-2); }
.fd-chips button.on { background: rgba(232,160,61,.18); border-color: rgba(232,160,61,.5); color: #F0B866; }
.fd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.fd-grid label span { display: block; margin-bottom: 5px; font-size: 12px; font-weight: 600; color: var(--text-2); }
.fd-grid .field { height: 46px; text-align: left; }
.fd-toggle { width: 100%; margin-top: 14px; padding: 10px 14px; border-radius: 16px; background: var(--card); border: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; gap: 12px; text-align: left; font-size: 15px; font-weight: 600; }
.fd-toggle i { display: block; margin-top: 2px; font-style: normal; font-size: 12px; font-weight: 500; color: var(--text-3); }
.fd-sw { width: 46px; height: 28px; border-radius: 99px; background: rgba(255,255,255,.14); position: relative; flex-shrink: 0; transition: background 200ms var(--ease); }
.fd-sw::after { content: ""; position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff; transition: transform 240ms var(--spring); }
.fd-sw.on { background: #3DCF7A; }
.fd-sw.on::after { transform: translateX(18px); }
.fd-go { width: 100%; height: 52px; margin-top: 16px; border-radius: 16px; background: #3DCF7A; color: #0B0C0E; font-size: 17px; font-weight: 800; box-shadow: 0 0 18px rgba(61,207,122,.25); flex-shrink: 0; }
.fd-go:active { transform: scale(.97); }
.fd-go:disabled { background: var(--card-2); color: var(--text-3); box-shadow: none; transform: none; }
.fd-hit { padding: 3px 9px; border-radius: 99px; background: rgba(61,207,122,.16); color: #3DCF7A; font-size: 11px; font-weight: 700; letter-spacing: .04em; white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .fd-screen, .fd-toast { animation: none !important; }
  .fd-mini-bar span, .fd-sw, .fd-sw::after, .fd-preset { transition: none !important; }
}
`;
