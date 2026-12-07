/* =====================================================================
   Sound engine: original synthesized SFX + intro music (no samples).
   iPhone silent switch: Web Audio defaults to the "ambient" audio
   session, which the ringer switch mutes. On the first user gesture we
   (1) set navigator.audioSession.type = "playback" (Safari 16.4+/iOS 17)
   and (2) on older iOS start a silent looping <audio> element, which
   moves the page into the media-playback session. Both make Web Audio
   play with the switch on silent. Togglable in Settings.
   ===================================================================== */
import { getSettings, onSettings } from "./settings";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let comp: DynamicsCompressorNode | null = null;
let silentEl: HTMLAudioElement | null = null;
let gestured = false;
let suppressUntil = 0;

function silentWavUrl(): string {
  const rate = 8000;
  const n = rate; // 1 second of silence
  const buf = new ArrayBuffer(44 + n);
  const v = new DataView(buf);
  const w = (o: number, s: string) => {
    for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i));
  };
  w(0, "RIFF");
  v.setUint32(4, 36 + n, true);
  w(8, "WAVE");
  w(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate, true);
  v.setUint16(32, 1, true);
  v.setUint16(34, 8, true);
  w(36, "data");
  v.setUint32(40, n, true);
  for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
}

function applySession(): void {
  const s = getSettings();
  const nav: any = navigator as any;
  try {
    const wantPlay = (s.sound || s.bgMusic) && s.silentMode;
    if (nav.audioSession) nav.audioSession.type = wantPlay ? "playback" : "ambient";
  } catch {
    /* ignore */
  }
  // Fallback for iOS without navigator.audioSession: a silent media element.
  if (!nav.audioSession && (s.sound || s.bgMusic) && s.silentMode) {
    try {
      if (!silentEl) {
        silentEl = document.createElement("audio");
        silentEl.setAttribute("playsinline", "");
        silentEl.setAttribute("x-webkit-airplay", "deny");
        silentEl.loop = true;
        silentEl.preload = "auto";
        silentEl.src = silentWavUrl();
      }
      if (document.visibilityState === "visible") void silentEl.play().catch(() => undefined);
    } catch {
      /* ignore */
    }
  } else if (silentEl) {
    silentEl.pause();
  }
}

function ensure(): AudioContext | null {
  const s = getSettings();
  if ((!s.sound && !s.bgMusic) || !gestured) return null;
  try {
    if (!ctx) {
      const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC() as AudioContext;
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      master = ctx.createGain();
      master.gain.value = s.sound ? s.volume : 0;
      master.connect(comp).connect(ctx.destination);
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

export function initSound(): void {
  if (typeof window === "undefined") return;
  const unlock = () => {
    gestured = true;
    applySession();
    ensure();
    syncIdle();
  };
  ["pointerdown", "touchend", "keydown"].forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));
  const onVis = () => {
    if (document.visibilityState === "hidden") {
      if (silentEl) silentEl.pause();
    } else if (gestured) {
      applySession();
      ensure();
    }
    syncIdle();
  };
  document.addEventListener("visibilitychange", onVis);
  window.addEventListener("pagehide", () => {
    pageHidden = true;
    if (silentEl) silentEl.pause();
    syncIdle();
  });
  window.addEventListener("pageshow", () => {
    pageHidden = false;
    if (gestured) {
      applySession();
      ensure();
    }
    syncIdle();
  });
  onSettings((s) => {
    if (master && ctx) master.gain.setTargetAtTime(s.sound ? s.volume : 0, ctx.currentTime, 0.02);
    applySession();
    syncIdle();
  });
  // quiet tap on every button unless a specific sound fired in the same gesture
  window.addEventListener(
    "click",
    (e) => {
      const t = e.target as HTMLElement | null;
      const b = t && t.closest ? t.closest("button, [role=button], [role=tab], [role=menuitem]") : null;
      if (!b || (b as HTMLButtonElement).disabled || b.hasAttribute("data-nosfx") || b.closest(".cs-root")) return;
      window.setTimeout(() => {
        if (performance.now() < suppressUntil) return;
        play("tap");
      }, 0);
    },
    { capture: true }
  );
}

export function hasGesture(): boolean {
  return gestured;
}

/* ---------- building blocks ---------- */
function out(gain: number): GainNode {
  const g = ctx!.createGain();
  g.gain.value = gain;
  g.connect(master!);
  return g;
}
function noiseBuf(secs: number): AudioBuffer {
  const c = ctx!;
  const b = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * secs)), c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
