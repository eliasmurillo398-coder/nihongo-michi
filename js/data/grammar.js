/* Lecciones de gramática.
   Ejercicios: en 'mc' y 'tr' la opción correcta es siempre o[0] (se baraja al mostrar).
   'order': tokens en el orden correcto. 'err': segs = segmentos; a = índice del segmento erróneo; fix = corrección. */
NJ.data.grammar = [
  {
    id: 'desu', lvl: 'N5', unit: 1, title: 'Frases nominales con です', pattern: 'A は B です',
    body: [
      'です cierra una frase nominal en registro cortés: equivale a "ser/estar" cuando el predicado es un sustantivo o un adjetivo な.',
      'は (se lee <b>wa</b>) marca el tema: aquello de lo que se habla. El orden es tema, información y です.',
      'Negativo: じゃありません (habitual al hablar) o ではありません (más formal o escrito). Pasado: でした. Pasado negativo: じゃありませんでした.',
      'Pregunta: se añade か al final. En japonés escrito estándar no se usa el signo de interrogación con か.'
    ],
    table: [['', 'Afirmativo', 'Negativo'], ['Presente', '学生です', '学生じゃありません'], ['Pasado', '学生でした', '学生じゃありませんでした']],
    examples: [['私はマリアです。', 'Watashi wa Maria desu.', 'Soy María.'], ['田中さんは先生ですか。', 'Tanaka-san wa sensei desu ka.', '¿El señor Tanaka es profesor?'], ['いいえ、先生じゃありません。', 'Iie, sensei ja arimasen.', 'No, no es profesor.'], ['昨日は休みでした。', 'Kinō wa yasumi deshita.', 'Ayer fue día libre.']],
    notes: ['La u de です casi no se pronuncia en el habla normal: suena "des".', 'Al presentarse no se usa さん con el propio nombre.'],
    ex: [
      { t: 'mc', q: '私＿＿学生です。', o: ['は', 'を', 'に', 'で'], e: 'は marca el tema de la frase.', tag: 'partícula は' },
      { t: 'mc', q: '"No soy estudiante" (cortés):', o: ['学生じゃありません', '学生でした', '学生ですか', '学生じゃないでした'], e: 'Negativo de です: じゃありません / ではありません.', tag: 'です negativo' },
      { t: 'order', es: '¿Es usted japonés?', tokens: ['あなたは', '日本人', 'ですか'], tag: 'orden de la frase' },
      { t: 'err', segs: ['昨日は', '雨', 'です。'], a: 2, fix: 'でした', e: 'Con 昨日 (ayer) hace falta el pasado でした.', tag: 'です pasado' }
    ]
  },
  {
    id: 'kosoado', lvl: 'N5', unit: 1, title: 'Demostrativos こ・そ・あ・ど', pattern: 'これ・それ・あれ・どれ',
    body: [
      'こ = cerca de quien habla; そ = cerca de quien escucha; あ = lejos de ambos; ど = interrogativo.',
      'これ/それ/あれ/どれ funcionan solos como sustantivos. この/その/あの/どの van siempre delante de un sustantivo.',
      'Lugares: ここ/そこ/あそこ/どこ. Direcciones (más corteses): こちら/そちら/あちら/どちら.'
    ],
    table: [['', 'こ', 'そ', 'あ', 'ど'], ['cosa', 'これ', 'それ', 'あれ', 'どれ'], ['+ sustantivo', 'この', 'その', 'あの', 'どの'], ['lugar', 'ここ', 'そこ', 'あそこ', 'どこ']],
    examples: [['これは何ですか。', 'Kore wa nan desu ka.', '¿Qué es esto?'], ['その本は私のです。', 'Sono hon wa watashi no desu.', 'Ese libro es mío.'], ['トイレはあそこです。', 'Toire wa asoko desu.', 'El baño está allí.']],
    notes: ['Error típico: *この は私の本です. この necesita un sustantivo detrás: この本は私のです.'],
    ex: [
      { t: 'mc', q: '＿＿本はいくらですか。(ese libro, cerca de ti)', o: ['その', 'それ', 'そこ', 'どの'], e: 'Delante de un sustantivo se usa その, no それ.', tag: 'demostrativos' },
      { t: 'mc', q: 'Trabajador: "La salida está allí (lejos de ambos)". 出口は＿＿です。', o: ['あそこ', 'ここ', 'あれ', 'あの'], e: 'Lugar lejano: あそこ.', tag: 'demostrativos' },
      { t: 'err', segs: ['これ', '本は', '高いです。'], a: 0, fix: 'この', e: 'Con un sustantivo detrás hace falta この.', tag: 'demostrativos' }
    ]
  },
  {
    id: 'no', lvl: 'N5', unit: 1, title: 'Partícula の: posesión y modificación', pattern: 'A の B',
    body: [
      'の une dos sustantivos: A modifica a B. Puede expresar posesión (私の本: mi libro), origen (日本の車: coche japonés), pertenencia (会社の人: alguien de la empresa) o tema (日本語の本: libro de japonés).',
      'El orden es el contrario al del español: lo que modifica va primero. 先生のかばん = el bolso del profesor.',
      'Si el sustantivo B se sobrentiende, puede omitirse: これは私のです (esto es mío).'
    ],
    examples: [['これは私の傘です。', 'Kore wa watashi no kasa desu.', 'Este es mi paraguas.'], ['日本語の先生はやさしいです。', 'Nihongo no sensei wa yasashii desu.', 'El profesor de japonés es amable.'], ['あのかばんは先生のです。', 'Ano kaban wa sensei no desu.', 'Aquel bolso es del profesor.']],
    notes: [],
    ex: [
      { t: 'order', es: 'Es el coche de mi amigo.', tokens: ['友だちの', '車', 'です'], tag: 'partícula の' },
      { t: 'mc', q: '"Libro de japonés":', o: ['日本語の本', '本の日本語', '日本語は本', '日本語を本'], e: 'El modificador va primero: 日本語の本.', tag: 'partícula の' }
    ]
  },
  {
    id: 'mo', lvl: 'N5', unit: 1, title: 'Partícula も: también', pattern: 'A も B です',
    body: [
      'も sustituye a は, が y を cuando se quiere decir "también". Con otras partículas se añade detrás: にも, でも, からも.',
      'En frases negativas significa "tampoco".',
      'Con interrogativos y negación significa "nada/nadie/ningún sitio": 何も食べません (no como nada).'
    ],
    examples: [['私も学生です。', 'Watashi mo gakusei desu.', 'Yo también soy estudiante.'], ['私もコーヒーを飲みません。', 'Watashi mo kōhī o nomimasen.', 'Yo tampoco bebo café.'], ['日曜日は何もしません。', 'Nichiyōbi wa nani mo shimasen.', 'Los domingos no hago nada.']],
    notes: ['Nunca se dice *はも ni *をも en estos usos: も ocupa el lugar de は/を.'],
    ex: [
      { t: 'mc', q: 'A: 私はメキシコ人です。B: 私＿＿メキシコ人です。(yo también)', o: ['も', 'は', 'の', 'を'], e: 'も = también.', tag: 'partícula も' },
      { t: 'err', segs: ['私は', 'もコーヒーを', '飲みます。'], a: 1, fix: '私もコーヒーを', e: 'も reemplaza a は: 私もコーヒーを飲みます.', tag: 'partícula も' }
    ]
  },
  {
    id: 'masu', lvl: 'N5', unit: 2, title: 'Verbos en forma ます y orden SOV', pattern: '〜を 〜ます',
    body: [
      'El verbo va siempre al final (orden sujeto, objeto, verbo). Las partículas indican la función de cada palabra, así que el resto del orden es flexible.',
      'La forma ます es el registro cortés neutro, el adecuado con desconocidos, en tiendas y en clase.',
      'Presente/futuro: 〜ます. Negativo: 〜ません. Pasado: 〜ました. Pasado negativo: 〜ませんでした. Propuesta: 〜ましょう (¡hagamos!) y 〜ませんか (¿por qué no...?, invitación).',
      'El japonés no distingue presente de futuro: 行きます = voy / iré, según el contexto.'
    ],
    table: [['', 'Afirmativo', 'Negativo'], ['No pasado', '食べます', '食べません'], ['Pasado', '食べました', '食べませんでした']],
    examples: [['毎朝パンを食べます。', 'Maiasa pan o tabemasu.', 'Cada mañana como pan.'], ['昨日は勉強しませんでした。', 'Kinō wa benkyō shimasen deshita.', 'Ayer no estudié.'], ['一緒に行きませんか。', 'Issho ni ikimasen ka.', '¿Por qué no vamos juntos?'], ['じゃあ、行きましょう。', 'Jā, ikimashō.', 'Pues vamos.']],
    notes: ['La u final de ます casi no se pronuncia: "mas".'],
    ex: [
      { t: 'order', es: 'Bebo café.', tokens: ['コーヒーを', '飲みます'], tag: 'orden SOV' },
      { t: 'mc', q: '"Ayer no vi la tele": 昨日テレビを＿＿。', o: ['見ませんでした', '見ません', '見ました', '見ましょう'], e: 'Pasado negativo: 〜ませんでした.', tag: 'forma ます' },
      { t: 'mc', q: 'Invitar amablemente: "¿Comemos juntos?"', o: ['一緒に食べませんか', '一緒に食べません', '一緒に食べました', '一緒に食べますね'], e: '〜ませんか es la forma natural de invitar.', tag: 'forma ます' }
    ]
  },
  {
    id: 'wo', lvl: 'N5', unit: 2, title: 'Partícula を: objeto directo', pattern: '名詞 を 動詞',
    body: [
      'を (se pronuncia <b>o</b>) marca el objeto directo: lo que se come, se ve, se compra…',
      'Con verbos de movimiento, を marca el espacio que se recorre o del que se sale: 公園を散歩します (paseo por el parque), 家を出ます (salgo de casa).',
      'Algunos verbos que en español son transitivos llevan otra partícula en japonés: 友だちに会います (ver a un amigo), バスに乗ります (subir al autobús).'
    ],
    examples: [['本を読みます。', 'Hon o yomimasu.', 'Leo un libro.'], ['橋を渡ります。', 'Hashi o watarimasu.', 'Cruzo el puente.'], ['駅で友だちに会います。', 'Eki de tomodachi ni aimasu.', 'Veo a un amigo en la estación.']],
    notes: [],
    ex: [
      { t: 'mc', q: '音楽＿＿聞きます。', o: ['を', 'に', 'で', 'が'], e: 'Objeto directo del verbo 聞く: を.', tag: 'partícula を' },
      { t: 'err', segs: ['明日', '先生を', '会います。'], a: 1, fix: '先生に', e: '会う marca a la persona con に.', tag: 'partícula に' }
    ]
  },
  {
    id: 'ni-e', lvl: 'N5', unit: 2, title: 'Partículas に y へ: tiempo, destino, existencia', pattern: '〜に / 〜へ',
    body: [
      '<b>に con tiempo</b>: momentos concretos con número o fecha: 七時に, 月曜日に, 三月に. No se usa con palabras relativas: 今日, 明日, 毎日, 来週 van sin に.',
      '<b>に / へ con destino</b>: 学校に行きます = 学校へ行きます. へ (se lee <b>e</b>) subraya la dirección; に, el punto de llegada.',
      '<b>に de existencia</b>: lugar donde algo está o hay, con ある/いる/住む.',
      '<b>に de receptor</b>: a quién se da, se envía o se dice algo: 友だちに電話します.'
    ],
    examples: [['七時に起きます。', 'Shichiji ni okimasu.', 'Me levanto a las siete.'], ['来週、京都へ行きます。', 'Raishū, Kyōto e ikimasu.', 'La semana que viene voy a Kioto.'], ['部屋に猫がいます。', 'Heya ni neko ga imasu.', 'Hay un gato en la habitación.'], ['母に手紙を書きます。', 'Haha ni tegami o kakimasu.', 'Escribo una carta a mi madre.']],
    notes: ['Error común: *明日に行きます. Lo correcto es 明日行きます.'],
    ex: [
      { t: 'mc', q: '八時＿＿学校が始まります。', o: ['に', 'で', 'を', '(nada)'], e: 'Hora concreta: に.', tag: 'partícula に' },
      { t: 'mc', q: '明日＿＿東京へ行きます。', o: ['(nada)', 'に', 'で', 'を'], e: '明日 es una expresión relativa: va sin に.', tag: 'partícula に' },
      { t: 'err', segs: ['公園', 'で', '犬が', 'います。'], a: 1, fix: 'に', e: 'Con いる/ある el lugar se marca con に.', tag: 'に vs で' }
    ]
  },
  {
    id: 'de', lvl: 'N5', unit: 2, title: 'Partícula で: lugar de la acción y medio', pattern: '場所 で 動詞 / 手段 で',
    body: [
      '<b>Lugar donde ocurre una acción</b>: 図書館で勉強します (estudio en la biblioteca). Contrasta con に, que marca dónde se está (ある/いる).',
      '<b>Medio, instrumento o idioma</b>: バスで (en autobús), はしで (con palillos), 日本語で (en japonés).',
      'También: límite o conjunto: 全部で (en total), 一人で (solo, por uno mismo).'
    ],
    examples: [['レストランで晩ご飯を食べます。', 'Resutoran de bangohan o tabemasu.', 'Ceno en un restaurante.'], ['電車で会社へ行きます。', 'Densha de kaisha e ikimasu.', 'Voy a la empresa en tren.'], ['日本語で話してください。', 'Nihongo de hanashite kudasai.', 'Hable en japonés, por favor.']],
    notes: ['Pista rápida: si hay una acción (comer, estudiar, trabajar), で. Si solo existe o se encuentra (ある/いる/住む), に.'],
    ex: [
      { t: 'mc', q: '図書館＿＿本を読みます。', o: ['で', 'に', 'を', 'へ'], e: 'Lugar donde se realiza la acción: で.', tag: 'に vs で' },
      { t: 'mc', q: 'はし＿＿食べます。', o: ['で', 'を', 'に', 'と'], e: 'Instrumento: で.', tag: 'partícula で' },
      { t: 'tr', q: 'Voy en bicicleta.', o: ['自転車で行きます。', '自転車に行きます。', '自転車を行きます。', '自転車へ行きます。'], tag: 'partícula で' }
    ]
  },
  {
    id: 'to-kara', lvl: 'N5', unit: 2, title: 'と, から, まで', pattern: 'A と B / 〜から〜まで',
    body: [
      '<b>と</b>: "y" entre sustantivos cuando la lista es completa (パンと卵), y "con" para compañía (友だちと行きます).',
      '<b>から</b>: punto de partida en tiempo o espacio ("desde"). <b>まで</b>: límite ("hasta").',
      'Para enumerar de forma no exhaustiva ("entre otras cosas") se usa や: パンや卵.'
    ],
    examples: [['パンと牛乳を買いました。', 'Pan to gyūnyū o kaimashita.', 'Compré pan y leche.'], ['友だちと映画を見ます。', 'Tomodachi to eiga o mimasu.', 'Veo una película con un amigo.'], ['九時から五時まで働きます。', 'Kuji kara goji made hatarakimasu.', 'Trabajo de nueve a cinco.']],
    notes: ['と no une verbos ni frases: para "y" entre acciones se usa la forma て.'],
    ex: [
      { t: 'mc', q: '銀行は九時＿＿三時までです。', o: ['から', 'まで', 'と', 'に'], e: 'Desde: から.', tag: 'から / まで' },
      { t: 'mc', q: '家族＿＿旅行します。(con mi familia)', o: ['と', 'で', 'を', 'から'], e: 'Compañía: と.', tag: 'partícula と' }
    ]
  },
  {
    id: 'aru-iru', lvl: 'N5', unit: 3, title: 'あります / います: existencia', pattern: '場所 に 物 が あります',
    body: [
      'あります: cosas, plantas y sucesos. います: personas y animales (seres que se mueven por sí mismos).',
      'Para decir qué hay en un lugar: 場所 に 物 が あります. Para decir dónde está algo ya conocido: 物 は 場所 に あります.',
      'También expresan posesión: 車があります (tengo coche), 兄弟がいます (tengo hermanos).'
    ],
    examples: [['机の上に本があります。', 'Tsukue no ue ni hon ga arimasu.', 'Hay un libro sobre el escritorio.'], ['公園に子どもがいます。', 'Kōen ni kodomo ga imasu.', 'Hay niños en el parque.'], ['トイレは二階にあります。', 'Toire wa nikai ni arimasu.', 'El baño está en el segundo piso.']],
    notes: ['Los robots y los muñecos llevan あります, aunque en la ficción a veces se usa います para robots personificados.'],
    ex: [
      { t: 'mc', q: '庭に猫が＿＿。', o: ['います', 'あります', 'です', 'します'], e: 'Animales: います.', tag: 'ある / いる' },
      { t: 'mc', q: '駅の前に銀行が＿＿。', o: ['あります', 'います', 'です', 'いきます'], e: 'Edificios: あります.', tag: 'ある / いる' },
      { t: 'order', es: 'Hay un perro en la habitación.', tokens: ['部屋に', '犬が', 'います'], tag: 'ある / いる' }
    ]
  },
  {
    id: 'wa-ga', lvl: 'N5', unit: 3, title: 'は y が', pattern: 'A は〜 / A が〜',
    body: [
      '<b>は</b> presenta el tema, algo ya conocido o en contraste: "en cuanto a A…". La información importante va después.',
      '<b>が</b> marca el sujeto gramatical cuando es información nueva o lo que se quiere resaltar. La información importante es lo que precede a が.',
      'Usos obligatorios de が: sujeto de una pregunta con interrogativo (だれが来ましたか) y su respuesta (田中さんが来ました); objeto de 好き, 嫌い, 上手, 分かる, ある/いる (en "hay"); sujetos dentro de oraciones subordinadas.',
      'は en contraste: 肉は食べますが、魚は食べません (la carne sí la como; el pescado, no).'
    ],
    examples: [['私は田中です。', 'Watashi wa Tanaka desu.', 'Yo soy Tanaka.'], ['だれが来ましたか。田中さんが来ました。', 'Dare ga kimashita ka. Tanaka-san ga kimashita.', '¿Quién vino? Vino Tanaka.'], ['私は猫が好きです。', 'Watashi wa neko ga suki desu.', 'A mí me gustan los gatos.'], ['象は鼻が長いです。', 'Zō wa hana ga nagai desu.', 'Los elefantes tienen la trompa larga.']],
    notes: ['No hay que forzar una regla única: empieza por los usos obligatorios de が y aprende el resto con la exposición al idioma.'],
    ex: [
      { t: 'mc', q: 'だれ＿＿この絵をかきましたか。', o: ['が', 'は', 'を', 'も'], e: 'Un interrogativo como sujeto lleva が, nunca は.', tag: 'は vs が' },
      { t: 'mc', q: '私は日本料理＿＿好きです。', o: ['が', 'を', 'で', 'に'], e: '好き marca el objeto con が.', tag: 'は vs が' },
      { t: 'err', segs: ['だれは', 'パーティーに', '来ますか。'], a: 0, fix: 'だれが', e: 'Interrogativo como sujeto: だれが.', tag: 'は vs が' }
    ]
  },
  {
    id: 'adj', lvl: 'N5', unit: 3, title: 'Adjetivos い y な', pattern: '高い本 / 静かな町',
    body: [
      '<b>Adjetivos い</b>: terminan en い y se conjugan ellos mismos. Negativo: い → くない (高くない). Pasado: い → かった (高かった). Pasado negativo: くなかった. En cortés se añade です: 高くないです, 高かったです.',
      '<b>Adjetivos な</b>: se comportan como sustantivos. Delante de un sustantivo llevan な (静かな町). Como predicado: 静かです, 静かじゃありません, 静かでした.',
      'Excepción: いい (bueno) se conjuga a partir de よい: よくない, よかった.',
      'Trampas: きれい, 嫌い, 有名 son adjetivos な aunque algunos acaben en い.'
    ],
    table: [['', 'Adjetivo い (高い)', 'Adjetivo な (静か)'], ['Ante sustantivo', '高い本', '静かな町'], ['Negativo', '高くないです', '静かじゃありません'], ['Pasado', '高かったです', '静かでした'], ['Pasado negativo', '高くなかったです', '静かじゃありませんでした']],
    examples: [['このケーキはおいしかったです。', 'Kono kēki wa oishikatta desu.', 'Este pastel estaba rico.'], ['昨日は寒くなかったです。', 'Kinō wa samuku nakatta desu.', 'Ayer no hacía frío.'], ['ここはきれいな公園ですね。', 'Koko wa kirei na kōen desu ne.', 'Este parque es bonito, ¿verdad?']],
    notes: ['Error frecuente: *おいしいでした. El pasado va en el adjetivo: おいしかったです.'],
    ex: [
      { t: 'mc', q: 'Pasado de 楽しい (cortés):', o: ['楽しかったです', '楽しいでした', '楽しくでした', '楽しだった'], e: 'い → かった + です.', tag: 'adjetivos い' },
      { t: 'mc', q: '＿＿町に住んでいます。(tranquilo)', o: ['静かな', '静か', '静かい', '静かの'], e: 'Adjetivo な ante sustantivo: 静かな.', tag: 'adjetivos な' },
      { t: 'mc', q: 'Negativo de いい:', o: ['よくない', 'いくない', 'いいじゃない', 'いいない'], e: 'いい se conjuga desde よい.', tag: 'adjetivos い' },
      { t: 'err', segs: ['昨日の', '映画は', 'おもしろいでした。'], a: 2, fix: 'おもしろかったです', e: 'Pasado de adjetivo い: 〜かったです.', tag: 'adjetivos い' }
    ]
  },
  {
    id: 'groups', lvl: 'N5', unit: 4, title: 'Grupos verbales y forma diccionario', pattern: '書く・食べる・する・来る',
    body: [
      'La forma diccionario es la forma neutra informal del presente y la que aparece en los diccionarios.',
      '<b>Grupo 1 (godan)</b>: terminan en -u: 書く, 飲む, 話す, 待つ, 買う, 帰る. Para formar ます: u → i + ます (書く → 書きます).',
      '<b>Grupo 2 (ichidan)</b>: terminan en -iru o -eru: 食べる, 見る, 起きる. Se quita る y se añade ます (食べる → 食べます).',
      '<b>Irregulares</b>: する → します, 来る (くる) → 来ます (きます).',
      'Atención: algunos verbos en -iru/-eru pertenecen al grupo 1: 帰る, 入る, 走る, 知る, 切る (帰ります, no *帰ます).'
    ],
    table: [['Diccionario', 'Grupo', 'ます'], ['書く', '1', '書きます'], ['話す', '1', '話します'], ['待つ', '1', '待ちます'], ['帰る', '1', '帰ります'], ['食べる', '2', '食べます'], ['見る', '2', '見ます'], ['する', 'irr.', 'します'], ['来る', 'irr.', '来ます']],
    examples: [['毎日日本語を勉強する。', 'Mainichi Nihongo o benkyō suru.', 'Estudio japonés todos los días (informal).'], ['明日、映画を見る？', 'Ashita, eiga o miru?', '¿Mañana vemos una peli? (informal)']],
    notes: [],
    ex: [
      { t: 'mc', q: 'Forma ます de 帰る:', o: ['帰ります', '帰ます', '帰えます', '帰りるます'], e: '帰る es del grupo 1.', tag: 'grupos verbales' },
      { t: 'mc', q: 'Forma ます de 起きる:', o: ['起きます', '起きります', '起けます', '起くます'], e: 'Grupo 2: quitar る + ます.', tag: 'grupos verbales' },
      { t: 'mc', q: 'Forma diccionario de 待ちます:', o: ['待つ', '待る', '待ちる', '待す'], e: 'ち → つ: 待つ.', tag: 'grupos verbales' }
    ]
  },
  {
    id: 'te', lvl: 'N5', unit: 4, title: 'Forma て y 〜てください', pattern: '〜て ください',
    body: [
      'La forma て une acciones ("y luego"), pide cosas (てください) y es la base de muchas estructuras (ている, てもいい…).',
      '<b>Grupo 1</b>, según la terminación: う・つ・る → って (買って, 待って, 帰って); む・ぶ・ぬ → んで (飲んで, 遊んで, 死んで); く → いて (書いて); ぐ → いで (泳いで); す → して (話して).',
      'Excepción: 行く → 行って.',
      '<b>Grupo 2</b>: quitar る + て (食べて, 見て). <b>Irregulares</b>: する → して, 来る → 来て (きて).'
    ],
    table: [['Terminación', 'て', 'Ejemplo'], ['う・つ・る', 'って', '買う → 買って'], ['む・ぶ・ぬ', 'んで', '飲む → 飲んで'], ['く', 'いて', '書く → 書いて'], ['ぐ', 'いで', '泳ぐ → 泳いで'], ['す', 'して', '話す → 話して'], ['行く', 'って', '行って (excepción)'], ['grupo 2', 'て', '食べる → 食べて']],
    examples: [['ここに名前を書いてください。', 'Koko ni namae o kaite kudasai.', 'Escriba aquí su nombre, por favor.'], ['朝起きて、シャワーを浴びて、出かけます。', 'Asa okite, shawā o abite, dekakemasu.', 'Por la mañana me levanto, me ducho y salgo.'], ['ちょっと待ってください。', 'Chotto matte kudasai.', 'Espere un momento, por favor.']],
    notes: ['てください es una petición cortés, pero no sirve con superiores para pedir favores: allí se usa 〜ていただけますか.'],
    ex: [
      { t: 'mc', q: 'Forma て de 飲む:', o: ['飲んで', '飲みて', '飲って', '飲いて'], e: 'む → んで.', tag: 'forma て' },
      { t: 'mc', q: 'Forma て de 行く:', o: ['行って', '行いて', '行きて', '行んで'], e: 'Excepción: 行って.', tag: 'forma て' },
      { t: 'mc', q: 'Forma て de 話す:', o: ['話して', '話って', '話いて', '話んで'], e: 'す → して.', tag: 'forma て' },
      { t: 'order', es: 'Hable despacio, por favor.', tokens: ['ゆっくり', '話して', 'ください'], tag: 'forma て' }
    ]
  },
  {
    id: 'teiru', lvl: 'N5', unit: 4, title: '〜ている: acción en curso y estado', pattern: '〜て います',
    body: [
      'Acción en progreso: 今、雨が降っています (ahora está lloviendo).',
      'Hábito o acción repetida: 毎朝ジョギングをしています.',
      'Estado resultante de un cambio: 結婚しています (estoy casado), 東京に住んでいます (vivo en Tokio), 知っています (lo sé).',
      'En el habla informal la い desaparece a menudo: 食べてる, 見てる.'
    ],
    examples: [['今、何をしていますか。', 'Ima, nani o shite imasu ka.', '¿Qué estás haciendo ahora?'], ['兄は銀行で働いています。', 'Ani wa ginkō de hataraite imasu.', 'Mi hermano mayor trabaja en un banco.'], ['田中さんを知っていますか。', 'Tanaka-san o shitte imasu ka.', '¿Conoce al señor Tanaka?']],
    notes: ['"No lo sé" es 知りません, no *知っていません.'],
    ex: [
      { t: 'mc', q: '"Vivo en Osaka": 大阪に＿＿。', o: ['住んでいます', '住みます', '住んでします', '住むです'], e: 'Estado continuo: 住んでいます.', tag: 'ている' },
      { t: 'mc', q: '"No lo sé" (cortés):', o: ['知りません', '知っていません', '知らないです', '知ってません'], e: 'La negación de 知っています es 知りません.', tag: 'ている' }
    ]
  },
  {
    id: 'nai', lvl: 'N5', unit: 5, title: 'Forma ない (negativo informal)', pattern: '〜ない / 〜ないでください',
    body: [
      '<b>Grupo 1</b>: u → a + ない (書く → 書かない, 飲む → 飲まない). Si termina en う, se usa わ: 買う → 買わない.',
      '<b>Grupo 2</b>: quitar る + ない (食べない, 見ない).',
      '<b>Irregulares</b>: する → しない, 来る → 来ない (こない). ある → ない (no se dice *あらない).',
      '〜ないでください = "por favor, no…".'
    ],
    table: [['Diccionario', 'ない'], ['書く', '書かない'], ['買う', '買わない'], ['食べる', '食べない'], ['する', 'しない'], ['来る', '来ない (こない)'], ['ある', 'ない']],
    examples: [['今日は学校に行かない。', 'Kyō wa gakkō ni ikanai.', 'Hoy no voy a la escuela (informal).'], ['ここで写真を撮らないでください。', 'Koko de shashin o toranaide kudasai.', 'No hagan fotos aquí, por favor.']],
    notes: [],
    ex: [
      { t: 'mc', q: 'Forma ない de 買う:', o: ['買わない', '買あない', '買らない', '買いない'], e: 'う → わ + ない.', tag: 'forma ない' },
      { t: 'mc', q: 'Forma ない de 来る:', o: ['来ない (こない)', '来ない (きない)', '来らない', '来かない'], e: '来る es irregular: こない.', tag: 'forma ない' },
      { t: 'mc', q: '"No hay dinero" (informal): お金が＿＿。', o: ['ない', 'あらない', 'いない', 'ありない'], e: 'El negativo de ある es ない.', tag: 'forma ない' }
    ]
  },
  {
    id: 'ta', lvl: 'N5', unit: 5, title: 'Forma た (pasado informal)', pattern: '〜た / 〜なかった',
    body: [
      'Se forma igual que la forma て, cambiando て → た y で → だ: 書いて → 書いた, 飲んで → 飲んだ, 食べて → 食べた, 行って → 行った.',
      'Pasado negativo: forma ない → なかった (書かなかった).',
      'Con sustantivos y adjetivos な: だった / じゃなかった. Con adjetivos い: かった / くなかった.',
      '〜たことがあります = "he … alguna vez" (experiencia).'
    ],
    examples: [['昨日、映画を見た。', 'Kinō, eiga o mita.', 'Ayer vi una película (informal).'], ['日本に行ったことがありますか。', 'Nihon ni itta koto ga arimasu ka.', '¿Has estado alguna vez en Japón?'], ['宿題をしなかった。', 'Shukudai o shinakatta.', 'No hice los deberes.']],
    notes: [],
    ex: [
      { t: 'mc', q: 'Forma た de 書く:', o: ['書いた', '書った', '書きた', '書んだ'], e: '書いて → 書いた.', tag: 'forma た' },
      { t: 'mc', q: '"He comido sushi alguna vez":', o: ['すしを食べたことがあります', 'すしを食べることがあります', 'すしを食べてことがあります', 'すしを食べたことをします'], e: 'Experiencia: 〜たことがある.', tag: 'forma た' }
    ]
  },
  {
    id: 'tai', lvl: 'N5', unit: 5, title: '〜たい: querer hacer', pattern: '〜ます → 〜たい',
    body: [
      'Se quita ます y se añade たい: 行きます → 行きたい. Se conjuga como un adjetivo い: 行きたくない, 行きたかった.',
      'El objeto puede marcarse con を o con が: 水が飲みたい / 水を飲みたい.',
      'たい expresa el deseo propio. Para un tercero se usa 〜たがっています. Preguntar a un superior "¿quiere…?" con たい suena directo; mejor usar otra fórmula (〜はいかがですか).'
    ],
    examples: [['日本へ行きたいです。', 'Nihon e ikitai desu.', 'Quiero ir a Japón.'], ['今日は何も食べたくないです。', 'Kyō wa nani mo tabetaku nai desu.', 'Hoy no quiero comer nada.']],
    notes: [],
    ex: [
      { t: 'mc', q: '"Quiero ver una película": 映画を＿＿です。', o: ['見たい', '見るたい', '見ますたい', '見てたい'], e: 'Raíz ます + たい.', tag: 'たい' },
      { t: 'mc', q: '"No quería ir":', o: ['行きたくなかったです', '行きたいじゃなかったです', '行きたいでした', '行きたくないでした'], e: 'たい se conjuga como adjetivo い.', tag: 'たい' }
    ]
  },
  {
    id: 'temoii', lvl: 'N4', unit: 6, title: 'Permiso, prohibición y obligación', pattern: '〜てもいい / 〜てはいけない / 〜なければならない',
    body: [
      '<b>Permiso</b>: 〜てもいいです (se puede…). Pregunta: 〜てもいいですか (¿puedo…?).',
      '<b>Prohibición</b>: 〜てはいけません (no se debe…). Coloquial: 〜ちゃだめ.',
      '<b>Obligación</b>: 〜なければなりません / 〜なければいけません (hay que…). Se forma desde ない: 行かない → 行かなければなりません. Coloquial: 〜なきゃ / 〜なくちゃ.',
      '<b>Falta de obligación</b>: 〜なくてもいいです (no hace falta…).'
    ],
    examples: [['写真を撮ってもいいですか。', 'Shashin o totte mo ii desu ka.', '¿Puedo hacer fotos?'], ['ここでたばこを吸ってはいけません。', 'Koko de tabako o sutte wa ikemasen.', 'Aquí no se puede fumar.'], ['明日は早く起きなければなりません。', 'Ashita wa hayaku okinakereba narimasen.', 'Mañana tengo que levantarme temprano.'], ['もう行かなきゃ。', 'Mō ikanakya.', 'Ya me tengo que ir (coloquial).']],
    notes: [],
    ex: [
      { t: 'mc', q: '"¿Puedo entrar?": 入っ＿＿か。', o: ['てもいいです', 'てはいけません', 'なければなりません', 'なくてもいいです'], e: 'Pedir permiso: 〜てもいいですか.', tag: 'permiso / obligación' },
      { t: 'mc', q: '"Tengo que estudiar":', o: ['勉強しなければなりません', '勉強してもいいです', '勉強してはいけません', '勉強しなくてもいいです'], e: 'Obligación: 〜なければなりません.', tag: 'permiso / obligación' }
    ]
  },
  {
    id: 'potential', lvl: 'N4', unit: 6, title: 'Forma potencial: poder hacer', pattern: '書ける・食べられる・できる',
    body: [
      '<b>Grupo 1</b>: u → e + る (書く → 書ける, 話す → 話せる, 泳ぐ → 泳げる).',
      '<b>Grupo 2</b>: る → られる (食べる → 食べられる). En el habla informal se oye 食べれる ("ra-nuki"), aceptado coloquialmente pero no en exámenes ni textos formales.',
      '<b>Irregulares</b>: する → できる, 来る → 来られる (こられる).',
      'El objeto suele marcarse con が: 日本語が話せます.'
    ],
    examples: [['日本語が少し話せます。', 'Nihongo ga sukoshi hanasemasu.', 'Puedo hablar un poco de japonés.'], ['刺身が食べられますか。', 'Sashimi ga taberaremasu ka.', '¿Puedes comer sashimi?'], ['ピアノができます。', 'Piano ga dekimasu.', 'Sé tocar el piano.']],
    notes: [],
    ex: [
      { t: 'mc', q: 'Potencial de 読む:', o: ['読める', '読まれる', '読みられる', '読めれる'], e: 'Grupo 1: む → める.', tag: 'potencial' },
      { t: 'mc', q: 'Potencial de する:', o: ['できる', 'しれる', 'される', 'すれる'], e: 'する → できる.', tag: 'potencial' }
    ]
  },
  {
    id: 'conditional', lvl: 'N4', unit: 7, title: 'Condicionales: 〜たら, 〜ば, 〜と, 〜なら', pattern: '〜たら / 〜ば',
    body: [
      '<b>〜たら</b>: forma た + ら. El más versátil: "si / cuando". 雨が降ったら、行きません.',
      '<b>〜ば</b>: grupo 1 u → e + ば (行けば); grupo 2 る → れば (食べれば); adjetivo い → ければ (高ければ); する → すれば; 来る → 来れば (くれば). Énfasis en la condición necesaria.',
      '<b>〜と</b>: consecuencia natural o automática: このボタンを押すと、ドアが開きます.',
      '<b>〜なら</b>: "si es así / en cuanto a…", a partir de lo que dice el interlocutor: 京都に行くなら、金閣寺がおすすめです.'
    ],
    examples: [['時間があったら、遊びに来てください。', 'Jikan ga attara, asobi ni kite kudasai.', 'Si tienes tiempo, ven a visitarme.'], ['安ければ買います。', 'Yasukereba kaimasu.', 'Si es barato, lo compro.'], ['春になると、桜が咲きます。', 'Haru ni naru to, sakura ga sakimasu.', 'Cuando llega la primavera, florecen los cerezos.']],
    notes: ['Tras 〜と no se ponen peticiones ni intenciones (*行くと、電話してください). En ese caso se usa たら.'],
    ex: [
      { t: 'mc', q: 'Forma ば de 高い:', o: ['高ければ', '高いれば', '高かれば', '高くば'], e: 'Adjetivo い: い → ければ.', tag: 'condicionales' },
      { t: 'mc', q: '"Cuando llegues a la estación, llámame":', o: ['駅に着いたら、電話してください', '駅に着くと、電話してください', '駅に着くなら、電話してください', '駅に着けば、電話してください'], e: 'Petición tras condición puntual: たら.', tag: 'condicionales' }
    ]
  },
  {
    id: 'passive', lvl: 'N4', unit: 7, title: 'Pasiva y causativa (introducción)', pattern: '〜られる / 〜させる',
    body: [
      '<b>Pasiva</b>: grupo 1 u → a + れる (書く → 書かれる; 買う → 買われる); grupo 2 る → られる (食べられる); する → される; 来る → 来られる (こられる). El agente se marca con に: 先生に褒められました (el profesor me elogió).',
      'La "pasiva de sufrimiento" expresa que algo afectó negativamente: 雨に降られました (me pilló la lluvia).',
      '<b>Causativa</b>: grupo 1 u → a + せる (書かせる; 買わせる); grupo 2 る → させる (食べさせる); する → させる; 来る → 来させる (こさせる). Significa obligar o permitir: 子どもに野菜を食べさせます.',
      '〜させてください = "permítame…", muy usado en el trabajo: 説明させてください.'
    ],
    examples: [['財布を盗まれました。', 'Saifu o nusumaremashita.', 'Me robaron la cartera.'], ['母は私にピアノを習わせました。', 'Haha wa watashi ni piano o narawasemashita.', 'Mi madre me hizo estudiar piano.'], ['少し考えさせてください。', 'Sukoshi kangaesasete kudasai.', 'Déjeme pensarlo un poco.']],
    notes: ['La forma 食べられる es a la vez potencial y pasiva: el contexto decide.'],
    ex: [
      { t: 'mc', q: 'Pasiva de 言う:', o: ['言われる', '言あれる', '言いられる', '言れる'], e: 'う → わ + れる.', tag: 'pasiva / causativa' },
      { t: 'mc', q: '"Déjeme presentarme":', o: ['自己紹介させてください', '自己紹介されてください', '自己紹介してもいいです', '自己紹介させられます'], e: 'Causativa + てください = permítame.', tag: 'pasiva / causativa' }
    ]
  },
  {
    id: 'keigo', lvl: 'N4', unit: 8, title: 'Keigo: lenguaje honorífico', pattern: '丁寧語・尊敬語・謙譲語',
    body: [
      '<b>丁寧語 (teineigo)</b>, lenguaje cortés: です/ます. Es el registro básico con desconocidos.',
      '<b>尊敬語 (sonkeigo)</b>, lenguaje respetuoso: eleva las acciones de la otra persona (cliente, superior). Forma general: お + raíz ます + になる (お帰りになる), o verbos especiales.',
      '<b>謙譲語 (kenjōgo)</b>, lenguaje humilde: rebaja las acciones propias o de tu grupo ante el otro. Forma general: お + raíz ます + する (お持ちします), o verbos especiales.',
      'Regla clave: nunca uses sonkeigo para ti mismo, ni para tu propia empresa al hablar con un cliente.'
    ],
    table: [['Normal', 'Sonkeigo (el otro)', 'Kenjōgo (yo)'], ['行く・来る', 'いらっしゃる', '参る (まいる)'], ['いる', 'いらっしゃる', 'おる'], ['食べる・飲む', '召し上がる', 'いただく'], ['言う', 'おっしゃる', '申す (もうす)'], ['見る', 'ご覧になる', '拝見する'], ['する', 'なさる', 'いたす'], ['知っている', 'ご存じだ', '存じている']],
    examples: [['何を召し上がりますか。', 'Nani o meshiagarimasu ka.', '¿Qué desea tomar? (al cliente)'], ['私はマリアと申します。', 'Watashi wa Maria to mōshimasu.', 'Me llamo María (humilde).'], ['部長はいらっしゃいますか。', 'Buchō wa irasshaimasu ka.', '¿Está el director del departamento?'], ['資料を拝見しました。', 'Shiryō o haiken shimashita.', 'He revisado los documentos.']],
    notes: ['Con un cliente, los miembros de tu empresa (incluido tu jefe) se tratan con kenjōgo y sin さん: 田中は今、席を外しております.', 'Errores típicos: *ご苦労様です a un superior (lo correcto es お疲れ様です) y el doble keigo (*おっしゃられる).'],
    ex: [
      { t: 'mc', q: 'Sonkeigo de 食べる:', o: ['召し上がる', 'いただく', '参る', '申す'], e: 'Para la comida del otro: 召し上がる.', tag: 'keigo' },
      { t: 'mc', q: 'Presentarte en una entrevista: "Me llamo Carlos".', o: ['カルロスと申します', 'カルロスとおっしゃいます', 'カルロスさんです', 'カルロスといらっしゃいます'], e: 'Kenjōgo para uno mismo: 申します.', tag: 'keigo' },
      { t: 'err', segs: ['私は', '明日', '御社に', 'いらっしゃいます。'], a: 3, fix: '伺います / 参ります', e: 'No se usa sonkeigo para las acciones propias.', tag: 'keigo' }
    ]
  }
];

// Niveles con contenido pendiente (se muestran como tales, no como terminados)
NJ.data.grammarPending = [
  { lvl: 'N3', cefr: 'B1', topics: '〜ようにする, 〜ことにする, 〜ばかり, 〜はず, 〜わけ, voz pasiva-causativa, discurso indirecto' },
  { lvl: 'N2', cefr: 'B2', topics: '〜にもかかわらず, 〜に対して, 〜わけにはいかない, 〜ものの, registro escrito' },
  { lvl: 'N1', cefr: 'C1', topics: '〜をもって, 〜ならでは, 〜んばかりに, estructuras literarias y periodísticas' }
];
