/* Escritura: hiragana, katakana, kanji y pronunciación. */
(function () {
  var D = NJ.data, S = NJ.core.store, SR = NJ.core.srs, L = NJ.core.level, Q = NJ.core.quiz, P = NJ.core.phon, U = NJ.ui, esc = U.esc, V = NJ.views;
  var tabState = { h: 'basic', k: 'basic' };

  function kanaItem(ch) { return Q.kana.find(function (k) { return k.ch === ch; }); }
  function cell(ch) {
    if (!ch) return '<span class="kc empty" aria-hidden="true"></span>';
    var it = kanaItem(ch); if (!it) return '<span class="kc empty"></span>';
    return '<button class="kc ' + SR.status(it.key) + '" data-ch="' + esc(ch) + '"><span lang="ja">' + esc(ch) + '</span><small>' + esc(it.r) + '</small></button>';
  }
  function kanaModal(ch, script) {
    var it = kanaItem(ch), h = P.toHira(ch), row = D.kana.basic.concat(D.kana.dakuten).find(function (r) { return r.chars.indexOf(h) >= 0; });
    var words = script === 'h' ? (row && D.kana.rowWords[row.id] || []) : D.kana.loanwords.filter(function (w) { return w[0].indexOf(ch) >= 0; }).slice(0, 4);
    var other = script === 'h' ? P.toKata(ch) : P.toHira(ch);
    U.modal('<div class="kmodal"><div class="kbig" lang="ja">' + esc(ch) + '</div><div><h2>' + esc(it.r) + '</h2>' +
      '<p>Pronunciación: <b>' + esc(P.pron(ch)) + '</b> · ' + (script === 'h' ? 'Katakana' : 'Hiragana') + ' equivalente: <span lang="ja" class="jp">' + esc(other) + '</span></p>' +
      (D.kana.notes[h] ? '<p class="note">' + esc(D.kana.notes[h]) + '</p>' : '') +
      (words.length ? '<h3>Palabras de ejemplo</h3><ul class="plain">' + words.map(function (w) { return '<li><span lang="ja" class="jp">' + esc(w[0]) + '</span> · ' + esc(w[1]) + ' · <span class="pr">' + esc(P.pron(w[0])) + '</span> · ' + esc(w[2]) + '</li>'; }).join('') + '</ul>' : '') +
      U.saveBtn(it.key) + '</div></div>' + U.traceHTML(ch));
  }

  function kanaView(el, script) {
    var c = L.counts(), name = script === 'h' ? 'Hiragana' : 'Katakana', T = function (s) { return script === 'h' ? s : P.toKata(s); };
    var tabs = [['basic', 'Básicos (46)'], ['dakuten', 'Dakuten'], ['yoon', 'Combinaciones (yōon)'], ['rules', 'Reglas']];
    if (script === 'k') tabs.splice(3, 0, ['ext', 'Sonidos extranjeros'], ['loan', 'Préstamos y nombres']);
    var tab = tabState[script];
    var x = script === 'h' ? c.hira : c.kata;
    var h = '<header class="vh"><h1>' + name + ' <span lang="ja" class="jp">' + (script === 'h' ? 'ひらがな' : 'カタカナ') + '</span></h1>' +
      '<p>' + (script === 'h' ? 'El silabario base: palabras japonesas, partículas y terminaciones gramaticales.' : 'Para préstamos de otros idiomas, nombres extranjeros, onomatopeyas y énfasis.') + '</p>' +
      '<div class="row wide"><span>Básicos conocidos</span>' + U.meter(L.ratio(x)) + '<span class="num">' + x.k + '/46</span></div>' +
      '<div class="actions"><button class="btn primary" id="k-learn">Aprender los siguientes</button><button class="btn" id="k-all">Practicar lo aprendido</button></div></header>' +
      '<nav class="tabs" role="tablist">' + tabs.map(function (t) { return '<button role="tab" aria-selected="' + (t[0] === tab) + '" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</nav><div class="tabbody">';
    if (tab === 'basic' || tab === 'dakuten') {
      var rows = tab === 'basic' ? D.kana.basic : D.kana.dakuten;
      h += '<div class="ktable"><div class="khead"><span></span><span>a</span><span>i</span><span>u</span><span>e</span><span>o</span><span></span></div>' +
        rows.map(function (r) { return '<div class="krow"><span class="rl">' + esc(r.label) + '</span>' + r.chars.map(function (ch) { return cell(ch && T(ch)); }).join('') +
          '<button class="btn sm" data-row="' + r.id + '">Practicar</button></div>'; }).join('') + '</div>' +
        '<p class="hint">Colores: gris = nuevo · borde = en aprendizaje · indigo = conocido · relleno = dominado. Toca un carácter para ver su ficha y calcarlo.</p>';
    } else if (tab === 'yoon') {
      h += '<p>Un carácter de la columna i + や/ゆ/よ pequeños forma una sola mora: き + ゃ = きゃ (kya), no "ki-ya". Compara: <span lang="ja" class="jp">びょういん</span> (byōin, hospital) y <span lang="ja" class="jp">びよういん</span> (biyōin, peluquería).</p>' +
        '<div class="ktable y">' + D.kana.yoon.map(function (r, i) { return '<div class="krow">' + r.map(function (ch) { return cell(T(ch)); }).join('') + '<button class="btn sm" data-yoon="' + i + '">Practicar</button></div>'; }).join('') + '</div>';
    } else if (tab === 'ext') {
      h += '<p>Combinaciones creadas para reproducir sonidos de otros idiomas: ファ (fa) en ファン, ティ (ti) en パーティー, ウェ (we) en ウェブ.</p><div class="ktable y wrap">' + D.kana.extended.map(cell).join('') + '</div>';
    } else if (tab === 'loan') {
      h += '<table class="stack"><thead><tr><th>Katakana</th><th>Romaji</th><th>Pronunciación</th><th>Significado</th><th>Origen</th></tr></thead><tbody>' +
        D.kana.loanwords.map(function (w) { return '<tr><td lang="ja" class="jp">' + esc(w[0]) + '</td><td>' + esc(w[1]) + '</td><td class="pr">' + esc(P.pron(w[0])) + '</td><td>' + esc(w[2]) + '</td><td>' + esc(w[3]) + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<p class="hint">Los préstamos se adaptan a la fonética japonesa: casi todas las consonantes van seguidas de vocal (Supein, no "Spein"), y las vocales largas se marcan con ー.</p>';
    } else {
      h += '<div class="grid2">' +
        '<div class="card"><h3>っ pequeña: consonante doble</h3><p>Una pausa tensa de una mora antes de la consonante: <span lang="ja" class="jp">' + T('きって') + '</span> (kitte), <span lang="ja" class="jp">' + T('まっちゃ') + '</span> (matcha). En katakana: <span lang="ja" class="jp">チケット</span> (chiketto).</p></div>' +
        '<div class="card"><h3>Vocales largas</h3><p>Hiragana: se añade la vocal (あ, い, う; え+い y お+う son las más frecuentes): <span lang="ja" class="jp">おかあさん, せんせい, がっこう</span>. Katakana: guion ー: <span lang="ja" class="jp">コーヒー, ゲーム</span>.</p></div>' +
        '<div class="card"><h3>Partículas は, へ, を</h3><p>Cuando funcionan como partículas, は se lee <b>wa</b>, へ se lee <b>e</b> y を se lee <b>o</b>: <span lang="ja" class="jp">わたしは がっこうへ いきます</span>.</p></div>' +
        '<div class="card"><h3>Hiragana frente a katakana</h3><ul class="plain">' + D.kana.differences.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul></div></div>';
    }
    el.innerHTML = h + '</div><div id="kq"></div>';

    el.querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { tabState[script] = b.dataset.tab; kanaView(el, script); }; });
    el.querySelectorAll('.kc[data-ch]').forEach(function (b) { b.onclick = function () { kanaModal(b.dataset.ch, script); }; });
    function quizOf(chars, title) {
      var items = chars.filter(Boolean).map(kanaItem).filter(Boolean);
      var qs = Q.shuffle(items.map(Q.G.kanaRead).concat(items.map(Q.G.kanaWrite)));
      V.runQuiz(el.querySelector('#kq'), qs, title, function () { kanaView(el, script); }, el);
    }
    el.querySelectorAll('[data-row]').forEach(function (b) { b.onclick = function () {
      var r = D.kana.basic.concat(D.kana.dakuten).find(function (x) { return x.id === b.dataset.row; });
      quizOf(r.chars.map(function (ch) { return ch && T(ch); }), name + ': fila ' + r.label); }; });
    el.querySelectorAll('[data-yoon]').forEach(function (b) { b.onclick = function () { quizOf(D.kana.yoon[+b.dataset.yoon].map(T), name + ': combinaciones'); }; });
    el.querySelector('#k-learn').onclick = function () {
      var srs = S.get().srs, pre = 'kana:' + script;
      var next = Q.kana.filter(function (k) { return k.key.indexOf(pre + ':') === 0 && !srs[k.key]; });
      if (!next.length) next = Q.kana.filter(function (k) { return k.key.indexOf(pre + 'x:') === 0 && !srs[k.key]; });
      next = next.slice(0, 5);
      if (!next.length) { U.toast('Ya has empezado todos los caracteres. Usa "Practicar lo aprendido".'); return; }
      V.learn(el.querySelector('#kq'), next.map(function (k) {
        return '<div class="kmodal"><div class="kbig" lang="ja">' + esc(k.ch) + '</div><div><h2>' + esc(k.r) + '</h2><p>Pronunciación: <b>' + esc(P.pron(k.ch)) + '</b></p>' +
          (D.kana.notes[P.toHira(k.ch)] ? '<p class="note">' + esc(D.kana.notes[P.toHira(k.ch)]) + '</p>' : '') + '</div></div>'; }),
        Q.shuffle(next.map(Q.G.kanaRead).concat(next.map(Q.G.kanaWrite))), 'Nuevos caracteres', function () { kanaView(el, script); }, el);
    };
    el.querySelector('#k-all').onclick = function () {
      var keys = SR.keys('kana:' + script).filter(function (k) { return /^kana:(h|k)x?:/.test(k); });
      var srs = S.get().srs;
      keys.sort(function (a, b) { return srs[a].due - srs[b].due; });
      if (!keys.length) { U.toast('Primero aprende algunos caracteres.'); return; }
      V.runQuiz(el.querySelector('#kq'), keys.slice(0, 15).map(function (k) { return Q.G.kana(Q.resolve(k).raw); }), 'Práctica de ' + name, function () { kanaView(el, script); }, el);
    };
  }
  V.hiragana = function (el) { kanaView(el, 'h'); };
  V.katakana = function (el) { kanaView(el, 'k'); };

  var kf = { g: 'Todos', q: '' };
  V.kanji = function (el) {
    var c = L.counts(), groups = ['Todos'].concat(D.kanji.map(function (k) { return k.group; }).filter(function (g, i, a) { return a.indexOf(g) === i; }));
    el.innerHTML = '<header class="vh"><h1>Kanji <span lang="ja" class="jp">漢字</span></h1><p>Kanji del nivel N5 con lecturas on y kun, radical, número de trazos y vocabulario. Fíjate en cómo cambia la lectura según la palabra.</p>' +
      '<div class="row wide"><span>Conocidos</span>' + U.meter(L.ratio(c.kanji)) + '<span class="num">' + c.kanji.k + '/' + c.kanji.t + ' · ' + c.kanji.m + ' dominados</span></div>' +
      '<div class="actions"><button class="btn primary" id="kj-learn">Aprender ' + S.get().profile.newRate + ' nuevos</button><button class="btn" id="kj-rev">Repasar (' + SR.due('kanji:').length + ' vencidos)</button></div></header>' +
      '<div class="filters"><input type="search" id="kj-q" placeholder="Buscar por kanji, significado o lectura" value="' + esc(kf.q) + '" aria-label="Buscar kanji">' +
      '<div class="chips">' + groups.map(function (g) { return '<button class="chip f' + (g === kf.g ? ' on' : '') + '" data-g="' + g + '">' + g + '</button>'; }).join('') + '</div></div>' +
      '<div class="kgrid" id="kj-grid"></div><div id="kq"></div>';
    function draw() {
      var q = kf.q.trim().toLowerCase(), hq = P.toHira(q);
      var list = D.kanji.filter(function (k) {
        if (kf.g !== 'Todos' && k.group !== kf.g) return false;
        if (!q) return true;
        return k.c === q || k.m.toLowerCase().indexOf(q) >= 0 || k.kun.some(function (r) { return r.replace('.', '').indexOf(hq) === 0; }) ||
          k.on.some(function (r) { return P.toHira(r).indexOf(hq) === 0 || P.romajiOf(r).indexOf(q) === 0; }) || k.words.some(function (w) { return w.w.indexOf(q) >= 0; });
      });
      el.querySelector('#kj-grid').innerHTML = list.length ? list.map(function (k) {
        return '<button class="kcard ' + SR.status('kanji:' + k.c) + '" data-c="' + k.c + '"><span lang="ja">' + k.c + '</span><small>' + esc(k.m) + '</small></button>'; }).join('') : '<p class="empty">Sin resultados.</p>';
      el.querySelectorAll('.kcard').forEach(function (b) { b.onclick = function () {
        var k = D.kanji.find(function (x) { return x.c === b.dataset.c; });
        U.modal(U.kanjiDetail(k) + '<div class="actions"><button class="btn primary" data-prac>Practicar este kanji</button></div>', function (m, close) {
          m.querySelector('[data-prac]').onclick = function () { close(); V.runQuiz(el.querySelector('#kq'), [Q.G.kanjiMeaning(k), Q.G.kanjiReading(k), Q.G.kanjiReading(k)], 'Kanji ' + k.c, function () { V.kanji(el); }, el); };
        });
      }; });
    }
    draw();
    el.querySelector('#kj-q').oninput = function () { kf.q = this.value; draw(); };
    el.querySelectorAll('[data-g]').forEach(function (b) { b.onclick = function () { kf.g = b.dataset.g; V.kanji(el); }; });
    el.querySelector('#kj-learn').onclick = function () {
      var nx = L.nextKanji(S.get().profile.newRate); if (!nx.length) { U.toast('Has empezado todos los kanji disponibles.'); return; }
      V.learn(el.querySelector('#kq'), nx.map(U.kanjiDetail), Q.shuffle(nx.map(Q.G.kanjiMeaning).concat(nx.map(Q.G.kanjiReading))), 'Nuevos kanji', function () { V.kanji(el); }, el);
    };
    el.querySelector('#kj-rev').onclick = function () {
      var d = SR.due('kanji:').concat(SR.weak('kanji:')).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 15);
      if (!d.length) { U.toast('No hay kanji pendientes de repaso ahora mismo.'); return; }
      V.runQuiz(el.querySelector('#kq'), d.map(Q.G.fromKey), 'Repaso de kanji', function () { V.kanji(el); }, el);
    };
  };

  V.pronunciation = function (el) {
    var s = S.get();
    el.innerHTML = '<header class="vh"><h1>Pronunciación y fonética</h1><p>Sin audio: cada palabra de la app muestra su escritura, su lectura en kana, el romaji Hepburn y una división en moras. Aquí se explica cómo leer esa información con precisión.</p></header>' +
      '<section class="card"><h3>Cómo leer la pronunciación aproximada de la app</h3><ul class="plain">' +
      '<li>Los guiones separan <b>moras</b> (unidades de ritmo): <span class="pr">mi-zu</span> son dos moras de igual duración.</li>' +
      '<li>Una consonante sola es la <b>っ</b>: un pulso de silencio tenso. <span class="pr">ki-t-te</span> = きって.</li>' +
      '<li>Una vocal repetida es una <b>vocal larga</b>: <span class="pr">to-o-kyo-o</span> = Tōkyō.</li>' +
      '<li>La <b>n</b> sola es la mora ん. Una vocal entre paréntesis apenas se pronuncia: <span class="pr">de-s(u)</span>.</li>' +
      '<li>El romaji Hepburn no se lee como el español en todas las letras: h, j, z, r, sh, ts y f tienen valores propios (ver abajo).</li></ul></section>' +
      D.phonetics.map(function (p) {
        return '<section class="card" id="ph-' + p.id + '"><h3>' + esc(p.title) + (s.done.phon[p.id] ? ' <span class="chip ok">Leído</span>' : '') + '</h3>' + p.body.map(function (b) { return '<p>' + b + '</p>'; }).join('') +
          (p.pairs.length ? '<table class="stack"><thead><tr><th>Kana</th><th>Romaji</th><th>Moras</th><th>Significado</th></tr></thead><tbody>' + p.pairs.map(function (r) {
            return '<tr><td lang="ja" class="jp">' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td class="pr">' + (/^[ぁ-んァ-ンー]+$/.test(r[0]) ? esc(P.pron(r[0])) : '—') + '</td><td>' + esc(r[2] || '—') + '</td></tr>'; }).join('') + '</tbody></table>' : '') +
          (s.done.phon[p.id] ? '' : '<button class="btn sm" data-read="' + p.id + '">Marcar como leído</button>') + '</section>';
      }).join('');
    el.querySelectorAll('[data-read]').forEach(function (b) { b.onclick = function () { S.markDone('phon', b.dataset.read); V.pronunciation(el); }; });
  };
})();