const NB: Record<string, AudioBuffer> = {};
function noise(secs: number): AudioBufferSourceNode {
  const k = String(secs);
  if (!NB[k]) NB[k] = noiseBuf(secs);
  const s = ctx!.createBufferSource();
  s.buffer = NB[k];
  return s;
}
function tone(type: OscillatorType, f0: number, f1: number, t: number, dur: number, peak: number, dest: AudioNode, attack = 0.005) {
  const c = ctx!;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(dest);
  o.start(t);
  o.stop(t + dur + 0.05);
  return o;
}
function burstNoise(t: number, dur: number, peak: number, type: BiquadFilterType, freq: number, dest: AudioNode, q = 1, f1?: number) {
  const c = ctx!;
  const n = noise(Math.max(0.05, dur + 0.05));
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(freq, t);
  if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  n.connect(f).connect(g).connect(dest);
  n.start(t);
  n.stop(t + dur + 0.05);
}
/* rubber-band "boing": sine with a fast decaying vibrato, pitch bends up */
function boing(t: number, base: number, dest: AudioNode, peak = 0.32, dur = 0.55) {
  const c = ctx!;
  const o = c.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(base * 0.7, t);
  o.frequency.exponentialRampToValueAtTime(base * 1.6, t + dur * 0.55);
  o.frequency.exponentialRampToValueAtTime(base * 1.25, t + dur);
  const lfo = c.createOscillator();
  lfo.frequency.setValueAtTime(18, t);
  lfo.frequency.exponentialRampToValueAtTime(7, t + dur);
  const lg = c.createGain();
  lg.gain.setValueAtTime(base * 0.35, t);
  lg.gain.exponentialRampToValueAtTime(1, t + dur);
  lfo.connect(lg).connect(o.frequency);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(dest);
  o.start(t);
  lfo.start(t);
  o.stop(t + dur + 0.05);
  lfo.stop(t + dur + 0.05);
}

export type Sfx =
  | "tap"
  | "toggle"
  | "pow"
  | "undo"
  | "lock"
  | "unlockBad"
  | "coin"
  | "clank"
  | "fanfare"
  | "whoosh"
  | "whooshBack"
  | "sheet"
  | "boing"
  | "slam"
  | "chime"
  | "tick"
  | "thwack"
  | "treasure"
  | "riser"
  | "set";

