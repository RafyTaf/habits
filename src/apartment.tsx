import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { CalBlock } from "./calendar";

/* Low-poly cutaway apartment for the Calendar. Render-on-demand (no
   standing rAF loop). Primitives only; three.js is bundled into app.js
   so the PWA still works offline. */

export type Zone = "desk" | "kitchen" | "gym" | "living" | "bed";

export const ZONES: { id: Zone; label: string; pos: [number, number, number]; labelY: number }[] = [
  { id: "desk", label: "Office", pos: [-1.55, 0, -2.9], labelY: 1.5 },
  { id: "kitchen", label: "Kitchen", pos: [1.55, 0, -2.9], labelY: 1.5 },
  { id: "gym", label: "Gym", pos: [-1.55, 0, 0], labelY: 1.3 },
  { id: "living", label: "Living room", pos: [1.55, 0, 0], labelY: 1.3 },
  { id: "bed", label: "Bedroom", pos: [0, 0, 2.9], labelY: 1.3 },
];

const ZONE_POS: Record<Zone, THREE.Vector3> = {
  desk: new THREE.Vector3(-1.4, 0, -2.3),
  kitchen: new THREE.Vector3(1.3, 0, -2.2),
  gym: new THREE.Vector3(-1.4, 0, 0.95),
  living: new THREE.Vector3(1.5, 0, 0.9),
  bed: new THREE.Vector3(-0.9, 0, 2.7),
};

export function zoneOf(b: CalBlock): Zone {
  if (b.habit === "gym") return "gym";
  if (b.habit === "breakfast" || b.habit === "lunch" || b.habit === "dinner" || b.habit === "food") return "kitchen";
  const t = (b.label + " " + (b.note || "")).toLowerCase();
  if (/before bed|lock the cart box before bed/.test(t)) return "bed";
  if (b.period === "night" || (/unlock time/.test(t) && /lock/.test(t))) return "bed";
  if (/cart unlock/.test(t)) return "living";
  if (/clock/.test(t)) return "desk";
  if (b.habit === "steps") return "living";
  if (b.period === "evening") return "living";
  if (b.period === "morning" || /golf|outside|sober|stay active/.test(t)) return "living";
  return "living";
}

export function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl") || c.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

