import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { CalBlock } from "./calendar";

/* Low-poly cutaway apartment for the Calendar. Render-on-demand (no
   standing rAF loop). Primitives only; three.js is bundled into app.js
   so the PWA still works offline. */

export type Zone = "desk" | "kitchen" | "gym" | "living" | "bed";

export const ZONES: { id: Zone; label: string; pos: [number, number, number]; labelY: number }[] = [
  { id: "desk", label: "Office", pos: [-2.15, 0, -2.15], labelY: 2.15 },
  { id: "kitchen", label: "Kitchen", pos: [2.15, 0, -2.15], labelY: 2.15 },
  { id: "gym", label: "Gym", pos: [-2.15, 0, 2.15], labelY: 1.7 },
  { id: "living", label: "Living room", pos: [1.35, 0, 2.35], labelY: 1.55 },
  { id: "bed", label: "Bedroom", pos: [2.85, 0, 1.85], labelY: 1.55 },
];

const ZONE_POS: Record<Zone, THREE.Vector3> = {
  desk: new THREE.Vector3(-2.15, 0, -2.0),
  kitchen: new THREE.Vector3(1.45, 0, -1.35),
  gym: new THREE.Vector3(-2.15, 0, 2.05),
  living: new THREE.Vector3(1.15, 0, 2.2),
  bed: new THREE.Vector3(2.7, 0, 2.15),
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
  bg: 0x0b0c0e,
  floor: 0x353940,
  floor2: 0x2e3238,
  wall: 0x555a63,
  wallIn: 0x484c54,
  trim: 0x1c1e22,
  wood: 0x4a3b2f,
  woodDk: 0x3a2e24,
  cab: 0x3a3e46,
  cab2: 0x32363e,
  metal: 0x1a1d22,
  couch: 0x6a6f78,
  couchDk: 0x565b64,
  bed: 0x2f7a4a,
  bedDk: 0x24603a,
  sheet: 0x3d8f5a,
  shirt: 0x3d9e5c,
  skin: 0xd2b396,
  hair: 0x2a221c,
  pants: 0x2c3340,
  plumb: 0x5cff6b,
  screen: 0x7ec8e8,
  plant: 0x3a8f4e,
  pot: 0x6a4030,
  lamp: 0xf0d9a0,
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

function buildApartment(): { scene: THREE.Group; hits: THREE.Mesh[]; character: THREE.Group; plumbob: THREE.Object3D; dispose: () => void } {
  const root = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const trackG = (...g: THREE.BufferGeometry[]) => {
    geos.push(...g);
    return g[0];
  };
  const trackM = <T extends THREE.Material>(m: T) => {
    mats.push(m);
    return m;
  };

  const unit = trackG(new THREE.BoxGeometry(1, 1, 1));
  const cyl = trackG(new THREE.CylinderGeometry(1, 1, 1, 10));
  const sph = trackG(new THREE.SphereGeometry(1, 12, 10));
  const floorM = trackM(lam(C.floor));
  const floorM2 = trackM(lam(C.floor2));
  const wallM = trackM(lam(C.wall));
  const wallInM = trackM(lam(C.wallIn));
  const trimM = trackM(lam(C.trim));
  const woodM = trackM(lam(C.wood));
  const woodDk = trackM(lam(C.woodDk));
  const cabM = trackM(lam(C.cab));
  const cab2 = trackM(lam(C.cab2));
  const metal = trackM(lam(C.metal));
  const couchM = trackM(lam(C.couch));
  const couchDk = trackM(lam(C.couchDk));
  const bedM = trackM(lam(C.bed));
  const bedDk = trackM(lam(C.bedDk));
  const sheetM = trackM(lam(C.sheet));
  const shirt = trackM(lam(C.shirt));
  const skin = trackM(lam(C.skin));
  const hair = trackM(lam(C.hair));
  const pants = trackM(lam(C.pants));
  const plantM = trackM(lam(C.plant));
  const potM = trackM(lam(C.pot));
  const lampM = trackM(lam(C.lamp, { emissive: C.lamp, emissiveIntensity: 0.35 }));
  const screenM = trackM(lam(C.screen, { emissive: C.screen, emissiveIntensity: 0.45 }));
  const plumbM = trackM(new THREE.MeshLambertMaterial({ color: C.plumb, emissive: C.plumb, emissiveIntensity: 0.7, transparent: true, opacity: 0.95 }));
  const goldM = trackM(lam(0xc4a056));

  // Floor tiles 2x2
  const W = 3.7;
  const H = 2.15;
  const T = 0.12;
  addBox(root, unit, floorM, -W / 2, -0.05, -W / 2, W, 0.1, W);
  addBox(root, unit, floorM2, W / 2, -0.05, -W / 2, W, 0.1, W);
  addBox(root, unit, floorM2, -W / 2, -0.05, W / 2, W, 0.1, W);
  addBox(root, unit, floorM, W / 2, -0.05, W / 2, W, 0.1, W);

  // Outer walls (no ceiling). Doorless exterior.
  const half = W;
  // back (-z)
  addBox(root, unit, wallM, 0, H / 2, -half, half * 2 + T, H, T);
  // left (-x)
  addBox(root, unit, wallM, -half, H / 2, 0, T, H, half * 2 + T);
  // short front stubs and right stubs to keep the cutaway open toward camera
  addBox(root, unit, wallM, -half, H / 2, half, T, H, T);
  addBox(root, unit, wallM, half, H / 2, -half, T, H, T);

  // Interior cross walls with door gaps
  // vertical (along z), at x=0, gap around z=0
  addBox(root, unit, wallInM, 0, H / 2, -2.15, T, H, 2.9);
  addBox(root, unit, wallInM, 0, H / 2, 2.15, T, H, 2.9);
  // horizontal (along x), at z=0
  addBox(root, unit, wallInM, -2.15, H / 2, 0, 2.9, H, T);
  addBox(root, unit, wallInM, 2.15, H / 2, 0, 2.9, H, T);
  // base trim
  addBox(root, unit, trimM, 0, 0.06, -half + 0.02, half * 2, 0.12, 0.04);
  addBox(root, unit, trimM, -half + 0.02, 0.06, 0, 0.04, 0.12, half * 2);

  const plant = (g: THREE.Group, x: number, z: number, s = 1) => {
    addBox(g, cyl, potM, x, 0.12 * s, z, 0.12 * s, 0.24 * s, 0.12 * s);
    addBox(g, sph, plantM, x, 0.38 * s, z, 0.22 * s, 0.22 * s, 0.22 * s);
  };

  // ----- Office (back left) -----
  const office = new THREE.Group();
  office.position.set(-2.15, 0, -2.15);
  addBox(office, unit, woodM, 0.15, 0.38, -0.15, 1.35, 0.08, 0.7); // desk top
  addBox(office, unit, woodDk, -0.45, 0.18, -0.4, 0.08, 0.36, 0.08);
  addBox(office, unit, woodDk, 0.7, 0.18, -0.4, 0.08, 0.36, 0.08);
  addBox(office, unit, woodDk, -0.45, 0.18, 0.1, 0.08, 0.36, 0.08);
  addBox(office, unit, woodDk, 0.7, 0.18, 0.1, 0.08, 0.36, 0.08);
  addBox(office, unit, metal, 0.15, 0.48, -0.28, 0.1, 0.16, 0.1); // monitor stem
  addBox(office, unit, metal, 0.15, 0.72, -0.32, 0.7, 0.42, 0.06);
  addBox(office, unit, screenM, 0.15, 0.72, -0.29, 0.62, 0.34, 0.02);
  addBox(office, unit, cab2, -0.35, 0.44, -0.1, 0.22, 0.04, 0.28); // keyboard
  addBox(office, unit, metal, 0.55, 0.44, 0.0, 0.1, 0.04, 0.16);
  // chair
  addBox(office, unit, cab2, 0.15, 0.28, 0.55, 0.42, 0.08, 0.42);
  addBox(office, unit, cab2, 0.15, 0.5, 0.72, 0.42, 0.36, 0.08);
  addBox(office, cyl, metal, 0.15, 0.14, 0.55, 0.05, 0.2, 0.05);
  // bookshelf back wall
  addBox(office, unit, woodDk, -1.45, 0.85, -0.2, 0.28, 1.5, 0.9);
  for (let i = 0; i < 4; i++) addBox(office, unit, woodM, -1.45, 0.25 + i * 0.36, -0.2, 0.3, 0.04, 0.92);
  for (let i = 0; i < 3; i++) addBox(office, unit, [shirt, goldM, couchM][i % 3], -1.45, 0.4 + i * 0.36, -0.45 + (i % 2) * 0.3, 0.16, 0.22, 0.14);
  plant(office, 0.95, -0.35, 0.9);
  root.add(office);

  // ----- Kitchen (back right) -----
  const kit = new THREE.Group();
  kit.position.set(2.15, 0, -2.15);
  // L counter along back and right
  addBox(kit, unit, cabM, 0.15, 0.4, -1.15, 2.4, 0.8, 0.62);
  addBox(kit, unit, cabM, 1.2, 0.4, -0.15, 0.62, 0.8, 2.2);
  addBox(kit, unit, cab2, 0.15, 0.82, -1.15, 2.45, 0.06, 0.66);
  addBox(kit, unit, cab2, 1.2, 0.82, -0.15, 0.66, 0.06, 2.25);
  // sink
  addBox(kit, unit, metal, 0.9, 0.86, -1.15, 0.4, 0.04, 0.32);
  addBox(kit, cyl, metal, 0.9, 0.98, -1.28, 0.03, 0.2, 0.03);
  // coffee / appliances
  addBox(kit, unit, metal, -0.6, 1.0, -1.15, 0.28, 0.32, 0.28);
  addBox(kit, unit, goldM, -0.6, 1.18, -1.15, 0.12, 0.06, 0.12);
  addBox(kit, unit, metal, -0.15, 1.02, -1.15, 0.22, 0.36, 0.22);
  plant(kit, 1.2, 0.7, 0.8);
  // upper cabinets
  addBox(kit, unit, cab2, 0.0, 1.7, -1.35, 1.8, 0.4, 0.28);
  root.add(kit);

  // ----- Gym (front left) -----
  const gym = new THREE.Group();
  gym.position.set(-2.15, 0, 2.15);
  // bench
  addBox(gym, unit, metal, -0.55, 0.18, 0.1, 0.5, 0.12, 1.15);
  addBox(gym, unit, couchDk, -0.55, 0.3, 0.25, 0.48, 0.1, 0.7);
  addBox(gym, unit, couchDk, -0.55, 0.48, -0.35, 0.48, 0.36, 0.28); // backrest incline
  addBox(gym, unit, metal, -0.7, 0.16, 0.55, 0.06, 0.32, 0.06);
  addBox(gym, unit, metal, -0.4, 0.16, 0.55, 0.06, 0.32, 0.06);
  // dumbbells
  const db = (x: number, z: number) => {
    addBox(gym, cyl, metal, x, 0.09, z, 0.04, 0.28, 0.04);
    addBox(gym, sph, cab2, x, 0.09, z - 0.16, 0.09, 0.09, 0.09);
    addBox(gym, sph, cab2, x, 0.09, z + 0.16, 0.09, 0.09, 0.09);
  };
  db(-1.2, 0.7);
  db(-0.9, 0.7);
  db(-1.2, 1.05);
  // kettlebell
  addBox(gym, sph, metal, 0.15, 0.16, 0.7, 0.16, 0.14, 0.16);
  addBox(gym, cyl, metal, 0.15, 0.3, 0.7, 0.03, 0.12, 0.03);
  // rack / shelf + TV
  addBox(gym, unit, woodDk, -0.2, 0.7, -1.2, 1.1, 1.2, 0.28);
  addBox(gym, unit, metal, -0.2, 1.15, -1.12, 0.8, 0.4, 0.06);
  addBox(gym, unit, screenM, -0.2, 1.15, -1.1, 0.7, 0.32, 0.02);
  root.add(gym);

  // ----- Living + bed (front right) -----
  const liv = new THREE.Group();
  liv.position.set(2.15, 0, 2.15);
  // couch faces inward
  addBox(liv, unit, couchM, -0.55, 0.28, 0.35, 1.3, 0.28, 0.6);
  addBox(liv, unit, couchM, -0.55, 0.55, 0.58, 1.3, 0.4, 0.2);
  addBox(liv, unit, couchDk, -1.15, 0.42, 0.35, 0.16, 0.44, 0.6);
  addBox(liv, unit, couchDk, 0.05, 0.42, 0.35, 0.16, 0.44, 0.6);
  // coffee table + lockbox
  addBox(liv, unit, woodM, -0.5, 0.22, -0.35, 0.7, 0.08, 0.5);
  addBox(liv, unit, woodDk, -0.75, 0.1, -0.5, 0.06, 0.2, 0.06);
  addBox(liv, unit, woodDk, -0.25, 0.1, -0.5, 0.06, 0.2, 0.06);
  addBox(liv, unit, woodDk, -0.75, 0.1, -0.2, 0.06, 0.2, 0.06);
  addBox(liv, unit, woodDk, -0.25, 0.1, -0.2, 0.06, 0.2, 0.06);
  addBox(liv, unit, metal, -0.5, 0.38, -0.35, 0.28, 0.24, 0.22); // lockbox
  addBox(liv, unit, goldM, -0.5, 0.42, -0.24, 0.08, 0.08, 0.02);
  // bed
  addBox(liv, unit, woodDk, 1.05, 0.16, 0.05, 1.15, 0.16, 1.7);
  addBox(liv, unit, sheetM, 1.05, 0.32, 0.1, 1.1, 0.16, 1.5);
  addBox(liv, unit, bedM, 1.05, 0.38, 0.15, 1.0, 0.1, 1.15); // blanket
  addBox(liv, unit, sheetM, 1.05, 0.42, -0.6, 0.7, 0.14, 0.28); // pillow
  // nightstand + lamp
  addBox(liv, unit, woodM, 1.55, 0.22, -0.95, 0.32, 0.44, 0.32);
  addBox(liv, cyl, metal, 1.55, 0.52, -0.95, 0.03, 0.2, 0.03);
  addBox(liv, cyl, lampM, 1.55, 0.68, -0.95, 0.12, 0.14, 0.12);
  plant(liv, -1.2, -0.9, 0.85);
  root.add(liv);

  // Invisible hit volumes
  const hits: THREE.Mesh[] = [];
  const hitM = trackM(new THREE.MeshBasicMaterial({ visible: false, transparent: true, opacity: 0 }));
  const mkHit = (zone: Zone, x: number, z: number, sx: number, sz: number) => {
    const m = addBox(root, unit, hitM, x, 0.7, z, sx, 1.4, sz);
    m.userData.zone = zone;
    m.name = "hit-" + zone;
    hits.push(m);
  };
  mkHit("desk", -2.15, -2.15, 3.3, 3.3);
  mkHit("kitchen", 2.15, -2.15, 3.3, 3.3);
  mkHit("gym", -2.15, 2.15, 3.3, 3.3);
  mkHit("living", 1.15, 2.4, 2.0, 2.8);
  mkHit("bed", 3.05, 1.95, 1.8, 2.8);

  // Character
  const character = new THREE.Group();
  character.name = "character";
  addBox(character, cyl, pants, 0, 0.38, 0, 0.13, 0.5, 0.13); // legs as one
  addBox(character, unit, pants, 0, 0.42, 0, 0.32, 0.42, 0.16);
  addBox(character, unit, shirt, 0, 0.92, 0, 0.36, 0.5, 0.2); // torso
  addBox(character, unit, shirt, -0.26, 0.88, 0, 0.1, 0.42, 0.1);
  addBox(character, unit, shirt, 0.26, 0.88, 0, 0.1, 0.42, 0.1);
  addBox(character, sph, skin, 0, 1.32, 0, 0.2, 0.2, 0.2);
  addBox(character, sph, hair, 0, 1.44, 0.02, 0.21, 0.12, 0.22);
  const plumbGeo = trackG(new THREE.OctahedronGeometry(0.16, 0));
  const plumbob = new THREE.Mesh(plumbGeo, plumbM);
  plumbob.position.set(0, 1.78, 0);
  plumbob.rotation.y = Math.PI / 4;
  character.add(plumbob);
  character.position.copy(ZONE_POS.kitchen);
  root.add(character);

  const dispose = () => {
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
  };
  return { scene: root, hits, character, plumbob, dispose };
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

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
    renderer.setClearColor(C.bg, 1);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(C.bg, 14, 24);
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    const defaultTheta = 0.68;
    const defaultPhi = 0.86;
    const defaultRadius = 18.4;
    const spherical = new THREE.Spherical(defaultRadius, defaultPhi, defaultTheta);
    const target = new THREE.Vector3(0.15, 0.15, 0.15);
    const tmp = new THREE.Vector3();

    const hemi = new THREE.HemisphereLight(0xd0d6e0, 0x2a2c30, 1.05);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff5ea, 1.25);
    key.position.set(5, 12, 8);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xa8b8d0, 0.5);
    fill.position.set(-7, 5, 2);
    scene.add(fill);
    scene.add(new THREE.AmbientLight(0xffffff, 0.32));

    const apt = buildApartment();
    scene.add(apt.scene);

    const placeCam = () => {
      tmp.setFromSpherical(spherical);
      camera.position.copy(target).add(tmp);
      camera.lookAt(target);
    };
    placeCam();

    const layout = () => {
      const w = wrap.clientWidth || 360;
      const h = wrap.clientHeight || 420;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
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
      if (!prefersReduced() && running) {
        apt.plumbob.rotation.y += 0.04;
        need = true;
      }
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
      spherical.theta = Math.min(1.25, Math.max(-0.15, spherical.theta));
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
.apt-outer { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 0 4px 8px; }
.apt-wrap { position: relative; width: min(100%, 72dvh); max-height: 100%; aspect-ratio: 1 / 1; }
.apt-canvas { width: 100%; height: 100%; display: block; touch-action: none; border-radius: 18px; }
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