/* ---------- the sound palette ---------- */
export function play(name: Sfx): void {
  if (!getSettings().sound) return;
  const c = ensure();
  if (!c || !master) return;
  if (name !== "tap") suppressUntil = performance.now() + 250;
  const t = c.currentTime + 0.005;
  switch (name) {
    case "tap": {
      const d = out(0.22);
      tone("triangle", 1500, 900, t, 0.05, 0.35, d);
      burstNoise(t, 0.02, 0.15, "highpass", 4000, d);
      break;
    }
    case "tick": {
      const d = out(0.08);
      tone("square", 2400, 2000, t, 0.02, 0.2, d);
      break;
    }
    case "toggle": {
      const d = out(0.4);
      tone("triangle", 660, 990, t, 0.09, 0.4, d);
      tone("sine", 1320, 1320, t + 0.06, 0.12, 0.2, d);
      break;
    }
    case "sheet": {
      const d = out(0.25);
      burstNoise(t, 0.22, 0.5, "bandpass", 500, d, 1.4, 2200);
      break;
    }
    case "whoosh": {
      const d = out(0.45);
      burstNoise(t, 0.38, 0.6, "bandpass", 300, d, 1.1, 3200);
      tone("sine", 220, 520, t, 0.3, 0.18, d, 0.08);
      break;
    }
    case "whooshBack": {
      const d = out(0.35);
      burstNoise(t, 0.3, 0.55, "bandpass", 2600, d, 1.1, 350);
      break;
    }
    case "pow": {
      // comic impact + rubber boing
      const d = out(0.6);
      tone("sine", 170, 42, t, 0.32, 0.9, d);
      burstNoise(t, 0.16, 0.7, "lowpass", 2600, d, 0.8);
      burstNoise(t, 0.06, 0.4, "highpass", 3500, d);
      boing(t + 0.07, 330, d, 0.3, 0.5);
      break;
    }
    case "boing": {
      boing(t, 300, out(0.55), 0.45, 0.6);
      break;
    }
    case "undo": {
      const d = out(0.35);
      tone("sine", 520, 190, t, 0.22, 0.5, d);
      break;
    }
    case "lock": {
      // mechanical shackle snap, metal ring, triumphant brass stab
      const d = out(0.7);
      burstNoise(t, 0.035, 0.9, "bandpass", 2800, d, 6);
      burstNoise(t + 0.05, 0.05, 0.9, "bandpass", 1800, d, 8);
      tone("sine", 2650, 2600, t + 0.05, 0.5, 0.12, d);
      tone("sine", 3920, 3900, t + 0.05, 0.35, 0.06, d);
      tone("sine", 120, 50, t + 0.05, 0.22, 0.6, d);
      const brass = (f: number, at: number, len: number, pk: number) => {
        const o = c.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = f;
        const lp = c.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(600, at);
        lp.frequency.exponentialRampToValueAtTime(3200, at + 0.08);
        lp.frequency.exponentialRampToValueAtTime(1200, at + len);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(pk, at + 0.03);
        g.gain.setValueAtTime(pk, at + len * 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, at + len);
        o.connect(lp).connect(g).connect(d);
        o.start(at);
        o.stop(at + len + 0.05);
      };
      [392, 493.88, 587.33].forEach((f) => brass(f, t + 0.16, 0.16, 0.09));
      [523.25, 659.25, 783.99].forEach((f) => brass(f, t + 0.33, 0.55, 0.11));
      break;
    }
    case "unlockBad": {
      const d = out(0.4);
      tone("sawtooth", 220, 110, t, 0.3, 0.25, d);
      break;
    }
    case "coin": {
      // treasure coin "cha-ching"
      const d = out(0.38);
      tone("square", 987.77, 987.77, t, 0.08, 0.25, d);
      tone("square", 1318.5, 1318.5, t + 0.07, 0.35, 0.25, d);
      burstNoise(t + 0.07, 0.25, 0.12, "highpass", 6000, d);
      break;
    }
    case "clank": {
      // iron plate clank
      const d = out(0.5);
      burstNoise(t, 0.08, 0.8, "bandpass", 900, d, 3);
      [523, 787, 1210].forEach((f, i) => tone("sine", f, f * 0.99, t, 0.45 - i * 0.1, 0.18, d));
      tone("sine", 140, 70, t, 0.15, 0.5, d);
      break;
    }
    case "chime": {
      const d = out(0.4);
      [659.25, 987.77, 1318.5].forEach((f, i) => tone("triangle", f, f, t + i * 0.08, 0.7, 0.3, d, 0.01));
      break;
    }
    case "treasure": {
      const d = out(0.4);
      [784, 988, 1175, 1568, 1976].forEach((f, i) => tone("square", f, f, t + i * 0.06, 0.25, 0.15, d));
      burstNoise(t, 0.6, 0.08, "highpass", 7000, d);
      break;
    }
    case "fanfare": {
      // short heroic "ta-da-daaa"
      const d = out(0.5);
      const notes: [number, number, number][] = [
        [392, 0, 0.12],
        [523.25, 0.12, 0.12],
        [659.25, 0.24, 0.12],
        [783.99, 0.36, 0.6],
      ];
      notes.forEach(([f, at, len]) => {
        const o = c.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = f;
        const o2 = c.createOscillator();
        o2.type = "square";
        o2.frequency.value = f * 1.005;
        const lp = c.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 2600;
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t + at);
        g.gain.exponentialRampToValueAtTime(0.16, t + at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
        o.connect(lp);
        o2.connect(lp);
        lp.connect(g).connect(d);
        o.start(t + at);
        o2.start(t + at);
        o.stop(t + at + len + 0.05);
        o2.stop(t + at + len + 0.05);
      });
      tone("sine", 150, 45, t + 0.36, 0.4, 0.6, d);
      burstNoise(t + 0.36, 0.5, 0.18, "highpass", 5000, d);
      break;
    }
    case "slam": {
      const d = out(0.75);
      tone("sine", 140, 34, t, 0.5, 1, d);
      burstNoise(t, 0.3, 0.8, "lowpass", 1800, d, 0.7);
      burstNoise(t, 0.08, 0.5, "highpass", 3000, d);
      break;
    }
    case "thwack": {
      const d = out(0.45);
      burstNoise(t, 0.07, 0.8, "bandpass", 1400, d, 2);
      tone("sine", 260, 120, t, 0.12, 0.5, d);
      break;
    }
    case "riser": {
      const d = out(0.35);
      burstNoise(t, 1.1, 0.5, "bandpass", 300, d, 2, 6000);
      break;
    }
    case "set": {
      // light iron-plate clank when a gym set is logged
      const d = out(0.42);
      burstNoise(t, 0.06, 0.7, "bandpass", 1400, d, 2.8);
      [659.25, 987.77].forEach((f, i) => tone("sine", f, f * 0.99, t, 0.28 - i * 0.06, 0.16, d));
      tone("sine", 180, 70, t, 0.12, 0.4, d);
      break;
    }
  }
}

