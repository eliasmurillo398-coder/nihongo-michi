/* Sistema de escritura: hiragana y katakana.
   El katakana básico se deriva del hiragana por desplazamiento Unicode (+0x60). */
window.NJ = window.NJ || { data: {}, core: {}, views: {} };

NJ.data.kana = {
  // Filas del gojūon. null = hueco en la tabla.
  basic: [
    { id: 'a',  label: 'Vocales',  chars: ['あ','い','う','え','お'] },
    { id: 'k',  label: 'K',        chars: ['か','き','く','け','こ'] },
    { id: 's',  label: 'S',        chars: ['さ','し','す','せ','そ'] },
    { id: 't',  label: 'T',        chars: ['た','ち','つ','て','と'] },
    { id: 'n',  label: 'N',        chars: ['な','に','ぬ','ね','の'] },
    { id: 'h',  label: 'H',        chars: ['は','ひ','ふ','へ','ほ'] },
    { id: 'm',  label: 'M',        chars: ['ま','み','む','め','も'] },
    { id: 'y',  label: 'Y',        chars: ['や',null,'ゆ',null,'よ'] },
    { id: 'r',  label: 'R',        chars: ['ら','り','る','れ','ろ'] },
    { id: 'w',  label: 'W · N',    chars: ['わ',null,null,null,'を'] },
    { id: 'nn', label: 'N final',  chars: ['ん',null,null,null,null] }
  ],
  dakuten: [
    { id: 'g', label: 'G (dakuten)',     chars: ['が','ぎ','ぐ','げ','ご'] },
    { id: 'z', label: 'Z (dakuten)',     chars: ['ざ','じ','ず','ぜ','ぞ'] },
    { id: 'd', label: 'D (dakuten)',     chars: ['だ','ぢ','づ','で','ど'] },
    { id: 'b', label: 'B (dakuten)',     chars: ['ば','び','ぶ','べ','ぼ'] },
    { id: 'p', label: 'P (handakuten)',  chars: ['ぱ','ぴ','ぷ','ぺ','ぽ'] }
  ],
  yoon: [
    ['きゃ','きゅ','きょ'], ['しゃ','しゅ','しょ'], ['ちゃ','ちゅ','ちょ'], ['にゃ','にゅ','にょ'],
    ['ひゃ','ひゅ','ひょ'], ['みゃ','みゅ','みょ'], ['りゃ','りゅ','りょ'], ['ぎゃ','ぎゅ','ぎょ'],
    ['じゃ','じゅ','じょ'], ['びゃ','びゅ','びょ'], ['ぴゃ','ぴゅ','ぴょ']
  ],
  // Combinaciones propias del katakana para sonidos extranjeros
  extended: ['ファ','フィ','フェ','フォ','ティ','ディ','トゥ','ドゥ','ウィ','ウェ','ウォ','シェ','ジェ','チェ','ツァ','ヴァ','ヴ'],

  // Notas fonéticas por carácter (solo donde el español induce a error)
  notes: {
    'う': 'La u japonesa se articula con los labios relajados, casi sin redondear. Entre consonantes sordas o al final de です/ます suele ensordecerse.',
    'し': 'Se pronuncia "shi", con la lengua más atrás que la s española. Nunca "si".',
    'ち': 'Como la "ch" española de "chico".',
    'つ': 'Sonido "ts" en un solo golpe, como en "tsunami". No existe en español: no lo reduzcas a "su" ni a "chu".',
    'ふ': 'Se sopla con los dos labios, sin apoyar los dientes en el labio inferior (no es la f española). Suena entre "fu" y "ju" suave.',
    'は': 'H aspirada suave, como en inglés "hat". No la jota española, que es más áspera. Como partícula se lee "wa".',
    'ひ': 'Más próxima a la "j" muy suave o a la "ch" alemana de "ich". Nunca la jota fuerte.',
    'へ': 'H aspirada suave. Como partícula de dirección se lee "e".',
    'を': 'Hoy se pronuncia "o", igual que お. Solo se usa como partícula de objeto directo.',
    'ん': 'Mora nasal completa. Suena "m" antes de b/p/m (さんぽ → sampo), "ng" antes de k/g, y nasal antes de vocal o al final.',
    'ら': 'R simple, un solo toque de la lengua, como en "pero". Nunca la rr de "perro". A veces se oye cercana a l o d.',
    'り': 'R simple, un solo toque (como en "caro").',
    'る': 'R simple, un solo toque.',
    'れ': 'R simple, un solo toque.',
    'ろ': 'R simple, un solo toque.',
    'じ': '"Ji" en romaji: como la j inglesa de "jeans", o la "y" enfática rioplatense. Nunca la jota española.',
    'ぢ': 'Suena igual que じ (ji). Solo se usa en pocas palabras (はなぢ, ちぢむ).',
    'づ': 'Suena igual que ず (zu). Poco frecuente (つづく, みかづき).',
    'ざ': 'Z sonora, como la s de "mismo" con vibración, o la z inglesa de "zoo". Nunca la z castellana (θ).',
    'ず': 'Z sonora + u relajada.',
    'ぜ': 'Z sonora, como la z inglesa.',
    'ぞ': 'Z sonora, como la z inglesa.',
    'ぎ': 'Siempre g suave: "gui" como en "guitarra", nunca "ji".',
    'げ': 'Siempre g suave: "gue" como en "guerra", nunca "je".',
    'や': 'Como "ia" en un solo golpe, nunca una "ll" fuerte.',
    'ゆ': 'Como "iu" en un solo golpe.',
    'よ': 'Como "io" en un solo golpe.',
    'わ': 'Como "gua" sin la g: "ua".'
  },

  // Palabras de ejemplo por fila (solo con caracteres ya vistos en esa fila o anteriores)
  rowWords: {
    a: [['あい','ai','amor'], ['いえ','ie','casa'], ['うえ','ue','arriba']],
    k: [['かお','kao','cara'], ['いけ','ike','estanque'], ['ここ','koko','aquí']],
    s: [['さけ','sake','sake; salmón'], ['あし','ashi','pie, pierna'], ['すし','sushi','sushi']],
    t: [['たこ','tako','pulpo'], ['くち','kuchi','boca'], ['つき','tsuki','luna']],
    n: [['なつ','natsu','verano'], ['いぬ','inu','perro'], ['ねこ','neko','gato']],
    h: [['はな','hana','flor; nariz'], ['ひと','hito','persona'], ['ふね','fune','barco']],
    m: [['まど','mado','ventana'], ['みみ','mimi','oreja'], ['むし','mushi','insecto']],
    y: [['やま','yama','montaña'], ['ゆき','yuki','nieve'], ['よる','yoru','noche']],
    r: [['さくら','sakura','cerezo'], ['りす','risu','ardilla'], ['くるま','kuruma','coche']],
    w: [['わたし','watashi','yo'], ['みずをのむ','mizu o nomu','beber agua']],
    nn: [['ほん','hon','libro'], ['みかん','mikan','mandarina'], ['さんぽ','sanpo','paseo (suena "sampo")']],
    g: [['かぎ','kagi','llave'], ['ごはん','gohan','arroz cocido; comida']],
    z: [['かぜ','kaze','viento; resfriado'], ['ちず','chizu','mapa']],
    d: [['まど','mado','ventana'], ['はなぢ','hanaji','sangrado de nariz']],
    b: [['かばん','kaban','bolso'], ['ぶた','buta','cerdo']],
    p: [['てんぷら','tenpura','tempura (suena "tempura")'], ['ぴかぴか','pikapika','reluciente']]
  },

  // Préstamos en katakana para práctica de lectura
  loanwords: [
    ['コーヒー','kōhī','café','inglés coffee'],
    ['パン','pan','pan','portugués pão'],
    ['テレビ','terebi','televisión','inglés television'],
    ['スマホ','sumaho','teléfono inteligente','abreviación de smartphone'],
    ['コンビニ','konbini','tienda de conveniencia','abreviación de convenience store'],
    ['アルバイト','arubaito','trabajo a tiempo parcial','alemán Arbeit'],
    ['パソコン','pasokon','computadora personal','abreviación de personal computer'],
    ['メキシコ','Mekishiko','México','nombre de país'],
    ['スペイン','Supein','España','nombre de país'],
    ['アルゼンチン','Aruzenchin','Argentina','nombre de país'],
    ['コロンビア','Koronbia','Colombia','nombre de país'],
    ['マドリード','Madorīdo','Madrid','nombre de ciudad'],
    ['ハンバーガー','hanbāgā','hamburguesa','inglés hamburger'],
    ['アイスクリーム','aisukurīmu','helado','inglés ice cream'],
    ['エレベーター','erebētā','ascensor','inglés elevator'],
    ['チケット','chiketto','boleto','inglés ticket'],
    ['パーティー','pātī','fiesta','inglés party (usa ティ)'],
    ['ファミリーレストラン','famirī resutoran','restaurante familiar','inglés family restaurant (usa ファ)'],
    ['ウェブサイト','webusaito','sitio web','inglés website (usa ウェ)'],
    ['カルロス','Karurosu','Carlos','nombre propio'],
    ['マリア','Maria','María','nombre propio'],
    ['ホテル','hoteru','hotel','inglés hotel'],
    ['タクシー','takushī','taxi','inglés taxi'],
    ['ゲーム','gēmu','videojuego','inglés game']
  ],

  differences: [
    'Hiragana: palabras japonesas nativas, partículas (は, を, に) y terminaciones gramaticales (okurigana) como el る de 食べる.',
    'Katakana: préstamos de otros idiomas, nombres extranjeros, onomatopeyas, nombres científicos de animales y plantas, y énfasis (como la cursiva en español).',
    'El katakana usa el guion largo ー para alargar vocales (コーヒー), mientras que el hiragana repite la vocal (おかあさん).',
    'Pares fáciles de confundir: シ (shi) / ツ (tsu); ソ (so) / ン (n); ク (ku) / ケ (ke); ワ (wa) / ウ (u); ヌ (nu) / ス (su).',
    'En シ y ン los trazos cortos se escriben de abajo hacia arriba; en ツ y ソ, de arriba hacia abajo.'
  ]
};
