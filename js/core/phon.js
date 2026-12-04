/* Utilidades fonéticas: kana → romaji, división en moras y consejos para hispanohablantes. */
(function () {
  var R = {
    'あ':'a','い':'i','う':'u','え':'e','お':'o','か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko',
    'さ':'sa','し':'shi','す':'su','せ':'se','そ':'so','た':'ta','ち':'chi','つ':'tsu','て':'te','と':'to',
    'な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no','は':'ha','ひ':'hi','ふ':'fu','へ':'he','ほ':'ho',
    'ま':'ma','み':'mi','む':'mu','め':'me','も':'mo','や':'ya','ゆ':'yu','よ':'yo',
    'ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro','わ':'wa','を':'o','ん':'n',
    'が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go','ざ':'za','じ':'ji','ず':'zu','ぜ':'ze','ぞ':'zo',
    'だ':'da','ぢ':'ji','づ':'zu','で':'de','ど':'do','ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo',
    'ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po','ゔ':'vu',
    'ぁ':'a','ぃ':'i','ぅ':'u','ぇ':'e','ぉ':'o','ゃ':'ya','ゅ':'yu','ょ':'yo','ゎ':'wa'
  };
  var SMALL_Y = 'ゃゅょ', SMALL_V = 'ぁぃぅぇぉ';

  function toHira(s) {
    return s.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
  }
  function toKata(s) {
    return s.replace(/[ぁ-ゖ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x60); });
  }
  function lastVowel(m) { var v = m.match(/[aeiou](?!.*[aeiou])/); return v ? v[0] : ''; }

  // Divide una palabra en kana en moras romanizadas
  function moras(kana) {
    var s = toHira(kana), out = [], i = 0;
    while (i < s.length) {
      var c = s[i], n = s[i + 1] || '';
      if (c === 'っ') { out.push('*'); i++; continue; }           // se resuelve después
      if (c === 'ー') { out.push(lastVowel(out[out.length - 1] || '')); i++; continue; }
      if (!R[c]) { i++; continue; }                                // signos, espacios
      var r = R[c];
      if (n && SMALL_Y.indexOf(n) >= 0 && /i$/.test(r) && r.length > 1) {
        var base = r.slice(0, -1), v = R[n].slice(1);
        r = (base === 'sh' || base === 'ch' || base === 'j') ? base + v : base + 'y' + v; i += 2;
      } else if (n && SMALL_V.indexOf(n) >= 0) {
        var b2 = r === 'u' ? 'w' : r.replace(/[aeiou]$/, '');
        if (r === 'te' || r === 'de') b2 = r[0];
        if (r === 'to' || r === 'do') b2 = r[0];
        r = b2 + R[n]; i += 2;
      } else i++;
      out.push(r);
    }
    for (var j = 0; j < out.length; j++) {
      if (out[j] === '*') { var nx = out[j + 1] || ''; out[j] = nx.indexOf('ch') === 0 ? 't' : (nx[0] || ''); }
    }
    return out;
  }

  // Pronunciación aproximada: moras separadas por guiones, vocales largas y ensordecimiento visibles
  function pron(kana) {
    if (/\s\/\s/.test(kana)) return kana.split(/\s\/\s/).map(pron).join(' / ');
    var ms = moras(kana).filter(Boolean), out = [];
    var hira = toHira(kana);
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i], prev = out[out.length - 1] || '';
      // おう → o larga; えい → e larga (lo habitual en el habla estándar)
      if (m === 'u' && /o$/.test(prev) && i > 0) m = 'o';
      else if (m === 'i' && /e$/.test(prev) && i > 0) m = 'e';
      out.push(m);
    }
    var s = out.join('-');
    if (/(ます|です)$/.test(hira)) s = s.replace(/su$/, 's(u)');
    return s;
  }

  // Consejos según los sonidos que contiene la palabra
  function tips(kana) {
    var ms = moras(kana), t = [], h = toHira(kana), has = function (re) { return ms.some(function (m) { return re.test(m); }); };
    if (has(/^r/)) t.push('r: un solo toque suave, como en "pero"');
    if (has(/^ts/)) t.push('tsu: "ts" en un solo golpe');
    if (has(/^f/)) t.push('f: soplando con los labios, sin dientes');
    if (has(/^h/)) t.push('h: aspiración suave, no jota');
    if (has(/^j/)) t.push('j: como en inglés "jeans"');
    if (has(/^z/)) t.push('z: s sonora (z inglesa)');
    if (has(/^g[ie]/)) t.push('g siempre suave: gui, gue');
    if (has(/^sh/)) t.push('sh: como en inglés "she"');
    if (/っ|ッ/.test(kana)) t.push('っ: pausa tensa de una mora');
    if (/ー|おう|こう|そう|とう|のう|ほう|もう|よう|ろう|ごう|ぞう|どう|ぼう|ぽう|ょう|ゅう|うう|ああ|いい|ええ|えい|けい|せい|てい|ねい|めい|れい|げい|ぜい|でい|べい|おお/.test(kana)) t.push('vocal larga: dura dos moras');
    if (/ん[ばびぶべぼぱぴぷぺぽま-も]/.test(h)) t.push('ん antes de b/p/m suena "m"');
    else if (/ん[か-ご]/.test(h)) t.push('ん antes de k/g suena "ng"');
    if (/(ます|です)$/.test(h)) t.push('la u final casi no se pronuncia');
    return t;
  }

  // Normaliza respuestas en romaji para comparar
  function normRomaji(s) {
    return (s || '').toLowerCase().trim()
      .replace(/ā/g, 'aa').replace(/ī/g, 'ii').replace(/ū/g, 'uu').replace(/ē/g, 'ee').replace(/ō/g, 'ou')
      .replace(/oo/g, 'ou').replace(/[\s'\-\.·]/g, '');
  }

  NJ.core.phon = { R: R, toHira: toHira, toKata: toKata, moras: moras, pron: pron, tips: tips, normRomaji: normRomaji,
    romajiOf: function (k) { return moras(k).join(''); } };
})();
