/* =====================================================================
   Workout plan. One data structure: swap, add, or remove exercises here
   (for example when moving from the apartment gym to LA Fitness).
   An exercise's `id` is what ties its history together across days and
   sessions, so keep the id when you only want to rename an exercise, and
   change the id when it's a genuinely different lift.
   ===================================================================== */

export type PlanEx = {
  id: string;
  name: string;
  sets: number;
  lo: number; // low end of the rep range
  hi: number; // top of the rep range
  rest: string; // rest tip shown on the card
  unit?: string; // e.g. "per leg"
  note?: string; // e.g. "Pause at the top and bottom"
};
export type PlanBlock = { superset?: boolean; items: PlanEx[] };
export type PlanDay = {
  id: string;
  wd: number; // 1 = Mon ... 5 = Fri (Date#getDay)
  short: string;
  title: string;
  focus: string;
  blocks: PlanBlock[];
};

const BIG = "~2 min rest";
const ISO = "60-90 s rest";
const CALF = "1 min rest";

export const PLAN: PlanDay[] = [
  {
    id: "mon-push",
    wd: 1,
    short: "Mon",
    title: "Push",
    focus: "Chest focus",
    blocks: [
      { items: [{ id: "flat-bench", name: "DB or Smith flat bench", sets: 3, lo: 5, hi: 8, rest: BIG }] },
      { items: [{ id: "smith-incline", name: "Smith incline press", sets: 3, lo: 8, hi: 12, rest: BIG }] },
      { items: [{ id: "db-fly", name: "DB fly", sets: 2, lo: 12, hi: 15, rest: ISO }] },
      { items: [{ id: "db-ohp", name: "DB overhead press", sets: 2, lo: 5, hi: 8, rest: BIG }] },
      {
        superset: true,
        items: [
          { id: "db-lateral-raise", name: "DB lateral raise", sets: 3, lo: 15, hi: 20, rest: ISO },
          { id: "db-oh-triceps", name: "Seated DB overhead triceps extension", sets: 3, lo: 12, hi: 15, rest: ISO },
        ],
      },
      { items: [{ id: "db-kickback", name: "DB kickback", sets: 2, lo: 12, hi: 15, rest: ISO }] },
    ],
  },
  {
    id: "tue-legs-a",
    wd: 2,
    short: "Tue",
    title: "Legs A",
    focus: "Quad focus",
    blocks: [
      { items: [{ id: "smith-squat", name: "Smith squat", sets: 4, lo: 5, hi: 8, rest: BIG }] },
      { items: [{ id: "leg-extension", name: "Leg extension", sets: 3, lo: 12, hi: 15, rest: ISO }] },
      { items: [{ id: "db-rdl", name: "DB Romanian deadlift", sets: 3, lo: 8, hi: 12, rest: BIG }] },
      { items: [{ id: "leg-curl", name: "Leg curl", sets: 2, lo: 12, hi: 15, rest: ISO }] },
      {
        superset: true,
        items: [
          { id: "calf-raise", name: "Calf raise", sets: 3, lo: 18, hi: 20, rest: CALF, note: "Pause at the top and bottom" },
          { id: "wrist-curl", name: "Wrist curl", sets: 3, lo: 10, hi: 20, rest: ISO, note: "Light weight, full range" },
        ],
      },
    ],
  },
  {
    id: "wed-pull",
    wd: 3,
    short: "Wed",
    title: "Pull",
    focus: "Back + biceps",
    blocks: [
      { items: [{ id: "cs-db-row", name: "Chest-supported DB row", sets: 3, lo: 8, hi: 12, rest: BIG }] },
      { items: [{ id: "lat-pulldown", name: "Lat pulldown", sets: 3, lo: 8, hi: 12, rest: BIG }] },
      { items: [{ id: "db-rear-delt-fly", name: "DB rear delt fly", sets: 3, lo: 15, hi: 20, rest: ISO }] },
      { items: [{ id: "db-curl", name: "DB curl", sets: 3, lo: 6, hi: 8, rest: BIG }] },
      { items: [{ id: "hammer-curl", name: "Hammer curl", sets: 2, lo: 12, hi: 15, rest: ISO }] },
      { items: [{ id: "smith-shrug", name: "Smith shrug", sets: 2, lo: 10, hi: 15, rest: ISO }] },
    ],
  },
  {
    id: "thu-legs-b",
    wd: 4,
    short: "Thu",
    title: "Legs B",
    focus: "Hamstring focus",
    blocks: [
      { items: [{ id: "smith-rdl", name: "Smith RDL", sets: 3, lo: 8, hi: 12, rest: BIG }] },
      { items: [{ id: "bulgarian", name: "Bulgarian split squat", sets: 3, lo: 8, hi: 12, rest: BIG, unit: "per leg" }] },
      { items: [{ id: "leg-curl", name: "Leg curl", sets: 3, lo: 12, hi: 15, rest: ISO }] },
      { items: [{ id: "leg-extension", name: "Leg extension", sets: 3, lo: 12, hi: 15, rest: ISO }] },
      {
        superset: true,
        items: [
          { id: "calf-raise", name: "Calf raise", sets: 3, lo: 18, hi: 20, rest: CALF, note: "Pause at the top and bottom" },
          { id: "wrist-curl", name: "Wrist curl", sets: 3, lo: 10, hi: 20, rest: ISO, note: "Light weight, full range" },
        ],
      },
    ],
  },
  {
    id: "fri-upper",
    wd: 5,
    short: "Fri",
    title: "Upper",
    focus: "Chest + arms",
    blocks: [
      { items: [{ id: "incline-db-press", name: "Incline DB press", sets: 3, lo: 6, hi: 10, rest: BIG }] },
      { items: [{ id: "db-fly", name: "DB fly", sets: 2, lo: 12, hi: 15, rest: ISO }] },
      {
        superset: true,
        items: [
          { id: "lat-pulldown", name: "Lat pulldown", sets: 2, lo: 8, hi: 12, rest: BIG },
          { id: "one-arm-row", name: "One-arm DB row", sets: 2, lo: 8, hi: 12, rest: BIG, unit: "per arm" },
        ],
      },
      { items: [{ id: "db-lateral-raise", name: "DB lateral raise", sets: 2, lo: 15, hi: 20, rest: ISO }] },
      {
        superset: true,
        items: [
          { id: "incline-curl", name: "Incline or preacher curl", sets: 3, lo: 12, hi: 15, rest: ISO },
          { id: "db-skull-crusher", name: "DB skull crusher", sets: 3, lo: 12, hi: 15, rest: ISO },
        ],
      },
    ],
  },
];

export function planDayById(id: string): PlanDay | undefined {
  return PLAN.find((d) => d.id === id);
}
export function planDayForWeekday(wd: number): PlanDay | undefined {
  return PLAN.find((d) => d.wd === wd);
}
export function exerciseCount(d: PlanDay): number {
  return d.blocks.reduce((n, b) => n + b.items.length, 0);
}
