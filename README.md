# 20Q · Tú lo piensas. Yo lo adivino.

Juego estático en español para GitHub Pages, con estética Y2K, un dispositivo morado procedural en Three.js, pantalla LCD animada, botones físicos, sonido sintetizado y aprendizaje en LocalStorage.

## Publicar

En **Settings → Pages → Build and deployment**, selecciona **Deploy from a branch**, rama **main**, carpeta **/ (root)** y pulsa **Save**. La dirección prevista es https://joaqx3wa.github.io/20Q/ . No requiere compilación, claves ni servidor.

## Ejecutar y verificar

Con Node.js 20 o superior:

```sh
node scripts/serve.mjs
node --test tests/game.test.mjs
```

Abre la dirección que imprime el servidor. No abras index.html directamente: los módulos y los JSON necesitan HTTP. Puedes indicar otro puerto mediante la variable de entorno PORT.

## Jugar

Piensa en algo cotidiano y pulsa NUEVO JUEGO. Responde en el juguete. Teclado: Enter inicia; 1 sí, 2 no, 3 desconozco, 4 a veces. En una apuesta, confirma con sí o no. Tras perder, sí abre el aprendizaje local. Reiniciar vuelve al inicio sin borrar lo aprendido. SONIDO alterna y guarda la preferencia. Escape cierra los diálogos.

## Banco e inferencia

Contiene **5.000 entidades únicas** y preguntas adaptativas derivadas de relaciones semánticas de WordNet, con traducciones de MCR / Open Multilingual Wordnet. No contiene el banco propietario del 20Q original. Véase [data/SOURCES.md](data/SOURCES.md) para fuentes y licencias.

El motor usa probabilidades, ganancia de información y un índice disperso. No elimina definitivamente candidatos por una respuesta contradictoria. DESCONOZCO no altera sus puntuaciones; A VECES favorece las propiedades intermedias aprendidas. El objetivo es 20 preguntas, con un máximo de 25 y tres apuestas.

**Límite del banco inicial:** las relaciones son principalmente taxonómicas. Dos conceptos cercanos pueden compartir propiedades y resultar difíciles de distinguir; las 5.000 entradas no equivalen a 5.000 perfiles revisados manualmente ni garantizan el acierto. El aprendizaje confirma o añade rasgos en el mismo navegador, sin compartirlos entre visitantes. Como siguiente mejora editorial conviene añadir propiedades físicas y de uso, sobre todo para objetos cotidianos. Las traducciones abiertas pueden contener términos poco usuales o sentidos ambiguos.

## Diseño y compatibilidad

Una pantalla con unidades dvh y tamaños adaptables a escritorio, móvil y paisaje. Botones HTML accesibles sobre una carcasa WebGL; si WebGL falla, queda una carcasa CSS utilizable. Respeta prefers-reduced-motion y pausa WebGL al ocultar la pestaña. Sonidos de Web Audio, sin música ni archivos de audio externos. Three.js r170 está incluido; solo las tipografías opcionales de Google Fonts necesitan conexión externa, con fuentes locales de reserva.

La carcasa es una recreación procedural estilizada, no un escaneo ni un modelo oficial del Radica original. Las marcas se muestran como homenaje independiente. Sin afiliación con Radica, 20Q.net o Akinator.

## Estructura y ampliación

- index.html, css/styles.css: composición, accesibilidad y carcasa alternativa.
- js/main.js, game.js, audio.js, device.js: interfaz, inferencia, sonido y Three.js.
- data/knowledge.json: entidades con id, name, category, source y traits.
- data/questions.json: preguntas con id y text.
- scripts/build-data.mjs: importador reproducible del vocabulario abierto.
- tests/game.test.mjs: integridad del banco, límites de partida y aprendizaje.

Para añadir un concepto, incorpora una entidad con un identificador único y rasgos numéricos entre 0 y 1, usando identificadores de preguntas. Para entidades source: wordnet, los rasgos ausentes son 0; para entradas locales o manuales, los ausentes son desconocidos (0,5). Añade una pregunta con el mismo id para cada propiedad nueva. No expongas el banco en la interfaz principal.