function prefersReduced(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

const C = {
  gold: 0xffc83d,
  goldDk: 0xc28a10,
  red: 0xd1192b,
  redDk: 0x8f0f20,
  wine: 0x7d1f33,
  slate: 0x4b5a8a,
  cream: 0xf0dfc0,
  char: 0x434656,
  tan: 0xc79a6a,
  wallMid: 0xd9c4a6,
  trim: 0x2a1418,
  wood: 0xb07a4a,
  woodDk: 0x7b4f2f,
  steel: 0xc9ced6,
  steelDk: 0x6c727e,
  ink: 0x1b1316,
  couch: 0xc4202f,
  couchDk: 0x971523,
  cab: 0xf2ead8,
  cab2: 0xd8cbb0,
  skin: 0xe2b48f,
  hair: 0x1a1412,
  vest: 0xe0172b,
  pants: 0x2f5fb5,
  screen: 0x8fe3ff,
  plant: 0x3aa35a,
  pot: 0xb5603c,
  lamp: 0xfff0b8,
  sheet: 0xfff1d6,
};

function lam(color: number, extra?: ConstructorParameters<typeof THREE.MeshLambertMaterial>[0]) {
  return new THREE.MeshLambertMaterial({ color, ...extra });
}

function addBox(g: THREE.Group, geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  g.add(m);
  return m;
}

function canvasTex(size: number, draw: (c: CanvasRenderingContext2D, s: number) => void, rx: number, ry: number): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const c = cv.getContext("2d");
  if (c) draw(c, size);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const FLOOR_W = 3.1; // half width (x)
const FLOOR_D = 4.35; // half depth (z)
const ROW = 1.45; // row boundaries at z = +-ROW

export function buildApartment(): { scene: THREE.Group; hits: THREE.Mesh[]; character: THREE.Group; dispose: () => void } {
  const root = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const trackG = <T extends THREE.BufferGeometry>(g: T) => {
    geos.push(g);
    return g;
  };
  const trackM = <T extends THREE.Material>(m: T) => {
    mats.push(m);
    return m;
  };
  const trackT = (t: THREE.Texture) => {
    texs.push(t);
    return t;
  };

  const unit = trackG(new THREE.BoxGeometry(1, 1, 1));
  const cyl = trackG(new THREE.CylinderGeometry(1, 1, 1, 14));
  const sph = trackG(new THREE.SphereGeometry(1, 14, 12));
  const M = (c: number, e?: number) => trackM(e ? lam(c, { emissive: c, emissiveIntensity: e }) : lam(c));
  const inkHull = trackM(new THREE.MeshBasicMaterial({ color: 0x0a0103, side: THREE.BackSide }));

  const wood = M(C.wood), woodDk = M(C.woodDk), steel = M(C.steel), steelDk = M(C.steelDk), ink = M(C.ink);
  const gold = M(C.gold, 0.25), goldDk = M(C.goldDk), red = M(C.red), redDk = M(C.redDk), couchM = M(C.couch), couchDk = M(C.couchDk);
  const cab = M(C.cab), cab2 = M(C.cab2), plantM = M(C.plant), potM = M(C.pot), sheetM = M(C.sheet);
  const lampM = M(C.lamp, 0.9), screenM = M(C.screen, 0.7), trimM = M(C.trim);
  const vestM = M(C.vest), skinM = M(C.skin), hairM = M(C.hair), pantsM = M(C.pants);

  // ---- floors ----
  const woodTex = trackT(
    canvasTex(128, (c, s) => {
      const cols = ["#b98552", "#c18f5b", "#ad7a49", "#c99a66"];
      for (let i = 0; i < 8; i++) {
        c.fillStyle = cols[i % 4];
        c.fillRect(0, (i * s) / 8, s, s / 8);
        c.fillStyle = "rgba(60,30,10,.55)";
        c.fillRect(0, (i * s) / 8, s, 2);
        c.fillRect(((i * 37) % s), (i * s) / 8, 2, s / 8);
      }
    }, 1.6, 1.6)
  );
  const checkTex = trackT(
    canvasTex(64, (c, s) => {
      c.fillStyle = "#f4ead2"; c.fillRect(0, 0, s, s);
      c.fillStyle = "#c8202f";
      c.fillRect(0, 0, s / 2, s / 2); c.fillRect(s / 2, s / 2, s / 2, s / 2);
    }, 3, 3)
  );
  const rubberTex = trackT(
    canvasTex(64, (c, s) => {
      c.fillStyle = "#3a3d4c"; c.fillRect(0, 0, s, s);
      c.fillStyle = "#2f3240"; c.fillRect(0, 0, s / 2, s / 2); c.fillRect(s / 2, s / 2, s / 2, s / 2);
      c.fillStyle = "#e0172b"; c.fillRect(0, s - 4, s, 4);
    }, 3, 3)
  );
  const carpetTex = trackT(
    canvasTex(64, (c, s) => {
      c.fillStyle = "#a3182c"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 90; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.08)"; c.fillRect(Math.random() * s, Math.random() * s, 2, 2); }
    }, 3, 2)
  );
  const mkFloor = (tex: THREE.Texture, cx: number, cz: number, w: number, d: number, tint = 0xffffff) => {
    const m = trackM(new THREE.MeshLambertMaterial({ map: tex, color: tint }));
    addBox(root, unit, m, cx, -0.05, cz, w, 0.1, d);
  };
  const cx1 = FLOOR_W / 2;
  mkFloor(woodTex, -cx1, -2.9, FLOOR_W, 2.9);
  mkFloor(checkTex, cx1, -2.9, FLOOR_W, 2.9);
  mkFloor(rubberTex, -cx1, 0, FLOOR_W, 2.9);
  mkFloor(woodTex, cx1, 0, FLOOR_W, 2.9, 0xffe9d0);
  mkFloor(carpetTex, 0, 2.9, FLOOR_W * 2, 2.9);
  // base slab under everything
  addBox(root, unit, trackM(lam(0x1b0a10)), 0, -0.2, 0, FLOOR_W * 2 + 0.5, 0.2, FLOOR_D * 2 + 0.5);

  // ---- walls ----
  const T = 0.14;
  const HW = 2.35; // tall outer walls
  const wall = (c: number, x: number, z: number, sx: number, sy: number, sz: number) => {
    addBox(root, unit, M(c), x, sy / 2, z, sx, sy, sz);
    // gold cap
    addBox(root, unit, gold, x, sy + 0.02, z, sx + 0.02, 0.05, sz + 0.02);
  };
  // back wall: office (slate) | kitchen (cream)
  wall(C.slate, -cx1, -FLOOR_D, FLOOR_W + T, HW, T);
  wall(C.cream, cx1, -FLOOR_D, FLOOR_W + T, HW, T);
  // left wall: office | gym | bedroom
  wall(C.slate, -FLOOR_W, -2.9, T, HW, 2.9 + T);
  wall(C.char, -FLOOR_W, 0, T, HW, 2.9);
  wall(C.wine, -FLOOR_W, 2.9, T, HW, 2.9 + T);
  // vertical partition x=0 (office|kitchen, gym|living), with doorway gaps
  wall(C.wallMid, 0, -3.95, T, 1.5, 0.8);
  wall(C.wallMid, 0, -1.9, T, 1.5, 0.9);
  wall(C.wallMid, 0, -0.95, T, 1.5, 0.5);
  wall(C.wallMid, 0, 0.95, T, 1.5, 0.5);
  // low walls along z=-ROW and z=+ROW, with doorways at x=+-1.55
  wall(C.tan, -2.7, -ROW, 0.8, 0.55, T);
  wall(C.tan, -0.4, -ROW, 0.8, 0.55, T);
  wall(C.tan, 2.7, -ROW, 0.8, 0.55, T);
  wall(C.tan, 0.4, -ROW, 0.8, 0.55, T);
  wall(C.tan, -2.7, ROW, 0.8, 0.55, T);
  wall(C.tan, -0.4, ROW, 0.8, 0.55, T);
  wall(C.tan, 2.7, ROW, 0.8, 0.55, T);
  wall(C.tan, 0.4, ROW, 0.8, 0.55, T);
  // baseboards
  addBox(root, unit, trimM, 0, 0.07, -FLOOR_D + 0.1, FLOOR_W * 2, 0.14, 0.04);
  addBox(root, unit, trimM, -FLOOR_W + 0.1, 0.07, 0, 0.04, 0.14, FLOOR_D * 2);

  const plant = (g: THREE.Group, x: number, z: number, s = 1) => {
    addBox(g, cyl, potM, x, 0.14 * s, z, 0.13 * s, 0.28 * s, 0.13 * s);
    addBox(g, sph, plantM, x, 0.46 * s, z, 0.24 * s, 0.24 * s, 0.24 * s);
    addBox(g, sph, plantM, x + 0.08 * s, 0.62 * s, z, 0.15 * s, 0.15 * s, 0.15 * s);
  };
  const frame = (g: THREE.Group, x: number, y: number, z: number, w: number, h: number, axis: "z" | "x", color = C.red) => {
    const fm = M(0x2a1418);
    const pm = M(color, 0.2);
    if (axis === "z") {
      addBox(g, unit, fm, x, y, z, w + 0.1, h + 0.1, 0.05);
      addBox(g, unit, pm, x, y, z + 0.03, w, h, 0.03);
      addBox(g, unit, gold, x, y, z + 0.055, w * 0.3, h * 0.3, 0.02);
    } else {
      addBox(g, unit, fm, x, y, z, 0.05, h + 0.1, w + 0.1);
      addBox(g, unit, pm, x + 0.03, y, z, 0.03, h, w);
      addBox(g, unit, gold, x + 0.055, y, z, 0.02, h * 0.3, w * 0.3);
    }
  };

  // ===== Office (-1.55, -2.9) =====
  const office = new THREE.Group();
  office.position.set(-1.55, 0, -2.9);
  addBox(office, unit, woodDk, 0.15, 0.4, -1.0, 1.5, 0.08, 0.7);
  for (const [lx, lz] of [[-0.55, -1.3], [0.85, -1.3], [-0.55, -0.7], [0.85, -0.7]]) addBox(office, unit, ink, lx, 0.2, lz, 0.07, 0.4, 0.07);
  addBox(office, unit, ink, 0.15, 0.5, -1.15, 0.1, 0.16, 0.1);
  addBox(office, unit, ink, 0.15, 0.78, -1.17, 0.78, 0.48, 0.06);
  addBox(office, unit, screenM, 0.15, 0.78, -1.14, 0.7, 0.4, 0.02);
  addBox(office, unit, steelDk, -0.3, 0.45, -0.85, 0.34, 0.04, 0.14);
  addBox(office, unit, red, 0.62, 0.45, -0.82, 0.1, 0.05, 0.14);
  addBox(office, cyl, lampM, -0.5, 0.58, -1.25, 0.07, 0.1, 0.07);
  // chair
  addBox(office, unit, redDk, 0.15, 0.34, -0.3, 0.46, 0.09, 0.46);
  addBox(office, unit, red, 0.15, 0.62, -0.06, 0.46, 0.46, 0.09);
  addBox(office, cyl, ink, 0.15, 0.17, -0.3, 0.05, 0.34, 0.05);
  addBox(office, unit, ink, 0.15, 0.03, -0.3, 0.4, 0.04, 0.4);
  // rug
  addBox(office, unit, M(C.redDk), 0.15, 0.01, -0.3, 1.5, 0.02, 1.1);
  addBox(office, unit, gold, 0.15, 0.02, -0.3, 1.2, 0.01, 0.8);
  // bookshelf on left wall
  addBox(office, unit, woodDk, -1.4, 0.95, 0.15, 0.3, 1.9, 1.0);
  for (let i = 0; i < 5; i++) addBox(office, unit, wood, -1.38, 0.2 + i * 0.4, 0.15, 0.32, 0.04, 1.02);
  const bc = [red, gold, M(C.pants), cab, redDk];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) addBox(office, unit, bc[(i + j) % 5], -1.36, 0.36 + i * 0.4, -0.15 + j * 0.3 + (i % 2) * 0.04, 0.18, 0.26, 0.12);
  plant(office, 1.1, 0.1, 1.1);
  frame(office, -0.4, 1.5, -1.42, 0.55, 0.4, "z", C.gold);
  frame(office, 0.65, 1.55, -1.42, 0.4, 0.5, "z", C.red);
  root.add(office);

  // ===== Kitchen (1.55, -2.9) =====
  const kit = new THREE.Group();
  kit.position.set(1.55, 0, -2.9);
  addBox(kit, unit, cab, 0.2, 0.44, -1.1, 2.0, 0.88, 0.62);
  addBox(kit, unit, woodDk, 0.2, 0.9, -1.1, 2.04, 0.06, 0.66);
  for (let i = 0; i < 4; i++) addBox(kit, unit, cab2, -0.55 + i * 0.5, 0.42, -0.78, 0.4, 0.6, 0.02);
  // stove
  addBox(kit, unit, ink, 0.2, 0.94, -1.1, 0.6, 0.04, 0.5);
  for (const sx of [-0.12, 0.12]) addBox(kit, cyl, red, 0.2 + sx, 0.97, -1.1 + sx * 0.5, 0.09, 0.02, 0.09);
  addBox(kit, cyl, steel, 0.2, 1.1, -1.12, 0.14, 0.14, 0.14); // pot
  // sink
  addBox(kit, unit, steelDk, 0.95, 0.94, -1.1, 0.4, 0.03, 0.32);
  addBox(kit, cyl, steel, 0.95, 1.06, -1.25, 0.03, 0.22, 0.03);
  // fridge
  addBox(kit, unit, steel, -1.2, 0.95, -1.05, 0.62, 1.9, 0.64);
  addBox(kit, unit, steelDk, -1.2, 1.2, -0.72, 0.04, 0.5, 0.03);
  addBox(kit, unit, red, -1.2, 1.5, -0.7, 0.3, 0.2, 0.02);
  // upper cabinets
  addBox(kit, unit, woodDk, 0.5, 1.7, -1.28, 1.4, 0.5, 0.3);
  // coffee machine
  addBox(kit, unit, ink, 1.05, 1.1, -1.15, 0.22, 0.3, 0.22);
  addBox(kit, unit, gold, 1.05, 1.28, -1.15, 0.14, 0.05, 0.14);
  // table + stools
  addBox(kit, cyl, woodDk, 0.35, 0.42, 0.5, 0.42, 0.06, 0.42);
  addBox(kit, cyl, ink, 0.35, 0.2, 0.5, 0.05, 0.4, 0.05);
  addBox(kit, cyl, gold, -0.2, 0.26, 0.5, 0.14, 0.08, 0.14);
  addBox(kit, cyl, gold, 0.9, 0.26, 0.5, 0.14, 0.08, 0.14);
  addBox(kit, cyl, ink, -0.2, 0.12, 0.5, 0.03, 0.24, 0.03);
  addBox(kit, cyl, ink, 0.9, 0.12, 0.5, 0.03, 0.24, 0.03);
  plant(kit, 1.3, 0.9, 1);
  frame(kit, -0.5, 1.5, -1.42, 0.5, 0.4, "z", C.gold);
  root.add(kit);

  // ===== Gym (-1.55, 0) =====
  const gym = new THREE.Group();
  gym.position.set(-1.55, 0, 0);
  addBox(gym, unit, ink, 0.1, 0.2, 0.05, 0.5, 0.14, 1.2); // bench frame
  addBox(gym, unit, red, 0.1, 0.32, 0.05, 0.46, 0.12, 1.1);
  addBox(gym, unit, ink, 0.1, 0.1, -0.5, 0.5, 0.2, 0.08);
  addBox(gym, unit, ink, 0.1, 0.1, 0.6, 0.5, 0.2, 0.08);
  // barbell rack
  addBox(gym, unit, ink, -0.4, 0.55, -0.45, 0.06, 1.1, 0.06);
  addBox(gym, unit, ink, 0.6, 0.55, -0.45, 0.06, 1.1, 0.06);
  addBox(gym, unit, steel, 0.1, 0.95, -0.45, 1.3, 0.05, 0.05); // bar
  addBox(gym, cyl, red, -0.45, 0.95, -0.45, 0.2, 0.08, 0.2).rotation.z = Math.PI / 2;
  addBox(gym, cyl, red, 0.65, 0.95, -0.45, 0.2, 0.08, 0.2).rotation.z = Math.PI / 2;
  // dumbbell rack on left wall
  addBox(gym, unit, ink, -1.3, 0.35, 0.3, 0.3, 0.7, 1.0);
  for (let i = 0; i < 4; i++) addBox(gym, cyl, i % 2 ? gold : steel, -1.28, 0.78, -0.1 + i * 0.26, 0.09, 0.2, 0.09).rotation.x = Math.PI / 2;
  // kettlebells
  for (const kx of [0.75, 1.05]) {
    addBox(gym, sph, red, kx, 0.17, 0.8, 0.17, 0.15, 0.17);
    addBox(gym, cyl, ink, kx, 0.34, 0.8, 0.03, 0.1, 0.03);
  }
  // heavy bag
  addBox(gym, unit, ink, 1.0, 0.04, -0.5, 0.5, 0.08, 0.5);
  addBox(gym, cyl, steelDk, 1.0, 0.9, -0.5, 0.04, 1.8, 0.04);
  addBox(gym, cyl, redDk, 1.0, 0.8, -0.2, 0.17, 0.7, 0.17);
  addBox(gym, cyl, gold, 1.0, 0.8, -0.2, 0.175, 0.06, 0.175);
  // poster on left wall
  frame(gym, -1.5, 1.55, -0.6, 0.7, 0.9, "x", C.red);
  root.add(gym);

  // ===== Living (1.55, 0) =====
  const liv = new THREE.Group();
  liv.position.set(1.55, 0, 0);
  addBox(liv, unit, M(C.redDk), 0.1, 0.012, 0.0, 2.0, 0.025, 1.7); // rug
  addBox(liv, unit, gold, 0.1, 0.025, 0.0, 1.6, 0.01, 1.3);
  // couch facing camera against the low wall
  addBox(liv, unit, couchM, 0.1, 0.27, -0.95, 1.5, 0.3, 0.62);
  addBox(liv, unit, couchM, 0.1, 0.6, -1.17, 1.5, 0.5, 0.18);
  addBox(liv, unit, couchDk, -0.7, 0.42, -0.95, 0.18, 0.5, 0.62);
  addBox(liv, unit, couchDk, 0.9, 0.42, -0.95, 0.18, 0.5, 0.62);
  addBox(liv, unit, gold, -0.35, 0.5, -0.9, 0.3, 0.26, 0.1).rotation.z = 0.2;
  // coffee table + lockbox
  addBox(liv, unit, woodDk, 0.1, 0.24, 0.0, 0.9, 0.07, 0.5);
  for (const [lx, lz] of [[-0.3, -0.2], [0.5, -0.2], [-0.3, 0.2], [0.5, 0.2]]) addBox(liv, unit, ink, lx, 0.12, lz, 0.06, 0.24, 0.06);
  addBox(liv, unit, ink, 0.1, 0.42, 0.0, 0.34, 0.28, 0.26); // lockbox
  addBox(liv, unit, gold, 0.1, 0.46, 0.14, 0.12, 0.12, 0.02);
  addBox(liv, unit, gold, 0.1, 0.58, 0.0, 0.36, 0.03, 0.28);
  // tv unit
  addBox(liv, unit, woodDk, 1.2, 0.3, 0.45, 0.4, 0.6, 1.0);
  addBox(liv, unit, ink, 1.2, 0.95, 0.45, 0.06, 0.62, 1.0);
  addBox(liv, unit, screenM, 1.17, 0.95, 0.45, 0.02, 0.52, 0.9);
  // floor lamp
  addBox(liv, cyl, ink, -1.0, 0.7, -0.5, 0.025, 1.4, 0.025);
  addBox(liv, cyl, lampM, -1.0, 1.4, -0.5, 0.16, 0.2, 0.16);
  plant(liv, -1.1, 0.6, 1.1);
  root.add(liv);

  // ===== Bedroom (0, 2.9) =====
  const bed = new THREE.Group();
  bed.position.set(0, 0, 2.9);
  addBox(bed, unit, M(C.goldDk), 0.2, 0.012, 0.1, 2.6, 0.025, 1.9); // rug
  addBox(bed, unit, woodDk, 1.0, 0.2, 0.15, 1.7, 0.25, 2.2); // frame
  addBox(bed, unit, woodDk, 1.0, 0.62, -0.95, 1.7, 0.9, 0.12); // headboard
  addBox(bed, unit, sheetM, 1.0, 0.42, 0.2, 1.6, 0.2, 2.0); // mattress
  addBox(bed, unit, red, 1.0, 0.55, 0.45, 1.64, 0.1, 1.4); // blanket
  addBox(bed, unit, gold, 1.0, 0.56, 0.45, 1.66, 0.05, 0.12);
  addBox(bed, unit, sheetM, 0.65, 0.58, -0.7, 0.58, 0.14, 0.36);
  addBox(bed, unit, sheetM, 1.35, 0.58, -0.7, 0.58, 0.14, 0.36);
  for (const nx of [-0.1, 2.1]) {
    addBox(bed, unit, wood, nx, 0.26, -0.9, 0.42, 0.52, 0.42);
    addBox(bed, cyl, lampM, nx, 0.7, -0.9, 0.12, 0.18, 0.12);
  }
  // wardrobe + dresser on left wall
  addBox(bed, unit, woodDk, -2.75, 0.95, -0.3, 0.45, 1.9, 1.1);
  addBox(bed, unit, gold, -2.5, 0.95, -0.3, 0.03, 0.6, 0.04);
  addBox(bed, unit, wood, -2.78, 0.4, 0.9, 0.4, 0.8, 0.9);
  plant(bed, -2.6, 1.25, 1.1);
  plant(bed, 2.7, 1.1, 1);
  frame(bed, -3.0, 1.55, 0.5, 0.7, 0.55, "x", C.gold);
  root.add(bed);

  // ---- hit volumes ----
  const hits: THREE.Mesh[] = [];
  const hitM = trackM(new THREE.MeshBasicMaterial({ visible: false, transparent: true, opacity: 0 }));
  const mkHit = (zone: Zone, x: number, z: number, sx: number, sz: number) => {
    const m = addBox(root, unit, hitM, x, 0.7, z, sx, 1.4, sz);
    m.userData.zone = zone;
    m.name = "hit-" + zone;
    hits.push(m);
  };
  mkHit("desk", -1.55, -2.9, 3.0, 2.8);
  mkHit("kitchen", 1.55, -2.9, 3.0, 2.8);
  mkHit("gym", -1.55, 0, 3.0, 2.8);
  mkHit("living", 1.55, 0, 3.0, 2.8);
  mkHit("bed", 0, 2.9, 6.1, 2.8);

  // ---- character: red vest, blue shorts, dark hair, ink outline ----
  const character = new THREE.Group();
  character.name = "character";
  const part = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
    addBox(character, geo, mat, x, y, z, sx, sy, sz);
    addBox(character, geo, inkHull, x, y, z, sx * 1.16 + 0.025, sy * 1.12 + 0.025, sz * 1.16 + 0.025);
  };
  part(unit, skinM, -0.07, 0.2, 0, 0.1, 0.4, 0.11); // legs
  part(unit, skinM, 0.07, 0.2, 0, 0.1, 0.4, 0.11);
  part(unit, pantsM, 0, 0.5, 0, 0.3, 0.26, 0.18); // shorts
  part(unit, vestM, 0, 0.82, 0, 0.34, 0.42, 0.2); // vest torso
  part(unit, skinM, -0.23, 0.8, 0, 0.1, 0.4, 0.1); // arms
  part(unit, skinM, 0.23, 0.8, 0, 0.1, 0.4, 0.1);
  part(sph, skinM, 0, 1.2, 0, 0.19, 0.2, 0.19); // head
  part(sph, hairM, 0, 1.3, -0.02, 0.2, 0.12, 0.2);
  addBox(character, unit, gold, 0, 0.84, 0.105, 0.05, 0.38, 0.01); // vest buttons strip
  character.scale.setScalar(1.55);
  character.position.set(1.2, 0, -2.3);
  root.add(character);

  const dispose = () => {
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    texs.forEach((t) => t.dispose());
  };
  return { scene: root, hits, character, dispose };
}

