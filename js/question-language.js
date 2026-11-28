// Keep IDs stable so saved learning survives wording improvements.
const wording={
 technology:'¿Es un aparato o accesorio electrónico?',
 'daily-electric':'¿Necesita energía eléctrica, aunque la reciba de otro aparato?',
 'daily-storage':'¿Sirve para guardar documentos, fotos u otros archivos?',
 object:'¿Es un objeto fabricado por las personas?',
 'daily-home':'¿Es común encontrarlo dentro de una casa?',
 'daily-outside':'¿Normalmente se encuentra al aire libre?',
 'daily-large':'¿Es más grande que una persona adulta?',
 'daily-small':'¿Puedes sostenerlo con una sola mano?',
 'daily-round':'¿Suele ser redondo, como un círculo o una pelota?',
 'daily-water':'¿Se usa con agua?',
 'daily-wear':'¿Se usa puesto en el cuerpo?',
 'daily-pair':'¿Normalmente se usan dos al mismo tiempo?',
 'daily-hot':'¿Normalmente se come o se bebe caliente?',
 'daily-seeds':'¿Tiene semillas?',
 'daily-bread':'¿Se prepara con harina o masa?',
 'daily-meat':'¿Es un alimento hecho de carne o pescado?',
 'daily-swim':'¿Vive en el agua?',
 'daily-fly':'¿Puede volar por sí mismo?',
 'daily-hop':'¿Se mueve dando saltos?',
 'daily-handle':'¿Tiene un mango o un asa para sujetarlo?',
 'daily-bounce':'¿Rebota al caer al suelo?',
 'daily-track':'¿Se mueve sobre vías, como las de un tren?',
 'daily-prongs':'¿Tiene varios dientes o puntas en una fila?',
 'daily-hygiene':'¿Sirve para la higiene o el cuidado personal?',
 'daily-scent':'¿Tiene perfume o una fragancia añadida?',
 'daily-spray':'¿Se aplica en forma de aerosol o espray?',
 'daily-liquid':'¿Es un líquido o un gel?',
 'daily-disposable':'¿Normalmente se tira después de usarlo una vez?',
 'daily-adhesive':'¿Se pega a otras superficies?',
 'daily-battery':'¿Sirve para dar energía eléctrica a otro aparato?',
 'daily-screw':'¿Sirve para unir piezas al enroscarlo?',
 'daily-dig':'¿Se usa para cavar o mover tierra?',
 'daily-bake':'¿Se prepara en un horno?',
 'daily-fried':'¿Se prepara friéndolo en aceite?',
 'daily-spicy':'¿Tiene sabor picante?',
 'daily-tusks':'¿Tiene colmillos largos que sobresalen de la boca?',
 'daily-nature':'¿Forma parte de un paisaje natural?',
 'daily-flowing':'¿Tiene agua que corre de un lugar a otro?',
 'daily-books':'¿Es un lugar donde se pueden leer o conseguir libros?',
 'daily-teaching':'¿Es un lugar donde se va a estudiar?',
 'daily-shopping':'¿Es un lugar donde se va a comprar?',
 'daily-meals':'¿Es un lugar donde se va a comer?',
 'daily-worship':'¿Es un lugar donde se realizan ceremonias religiosas?',
 'daily-lens':'¿Tiene lentes que permiten ver las cosas más grandes?',
 'daily-motorless':'¿Se mueve con la fuerza de una persona, sin motor?'
};
const domains={
 animal:'fur feathers fly swim legs4 pet farm wild carnivore insect tail bark meow trunk stripes shell hop tentacles claws horns spots nocturnal tusks hump wings antenna sting surface',
 food:'sweet fruit drink hot seeds peel dairy bread meat citrus tropical nut pasta bake fried salty spicy',
 transport:'air track pedals sail motorless',
 place:'building nature sand snow flowing saltwater lava books teaching shopping meals worship'
};
export function readableQuestion(q){
 const key=q.id.replace(/^daily-/,'');
 const domain=q.id.startsWith('daily-')?Object.entries(domains).find(([,ids])=>ids.split(' ').includes(key))?.[0]:undefined;
 return {...q,text:wording[q.id]||q.text,domain};
}

export const alternativeNames={
 grapadora:['engrapadora','abrochadora'],
 'ratón de computadora':['mouse','ratón de ordenador'],
 computadora:['computador','ordenador','PC'],
 teléfono:['celular','móvil','teléfono móvil','teléfono celular'],
 palta:['aguacate'],
 toronja:['pomelo'],
 papa:['patata'],
 'control remoto':['mando a distancia'],
 'memoria USB':['USB','pendrive','memoria flash','unidad USB','memoria flash USB'],
 'lejía':['cloro','lavandina'],
 'camiseta':['playera','remera','polo'],
 'bolígrafo':['lapicero','pluma'],
 'borrador':['goma de borrar'],
 'fósforo':['cerillo'],
 'auriculares':['audífonos','audifonos','cascos'],
 'calcetín':['media'],
 'automóvil':['auto','coche','carro'],
 'autobús':['bus','ómnibus'],
 'gaseosa':['refresco'],
 'desodorante':['antitranspirante'],
 'champú':['shampoo','shampú'],
};
export const preferredNames={grapadora:'engrapadora',palta:'aguacate'};
