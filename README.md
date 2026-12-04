# Nihongo Michi (日本語の道): arquitectura y plan

## 1. Decisiones técnicas

| Decisión | Elección | Motivo |
|---|---|---|
| Plataforma | SPA web estática (HTML + CSS + JavaScript sin dependencias) | Funciona en móvil, tablet y escritorio, sin servidor, sin paso de compilación y sin conexión una vez cargada. |
| Enrutado | Hash (`#kanji`, `#grammar`…) | Cada sección se puede enlazar y el botón Atrás funciona. |
| Persistencia | `localStorage` con un único documento JSON versionado (`nj.state.v1`) | El progreso queda en el navegador del estudiante. Exportar e importar (copiar y pegar JSON) en Ajustes. |
| Contenido | Archivos de datos separados del código (`js/data/*.js`) | Para añadir lecciones, kanji o expresiones se edita un único archivo de datos, sin tocar las vistas. |
| Tipografía | Zen Kaku Gothic New (interfaz) + Klee One (caracteres grandes, de estilo libro de texto) | Klee One reproduce la forma manuscrita escolar, útil para aprender trazos. |
| Unicode | UTF-8 en todo, `lang="ja"` en cada fragmento japonés | Selección correcta de glifos japoneses (no chinos) en el navegador. |

## 2. Estructura

```
index.html            Contenedor y orden de carga
css/app.css           Sistema visual (claro/oscuro, adaptable)
js/data/              CONTENIDO (sin lógica)
  kana.js             Hiragana, katakana, combinaciones, préstamos
  kanji.js            Kanji N5 con lecturas, radical, vocabulario y ejemplo
  vocab.js            Vocabulario N5 por categoría con oración de ejemplo
  grammar.js          Lecciones de gramática con ejercicios
  slang.js            Real Japanese: expresiones, registro y advertencias
  scenarios.js        Situaciones reales (diálogos completos)
  reading.js          Textos de comprensión lectora
  phonetics.js        Guía de pronunciación sin audio
js/core/
  phon.js             Kana → romaji, división en moras, consejos fonéticos
  store.js            Estado persistente, rachas, objetivos, logros
  srs.js              Repetición espaciada (variante de SM-2)
  quiz.js             Generadores de preguntas y motor de ejercicios
js/views/             Una función por sección
js/app.js             Enrutador, navegación, tema
```

## 3. Modelo de datos persistente (`nj.state.v1`)

```js
{
  v: 1,
  profile: { theme, showRomaji, sessionMinutes, weeklySessions, newRate },
  srs:  { "<clave>": { i, e, n, due, l, c, w, last } },  // intervalo (días), facilidad, repeticiones, vencimiento, fallos, aciertos, errores
  done: { grammar: {id: ts}, scenario: {id: ts}, reading: {id: ts} },
  days: { "AAAA-MM-DD": { a, c, min, s } },              // respuestas, aciertos, minutos, sesiones
  sessions: [ { d, min, acc, n } ],
  errors: { "<etiqueta>": { n, last, ex } },             // registro de errores frecuentes
  exams: [ { type, d, score, total, cats } ],
  saved: [ "<clave>" ],                                  // biblioteca personal
  ach: { "<logro>": ts },
  xp: 0
}
```

Claves de elemento: `kana:h:あ`, `kana:k:ア`, `kanji:日`, `vocab:水`, `slang:yabai`.

### Esquema relacional para una futura versión con servidor
`users(id, email, created_at)` · `items(key PK, type, level, payload JSON)` ·
`srs_state(user_id, item_key, interval, ease, reps, due_at, lapses, correct, wrong)` ·
`activity_days(user_id, day, answers, correct, minutes, sessions)` ·
`lesson_progress(user_id, lesson_id, completed_at)` · `error_log(user_id, tag, count, last_at, example)` ·
`exam_results(id, user_id, type, taken_at, score, total, by_category JSON)` · `saved_items(user_id, item_key)` ·
`achievements(user_id, code, unlocked_at)`.
El archivo de estado local se corresponde uno a uno con estas tablas, lo que permite migrar sin rehacer la lógica.

## 4. Niveles: MCER y JLPT

La app muestra dos referencias **separadas**. El JLPT mide el conocimiento del japonés; el MCER describe la competencia comunicativa. No existe una equivalencia oficial exacta entre ambos. La correspondencia que se muestra es orientativa (N5 ≈ A1, N4 ≈ A2, N3 ≈ B1, N2 ≈ B2, N1 ≈ C1) y se indica como tal.

## 5. Estado de esta versión (v1)

Implementado y con contenido real: hiragana y katakana completos (básicos, dakuten, yōon, combinaciones extendidas), 102 kanji N5, 105 palabras N5, 23 lecciones de gramática N5–N4 (con introducción a keigo, potencial, pasiva, causativa y condicionales), 28 expresiones de Real Japanese, 9 situaciones reales, 4 textos de lectura, guía de pronunciación, modo intensivo de 15 a 60 minutos, SRS, registro de errores, simulacro N5, progreso, logros y biblioteca.

No implementado (y marcado así dentro de la app): animación del orden de trazos (se muestra el número de trazos y hay una práctica de calcado sin corrección automática), reconocimiento de escritura a mano, contenido de N3 a N1, sincronización entre dispositivos.
