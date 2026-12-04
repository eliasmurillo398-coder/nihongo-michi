/* Componentes de interfaz compartidos. */
(function () {
  var Q = NJ.core.quiz, P = NJ.core.phon, S = NJ.core.store, esc = Q.esc;

  function showR() { return S.get().profile.showRomaji; }
  function saveBtn(key) {
    var on = S.isSaved(key);
    return '<button class="save' + (on ? ' on' : '') + '" data-save="' + esc(key) + '" aria-pressed="' + on + '" title="Guardar en mi biblioteca">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg><span>' + (on ? 'Guardado' : 'Guardar') + '</span></button>';
  }
  function bindSave(root) {
    root.querySelectorAll('[data-save]').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); var on = S.toggleSaved(b.dataset.save); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? 'Guardado' : 'Guardar'; };
    });
  }
  function tipsHTML(kana) { var t = P.tips(kana); return t.length ? '<ul class="tips">' + t.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }

  // Ficha completa de palabra con el formato fonético de la app
  function wordCard(v, opts) {
    opts = opts || {};
    return '<article class="word">' +
      '<header><div class="w" lang="ja">' + esc(v.w) + '</div>' + (v.cat ? '<span class="chip">' + esc(v.cat) + '</span>' : '') + saveBtn('vocab:' + v.w) + '</header>' +
      '<dl class="facts">' +
      '<div><dt>Lectura</dt><dd lang="ja">' + esc(v.k) + '</dd></div>' +
      '<div><dt>Romaji</dt><dd>' + esc(v.r) + '</dd></div>' +
      '<div><dt>Pronunciación</dt><dd class="pr">' + esc(P.pron(v.k)) + '</dd></div>' +
      '<div><dt>Significado</dt><dd>' + esc(v.m) + '</dd></div></dl>' +
      tipsHTML(v.k) + sentence(v.ex) + '</article>';
  }
  function sentence(ex) {
    return '<div class="ex"><p lang="ja" class="jp">' + esc(ex.jp) + '</p>' + (showR() ? '<p class="ro">' + esc(ex.r) + '</p>' : '') + '<p class="es">' + esc(ex.es) + '</p></div>';
  }

  function kanjiDetail(k) {
    var on = k.on.map(function (r) { return '<span lang="ja">' + esc(r) + '</span> <small>' + esc(P.romajiOf(r)) + '</small>'; }).join(' · ') || '<small>sin lectura on frecuente</small>';
    var kun = k.kun.map(function (r) { var p = r.split('.'); return '<span lang="ja">' + esc(p[0]) + (p[1] ? '<i class="oku">' + esc(p[1]) + '</i>' : '') + '</span> <small>' + esc(P.romajiOf(r.replace('.', ''))) + '</small>'; }).join(' · ') || '<small>sin lectura kun en la lista Jōyō</small>';
    return '<div class="kdetail">' +
      '<div class="kbig" lang="ja">' + esc(k.c) + '</div>' +
      '<div class="kmeta"><h2>' + esc(k.m) + '</h2><div class="chips"><span class="chip">JLPT ' + k.lvl + '</span><span class="chip">' + k.strokes + ' trazos</span><span class="chip">Radical ' + esc(k.rad) + '</span></div>' +
      '<dl class="facts"><div><dt>On\'yomi (lectura china)</dt><dd>' + on + '</dd></div><div><dt>Kun\'yomi (lectura japonesa)</dt><dd>' + kun + '</dd></div></dl>' +
      '<p class="hint">Las lecturas on suelen aparecer en compuestos de varios kanji; las kun, en palabras sueltas y verbos con okurigana (en gris).</p>' + saveBtn('kanji:' + k.c) + '</div>' +
      '<section class="kwords"><h3>Cómo cambia su lectura según la palabra</h3><table class="stack"><thead><tr><th>Palabra</th><th>Lectura</th><th>Romaji</th><th>Pronunciación</th><th>Significado</th></tr></thead><tbody>' +
      k.words.map(function (w) { return '<tr><td lang="ja" class="jp">' + esc(w.w) + '</td><td lang="ja">' + esc(w.k) + '</td><td>' + esc(w.r) + '</td><td class="pr">' + esc(P.pron(w.k)) + '</td><td>' + esc(w.m) + '</td></tr>'; }).join('') +
      '</tbody></table></section>' +
      '<section><h3>Ejemplo</h3>' + sentence(k.ex) + '</section>' +
      '<section><h3>Escritura</h3><p class="hint">Animación del orden de trazos: <b>no disponible en esta versión</b>. Sirve de guía el número de trazos (' + k.strokes + ') y la regla general: de arriba abajo y de izquierda a derecha; horizontales antes que verticales que las cruzan.</p>' + traceHTML(k.c) + '</section></div>';
  }

  // Práctica de calcado sobre el carácter (sin corrección automática)
  function traceHTML(ch) {
    return '<div class="trace"><canvas width="300" height="300" data-ch="' + esc(ch) + '" aria-label="Lienzo para calcar ' + esc(ch) + '"></canvas>' +
      '<div><p class="hint">Práctica libre de calcado. <b>Sin corrección automática.</b> Escribe encima del carácter con el ratón o el dedo.</p><button class="btn" data-clear>Borrar</button></div></div>';
  }
  function bindTrace(root) {
    root.querySelectorAll('.trace canvas').forEach(function (cv) {
      var ctx = cv.getContext('2d'), drawing = false, dark = matchMedia('(prefers-color-scheme: dark)').matches && document.documentElement.dataset.theme !== 'light' || document.documentElement.dataset.theme === 'dark';
      function base() {
        ctx.clearRect(0, 0, 300, 300);
        ctx.strokeStyle = dark ? '#33383f' : '#e6e2d8'; ctx.lineWidth = 1; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(150, 0); ctx.lineTo(150, 300); ctx.moveTo(0, 150); ctx.lineTo(300, 150); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = dark ? 'rgba(255,255,255,.13)' : 'rgba(0,0,0,.1)'; ctx.font = '600 230px "Klee One", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(cv.dataset.ch, 150, 160);
      }
      base(); if (document.fonts) document.fonts.ready.then(base);
      function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 300 / r.width, (e.clientY - r.top) * 300 / r.height]; }
      cv.onpointerdown = function (e) { drawing = true; cv.setPointerCapture(e.pointerId); var p = pt(e); ctx.beginPath(); ctx.moveTo(p[0], p[1]); };
      cv.onpointermove = function (e) { if (!drawing) return; var p = pt(e); ctx.lineTo(p[0], p[1]); ctx.strokeStyle = dark ? '#ff7a5c' : '#c8371f'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
      cv.onpointerup = cv.onpointercancel = function () { drawing = false; };
      cv.parentNode.querySelector('[data-clear]').onclick = base;
    });
  }

  function modal(html, onOpen) {
    var m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="sheet"><button class="x" aria-label="Cerrar">×</button>' + html + '</div>';
    document.body.appendChild(m); document.body.classList.add('noscroll');
    function close() { m.remove(); document.body.classList.remove('noscroll'); document.removeEventListener('keydown', k); }
    function k(e) { if (e.key === 'Escape') close(); }
    m.onclick = function (e) { if (e.target === m) close(); };
    m.querySelector('.x').onclick = close; document.addEventListener('keydown', k);
    bindSave(m); bindTrace(m); if (onOpen) onOpen(m, close);
    m.querySelector('.x').focus();
    return close;
  }
  function toast(msg) {
    var t = document.createElement('div'); t.className = 'toast'; t.innerHTML = msg; document.body.appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 3200); setTimeout(function () { t.remove(); }, 3800);
  }
  function achToast() { S.checkAch().forEach(function (a) { toast('<b>Logro desbloqueado</b> ' + esc(a.t)); }); }
  function meter(p) { return '<div class="meter"><i style="width:' + Math.round(Math.max(0, Math.min(1, p)) * 100) + '%"></i></div>'; }
  function pct(p) { return Math.round(p * 100) + '%'; }

  NJ.ui = { esc: esc, saveBtn: saveBtn, bindSave: bindSave, wordCard: wordCard, sentence: sentence, kanjiDetail: kanjiDetail, traceHTML: traceHTML,
    bindTrace: bindTrace, modal: modal, toast: toast, achToast: achToast, meter: meter, pct: pct, tipsHTML: tipsHTML };
})();
