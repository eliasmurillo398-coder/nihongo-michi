/* Estado persistente del estudiante (localStorage), rachas, objetivos y logros. */
(function () {
  var KEY = 'nj.state.v1', mem = null, memOnly = false;

  function today(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function fresh() {
    return { v: 1, created: Date.now(),
      profile: { theme: 'auto', showRomaji: true, sessionMinutes: 30, weeklySessions: 5, weeklyMinutes: 150, newRate: 5 },
      srs: {}, done: { grammar: {}, scenario: {}, reading: {}, phon: {} }, days: {}, sessions: [], errors: {}, exams: [], saved: [], ach: {}, xp: 0 };
  }
  function load() {
    if (mem) return mem;
    try {
      var raw = localStorage.getItem(KEY);
      mem = raw ? JSON.parse(raw) : fresh();
    } catch (e) { mem = fresh(); memOnly = true; }
    var f = fresh();                         // completa campos añadidos en versiones posteriores
    Object.keys(f).forEach(function (k) { if (mem[k] === undefined) mem[k] = f[k]; });
    Object.keys(f.profile).forEach(function (k) { if (mem.profile[k] === undefined) mem.profile[k] = f.profile[k]; });
    Object.keys(f.done).forEach(function (k) { if (!mem.done[k]) mem.done[k] = {}; });
    return mem;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); memOnly = false; } catch (e) { memOnly = true; } }
  function day(d) { var s = load(), k = today(d); return s.days[k] || (s.days[k] = { a: 0, c: 0, min: 0, s: 0 }); }

  function recordAnswer(ok, tag, sample) {
    var s = load(), d = day();
    d.a++; if (ok) { d.c++; s.xp += 2; }
    if (!ok && tag) {
      var e = s.errors[tag] || (s.errors[tag] = { n: 0, last: 0, ex: '' });
      e.n++; e.last = Date.now(); if (sample) e.ex = sample;
    }
    if (ok && tag && s.errors[tag]) s.errors[tag].fixed = (s.errors[tag].fixed || 0) + 1;
    save();
  }
  function addMinutes(min) { day().min += min; save(); }
  function activeDay(k) { var d = load().days[k]; return d && (d.s > 0 || d.a >= 10); }

  function streak() {
    var n = 0, d = new Date();
    if (!activeDay(today(d))) d.setDate(d.getDate() - 1);   // hoy aún puede completarse
    while (activeDay(today(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function bestStreak() {
    var keys = Object.keys(load().days).filter(activeDay).sort(), best = 0, cur = 0, prev = null;
    keys.forEach(function (k) {
      var dt = new Date(k + 'T12:00:00');
      cur = prev && (dt - prev) / 864e5 < 1.5 ? cur + 1 : 1; best = Math.max(best, cur); prev = dt;
    });
    return best;
  }
  function week() {
    var s = load(), now = new Date(), dow = (now.getDay() + 6) % 7, out = { sessions: 0, minutes: 0, answers: 0, correct: 0, days: [] };
    for (var i = 0; i < 7; i++) {
      var d = new Date(now); d.setDate(now.getDate() - dow + i);
      var k = today(d), v = s.days[k] || { a: 0, c: 0, min: 0, s: 0 };
      out.sessions += v.s; out.minutes += v.min; out.answers += v.a; out.correct += v.c;
      out.days.push({ k: k, label: ['L', 'M', 'X', 'J', 'V', 'S', 'D'][i], active: activeDay(k), min: v.min, future: d > now && k !== today() });
    }
    return out;
  }
  function finishSession(min, acc, n) {
    var s = load(), d = day();
    d.s++; d.min += min; s.xp += 20;
    s.sessions.push({ d: Date.now(), min: min, acc: acc, n: n });
    // Dificultad adaptativa: más elementos nuevos si va bien, menos si cuesta
    if (acc >= 0.85) s.profile.newRate = Math.min(10, s.profile.newRate + 1);
    else if (acc < 0.6) s.profile.newRate = Math.max(2, s.profile.newRate - 1);
    save();
  }

  // Logros
  var ACH = [
    { id: 'first', t: 'Primer paso', d: 'Completa tu primera sesión intensiva', f: function (s) { return s.sessions.length >= 1; } },
    { id: 'streak3', t: 'Constancia', d: 'Racha de 3 días', f: function () { return bestStreak() >= 3; } },
    { id: 'streak7', t: 'Una semana entera', d: 'Racha de 7 días', f: function () { return bestStreak() >= 7; } },
    { id: 'streak30', t: 'Hábito de hierro', d: 'Racha de 30 días', f: function () { return bestStreak() >= 30; } },
    { id: 'hira', t: 'Hiragana dominado', d: 'Domina los 46 hiragana básicos', f: function () { return NJ.core.srs.mastery('kana:h', 46) >= 46; } },
    { id: 'kata', t: 'Katakana dominado', d: 'Domina los 46 katakana básicos', f: function () { return NJ.core.srs.mastery('kana:k', 46) >= 46; } },
    { id: 'kanji25', t: '25 kanji', d: 'Domina 25 kanji', f: function () { return NJ.core.srs.mastery('kanji:') >= 25; } },
    { id: 'kanji80', t: 'Kanji N5 casi completos', d: 'Domina 80 kanji', f: function () { return NJ.core.srs.mastery('kanji:') >= 80; } },
    { id: 'vocab50', t: '50 palabras', d: 'Domina 50 palabras', f: function () { return NJ.core.srs.mastery('vocab:') >= 50; } },
    { id: 'gram10', t: 'Gramático', d: 'Completa 10 lecciones de gramática', f: function (s) { return Object.keys(s.done.grammar).length >= 10; } },
    { id: 'real5', t: 'Habla natural', d: 'Practica 5 situaciones reales', f: function (s) { return Object.keys(s.done.scenario).length >= 5; } },
    { id: 'mock60', t: 'Simulacro aprobado', d: 'Obtén al menos un 60 % en el simulacro N5', f: function (s) { return s.exams.some(function (e) { return e.type === 'N5' && e.score / e.total >= 0.6; }); } },
    { id: 'answers500', t: '500 respuestas', d: 'Responde 500 preguntas', f: function (s) { return Object.values(s.days).reduce(function (a, d) { return a + d.a; }, 0) >= 500; } }
  ];
  function checkAch() {
    var s = load(), got = [];
    ACH.forEach(function (a) { if (!s.ach[a.id] && a.f(s)) { s.ach[a.id] = Date.now(); got.push(a); } });
    if (got.length) save();
    return got;
  }

  NJ.core.store = {
    get: load, save: save, today: today, day: day, recordAnswer: recordAnswer, addMinutes: addMinutes,
    streak: streak, bestStreak: bestStreak, week: week, finishSession: finishSession, ACH: ACH, checkAch: checkAch,
    isMemoryOnly: function () { return memOnly; },
    markDone: function (kind, id) { var s = load(); if (!s.done[kind][id]) { s.done[kind][id] = Date.now(); s.xp += 10; save(); } },
    toggleSaved: function (key) { var s = load(), i = s.saved.indexOf(key); if (i >= 0) s.saved.splice(i, 1); else s.saved.push(key); save(); return i < 0; },
    isSaved: function (key) { return load().saved.indexOf(key) >= 0; },
    exportJSON: function () { return JSON.stringify(load()); },
    importJSON: function (txt) { var o = JSON.parse(txt); if (!o || o.v !== 1 || !o.srs) throw new Error('Formato no válido'); mem = o; load(); save(); },
    reset: function () { mem = fresh(); save(); }
  };
})();
