// Editorial profiles: ordinary interpretations, not scientific definitions.
// Omitted properties in these complete profiles mean no; ~ means sometimes.
import {extraFeatures,extraRows} from './expanded-bank.js';
import {alternativeNames,preferredNames} from './question-language.js';
export const features = Object.entries({
 small:'¿Cabe en una mano?', large:'¿Es más grande que una persona?', home:'¿Suele encontrarse en una casa?', outside:'¿Se encuentra principalmente al aire libre?',
 electric:'¿Necesita electricidad o pilas para funcionar?', screen:'¿Tiene pantalla?', sound:'¿Produce sonidos durante su uso?', pocket:'¿Se puede llevar en un bolsillo?',
 metal:'¿Está hecho principalmente de metal?', plastic:'¿Tiene partes de plástico?', wood:'¿Está hecho principalmente de madera?', soft:'¿Es blando al tocarlo?', glass:'¿Está hecho principalmente de vidrio?', paper:'¿Está hecho de papel?',
 round:'¿Suele tener forma redonda o esférica?', long:'¿Es alargado?', wheels:'¿Tiene ruedas?', water:'¿Se usa en contacto con agua?', kitchen:'¿Se usa en la cocina?', clean:'¿Sirve para limpiar?',
 wear:'¿Se lleva puesto en el cuerpo?', feet:'¿Se pone en los pies?', head:'¿Se pone en la cabeza?', pair:'¿Se suele usar en pareja?', container:'¿Sirve para contener o guardar cosas?',
 write:'¿Sirve para escribir o dibujar?', read:'¿Sirve para leer?', play:'¿Se usa para jugar o divertirse?', music:'¿Se usa para hacer música?', cut:'¿Sirve para cortar?',
 heat:'¿Su función incluye calentar algo?', cold:'¿Sirve para mantener algo frío?', time:'¿Sirve para saber la hora?', light:'¿Sirve para iluminar?', communicate:'¿Sirve para comunicarse a distancia?', keys:'¿Tiene teclas o botones?',
 alive:'¿Es un ser vivo?', fur:'¿Tiene pelo o pelaje?', feathers:'¿Tiene plumas?', fly:'¿Puede volar por sus propios medios?', swim:'¿Vive habitualmente en el agua?', legs4:'¿Tiene cuatro patas?',
 pet:'¿Suele tenerse como mascota?', farm:'¿Suele criarse en una granja?', wild:'¿Vive normalmente en libertad?', carnivore:'¿Se alimenta principalmente de otros animales?', insect:'¿Tiene seis patas?', tail:'¿Tiene cola?',
 bark:'¿Ladra?', meow:'¿Maúlla?', trunk:'¿Tiene una trompa larga?', stripes:'¿Tiene rayas?', shell:'¿Tiene caparazón o concha?', hop:'¿Se desplaza dando saltos?',
 sweet:'¿Sabe dulce?', fruit:'¿Es una fruta?', drink:'¿Se bebe?', hot:'¿Suele consumirse caliente?', seeds:'¿Tiene semillas o hueso?', peel:'¿Se suele pelar antes de comerlo?',
 dairy:'¿Se hace con leche?', bread:'¿Se hace con harina o masa?', meat:'¿Es carne o pescado para comer?', green:'¿Suele ser verde?', red:'¿Suele ser rojo?', yellow:'¿Suele ser amarillo?',
 leaves:'¿Tiene hojas?', flower:'¿Tiene flores vistosas?', thorns:'¿Tiene espinas?', grow:'¿Crece en la tierra?', seat:'¿Sirve para sentarse?', sleep:'¿Sirve para dormir?', lock:'¿Se usa para abrir o cerrar una cerradura?',
 rain:'¿Sirve para proteger de la lluvia?', photo:'¿Sirve para tomar fotos?', air:'¿Transporta personas por el aire?', track:'¿Circula sobre raíles?', pedals:'¿Se mueve con pedales?', engine:'¿Tiene motor?',
 sport:'¿Se utiliza para practicar deporte?', bounce:'¿Puede botar contra el suelo?', sticky:'¿Sirve para pegar cosas?', erase:'¿Sirve para borrar?', teeth:'¿Se usa para cuidar los dientes?', handle:'¿Tiene un asa para sujetarlo?'
 ,...extraFeatures
}).map(([id,text])=>({id:'daily-'+id,text,kind:'everyday'}));

