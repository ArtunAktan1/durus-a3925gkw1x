// Duruş Takip telefon formu: dosyalar telefona kaydedilir, internetsiz açılır.
// Yeni sürüm yayınlanınca SURUM değiştirilir; telefon internete çıkınca yeni dosyaları alır.
const SURUM = "durus-4";
const DOSYALAR = ["./", "index.html", "manifest.webmanifest", "ikon-192.png", "ikon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks =>
  Promise.all(ks.filter(k => k !== SURUM).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Önce internet (güncel sürüm), yoksa telefondaki kopya
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(y => { const k = y.clone(); caches.open(SURUM).then(c => c.put(e.request, k)); return y; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(y => y || caches.match("index.html"))));
});