export type AptLabel = {
  zone: Zone;
  title: string;
  time: string;
  sub?: string;
  current: boolean;
  done: boolean;
  dim: boolean;
  x: number;
  y: number;
};

export function ApartmentView(props: {
  labels: { zone: Zone; title: string; time: string; sub?: string; current: boolean; done: boolean; dim: boolean }[];
  currentZone: Zone | null;
  onZone: (zone: Zone) => void;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onZoneRef = useRef(props.onZone);
  onZoneRef.current = props.onZone;
  const api = useRef<{
    render: () => void;
    setZone: (z: Zone | null, animate: boolean) => void;
    reset: () => void;
    project: (x: number, y: number, z: number) => { x: number; y: number } | null;
    dispose: () => void;
  } | null>(null);
  const [labels, setLabels] = useState<(AptLabel)[]>([]);
  const [ready, setReady] = useState(false);
  const [char, setChar] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    const defaultTheta = 0.1;
    const defaultPhi = 0.6;
    let defaultRadius = 24;
    const spherical = new THREE.Spherical(defaultRadius, defaultPhi, defaultTheta);
    const target = new THREE.Vector3(0, 0.55, 0.1);
    const tmp = new THREE.Vector3();

    scene.add(new THREE.HemisphereLight(0xfff1dc, 0x7a3040, 1.35));
    const key = new THREE.DirectionalLight(0xffd9a8, 1.7);
    key.position.set(6, 14, 9);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xff9a9a, 0.7);
    fill.position.set(-8, 6, 4);
    scene.add(fill);
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    const apt = buildApartment();
    scene.add(apt.scene);

    const placeCam = () => {
      tmp.setFromSpherical(spherical);
      camera.position.copy(target).add(tmp);
      camera.lookAt(target);
    };
    placeCam();

    const corners: THREE.Vector3[] = [];
    for (const x of [-3.2, 3.2]) for (const y of [0, 2.4]) for (const z of [-4.45, 4.45]) corners.push(new THREE.Vector3(x, y, z));
    const fitRadius = (): number => {
      let lo = 8;
      let hi = 70;
      const v = new THREE.Vector3();
      for (let i = 0; i < 16; i++) {
        const mid = (lo + hi) / 2;
        tmp.setFromSpherical(new THREE.Spherical(mid, defaultPhi, defaultTheta));
        camera.position.copy(target).add(tmp);
        camera.lookAt(target);
        camera.updateMatrixWorld(true);
        camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
        let mx = 0;
        let my = 0;
        for (const c of corners) {
          v.copy(c).project(camera);
          mx = Math.max(mx, Math.abs(v.x));
          my = Math.max(my, Math.abs(v.y));
        }
        if (mx > 0.97 || my > 0.97) lo = mid;
        else hi = mid;
      }
      return hi;
    };
    let lastFitKey = "";
    const layout = () => {
      const w = wrap.clientWidth || 360;
      const h = wrap.clientHeight || 420;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const k = w + "x" + h;
      if (k !== lastFitKey) {
        lastFitKey = k;
        const wasDefault = Math.abs(spherical.radius - defaultRadius) < 0.01;
        defaultRadius = fitRadius();
        if (wasDefault) spherical.radius = defaultRadius;
      }
    };
    layout();

    const project = (x: number, y: number, z: number) => {
      tmp.set(x, y, z).project(camera);
      if (tmp.z > 1) return null;
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      return { x: (tmp.x * 0.5 + 0.5) * w, y: (-tmp.y * 0.5 + 0.5) * h };
    };

    let raf = 0;
    let running = false;
    const renderOnce = () => {
      placeCam();
      renderer.render(scene, camera);
      // label positions go out via a custom event-ish: stored on api, parent reads after render through setLabels in tick
    };

    const charFrom = new THREE.Vector3();
    const charTo = new THREE.Vector3();
    let walkT = 1;
    let walkActive = false;

    const tick = () => {
      raf = 0;
      let need = false;
      if (walkActive) {
        walkT = Math.min(1, walkT + 1 / 24);
        const t = 1 - Math.pow(1 - walkT, 3);
        apt.character.position.lerpVectors(charFrom, charTo, t);
        if (walkT >= 1) walkActive = false;
        else need = true;
      }
      if (running) need = true;
      renderOnce();
      // publish label anchors
      const next: AptLabel[] = ZONES.map((z) => {
        const p = project(z.pos[0], z.labelY, z.pos[2]);
        const w = wrap.clientWidth, h = wrap.clientHeight;
        return {
          zone: z.id,
          title: "",
          time: "",
          current: false,
          done: false,
          dim: true,
          x: p ? Math.min(w - 18, Math.max(18, p.x)) : -999,
          y: p ? Math.min(h - 18, Math.max(28, p.y)) : -999,
        };
      });
      setLabels(next);
      const cp = project(apt.character.position.x, 2.2, apt.character.position.z);
      setChar(cp ? { x: cp.x, y: cp.y } : null);
      if (need || running) raf = window.requestAnimationFrame(tick);
    };
    const request = (loop = false) => {
      if (loop) running = true;
      if (!raf) raf = window.requestAnimationFrame(tick);
    };
    const stopLoop = () => {
      running = false;
    };

    const setZone = (z: Zone | null, animate: boolean) => {
      const dest = z ? ZONE_POS[z].clone() : ZONE_POS.living.clone();
      const face = dest.clone().sub(new THREE.Vector3(0, 0, 0));
      apt.character.lookAt(dest.x, 0.8, dest.z - 1);
      if (!animate || prefersReduced()) {
        apt.character.position.copy(dest);
        walkActive = false;
        request();
        return;
      }
      charFrom.copy(apt.character.position);
      charTo.copy(dest);
      walkT = 0;
      walkActive = true;
      request();
    };

    const reset = () => {
      spherical.radius = defaultRadius;
      spherical.phi = defaultPhi;
      spherical.theta = defaultTheta;
      request();
    };

    // pointer orbit
    let dragging = false;
    let moved = false;
    let lx = 0;
    let ly = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      moved = false;
      lx = e.clientX;
      ly = e.clientY;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
      lx = e.clientX;
      ly = e.clientY;
      if (!moved) return;
      spherical.theta -= dx * 0.007;
      spherical.phi = Math.min(1.2, Math.max(0.45, spherical.phi - dy * 0.007));
      spherical.theta = Math.min(1.25, Math.max(-0.45, spherical.theta));
      request(true);
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      stopLoop();
      request();
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      if (moved) return;
      // tap
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      const ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2(x, y), camera);
      const hit = ray.intersectObjects(apt.hits, false)[0];
      if (hit && hit.object.userData.zone) {
        onZoneRef.current(hit.object.userData.zone as Zone);
      }
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    const ro = new ResizeObserver(() => {
      layout();
      request();
    });
    ro.observe(wrap);

    api.current = {
      render: () => request(),
      setZone,
      reset,
      project,
      dispose: () => {
        stopLoop();
        if (raf) window.cancelAnimationFrame(raf);
        canvas.removeEventListener("pointerdown", down);
        canvas.removeEventListener("pointermove", move);
        canvas.removeEventListener("pointerup", up);
        canvas.removeEventListener("pointercancel", up);
        ro.disconnect();
        apt.dispose();
        renderer.dispose();
      },
    };
    setReady(true);
    request();
    return () => {
      api.current?.dispose();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!api.current) return;
    api.current.setZone(props.currentZone, true);
  }, [props.currentZone, ready]);

  useEffect(() => {
    if (!api.current) return;
    api.current.render();
  }, [props.labels, ready]);

  // merge projected positions with incoming label content
  const shown = props.labels
    .map((l) => {
      const pos = labels.find((p) => p.zone === l.zone);
      if (!pos || pos.x < -100) return null;
      return { ...l, x: pos.x, y: pos.y };
    })
    .filter(Boolean) as AptLabel[];

  const reset = () => api.current?.reset();

  return (
    <div className="apt-outer">
    <div className="apt-wrap" ref={wrapRef}>
      <canvas ref={canvasRef} className="apt-canvas" aria-label="Apartment calendar, drag to rotate, tap a room to edit" />
      <button className="apt-reset" aria-label="Reset view" onClick={reset}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v5h5" />
        </svg>
      </button>
      {char ? (
        <span className="apt-plumb" style={{ left: char.x, top: char.y }} aria-hidden="true">
          <svg viewBox="0 0 30 46" width="26" height="40">
            <polygon points="15,2 28,23 15,44 2,23" fill="#38e85a" stroke="#0a0103" strokeWidth="2.6" strokeLinejoin="round" />
            <polygon points="15,2 28,23 15,23" fill="#9bffb0" />
            <polygon points="15,44 2,23 15,23" fill="#1fb43e" />
          </svg>
        </span>
      ) : null}
      {shown.map((l) => (
        <button
          key={l.zone}
          className={"apt-label" + (l.current ? " cur" : "") + (l.done ? " done" : "") + (l.dim && !l.current ? " dim" : "")}
          style={{ left: l.x, top: l.y }}
          onClick={() => props.onZone(l.zone)}
          aria-label={[l.time, l.title, l.sub, l.done ? "done" : "", l.current ? "current" : ""].filter(Boolean).join(", ")}
        >
          <span className="apt-label-ico">{l.done ? "✓" : l.current ? "●" : ""}</span>
          <span className="apt-label-txt">
            <b>
              {l.time ? l.time + " " : ""}
              {l.title}
            </b>
            {l.sub ? <em>{l.sub}</em> : null}
          </span>
        </button>
      ))}
    </div>
    </div>
  );
}