const rows = [
 ['perro','animal','alive fur legs4 pet tail bark home ~large'],
 ['gato','animal','alive fur legs4 pet tail meow home carnivore'],
 ['caballo','animal','alive fur legs4 farm tail large outside'],
 ['vaca','animal','alive fur legs4 farm tail large outside dairy'],
 ['cerdo','animal','alive legs4 farm tail outside'],
 ['oveja','animal','alive fur legs4 farm tail soft outside'],
 ['conejo','animal','alive fur legs4 pet tail hop soft ~small'],
 ['ratón','animal','alive fur legs4 tail small pocket ~pet'],
 ['león','animal','alive fur legs4 wild tail carnivore large outside'],
 ['tigre','animal','alive fur legs4 wild tail carnivore large stripes outside'],
 ['elefante','animal','alive legs4 wild tail large trunk outside'],
 ['jirafa','animal','alive fur legs4 wild tail large long outside'],
 ['cebra','animal','alive fur legs4 wild tail large stripes outside'],
 ['oso','animal','alive fur legs4 wild tail large outside ~carnivore'],
 ['mono','animal','alive fur wild tail outside ~small'],
 ['canguro','animal','alive fur wild tail hop large outside'],
 ['delfín','animal','alive swim wild carnivore tail large'],
 ['ballena','animal','alive swim wild tail large ~carnivore'],
 ['tiburón','animal','alive swim wild carnivore tail large'],
 ['pez','animal','alive swim tail ~small ~pet'],
 ['tortuga','animal','alive legs4 shell tail ~pet ~swim ~small'],
 ['serpiente','animal','alive long wild carnivore tail outside'],
 ['rana','animal','alive legs4 hop green outside ~swim small'],
 ['águila','animal','alive feathers fly wild carnivore tail outside'],
 ['pato','animal','alive feathers fly swim farm tail outside'],
 ['gallina','animal','alive feathers farm tail outside ~fly'],
 ['pingüino','animal','alive feathers swim wild carnivore tail outside'],
 ['loro','animal','alive feathers fly pet tail ~home sound'],
 ['mariposa','animal','alive fly insect wild small outside'],
 ['abeja','animal','alive fly insect wild small yellow stripes outside'],
 ['hormiga','animal','alive insect wild small outside'],
 ['araña','animal','alive wild small carnivore ~home'],
 ['caracol','animal','alive shell wild small outside'],
 ['manzana','food','small sweet fruit seeds red ~green round'],
 ['plátano','food','small sweet fruit peel yellow long soft'],
 ['naranja','food','small sweet fruit peel seeds round'],
 ['limón','food','small fruit peel seeds yellow ~green round'],
 ['fresa','food','small sweet fruit seeds red soft'],
 ['uva','food','small sweet fruit seeds ~green round'],
 ['sandía','food','sweet fruit seeds green round red'],
 ['piña','food','sweet fruit peel yellow leaves'],
 ['pera','food','small sweet fruit seeds green'],
 ['zanahoria','food','small long grow ~peel'],
 ['papa','food','small grow peel ~round'],
 ['cebolla','food','small grow peel round'],
 ['lechuga','food','green leaves grow'],
 ['tomate','food','small red seeds round soft'],
 ['pan','food','bread soft ~long ~round'],
 ['pizza','food','bread dairy hot round ~meat'],
 ['queso','food','dairy ~soft ~yellow'],
 ['helado','food','dairy sweet cold soft'],
 ['chocolate','food','sweet ~dairy small'],
 ['huevo','food','small round ~meat'],
 ['arroz','food','small hot seeds'],
 ['leche','food','drink dairy cold'],
 ['café','food','drink hot ~sweet'],
 ['té','food','drink hot leaves ~green'],
 ['agua','food','drink ~cold'],
 ['teléfono','technology','small home electric screen sound pocket plastic communicate keys ~photo'],
 ['televisor','technology','home electric screen sound plastic keys'],
 ['computadora','technology','home electric screen sound plastic keys read write communicate'],
 ['tableta','technology','small home electric screen sound plastic read write communicate photo'],
 ['cámara','technology','small electric plastic keys photo ~screen'],
 ['radio','technology','home electric sound plastic keys communicate ~pocket'],
 ['auriculares','technology','small electric sound plastic pair wear head'],
 ['reloj','technology','small time keys ~wear ~electric ~screen ~metal'],
 ['calculadora','technology','small electric screen plastic keys pocket'],
 ['linterna','technology','small electric light long pocket ~metal ~plastic'],
 ['bombilla','technology','small electric light glass round home'],
 ['ventilador','technology','home electric plastic engine keys ~metal'],
 ['refrigerador','technology','home electric cold container kitchen large metal'],
 ['microondas','technology','home electric heat kitchen metal keys container'],
 ['lavadora','technology','home electric water clean metal container engine keys'],
 ['silla','object','home seat ~wood ~plastic'],
 ['mesa','object','home ~wood ~large'],
 ['cama','object','home soft sleep large'],
 ['sofá','object','home soft seat large'],
 ['almohada','object','home soft sleep'],
 ['manta','object','home soft sleep wear'],
 ['libro','object','home paper read'],
 ['cuaderno','object','home paper write'],
 ['lápiz','tool','small wood long write pocket'],
 ['bolígrafo','tool','small plastic long write pocket'],
 ['borrador','tool','small soft erase pocket'],
 ['tijeras','tool','small metal cut pair ~plastic'],
 ['cuchillo','tool','metal long cut kitchen home'],
 ['cuchara','object','small metal long kitchen home'],
 ['tenedor','object','small metal long kitchen home'],
 ['plato','object','round kitchen home ~glass'],
 ['vaso','object','small glass container kitchen home water'],
 ['taza','object','small container kitchen home water handle'],
 ['botella','object','container long ~glass ~plastic water'],
 ['olla','object','metal container kitchen home heat handle'],
 ['sartén','object','metal round kitchen home heat handle'],
 ['cepillo de dientes','object','small plastic long clean teeth home water'],
 ['jabón','object','small clean home water ~soft'],
 ['toalla','object','soft clean home water'],
 ['escoba','tool','long clean home ~wood ~plastic'],
 ['espejo','object','glass home ~round'],
 ['llave','tool','small metal pocket lock'],
 ['candado','object','small metal lock'],
 ['mochila','object','soft container wear ~home'],
 ['paraguas','object','rain long metal ~plastic'],
 ['zapato','object','wear feet pair ~soft'],
 ['calcetín','object','wear feet pair soft small'],
 ['camiseta','object','wear soft'],
 ['pantalón','object','wear soft long pocket'],
 ['sombrero','object','wear head ~soft'],
 ['gafas','object','wear pair glass small plastic'],
 ['pelota','object','round play sport bounce ~soft'],
 ['muñeca','object','play small plastic ~soft'],
 ['guitarra','object','music sound wood long play'],
 ['piano','object','music sound keys home large ~wood'],
 ['tambor','object','music sound round ~wood'],
 ['martillo','tool','metal long ~wood'],
 ['destornillador','tool','small metal plastic long'],
 ['pegamento','tool','small sticky ~container'],
 ['bicicleta','transport','metal wheels pedals outside sport'],
 ['automóvil','transport','metal wheels engine outside large container'],
 ['motocicleta','transport','metal wheels engine outside'],
 ['autobús','transport','metal wheels engine outside large long'],
 ['tren','transport','metal wheels engine outside large long track'],
 ['avión','transport','metal engine outside large air'],
 ['barco','transport','water outside large ~engine ~wood'],
 ['helicóptero','transport','metal engine outside large air sound'],
 ['rosa','plant','alive grow leaves flower thorns ~red small'],
 ['cactus','plant','alive grow green thorns ~small'],
 ['árbol','plant','alive grow leaves large wood outside'],
 ['girasol','plant','alive grow leaves flower yellow outside'],
 ['piedra','mineral','outside ~small ~round'],
 ['diamante','mineral','small ~glass'],
 ['oro','mineral','metal yellow ~small'],
];

