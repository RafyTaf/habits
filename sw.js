const CACHE = "habits-v27";
const ASSETS = [
  "./",
  "./index.html",
  "./app.js",
  "./manifest.webmanifest",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-192-maskable.png",
  "./icon-512-maskable.png",
  "./favicon-32.png",
  "./favicon.ico",
  "./fonts/oswald-400.woff2",
  "./fonts/oswald-600.woff2",
  "./fonts/oswald-700.woff2",
  "./fonts/bangers-400.woff2",
  "./tasks.json",
  "./audio/vo-day.mp3",
  "./audio/vo-identity.mp3",
  "./audio/vo-vow.mp3",
  "./audio/vo-mission.mp3",
  "./audio/vo-streak.mp3",
  "./audio/vo-objectives.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  // v24: never intercept media or Range requests. iOS Safari needs real 206 partial
  // responses to play <video>, and a cached 200 would break it.
  if (event.request.headers.has("range") || /\.(mp4|m4a|mov|webm)(\?|$)/i.test(new URL(event.request.url).pathname)) return;
  event.respondWith(
    (async () => {
      try {
        const fresh = await fetch(event.request);
        const cache = await caches.open(CACHE);
        cache.put(event.request, fresh.clone());
        return fresh;
      } catch (err) {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        return caches.match("./index.html");
      }
    })()
  );
});
