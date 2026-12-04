/* Vocabulario, gramática, Real Japanese y situaciones reales. */
(function () {
  var D = NJ.data, S = NJ.core.store, SR = NJ.core.srs, L = NJ.core.level, Q = NJ.core.quiz, P = NJ.core.phon, U = NJ.ui, esc = U.esc, V = NJ.views;
  var REG = ['', 'Estándar / neutro', 'Coloquial', 'Informal', 'Muy informal / jerga', 'Vulgar u ofensivo'];

  var vf = { cat: null, q: '' };
  V.vocab = function (el) {
    var cats = Object.keys(D.vocabRaw); if (!vf.cat) vf.cat = cats[0];
    var c = L.counts();
    el.innerHTML = '<header class="vh"><h1>Vocabulario <span lang="ja" class="jp">語彙</span></h1><p>Cada palabra con escritura, lectura, romaji Hepburn, pronunciación por moras, significado y una oración de ejemplo.</p>' +
      '<div class="row wide"><span>Conocidas</span>' + U.meter(L.ratio(c.vocab)) + '<span class="num">' + c.vocab.k + '/' + c.vocab.t + '</span></div>' +
      '<div class="actions"><button class="btn primary" id="v-learn">Aprender ' + S.get().profile.newRate + ' palabras nuevas</button><button class="btn" id="v-cat">Practicar esta categoría</button></div></header>' +
      '<div class="filters"><input type="search" id="v-q" placeholder="Buscar en español, kana, kanji o romaji" value="' + esc(vf.q) + '" aria-label="Buscar palabra">' +
      '<div class="chips">' + cats.map(function (k) { return '<button class="chip f' + (k === vf.cat && !vf.q ? ' on' : '') + '" data-cat="' + esc(k) + '">' + esc(k) + '</button>'; }).join('') + '</div></div>' +
      '<div id="vq"></div><div class="words" id="v-list"></div>';
    function draw() {
      var q = vf.q.trim().toLowerCase();
      var list = q ? D.vocab.filter(function (v) { return v.m.toLowerCase().indexOf(q) >= 0 || v.w.indexOf(q) >= 0 || v.k.indexOf(P.toHira(q)) >= 0 || v.r.toLowerCase().indexOf(q) >= 0; })
        : D.vocab.filter(function (v) { return v.cat === vf.cat; });
      el.querySelector('#v-list').innerHTML = list.length ? list.map(function (v) { return U.wordCard(v); }).join('') : '<p class="empty">Sin resultados.</p>';
      U.bindSave(el.querySelector('#v-list'));
    }
    draw();
    el.querySelector('#v-q').oninput = function () { vf.q = this.value; draw(); };
    el.querySelectorAll('[data-cat]').forEach(function (b) { b.onclick = function () { vf.cat = b.dataset.cat; vf.q = ''; V.vocab(el); }; });
    el.querySelector('#v-learn').onclick = function () {
      var nx = L.nextVocab(S.get().profile.newRate); if (!nx.length) { U.toast('Has empezado todas las palabras disponibles.'); return; }
      V.learn(el.querySelector('#vq'), nx.map(function (v) { return U.wordCard(v); }), Q.shuffle(nx.map(Q.G.vocabMeaning).concat(nx.map(Q.G.vocabFromEs))), 'Palabras nuevas', function () { V.vocab(el); }, el);
    };
    el.querySelector('#v-cat').onclick = function () {
      var list = D.vocab.filter(function (v) { return v.cat === vf.cat; });
      V.runQuiz(el.querySelector('#vq'), Q.sample(list, 10).map(Q.G.vocab), vf.cat, function () { V.vocab(el); }, el);
    };
  };

  // ---------- Gramática ----------
  V.grammar = function (el, id) {
    if (id) return grammarLesson(el, id);
    var s = S.get(), units = {};
    D.grammar.forEach(function (g) { var k = g.lvl + '|' + g.unit; (units[k] = units[k] || []).push(g); });
    el.innerHTML = '<header class="vh"><h1>Gramática <span lang="ja" class="jp">文法</span></h1><p>Lecciones progresivas con reglas, tablas, ejemplos en japonés con romaji y traducción, y ejercicios. Una lección se marca como completada al terminar sus ejercicios con un 60 % o más.</p></header>' +
      Object.keys(units).map(function (k) {
        var p = k.split('|'), list = units[k];
        return '<section class="card"><h3>' + p[0] + ' · Unidad ' + p[1] + ' <small>(MCER orientativo ' + (p[0] === 'N5' ? 'A1' : 'A2') + ')</small></h3><div class="lessons">' + list.map(function (g) {
          return '<a class="lesson' + (s.done.grammar[g.id] ? ' done' : '') + '" href="#grammar-' + g.id + '"><b>' + esc(g.title) + '</b><span lang="ja">' + esc(g.pattern) + '</span></a>'; }).join('') + '</div></section>';
      }).join('') +
      '<section class="card"><h3>Niveles en preparación</h3>' + D.grammarPending.map(function (g) { return '<p class="pending"><b>' + g.lvl + ' (MCER orientativo ' + g.cefr + '):</b> todavía no disponible. Temas previstos: ' + esc(g.topics) + '.</p>'; }).join('') + '</section>';
  };
  function grammarLesson(el, id) {
    var g = D.grammar.find(function (x) { return x.id === id; });
    if (!g) { el.innerHTML = '<p class="empty">Lección no encontrada. <a href="#grammar">Volver</a></p>'; return; }
    var i = D.grammar.indexOf(g), nx = D.grammar[i + 1], pv = D.grammar[i - 1], done = S.get().done.grammar[g.id], showR = S.get().profile.showRomaji;
    el.innerHTML = '<a class="back" href="#grammar">← Gramática</a><header class="vh"><p class="eyebrow">' + g.lvl + ' · Unidad ' + g.unit + (done ? ' · completada' : '') + '</p><h1>' + esc(g.title) + '</h1><p class="pattern" lang="ja">' + esc(g.pattern) + '</p></header>' +
      '<section class="card prose">' + g.body.map(function (b) { return '<p>' + b + '</p>'; }).join('') +
      (g.table ? '<div class="scroll"><table class="gt"><thead><tr>' + g.table[0].map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        g.table.slice(1).map(function (r) { return '<tr>' + r.map(function (c, j) { return '<td' + (j ? ' lang="ja"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' : '') + '</section>' +
      '<section class="card"><h3>Ejemplos</h3>' + g.examples.map(function (e) { return '<div class="ex"><p lang="ja" class="jp">' + esc(e[0]) + '</p>' + (showR ? '<p class="ro">' + esc(e[1]) + '</p>' : '') + '<p class="es">' + esc(e[2]) + '</p></div>'; }).join('') + '</section>' +
      (g.notes.length ? '<section class="card note"><h3>Atención</h3>' + g.notes.map(function (n) { return '<p>' + esc(n) + '</p>'; }).join('') + '</section>' : '') +
      '<section class="card"><h3>Ejercicios</h3><div id="gq"><button class="btn primary" id="g-start">Empezar ' + g.ex.length + ' ejercicios</button></div></section>' +
      '<nav class="pager">' + (pv ? '<a href="#grammar-' + pv.id + '">← ' + esc(pv.title) + '</a>' : '<span></span>') + (nx ? '<a href="#grammar-' + nx.id + '">' + esc(nx.title) + ' →</a>' : '') + '</nav>';
    el.querySelector('#g-start').onclick = function () {
      var box = el.querySelector('#gq');
      Q.run(box, g.ex.map(function (e) { return Q.G.grammar(g, e); }), { onDone: function (res) {
        var rp = Q.report(res);
        if (rp.pct >= 0.6) S.markDone('grammar', g.id);
        box.innerHTML = Q.reportHTML(rp) + '<p>' + (rp.pct >= 0.6 ? 'Lección completada.' : 'Repasa la explicación e inténtalo de nuevo para completar la lección.') + '</p><div class="actions"><button class="btn" id="g-again">Repetir</button>' + (nx ? '<a class="btn primary" href="#grammar-' + nx.id + '">Siguiente lección</a>' : '') + '</div>';
        box.querySelector('#g-again').onclick = function () { grammarLesson(el, id); setTimeout(function () { el.querySelector('#g-start').click(); }, 0); };
        U.achToast();
      } });
    };
  }

  // ---------- Real Japanese ----------
  V.slangCard = function (x) {
    var showR = S.get().profile.showRomaji;
    return '<article class="slang reg' + x.reg + '"><header><div><div class="w" lang="ja">' + esc(x.jp) + '</div><div class="ro">' + esc(x.r) + ' · <span class="pr">' + esc(/^[ぁ-んァ-ンー〜]+$/.test(x.jp) ? P.pron(x.jp.replace('〜', '')) : x.r) + '</span></div></div>' + U.saveBtn('slang:' + x.id) + '</header>' +
      '<p class="m">' + esc(x.m) + '</p>' +
      '<div class="regbar" aria-label="Nivel de informalidad ' + x.reg + ' de 5">' + [1, 2, 3, 4, 5].map(function (n) { return '<i class="' + (n <= x.reg ? 'on' : '') + '"></i>'; }).join('') + '<span>' + REG[x.reg] + '</span></div>' +
      (x.flags.length ? '<div class="chips">' + x.flags.map(function (f) { return '<span class="chip warn">' + esc(f) + '</span>'; }).join('') + '</div>' : '') +
      '<dl class="facts"><div><dt>Cuándo se usa</dt><dd>' + esc(x.use) + '</dd></div><div><dt>Cuándo NO usarla</dt><dd>' + esc(x.avoid) + '</dd></div><div><dt>Nota</dt><dd>' + esc(x.note) + '</dd></div></dl>' +
      '<div class="dialog">' + x.dlg.map(function (d) { return '<div class="line"><b lang="ja">' + esc(d[0]) + '</b><div><p lang="ja" class="jp">' + esc(d[1]) + '</p>' + (showR ? '<p class="ro">' + esc(d[2]) + '</p>' : '') + '<p class="es">' + esc(d[3]) + '</p></div></div>'; }).join('') + '</div></article>';
  };
  var rf = 'Todas';
  V.real = function (el) {
    var filters = ['Todas', 'Estándar y coloquial', 'Informal y jerga', 'Con advertencia'];
    var list = D.slang.filter(function (x) {
      return rf === 'Todas' || (rf === 'Estándar y coloquial' && x.reg <= 2) || (rf === 'Informal y jerga' && x.reg >= 3 && x.reg <= 4) ||
        (rf === 'Con advertencia' && (x.reg === 5 || x.flags.some(function (f) { return /ofens|vulgar|anticuado|regional|pasajera/.test(f); })));
    });
    el.innerHTML = '<header class="vh"><h1>Real Japanese <span lang="ja" class="jp">リアルな日本語</span></h1><p>El japonés que se oye entre amigos, en redes y en el anime. La jerga <b>no es japonés estándar</b>: cada expresión indica su nivel de informalidad, cuándo usarla y cuándo no, y advierte si es vulgar, ofensiva, anticuada o regional.</p>' +
      '<div class="actions"><button class="btn primary" id="r-prac">Practicar expresiones</button></div></header>' +
      '<section class="card"><h3>¿Con quién hablas? El registro cambia</h3><table class="stack"><thead><tr><th>Interlocutor</th><th>Registro</th><th>Ejemplo</th></tr></thead><tbody>' +
      D.audiences.map(function (a) { return '<tr><td>' + esc(a[0]) + '</td><td>' + esc(a[1]) + '</td><td lang="ja" class="jp">' + esc(a[2]) + '</td></tr>'; }).join('') + '</tbody></table></section>' +
      '<section class="card"><h3>Lo mismo, en tres registros</h3><div class="regs">' + D.registers.map(function (r) {
        return '<div class="regcard"><b>' + esc(r.es) + '</b>' + r.rows.map(function (x) { return '<div><small>' + esc(x[0]) + '</small><span lang="ja" class="jp">' + esc(x[1]) + '</span><i>' + esc(x[2]) + '</i></div>'; }).join('') + '</div>'; }).join('') + '</div></section>' +
      '<div class="filters"><div class="chips">' + filters.map(function (f) { return '<button class="chip f' + (f === rf ? ' on' : '') + '" data-rf="' + f + '">' + f + '</button>'; }).join('') + '</div></div>' +
      '<div id="rq"></div><div class="slangs">' + list.map(V.slangCard).join('') + '</div>';
    U.bindSave(el);
    el.querySelectorAll('[data-rf]').forEach(function (b) { b.onclick = function () { rf = b.dataset.rf; V.real(el); }; });
    el.querySelector('#r-prac').onclick = function () {
      var pick = Q.sample(D.slang, 8);
      V.runQuiz(el.querySelector('#rq'), pick.map(function (x, i) { return i % 2 ? Q.G.slangRegister(x) : Q.G.slangMeaning(x); }), 'Real Japanese', function () { V.real(el); }, el);
    };
  };

  // ---------- Situaciones reales ----------
  V.scenarios = function (el, id) {
    if (id) return scenario(el, id);
    var s = S.get();
    el.innerHTML = '<header class="vh"><h1>Situaciones reales <span lang="ja" class="jp">場面</span></h1><p>Diálogos completos de la vida cotidiana con su vocabulario, la gramática que usan y las expresiones naturales que los libros suelen omitir.</p></header>' +
      '<div class="scgrid">' + D.scenarios.map(function (x) {
        return '<a class="sccard' + (s.done.scenario[x.id] ? ' done' : '') + '" href="#scenario-' + x.id + '"><span class="chip">' + x.lvl + '</span><b>' + esc(x.title) + '</b><span>' + esc(x.place) + '</span></a>'; }).join('') + '</div>';
  };
  function scenario(el, id) {
    var x = D.scenarios.find(function (v) { return v.id === id; });
    if (!x) { el.innerHTML = '<p class="empty">Situación no encontrada. <a href="#scenarios">Volver</a></p>'; return; }
    var i = D.scenarios.indexOf(x), nx = D.scenarios[i + 1];
    el.innerHTML = '<a class="back" href="#scenarios">← Situaciones</a><header class="vh"><p class="eyebrow">' + x.lvl + ' · ' + esc(x.place) + '</p><h1>' + esc(x.title) + '</h1><p>' + esc(x.context) + '</p>' +
      '<div class="actions"><label class="check"><input type="checkbox" id="sc-r" checked> Romaji</label><label class="check"><input type="checkbox" id="sc-t" checked> Traducción</label><button class="btn sm" id="sc-step">Leer línea a línea</button></div></header>' +
      '<section class="card dialog big" id="sc-d">' + x.lines.map(function (l, n) { return '<div class="line" data-n="' + n + '"><b lang="ja">' + esc(l[0]) + '</b><div><p lang="ja" class="jp">' + esc(l[1]) + '</p><p class="ro">' + esc(l[2]) + '</p><p class="es">' + esc(l[3]) + '</p></div></div>'; }).join('') + '</section>' +
      '<section class="grid2"><div class="card"><h3>Vocabulario</h3><table class="stack"><thead><tr><th>Palabra</th><th>Lectura</th><th>Romaji</th><th>Significado</th></tr></thead><tbody>' + x.vocab.map(function (v) { var p = v.split('|');
        return '<tr><td lang="ja" class="jp">' + esc(p[0]) + '</td><td lang="ja">' + esc(p[1]) + '</td><td>' + esc(p[2]) + '</td><td>' + esc(p[3]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="card"><h3>Gramática</h3><ul class="plain">' + x.grammar.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul><h3>Japonés natural</h3><ul class="plain">' + x.natural.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div></section>' +
      '<section class="card"><h3>Comprueba</h3><div id="scq"><button class="btn primary" id="sc-go">Responder ' + x.q.length + ' preguntas</button></div></section>' +
      (nx ? '<nav class="pager"><span></span><a href="#scenario-' + nx.id + '">' + esc(nx.title) + ' →</a></nav>' : '');
    var d = el.querySelector('#sc-d');
    el.querySelector('#sc-r').onchange = function () { d.classList.toggle('nor', !this.checked); };
    el.querySelector('#sc-t').onchange = function () { d.classList.toggle('not', !this.checked); };
    el.querySelector('#sc-step').onclick = function () {
      var lines = d.querySelectorAll('.line'), shown = d.classList.contains('stepping') ? d.querySelectorAll('.line.vis').length : 0;
      if (!d.classList.contains('stepping')) { d.classList.add('stepping'); lines[0].classList.add('vis'); this.textContent = 'Siguiente línea'; return; }
      if (shown < lines.length) lines[shown].classList.add('vis');
      if (shown + 1 >= lines.length) { this.textContent = 'Mostrar todo'; d.classList.remove('stepping'); lines.forEach(function (l) { l.classList.remove('vis'); }); this.textContent = 'Leer línea a línea'; }
    };
    el.querySelector('#sc-go').onclick = function () {
      var box = el.querySelector('#scq');
      Q.run(box, x.q.map(function (q) { return Q.G.scenario(x, q); }), { onDone: function (res) {
        var rp = Q.report(res); if (rp.pct >= 0.5) S.markDone('scenario', x.id);
        box.innerHTML = Q.reportHTML(rp) + (nx ? '<a class="btn primary" href="#scenario-' + nx.id + '">Siguiente situación</a>' : ''); U.achToast(); } });
    };
  }
})();
