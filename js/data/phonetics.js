/* Guía de pronunciación sin audio. pairs: pares mínimos [japonés, romaji, significado]. */
NJ.data.phonetics = [
  { id: 'vowels', title: 'Las cinco vocales', body: [
      'El japonés tiene cinco vocales, a i u e o, muy parecidas a las del español. Esa es una gran ventaja para los hispanohablantes.',
      'La diferencia principal es la <b>u</b>: se pronuncia con los labios relajados, sin redondearlos ni proyectarlos hacia delante (símbolo fonético [ɯ] o [ɯ̟]).',
      'Las vocales son siempre puras: nunca se reducen como en inglés. ありがとう = a-ri-ga-to-o.'
    ], pairs: [] },
  { id: 'long', title: 'Vocales largas y cortas', body: [
      'Una vocal larga dura el doble (dos moras) y cambia el significado. En romaji Hepburn se marca con un macrón: ō, ū.',
      'En hiragana: ああ, いい, うう, ええ/えい, おお/おう. En katakana se usa ー: コーヒー.',
      'えい suele pronunciarse como e larga en el habla normal (せんせい ≈ se-n-se-e) y おう como o larga (がっこう = ga-k-ko-o).'
    ], pairs: [['おばさん', 'obasan', 'tía, señora'], ['おばあさん', 'obāsan', 'abuela, anciana'], ['ここ', 'koko', 'aquí'], ['こうこう', 'kōkō', 'bachillerato'], ['ゆき', 'yuki', 'nieve'], ['ゆうき', 'yūki', 'valor'], ['え', 'e', 'dibujo'], ['ええ', 'ē', 'sí (informal)']] },
  { id: 'gem', title: 'Consonantes dobles (っ)', body: [
      'La っ pequeña es una mora completa de silencio tenso: se prepara la consonante siguiente, se mantiene un instante y luego se suelta.',
      'Se representa duplicando la consonante en romaji: きって (kitte). Ante ch se escribe tch: まっちゃ (matcha).',
      'En esta app se marca así: ki-t-te, donde la "t" sola es un pulso de silencio.'
    ], pairs: [['きて', 'kite', 'ven'], ['きって', 'kitte', 'sello postal'], ['さか', 'saka', 'cuesta'], ['さっか', 'sakka', 'escritor'], ['おと', 'oto', 'sonido'], ['おっと', 'otto', 'esposo']] },
  { id: 'r', title: 'La R japonesa', body: [
      'Es una vibrante simple alveolar: la punta de la lengua toca una sola vez detrás de los dientes superiores, como en "pero" o "caro".',
      'Nunca es la rr múltiple de "perro", ni siquiera al principio de palabra: らーめん empieza con un toque suave.',
      'Muchos hablantes la articulan algo más relajada, entre r, l y d. Si dices "ra" con un toque muy breve, suena natural.'
    ], pairs: [] },
  { id: 'consonants', title: 'Consonantes que cambian para el hispanohablante', body: [
      '<b>h</b> (は, へ, ほ): aspiración suave, como en inglés. Nunca la jota española, que es más áspera.',
      '<b>ひ</b>: cercana a la "ch" alemana de "ich". <b>ふ</b>: soplando con los dos labios, sin tocar los dientes.',
      '<b>j</b> (じ, じゃ): como la j inglesa de "jeans". <b>z</b> (ざ, ず, ぜ, ぞ): s sonora, como la z inglesa.',
      '<b>g</b>: siempre suave, como en "gato": ぎ = gui, げ = gue. <b>ts</b> (つ): t y s en un solo golpe.',
      '<b>ん</b>: se adapta al sonido siguiente: m ante b/p/m (しんぶん → shimbun), ng ante k/g (りんご), nasal al final de palabra.',
      '<b>w</b> (わ): labios casi sin redondear. <b>y</b>: siempre una "i" breve, nunca "ll" ni "j".'
    ], pairs: [['す', 'su', ''], ['つ', 'tsu', ''], ['しる', 'shiru', 'saber'], ['ちる', 'chiru', 'caer (hojas)'], ['じゆう', 'jiyū', 'libertad'], ['ゆう', 'yū', 'decir (forma escrita いう)']] },
  { id: 'devoice', title: 'Vocales ensordecidas', body: [
      'En el japonés estándar, i y u entre consonantes sordas (k, s, t, h, p) o al final tras una sorda suelen ensordecerse: se susurran o casi desaparecen.',
      'です ≈ "des", します ≈ "shimas", した ≈ "sh(i)ta", すき ≈ "s(u)ki".',
      'En esta app aparece como de-s(u): la vocal entre paréntesis se debilita.'
    ], pairs: [] },
  { id: 'mora', title: 'Ritmo y mora', body: [
      'El japonés se mide en <b>moras</b>, no en sílabas. Cada mora dura más o menos lo mismo.',
      'Cuentan como una mora completa: cada kana normal, la っ pequeña, la ん y la segunda parte de una vocal larga. Las combinaciones como きゃ son una sola mora.',
      'にほん = ni-ho-n (3 moras). がっこう = ga-k-ko-o (4). とうきょう = to-o-kyo-o (4). Mantener el ritmo regular es clave para que se te entienda.'
    ], pairs: [] },
  { id: 'pitch', title: 'Acento tonal (complementario)', body: [
      'El japonés no tiene acento de intensidad como el español, sino de <b>tono</b>: las moras se pronuncian altas (H) o bajas (L).',
      'En el japonés de Tokio, la primera y la segunda mora siempre tienen tonos distintos, y una palabra solo baja una vez como mucho.',
      'Algunos pares se distinguen solo por el tono (dialecto de Tokio): 雨 (あめ, lluvia) es HL y 飴 (あめ, caramelo) es LH; 箸 (はし, palillos) es HL y 橋 (はし, puente) es LH.',
      'El contexto casi siempre resuelve la ambigüedad, así que no es prioritario al empezar. El acento varía mucho por regiones (por ejemplo en Kansai).'
    ], pairs: [['雨', 'ame (HL)', 'lluvia'], ['飴', 'ame (LH)', 'caramelo'], ['箸', 'hashi (HL)', 'palillos'], ['橋', 'hashi (LH)', 'puente']] }
];
