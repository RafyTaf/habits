/* Visual theme only. No behavior or storage changes.
   Original motifs inspired by comic/adventure energy — no official
   characters, logos, or trademarked names appear on screen. */

export const THEME_CSS = `
@font-face {
  font-family: "Oswald";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("./fonts/oswald-400.woff2") format("woff2");
}
@font-face {
  font-family: "Oswald";
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url("./fonts/oswald-600.woff2") format("woff2");
}
@font-face {
  font-family: "Oswald";
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url("./fonts/oswald-700.woff2") format("woff2");
}
@font-face {
  font-family: "Bangers";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("./fonts/bangers-400.woff2") format("woff2");
}

:root {
  --bg: #110609;
  --bg-elev: #1A0A0E;
  --card: #1E0C10;
  --card-2: #2A1216;
  --line: rgba(255, 72, 72, .13);
  --line-strong: rgba(255, 92, 92, .26);
  --text: #F8F1F1;
  --text-2: #C9B4B4;
  --text-3: #8E7373;
  --red: #FF3B3B;
  --crimson: #C41E3A;
  --accent: #E10600;
  --gold: #E8C87A;
  --green: #3DCF7A;
  --shadow: 0 18px 44px rgba(40, 0, 8, .5);
  --font-display: "Oswald", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-impact: "Bangers", "Oswald", sans-serif;
}

html, body, #root { background: var(--bg); color: var(--text); }
body {
  background-image:
    radial-gradient(120% 80% at 50% -10%, rgba(193, 30, 58, .28), transparent 55%),
    radial-gradient(90% 60% at 110% 110%, rgba(225, 6, 0, .12), transparent 50%);
}


/* Display type */
.kicker, .focus, .earn-k, .extras-head, .yt-sec, .yt-hero-nums span, .yt-badge, .cal-hint, .sheet-title, .hero-name, .tile-name, .title {
  font-family: var(--font-display);
  letter-spacing: .04em;
}
.title { font-weight: 700; letter-spacing: .02em; text-transform: uppercase; }
.hero-name, .tile-name, .sheet-title { font-weight: 700; letter-spacing: .03em; text-transform: uppercase; }
.kicker { color: #E8A0A0; letter-spacing: .16em; }

/* Chrome */
.icon-btn { border-color: var(--line-strong); background: var(--card); }
.earn-chip {
  background: radial-gradient(120% 140% at 50% 0%, rgba(61,207,122,.20), var(--card) 64%);
  border-color: rgba(61,207,122,.4);
}
.extras-fab {
  background: linear-gradient(160deg, #5A1218 0%, #1A080A 72%);
  color: #FFD0D0;
  border-color: rgba(225, 6, 0, .55);
  box-shadow: 0 0 18px rgba(225, 6, 0, .28), 0 10px 24px rgba(0,0,0,.35);
}
.extras-fab.open, .extras-fab:active {
  border-color: rgba(255, 90, 90, .8);
  box-shadow: 0 0 24px rgba(225, 6, 0, .42), 0 10px 24px rgba(0,0,0,.35);
}
.extras-menu {
  background: #1A0C10;
  border-color: rgba(225, 6, 0, .32);
}
.extras-head { color: #FF6B6B; }
.fab { background: #F8F1F1; color: #1A0A0E; }
.badge { background: var(--accent); }

/* Cards / sheets */
.hero, .tile, .row, .sheet, .yt-bar, .yt-ach, .yt-hrow, .fd-hero, .cal-card, .stat, .led {
  border-color: var(--line);
}
.sheet {
  background: #1A0C10;
  box-shadow: 0 -16px 50px rgba(40, 0, 8, .55);
}
.sheet-title { color: var(--text); }
.primary-btn, .spend-btn, .cal-go, .fd-go, .yt-go, .add-btn {
  letter-spacing: .04em;
}

/* Press micro-interaction */
.pressable { position: relative; overflow: hidden; }
.pressable:active { transform: scale(.97); }

/* Lock the Yart */
.yt-bar.on {
  border-color: rgba(225, 6, 0, .45);
  background: linear-gradient(180deg, rgba(225, 6, 0, .16), var(--card) 74%);
}
.yt-ico { background: rgba(225, 6, 0, .16); color: #FF6B6B; }
.yt-toggles button.on {
  background: rgba(225, 6, 0, .18);
  border-color: rgba(225, 6, 0, .55);
  color: #FF8A8A;
}
.yt-hero {
  background: radial-gradient(120% 90% at 50% 0%, rgba(225, 6, 0, .22), var(--card) 64%);
  border-color: rgba(225, 6, 0, .28);
}
.yt-hero-nums b {
  font-family: var(--font-impact);
  font-size: 42px;
  letter-spacing: .06em;
  color: #FF5A5A;
  text-shadow: 0 0 20px rgba(225, 6, 0, .45), 0 2px 0 #5A0A10;
}
.yt-ach {
  background:
    linear-gradient(180deg, rgba(232, 200, 122, .08), transparent 28%),
    var(--card);
  border: 2px solid rgba(232, 200, 122, .38);
  box-shadow: inset 0 0 0 4px rgba(30, 12, 16, .9), 0 10px 24px rgba(0,0,0,.28);
  position: relative;
}
.yt-ach::before {
  content: "REWARD";
  position: absolute; bottom: 14px; right: 14px;
  font-family: var(--font-impact);
  font-size: 15px; letter-spacing: .12em;
  color: rgba(225, 6, 0, .55);
  transform: rotate(-8deg);
  pointer-events: none;
}
.yt-ach.open::before { content: none; }
.yt-ach.open { border-color: rgba(61, 207, 122, .4); }
.yt-ach-h h3 { font-family: var(--font-display); text-transform: uppercase; letter-spacing: .05em; }
.yt-prog-bar span { background: linear-gradient(90deg, #8A1018, #E10600 55%, #E8C87A); }

/* Calendar / food / gym accents stay readable on the new surfaces */
.cal-row.cur .cal-card, .cal-now-t, .cal-now-line span, .cal-row.cur .cal-time { color: var(--gold); }
.cal-seg button.on { background: #2A1216; }
.apt-yart {
  background: rgba(225, 6, 0, .14);
  border-color: rgba(225, 6, 0, .4);
  color: #FF8A8A;
}
.apt-yart b { color: #E8C87A; font-family: var(--font-impact); letter-spacing: .06em; font-size: 14px; }
.apt-label.cur { background: rgba(40, 10, 14, .94); border-color: rgba(225, 6, 0, .5); }

/* Day-complete comic energy */
.cele-overlay {
  background:
    radial-gradient(circle at 50% 40%, rgba(225, 6, 0, .2), transparent 42%),
    repeating-conic-gradient(from 0deg at 50% 45%, rgba(255,255,255,.05) 0 4deg, transparent 4deg 12deg),
    rgba(0,0,0,.72);
}
.cele-title, .cele-streak {
  font-family: var(--font-impact);
  letter-spacing: .06em;
}

/* Toasts stay high-contrast */
.toast { background: #F8F1F1; color: #1A0A0E; }

@media (prefers-reduced-motion: reduce) {
  .pressable:active { transform: none; }
  .yt-hero-nums b { text-shadow: none; }
}
`;
