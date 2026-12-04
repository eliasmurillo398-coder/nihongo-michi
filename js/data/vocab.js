/* Vocabulario N5 por categoría.
   Formato: "escritura|lectura|romaji (Hepburn)|significado|ejemplo|romaji del ejemplo|traducción"
   Para adjetivos se indica (adj. い) o (adj. な). */
NJ.data.vocabRaw = {
  'Saludos y cortesía': [
    'おはようございます|おはようございます|ohayō gozaimasu|Buenos días (formal)|先生、おはようございます。|Sensei, ohayō gozaimasu.|Buenos días, profesor.',
    'こんにちは|こんにちは|konnichiwa|Hola; buenas tardes (は se lee "wa")|田中さん、こんにちは。|Tanaka-san, konnichiwa.|Hola, señor Tanaka.',
    'こんばんは|こんばんは|konbanwa|Buenas noches (al encontrarse)|こんばんは。寒いですね。|Konbanwa. Samui desu ne.|Buenas noches. Hace frío, ¿eh?',
    'ありがとうございます|ありがとうございます|arigatō gozaimasu|Muchas gracias|手伝ってくれて、ありがとうございます。|Tetsudatte kurete, arigatō gozaimasu.|Gracias por ayudarme.',
    'すみません|すみません|sumimasen|Disculpe; perdón; gracias (por la molestia)|すみません、トイレはどこですか。|Sumimasen, toire wa doko desu ka.|Disculpe, ¿dónde está el baño?',
    'お願いします|おねがいします|onegaishimasu|Por favor (al pedir algo)|コーヒーをお願いします。|Kōhī o onegaishimasu.|Un café, por favor.',
    'はじめまして|はじめまして|hajimemashite|Encantado de conocerle (primer encuentro)|はじめまして、マリアです。|Hajimemashite, Maria desu.|Encantada, soy María.',
    'いただきます|いただきます|itadakimasu|Expresión de agradecimiento antes de comer|では、いただきます。|Dewa, itadakimasu.|Bueno, ¡a comer!',
    'ごちそうさまでした|ごちそうさまでした|gochisōsama deshita|Gracias por la comida (al terminar)|おいしかったです。ごちそうさまでした。|Oishikatta desu. Gochisōsama deshita.|Estaba delicioso. Gracias por la comida.',
    'さようなら|さようなら|sayōnara|Adiós (despedida larga o formal)|みなさん、さようなら。|Minasan, sayōnara.|Adiós a todos.'
  ],
  'Personas': [
    '私|わたし|watashi|yo|私はメキシコ人です。|Watashi wa Mekishikojin desu.|Soy mexicano.',
    '友だち|ともだち|tomodachi|amigo, amiga|友だちと話します。|Tomodachi to hanashimasu.|Hablo con un amigo.',
    '先生|せんせい|sensei|profesor, profesora|先生は優しいです。|Sensei wa yasashii desu.|El profesor es amable.',
    '学生|がくせい|gakusei|estudiante|私は大学の学生です。|Watashi wa daigaku no gakusei desu.|Soy estudiante universitario.',
    '家族|かぞく|kazoku|familia|家族は四人です。|Kazoku wa yonin desu.|Somos cuatro en la familia.',
    '子ども|こども|kodomo|niño, niña|子どもが二人います。|Kodomo ga futari imasu.|Tengo dos hijos.',
    '人|ひと|hito|persona|あの人はだれですか。|Ano hito wa dare desu ka.|¿Quién es esa persona?'
  ],
  'Comida y bebida': [
    'ご飯|ごはん|gohan|arroz cocido; comida|ご飯を食べましょう。|Gohan o tabemashō.|Vamos a comer.',
    '水|みず|mizu|agua|水を飲みます。|Mizu o nomimasu.|Bebo agua.',
    'お茶|おちゃ|ocha|té (verde)|お茶はいかがですか。|Ocha wa ikaga desu ka.|¿Le apetece un té?',
    '肉|にく|niku|carne|肉はあまり食べません。|Niku wa amari tabemasen.|No como mucha carne.',
    '魚|さかな|sakana|pescado; pez|この魚はおいしいです。|Kono sakana wa oishii desu.|Este pescado está rico.',
    '野菜|やさい|yasai|verdura|毎日野菜を食べます。|Mainichi yasai o tabemasu.|Como verdura todos los días.',
    '果物|くだもの|kudamono|fruta|どんな果物が好きですか。|Donna kudamono ga suki desu ka.|¿Qué fruta te gusta?',
    '卵|たまご|tamago|huevo|卵を二つ買いました。|Tamago o futatsu kaimashita.|Compré dos huevos.',
    'パン|パン|pan|pan|朝はパンを食べます。|Asa wa pan o tabemasu.|Por la mañana como pan.',
    'コーヒー|コーヒー|kōhī|café|コーヒーを一杯ください。|Kōhī o ippai kudasai.|Un café, por favor.'
  ],
  'Lugares': [
    '家|いえ|ie|casa|家に帰ります。|Ie ni kaerimasu.|Vuelvo a casa.',
    '学校|がっこう|gakkō|escuela|学校は近いです。|Gakkō wa chikai desu.|La escuela está cerca.',
    '駅|えき|eki|estación|駅で会いましょう。|Eki de aimashō.|Veámonos en la estación.',
    '店|みせ|mise|tienda|あの店は安いです。|Ano mise wa yasui desu.|Aquella tienda es barata.',
    '病院|びょういん|byōin|hospital|病院はどこですか。|Byōin wa doko desu ka.|¿Dónde está el hospital?',
    '銀行|ぎんこう|ginkō|banco|銀行は三時までです。|Ginkō wa sanji made desu.|El banco abre hasta las tres.',
    '図書館|としょかん|toshokan|biblioteca|図書館で勉強します。|Toshokan de benkyō shimasu.|Estudio en la biblioteca.',
    '部屋|へや|heya|habitación|部屋をきれいにしました。|Heya o kirei ni shimashita.|Ordené la habitación.',
    'トイレ|トイレ|toire|baño, servicio|トイレはあちらです。|Toire wa achira desu.|El baño está por allí.',
    '会社|かいしゃ|kaisha|empresa|会社は東京にあります。|Kaisha wa Tōkyō ni arimasu.|La empresa está en Tokio.',
    '公園|こうえん|kōen|parque|公園を散歩します。|Kōen o sanpo shimasu.|Paseo por el parque.'
  ],
  'Tiempo': [
    '今日|きょう|kyō|hoy|今日は暑いです。|Kyō wa atsui desu.|Hoy hace calor.',
    '明日|あした|ashita|mañana|明日また来ます。|Ashita mata kimasu.|Vuelvo mañana.',
    '昨日|きのう|kinō|ayer|昨日は雨でした。|Kinō wa ame deshita.|Ayer llovió.',
    '朝|あさ|asa|mañana (parte del día)|朝六時に起きます。|Asa rokuji ni okimasu.|Me levanto a las seis de la mañana.',
    '昼|ひる|hiru|mediodía|昼ご飯を食べましたか。|Hirugohan o tabemashita ka.|¿Ya almorzaste?',
    '夜|よる|yoru|noche|夜は静かです。|Yoru wa shizuka desu.|La noche es tranquila.',
    '今|いま|ima|ahora|今、忙しいです。|Ima, isogashii desu.|Ahora estoy ocupado.',
    '毎日|まいにち|mainichi|cada día|毎日勉強します。|Mainichi benkyō shimasu.|Estudio todos los días.',
    '週末|しゅうまつ|shūmatsu|fin de semana|週末は家にいます。|Shūmatsu wa ie ni imasu.|El fin de semana estoy en casa.'
  ],
  'Verbos': [
    '食べる|たべる|taberu|comer (grupo 2)|寿司を食べます。|Sushi o tabemasu.|Como sushi.',
    '飲む|のむ|nomu|beber (grupo 1)|お茶を飲みます。|Ocha o nomimasu.|Bebo té.',
    '行く|いく|iku|ir (grupo 1, forma て irregular: 行って)|学校へ行きます。|Gakkō e ikimasu.|Voy a la escuela.',
    '来る|くる|kuru|venir (irregular)|明日、友だちが来ます。|Ashita, tomodachi ga kimasu.|Mañana viene un amigo.',
    '帰る|かえる|kaeru|volver a casa (grupo 1, aunque termina en -eru)|七時に帰ります。|Shichiji ni kaerimasu.|Vuelvo a las siete.',
    'する|する|suru|hacer (irregular)|テニスをします。|Tenisu o shimasu.|Juego al tenis.',
    '見る|みる|miru|ver (grupo 2)|映画を見ます。|Eiga o mimasu.|Veo una película.',
    '聞く|きく|kiku|escuchar; preguntar (grupo 1)|音楽を聞きます。|Ongaku o kikimasu.|Escucho música.',
    '読む|よむ|yomu|leer (grupo 1)|本を読みます。|Hon o yomimasu.|Leo un libro.',
    '書く|かく|kaku|escribir (grupo 1)|手紙を書きます。|Tegami o kakimasu.|Escribo una carta.',
    '話す|はなす|hanasu|hablar (grupo 1)|日本語を話します。|Nihongo o hanashimasu.|Hablo japonés.',
    '買う|かう|kau|comprar (grupo 1)|パンを買います。|Pan o kaimasu.|Compro pan.',
    '起きる|おきる|okiru|levantarse (grupo 2)|毎朝六時に起きます。|Maiasa rokuji ni okimasu.|Cada mañana me levanto a las seis.',
    '寝る|ねる|neru|dormir; acostarse (grupo 2)|十一時に寝ます。|Jūichiji ni nemasu.|Me acuesto a las once.',
    '分かる|わかる|wakaru|entender (grupo 1)|この言葉が分かりません。|Kono kotoba ga wakarimasen.|No entiendo esta palabra.',
    'ある|ある|aru|haber, estar (cosas, plantas)|机の上にペンがあります。|Tsukue no ue ni pen ga arimasu.|Hay un bolígrafo sobre el escritorio.',
    'いる|いる|iru|haber, estar (personas, animales)|公園に犬がいます。|Kōen ni inu ga imasu.|Hay un perro en el parque.',
    '待つ|まつ|matsu|esperar (grupo 1)|ちょっと待ってください。|Chotto matte kudasai.|Espere un momento, por favor.',
    '会う|あう|au|encontrarse con alguien (grupo 1)|明日、先生に会います。|Ashita, sensei ni aimasu.|Mañana me reúno con el profesor.',
    '勉強する|べんきょうする|benkyō suru|estudiar|毎晩日本語を勉強します。|Maiban Nihongo o benkyō shimasu.|Estudio japonés cada noche.',
    '働く|はたらく|hataraku|trabajar (grupo 1)|父は銀行で働いています。|Chichi wa ginkō de hataraite imasu.|Mi padre trabaja en un banco.',
    '使う|つかう|tsukau|usar (grupo 1)|はしを使います。|Hashi o tsukaimasu.|Uso palillos.',
    '作る|つくる|tsukuru|hacer, fabricar, cocinar (grupo 1)|晩ご飯を作ります。|Bangohan o tsukurimasu.|Preparo la cena.'
  ],
  'Adjetivos': [
    '大きい|おおきい|ōkii|grande (adj. い)|大きい家ですね。|Ōkii ie desu ne.|Qué casa tan grande.',
    '小さい|ちいさい|chiisai|pequeño (adj. い)|小さい猫がいます。|Chiisai neko ga imasu.|Hay un gato pequeño.',
    '高い|たかい|takai|caro; alto (adj. い)|この時計は高いです。|Kono tokei wa takai desu.|Este reloj es caro.',
    '安い|やすい|yasui|barato (adj. い)|このシャツは安いです。|Kono shatsu wa yasui desu.|Esta camisa es barata.',
    '新しい|あたらしい|atarashii|nuevo (adj. い)|新しいスマホです。|Atarashii sumaho desu.|Es un móvil nuevo.',
    '古い|ふるい|furui|viejo, antiguo (cosas) (adj. い)|古いお寺を見ました。|Furui o-tera o mimashita.|Vi un templo antiguo.',
    '暑い|あつい|atsui|caluroso (clima) (adj. い)|夏は暑いです。|Natsu wa atsui desu.|El verano es caluroso.',
    '寒い|さむい|samui|frío (clima) (adj. い)|今日は寒いですね。|Kyō wa samui desu ne.|Hoy hace frío, ¿verdad?',
    'おいしい|おいしい|oishii|rico, delicioso (adj. い)|このラーメンはおいしいです。|Kono rāmen wa oishii desu.|Este ramen está delicioso.',
    '楽しい|たのしい|tanoshii|divertido (adj. い)|旅行は楽しかったです。|Ryokō wa tanoshikatta desu.|El viaje fue divertido.',
    '忙しい|いそがしい|isogashii|ocupado (adj. い)|今週は忙しいです。|Konshū wa isogashii desu.|Esta semana estoy ocupado.',
    'いい|いい|ii|bueno (adj. い; pasado: よかった)|いい天気ですね。|Ii tenki desu ne.|Hace buen tiempo, ¿verdad?',
    '好き|すき|suki|que gusta (adj. な)|私は猫が好きです。|Watashi wa neko ga suki desu.|Me gustan los gatos.',
    '嫌い|きらい|kirai|que disgusta (adj. な, aunque termina en い)|虫が嫌いです。|Mushi ga kirai desu.|No me gustan los insectos.',
    '元気|げんき|genki|sano, con energía (adj. な)|祖母はとても元気です。|Sobo wa totemo genki desu.|Mi abuela está muy bien.',
    '静か|しずか|shizuka|tranquilo, silencioso (adj. な)|静かな町です。|Shizuka na machi desu.|Es una ciudad tranquila.',
    'きれい|きれい|kirei|bonito; limpio (adj. な, aunque termina en い)|きれいな花ですね。|Kirei na hana desu ne.|Qué flor tan bonita.',
    '有名|ゆうめい|yūmei|famoso (adj. な)|ここは有名なお寺です。|Koko wa yūmei na o-tera desu.|Este es un templo famoso.',
    '便利|べんり|benri|práctico, cómodo (adj. な)|コンビニは便利です。|Konbini wa benri desu.|Las tiendas de conveniencia son prácticas.'
  ],
  'Transporte y objetos': [
    '電車|でんしゃ|densha|tren|電車で行きます。|Densha de ikimasu.|Voy en tren.',
    'バス|バス|basu|autobús|バスは十分後に来ます。|Basu wa juppun go ni kimasu.|El autobús llega en diez minutos.',
    '自転車|じてんしゃ|jitensha|bicicleta|自転車に乗ります。|Jitensha ni norimasu.|Monto en bicicleta.',
    '飛行機|ひこうき|hikōki|avión|飛行機で日本へ行きます。|Hikōki de Nihon e ikimasu.|Voy a Japón en avión.',
    '地下鉄|ちかてつ|chikatetsu|metro|地下鉄は便利です。|Chikatetsu wa benri desu.|El metro es práctico.',
    '本|ほん|hon|libro|この本はおもしろいです。|Kono hon wa omoshiroi desu.|Este libro es interesante.',
    '傘|かさ|kasa|paraguas|傘を忘れました。|Kasa o wasuremashita.|Olvidé el paraguas.',
    '時計|とけい|tokei|reloj|この時計は父のです。|Kono tokei wa chichi no desu.|Este reloj es de mi padre.',
    'かばん|かばん|kaban|bolso, mochila|かばんの中に財布があります。|Kaban no naka ni saifu ga arimasu.|La cartera está dentro del bolso.',
    '机|つくえ|tsukue|escritorio, mesa de estudio|机の上に本があります。|Tsukue no ue ni hon ga arimasu.|Hay un libro sobre el escritorio.'
  ],
  'Preguntas': [
    '何|なに / なん|nani / nan|qué (なん ante です, の, contadores)|これは何ですか。|Kore wa nan desu ka.|¿Qué es esto?',
    'どこ|どこ|doko|dónde|駅はどこですか。|Eki wa doko desu ka.|¿Dónde está la estación?',
    'いつ|いつ|itsu|cuándo|誕生日はいつですか。|Tanjōbi wa itsu desu ka.|¿Cuándo es tu cumpleaños?',
    'だれ|だれ|dare|quién|あの人はだれですか。|Ano hito wa dare desu ka.|¿Quién es esa persona?',
    'いくら|いくら|ikura|cuánto (precio)|これはいくらですか。|Kore wa ikura desu ka.|¿Cuánto cuesta esto?',
    'どう|どう|dō|cómo, qué tal|日本はどうですか。|Nihon wa dō desu ka.|¿Qué tal Japón?'
  ]
};

NJ.data.vocab = [];
Object.keys(NJ.data.vocabRaw).forEach(function (cat) {
  NJ.data.vocabRaw[cat].forEach(function (s) {
    var p = s.split('|');
    NJ.data.vocab.push({ id: NJ.data.vocab.length, w: p[0], k: p[1], r: p[2], m: p[3], cat: cat, lvl: 'N5',
      ex: { jp: p[4], r: p[5], es: p[6] } });
  });
});
