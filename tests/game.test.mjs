import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Game} from '../js/game.js';
const bank=JSON.parse(await readFile(new URL('../data/knowledge.json',import.meta.url),'utf8'));
const questions=JSON.parse(await readFile(new URL('../data/questions.json',import.meta.url),'utf8'));
const memory=()=>{const data=new Map();return {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};};
test('5,000 distinct entities with valid traits and all ten categories',()=>{assert.equal(bank.entities.length,5000);assert.equal(new Set(bank.entities.map(e=>e.id)).size,5000);assert.equal(new Set(bank.entities.map(e=>e.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase())).size,5000);assert.equal(new Set(bank.entities.map(e=>e.category)).size,10);const ids=new Set(questions.map(q=>q.id));assert.equal(ids.size,questions.length);for(const e of bank.entities)for(const [id,v]of Object.entries(e.traits)){assert.ok(ids.has(id));assert.ok(v>=0&&v<=1);}});
test('adaptive questions do not repeat and a game ends within 25 questions and three guesses',()=>{for(let i=0;i<bank.entities.length;i+=53){const game=new Game(bank,questions,memory());const target=bank.entities[i];let view=game.start(),steps=0;const asked=new Set();while(['question','guessing'].includes(view.state)){assert.ok(++steps<=28);if(view.state==='question'){assert.ok(!asked.has(game.question.id));asked.add(game.question.id);view=game.answer(game.value(target,game.question.id)>=.5?'yes':'no');}else view=game.answer(game.guess.id===target.id?'yes':'no');}assert.ok(['success','failure'].includes(view.state));assert.ok(view.count<=25);assert.ok(view.guesses<=3);}});
test('unknown, sometimes and contradictory answers preserve finite scores',()=>{const game=new Game(bank,questions,memory());game.start();for(let i=0;i<25&&game.state==='question';i++)game.answer(['unknown','sometimes','yes','no'][i%4]);assert.ok(game.scores.every(Number.isFinite));assert.ok(game.ranked().every(x=>Number.isFinite(x.weight)));});
test('rejected guesses remain excluded, and restart clears previous answers',()=>{const tiny={entities:[{id:'a',name:'alfa',traits:{x:1}},{id:'b',name:'beta',traits:{x:0}}]};const game=new Game(tiny,[{id:'x',text:'¿X?'}],memory());game.start();game.answer('yes');assert.equal(game.state,'guessing');const id=game.guess.id;game.answer('no');assert.ok(!game.ranked().some(x=>x.entity.id===id));game.start();assert.equal(game.history.length,0);assert.equal(game.rejected.size,0);assert.equal(game.guess,null);});
test('local learning persists; invalid and unavailable storage do not crash',()=>{const storage=memory(),game=new Game(bank,questions,storage);game.start();game.answer('yes');assert.equal(game.learn('objeto de prueba','object'),true);const restored=new Game(bank,questions,storage);assert.equal(restored.entities.length,restored.base.length+1);assert.equal(restored.learned[0].name,'objeto de prueba');assert.equal(game.learn('   ','object'),false);const broken={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}};const privateGame=new Game(bank,questions,broken);privateGame.start();assert.equal(privateGame.learn('otro objeto','object'),false);});

test('ordinary meanings, honest unknowns and non-taxonomic questions',()=>{
 const game=new Game(bank,questions,null);
 assert.equal(game.base.find(e=>e.name==='gato').category,'animal');
 assert.equal(game.value(game.base.find(e=>e.source==='wordnet'),'daily-fur'),.5);
 assert.ok(!game.questions.some(q=>q.kind==='taxonomy'));
 assert.equal(new Set(game.questions.map(q=>q.text)).size,game.questions.length);
});

test('independent everyday answer fixtures are guessed within the limit',()=>{
 const fixtures=[
  ['gato','animal','alive fur legs4 pet tail meow home carnivore',''],
  ['silla','object','home seat','wood plastic'],
  ['manzana','food','small sweet fruit seeds red round','green'],
  ['teléfono','technology object','small home electric screen sound pocket plastic communicate keys storage','photo'],
  ['desodorante','object','small home hygiene scent skin sweat bathroom','spray liquid plastic'],
  ['champú','object','home hygiene scent haircare liquid foam bathroom plastic water clean',''],
  ['perfume','object','small home hygiene scent skin spray liquid glass bathroom','']
 ];
 const game=new Game(bank,questions,null);
 for(const [name,categories,yes,maybe] of fixtures){
  const positive=new Set([...categories.split(' '),...yes.split(' ').map(x=>'daily-'+x)]);
  const sometimes=new Set(maybe.split(' ').map(x=>'daily-'+x));
  let view=game.start();
  while(['question','guessing'].includes(view.state)){
   if(game.state==='question'&&game.question.domain){
    const mass=game.ranked().filter(x=>x.entity.category===game.question.domain).reduce((sum,x)=>sum+x.weight,0);
    assert.ok(mass>=.65,'specialized questions must follow evidence');
   }
   view=game.state==='guessing'?game.answer(game.guess.name===name?'yes':'no'):game.answer(sometimes.has(game.question.id)?'sometimes':positive.has(game.question.id)?'yes':'no');
  }
  assert.equal(view.state,'success',name);assert.ok(view.count<=25);
 }
});

test('regional aliases reinforce the same object without duplicating it',()=>{
 const game=new Game(bank,questions,memory());game.start();game.answer('yes');
 const count=game.entities.length;
 for(const name of ['grapadora','engrapadora','abrochadora','mouse','ordenador','aguacate','palta','shampoo','USB','pendrive','unidad USB']){
  assert.equal(game.learn(name,'object'),true,name);
  assert.equal(game.entities.length,count,name);
 }
 assert.ok(game.base.some(e=>e.name==='engrapadora'&&e.aliases.includes('grapadora')));
});

test('USB is guessed across materials, shapes and one misunderstood answer',()=>{
 const originalRandom=Math.random;
 try{
  for(let seed=1;seed<=3;seed++){
   let state=seed;Math.random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
   for(const variation of [
    {plastic:'yes',metal:'no',long:'no'},
    {plastic:'no',metal:'yes',long:'yes'},
    {plastic:'yes',metal:'yes',long:'yes',electric:'no'},
    {plastic:'sometimes',metal:'sometimes',long:'sometimes',technology:'no'}
   ]){
    const positive=new Set(['object','technology','daily-small','daily-home','daily-electric','daily-storage','daily-computer','daily-pocket','daily-directplug']);
    const game=new Game(bank,questions,null);let view=game.start();
    while(['question','guessing'].includes(view.state)){
     if(game.state==='guessing')view=game.answer(game.guess.name==='memoria USB'?'yes':'no');
     else{const id=game.question.id;view=game.answer(variation[id.replace(/^daily-/,'')]||(positive.has(id)?'yes':'no'));}
    }
    assert.equal(view.state,'success',JSON.stringify({seed,variation}));assert.ok(view.count<=25);
   }
  }
 }finally{Math.random=originalRandom;}
});

test('expanded profiles have valid properties and distinct fingerprints',()=>{
 const game=new Game(bank,questions,null),ids=new Set(game.questions.map(q=>q.id));
 const profiles=game.base.filter(e=>e.source==='editorial');
 assert.ok(profiles.length>=368);
 const fingerprints=new Set();
 for(const e of profiles){
  for(const [id,v] of Object.entries(e.traits)){assert.ok(ids.has(id),e.name+': '+id);assert.ok([0,.5,1].includes(v));}
  const signature=JSON.stringify(e.traits);assert.ok(!fingerprints.has(signature),e.name);fingerprints.add(signature);
 }
});