/* ---------- intro music: original procedural hype track ---------- */
export type Music = { phase: (n: number) => void; duck: (on: boolean) => void; stop: () => void };

const CHORDS = [
  [220, 261.63, 329.63], // Am
  [174.61, 220, 261.63], // F
  [261.63, 329.63, 392], // C
  [196, 246.94, 293.66], // G
];

export function startMusic(): Music | null {
  const s = getSettings();
  if (!s.music) return null;
  const c = ensure();
  if (!c || !master) return null;
  const bus = c.createGain();
  bus.gain.value = 0.0001;
  bus.connect(master);
  bus.gain.exponentialRampToValueAtTime(0.55, c.currentTime + 1.2);
  const duckG = c.createGain();
  duckG.gain.value = 1;
  const busIn = duckG;
  duckG.connect(bus);
  let phase = 0;
  const bpm = 116;
  const step = 60 / bpm / 4; // 16th note
  let next = c.currentTime + 0.1;
  let i = 0;
  let stopped = false;
  const sched = () => {
    if (stopped) return;
    while (next < c.currentTime + 0.35) {
      const bar = Math.floor(i / 16) % 4;
      const st = i % 16;
      const chord = CHORDS[bar];
      const t = next;
      // pad on each bar
      if (st === 0) {
        chord.forEach((f) => {
          [1, 1.006].forEach((det) => {
            const o = c.createOscillator();
            o.type = "sawtooth";
            o.frequency.value = f * det;
            const lp = c.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = phase >= 2 ? 2200 : phase >= 1 ? 1500 : 900;
            const g = c.createGain();
            const len = step * 16;
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(0.035, t + 0.35);
            g.gain.setValueAtTime(0.035, t + len - 0.3);
            g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.2);
            o.connect(lp).connect(g).connect(busIn);
            o.start(t);
            o.stop(t + len + 0.25);
          });
        });
      }
      // calm arpeggio pluck (all phases)
      if (st % 2 === 0) {
        const f = chord[(st / 2) % 3] * (st % 8 === 6 ? 4 : 2);
        const o = c.createOscillator();
        o.type = "triangle";
        o.frequency.value = f;
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(phase >= 1 ? 0.05 : 0.07, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + step * 1.8);
        o.connect(g).connect(busIn);
        o.start(t);
        o.stop(t + step * 2);
      }
      if (phase >= 1) {
        // kick four on the floor
        if (st % 4 === 0) {
          const o = c.createOscillator();
          o.type = "sine";
          o.frequency.setValueAtTime(150, t);
          o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
          const g = c.createGain();
          g.gain.setValueAtTime(0.5, t);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
          o.connect(g).connect(busIn);
          o.start(t);
          o.stop(t + 0.3);
        }
        // hats on offbeats
        if (st % 4 === 2) {
          const n = noise(0.06);
          const hp = c.createBiquadFilter();
          hp.type = "highpass";
          hp.frequency.value = 7500;
          const g = c.createGain();
          g.gain.setValueAtTime(0.09, t);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
          n.connect(hp).connect(g).connect(busIn);
          n.start(t);
          n.stop(t + 0.06);
        }
        // driving bass eighths
        if (st % 2 === 0) {
          const o = c.createOscillator();
          o.type = "sawtooth";
          o.frequency.value = chord[0] / 2;
          const lp = c.createBiquadFilter();
          lp.type = "lowpass";
          lp.frequency.value = 520;
          const g = c.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0001, t + step * 1.7);
          o.connect(lp).connect(g).connect(busIn);
          o.start(t);
          o.stop(t + step * 2);
        }
      }
      if (phase >= 2) {
        // snare on 2 and 4
        if (st === 4 || st === 12) {
          const n = noise(0.2);
          const bp = c.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = 1900;
          const g = c.createGain();
          g.gain.setValueAtTime(0.26, t);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
          n.connect(bp).connect(g).connect(busIn);
          n.start(t);
          n.stop(t + 0.2);
        }
        // heroic lead: chord tones in 16ths an octave up
        const f = chord[st % 3] * 4;
        const o = c.createOscillator();
        o.type = "square";
        o.frequency.value = f;
        const lp = c.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 3200;
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.025, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + step * 0.9);
        o.connect(lp).connect(g).connect(busIn);
        o.start(t);
        o.stop(t + step);
      }
      next += step;
      i++;
    }
  };
  sched();
  const timer = window.setInterval(sched, 90);
  return {
    phase: (n: number) => {
      phase = n;
    },
    duck: (on: boolean) => {
      duckG.gain.setTargetAtTime(on ? 0.38 : 1, c.currentTime, 0.12);
    },
    stop: () => {
      if (stopped) return;
      stopped = true;
      window.clearInterval(timer);
      bus.gain.cancelScheduledValues(c.currentTime);
      bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), c.currentTime);
      bus.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.9);
      window.setTimeout(() => bus.disconnect(), 1100);
    },
  };
}

