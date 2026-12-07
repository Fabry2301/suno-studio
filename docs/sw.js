// Service worker: rende l'app installabile e utilizzabile offline.
// I file dell'app si aggiornano da soli (prima la rete, poi la copia salvata).
// Cambia VERSION solo se aggiungi o rinomini file nella lista qui sotto.
const VERSION = "suno-studio-v3";
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./js/app.js",
  "./js/catalog.js",
  "./js/music.js",
  "./js/sanitize.js",
  "./js/prompts.js",
  "./js/claude.js",
  "./js/archive.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.png",
];
const SDK_HOST = "cdn.jsdelivr.net";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(APP_FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;               // le chiamate a Claude passano dirette
  const url = new URL(req.url);

  // File dell'app: prima la rete (per avere gli aggiornamenti), poi la copia salvata.
  // "no-cache" chiede sempre al server se il file è cambiato: senza, il browser può
  // mescolare per qualche minuto pagina nuova e script vecchio.
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: "no-cache" })
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
    );
    return;
  }

  // Libreria di Claude dal CDN: versione fissa, quindi basta la copia salvata.
  if (url.hostname === SDK_HOST) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
        return res;
      }))
    );
  }
});
