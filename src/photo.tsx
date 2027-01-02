import { useEffect, useRef, useState } from "react";

/* =====================================================================
   v27: progress photo screen. Shown after the opener video ends, from
   Dec 28, 2026 (ET) on (v28: moved with the challenge start). Photos are stored ONLY on this device, in
   IndexedDB ("habits-photos"). Nothing is ever uploaded or sent anywhere,
   and no other part of the app reads this database.
   ===================================================================== */

const START_MS = Date.UTC(2027, 0, 2, 5, 0, 0); // Jan 2, 2027 12:00 AM ET (v31: moved with the star period start)
const DB_NAME = "habits-photos";
const STORE = "progress";
const MAX_EDGE = 1600;
export const SLOTS = ["front", "side", "back"] as const;
export type Slot = (typeof SLOTS)[number];
const LABEL: Record<Slot, string> = { front: "Front", side: "Side", back: "Back" };

type Rec = { blob: Blob; w: number; h: number; at: number };
// Stored form: the JPEG bytes as an ArrayBuffer (some WebKit builds fail to store Blobs in IndexedDB).
type Stored = { buf: ArrayBuffer; type: string; w: number; h: number; at: number };

export function photoScreenDue(now: Date = new Date()): boolean {
  return now.getTime() >= START_MS;
}

/* ---------- IndexedDB ---------- */
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window) || !window.indexedDB) {
      reject(new Error("no-indexeddb"));
      return;
    }
    let req: IDBOpenDBRequest;
    try {
      req = indexedDB.open(DB_NAME, 1);
    } catch (e) {
      reject(e);
      return;
    }
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("open"));
    req.onblocked = () => reject(new Error("blocked"));
  });
}
function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        let t: IDBTransaction;
        try {
          t = db.transaction(STORE, mode);
        } catch (e) {
          db.close();
          reject(e);
          return;
        }
        const r = fn(t.objectStore(STORE));
        t.oncomplete = () => {
          db.close();
          resolve(r.result as T);
        };
        t.onerror = () => {
          db.close();
          reject(t.error || r.error || new Error("tx"));
        };
        t.onabort = () => {
          db.close();
          reject(t.error || new Error("abort"));
        };
      })
  );
}
export async function loadPhotos(): Promise<Partial<Record<Slot, Rec>>> {
  const out: Partial<Record<Slot, Rec>> = {};
  for (const s of SLOTS) {
    const v = await tx<(Stored & { blob?: Blob }) | undefined>("readonly", (st) => st.get(s));
    if (!v) continue;
    if (v.buf instanceof ArrayBuffer && v.buf.byteLength > 0) out[s] = { blob: new Blob([v.buf], { type: v.type || "image/jpeg" }), w: v.w, h: v.h, at: v.at };
    else if (v.blob instanceof Blob && v.blob.size > 0) out[s] = { blob: v.blob, w: v.w, h: v.h, at: v.at };
  }
  return out;
}
async function savePhoto(slot: Slot, rec: Rec): Promise<void> {
  const buf = await rec.blob.arrayBuffer();
  const stored: Stored = { buf, type: rec.blob.type || "image/jpeg", w: rec.w, h: rec.h, at: rec.at };
  await tx("readwrite", (st) => st.put(stored, slot));
}
async function deletePhoto(slot: Slot): Promise<void> {
  await tx("readwrite", (st) => st.delete(slot));
}
function askPersist(): void {
  try {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  } catch {
    /* ignore */
  }
}

