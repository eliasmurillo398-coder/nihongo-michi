/* Enrutador, navegación y tema. */
(function () {
  var S = NJ.core.store, V = NJ.views;
  var NAV = [
    ['dashboard', 'Inicio', '家'], ['path', 'Mi ruta', '道'], ['intensive', 'Modo intensivo', '集'],
    ['hiragana', 'Hiragana', 'あ'], ['katakana', 'Katakana', 'ア'], ['kanji', 'Kanji', '漢'],
    ['vocab', 'Vocabulario', '語'], ['grammar', 'Gramática', '文'], ['real', 'Real Japanese', 'リ'],
    ['scenarios', 'Situaciones', '場'], ['pronunciation', 'Pronunciación', '音'], ['practice', 'Práctica y exámenes', '練'],
    ['progress', 'Mi progreso', '進'], ['library', 'Mi biblioteca', '棚'], ['ajustes', 'Ajustes', '設']
  ];
  var main, nav;

  function applyTheme() {
    var t = S.get().profile.theme, r = document.documentElement;
    if (t === 'auto') { if (r.dataset.njTheme) { delete r.dataset.theme; delete r.dataset.njTheme; } }
    else { r.dataset.theme = t; r.dataset.njTheme = '1'; }
  }
  function parse() {
    var h = (location.hash || '').replace(/^#/, '');
    if (!h) return ['dashboard'];
    var m = h.match(/^(grammar|scenario)-(.+)$/);
    if (m) return [m[1] === 'scenario' ? 'scenarios' : 'grammar', m[2]];
    return [V[h] && NAV.some(function (n) { return n[0] === h; }) ? h : 'dashboard'];
  }
  function render() {
    var r = parse(), view = r[0];
    document.body.classList.remove('navopen'); document.body.classList.remove('noscroll');
    document.querySelectorAll('.modal').forEach(function (m) { m.remove(); });
    nav.querySelectorAll('a').forEach(function (a) { a.toggleAttribute('aria-current', a.dataset.v === view); if (a.dataset.v === view) a.setAttribute('aria-current', 'page'); });
    var st = S.streak(); document.getElementById('streak').textContent = st;
    main.innerHTML = '';
    try { V[view](main, r[1]); }
    catch (e) { console.error(e); main.innerHTML = '<div class="card"><h2>Algo ha fallado al mostrar esta sección</h2><p class="hint">' + NJ.ui.esc(e.message) + '</p><a class="btn" href="#dashboard">Volver al inicio</a></div>'; }
    main.focus({ preventScroll: true }); window.scrollTo(0, 0);
    var title = NAV.find(function (n) { return n[0] === view; });
    document.getElementById('crumb').textContent = title ? title[1] : '';
  }
  function go(v) { if (location.hash === '#' + v) render(); else location.hash = v; }

  function init() {
    main = document.getElementById('main'); nav = document.getElementById('nav');
    nav.innerHTML = NAV.map(function (n, i) {
      return (i === 3 ? '<p class="navsec">Escritura y lengua</p>' : i === 11 ? '<p class="navsec">Seguimiento</p>' : '') +
        '<a href="#' + n[0] + '" data-v="' + n[0] + '"><span class="ni" lang="ja">' + n[2] + '</span>' + n[1] + '</a>'; }).join('');
    document.getElementById('menu').onclick = function () { document.body.classList.toggle('navopen'); };
    document.getElementById('scrim').onclick = function () { document.body.classList.remove('navopen'); };
    applyTheme();
    window.addEventListener('hashchange', render);
    render();
  }
  NJ.app = { go: go, applyTheme: applyTheme, render: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
