/* Settings panel rows (sound, feel, morning intro). Rendered inside the existing Settings sheet. */
import { setSettings, useSettings } from "./settings";
import { play } from "./sound";

function Switch(props: { on: boolean; label: string; note?: string; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <button
      className={"row st-row" + (props.disabled ? " st-off" : "")}
      role="switch"
      aria-checked={props.on}
      disabled={props.disabled}
      data-nosfx=""
      onClick={() => {
        props.onChange(!props.on);
        window.setTimeout(() => play(props.on ? "undo" : "toggle"), 30);
      }}
    >
      <span className="row-label">
        {props.label}
        {props.note ? <span className="row-note">{props.note}</span> : null}
      </span>
      <span className={"st-sw" + (props.on ? " on" : "")} aria-hidden="true">
        <i />
      </span>
    </button>
  );
}

const hourLabel = (h: number): string => (h % 12 || 12) + ":00 " + (h >= 12 ? "PM" : "AM");

export function SettingsPanel(props: { onReplayIntro: () => void }) {
  const s = useSettings();
  return (
    <>
      <p className="st-sec">Sound</p>
      <Switch on={s.sound} label="Sound effects" note="Comic hits, boings and clicks" onChange={(v) => setSettings({ sound: v })} />
      <div className={"row st-row st-vol" + (s.sound ? "" : " st-off")}>
        <span className="row-label">
          Volume <span className="st-pct">{Math.round(s.volume * 100)}%</span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={Math.round(s.volume * 100)}
          disabled={!s.sound}
          aria-label="Volume"
          onChange={(e) => setSettings({ volume: Number(e.target.value) / 100 })}
          onPointerUp={() => play("boing")}
          onKeyUp={() => play("tick")}
        />
      </div>
      <Switch
        on={s.silentMode}
        disabled={!s.sound && !s.bgMusic}
        label="Play on silent"
        note="Paused for now: on iPhone that mode stops Apple Music. Sounds mix with your music instead, and the ringer switch can mute them"
        onChange={(v) => setSettings({ silentMode: v })}
      />
      <button className={"row st-row" + (s.sound ? "" : " st-off")} disabled={!s.sound} data-nosfx="" onClick={() => play("pow")}>
        <span className="row-label">
          Test sound
          <span className="row-note">Tap for a POW</span>
        </span>
        <span className="st-pill">Play</span>
      </button>
      <Switch
        on={s.bgMusic}
        label="Background music"
        note="Chill music while the app is open"
        onChange={(v) => setSettings({ bgMusic: v })}
      />
      <div className={"row st-row st-vol" + (s.bgMusic ? "" : " st-off")}>
        <span className="row-label">
          Background volume <span className="st-pct">{Math.round(s.bgVolume * 100)}%</span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={Math.round(s.bgVolume * 100)}
          disabled={!s.bgMusic}
          aria-label="Background volume"
          onChange={(e) => setSettings({ bgVolume: Number(e.target.value) / 100 })}
        />
      </div>

      <p className="st-sec">Feel</p>
      <Switch on={s.haptics} label="Haptics" note="Small vibrations on taps (where supported)" onChange={(v) => setSettings({ haptics: v })} />
      <Switch on={s.bursts} label="Comic bursts" note="POW! BAM! pop-ups when you check things off" onChange={(v) => setSettings({ bursts: v })} />
      <Switch on={s.reduceMotion} label="Reduce motion" note="Calmer animations and no screen shake" onChange={(v) => setSettings({ reduceMotion: v })} />

      <p className="st-sec">Morning intro</p>
      <Switch on={s.intro} label="Play morning intro" note="Once a day, on first open" onChange={(v) => setSettings({ intro: v })} />
      <div className={"row st-row" + (s.intro ? "" : " st-off")}>
        <span className="row-label">
          Starts at
          <span className="row-note">Earliest time it can play</span>
        </span>
        <span className="st-step">
          <button aria-label="Earlier" disabled={!s.intro || s.introHour <= 3} onClick={() => setSettings({ introHour: Math.max(3, s.introHour - 1) })}>
            −
          </button>
          <b>{hourLabel(s.introHour)}</b>
          <button aria-label="Later" disabled={!s.intro || s.introHour >= 12} onClick={() => setSettings({ introHour: Math.min(12, s.introHour + 1) })}>
            +
          </button>
        </span>
      </div>
      <Switch on={s.music} disabled={!s.sound} label="Intro music" note="Original hype track" onChange={(v) => setSettings({ music: v })} />
      <Switch on={s.voice} disabled={!s.sound} label="Intro voice" note="Narrator reads each screen" onChange={(v) => setSettings({ voice: v })} />
      <button className="row st-row" onClick={props.onReplayIntro}>
        <span className="row-label">
          Replay intro now
          <span className="row-note">Watch today's intro again</span>
        </span>
        <span className="st-pill">▶</span>
      </button>
    </>
  );
}

export const SETTINGS_CSS = `
.st-sec { margin: 10px 2px -2px; font-family: var(--font-impact, "Bangers"); font-size: 19px; letter-spacing: .12em; text-transform: uppercase; color: var(--gold, #FFC83D); text-shadow: 2px 2px 0 #0a0103; }
.st-row, .st-sec { flex-shrink: 0; }
.st-row { min-height: 58px; }
.st-row.st-off { opacity: .45; }
.st-sw { flex-shrink: 0; position: relative; width: 52px; height: 30px; border-radius: 99px; background: #0a0103; border: 2.5px solid #0a0103; box-shadow: inset 0 0 0 2px rgba(255,255,255,.12); transition: background 180ms; }
.st-sw i { position: absolute; top: 2px; left: 2px; width: 22px; height: 22px; border-radius: 50%; background: #9a8b8e; transition: transform 220ms cubic-bezier(.3,1.6,.5,1), background 180ms; }
.st-sw.on { background: linear-gradient(180deg, #ff5a49, #d90a20); }
.st-sw.on i { transform: translateX(22px); background: #FFE27A; box-shadow: 0 0 10px rgba(255,210,63,.8); }
.st-vol { flex-direction: column; align-items: stretch; gap: 4px; height: auto; }
.st-vol .row-label { flex: none; }
.st-pct { color: var(--gold, #FFC83D); margin-left: 6px; font-family: var(--font-impact, "Bangers"); letter-spacing: .06em; }
.st-vol input[type=range] { flex: 1; width: 100%; height: 32px; accent-color: #E10600; }
.st-pill { flex-shrink: 0; padding: 6px 14px; border: 2.5px solid #0a0103; border-radius: 10px; background: var(--gold, #FFC83D); color: #0a0103; font-family: var(--font-display, "Oswald"); font-weight: 700; letter-spacing: .1em; text-transform: uppercase; font-size: 13px; box-shadow: 2px 3px 0 #0a0103; }
.st-step { flex-shrink: 0; display: flex; align-items: center; gap: 8px; }
.st-step b { min-width: 74px; text-align: center; font-family: var(--font-impact, "Bangers"); font-weight: 400; font-size: 20px; letter-spacing: .05em; color: #fff; }
.st-step button { width: 36px; height: 36px; border-radius: 10px; background: #0a0103; color: #fff; border: 2px solid #0a0103; box-shadow: 2px 3px 0 #B3061B; font-size: 20px; font-weight: 700; line-height: 1; }
.st-step button:disabled { opacity: .4; }
.st-step button:active { transform: scale(.92); }
`;