/* ---------- chill idle music (lo-fi / anime-adventure bed) ----------
   Original procedural loop. Quiet by default, own volume bus (not SFX master),
   same compressor / playback session so it works with the ringer off. */
const IDLE_CHORDS: number[][] = [
  // 16 bars, 2 bars each: Gmaj7, Em7, Cmaj7, D9, Gmaj7, Bm7, Cmaj7, D6
  [196.0, 246.94, 293.66, 369.99],
  [164.81, 196.0, 246.94, 293.66],
  [130.81, 164.81, 196.0, 261.63],
  [146.83, 185.0, 220.0, 293.66],
  [196.0, 246.94, 293.66, 392.0],
  [123.47, 146.83, 185.0, 246.94],
  [130.81, 164.81, 196.0, 246.94],
  [146.83, 185.0, 220.0, 329.63],
];
// sparse pentatonic-ish figures over G (scale degrees as Hz), two 8-bar phrases
const IDLE_LEAD: (number | 0)[] = [
  392, 0, 0, 440, 0, 0, 493.88, 0, 0, 0, 392, 0, 587.33, 0, 0, 0,
  493.88, 0, 0, 0, 440, 0, 392, 0, 0, 329.63, 0, 0, 392, 0, 0, 0,
  523.25, 0, 0, 493.88, 0, 0, 392, 0, 0, 0, 440, 0, 392, 0, 0, 0,
  329.63, 0, 0, 392, 0, 440, 0, 0, 493.88, 0, 0, 0, 392, 0, 0, 0,
  392, 0, 0, 0, 587.33, 0, 0, 493.88, 0, 0, 440, 0, 392, 0, 0, 0,
  493.88, 0, 0, 369.99, 0, 0, 329.63, 0, 0, 0, 392, 0, 440, 0, 0, 0,
  523.25, 0, 0, 0, 493.88, 0, 440, 0, 0, 392, 0, 0, 329.63, 0, 0, 0,
  293.66, 0, 0, 329.63, 0, 392, 0, 0, 440, 0, 0, 0, 392, 0, 0, 0,
];

let idleBus: GainNode | null = null;
let idleTimer = 0;
let idleNext = 0;
let idleI = 0;
let idleOn = false;
let idleHeld = false;
let pageHidden = false;
let crackle: AudioBufferSourceNode | null = null;
let crackleGain: GainNode | null = null;

function idleLevel(vol: number): number {
  // already-quiet bed; slider 0..1. Default 0.45 sits under SFX.
  return 0.48 * Math.max(0, Math.min(1, vol));
}

export function holdIdle(on: boolean): void {
  idleHeld = on;
  syncIdle();
}

function desiredIdle(): boolean {
  const s = getSettings();
  if (!s.bgMusic || !gestured || idleHeld || pageHidden) return false;
  try {
    if (document.visibilityState === "hidden") return false;
  } catch {
    /* ignore */
  }
  return true;
}