const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function enrich(entities) {
 const result=entities.map(e=>({...e}));
 for(const [name,category,tags] of [...rows,...extraRows]){
   const index=result.findIndex(e=>norm(e.name)===norm(name));
   const traits=Object.fromEntries(features.map(q=>[q.id,0]));
   // Replace ambiguous dictionary senses (e.g. gato = car jack).
   for(const c of ['animal','plant','mineral','object','food','technology','tool','transport','place','concept'])traits[c]=Number(c===category || c==='object'&&['technology','tool','transport'].includes(category));
   for(const tag of tags.split(' ')){
     const id='daily-'+tag.replace(/^~/,'');
     if(!(id in traits))throw new Error('Unknown property: '+id);
     traits[id]=tag.startsWith('~')?.5:1;
   }
   if(category==='animal'&&(traits['daily-feathers']===1||traits['daily-fly']===1))traits['daily-wings']=1;
   if(traits['daily-drink']===1)traits['daily-liquid']=1;
   if(['teléfono','computadora','tableta','cámara','consola de videojuegos'].includes(name))traits['daily-storage']=1;
   if(['reloj inteligente','dron'].includes(name))traits['daily-storage']=.5;
   if(['delfín','ballena','foca','morsa','hipopótamo','cocodrilo'].includes(name))traits['daily-surface']=1;
   if(['rana','tortuga'].includes(name))traits['daily-surface']=.5;
   if(['tenedor','rastrillo','peine'].includes(name))traits['daily-prongs']=1;
   const care={
     'cepillo de dientes':'hygiene bathroom', 'jabón':'hygiene bathroom skin foam scent',
     'toalla':'hygiene bathroom absorb', 'gafas':'lens', 'binoculares':'lens',
     'guantes de limpieza':'hygiene', 'cuchillo':'sharp',
   };
   for(const tag of (care[name]||'').split(' ').filter(Boolean))traits['daily-'+tag]=1;
   if(traits['daily-bathroom']===1||traits['daily-kitchen']===1||traits['daily-computer']===1)traits['daily-home']=1;
   const e={id:index<0?'daily-'+norm(name):result[index].id,name:preferredNames[name]||name,aliases:[name,...(alternativeNames[name]||[])],category,source:'editorial',traits};
   if(index<0)result.push(e);else result[index]=e;
 }
 return result;
}