/* ---------- decode + downscale (fixes iPhone rotation via EXIF; HEIC works where the browser can read it) ---------- */
async function decode(file: Blob): Promise<{ src: CanvasImageSource; w: number; h: number; close: () => void }> {
  if (typeof createImageBitmap === "function") {
    try {
      const bm = await createImageBitmap(file, { imageOrientation: "from-image" } as ImageBitmapOptions);
      if (bm.width > 0 && bm.height > 0) return { src: bm, w: bm.width, h: bm.height, close: () => bm.close() };
    } catch {
      /* fall through to <img> */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("decode"));
      img.src = url;
    });
    if (!img.naturalWidth || !img.naturalHeight) throw new Error("decode");
    return { src: img, w: img.naturalWidth, h: img.naturalHeight, close: () => URL.revokeObjectURL(url) };
  } catch (e) {
    URL.revokeObjectURL(url);
    throw e;
  }
}
async function prepare(file: Blob): Promise<Rec> {
  const d = await decode(file);
  try {
    const scale = Math.min(1, MAX_EDGE / Math.max(d.w, d.h));
    const w = Math.max(1, Math.round(d.w * scale));
    const h = Math.max(1, Math.round(d.h * scale));
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(d.src, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((res) => c.toBlob(res, "image/jpeg", 0.86));
    if (!blob || blob.size === 0) throw new Error("encode");
    return { blob, w, h, at: Date.now() };
  } finally {
    d.close();
  }
}

/* ---------- opener video state (index.html overlay #intro-lock) ---------- */
function introActive(): boolean {
  const el = document.getElementById("intro-lock");
  return !!el && !el.hidden;
}

type Mode = "loading" | "empty" | "view";

export function ProgressPhotoLayer() {
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState<Mode>("loading");
  const [photos, setPhotos] = useState<Partial<Record<Slot, Rec>>>({});
  const [urls, setUrls] = useState<Partial<Record<Slot, string>>>({});
  const [cur, setCur] = useState<Slot>("front");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState<Slot | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const inputs = useRef<Partial<Record<Slot, HTMLInputElement | null>>>({});
  const showRef = useRef(false);
  showRef.current = show;

  // open after every opener-video showing, from Dec 28 on
  useEffect(() => {
    const root = document.getElementById("intro-lock");
    const maybeOpen = (): void => {
      if (introActive() || showRef.current) return;
      if (!photoScreenDue()) return;
      setMsg(null);
      setConfirmDel(false);
      setMode("loading");
      setShow(true);
    };
    if (!root) {
      maybeOpen();
      return;
    }
    const mo = new MutationObserver(() => maybeOpen());
    mo.observe(root, { attributes: true, attributeFilter: ["hidden"] });
    maybeOpen();
    return () => mo.disconnect();
  }, []);

  // load saved photos whenever the screen opens
  useEffect(() => {
    if (!show) return;
    let alive = true;
    loadPhotos()
      .then((p) => {
        if (!alive) return;
        setPhotos(p);
        const have = SLOTS.filter((s) => p[s]);
        setCur(have[0] || "front");
        setMode(have.length ? "view" : "empty");
      })
      .catch(() => {
        if (!alive) return;
        setPhotos({});
        setMode("empty");
        setMsg("Couldn't open saved photos.");
      });
    return () => {
      alive = false;
    };
  }, [show]);

  // object URLs for display
  useEffect(() => {
    const next: Partial<Record<Slot, string>> = {};
    SLOTS.forEach((s) => {
      const r = photos[s];
      if (r) next[s] = URL.createObjectURL(r.blob);
    });
    setUrls(next);
    return () => {
      Object.values(next).forEach((u) => u && URL.revokeObjectURL(u));
    };
  }, [photos]);

  const done = (): void => {
    setConfirmDel(false);
    document.documentElement.removeAttribute("data-pp-pending");
    setShow(false);
  };

  const onFile = async (slot: Slot, file: File | undefined): Promise<void> => {
    if (!file) return;
    setBusy(slot);
    setMsg(null);
    let rec: Rec;
    try {
      rec = await prepare(file);
    } catch {
      setBusy(null);
      setMsg("Couldn't read that photo.");
      return;
    }
    try {
      await savePhoto(slot, rec);
      askPersist();
      setPhotos((p) => ({ ...p, [slot]: rec }));
      setCur(slot);
      setMode("view");
    } catch {
      setMsg("Couldn't save. Storage may be full.");
    }
    setBusy(null);
  };

  const onDelete = async (): Promise<void> => {
    try {
      await deletePhoto(cur);
      const next = { ...photos };
      delete next[cur];
      setPhotos(next);
      const have = SLOTS.filter((s) => next[s]);
      if (have.length) setCur(have[0]);
      else setMode("empty");
    } catch {
      setMsg("Couldn't delete.");
    }
    setConfirmDel(false);
  };

  if (!show) return null;

  const pick = (slot: Slot): void => {
    const inp = inputs.current[slot];
    if (inp) {
      inp.value = "";
      inp.click();
    }
  };
  const fileInputs = SLOTS.map((s) => (
    <input
      key={s}
      ref={(el) => {
        inputs.current[s] = el;
      }}
      type="file"
      accept="image/*"
      hidden
      data-pp-file={s}
      onChange={(e) => {
        const f = e.target.files && e.target.files[0];
        void onFile(s, f || undefined);
      }}
    />
  ));

  return (
    <div className={"pp-root pp-" + mode} role="dialog" aria-label="Progress photo">
      <div className="pp-bg" />
      {fileInputs}
      {mode === "loading" ? <div className="pp-col" /> : null}

      {mode === "empty" ? (
        <div className="pp-col">
          <span className="pp-cap">Day 1</span>
          <h1 className="pp-title">Progress photo</h1>
          <div className="pp-slots">
            {SLOTS.map((s) => (
              <button key={s} className="pp-slot" data-pp-add={s} disabled={busy !== null} onClick={() => pick(s)}>
                <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                  <circle cx="12" cy="13" r="3.5" />
                </svg>
                <span>{busy === s ? "Saving…" : LABEL[s]}</span>
              </button>
            ))}
          </div>
          {msg ? <p className="pp-msg" role="alert">{msg}</p> : null}
          <button className="pp-link" data-pp-skip="" onClick={done}>
            Skip for now
          </button>
        </div>
      ) : null}

      {mode === "view" ? (
        <div className="pp-col pp-viewcol" onClick={() => !confirmDel && done()}>
          <div className="pp-stage">
            {urls[cur] ? <img className="pp-img" src={urls[cur]} alt={LABEL[cur] + " progress photo"} data-pp-img={cur} /> : null}
            <span className="pp-tag">{LABEL[cur]} · Day 1</span>
          </div>
          <div className="pp-bar" onClick={(e) => e.stopPropagation()}>
            <div className="pp-tabs">
              {SLOTS.map((s) =>
                photos[s] ? (
                  <button key={s} className={"pp-tab" + (s === cur ? " on" : "")} data-pp-tab={s} onClick={() => setCur(s)}>
                    {LABEL[s]}
                  </button>
                ) : (
                  <button key={s} className="pp-tab add" data-pp-add={s} disabled={busy !== null} onClick={() => pick(s)}>
                    {busy === s ? "…" : "+ " + LABEL[s]}
                  </button>
                )
              )}
            </div>
            <div className="pp-tools">
              <button className="pp-mini" data-pp-replace="" disabled={busy !== null} onClick={() => pick(cur)}>
                Replace
              </button>
              <button className="pp-mini" data-pp-delete="" onClick={() => setConfirmDel(true)}>
                Delete
              </button>
            </div>
          </div>
          {msg ? <p className="pp-msg" role="alert">{msg}</p> : null}
          <span className="pp-hint">Tap to continue</span>
          {confirmDel ? (
            <div className="pp-confirm" role="alertdialog" aria-label="Delete this photo?" onClick={(e) => e.stopPropagation()}>
              <b>Delete this photo?</b>
              <div className="pp-confirm-btns">
                <button className="pp-cbtn" data-pp-del-no="" onClick={() => setConfirmDel(false)}>
                  Cancel
                </button>
                <button className="pp-cbtn danger" data-pp-del-yes="" onClick={() => void onDelete()}>
                  Delete
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export const PHOTO_CSS = `
.pp-root { position: fixed; inset: 0; z-index: 400; background: #070914; color: #F7F5EE; overflow: hidden; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif; }
.pp-bg { position: absolute; inset: 0; background: radial-gradient(85% 58% at 50% 36%, rgba(35, 48, 102, 0.55) 0%, rgba(12, 17, 38, 0.88) 56%, #060812 100%); }
.pp-col { position: relative; z-index: 2; max-width: 430px; height: 100%; margin: 0 auto; box-sizing: border-box;
  padding: calc(env(safe-area-inset-top, 0px) + 24px) 22px calc(env(safe-area-inset-bottom, 0px) + 22px);
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.pp-cap { display: inline-flex; align-items: center; margin: 0 0 14px; padding: 5px 14px; border-radius: 999px; background: rgba(255, 209, 102, 0.14); color: #FFE08C; border: 1px solid rgba(255, 209, 102, 0.36); font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
.pp-title { margin: 0 0 26px; font-family: var(--font-display, "Oswald"), sans-serif; font-weight: 700; font-size: 44px; line-height: 1.05; letter-spacing: .03em; text-transform: uppercase; color: #FFFDF7; }
.pp-slots { display: flex; gap: 12px; width: 100%; justify-content: center; }
.pp-slot { flex: 1; max-width: 120px; aspect-ratio: 3 / 4; border-radius: 18px; border: 1.5px dashed rgba(255, 214, 120, 0.38); background: rgba(16, 22, 46, 0.72); color: #E8EEF9; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; font-family: var(--font-display, "Oswald"), sans-serif; font-size: 15px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; -webkit-tap-highlight-color: transparent; }
.pp-slot:active { border-color: #FFD166; background: rgba(255, 209, 102, 0.12); }
.pp-link { margin-top: 30px; padding: 10px 18px; background: none; border: none; color: #9BA7C8; font-size: 14px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; text-decoration: underline; text-underline-offset: 5px; text-decoration-color: rgba(255, 209, 102, 0.35); cursor: pointer; }
.pp-msg { margin: 16px 0 0; color: #FFD166; font-size: 14px; }
.pp-viewcol { padding-left: 12px; padding-right: 12px; justify-content: flex-start; cursor: pointer; }
.pp-stage { position: relative; flex: 1 1 auto; min-height: 0; width: 100%; display: flex; align-items: center; justify-content: center; }
.pp-img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 16px; border: 1px solid rgba(255, 214, 120, 0.28); box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65); background: #000; }
.pp-tag { position: absolute; left: 10px; top: 10px; padding: 4px 10px; background: rgba(7, 9, 20, 0.78); border: 1px solid rgba(255, 214, 120, 0.26); border-radius: 999px; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #FFE49E; }
.pp-bar { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 12px; }
.pp-tabs { display: flex; gap: 6px; }
.pp-tab { height: 34px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(16, 22, 46, 0.78); color: #D5DDF0; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.pp-tab.on { background: #FFD166; color: #160F02; border-color: #FFF0B8; }
.pp-tab.add { border-style: dashed; opacity: .82; }
.pp-tools { display: flex; gap: 4px; }
.pp-mini { height: 34px; padding: 0 8px; background: none; border: none; color: #9BA7C8; font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; text-decoration: underline; text-underline-offset: 4px; }
.pp-hint { margin-top: 10px; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: #8E9BBE; }
.pp-confirm { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(310px, 86vw); box-sizing: border-box; padding: 20px 18px; border-radius: 20px; background: #10162E; border: 1px solid rgba(255, 214, 120, 0.34); box-shadow: 0 20px 54px rgba(0, 0, 0, 0.7); }
.pp-confirm b { font-family: var(--font-display, "Oswald"), sans-serif; font-weight: 600; font-size: 22px; color: #FFFDF7; }
.pp-confirm-btns { display: flex; gap: 10px; margin-top: 14px; }
.pp-cbtn { flex: 1; height: 44px; border-radius: 12px; font-size: 15px; font-weight: 700; border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(255, 255, 255, 0.08); color: #F7F5EE; }
.pp-cbtn.danger { background: #DC3545; border-color: #FF6B7A; color: #fff; }
@media (max-height: 700px) { .pp-title { font-size: 38px; margin-bottom: 20px; } }
`;
