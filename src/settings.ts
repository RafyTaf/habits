/* App feel settings (sound, haptics, motion, intro). New versioned key only. */
import { useEffect, useState } from "react";

export const KEY_SETTINGS = "habits-v2-settings";

export type Settings = {
  v: 1;
  sound: boolean; // all sound effects
  volume: number; // 0..1
  silentMode: boolean; // play even when the iPhone ringer switch is on silent
  music: boolean; // intro music
  voice: boolean; // intro narration (when audio files exist)
  bgMusic: boolean; // chill idle music while the app is open
  bgVolume: number; // 0..1, independent of SFX volume
  haptics: boolean;
  bursts: boolean; // comic POW bursts
  reduceMotion: boolean;
  intro: boolean; // morning intro on/off
  introHour: number; // earliest hour (local) the morning intro may play
};

export const DEFAULT_SETTINGS: Settings = {
  v: 1,
  sound: true,
  volume: 0.75,
  silentMode: true,
  music: true,
  voice: true,
  bgMusic: true,
  bgVolume: 0.45,
  haptics: true,
  bursts: true,
  reduceMotion: false,
  intro: true,
  introHour: 6,
};

function read(): Settings {
  try {
    const raw = localStorage.getItem(KEY_SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const p = JSON.parse(raw) || {};
    const b = (k: keyof Settings) => (typeof p[k] === "boolean" ? p[k] : (DEFAULT_SETTINGS as any)[k]);
    const vol = typeof p.volume === "number" && isFinite(p.volume) ? Math.min(1, Math.max(0, p.volume)) : DEFAULT_SETTINGS.volume;
    const bgv = typeof p.bgVolume === "number" && isFinite(p.bgVolume) ? Math.min(1, Math.max(0, p.bgVolume)) : DEFAULT_SETTINGS.bgVolume;
    const hr = typeof p.introHour === "number" && p.introHour >= 0 && p.introHour <= 23 ? Math.round(p.introHour) : DEFAULT_SETTINGS.introHour;
    return {
      v: 1,
      sound: b("sound"),
      volume: vol,
      silentMode: b("silentMode"),
      music: b("music"),
      voice: b("voice"),
      bgMusic: b("bgMusic"),
      bgVolume: bgv,
      haptics: b("haptics"),
      bursts: b("bursts"),
      reduceMotion: b("reduceMotion"),
      intro: b("intro"),
      introHour: hr,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

let current: Settings = typeof localStorage !== "undefined" ? read() : { ...DEFAULT_SETTINGS };
const subs = new Set<(s: Settings) => void>();

function applyDom(s: Settings): void {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("rm", s.reduceMotion);
}
applyDom(current);

export function getSettings(): Settings {
  return current;
}
export function setSettings(patch: Partial<Settings>): void {
  current = { ...current, ...patch, v: 1 };
  try {
    localStorage.setItem(KEY_SETTINGS, JSON.stringify(current));
  } catch {
    /* ignore */
  }
  applyDom(current);
  subs.forEach((f) => f(current));
}
export function onSettings(f: (s: Settings) => void): () => void {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
}
export function useSettings(): Settings {
  const [s, set] = useState<Settings>(current);
  useEffect(() => onSettings(set), []);
  return s;
}
export function motionReduced(): boolean {
  if (current.reduceMotion) return true;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}
