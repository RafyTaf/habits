/* Visual effects only: comic impact bursts, scroll parallax, pointer tracking.
   No app state or storage is touched here. */

let lastX = typeof window !== "undefined" ? window.innerWidth / 2 : 195;
let lastY = typeof window !== "undefined" ? window.innerHeight / 2 : 400;
let cycle = 0;

const WORDS_DONE = ["POW!", "BAM!", "WHAM!", "ZAP!", "KAPOW!", "BOOM!"];

import { getSettings, motionReduced } from "./settings";

function reduced(): boolean {
  return motionReduced();
}

export function initFx(): void {
  if (typeof window === "undefined") return;
  window.addEventListener(
    "pointerdown",
    (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
    },
    { capture: true, passive: true }
  );
  let raf = 0;
  const root = document.documentElement;
  const onScroll = () => {
    if (raf) return;
    raf = window.requestAnimationFrame(() => {
      raf = 0;
      root.style.setProperty("--sy", String(Math.min(240, window.scrollY || 0)));
    });
  };
  window.addEventListener("scroll", () => (reduced() ? undefined : onScroll()), { passive: true });
}

const STAR =
  "50,2 58,22 78,8 74,31 98,30 82,48 100,62 76,66 84,90 62,78 52,99 42,78 20,92 26,68 2,60 20,46 4,28 28,30 24,8 44,22";

export function burst(word?: string, opts?: { big?: boolean; center?: boolean; hue?: "gold" | "red" }): void {
  if (typeof document === "undefined") return;
  if (!getSettings().bursts) return;
  const w = word || WORDS_DONE[cycle++ % WORDS_DONE.length];
  const big = !!(opts && opts.big);
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let x = opts && opts.center ? vw / 2 : lastX;
  let y = opts && opts.center ? vh * 0.42 : lastY;
  const half = big ? 120 : 84;
  x = Math.max(half, Math.min(vw - half, x));
  y = Math.max(half + 30, Math.min(vh - half, y));
  const el = document.createElement("div");
  el.className = "fx-burst" + (big ? " big" : "") + (opts && opts.hue === "red" ? " red" : "") + (reduced() ? " calm" : "");
  el.style.left = x + "px";
  el.style.top = y + "px";
  el.style.setProperty("--tilt", (Math.random() * 14 - 7).toFixed(1) + "deg");
  el.setAttribute("aria-hidden", "true");
  el.innerHTML =
    '<svg viewBox="0 0 102 102" class="fx-star"><polygon points="' +
    STAR +
    '" /></svg><span class="fx-word">' +
    w.replace(/[<>&]/g, "") +
    "</span>";
  document.body.appendChild(el);
  window.setTimeout(() => el.remove(), big ? 1500 : 1000);
}

export const FX_CSS = `
.fx-burst {
  position: fixed; z-index: 120; pointer-events: none;
  width: 168px; height: 168px; margin: -84px 0 0 -84px;
  display: flex; align-items: center; justify-content: center;
  animation: fx-pop 980ms cubic-bezier(.2,1.5,.4,1) forwards;
  will-change: transform, opacity;
}
.fx-burst.big { width: 240px; height: 240px; margin: -120px 0 0 -120px; animation-duration: 1450ms; }
.fx-star { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(5px 6px 0 rgba(0,0,0,.75)); }
.fx-star polygon { fill: #FFD23F; stroke: #0a0103; stroke-width: 3.4; stroke-linejoin: round; }
.fx-burst.red .fx-star polygon { fill: #FF3B3B; }
.fx-word {
  position: relative;
  font-family: "Bangers", "Oswald", Impact, sans-serif;
  font-size: 34px; letter-spacing: .05em; line-height: 1;
  color: #E10600; -webkit-text-stroke: 1.2px #0a0103;
  text-shadow: 2px 2px 0 #fff4c2;
  transform: rotate(var(--tilt, -4deg));
  text-align: center; padding: 0 14px; white-space: nowrap;
}
.fx-burst.red .fx-word { color: #fff; text-shadow: 2px 2px 0 #7a0a1c; }
.fx-burst.big .fx-word { font-size: 46px; }
@keyframes fx-pop {
  0% { opacity: 0; transform: scale(.15) rotate(-14deg); }
  22% { opacity: 1; transform: scale(1.22) rotate(5deg); }
  38% { transform: scale(.94) rotate(-2deg); }
  52% { transform: scale(1.04) rotate(1deg); }
  78% { opacity: 1; transform: scale(1) translateY(-6px); }
  100% { opacity: 0; transform: scale(1.08) translateY(-26px); }
}
.fx-burst.calm { animation: fx-calm 900ms linear forwards; }
@keyframes fx-calm { 0% { opacity: 0; } 20% { opacity: 1; } 80% { opacity: 1; } 100% { opacity: 0; } }
`;
