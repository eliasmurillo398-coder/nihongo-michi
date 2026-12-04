/* Práctica, exámenes, simulacro N5 y modo intensivo diario. */
(function () {
  var D = NJ.data, S = NJ.core.store, SR = NJ.core.srs, L = NJ.core.level, Q = NJ.core.quiz, U = NJ.ui, esc = U.esc, V = NJ.views;

  // Ejecuta un cuestionario dentro de "box" con cabecera y botón de salida
  V.runQuiz = function (box, qs, title, onExit, scrollRoot) {
    qs = qs.filter(Boolean);
    box.innerHTML = '<section class="card quizwrap"><div class="qhead"><h3>' + esc(title) + '</h3><button class="btn sm" data-exit>Salir</button></div><div class="qarea"></div></section>';
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var r = Q.run(box.querySelector('.qarea'), qs, { onDone: function (res) {
      if (!res.length) return;
      box.querySelector('.qarea').innerHTML = Q.reportHTML(Q.report(res)) + '<div class="actions"><button class="btn primary" data-exit2>Continuar</button></div>';
      box.querySelector('[data-exit2]').onclick = function () { onExit ? onExit() : (box.innerHTML = ''); };
      U.achToast();
    } });
    box.querySelector('[data-exit]').onclick = function () { if (r) r.stop(); onExit ? onExit() : (box.innerHTML = ''); };
  };

  // Presenta fichas una a una y después lanza el cuestionario
  V.learn = function (box, cards, qs, title, onExit) {
    var i = 0;
    function show() {
      box.innerHTML = '<section class="card quizwrap"><div class="qhead"><h3>' + esc(title) + ' · ficha ' + (i + 1) + ' de ' + cards.length + '</h3><button class="btn sm" data-exit>Salir</button></div>' +
        '<div class="learncard">' + cards[i] + '</div><div class="actions"><button class="btn primary" data-next>' + (i + 1 < cards.length ? 'Siguiente ficha' : 'Ponerme a prueba') + '</button></div></section>';
      U.bindSave(box); U.bindTrace(box);
      box.querySelector('[data-exit]').onclick = function () { onExit ? onExit() : (box.innerHTML = ''); };
      box.querySelector('[data-next]').onclick = function () { i++; if (i < cards.length) show(); else V.runQuiz(box, qs, title, onExit); };
    }
    show(); box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function allGrammarEx(filter) {
    var out = [];
    D.grammar.forEach(function (g) { g.ex.forEach(function (e) { if (!filter || filter(e, g)) out.push(Q.G.grammar(g, e)); }); });
    return out;
  }
  function learnedOrAll(prefix, all, map) {
    var keys = SR.keys(prefix); return keys.length >= 4 ? keys.map(function (k) { return Q.resolve(k).raw; }) : all;
  }

  // Simulacro N5: vocabulario y kanji, gramática y lectura
  function mockN5() {
    var qs = [];
    Q.sample(D.kanji, 6).forEach(function (k) { qs.push(Q.G.kanjiReading(k)); });
    Q.sample(D.vocab, 6).forEach(function (v) { qs.push(Q.G.vocabMeaning(v)); });
    Q.sample(allGrammarEx(function (e, g) { return g.lvl === 'N5'; }), 10).forEach(function (q) { qs.push(q); });
    var rd = Q.sample(D.reading, 1)[0]; rd.q.forEach(function (q) { qs.push(Q.G.reading(rd, q)); });
    qs.forEach(function (q) { q.cat = q.cat === 'Gramática' ? 'Gramática (文法)' : q.cat === 'Lectura' ? 'Lectura (読解)' : 'Vocabulario y kanji (文字・語彙)'; });
    return qs;
  }

  V.practice = function (el) {
    var due = SR.dueCount(), weak = SR.weak().length, s = S.get();
    var units = {}; D.grammar.forEach(function (g) { var k = g.lvl + ' · Unidad ' + g.unit; (units[k] = units[k] || []).push(g); });
    var tiles = [
      ['srs', 'Repaso inteligente (SRS)', due + ' vencidos', 'Lo que toca repasar hoy según tu memoria.'],
      ['weak', 'Mis errores frecuentes', weak + ' elementos', 'Vuelve a lo que más fallas.'],
      ['hira', 'Hiragana', 'lectura y escritura', 'Reconocer y producir kana.'],
      ['kata', 'Katakana', 'lectura y escritura', 'Incluye combinaciones extendidas.'],
      ['kmean', 'Kanji: significado', 'reconocimiento', 'Del kanji a su significado y al revés.'],
      ['kread', 'Kanji: lecturas', 'on y kun en contexto', 'La lectura cambia según la palabra.'],
      ['vje', 'Vocabulario JP → ES', 'comprensión', ''],
      ['vej', 'Vocabulario ES → JP', 'producción', ''],
      ['part', 'Partículas', 'は が を に で…', 'Las partículas son el esqueleto de la frase.'],
      ['err', 'Corrección de errores', 'encuentra el fallo', ''],
      ['order', 'Construcción de oraciones', 'ordena las piezas', ''],
      ['tr', 'Traducción', 'español ↔ japonés', ''],
      ['real', 'Real Japanese', 'registro y contexto', '']
    ];
    el.innerHTML = '<header class="vh"><h1>Práctica y evaluaciones</h1><p>Ejercicios por destreza, exámenes por unidad, comprensión lectora y simulacro N5. Cada respuesta alimenta tu repetición espaciada y tu registro de errores.</p></header>' +
      '<div id="pq"></div>' +
      '<section class="tiles">' + tiles.map(function (t) { return '<button class="tile" data-p="' + t[0] + '"><b>' + t[1] + '</b><span>' + t[2] + '</span>' + (t[3] ? '<small>' + t[3] + '</small>' : '') + '</button>'; }).join('') + '</section>' +
      '<section class="card"><h3>Comprensión lectora</h3><div class="lessons">' + D.reading.map(function (r) {
        return '<button class="lesson' + (s.done.reading[r.id] ? ' done' : '') + '" data-read="' + r.id + '"><b lang="ja">' + esc(r.title) + '</b><span>' + r.lvl + ' · ' + r.q.length + ' preguntas</span></button>'; }).join('') + '</div></section>' +
      '<section class="card"><h3>Exámenes por unidad</h3><div class="lessons">' + Object.keys(units).map(function (u) {
        return '<button class="lesson" data-unit="' + esc(u) + '"><b>' + esc(u) + '</b><span>' + units[u].map(function (g) { return g.title; }).join(' · ') + '</span></button>'; }).join('') + '</div></section>' +
      '<section class="card mock"><div><h3>Simulacro JLPT N5</h3><p>' + 'Unas 24 preguntas en las tres secciones del examen: vocabulario y kanji (文字・語彙), gramática (文法) y lectura (読解). Se cronometra y al final recibes un informe de fortalezas y debilidades. No incluye la sección de comprensión auditiva del JLPT real, porque la app no usa audio.</p></div><button class="btn primary big" id="p-mock">Empezar simulacro</button></section>';
    var box = el.querySelector('#pq');
    function go(qs, title) { V.runQuiz(box, qs, title, function () { V.practice(el); }); }
    el.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () {
      var p = b.dataset.p, qs;
      if (p === 'srs') { var d = SR.due().slice(0, 20); if (!d.length) { U.toast('No tienes repasos vencidos. ¡Al día!'); return; } go(d.map(Q.G.fromKey), 'Repaso inteligente'); }
      else if (p === 'weak') {
        var w = SR.weak().slice(0, 12).map(Q.G.fromKey);
        var tags = Object.keys(s.errors).filter(function (t) { return s.errors[t].n > (s.errors[t].fixed || 0); });
        w = w.concat(Q.sample(allGrammarEx(function (e, g) { return tags.indexOf(e.tag) >= 0; }), 6));
        if (!w.length) { U.toast('No hay errores pendientes de reforzar.'); return; } go(Q.shuffle(w), 'Errores frecuentes');
      }
      else if (p === 'hira' || p === 'kata') { var sc = p === 'hira' ? 'h' : 'k'; go(Q.sample(Q.kana.filter(function (k) { return k.script === sc; }), 15).map(Q.G.kana), p === 'hira' ? 'Hiragana' : 'Katakana'); }
      else if (p === 'kmean') go(Q.sample(learnedOrAll('kanji:', D.kanji), 12).map(function (k, i) { return i % 2 ? Q.G.kanjiFromMeaning(k) : Q.G.kanjiMeaning(k); }), 'Kanji: significado');
      else if (p === 'kread') go(Q.sample(learnedOrAll('kanji:', D.kanji), 12).map(Q.G.kanjiReading), 'Kanji: lecturas');
      else if (p === 'vje') go(Q.sample(learnedOrAll('vocab:', D.vocab), 12).map(Q.G.vocabMeaning), 'Vocabulario JP → ES');
      else if (p === 'vej') go(Q.sample(learnedOrAll('vocab:', D.vocab), 12).map(Q.G.vocabFromEs), 'Vocabulario ES → JP');
      else if (p === 'part') go(Q.sample(allGrammarEx(function (e) { return /partícula|に vs で|は vs が|から/.test(e.tag || ''); }), 12), 'Partículas');
      else if (p === 'err') go(Q.sample(allGrammarEx(function (e) { return e.t === 'err'; }), 12), 'Corrección de errores');
      else if (p === 'order') go(Q.sample(allGrammarEx(function (e) { return e.t === 'order'; }), 12), 'Construcción de oraciones');
      else if (p === 'tr') {
        qs = allGrammarEx(function (e) { return e.t === 'tr' || e.t === 'order'; });
        D.vocab.slice(0, 200).forEach(function (v) { if (v.ex) qs.push({ tag: 'traducción JP → ES', cat: 'Traducción', prompt: 'Traduce al español:', jp: v.ex.jp, options: Q.shuffle([v.ex.es].concat(Q.sample(D.vocab.filter(function (x) { return x !== v; }), 3).map(function (x) { return x.ex.es; }))), answer: v.ex.es }); });
        go(Q.sample(qs, 12), 'Traducción');
      }
      else if (p === 'real') go(Q.sample(D.slang, 10).map(function (x, i) { return i % 2 ? Q.G.slangRegister(x) : Q.G.slangMeaning(x); }), 'Real Japanese');
    }; });
    el.querySelectorAll('[data-read]').forEach(function (b) { b.onclick = function () {
      var r = D.reading.find(function (x) { return x.id === b.dataset.read; }), showR = s.profile.showRomaji;
      box.innerHTML = '<section class="card quizwrap"><div class="qhead"><h3 lang="ja">' + esc(r.title) + '</h3><button class="btn sm" data-exit>Salir</button></div>' +
        '<div class="passage big" lang="ja">' + esc(r.jp) + '</div><details><summary>Ver lectura en romaji</summary><p class="ro">' + esc(r.r) + '</p></details>' +
        '<details><summary>Ver traducción</summary><p>' + esc(r.es) + '</p></details><div class="actions"><button class="btn primary" data-go>Responder preguntas</button></div></section>';
      box.scrollIntoView({ behavior: 'smooth' });
      box.querySelector('[data-exit]').onclick = function () { V.practice(el); };
      box.querySelector('[data-go]').onclick = function () {
        var area = box.querySelector('.quizwrap'), host = document.createElement('div'); area.querySelector('.actions').replaceWith(host);
        Q.run(host, r.q.map(function (q) { return Q.G.reading(r, q); }), { onDone: function (res) { var rp = Q.report(res); if (rp.pct >= 0.5) S.markDone('reading', r.id);
          host.innerHTML = Q.reportHTML(rp) + '<button class="btn primary" data-back>Volver</button>'; host.querySelector('[data-back]').onclick = function () { V.practice(el); }; U.achToast(); } });
      };
    }; });
    el.querySelectorAll('[data-unit]').forEach(function (b) { b.onclick = function () {
      var u = b.dataset.unit, list = units[u], qs = [];
      list.forEach(function (g) { g.ex.forEach(function (e) { qs.push(Q.G.grammar(g, e)); }); });
      runExam(box, Q.shuffle(qs), 'Examen ' + u, 'unit', function () { V.practice(el); });
    }; });
    el.querySelector('#p-mock').onclick = function () { runExam(box, mockN5(), 'Simulacro JLPT N5', 'N5', function () { V.practice(el); }); };
  };

  function runExam(box, qs, label, type, onExit) {
    var t0 = Date.now();
    box.innerHTML = '<section class="card quizwrap"><div class="qhead"><h3>' + esc(label) + '</h3><span class="timer" aria-live="off">0:00</span><button class="btn sm" data-exit>Abandonar</button></div><div class="qarea"></div></section>';
    box.scrollIntoView({ behavior: 'smooth' });
    var tm = box.querySelector('.timer'), iv = setInterval(function () { if (!document.body.contains(tm)) return clearInterval(iv); var s = Math.floor((Date.now() - t0) / 1000); tm.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 1000);
    var r = Q.run(box.querySelector('.qarea'), qs, { onDone: function (res) {
      clearInterval(iv);
      var rp = Q.report(res), st = S.get(), min = Math.max(1, Math.round((Date.now() - t0) / 60000));
      st.exams.push({ type: type, label: label, d: Date.now(), score: rp.ok, total: rp.n, cats: rp.cats }); S.addMinutes(min); S.save();
      var verdict = type === 'N5' ? (rp.pct >= 0.8 ? 'Nivel N5 sólido en vocabulario, gramática y lectura.' : rp.pct >= 0.6 ? 'Cerca del nivel N5: refuerza los temas indicados.' : 'Aún en camino hacia N5: sigue con el modo intensivo diario.') : '';
      box.querySelector('.qarea').innerHTML = '<h3>Informe</h3>' + Q.reportHTML(rp) + (verdict ? '<p><b>' + verdict + '</b> (Orientativo: el JLPT real tiene otra puntuación y además evalúa la comprensión auditiva.)</p>' : '') +
        '<p class="hint">Tiempo: ' + min + ' min.</p><div class="actions"><button class="btn primary" data-ok>Volver</button></div>';
      box.querySelector('[data-ok]').onclick = onExit; U.achToast();
    } });
    box.querySelector('[data-exit]').onclick = function () { clearInterval(iv); if (r) r.stop(); onExit(); };
  }

  // ---------- Modo intensivo ----------
  var BLOCKS = [
    ['review', 'Repaso inteligente', 'Vocabulario anterior, kanji olvidados y conceptos difíciles.'],
    ['writing', 'Escritura japonesa', 'Nuevos caracteres o kanji y práctica de lecturas.'],
    ['vocab', 'Vocabulario', 'Palabras nuevas con pronunciación y ejemplos.'],
    ['grammar', 'Gramática', 'Una estructura, ejemplos y ejercicios.'],
    ['talk', 'Japonés conversacional', 'Una situación real o una expresión natural.'],
    ['eval', 'Evaluación rápida', 'Selección, traducción, completar, kanji y corrección de errores.']
  ];
  V.intensive = function (el) {
    var p = S.get().profile, dur = p.sessionMinutes;
    function plan() {
      var per = dur / 6;
      el.querySelector('#plan').innerHTML = BLOCKS.map(function (b, i) { return '<li><b>' + (per % 1 ? per.toFixed(1) : per) + ' min</b><div><span>' + b[1] + '</span><small>' + b[2] + '</small></div></li>'; }).join('');
      el.querySelectorAll('[data-dur]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.dur === dur); });
    }
    el.innerHTML = '<header class="vh"><h1>Modo intensivo diario</h1><p>Una sesión completa que combina las seis áreas. El contenido se adapta: repasa lo que vence en tu SRS, insiste en tus errores y regula los elementos nuevos según tu precisión.</p></header>' +
      '<section class="card intro"><div><h3>Duración</h3><div class="seg">' + [15, 30, 45, 60].map(function (m) { return '<button data-dur="' + m + '">' + m + ' min</button>'; }).join('') + '</div>' +
      '<p class="hint">Cada bloque tiene un temporizador orientativo. Puedes pasar al siguiente cuando quieras. Elementos nuevos por bloque ahora mismo: <b>' + p.newRate + '</b>.</p>' +
      '<button class="btn primary big" id="i-go">Empezar sesión</button></div><ol class="plan" id="plan"></ol></section>';
    plan();
    el.querySelectorAll('[data-dur]').forEach(function (b) { b.onclick = function () { dur = +b.dataset.dur; p.sessionMinutes = dur; S.save(); plan(); }; });
    el.querySelector('#i-go').onclick = function () { session(el, dur); };
  };

  function session(el, dur) {
    var p = S.get().profile, scale = dur / 30, nNew = Math.max(2, Math.round(p.newRate * scale)), t0 = Date.now(), all = [], bi = 0, blockT, iv;
    var learnedToday = [];
    function header() {
      return '<div class="ihead"><div class="steps">' + BLOCKS.map(function (b, i) { return '<span class="' + (i < bi ? 'done' : i === bi ? 'cur' : '') + '">' + (i + 1) + '<em>' + b[1] + '</em></span>'; }).join('') + '</div>' +
        '<div class="itime"><span>Bloque</span><b id="i-bt">--:--</b><span>Sesión</span><b id="i-st">0:00</b><button class="btn sm" id="i-skip">Saltar bloque</button><button class="btn sm" id="i-end">Terminar</button></div></div>';
    }
    function fmt(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
    function tick() {
      var bt = el.querySelector('#i-bt'), stt = el.querySelector('#i-st'); if (!bt) { clearInterval(iv); return; }
      var left = dur * 60 / 6 - (Date.now() - blockT) / 1000;
      bt.textContent = left > 0 ? fmt(left) : 'tiempo cumplido'; bt.classList.toggle('over', left <= 0);
      stt.textContent = fmt((Date.now() - t0) / 1000);
    }
    function block() {
      if (bi >= BLOCKS.length) return end();
      blockT = Date.now();
      el.innerHTML = header() + '<section class="card iblock"><h2>' + BLOCKS[bi][1] + '</h2><p class="hint">' + BLOCKS[bi][2] + '</p><div id="ib"></div></section>';
      el.querySelector('#i-skip').onclick = function () { bi++; block(); };
      el.querySelector('#i-end').onclick = end;
      clearInterval(iv); iv = setInterval(tick, 1000); tick();
      var box = el.querySelector('#ib'), id = BLOCKS[bi][0];
      function quiz(qs) { qs = qs.filter(Boolean); if (!qs.length) { box.innerHTML = '<p class="empty">Nada pendiente en este bloque.</p><button class="btn primary" id="i-n">Siguiente bloque</button>'; box.querySelector('#i-n').onclick = function () { bi++; block(); }; return; }
        Q.run(box, qs, { onDone: function (res) { all = all.concat(res); bi++; block(); } }); }
      function learnThen(cards, qs) {
        var i = 0; (function show() {
          box.innerHTML = '<p class="hint">Ficha ' + (i + 1) + ' de ' + cards.length + '</p><div class="learncard">' + cards[i] + '</div><div class="actions"><button class="btn primary" id="i-c">' + (i + 1 < cards.length ? 'Siguiente ficha' : 'Ponerme a prueba') + '</button></div>';
          U.bindSave(box); U.bindTrace(box);
          box.querySelector('#i-c').onclick = function () { i++; if (i < cards.length) show(); else quiz(qs); };
        })();
      }
      if (id === 'review') {
        var keys = SR.due().concat(SR.weak()).filter(function (k, i, a) { return a.indexOf(k) === i; }).slice(0, Math.round(8 * scale));
        if (!keys.length) { box.innerHTML = '<p>No hay nada vencido: tu memoria está al día. Pasamos a contenido nuevo.</p><button class="btn primary" id="i-n">Continuar</button>'; box.querySelector('#i-n').onclick = function () { bi++; block(); }; return; }
        quiz(keys.map(Q.G.fromKey));
      } else if (id === 'writing') {
        if (!L.kanaDone()) {
          var kn = L.nextKana(nNew); learnedToday = learnedToday.concat(kn.map(function (k) { return k.key; }));
          learnThen(kn.map(function (k) { return '<div class="kmodal"><div class="kbig" lang="ja">' + esc(k.ch) + '</div><div><h2>' + esc(k.r) + '</h2><p>Pronunciación: <b>' + esc(NJ.core.phon.pron(k.ch)) + '</b></p>' +
            (D.kana.notes[NJ.core.phon.toHira(k.ch)] ? '<p class="note">' + esc(D.kana.notes[NJ.core.phon.toHira(k.ch)]) + '</p>' : '') + '</div></div>' + U.traceHTML(k.ch); }),
            Q.shuffle(kn.map(Q.G.kanaRead).concat(kn.map(Q.G.kanaWrite))));
        } else {
          var kj = L.nextKanji(Math.max(2, Math.round(nNew * 0.6))); learnedToday = learnedToday.concat(kj.map(function (k) { return 'kanji:' + k.c; }));
          if (!kj.length) return quiz(Q.sample(D.kanji, 6).map(Q.G.kanjiReading));
          learnThen(kj.map(U.kanjiDetail), Q.shuffle(kj.map(Q.G.kanjiMeaning).concat(kj.map(Q.G.kanjiReading))));
        }
      } else if (id === 'vocab') {
        var vs = L.nextVocab(nNew); learnedToday = learnedToday.concat(vs.map(function (v) { return 'vocab:' + v.w; }));
        if (!vs.length) return quiz(Q.sample(D.vocab, 8).map(Q.G.vocab));
        learnThen(vs.map(function (v) { return U.wordCard(v); }), Q.shuffle(vs.map(Q.G.vocabMeaning).concat(vs.map(Q.G.vocabFromEs))));
      } else if (id === 'grammar') {
        var g = L.nextGrammar() || Q.sample(D.grammar, 1)[0];
        box.innerHTML = '<p class="eyebrow">' + g.lvl + '</p><h3>' + esc(g.title) + '</h3><p class="pattern" lang="ja">' + esc(g.pattern) + '</p>' + g.body.map(function (b) { return '<p>' + b + '</p>'; }).join('') +
          g.examples.slice(0, 3).map(function (e) { return '<div class="ex"><p lang="ja" class="jp">' + esc(e[0]) + '</p>' + (p.showRomaji ? '<p class="ro">' + esc(e[1]) + '</p>' : '') + '<p class="es">' + esc(e[2]) + '</p></div>'; }).join('') +
          '<div class="actions"><button class="btn primary" id="i-g">Hacer los ejercicios</button><a class="btn" href="#grammar-' + g.id + '" target="_self">Lección completa</a></div>';
        box.querySelector('#i-g').onclick = function () {
          var qs = g.ex.map(function (e) { return Q.G.grammar(g, e); });
          Q.run(box, qs, { onDone: function (res) { all = all.concat(res); if (Q.report(res).pct >= 0.6) S.markDone('grammar', g.id); bi++; block(); } });
        };
      } else if (id === 'talk') {
        var sc = L.nextScenario();
        if (sc) {
          box.innerHTML = '<h3>' + esc(sc.title) + '</h3><p class="hint">' + esc(sc.context) + '</p><div class="dialog">' + sc.lines.map(function (l) { return '<div class="line"><b lang="ja">' + esc(l[0]) + '</b><div><p lang="ja" class="jp">' + esc(l[1]) + '</p>' + (p.showRomaji ? '<p class="ro">' + esc(l[2]) + '</p>' : '') + '<p class="es">' + esc(l[3]) + '</p></div></div>'; }).join('') + '</div>' +
            '<ul class="plain">' + sc.natural.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul><div class="actions"><button class="btn primary" id="i-t">Comprobar</button></div>';
          box.querySelector('#i-t').onclick = function () { Q.run(box, sc.q.map(function (q) { return Q.G.scenario(sc, q); }), { onDone: function (res) { all = all.concat(res); if (Q.report(res).pct >= 0.5) S.markDone('scenario', sc.id); bi++; block(); } }); };
        } else {
          var sl = L.nextSlang(2); if (!sl.length) sl = Q.sample(D.slang, 2);
          learnThen(sl.map(V.slangCard), sl.map(Q.G.slangMeaning).concat(sl.map(Q.G.slangRegister)));
        }
      } else if (id === 'eval') {
        var qs = [];
        learnedToday.slice(0, Math.round(5 * scale)).forEach(function (k) { qs.push(Q.G.fromKey(k)); });
        var tags = Object.keys(S.get().errors);
        qs = qs.concat(Q.sample(D.grammar.reduce(function (a, g) { return a.concat(g.ex.filter(function (e) { return tags.indexOf(e.tag) >= 0 || S.get().done.grammar[g.id]; }).map(function (e) { return Q.G.grammar(g, e); })); }, []), Math.round(3 * scale)));
        SR.weak().slice(0, 2).forEach(function (k) { qs.push(Q.G.fromKey(k)); });
        if (qs.length < 4) qs = qs.concat(Q.sample(D.vocab, 4).map(Q.G.vocab));
        quiz(Q.shuffle(qs).slice(0, Math.round(8 * scale) + 2));
      }
    }
    function end() {
      clearInterval(iv);
      var ok = all.filter(function (r) { return r.ok; }).length, acc = all.length ? ok / all.length : 0, min = Math.max(1, Math.round((Date.now() - t0) / 60000));
      var completed = bi >= BLOCKS.length;
      if (completed || all.length >= 5) S.finishSession(min, acc, all.length); else S.addMinutes(min);
      var rp = Q.report(all);
      el.innerHTML = '<header class="vh"><h1>' + (completed ? 'Sesión completada' : 'Sesión terminada') + '</h1><p>' + min + ' min · ' + all.length + ' respuestas · racha de ' + S.streak() + (S.streak() === 1 ? ' día' : ' días') + '.</p></header>' +
        '<section class="card">' + (all.length ? Q.reportHTML(rp) : '<p class="empty">No respondiste ninguna pregunta.</p>') +
        '<p class="hint">Elementos nuevos en la próxima sesión: <b>' + S.get().profile.newRate + '</b> (se ajusta según tu precisión: ≥85 % sube, <60 % baja).</p>' +
        (!completed && all.length < 5 ? '<p class="hint">La sesión no cuenta para tu objetivo semanal porque terminó muy pronto.</p>' : '') +
        '<div class="actions"><a class="btn primary" href="#dashboard">Ir al inicio</a><a class="btn" href="#progress">Ver mi progreso</a></div></section>';
      U.achToast();
    }
    block();
  }
})();
