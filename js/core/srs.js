/* Repetición espaciada: variante de SM-2.
   Acierto en un elemento nuevo o vencido: el intervalo pasa a 1 día, luego 3 y después se multiplica por la facilidad.
   Fallo: vuelve a aprendizaje (repaso en 10 minutos) y la facilidad baja.
   Acertar antes del vencimiento no adelanta el intervalo (evita "dominar" con repeticiones seguidas). */
(function () {
  var DAY = 864e5, st = function () { return NJ.core.store.get(); };

  function review(key, ok) {
    var s = st(), it = s.srs[key], now = Date.now();
    if (!it) it = s.srs[key] = { i: 0, e: 2.5, n: 0, due: now, l: 0, c: 0, w: 0, last: 0 };
    var wasDue = it.due <= now, wasLearned = it.n >= 1;
    if (!s.rev) s.rev = { a: 0, c: 0 };
    if (wasDue && wasLearned) { s.rev.a++; if (ok) s.rev.c++; }
    if (ok) {
      it.c++;
      if (wasDue) {
        it.n++;
        it.i = it.n === 1 ? 1 : it.n === 2 ? 3 : Math.round(it.i * it.e);
        it.e = Math.min(3, it.e + 0.05);
        it.due = now + it.i * DAY;
      }
    } else {
      it.w++;
      if (it.n > 0) it.l++;
      it.n = 0; it.i = 0; it.e = Math.max(1.3, it.e - 0.2);
      it.due = now + 10 * 60 * 1000;
    }
    it.last = now;
    NJ.core.store.save();
    return it;
  }
  function keys(prefix) { return Object.keys(st().srs).filter(function (k) { return !prefix || k.indexOf(prefix) === 0; }); }
  function due(prefix) {
    var now = Date.now(), s = st();
    return keys(prefix).filter(function (k) { return s.srs[k].due <= now; })
      .sort(function (a, b) { return s.srs[a].due - s.srs[b].due; });
  }
  function weak(prefix) {
    var s = st();
    return keys(prefix).filter(function (k) { var it = s.srs[k]; return it.w > 0 && (it.w >= it.c || it.l >= 2 || it.n === 0); })
      .sort(function (a, b) { var x = s.srs[a], y = s.srs[b]; return (y.w - y.c) - (x.w - x.c); });
  }
  function status(key) {
    var it = st().srs[key];
    if (!it) return 'new';
    if (it.i >= 3) return 'mastered';
    if (it.n >= 1) return 'known';
    return 'learning';
  }
  function mastery(prefix) { var s = st(); return keys(prefix).filter(function (k) { return s.srs[k].i >= 3; }).length; }
  function known(prefix) { var s = st(); return keys(prefix).filter(function (k) { return s.srs[k].n >= 1 || s.srs[k].i >= 1; }).length; }
  function retention() { var r = st().rev; return r && r.a >= 5 ? r.c / r.a : null; }
  function dueCount() { return due().length; }
  function forecast(days) {
    var s = st(), now = Date.now(), out = [];
    for (var d = 0; d < days; d++) out.push(0);
    keys().forEach(function (k) { var x = Math.floor((s.srs[k].due - now) / DAY); if (x < 0) x = 0; if (x < days) out[x]++; });
    return out;
  }

  NJ.core.srs = { review: review, due: due, weak: weak, status: status, mastery: mastery, known: known, keys: keys,
    retention: retention, dueCount: dueCount, forecast: forecast };
})();
