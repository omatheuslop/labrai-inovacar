// Cache para funcionar offline (ler a notificação sem sinal)
const V = "clareia-v1";
const ARQ = ["./", "index.html", "styles.css", "app.js", "data.js", "icon.svg", "manifest.webmanifest", "fonts/CormorantGaramond.ttf", "fonts/CormorantGaramond-Italic.ttf", "fonts/Inter.ttf"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(ARQ))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
