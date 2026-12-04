/* Registro de elementos, generadores de preguntas y motor de ejercicios. */
(function () {
  var P = NJ.core.phon, D = NJ.data;

  // ---------- utilidades ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sample(a, n) { return shuffle(a).slice(0, n); }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function distract(correct, pool, n) {
    var opts = uniq(shuffle(pool).filter(function (x) { return x !== correct; })).slice(0, n || 3);
    return shuffle([correct].concat(opts));
  }

  // ---------- registro de kana ----------
  var kana = [];
  function addKana(ch, group, ext) {
    var r = P.romajiOf(ch);
    kana.push({ key: 'kana:' + (ext ? 'hx' : 'h') + ':' + ch, ch: ch, r: r, script: 'h', group: group });
    var k = P.toKata(ch);
    kana.push({ key: 'kana:' + (ext ? 'kx' : 'k') + ':' + k, ch: k, r: r, script: 'k', group: group });
  }
  D.kana.basic.forEach(function (row) { row.chars.forEach(function (c) { if (c) addKana(c, row.id, false); }); });
  D.kana.dakuten.forEach(function (row) { row.chars.forEach(function (c) { if (c) addKana(c, row.id, true); }); });
  D.kana.yoon.forEach(function (row, i) { row.forEach(function (c) { addKana(c, 'yoon' + i, true); }); });
  D.kana.extended.forEach(function (c) { kana.push({ key: 'kana:kx:' + c, ch: c, r: P.romajiOf(c), script: 'k', group: 'ext' }); });
  kana.forEach(function (k) { if (k.ch === 'を' || k.ch === 'ヲ') k.r = 'o'; });

  function resolve(key) {
    var p = key.split(':'), t = p[0];
    if (t === 'kana') { var k = kana.find(function (x) { return x.key === key; }); return k && { type: 'kana', key: key, jp: k.ch, reading: k.r, meaning: (k.script === 'h' ? 'Hiragana' : 'Katakana') + ' · ' + k.r, raw: k }; }
    if (t === 'kanji') { var j = D.kanji.find(function (x) { return x.c === p[1]; }); return j && { type: 'kanji', key: key, jp: j.c, reading: j.on.concat(j.kun).join('、'), meaning: j.m, raw: j }; }
    if (t === 'vocab') { var v = D.vocab.find(function (x) { return x.w === p.slice(1).join(':'); }); return v && { type: 'vocab', key: key, jp: v.w, reading: v.k, romaji: v.r, meaning: v.m, raw: v }; }
    if (t === 'slang') { var s = D.slang.find(function (x) { return x.id === p[1]; }); return s && { type: 'slang', key: key, jp: s.jp, reading: s.r, meaning: s.m, raw: s }; }
    return null;
  }

  // ---------- generadores ----------
  var G = {};
  G.kanaRead = function (k) {
    var pool = kana.filter(function (x) { return x.script === k.script && x.r !== k.r; }).map(function (x) { return x.r; });
    return { key: k.key, tag: k.script === 'h' ? 'hiragana' : 'katakana', cat: 'Escritura', prompt: '¿Cómo se lee?', jp: k.ch, big: true,
      options: distract(k.r, pool), answer: k.r, explain: D.kana.notes[P.toHira(k.ch)] || '' };
  };
  G.kanaWrite = function (k) {
    var pool = kana.filter(function (x) { return x.script === k.script && x.r !== k.r; }).map(function (x) { return x.ch; });
    return { key: k.key, tag: k.script === 'h' ? 'hiragana' : 'katakana', cat: 'Escritura', prompt: 'Elige el ' + (k.script === 'h' ? 'hiragana' : 'katakana') + ' de «' + k.r + '»',
      options: distract(k.ch, pool), answer: k.ch, optJP: true, optBig: true };
  };
  G.kanaInput = function (k) {
    return { key: k.key, tag: k.script === 'h' ? 'hiragana' : 'katakana', cat: 'Escritura', prompt: 'Escribe la lectura en romaji', jp: k.ch, big: true,
      input: true, answer: k.r, accept: k.ch === 'を' || k.ch === 'ヲ' ? ['o', 'wo'] : k.r === 'ji' ? ['ji', 'zi', 'di'] : k.r === 'zu' ? ['zu', 'du'] : k.r === 'fu' ? ['fu', 'hu'] : k.r === 'shi' ? ['shi', 'si'] : k.r === 'chi' ? ['chi', 'ti'] : k.r === 'tsu' ? ['tsu', 'tu'] : [k.r] };
  };
  G.kanjiMeaning = function (j) {
    return { key: 'kanji:' + j.c, tag: 'significado de kanji', cat: 'Kanji', prompt: '¿Qué significa este kanji?', jp: j.c, big: true,
      options: distract(j.m, D.kanji.map(function (x) { return x.m; })), answer: j.m,
      explain: 'On: ' + (j.on.join('、') || 'no') + ' · Kun: ' + (j.kun.join('、') || 'no') };
  };
  G.kanjiReading = function (j) {
    var w = j.words[Math.floor(Math.random() * j.words.length)];
    var pool = [];
    D.kanji.forEach(function (x) { x.words.forEach(function (y) { if (y.k !== w.k) pool.push(y.k); }); });
    // distractores parecidos: otras palabras con el mismo kanji primero
    var same = j.words.filter(function (y) { return y.k !== w.k; }).map(function (y) { return y.k; });
    var opts = shuffle([w.k].concat(uniq(same.concat(shuffle(pool))).filter(function (x) { return x !== w.k; }).slice(0, 3)));
    return { key: 'kanji:' + j.c, tag: 'lecturas de kanji', cat: 'Kanji', prompt: '¿Cómo se lee esta palabra?', jp: w.w, sub: w.m,
      options: opts, answer: w.k, optJP: true, explain: w.w + ' = ' + w.k + ' (' + w.r + '). ' + j.c + ' se lee de forma distinta según la palabra.' };
  };
  G.kanjiFromMeaning = function (j) {
    return { key: 'kanji:' + j.c, tag: 'reconocimiento de kanji', cat: 'Kanji', prompt: '¿Qué kanji significa «' + j.m + '»?',
      options: distract(j.c, D.kanji.map(function (x) { return x.c; })), answer: j.c, optJP: true, optBig: true };
  };
  G.vocabMeaning = function (v) {
    return { key: 'vocab:' + v.w, tag: 'vocabulario', cat: 'Vocabulario', prompt: '¿Qué significa?', jp: v.w, sub: v.w !== v.k ? v.k : '',
      options: distract(v.m, D.vocab.map(function (x) { return x.m; })), answer: v.m, explain: v.r + ' · ' + v.ex.jp + ' — ' + v.ex.es };
  };
  G.vocabFromEs = function (v) {
    var same = D.vocab.filter(function (x) { return x.cat === v.cat; }).map(function (x) { return x.w; });
    return { key: 'vocab:' + v.w, tag: 'vocabulario (producción)', cat: 'Vocabulario', prompt: '¿Cómo se dice «' + v.m + '»?',
      options: distract(v.w, same.length >= 4 ? same : D.vocab.map(function (x) { return x.w; })), answer: v.w, optJP: true, explain: v.w + ' (' + v.k + ', ' + v.r + ')' };
  };
  G.vocabReading = function (v) {
    return { key: 'vocab:' + v.w, tag: 'lecturas de kanji', cat: 'Vocabulario', prompt: 'Lectura correcta de:', jp: v.w, sub: v.m,
      options: distract(v.k, D.vocab.filter(function (x) { return x.w !== x.k; }).map(function (x) { return x.k; })), answer: v.k, optJP: true };
  };
  G.vocab = function (v) {
    var r = Math.random();
    if (v.w !== v.k && v.k.indexOf('/') < 0 && r < 0.3) return G.vocabReading(v);
    return r < 0.65 ? G.vocabMeaning(v) : G.vocabFromEs(v);
  };
  G.kanji = function (j) { var r = Math.random(); return r < 0.4 ? G.kanjiMeaning(j) : r < 0.8 ? G.kanjiReading(j) : G.kanjiFromMeaning(j); };
  G.kana = function (k) { var r = Math.random(); return r < 0.45 ? G.kanaRead(k) : r < 0.8 ? G.kanaWrite(k) : G.kanaInput(k); };
  G.grammar = function (lesson, e) {
    var base = { tag: e.tag || lesson.title, cat: 'Gramática', lesson: lesson.id, explain: e.e || '' };
    if (e.t === 'mc' || e.t === 'tr') return Object.assign(base, { prompt: e.t === 'tr' ? 'Traduce: «' + e.q + '»' : e.q, promptJP: e.t !== 'tr', options: shuffle(e.o), answer: e.o[0], optJP: /[ぁ-んァ-ン一-龯]/.test(e.o[0]) });
    if (e.t === 'order') return Object.assign(base, { prompt: 'Ordena la frase: «' + e.es + '»', order: e.tokens, answer: e.tokens.join('') });
    if (e.t === 'err') return Object.assign(base, { prompt: 'Toca la parte incorrecta', err: e.segs, answer: e.segs[e.a], errIdx: e.a, explain: 'Corrección: ' + e.fix + '. ' + (e.e || '') });
  };
  G.slangMeaning = function (s) {
    return { key: 'slang:' + s.id, tag: 'Real Japanese', cat: 'Japonés natural', prompt: '¿Qué significa en contexto?', jp: s.jp, sub: s.r,
      options: distract(s.m, D.slang.map(function (x) { return x.m; })), answer: s.m, explain: 'Cuándo no usarla: ' + s.avoid };
  };
  G.slangRegister = function (s) {
    var ok = s.reg <= 2 ? 'Sí, con matices: ' + (s.reg === 1 ? 'es japonés estándar' : 'es coloquial pero aceptable en muchos casos') : 'No: es demasiado informal';
    var opts = ['Sí, con matices: es japonés estándar', 'Sí, con matices: es coloquial pero aceptable en muchos casos', 'No: es demasiado informal', 'Sí, es la forma más respetuosa'];
    return { key: 'slang:' + s.id, tag: 'registro (formal / informal)', cat: 'Japonés natural', prompt: '¿Usarías «' + s.jp + '» hablando con tu jefe o un cliente?', jp: s.jp,
      options: shuffle(opts), answer: ok, explain: s.avoid };
  };
  G.scenario = function (sc, q) {
    return { tag: 'situaciones reales', cat: 'Conversación', prompt: q.q, options: shuffle(q.o), answer: q.o[0], optJP: /[ぁ-んァ-ン一-龯]/.test(q.o[0]), explain: q.e || '' };
  };
  G.reading = function (rd, q) {
    return { tag: 'comprensión lectora', cat: 'Lectura', prompt: q.q, passage: rd.jp, options: shuffle(q.o), answer: q.o[0] };
  };
  G.fromKey = function (key) {
    var it = resolve(key); if (!it) return null;
    if (it.type === 'kana') return G.kana(it.raw);
    if (it.type === 'kanji') return G.kanji(it.raw);
    if (it.type === 'vocab') return G.vocab(it.raw);
    if (it.type === 'slang') return Math.random() < 0.6 ? G.slangMeaning(it.raw) : G.slangRegister(it.raw);
  };

  // ---------- motor ----------
  function run(el, qs, opt) {
    opt = opt || {};
    qs = qs.filter(Boolean);
    var i = 0, results = [], answered = false, built = [];
    var showR = NJ.core.store.get().profile.showRomaji;
    if (!qs.length) { el.innerHTML = '<div class="empty">No hay preguntas disponibles todavía. Estudia algunos elementos primero.</div>'; if (opt.onDone) opt.onDone([]); return; }

    function finish(ok, given) {
      if (answered) return; answered = true;
      var q = qs[i];
      results.push({ q: q, ok: ok, given: given });
      if (q.key) NJ.core.srs.review(q.key, ok);
      NJ.core.store.recordAnswer(ok, q.tag, (q.jp || q.prompt) + ' → ' + q.answer);
      if (opt.onAnswer) opt.onAnswer(ok, q);
      var fb = el.querySelector('.qfb');
      fb.className = 'qfb show ' + (ok ? 'ok' : 'bad');
      var it = q.key ? resolve(q.key) : null;
      var extra = '';
      if (it && (it.type === 'vocab' || it.type === 'kana')) extra = '<div class="pron">Pronunciación: <b>' + esc(P.pron(it.type === 'vocab' ? it.raw.k : it.raw.ch)) + '</b></div>';
      fb.innerHTML = '<b>' + (ok ? '¡Correcto!' : 'No del todo.') + '</b>' + (ok ? '' : ' Respuesta: <span lang="ja" class="jp">' + esc(q.answer) + '</span>') +
        (q.explain ? '<p>' + esc(q.explain) + '</p>' : '') + extra;
      el.querySelectorAll('.opt').forEach(function (b) {
        b.disabled = true;
        if (b.dataset.v === q.answer) b.classList.add('right');
        else if (b.dataset.v === given) b.classList.add('wrong');
      });
      var nx = el.querySelector('.qnext'); nx.hidden = false; nx.focus();
    }

    function render() {
      answered = false; built = [];
      var q = qs[i], h = '';
      h += '<div class="qbar"><span>' + (i + 1) + ' / ' + qs.length + '</span><div class="meter"><i style="width:' + (i / qs.length * 100) + '%"></i></div>' + (q.cat ? '<span class="chip">' + esc(q.cat) + '</span>' : '') + '</div>';
      h += '<div class="qcard">';
      if (q.passage) h += '<div class="passage" lang="ja">' + esc(q.passage) + '</div>';
      h += '<p class="qprompt"' + (q.promptJP ? ' lang="ja"' : '') + '>' + esc(q.prompt) + '</p>';
      if (q.jp) h += '<div class="qjp' + (q.big ? ' big' : '') + '" lang="ja">' + esc(q.jp) + '</div>';
      if (q.sub) h += '<div class="qsub" lang="ja">' + esc(q.sub) + '</div>';
      if (q.options) {
        h += '<div class="qopts">' + q.options.map(function (o, n) {
          return '<button class="opt' + (q.optBig ? ' big' : '') + '" data-v="' + esc(o) + '"' + (q.optJP ? ' lang="ja"' : '') + '><kbd>' + (n + 1) + '</kbd><span>' + esc(o) + '</span></button>';
        }).join('') + '</div>';
      } else if (q.input) {
        h += '<form class="qinput"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Respuesta en romaji" placeholder="romaji…"><button class="btn">Comprobar</button></form>';
      } else if (q.order) {
        var sh = shuffle(q.order), tries = 0; if (q.order.length > 1) while (sh.join('') === q.order.join('') && tries++ < 20) sh = shuffle(q.order);
        h += '<div class="built" lang="ja" aria-label="Tu respuesta"></div><div class="tokens" lang="ja">' + sh.map(function (t, n) { return '<button class="tok" data-n="' + n + '">' + esc(t) + '</button>'; }).join('') + '</div><button class="btn qcheck">Comprobar</button>';
      } else if (q.err) {
        h += '<div class="tokens err" lang="ja">' + q.err.map(function (t, n) { return '<button class="tok" data-n="' + n + '">' + esc(t) + '</button>'; }).join('') + '</div>';
      }
      h += '<div class="qfb" aria-live="polite"></div><button class="btn primary qnext" hidden>' + (i + 1 < qs.length ? 'Siguiente' : 'Ver resultado') + '</button></div>';
      el.innerHTML = h;

      el.querySelectorAll('.opt').forEach(function (b) { b.onclick = function () { finish(b.dataset.v === q.answer, b.dataset.v); }; });
      var f = el.querySelector('.qinput');
      if (f) { var inp = f.querySelector('input'); setTimeout(function () { inp.focus(); }, 30);
        f.onsubmit = function (e) { e.preventDefault(); if (answered) return; var v = P.normRomaji(inp.value); if (!v) return;
          finish((q.accept || [q.answer]).some(function (a) { return P.normRomaji(a) === v; }), inp.value); inp.disabled = true; }; }
      if (q.order) {
        var bl = el.querySelector('.built');
        el.querySelectorAll('.tokens .tok').forEach(function (b) {
          b.onclick = function () { if (answered || b.disabled) return; b.disabled = true; built.push(b.textContent);
            var x = document.createElement('button'); x.className = 'tok in'; x.textContent = b.textContent;
            x.onclick = function () { if (answered) return; built.splice(built.indexOf(x.textContent), 1); x.remove(); b.disabled = false; };
            bl.appendChild(x); };
        });
        el.querySelector('.qcheck').onclick = function () { if (answered || built.length !== q.order.length) return; var given = built.join(''); finish(given === q.answer, given); this.hidden = true; };
      }
      if (q.err) el.querySelectorAll('.tokens .tok').forEach(function (b) {
        b.onclick = function () { if (answered) return; var n = +b.dataset.n; b.classList.add(n === q.errIdx ? 'right' : 'wrong');
          if (n !== q.errIdx) el.querySelectorAll('.tokens .tok')[q.errIdx].classList.add('right'); finish(n === q.errIdx, b.textContent); };
      });
      el.querySelector('.qnext').onclick = next;
    }
    function next() {
      i++;
      if (i < qs.length) render();
      else { el.onkeydown = null; document.removeEventListener('keydown', key); if (opt.onDone) opt.onDone(results); }
    }
    function key(e) {
      if (!document.body.contains(el)) { document.removeEventListener('keydown', key); return; }
      if (e.target.tagName === 'INPUT' && e.key !== 'Enter') return;
      if (/^[1-4]$/.test(e.key) && !answered) { var b = el.querySelectorAll('.opt')[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter' && answered) { e.preventDefault(); next(); }
    }
    document.addEventListener('keydown', key);
    render();
    return { stop: function () { document.removeEventListener('keydown', key); } };
  }

  // Informe por categorías al terminar
  function report(results) {
    var cats = {}, tags = {};
    results.forEach(function (r) {
      var c = cats[r.q.cat || 'General'] || (cats[r.q.cat || 'General'] = { ok: 0, n: 0 }); c.n++; if (r.ok) c.ok++;
      var t = tags[r.q.tag] || (tags[r.q.tag] = { ok: 0, n: 0 }); t.n++; if (r.ok) t.ok++;
    });
    var ok = results.filter(function (r) { return r.ok; }).length;
    var strong = Object.keys(tags).filter(function (t) { return tags[t].ok / tags[t].n >= 0.8; });
    var weak = Object.keys(tags).filter(function (t) { return tags[t].ok / tags[t].n < 0.6; });
    return { ok: ok, n: results.length, pct: results.length ? ok / results.length : 0, cats: cats, tags: tags, strong: strong, weak: weak };
  }
  function reportHTML(rp) {
    var h = '<div class="report"><div class="score"><b>' + Math.round(rp.pct * 100) + '%</b><span>' + rp.ok + ' de ' + rp.n + ' correctas</span></div>';
    h += '<div class="rows">' + Object.keys(rp.cats).map(function (c) { var x = rp.cats[c], p = Math.round(x.ok / x.n * 100);
      return '<div class="row"><span>' + esc(c) + '</span><div class="meter"><i style="width:' + p + '%"></i></div><span class="num">' + p + '%</span></div>'; }).join('') + '</div>';
    if (rp.strong.length) h += '<p><b>Fortalezas:</b> ' + rp.strong.map(esc).join(', ') + '</p>';
    if (rp.weak.length) h += '<p><b>Necesita refuerzo:</b> ' + rp.weak.map(esc).join(', ') + '. Estos temas volverán a aparecer en tus próximas sesiones.</p>';
    return h + '</div>';
  }

  NJ.core.quiz = { esc: esc, shuffle: shuffle, sample: sample, kana: kana, resolve: resolve, G: G, run: run, report: report, reportHTML: reportHTML };
})();