export const APT_CSS = `
.apt-outer { flex: 1; min-height: 0; display: flex; padding: 0; }
.apt-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
.apt-canvas { width: 100%; height: 100%; display: block; touch-action: none; }
.apt-reset {
  position: absolute; top: 8px; right: 12px; z-index: 3;
  width: 36px; height: 36px; border-radius: 12px;
  background: var(--card); border: 1px solid var(--line); color: var(--text-2);
  display: flex; align-items: center; justify-content: center;
}
.apt-reset:active { transform: scale(.93); }
.apt-label {
  position: absolute; z-index: 2;
  transform: translate(-50%, -120%);
  display: flex; align-items: center; gap: 7px;
  max-width: 132px; padding: 6px 9px;
  border-radius: 14px;
  background: rgba(24,27,32,.92); border: 1px solid var(--line);
  color: var(--text); text-align: left;
  box-shadow: 0 8px 20px rgba(0,0,0,.35);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
}
.apt-label.cur {
  background: rgba(20,40,28,.94);
  border-color: rgba(61,207,122,.55);
  box-shadow: 0 0 16px rgba(61,207,122,.2), 0 8px 20px rgba(0,0,0,.35);
}
.apt-label.done { border-color: rgba(61,207,122,.4); }
.apt-label.dim { opacity: .78; }
.apt-label-ico { color: #3DCF7A; font-size: 12px; font-weight: 800; min-width: 10px; }
.apt-label-txt b { display: block; font-size: 12.5px; font-weight: 750; letter-spacing: -.01em; line-height: 1.2; }
.apt-label-txt em { display: block; margin-top: 1px; font-style: normal; font-size: 10.5px; font-weight: 600; color: var(--text-2); font-variant-numeric: tabular-nums; }
.apt-yart {
  display: inline-flex; align-items: center; gap: 6px;
  height: 32px; padding: 0 10px; border-radius: 99px;
  background: rgba(61,207,122,.12); border: 1px solid rgba(61,207,122,.32);
  color: #3DCF7A; font-size: 12px; font-weight: 750; white-space: nowrap;
}
.apt-yart b { color: #E8C87A; font-weight: 800; }
.cal-viewseg { display: flex; gap: 6px; margin: 0 16px 6px; flex-shrink: 0; }
.cal-viewseg button {
  height: 30px; padding: 0 12px; border-radius: 99px;
  background: var(--card); border: 1px solid var(--line);
  font-size: 12px; font-weight: 700; color: var(--text-3);
}
.cal-viewseg button.on { color: var(--text); border-color: var(--line-strong); background: var(--card-2); }
.cal-pick { z-index: 46; }
`;
