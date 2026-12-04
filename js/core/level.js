/* Cálculo de avance por módulo, nivel actual y "siguiente elemento nuevo" para el aprendizaje adaptativo. */
(function () {
  var D = NJ.data, SR = NJ.core.srs, Q = NJ.core.quiz, S = NJ.core.store;
  function st() { return S.get(); }

  function counts() {
    var s = st(), n5g = D.grammar.filter(function (g) { return g.lvl === 'N5'; }), n4g = D.grammar.filter(function (g) { return g.lvl === 'N4'; });
    var sc5 = D.scenarios.filter(function (x) { return x.lvl === 'N5'; }), sc4 = D.scenarios.filter(function (x) { return x.lvl === 'N4'; });
    var done = function (list, kind) { return list.filter(function (x) { return s.done[kind][x.id]; }).length; };
    return {
      hira: { k: SR.known('kana:h:'), m: SR.mastery('kana:h:'), t: 46 },
      kata: { k: SR.known('kana:k:'), m: SR.mastery('kana:k:'), t: 46 },
      kanaX: { k: SR.known('kana:hx:') + SR.known('kana:kx:'), t: Q.kana.filter(function (x) { return /:(hx|kx):/.test(x.key); }).length },
      kanji: { k: SR.known('kanji:'), m: SR.mastery('kanji:'), t: D.kanji.length },
      vocab: { k: SR.known('vocab:'), m: SR.mastery('vocab:'), t: D.vocab.length },
      slang: { k: SR.known('slang:'), t: D.slang.length },
      g5: { k: done(n5g, 'grammar'), t: n5g.length }, g4: { k: done(n4g, 'grammar'), t: n4g.length },
      s5: { k: done(sc5, 'scenario'), t: sc5.length }, s4: { k: done(sc4, 'scenario'), t: sc4.length },
      read: { k: Object.keys(s.done.reading).length, t: D.reading.length },
      phon: { k: Object.keys(s.done.phon).length, t: D.phonetics.length }
    };
  }
  function ratio(x) { return x.t ? Math.min(1, x.k / x.t) : 0; }

  function level() {
    var c = counts(), s = st();
    var kanaP = (ratio(c.hira) + ratio(c.kata)) / 2;
    var mock = s.exams.filter(function (e) { return e.type === 'N5'; }).reduce(function (b, e) { return Math.max(b, e.score / e.total); }, 0);
    var n5 = (ratio(c.kanji) + ratio(c.vocab) + ratio(c.g5) + ratio(c.s5) + ratio(c.read) + Math.min(1, mock / 0.8)) / 6;
    var n4 = (ratio(c.g4) + ratio(c.s4)) / 2;
    if (kanaP < 0.85) return { stage: 'Fundamentos', jlpt: 'Pre-N5', cefr: 'Pre-A1', p: kanaP, label: c.hira.k < 40 ? 'Aprendiendo hiragana' : 'Aprendiendo katakana', n5: n5, n4: n4, kana: kanaP };
    if (n5 < 0.85) return { stage: 'N5', jlpt: 'N5 en curso', cefr: 'A1', p: n5, label: 'Japonés básico', n5: n5, n4: n4, kana: kanaP };
    return { stage: 'N4', jlpt: 'N4 en curso', cefr: 'A2', p: n4, label: 'Japonés elemental', n5: n5, n4: n4, kana: kanaP };
  }

  // Siguientes elementos nuevos, en orden pedagógico
  function nextKana(n) {
    var srs = st().srs, order = Q.kana.filter(function (k) { return /^kana:h:/.test(k.key); })
      .concat(Q.kana.filter(function (k) { return /^kana:k:/.test(k.key); }))
      .concat(Q.kana.filter(function (k) { return /^kana:hx:/.test(k.key); }))
      .concat(Q.kana.filter(function (k) { return /^kana:kx:/.test(k.key); }));
    return order.filter(function (k) { return !srs[k.key]; }).slice(0, n);
  }
  function nextKanji(n) { var srs = st().srs; return D.kanji.filter(function (k) { return !srs['kanji:' + k.c]; }).slice(0, n); }
  function nextVocab(n) { var srs = st().srs; return D.vocab.filter(function (v) { return !srs['vocab:' + v.w]; }).slice(0, n); }
  function nextGrammar() { var d = st().done.grammar; return D.grammar.find(function (g) { return !d[g.id]; }); }
  function nextScenario() { var d = st().done.scenario; return D.scenarios.find(function (g) { return !d[g.id]; }); }
  function nextSlang(n) { var srs = st().srs; return D.slang.filter(function (x) { return !srs['slang:' + x.id]; }).slice(0, n); }
  function kanaDone() { var c = counts(); return c.hira.k >= 46 && c.kata.k >= 46; }

  NJ.core.level = { counts: counts, ratio: ratio, level: level, nextKana: nextKana, nextKanji: nextKanji, nextVocab: nextVocab,
    nextGrammar: nextGrammar, nextScenario: nextScenario, nextSlang: nextSlang, kanaDone: kanaDone };
})();
