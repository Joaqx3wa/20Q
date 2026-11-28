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

El motor de juego añade 368 perfiles editoriales cotidianos con propiedades físicas, de uso y comportamiento (`js/everyday.js` y `js/expanded-bank.js`), sobre un total de 5.143 nombres únicos. Incluye productos de higiene (desodorante, champú, perfume…), accesorios tecnológicos, ropa, utensilios, alimentos, animales, transportes y lugares. Reemplaza sentidos ambiguos como «gato» (antes elevador de coche). Las preguntas taxonómicas importadas se conservan como metadatos, pero no se presentan al jugador. Los objetos cotidianos revisados reciben mayor probabilidad inicial. Las propiedades que faltan en los otros objetos son desconocidas, no negativas. Se eligen preguntas por ganancia de información, variando entre alternativas con al menos el 96 % de la ganancia máxima.

Las preguntas de `js/question-language.js` usan frases breves en español neutro. Las preguntas específicas sobre animales, alimentos, transporte o lugares se habilitan cuando ese grupo alcanza el 65 % de la probabilidad acumulada; las propiedades compartidas, como tamaño, color o material, siguen disponibles para todos. Los nombres alternativos (engrapadora/grapadora, computadora/ordenador, mouse/ratón, aguacate/palta…) refuerzan el mismo perfil al enseñar una respuesta. Se conservan los identificadores de preguntas y el aprendizaje previo. El botón NO SÉ conserva la función de DESCONOZCO: no modifica las probabilidades.

La memoria USB admite los nombres «USB», «unidad USB» y «pendrive». Su material y forma son variables; se distingue por guardar archivos, caber en un bolsillo y conectarse directamente a la computadora sin cable. La pregunta sobre energía aclara que un accesorio puede recibirla de otro aparato. Las pruebas incluyen versiones de plástico y metal y respuestas con una confusión sobre electricidad o categoría.

**Límite:** 5.000 nombres importados no equivalen a 5.000 perfiles completos. Los conceptos sin propiedades revisadas siguen siendo difíciles de distinguir. El aprendizaje confirma o añade rasgos en el mismo navegador, sin compartirlos entre visitantes. No se promete el rendimiento del original ni se utiliza su red neuronal o su banco propietario.

La selección adaptativa y el aprendizaje por respuestas confirmadas se inspiran en la [FAQ oficial](https://20q.net/faq.html) y la [guía del juego](https://20q.net/quicktour.html). Esta implementación usa inferencia probabilística y ganancia de información, no una copia de la red neuronal original. Las respuestas «desconozco» no actualizan probabilidades; se mantiene un límite de 25 preguntas para terminar la partida.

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
