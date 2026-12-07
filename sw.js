/* Service worker: la app funciona sin conexión tras la primera visita.
   Al cambiar archivos de la app, sube VERSION para que los móviles descarguen la nueva versión. */
var VERSION = 'nj-v2';
var FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/data/kana.js', 'js/data/kanji.js', 'js/data/vocab.js', 'js/data/grammar.js', 'js/data/slang.js',
  'js/data/scenarios.js', 'js/data/reading.js', 'js/data/phonetics.js',
  'js/core/phon.js', 'js/core/store.js', 'js/core/srs.js', 'js/core/quiz.js', 'js/core/level.js', 'js/core/ui.js',
  'js/views/home.js', 'js/views/script.js', 'js/views/learn.js', 'js/views/practice.js', 'js/app.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION && k.indexOf('nj-') === 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  // Fuentes de Google: se guardan la primera vez para usarlas sin conexión
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(VERSION + '-fonts').then(function (c) {
      return c.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; });
      });
    }).catch(function () { return fetch(req); }));
    return;
  }
  if (url.origin !== self.location.origin) return;
  // Archivos de la app: primero la caché, si no la red
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    });
  }).catch(function () { return caches.match('index.html'); }));
});
