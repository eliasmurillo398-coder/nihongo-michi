/* Dashboard, ruta de aprendizaje, progreso, biblioteca y ajustes. */
(function () {
  var D = NJ.data, S = NJ.core.store, SR = NJ.core.srs, L = NJ.core.level, Q = NJ.core.quiz, U = NJ.ui, esc = U.esc, V = NJ.views;

  function kanjiOfDay() { var d = new Date(), n = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(); return D.kanji[n % D.kanji.length]; }

  V.dashboard = function (el) {
    var s = S.get(), lv = L.level(), c = L.counts(), wk = S.week(), streak = S.streak(), due = SR.dueCount(), k = kanjiOfDay();
    var ng = L.nextGrammar(), nsc = L.nextScenario(), ret = SR.retention();
    var circ = 2 * Math.PI * 52, sessP = Math.min(1, wk.sessions / s.profile.weeklySessions);
    var weak = Object.keys(s.errors).map(function (t) { return [t, s.errors[t]]; }).filter(function (x) { return x[1].n > (x[1].fixed || 0); })
      .sort(function (a, b) { return (b[1].n - (b[1].fixed || 0)) - (a[1].n - (a[1].fixed || 0)); }).slice(0, 3);
    var rec = [];
    if (due) rec.push(['#practice', 'Tienes ' + due + ' elementos para repasar hoy', 'El repaso a tiempo es lo que fija la memoria a largo plazo.']);
    if (weak.length) rec.push(['#practice', 'Refuerza: ' + weak.map(function (w) { return w[0]; }).join(', '), 'Son tus errores más frecuentes. Volverán en el modo intensivo.']);
    if (c.hira.k < 46) rec.push(['#hiragana', 'Completa el hiragana (' + c.hira.k + '/46)', 'Es la base de todo lo demás.']);
    else if (c.kata.k < 46) rec.push(['#katakana', 'Completa el katakana (' + c.kata.k + '/46)', 'Lo necesitarás para préstamos y nombres extranjeros.']);
    if (ng) rec.push(['#grammar-' + ng.id, 'Siguiente lección: ' + ng.title, ng.lvl + ' · ' + ng.pattern]);
    if (nsc) rec.push(['#scenario-' + nsc.id, 'Situación real: ' + nsc.title, nsc.place]);

    el.innerHTML =
      '<section class="hero">' +
        '<div class="hero-main"><p class="eyebrow">' + esc(lv.label) + '</p><h1>おかえり。<br>Hoy toca avanzar un poco más.</h1>' +
        '<div class="levels"><div><span>JLPT</span><b>' + lv.jlpt + '</b>' + U.meter(lv.p) + '<small>' + U.pct(lv.p) + ' de la etapa</small></div>' +
        '<div><span>MCER (orientativo)</span><b>' + lv.cefr + '</b><small>No hay equivalencia oficial exacta con el JLPT</small></div></div>' +
        '<div class="actions"><a class="btn primary big" href="#intensive">Empezar sesión intensiva · ' + s.profile.sessionMinutes + ' min</a>' +
        (due ? '<a class="btn" href="#practice">Repasar ' + due + ' vencidos</a>' : '') + '</div></div>' +
        '<div class="hero-pic"><svg viewBox="0 0 140 140" class="ring" aria-label="Racha de ' + streak + ' días"><circle cx="70" cy="70" r="52" class="track"/><circle cx="70" cy="70" r="52" class="val" stroke-dasharray="' + (circ * sessP) + ' ' + circ + '" transform="rotate(-90 70 70)"/></svg>' +
        '<div class="ring-in"><b>' + streak + '</b><span>' + (streak === 1 ? 'día de racha' : 'días de racha') + '</span></div>' +
        '<div class="week">' + wk.days.map(function (d) { return '<span class="' + (d.active ? 'on' : '') + (d.future ? ' fut' : '') + '" title="' + d.k + '">' + d.label + '</span>'; }).join('') + '</div></div>' +
      '</section>' +
      '<section class="grid3">' +
        '<div class="card"><h3>Objetivo semanal</h3><div class="goal"><span>Sesiones</span><b>' + wk.sessions + ' / ' + s.profile.weeklySessions + '</b></div>' + U.meter(wk.sessions / s.profile.weeklySessions) +
        '<div class="goal"><span>Minutos</span><b>' + wk.minutes + ' / ' + s.profile.weeklyMinutes + '</b></div>' + U.meter(wk.minutes / s.profile.weeklyMinutes) +
        '<div class="goal"><span>Precisión de la semana</span><b>' + (wk.answers ? U.pct(wk.correct / wk.answers) : '—') + '</b></div></div>' +
        '<div class="card kday" data-k="' + k.c + '"><h3>Kanji del día</h3><div class="kd"><span lang="ja">' + k.c + '</span><div><b>' + esc(k.m) + '</b><p lang="ja">' + esc(k.on.concat(k.kun).slice(0, 4).join('・')) + '</p><p class="ex" lang="ja">' + esc(k.ex.jp) + '</p></div></div><button class="btn">Ver ficha</button></div>' +
        '<div class="card"><h3>Tu avance</h3>' +
        [['Hiragana', c.hira], ['Katakana', c.kata], ['Kanji N5', c.kanji], ['Vocabulario', c.vocab], ['Gramática N5', c.g5]].map(function (r) {
          return '<div class="row"><span>' + r[0] + '</span>' + U.meter(L.ratio(r[1])) + '<span class="num">' + r[1].k + '/' + r[1].t + '</span></div>'; }).join('') +
        '<div class="goal"><span>Retención de vocabulario y kanji</span><b>' + (ret === null ? 'aún sin datos' : U.pct(ret)) + '</b></div></div>' +
      '</section>' +
      '<section class="card"><h3>Recomendado para ti</h3><div class="recs">' + rec.slice(0, 4).map(function (r) {
        return '<a class="rec" href="' + r[0] + '"><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span></a>'; }).join('') + '</div></section>';
    el.querySelector('.kday').onclick = function () { U.modal(U.kanjiDetail(k)); };
  };

  V.path = function (el) {
    var c = L.counts(), lv = L.level(), s = S.get();
    var mock = s.exams.filter(function (e) { return e.type === 'N5'; }).length;
    function item(href, name, x, extra) { var p = L.ratio(x); return '<a class="pitem' + (p >= 1 ? ' done' : '') + '" href="' + href + '"><span>' + name + '</span>' + U.meter(p) + '<small>' + x.k + '/' + x.t + (extra || '') + '</small></a>'; }
    el.innerHTML = '<header class="vh"><h1>Mi ruta de aprendizaje</h1><p>Del cero a la conversación natural, por etapas. Cada etapa indica su referencia JLPT y, aparte, su referencia orientativa en el MCER.</p></header>' +
      '<ol class="path">' +
      '<li class="stage' + (lv.stage === 'Fundamentos' ? ' cur' : '') + '"><div class="sh"><b>Etapa 1 · Fundamentos</b><span>Pre-A1</span></div><p>Los dos silabarios y el sistema de sonidos del japonés.</p>' +
        item('#hiragana', 'Hiragana básico', c.hira) + item('#katakana', 'Katakana básico', c.kata) + item('#hiragana', 'Dakuten, yōon y combinaciones', c.kanaX) + item('#pronunciation', 'Pronunciación y fonética', c.phon) + '</li>' +
      '<li class="stage' + (lv.stage === 'N5' ? ' cur' : '') + '"><div class="sh"><b>Etapa 2 · JLPT N5</b><span>MCER orientativo A1</span></div><p>Frases básicas, kanji esenciales y situaciones cotidianas.</p>' +
        item('#kanji', 'Kanji N5', c.kanji) + item('#vocab', 'Vocabulario N5', c.vocab) + item('#grammar', 'Gramática N5', c.g5) +
        item('#scenarios', 'Situaciones reales N5', c.s5) + item('#practice', 'Comprensión lectora', c.read) + item('#practice', 'Simulacro N5', { k: Math.min(1, mock), t: 1 }, ' realizado') + '</li>' +
      '<li class="stage' + (lv.stage === 'N4' ? ' cur' : '') + '"><div class="sh"><b>Etapa 3 · JLPT N4</b><span>MCER orientativo A2</span></div><p>Permiso, obligación, potencial, condicionales, keigo y situaciones del trabajo.</p>' +
        item('#grammar', 'Gramática N4', c.g4) + item('#scenarios', 'Situaciones reales N4', c.s4) + item('#real', 'Real Japanese (slang)', c.slang) +
        '<p class="pending">Parcial: los kanji (unos 170 más) y el vocabulario de N4 están en preparación.</p></li>' +
      D.grammarPending.map(function (g, i) {
        return '<li class="stage locked"><div class="sh"><b>Etapa ' + (4 + i) + ' · JLPT ' + g.lvl + '</b><span>MCER orientativo ' + g.cefr + (g.lvl === 'N1' ? '–C2' : '') + '</span></div><p class="pending">En preparación: todavía no hay contenido. Temas previstos: ' + esc(g.topics) + '.</p></li>'; }).join('') +
      '</ol>';
  };

  V.progress = function (el) {
    var s = S.get(), c = L.counts(), ret = SR.retention();
    var tot = Object.values(s.days).reduce(function (a, d) { return { a: a.a + d.a, c: a.c + d.c, min: a.min + d.min }; }, { a: 0, c: 0, min: 0 });
    var days = []; for (var i = 13; i >= 0; i--) { var d = new Date(); d.setDate(d.getDate() - i); var k = S.today(d); days.push({ k: k, v: s.days[k] || { a: 0, min: 0 }, l: d.getDate() }); }
    var maxA = Math.max(10, Math.max.apply(null, days.map(function (x) { return x.v.a; })));
    var fc = SR.forecast(7), maxF = Math.max(5, Math.max.apply(null, fc));
    var errs = Object.keys(s.errors).map(function (t) { return [t, s.errors[t]]; }).sort(function (a, b) { return b[1].n - a[1].n; });
    el.innerHTML = '<header class="vh"><h1>Mi progreso</h1><p>Todo se guarda en este navegador. Puedes exportarlo desde Ajustes.</p></header>' +
      '<section class="stats">' +
      [['Racha actual', S.streak() + (S.streak() === 1 ? ' día' : ' días')], ['Mejor racha', S.bestStreak() + (S.bestStreak() === 1 ? ' día' : ' días')], ['XP', s.xp], ['Respuestas', tot.a], ['Precisión', tot.a ? U.pct(tot.c / tot.a) : '—'], ['Retención', ret === null ? '—' : U.pct(ret)], ['Minutos de estudio', tot.min], ['Sesiones intensivas', s.sessions.length]]
        .map(function (x) { return '<div class="stat"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join('') + '</section>' +
      '<section class="grid2"><div class="card"><h3>Actividad, últimos 14 días</h3><div class="bars">' + days.map(function (x) {
        return '<div class="bar" title="' + x.k + ': ' + x.v.a + ' respuestas"><i style="height:' + Math.round(x.v.a / maxA * 100) + '%"></i><span>' + x.l + '</span></div>'; }).join('') + '</div><p class="hint">Respuestas por día.</p></div>' +
      '<div class="card"><h3>Repasos previstos, próximos 7 días</h3><div class="bars">' + fc.map(function (n, i) {
        return '<div class="bar alt" title="' + n + ' repasos"><i style="height:' + Math.round(n / maxF * 100) + '%"></i><span>' + (i === 0 ? 'hoy' : '+' + i) + '</span></div>'; }).join('') + '</div><p class="hint">Elementos del SRS que vencen cada día.</p></div></section>' +
      '<section class="card"><h3>Dominio por módulo</h3><p class="hint">"Conocido" = acertado al menos una vez sin fallo posterior. "Dominado" = intervalo de repaso de 3 días o más.</p>' +
      [['Hiragana', c.hira], ['Katakana', c.kata], ['Kanji N5', c.kanji], ['Vocabulario N5', c.vocab]].map(function (r) {
        return '<div class="row"><span>' + r[0] + '</span>' + U.meter(L.ratio(r[1])) + '<span class="num">' + r[1].k + ' conocidos · ' + r[1].m + ' dominados / ' + r[1].t + '</span></div>'; }).join('') +
      [['Gramática N5', c.g5], ['Gramática N4', c.g4], ['Situaciones', { k: c.s5.k + c.s4.k, t: c.s5.t + c.s4.t }], ['Lecturas', c.read], ['Real Japanese', c.slang]].map(function (r) {
        return '<div class="row"><span>' + r[0] + '</span>' + U.meter(L.ratio(r[1])) + '<span class="num">' + r[1].k + '/' + r[1].t + '</span></div>'; }).join('') + '</section>' +
      '<section class="card"><h3>Registro de errores frecuentes</h3>' + (errs.length ? '<table class="stack"><thead><tr><th>Tema</th><th>Errores</th><th>Aciertos después</th><th>Último ejemplo</th></tr></thead><tbody>' +
        errs.slice(0, 15).map(function (e) { return '<tr><td>' + esc(e[0]) + '</td><td class="num">' + e[1].n + '</td><td class="num">' + (e[1].fixed || 0) + '</td><td lang="ja">' + esc(e[1].ex) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="empty">Todavía no hay errores registrados.</p>') + '</section>' +
      '<section class="card"><h3>Evaluaciones</h3>' + (s.exams.length ? '<table class="stack"><thead><tr><th>Fecha</th><th>Tipo</th><th>Resultado</th></tr></thead><tbody>' +
        s.exams.slice().reverse().slice(0, 12).map(function (e) { return '<tr><td>' + new Date(e.d).toLocaleDateString('es') + '</td><td>' + esc(e.label || e.type) + '</td><td class="num">' + e.score + '/' + e.total + ' (' + U.pct(e.score / e.total) + ')</td></tr>'; }).join('') + '</tbody></table>' : '<p class="empty">Aún no has hecho ningún examen. Encontrarás los exámenes en Práctica.</p>') + '</section>' +
      '<section class="card"><h3>Logros</h3><div class="achs">' + S.ACH.map(function (a) {
        var got = s.ach[a.id]; return '<div class="ach' + (got ? ' got' : '') + '"><b>' + esc(a.t) + '</b><span>' + esc(a.d) + '</span>' + (got ? '<small>' + new Date(got).toLocaleDateString('es') + '</small>' : '') + '</div>'; }).join('') + '</div></section>';
  };

  V.library = function (el) {
    var s = S.get(), items = s.saved.map(Q.resolve).filter(Boolean);
    var groups = { vocab: 'Palabras', kanji: 'Kanji', slang: 'Real Japanese', kana: 'Kana' };
    el.innerHTML = '<header class="vh"><h1>Mi biblioteca</h1><p>Lo que guardas con el botón Guardar en cualquier módulo aparece aquí, para repasarlo cuando quieras.</p>' +
      (items.length ? '<button class="btn primary" id="libq">Repasar mis ' + items.length + ' elementos</button>' : '') + '</header><div id="libbody"></div>';
    var body = el.querySelector('#libbody');
    if (!items.length) { body.innerHTML = '<p class="empty">Tu biblioteca está vacía. Pulsa Guardar en una palabra, un kanji o una expresión.</p>'; return; }
    body.innerHTML = Object.keys(groups).map(function (t) {
      var g = items.filter(function (x) { return x.type === t; }); if (!g.length) return '';
      return '<section class="card"><h3>' + groups[t] + ' (' + g.length + ')</h3><div class="libgrid">' + g.map(function (x) {
        return '<div class="libitem" data-key="' + esc(x.key) + '"><span lang="ja" class="jp">' + esc(x.jp) + '</span><small lang="ja">' + esc(x.reading) + '</small><span>' + esc(x.meaning) + '</span>' + U.saveBtn(x.key) + '</div>'; }).join('') + '</div></section>';
    }).join('');
    U.bindSave(body);
    body.querySelectorAll('.libitem').forEach(function (n) { n.onclick = function () { var x = Q.resolve(n.dataset.key);
      if (x.type === 'kanji') U.modal(U.kanjiDetail(x.raw)); else if (x.type === 'vocab') U.modal(U.wordCard(x.raw)); else if (x.type === 'slang') U.modal(V.slangCard(x.raw)); }; });
    el.querySelector('#libq').onclick = function () {
      var qs = Q.shuffle(items).slice(0, 20).map(function (x) { return Q.G.fromKey(x.key); });
      V.runQuiz(body, qs, 'Repaso de la biblioteca', function () { V.library(el); });
    };
  };

  V.ajustes = function (el) {
    var p = S.get().profile;
    el.innerHTML = '<header class="vh"><h1>Ajustes</h1></header>' +
      '<section class="card form"><h3>Preferencias</h3>' +
      '<label>Tema <select id="st-theme"><option value="auto">Automático (según el sistema)</option><option value="light">Claro</option><option value="dark">Oscuro</option></select></label>' +
      '<label class="check"><input type="checkbox" id="st-romaji"> Mostrar romaji en las oraciones de ejemplo (desactívalo cuando leas kana con soltura)</label>' +
      '<label>Duración por defecto de la sesión intensiva <select id="st-min"><option>15</option><option>30</option><option>45</option><option>60</option></select></label>' +
      '<label>Objetivo semanal de sesiones <input type="number" id="st-ws" min="1" max="14"></label>' +
      '<label>Objetivo semanal de minutos <input type="number" id="st-wm" min="15" max="1500" step="15"></label>' +
      '<p class="hint">Elementos nuevos por bloque (se ajusta automáticamente según tu precisión): <b>' + p.newRate + '</b></p></section>' +
      '<section class="card form"><h3>Copia de seguridad</h3><p class="hint">El progreso se guarda solo en este navegador' + (S.isMemoryOnly() ? ' (<b>ahora mismo el navegador no permite guardar: el progreso se perderá al cerrar</b>)' : '') + '. Copia este texto para trasladarlo a otro dispositivo.</p>' +
      '<textarea id="st-exp" rows="4" readonly></textarea><div class="actions"><button class="btn" id="st-copy">Copiar</button></div>' +
      '<label>Importar progreso <textarea id="st-imp" rows="3" placeholder="Pega aquí el texto exportado"></textarea></label><div class="actions"><button class="btn" id="st-doimp">Importar</button></div><p id="st-msg" class="hint" aria-live="polite"></p></section>' +
      '<section class="card form"><h3>Reiniciar</h3><p class="hint">Borra todo el progreso de este navegador.</p><div class="actions"><button class="btn danger" id="st-reset">Reiniciar progreso</button></div></section>' +
      '<section class="card"><h3>Estado de esta versión</h3><ul class="plain">' +
      '<li><b>Implementado:</b> hiragana y katakana completos, ' + D.kanji.length + ' kanji N5, ' + D.vocab.length + ' palabras, ' + D.grammar.length + ' lecciones de gramática (N5 y N4), ' + D.slang.length + ' expresiones de Real Japanese, ' + D.scenarios.length + ' situaciones reales, ' + D.reading.length + ' lecturas, guía de pronunciación, modo intensivo, SRS, exámenes y simulacro N5.</li>' +
      '<li><b>No implementado todavía:</b> animación del orden de trazos, reconocimiento de escritura a mano, kanji y vocabulario de N4 a N1, gramática de N3 a N1, sincronización entre dispositivos.</li>' +
      '<li>La app no usa audio: toda la pronunciación se describe por escrito (romaji Hepburn y división en moras).</li></ul></section>';
    var $ = function (id) { return el.querySelector('#' + id); };
    $('st-theme').value = p.theme; $('st-romaji').checked = p.showRomaji; $('st-min').value = String(p.sessionMinutes); $('st-ws').value = p.weeklySessions; $('st-wm').value = p.weeklyMinutes;
    $('st-exp').value = S.exportJSON();
    function upd() { p.theme = $('st-theme').value; p.showRomaji = $('st-romaji').checked; p.sessionMinutes = +$('st-min').value;
      p.weeklySessions = Math.max(1, +$('st-ws').value || 5); p.weeklyMinutes = Math.max(15, +$('st-wm').value || 150); S.save(); NJ.app.applyTheme(); }
    ['st-theme', 'st-romaji', 'st-min', 'st-ws', 'st-wm'].forEach(function (id) { $(id).onchange = upd; });
    $('st-copy').onclick = function () { var t = $('st-exp'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(function () { $('st-msg').textContent = 'Copiado.'; }, function () { $('st-msg').textContent = 'Selecciona el texto y cópialo manualmente.'; }); };
    $('st-doimp').onclick = function () { try { S.importJSON($('st-imp').value); $('st-msg').textContent = 'Progreso importado.'; NJ.app.applyTheme(); } catch (e) { $('st-msg').textContent = 'No se pudo importar: ' + e.message; } };
    $('st-reset').onclick = function () {
      var b = this; if (b.dataset.confirm) { S.reset(); $('st-msg').textContent = ''; NJ.app.go('dashboard'); return; }
      b.dataset.confirm = '1'; b.textContent = 'Pulsa otra vez para confirmar: se borrará todo';
    };
  };
})();
