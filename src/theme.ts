/* Visual theme only. No behavior or storage changes.
   Original motifs inspired by comic/adventure energy: no official
   characters, logos, or trademarked names appear on screen. */

export const THEME_CSS = `
@font-face { font-family: "Oswald"; font-style: normal; font-weight: 400; font-display: swap; src: url("./fonts/oswald-400.woff2") format("woff2"); }
@font-face { font-family: "Oswald"; font-style: normal; font-weight: 600; font-display: swap; src: url("./fonts/oswald-600.woff2") format("woff2"); }
@font-face { font-family: "Oswald"; font-style: normal; font-weight: 700; font-display: swap; src: url("./fonts/oswald-700.woff2") format("woff2"); }
@font-face { font-family: "Bangers"; font-style: normal; font-weight: 400; font-display: swap; src: url("./fonts/bangers-400.woff2") format("woff2"); }

:root {
  --bg: #12040a;
  --bg-elev: #1d0810;
  --card: #1f0910;
  --card-2: #34111b;
  --line: rgba(255, 255, 255, .1);
  --line-strong: rgba(255, 120, 110, .32);
  --text: #FFF7F3;
  --text-2: #E2C6C3;
  --text-3: #A98583;
  --red: #FF3B3B;
  --crimson: #C41E3A;
  --accent: #E10600;
  --gold: #FFC83D;
  --ink: #0a0103;
  --deep: #B3061B;
  --green: #3DCF7A;
  --shadow: 0 18px 44px rgba(40, 0, 8, .5);
  --font-display: "Oswald", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-impact: "Bangers", "Oswald", Impact, sans-serif;
  --dots: radial-gradient(rgba(255, 90, 80, .17) 1.1px, transparent 1.6px);
  --web: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 300%22%3E%3Cg fill=%22none%22 stroke=%22%23fff%22 stroke-width=%221.8%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M300 0L300.0 480.0%22/%3E%3Cpath d=%22M300 0L175.8 463.6%22/%3E%3Cpath d=%22M300 0L60.0 415.7%22/%3E%3Cpath d=%22M300 0L-39.4 339.4%22/%3E%3Cpath d=%22M300 0L-115.7 240.0%22/%3E%3Cpath d=%22M300 0L-163.6 124.2%22/%3E%3Cpath d=%22M300 0L-180.0 0.0%22/%3E%3Cpath d=%22M300.0 40.0Q295.8 31.7 289.6 38.6Q287.8 29.6 280.0 34.6Q280.5 25.4 271.7 28.3Q274.6 19.5 265.4 20.0Q270.4 12.2 261.4 10.4Q268.3 4.2 260.0 0.0%22/%3E%3Cpath d=%22M300.0 80.0Q291.6 63.5 279.3 77.3Q275.5 59.1 260.0 69.3Q261.0 50.8 243.4 56.6Q249.2 39.0 230.7 40.0Q240.9 24.5 222.7 20.7Q236.5 8.4 220.0 0.0%22/%3E%3Cpath d=%22M300.0 125.0Q286.9 99.1 267.6 120.7Q261.7 92.4 237.5 108.3Q239.1 79.3 211.6 88.4Q220.7 60.9 191.7 62.5Q207.6 38.3 179.3 32.4Q200.9 13.1 175.0 0.0%22/%3E%3Cpath d=%22M300.0 175.0Q281.7 138.8 254.7 169.0Q246.4 129.3 212.5 151.6Q214.8 111.1 176.3 123.7Q188.9 85.2 148.4 87.5Q170.7 53.6 131.0 45.3Q161.2 18.3 125.0 0.0%22/%3E%3Cpath d=%22M300.0 230.0Q276.0 182.4 240.5 222.2Q229.6 170.0 185.0 199.2Q188.0 146.0 137.4 162.6Q154.0 112.0 100.8 115.0Q130.0 70.4 77.8 59.5Q117.6 24.0 70.0 0.0%22/%3E%3C/g%3E%3C/svg%3E");
  --paper: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.8%22 numOctaves=%222%22 seed=%224%22/%3E%3CfeColorMatrix values=%220 0 0 0 .35  0 0 0 0 .2  0 0 0 0 .08  0 0 0 .32 0%22/%3E%3C/filter%3E%3Crect width=%22200%22 height=%22200%22 filter=%22url%28%23n%29%22/%3E%3C/svg%3E");
}

html, body, #root { background: var(--bg); color: var(--text); }
body {
  background-image:
    radial-gradient(130% 62% at 50% -8%, rgba(225, 6, 0, .5), transparent 66%),
    radial-gradient(90% 50% at 105% 105%, rgba(225, 6, 0, .22), transparent 55%),
    var(--dots);
  background-size: auto, auto, 11px 11px;
  background-repeat: no-repeat, no-repeat, repeat;
}

/* ---------- global feel: punchy press (squash + stretch) ---------- */
button:not(:disabled):active { scale: .955 .9; }
button { transition: scale 260ms var(--spring); }
.pressable { transition: scale 260ms var(--spring), transform 280ms var(--spring), box-shadow 220ms var(--ease), background 280ms var(--ease), border-color 280ms var(--ease); }
.pressable:active { transform: none; }
.hero:active, .tile:active { scale: .965 .94; }

/* entrance: hero-landing, staggered */
@keyframes land {
  0% { opacity: 0; transform: translateY(-64px) scale(1.14, .9); }
  55% { opacity: 1; transform: translateY(5px) scale(1.03, .95); }
  78% { transform: translateY(-3px) scale(.995, 1.02); }
  100% { opacity: 1; transform: none; }
}
@keyframes hdr-in { from { opacity: 0; transform: translateY(-26px); } to { opacity: 1; transform: none; } }
@keyframes slam { 0% { opacity: 0; transform: scale(2.2) rotate(-6deg); } 55% { opacity: 1; transform: scale(.92) rotate(-1deg); } 100% { opacity: 1; transform: none; } }
@keyframes scr-in { from { opacity: 0; transform: translateY(46px) scale(.97); } to { opacity: 1; transform: none; } }
@keyframes rise { from { opacity: 0; transform: translateY(26px) scale(.97); } to { opacity: 1; transform: none; } }
.header { animation: hdr-in 520ms var(--ease) backwards; }
.title { animation: slam 560ms cubic-bezier(.2,1.3,.4,1) 140ms backwards; }
.yt-bar { animation: land 640ms var(--spring) 120ms backwards; }
.hero { animation: land 680ms var(--spring) 200ms backwards; }
.tile { animation: land 640ms var(--spring) backwards; }
.tile:nth-child(1) { animation-delay: 300ms; }
.tile:nth-child(2) { animation-delay: 370ms; }
.tile:nth-child(3) { animation-delay: 440ms; }
.tile:nth-child(4) { animation-delay: 510ms; }
.fd-screen, .wk-screen, .cal-screen, .yt-screen { animation: scr-in 460ms var(--spring) !important; }
.yt-scroll > *, .fd-scroll > *, .wk-scroll > * { animation: rise 520ms var(--spring) backwards; }
.yt-scroll > *:nth-child(2), .fd-scroll > *:nth-child(2), .wk-scroll > *:nth-child(2) { animation-delay: 90ms; }
.yt-scroll > *:nth-child(3), .fd-scroll > *:nth-child(3), .wk-scroll > *:nth-child(3) { animation-delay: 160ms; }
.yt-scroll > *:nth-child(4), .fd-scroll > *:nth-child(4), .wk-scroll > *:nth-child(4) { animation-delay: 230ms; }
.yt-scroll > *:nth-child(n+5), .fd-scroll > *:nth-child(n+5), .wk-scroll > *:nth-child(n+5) { animation-delay: 300ms; }

/* ---------- hero banner header ---------- */
.header {
  position: relative; isolation: isolate;
  margin: calc(-18px - env(safe-area-inset-top, 0px)) -20px 26px;
  padding: calc(env(safe-area-inset-top, 0px) + 22px) 22px 40px;
  background:
    linear-gradient(176.8deg, transparent calc(100% - 29px), var(--gold) calc(100% - 29px), var(--gold) calc(100% - 22px), transparent calc(100% - 22px)),
    repeating-conic-gradient(from 168deg at 100% -6%, rgba(255,255,255,.1) 0 2.4deg, transparent 2.4deg 9deg),
    linear-gradient(125deg, #ff4631 0%, #db0b22 40%, #7d0a1d 100%);
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 22px), 0 100%);
}
.header::before {
  content: ""; position: absolute; z-index: -1; top: 0; right: 0; width: 290px; height: 290px;
  background: var(--web) right top / 100% 100% no-repeat;
  opacity: .5; pointer-events: none;
  transform: translateY(calc(var(--sy, 0) * .2px));
}
.header::after {
  content: ""; position: absolute; z-index: -1; inset: 0; pointer-events: none;
  background: radial-gradient(rgba(60, 0, 12, .42) 1.4px, transparent 1.9px) 0 0 / 8px 8px;
  -webkit-mask-image: linear-gradient(35deg, #000 0%, rgba(0,0,0,.2) 46%, transparent 62%);
  mask-image: linear-gradient(35deg, #000 0%, rgba(0,0,0,.2) 46%, transparent 62%);
}
.kicker {
  font-family: var(--font-display); font-weight: 700; font-size: 12px; letter-spacing: .26em;
  color: rgba(255, 255, 255, .9); text-shadow: 1px 1px 0 rgba(0,0,0,.35);
}
.title {
  font-family: var(--font-impact); font-weight: 400; font-size: 64px; line-height: .92;
  letter-spacing: .035em; text-transform: uppercase; color: #fff;
  text-shadow: 3px 3px 0 var(--ink), 5px 6px 0 rgba(0,0,0,.3);
  -webkit-text-stroke: 1.5px var(--ink); paint-order: stroke fill;
  rotate: -2deg; transform-origin: left bottom;
}
.date {
  grid-column: 1 / -1; white-space: nowrap;
  display: inline-block; justify-self: start; margin: 12px 0 0 4px; padding: 3px 14px 3px 12px;
  background: var(--ink); color: var(--gold);
  font-family: var(--font-display); font-weight: 600; font-size: 13px; letter-spacing: .14em; text-transform: uppercase;
  transform: skew(-10deg); box-shadow: 3px 3px 0 rgba(0,0,0,.35);
}
.icon-btn {
  background: var(--ink); border: 2px solid var(--ink); color: var(--gold);
  box-shadow: 3px 4px 0 rgba(0,0,0,.4); border-radius: 14px;
}
.icon-btn:active { background: #1d0810; }
.earn-chip {
  background: var(--ink); border: 2px solid var(--ink);
  box-shadow: 3px 4px 0 rgba(0,0,0,.4);
}
.earn-k { font-family: var(--font-display); letter-spacing: .12em; color: #d9c0bd; }
.earn-amt { font-family: var(--font-impact); letter-spacing: .05em; }
.back-day { border: 3px solid var(--ink); box-shadow: 4px 5px 0 var(--deep); background: var(--card-2); }

/* ---------- comic-panel cards ---------- */
.hero, .tile {
  border: 3px solid var(--ink);
  background: linear-gradient(155deg, #3b101a 0%, #240a12 55%, #190710 100%);
  box-shadow: 5px 6px 0 var(--deep), inset 0 0 0 1.5px rgba(255,255,255,.1);
  --acc: #FF3B3B; --acc-soft: rgba(255,59,59,.2);
}
.hero.done, .tile.done { border-color: var(--ink); }
.hero > *, .tile > * { position: relative; z-index: 2; }
.hero::before, .tile::before {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: repeating-conic-gradient(from 188deg at 108% 108%, var(--acc-soft) 0 2.4deg, transparent 2.4deg 8.5deg);
  -webkit-mask-image: radial-gradient(circle at 108% 108%, #000 0%, rgba(0,0,0,.5) 45%, transparent 82%);
  mask-image: radial-gradient(circle at 108% 108%, #000 0%, rgba(0,0,0,.5) 45%, transparent 82%);
}
.hero::after, .tile::after {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: radial-gradient(rgba(255,255,255,.1) 1px, transparent 1.4px) 0 0 / 8px 8px;
  -webkit-mask-image: linear-gradient(200deg, #000 0%, transparent 45%);
  mask-image: linear-gradient(200deg, #000 0%, transparent 45%);
}
.tile:nth-child(odd) { rotate: -.7deg; }
.tile:nth-child(even) { rotate: .7deg; }
.hero { min-height: 214px; rotate: -.3deg; }
.hero-glow { display: none; }
.hero-name {
  font-family: var(--font-impact); font-weight: 400; font-size: 46px; line-height: .95; letter-spacing: .04em;
  text-transform: uppercase; color: #fff; text-shadow: 3px 3px 0 var(--ink);
}
.focus {
  display: inline-block; margin: 0 0 8px; padding: 2px 10px; background: var(--gold); color: var(--ink);
  font-family: var(--font-display); font-weight: 700; font-size: 11px; letter-spacing: .16em; transform: skew(-9deg);
}
.hero-sub { font-family: var(--font-display); font-weight: 600; letter-spacing: .06em; text-transform: uppercase; font-size: 13px; color: var(--text-2); }
.tile-name {
  font-family: var(--font-display); font-weight: 700; font-size: 20px; letter-spacing: .05em; text-transform: uppercase;
  text-shadow: 2px 2px 0 var(--ink);
}
.prog { font-family: var(--font-display); font-weight: 600; letter-spacing: .06em; color: var(--text-2); }
.tile-well, .hero-well { border: 2.5px solid var(--ink); box-shadow: 2px 3px 0 var(--ink); }
.bar { height: 10px; background: rgba(0,0,0,.45); border: 2px solid var(--ink); }

/* ---------- floating controls: reserved space, never over a card ---------- */
.app { padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 132px); }
.app::after {
  content: ""; position: fixed; left: 0; right: 0; bottom: 0; z-index: 29; pointer-events: none;
  height: calc(env(safe-area-inset-bottom, 0px) + 92px); max-width: 430px; margin: 0 auto;
  background: linear-gradient(180deg, rgba(18,4,10,0) 0, rgba(18,4,10,.93) 30px, #12040a 46px);
  border-bottom: 0;
}
.fab {
  background: linear-gradient(160deg, #FFE07A, #FFB800); color: var(--ink);
  border: 3px solid var(--ink); box-shadow: 3px 4px 0 var(--deep);
}
.extras-fab {
  background: linear-gradient(160deg, #ff5445, #c5081c); color: #fff;
  border: 3px solid var(--ink); box-shadow: 3px 4px 0 #5e0614;
  overflow: visible;
}
.extras-fab.open, .extras-fab:active { background: linear-gradient(160deg, #ff7a5c, #e10600); box-shadow: 1px 2px 0 #5e0614; }
.extras-menu { background: #1d0810; border: 3px solid var(--ink); box-shadow: 5px 6px 0 var(--deep); }
.extras-head { color: var(--gold); font-family: var(--font-display); letter-spacing: .16em; }
.badge { background: var(--gold); color: var(--ink); border-color: var(--ink); }

/* ---------- sheets ---------- */
.sheet { background: #1d0810; border: 3px solid var(--ink); border-bottom: none; box-shadow: 0 -5px 0 var(--deep), 0 -16px 50px rgba(40, 0, 8, .55); }
.sheet::before {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 7px; border-radius: 25px 25px 0 0; pointer-events: none;
  background: repeating-linear-gradient(135deg, #E10600 0 11px, #7d0a1d 11px 22px);
}
.sheet .handle { margin-top: 8px; background: rgba(255,255,255,.3); }
.sheet-title { font-family: var(--font-impact); font-weight: 400; font-size: 28px; letter-spacing: .05em; text-transform: uppercase; text-shadow: 2px 2px 0 var(--ink); }
.sheet-close { background: var(--ink); color: #fff; border: 2px solid var(--ink); box-shadow: 2px 3px 0 var(--deep); font-family: var(--font-display); text-transform: uppercase; letter-spacing: .08em; font-size: 13px; }
.row { border: 2.5px solid var(--ink); box-shadow: 3px 4px 0 rgba(179,6,27,.6); background: #2a0d15; }
.row.done { background: #3a1019; }
.row-label { font-family: var(--font-display); font-weight: 600; letter-spacing: .04em; }

/* ---------- punchy primary buttons ---------- */
.primary-btn, .spend-btn, .cal-go, .fd-go, .wk-go, .yt-go, .confirm-yes {
  background: linear-gradient(180deg, #ff5a49 0%, #d90a20 100%); color: #fff;
  border: 3px solid var(--ink); box-shadow: 0 5px 0 var(--ink), 0 0 22px rgba(225, 6, 0, .35);
  font-family: var(--font-display); font-weight: 700; text-transform: uppercase; letter-spacing: .1em;
  text-shadow: 1px 2px 0 rgba(0,0,0,.4);
}
.primary-btn:active, .spend-btn:active, .cal-go:active, .fd-go:active, .wk-go:active, .yt-go:active, .confirm-yes:active, .add-btn:active { translate: 0 4px; box-shadow: 0 1px 0 var(--ink); transform: none; }
.add-btn { background: linear-gradient(180deg, #FFE07A, #FFB800); color: var(--ink); border: 3px solid var(--ink); box-shadow: 0 4px 0 var(--ink); font-family: var(--font-display); text-transform: uppercase; letter-spacing: .08em; }
.wk-go:disabled, .yt-go:disabled, .fd-go:disabled, .cal-go:disabled, .primary-btn:disabled { background: #2a1219; color: var(--text-3); box-shadow: 0 3px 0 var(--ink); text-shadow: none; translate: none; }
.yt-go.sure { background: linear-gradient(180deg, #FFE07A, #FFB800); color: var(--ink); text-shadow: none; }
.field, .cal-field, .composer input { background: #170509; border: 2.5px solid var(--ink); box-shadow: inset 0 2px 0 rgba(255,255,255,.05); }
.field:focus, .cal-field:focus, .composer input:focus { border-color: var(--gold); }

/* ---------- full-screen tops: red banners ---------- */
.fd-screen, .wk-screen, .cal-screen, .yt-screen {
  padding-top: 0;
  background-color: var(--bg);
  background-image: radial-gradient(130% 40% at 50% -6%, rgba(225, 6, 0, .3), transparent 60%), var(--dots);
  background-size: auto, 11px 11px;
}
.fd-top, .wk-top, .cal-top, .yt-top {
  position: relative; isolation: isolate; overflow: hidden; margin-bottom: 12px;
  padding-top: calc(env(safe-area-inset-top, 0px) + 14px); padding-bottom: 20px;
  background:
    linear-gradient(177.4deg, transparent calc(100% - 15px), var(--gold) calc(100% - 15px), var(--gold) calc(100% - 11px), transparent calc(100% - 11px)),
    repeating-conic-gradient(from 168deg at 100% -10%, rgba(255,255,255,.1) 0 2.4deg, transparent 2.4deg 9deg),
    linear-gradient(125deg, #ff4631 0%, #db0b22 45%, #7d0a1d 100%);
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 11px), 0 100%);
}
.fd-top::before, .wk-top::before, .cal-top::before, .yt-top::before {
  content: ""; position: absolute; z-index: -1; top: 0; right: 0; width: 200px; height: 200px;
  background: var(--web) right top / 100% 100% no-repeat; opacity: .45; pointer-events: none;
}
.fd-top-mid h2, .wk-top-mid h2, .cal-top-mid h2, .yt-top-mid h2, .cal-title {
  font-family: var(--font-impact); font-weight: 400; font-size: 32px; letter-spacing: .05em; text-transform: uppercase; line-height: 1;
  color: #fff; text-shadow: 2px 3px 0 var(--ink); -webkit-text-stroke: 1px var(--ink); paint-order: stroke fill;
}
.fd-top-mid p, .wk-top-mid p, .cal-top-mid p, .yt-top-mid p { color: rgba(255,255,255,.88); font-family: var(--font-display); font-weight: 600; letter-spacing: .14em; text-transform: uppercase; font-size: 11px; }
.fd-back, .wk-back, .yt-back, .cal-back, .cal-reset {
  background: var(--ink); color: #fff; border: 2px solid var(--ink); box-shadow: 2px 3px 0 rgba(0,0,0,.4);
  font-family: var(--font-display); font-weight: 600; text-transform: uppercase; letter-spacing: .08em; font-size: 13px;
}
.wk-progress { background: rgba(0,0,0,.5); border: 2px solid var(--ink); height: 10px; }
.wk-progress span { background: linear-gradient(90deg, #FFC83D, #FF6A3D); }

/* panels on feature screens */
.wk-card, .fd-hero, .fd-slot, .cal-card, .stat, .led, .fd-item, .fd-preset, .wk-hist-item, .wk-stat {
  border: 2.5px solid var(--ink);
  background: linear-gradient(155deg, #34101a 0%, #220a12 100%);
  box-shadow: 4px 5px 0 rgba(179, 6, 27, .75);
}
.fd-hero { background: linear-gradient(155deg, #4a1220 0%, #260a13 100%); }
.fd-slot, .fd-item, .fd-preset, .wk-hist-item { box-shadow: 3px 4px 0 rgba(179, 6, 27, .6); }
.cal-row.cur .cal-card { box-shadow: 4px 5px 0 var(--gold); }
.wk-card-title, .fd-slot-num, .fd-label, .cal-time, .wk-ss-label { font-family: var(--font-display); letter-spacing: .05em; }
.cal-seg, .wk-seg { border: 2.5px solid var(--ink); background: #170509; box-shadow: 2px 3px 0 var(--deep); }
.cal-seg button.on, .wk-seg button.on { background: linear-gradient(180deg, #ff5a49, #d90a20); color: #fff; }

/* ---------- Lock the Yart + flame power-up ---------- */
.yt-bar {
  position: relative; overflow: visible; border: 3px solid var(--ink); border-radius: 20px; padding: 10px 10px 10px 6px;
  background: linear-gradient(155deg, #3b101a 0%, #1f0810 100%);
  box-shadow: 5px 6px 0 var(--deep);
}
.yt-bar.on { background: linear-gradient(155deg, #6a1420 0%, #22091a 100%); box-shadow: 5px 6px 0 var(--gold); }
.yt-bar.off { border-color: var(--ink); box-shadow: 5px 6px 0 #5e0614; }
.yt-ico { width: 56px; height: 62px; background: none; border-radius: 0; color: inherit; }
.yt-bar.off .yt-ico { background: none; }
.yt-copy b { font-family: var(--font-display); font-weight: 700; font-size: 17px; letter-spacing: .08em; text-transform: uppercase; text-shadow: 2px 2px 0 var(--ink); }
.yt-copy em { font-family: var(--font-display); font-weight: 600; font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #f0cbc8; }
.yt-toggles button {
  height: 42px; border: 2.5px solid var(--ink); border-radius: 12px; background: #2f1019; color: #f1d7d4; box-shadow: 0 4px 0 var(--ink);
  font-family: var(--font-display); font-weight: 700; font-size: 13px; letter-spacing: .1em; text-transform: uppercase;
}
.yt-toggles button.on { background: linear-gradient(180deg, #FFE07A, #FFB800); color: var(--ink); border-color: var(--ink); }
.yt-toggles button.off { background: linear-gradient(180deg, #ff5a49, #c5081c); color: #fff; border-color: var(--ink); }
.yt-toggles button:active { translate: 0 3px; box-shadow: 0 1px 0 var(--ink); transform: none; }
.yt-toggles.slim button { height: 34px; font-size: 12px; box-shadow: 0 3px 0 var(--ink); }

.yt-flame { position: relative; display: inline-flex; align-items: center; justify-content: center; transform-origin: 50% 92%;
  filter: drop-shadow(0 0 calc(var(--fs, .5) * 11px) var(--fa, #f60)) drop-shadow(0 3px 0 rgba(0,0,0,.45));
  animation: flame-flick 1.25s ease-in-out infinite alternate; }
.yt-flame.t0 { animation: none; filter: drop-shadow(0 3px 0 rgba(0,0,0,.45)); }
.yt-flame.t4, .yt-flame.t5 { animation-duration: .8s; }
.yt-flame-core { transform-origin: 50% 90%; animation: core-flick .7s ease-in-out infinite alternate; }
@keyframes flame-flick { 0% { transform: scale(1, 1) rotate(-1.5deg); } 50% { transform: scale(1.05, .97) rotate(1.2deg); } 100% { transform: scale(.97, 1.06) rotate(-.6deg); } }
@keyframes core-flick { from { transform: scale(1); } to { transform: scale(.92, 1.06); } }
.yt-flame-n {
  position: absolute; left: 0; right: 0; bottom: 15%; text-align: center; line-height: 1;
  font-family: var(--font-impact); font-weight: 400; font-size: calc(var(--sz, 44px) * .46); color: #fff; letter-spacing: .02em;
  -webkit-text-stroke: calc(var(--sz, 44px) * .07) var(--ink); paint-order: stroke fill; text-shadow: 0 2px 0 var(--ink);
}
.yt-spark { position: absolute; width: 6px; height: 6px; background: var(--fa); border: 1.5px solid var(--ink); transform: rotate(45deg); opacity: 0; animation: spark-up 1.7s ease-out infinite; }
.yt-spark.s1 { left: 6%; bottom: 40%; }
.yt-spark.s2 { right: 4%; bottom: 52%; animation-delay: .6s; }
.yt-spark.s3 { left: 40%; bottom: 80%; animation-delay: 1.1s; width: 7px; height: 7px; }
@keyframes spark-up { 0% { opacity: 0; transform: translateY(6px) rotate(45deg) scale(.6); } 20% { opacity: 1; } 100% { opacity: 0; transform: translateY(-34px) rotate(45deg) scale(1); } }

/* achievements: manga captions + bounty posters */
.yt-sec {
  display: inline-block; margin: 24px 4px 12px; padding: 2px 14px 3px 12px; background: var(--gold); color: var(--ink);
  font-family: var(--font-impact); font-size: 22px; letter-spacing: .08em; text-transform: uppercase;
  border: 2.5px solid var(--ink); box-shadow: 3px 3px 0 var(--deep); transform: skew(-8deg);
}
.yt-sec-note { color: var(--text-2); }
.yt-hero { background: none; border: 0; box-shadow: none; padding: 6px 0 0; }
.yt-poster-wrap { filter: drop-shadow(5px 7px 0 var(--ink)); animation: land 700ms var(--spring) 140ms backwards; }
.yt-poster, .yt-ach {
  position: relative; color: #3a1f10;
  background:
    var(--paper),
    radial-gradient(130% 110% at 50% 40%, #f7e8bd 0%, #edd49b 58%, #cf9f58 100%);
  box-shadow: inset 0 0 34px rgba(120, 66, 16, .55);
}
.yt-poster {
  padding: 22px 16px 28px; text-align: center; border: 3px solid #5b3418;
  clip-path: polygon(0 0, 100% 0, 100% 96.5%, 94% 99%, 88% 96.5%, 82% 99%, 76% 96.5%, 70% 99%, 64% 96.5%, 58% 99%, 52% 96.5%, 46% 99%, 40% 96.5%, 34% 99%, 28% 96.5%, 22% 99%, 16% 96.5%, 10% 99%, 4% 96.5%, 0 99%);
  rotate: -1deg;
}
.yt-nail { position: absolute; top: 9px; width: 11px; height: 11px; border-radius: 50%; z-index: 2; background: radial-gradient(circle at 35% 30%, #f1f1f1, #5b5b5b); box-shadow: 1px 2px 0 rgba(0,0,0,.45); }
.yt-nail.l { left: 12px; } .yt-nail.r { right: 12px; }
.yt-poster-k { margin: 0; font-family: var(--font-impact); font-size: 68px; line-height: .9; letter-spacing: .14em; color: #3a1f10; text-indent: .14em; }
.yt-poster-s { margin: 4px 0 10px; font-family: var(--font-display); font-weight: 700; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; color: #6b4524; }
.yt-poster-mid { display: flex; align-items: center; justify-content: center; gap: 18px; margin: 4px 0 6px; padding: 10px 8px; border: 2.5px solid #5b3418; background: rgba(255, 240, 200, .45); }
.yt-poster-nums { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; text-align: center; }
.yt-poster-nums b { display: block; font-family: var(--font-impact); font-weight: 400; font-size: 52px; line-height: 1; letter-spacing: .04em; color: #a30f22; text-shadow: 2px 2px 0 rgba(58,31,16,.25); }
.yt-poster-nums span { display: block; font-family: var(--font-display); font-weight: 700; font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: #6b4524; }
.yt-poster-bounty { margin: 10px 0 0; font-family: var(--font-impact); font-size: 52px; line-height: 1; letter-spacing: .06em; color: #3a1f10; }
.yt-poster-bounty small { display: block; font-family: var(--font-display); font-weight: 700; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; color: #8b1020; margin-bottom: 2px; }
.yt-poster-rec { margin: 6px 0 0; font-family: var(--font-display); font-weight: 600; font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: #6b4524; }
.yt-hero-sub { color: var(--text-2); margin-top: 16px; }

.yt-ach { border: 3px solid #5b3418; border-radius: 6px; padding: 26px 14px 16px; margin-bottom: 16px; box-shadow: inset 0 0 34px rgba(120,66,16,.55), 5px 7px 0 var(--ink); rotate: .6deg; animation: rise 560ms var(--spring) backwards; }
.yt-ach.open { border-color: #b8862b; box-shadow: inset 0 0 34px rgba(120,66,16,.45), 0 0 0 3px var(--gold), 5px 7px 0 var(--ink), 0 0 30px rgba(255,200,61,.4); }
.yt-ach-top { position: absolute; top: -14px; left: 50%; transform: translateX(-50%) skew(-8deg); }
.yt-wanted { display: inline-block; padding: 2px 16px; background: var(--deep); color: #fff; border: 2.5px solid var(--ink); box-shadow: 3px 3px 0 var(--ink); font-family: var(--font-impact); font-size: 20px; letter-spacing: .14em; }
.yt-ach.open .yt-wanted { background: var(--gold); color: var(--ink); }
.yt-ach .yt-nail { top: 8px; }
.yt-ach-h { align-items: center; gap: 12px; justify-content: flex-start; }
.yt-emblem { width: 66px; height: 66px; flex-shrink: 0; filter: drop-shadow(2px 3px 0 rgba(58,31,16,.5)); }
.yt-ach-h h3 { font-family: var(--font-display); font-weight: 700; font-size: 18px; text-transform: uppercase; letter-spacing: .04em; color: #3a1f10; }
.yt-ach-h p { color: #5a3a1e; font-weight: 500; }
.yt-bounty-row { display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 6px 10px; border-top: 2px dashed #8b5e2b; border-bottom: 2px dashed #8b5e2b; }
.yt-bounty-row > span:first-child { font-family: var(--font-display); font-weight: 700; font-size: 11px; letter-spacing: .24em; text-transform: uppercase; color: #8b1020; }
.yt-bounty-row b { flex: 1; font-family: var(--font-impact); font-weight: 400; font-size: 32px; letter-spacing: .06em; color: #3a1f10; line-height: 1.05; }
.yt-ach .yt-badge { background: var(--ink); color: #f2d58a; border: 0; font-family: var(--font-display); }
.yt-ach .yt-badge.ok { background: var(--deep); color: #fff; }
.yt-ach .yt-prog-top span { color: #6b4524; font-weight: 700; }
.yt-ach .yt-prog-top b { color: #3a1f10; font-family: var(--font-display); }
.yt-ach .yt-prog-note { color: #6b4524; font-weight: 600; }
.yt-prog-bar { border: 2.5px solid var(--ink); height: 14px; background: rgba(58,31,16,.2); }
.yt-prog-bar span { background: repeating-linear-gradient(135deg, #E10600 0 8px, #b3061b 8px 16px); }
.yt-prog-bar.trail { position: relative; height: 26px; margin: 4px 7px 0; overflow: visible; border: 0; background: none; }
.yt-prog-bar.trail::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 0; border-top: 3px dashed #8b5e2b; transform: translateY(-50%); }
.yt-prog-bar.trail > span { display: none; }
.yt-stop { position: absolute; top: 50%; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: #efdcaa; border: 2.5px solid #5b3418; font-style: normal; }
.yt-stop.on { background: #E10600; border-color: var(--ink); box-shadow: 0 0 0 2px rgba(225,6,0,.25); }
.yt-stop.end { width: 26px; height: 26px; margin: -13px 0 0 -13px; border-radius: 6px; background: var(--gold); border-color: var(--ink); color: #a30f22; font-family: var(--font-impact); font-size: 18px; line-height: 21px; text-align: center; transform: rotate(8deg); }
.yt-hrow { border: 2.5px solid var(--ink); background: linear-gradient(155deg, #34101a, #220a12); box-shadow: 3px 4px 0 rgba(179, 6, 27, .6); }
.yt-hrow.on { box-shadow: 3px 4px 0 var(--gold); }
.yt-hday b { font-family: var(--font-display); letter-spacing: .05em; text-transform: uppercase; }
.yt-top-r { min-width: 62px; }

/* ---------- calendar chrome ---------- */
.cal-row.cur .cal-card, .cal-now-t, .cal-now-line span, .cal-row.cur .cal-time { color: var(--gold); }

/* calendar toolbar (list only) */
.cal-bar { display: flex; align-items: center; gap: 10px; margin: 6px 16px 8px; flex-shrink: 0; }
.cal-bar .cal-seg { flex: 1; margin: 0; }
.cal-seg button { position: relative; font-family: var(--font-display); font-weight: 700; text-transform: uppercase; letter-spacing: .1em; font-size: 13px; color: #d9c0bd; }
.cal-today-dot { position: absolute; top: 5px; right: 9px; width: 7px; height: 7px; border-radius: 50%; background: var(--gold); border: 1.5px solid var(--ink); }
.cal-yart { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; height: 42px; padding: 0 12px; border-radius: 12px; background: var(--ink); border: 2.5px solid var(--gold); color: var(--gold); box-shadow: 2px 3px 0 var(--deep); }
.cal-yart b { color: #fff; font-family: var(--font-impact); font-weight: 400; font-size: 20px; letter-spacing: .04em; line-height: 1; }
.cal-yart:active { transform: scale(.94); }
.cal-addpill { display: inline-flex; align-items: center; gap: 5px; height: 36px; padding: 0 12px 0 9px; border-radius: 12px; background: linear-gradient(180deg, #FFE07A, #FFB800); color: var(--ink); border: 2.5px solid var(--ink); box-shadow: 0 3px 0 var(--ink); font-family: var(--font-display); font-weight: 700; font-size: 13px; letter-spacing: .1em; text-transform: uppercase; }
.cal-addpill svg { width: 15px; height: 15px; }
.cal-addpill:active { translate: 0 2px; box-shadow: 0 1px 0 var(--ink); }

/* ---------- celebration ---------- */
.cele-overlay {
  background:
    radial-gradient(circle at 50% 42%, rgba(255, 70, 40, .42), transparent 46%),
    repeating-conic-gradient(from 0deg at 50% 44%, rgba(255,255,255,.1) 0 3deg, transparent 3deg 10deg),
    rgba(18, 2, 6, .86);
}
.cele-title {
  font-family: var(--font-impact); font-weight: 400; font-size: 72px; letter-spacing: .05em; line-height: .95; text-transform: uppercase; color: #FFD23F;
  text-shadow: 4px 4px 0 var(--ink), 7px 8px 0 #B3061B; -webkit-text-stroke: 2px var(--ink); paint-order: stroke fill; rotate: -3deg;
}
.cele-sub { font-family: var(--font-display); font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #fff; }
.cele-streak { font-family: var(--font-impact); font-size: 22px; letter-spacing: .1em; color: var(--gold); text-shadow: 2px 2px 0 var(--ink); }

/* ---------- toast ---------- */
.toast, .cal-toast, .fd-toast, .yt-toast {
  background: var(--gold); color: var(--ink); border: 3px solid var(--ink); box-shadow: 3px 4px 0 var(--deep);
  font-family: var(--font-display); font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .header::before { transform: none; }
  .yt-flame, .yt-flame-core, .yt-spark { animation: none !important; }
  .yt-spark { display: none; }
  button:not(:disabled):active { scale: .98; }
}

/* ---------- in-app "Reduce motion" setting (mirrors the OS preference) ---------- */
html.rm *, html.rm *::before, html.rm *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
html.rm .header::before { transform: none; }
html.rm .yt-flame, html.rm .yt-flame-core, html.rm .yt-spark { animation: none !important; }
html.rm .yt-spark { display: none; }

/* ---------- Lock the Yart: padlock button ---------- */
.yt-toggles button.yt-lockbtn { position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; gap: 8px; isolation: isolate; }
.yt-lk { position: relative; display: inline-flex; width: 22px; height: 24px; flex-shrink: 0; }
.yt-lk svg { overflow: visible; display: block; }
.yt-lk-sh { stroke: #c9a9a6; transform-box: fill-box; transform-origin: 100% 100%; transform: translateY(-3.5px) rotate(24deg); transition: transform 260ms cubic-bezier(.3,1.6,.5,1), stroke 200ms; }
.yt-lk-body { fill: #4a1822; stroke: #c9a9a6; transition: fill 200ms, stroke 200ms; }
.yt-lk-hole { stroke: #c9a9a6; }
.yt-lk-ring { position: absolute; left: 50%; top: 62%; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; border: 3px solid #fff3b0; opacity: 0; pointer-events: none; }
.yt-lk-t { position: relative; }
.yt-lk-shine { position: absolute; inset: -2px; z-index: -1; pointer-events: none; opacity: 0;
  background: linear-gradient(105deg, transparent 30%, rgba(255,255,255,.85) 46%, rgba(255,255,255,.1) 56%, transparent 70%); transform: translateX(-120%); }
.yt-lk-sp { position: absolute; left: 30%; top: 50%; width: 6px; height: 6px; margin: -3px; background: #FFF3B0; border: 1.5px solid #0a0103; rotate: 45deg; opacity: 0; pointer-events: none; }

/* locked: closed padlock, gold body, steady glow */
.yt-toggles button.yt-lockbtn.on { box-shadow: 0 4px 0 var(--ink), 0 0 18px rgba(255, 200, 61, .55), inset 0 0 0 2px rgba(255,255,255,.35); }
.yt-lockbtn.on .yt-lk-sh { stroke: #0a0103; transform: none; }
.yt-lockbtn.on .yt-lk-body { fill: #E10600; stroke: #0a0103; }
.yt-lockbtn.on .yt-lk-hole { stroke: #FFE27A; }
.yt-lockbtn.on .yt-lk-t { letter-spacing: .16em; }
.yt-bar.on .yt-toggles button.yt-lockbtn.on { animation: yt-lk-glow 2.6s ease-in-out infinite alternate; }
@keyframes yt-lk-glow { from { box-shadow: 0 4px 0 var(--ink), 0 0 10px rgba(255, 200, 61, .35), inset 0 0 0 2px rgba(255,255,255,.3); } to { box-shadow: 0 4px 0 var(--ink), 0 0 22px rgba(255, 200, 61, .75), inset 0 0 0 2px rgba(255,255,255,.45); } }

/* the snap: shackle slams shut, body thunks, ring + sparks + shine */
.yt-lockbtn.snap { animation: yt-lk-btn 520ms cubic-bezier(.2,1.4,.4,1) both, yt-lk-glow 2.6s ease-in-out 520ms infinite alternate !important; }
@keyframes yt-lk-btn { 0% { scale: 1; } 18% { scale: .9; } 45% { scale: 1.07; } 70% { scale: .98; } 100% { scale: 1; } }
.yt-lockbtn.snap .yt-lk-sh { animation: yt-lk-shut 420ms cubic-bezier(.5,0,.4,1.6) both; }
@keyframes yt-lk-shut { 0% { transform: translateY(-5px) rotate(24deg); } 45% { transform: translateY(-6px) rotate(0deg); } 70% { transform: translateY(1.6px); } 100% { transform: none; } }
.yt-lockbtn.snap .yt-lk { animation: yt-lk-thunk 520ms cubic-bezier(.2,1.6,.4,1) 180ms both; }
@keyframes yt-lk-thunk { 0% { transform: none; } 35% { transform: scale(1.35) rotate(-8deg); } 70% { transform: scale(.95) rotate(3deg); } 100% { transform: none; } }
.yt-lockbtn.snap .yt-lk-ring { animation: yt-lk-ring 620ms ease-out 230ms both; }
@keyframes yt-lk-ring { 0% { opacity: 1; transform: scale(.4); } 100% { opacity: 0; transform: scale(5.5); } }
.yt-lockbtn.snap .yt-lk-shine { animation: yt-lk-shine 700ms ease-out 260ms both; }
@keyframes yt-lk-shine { 0% { opacity: 1; transform: translateX(-120%); } 100% { opacity: 1; transform: translateX(120%); } }
.yt-lockbtn.snap .yt-lk-sp { animation: yt-lk-sp 640ms cubic-bezier(.2,.8,.3,1) 240ms both; }
.yt-lk-sp.a { --dx: -26px; --dy: -22px; } .yt-lk-sp.b { --dx: 30px; --dy: -20px; } .yt-lk-sp.c { --dx: -22px; --dy: 18px; } .yt-lk-sp.d { --dx: 34px; --dy: 16px; }
@keyframes yt-lk-sp { 0% { opacity: 1; transform: translate(0,0) scale(.4); } 70% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1.1); } }
.yt-lockbtn.snap .yt-lk-t { animation: yt-lk-word 520ms cubic-bezier(.2,1.5,.4,1) 200ms both; }
@keyframes yt-lk-word { 0% { opacity: .2; transform: translateX(-6px) scale(.8); } 100% { opacity: 1; transform: none; } }
html.rm .yt-lockbtn.snap, html.rm .yt-lockbtn.snap * { animation: none !important; }
@media (prefers-reduced-motion: reduce) { .yt-lockbtn.snap, .yt-lockbtn.snap * { animation: none !important; } }

/* === v30 Celestial Obsidian & Starlight Gold Re-Theme === */
:root {
  --bg: #070914 !important;
  --bg-elev: #0E1326 !important;
  --card: #11172D !important;
  --card-2: #18203D !important;
  --line: rgba(255, 255, 255, .1) !important;
  --line-strong: rgba(255, 214, 120, .32) !important;
  --text: #F7F5EE !important;
  --text-2: #B8C2DC !important;
  --text-3: #7A86A8 !important;
  --red: #F06464 !important;
  --crimson: #1E2848 !important;
  --accent: #FFD166 !important;
  --gold: #FFD166 !important;
  --ink: #070914 !important;
  --deep: #C98A1A !important;
  --green: #4ADE80 !important;
  --shadow: 0 18px 44px rgba(0, 0, 0, .55) !important;
  --font-display: "Oswald", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  --font-impact: "Oswald", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  --dots: none !important;
  --web: none !important;
}
html, body, #root {
  background: #070914 !important;
  background-image: none !important;
  color: #F7F5EE !important;
}
.app { padding: 0 !important; max-width: none !important; }
.app::after { display: none !important; content: none !important; }
button:not(:disabled):active { scale: .97 !important; }
.st-node:not(:disabled):active { scale: 1 !important; }
.sheet, .fd-screen, .wk-screen, .cal-screen, .yt-screen {
  background: #0B1022 !important;
  border-color: rgba(255, 214, 120, .2) !important;
  color: #F7F5EE !important;
}
.sheet-title, .fd-title, .wk-title, .cal-title, .yt-title {
  font-family: var(--font-display) !important;
  text-shadow: none !important;
  -webkit-text-stroke: 0 !important;
  color: #FFFDF7 !important;
}
.row, .fd-card, .wk-card, .cal-card, .yt-card {
  background: rgba(20, 28, 56, .78) !important;
  border-color: rgba(255, 255, 255, .1) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, .35) !important;
}
`;