function fadeIdle(target: number, sec: number): void {
  if (!idleBus || !ctx) return;
  const t = ctx.currentTime;
  const now = Math.max(0.0001, idleBus.gain.value);
  idleBus.gain.cancelScheduledValues(t);
  idleBus.gain.setValueAtTime(now, t);
  idleBus.gain.exponentialRampToValueAtTime(Math.max(0.0001, target), t + Math.max(0.05, sec));
}

function startIdle(): void {
  const s = getSettings();
  const c = ensure();
  if (!c || !comp) return;
  if (idleOn) {
    fadeIdle(idleLevel(s.bgVolume), 0.35);
    return;
  }
  const bus = c.createGain();
  bus.gain.value = 0.0001;
  bus.connect(comp);
  idleBus = bus;
  idleOn = true;
  idleI = 0;
  idleNext = c.currentTime + 0.08;
  // soft vinyl bed
  try {
    const n = c.createBufferSource();
    n.buffer = noiseBuf(4);
    n.loop = true;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1800;
    bp.Q.value = 0.7;
    const g = c.createGain();
    g.gain.value = 0.035;
    n.connect(bp).connect(g).connect(bus);
    n.start();
    crackle = n;
    crackleGain = g;
  } catch {
    /* ignore */
  }
  fadeIdle(idleLevel(s.bgVolume), 1.4);
  const bpm = 80;
  const step = 60 / bpm / 2; // 8th note
  const sched = () => {
    if (!idleOn || !ctx) return;
    const c2 = ctx;
    while (idleNext < c2.currentTime + 0.4) {
      const t = idleNext;
      const eighth = idleI;
      const bar = Math.floor(eighth / 8) % 16;
      const st = eighth % 8; // 8 eighths per bar
      const chord = IDLE_CHORDS[Math.floor(bar / 2) % IDLE_CHORDS.length];
      const root = chord[0];

      // warm pad on each bar
      if (st === 0) {
        const len = step * 8;
        chord.forEach((f, vi) => {
          [1, 1.004].forEach((det) => {
            const o = c2.createOscillator();
            o.type = vi % 2 === 0 ? "sine" : "triangle";
            o.frequency.value = f * det;
            const lp = c2.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = 1100;
            const g = c2.createGain();
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(0.045, t + 0.45);
            g.gain.setValueAtTime(0.04, t + len - 0.35);
            g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.25);
            o.connect(lp).connect(g).connect(bus);
            o.start(t);
            o.stop(t + len + 0.3);
          });
        });
        // soft rhodes stab
        chord.forEach((f, vi) => {
          const o = c2.createOscillator();
          o.type = "triangle";
          o.frequency.value = f * (vi >= 2 ? 2 : 1);
          const lp = c2.createBiquadFilter();
          lp.type = "lowpass";
          lp.frequency.setValueAtTime(1800, t);
          lp.frequency.exponentialRampToValueAtTime(700, t + 0.6);
          const g = c2.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.06, t + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
          o.connect(lp).connect(g).connect(bus);
          o.start(t);
          o.stop(t + 0.9);
        });
      }

      // bass on 1 and 3
      if (st === 0 || st === 4) {
        const o = c2.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(root / 2, t);
        const g = c2.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.22, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + step * 3.4);
        o.connect(g).connect(bus);
        o.start(t);
        o.stop(t + step * 4);
      }

      // muted kick on 1, very soft
      if (st === 0) {
        const o = c2.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(90, t);
        o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
        const g = c2.createGain();
        g.gain.setValueAtTime(0.22, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g).connect(bus);
        o.start(t);
        o.stop(t + 0.25);
      }

      // brushed hats on offbeat 8ths (2, 4, 6, 8) — lo-fi swing
      if (st % 2 === 1) {
        const n = noise(0.07);
        const hp = c2.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 7000;
        const g = c2.createGain();
        const pk = st === 3 || st === 7 ? 0.04 : 0.022;
        g.gain.setValueAtTime(pk, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
        n.connect(hp).connect(g).connect(bus);
        n.start(t);
        n.stop(t + 0.07);
      }

      // gentle lead, one 8th per slot when the figure has a note
      const lead = IDLE_LEAD[eighth % IDLE_LEAD.length];
      if (lead) {
        const o = c2.createOscillator();
        o.type = "sine";
        o.frequency.value = lead;
        const o2 = c2.createOscillator();
        o2.type = "triangle";
        o2.frequency.value = lead * 2;
        const lp = c2.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 2200;
        const g = c2.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.055, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + step * 1.8);
        const g2 = c2.createGain();
        g2.gain.value = 0.25;
        o.connect(lp);
        o2.connect(g2).connect(lp);
        lp.connect(g).connect(bus);
        o.start(t);
        o2.start(t);
        o.stop(t + step * 2);
        o2.stop(t + step * 2);
      }

      idleNext += step;
      idleI++;
    }
  };
  sched();
  idleTimer = window.setInterval(sched, 100);
}

