# Fuentes del banco

El banco de 5.000 entidades es una selección y transformación de vocabulario abierto. No se distribuye información propietaria de Radica ni 20Q.net.

## MCR / Open Multilingual Wordnet

Multilingual Central Repository 3.0, distribuido por Open Multilingual Wordnet. Etiquetas españolas y relaciones entre etiquetas y synsets.

- https://github.com/omwn/omw-data/blob/main/wns/mcr/wn-data-spa.tab
- Blob utilizado: 86c9e367d64a794300b414e55c78b54dbb07eb27
- Licencia: CC BY 3.0, https://creativecommons.org/licenses/by/3.0/
- Licencia de origen incluida: ../assets/MCR-LICENSE.txt
- Cambios: selección de sustantivos, filtrado, nombres cotidianos revisados para conceptos comunes, normalización y conversión a JSON. El banco es una adaptación.

## Princeton WordNet 3.0

Copyright 2006 Princeton University. Conversión Prolog por Eric Kafe, versión WNprolog-3.0BF.

- https://github.com/ekaf/wordnet-prolog/tree/WNprolog-3.0BF/prolog
- wn_s.pl, blob 118e8c139111633a00323f68279ddb39f061c9b0
- wn_hyp.pl, blob b72ae3868b06a73317cc405444de8e40f3fe94da
- Licencia de los datos: Princeton WordNet License; ../assets/WORDNET-LICENSE.txt
- Cambios: cálculo transitivo de hiperónimos, preguntas españolas sobre clases semánticas y selección de 5.000 nombres únicos. No se utiliza código del conversor Prolog.

## Reconstruir

Descarga los tres archivos indicados a un directorio temporal y ejecuta:

```sh
node scripts/build-data.mjs /ruta/wn-data-spa.tab /ruta/wn_s.pl /ruta/wn_hyp.pl
node --test tests/game.test.mjs
```

La app ya incluye los JSON; esta descarga no ocurre durante el juego.

## Three.js

Three.js r170, copyright 2010–2024 three.js authors, licencia MIT. Copia local assets/three.module.js y licencia assets/THREE-LICENSE.txt. https://github.com/mrdoob/three.js/tree/r170

## Tipografías

Space Grotesk y VT323 mediante Google Fonts, con fuentes de sistema alternativas. Sus archivos no se redistribuyen en este proyecto.