function stopIdle(quick = false): void {
  if (!idleOn) return;
  const c = ctx;
  fadeIdle(0.0001, quick ? 0.15 : 0.55);
  idleOn = false;
  if (idleTimer) {
    window.clearInterval(idleTimer);
    idleTimer = 0;
  }
  const bus = idleBus;
  const cr = crackle;
  window.setTimeout(
    () => {
      try {
        if (cr) cr.stop();
      } catch {
        /* ignore */
      }
      crackle = null;
      crackleGain = null;
      if (bus) {
        try {
          bus.disconnect();
        } catch {
          /* ignore */
        }
      }
      if (idleBus === bus) idleBus = null;
    },
    quick ? 220 : 700
  );
}

function syncIdle(): void {
  if (desiredIdle()) startIdle();
  else stopIdle();
}

/* Route an HTMLAudioElement (narration / music file) through the master bus so
   volume and the silent-switch handling apply to it too. */
const routed = new WeakSet<HTMLAudioElement>();
export function routeMedia(el: HTMLAudioElement): void {
  const c = ensure();
  if (!c || !master || routed.has(el)) return;
  try {
    const src = c.createMediaElementSource(el);
    src.connect(master);
    routed.add(el);
  } catch {
    /* already routed or unsupported */
  }
}

/* QA-only hook: capture the master bus to a webm so the intro video can carry audio. */
(window as any).__habitsAudioCapture = {
  start(): boolean {
    const c = ensure();
    if (!c || !comp) return false;
    const dest = c.createMediaStreamDestination();
    comp.connect(dest);
    const rec = new MediaRecorder(dest.stream, { mimeType: "audio/webm;codecs=opus" });
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.start(200);
    (window as any).__habitsAudioCapture._rec = rec;
    (window as any).__habitsAudioCapture._chunks = chunks;
    (window as any).__habitsAudioCapture._t0 = performance.now();
    return true;
  },
  stop(): Promise<string> {
    const cap = (window as any).__habitsAudioCapture;
    return new Promise((res) => {
      cap._rec.onstop = async () => {
        const blob = new Blob(cap._chunks, { type: "audio/webm" });
        const buf = new Uint8Array(await blob.arrayBuffer());
        let s = "";
        for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, Array.from(buf.subarray(i, i + 0x8000)));
        res(btoa(s));
      };
      cap._rec.stop();
    });
  },
};

/* ---------- decoded audio files (narration) ---------- */
const bufCache = new Map<string, Promise<AudioBuffer | null>>();
export function loadAudio(url: string): Promise<AudioBuffer | null> {
  const c = ensure();
  if (!c) return Promise.resolve(null);
  let p = bufCache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
      .then(
        (ab) =>
          new Promise<AudioBuffer>((res, rej) => {
            // callback form for older Safari
            c.decodeAudioData(ab, res, rej);
          })
      )
      .catch(() => null);
    bufCache.set(url, p);
  }
  return p;
}
export function playBuffer(buf: AudioBuffer | null, gain = 1): { stop: () => void } | null {
  const c = ensure();
  if (!c || !master || !buf) return null;
  const src = c.createBufferSource();
  src.buffer = buf;
  const g = c.createGain();
  g.gain.value = gain;
  src.connect(g).connect(master);
  src.start(c.currentTime + 0.01);
  return {
    stop: () => {
      try {
        g.gain.setTargetAtTime(0.0001, c.currentTime, 0.05);
        src.stop(c.currentTime + 0.3);
      } catch {
        /* ignore */
      }
    },
  };
}
export function soundReady(): boolean {
  return !!ensure();
}
