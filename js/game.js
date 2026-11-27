export const ANSWERS = Object.freeze({yes:1,no:0,unknown:null,sometimes:.5});
const normalize = s => s.trim().toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export class Game {
  constructor(knowledge, questions, storage) {
    if(storage===undefined){try{storage=globalThis.localStorage;}catch{storage=null;}}
    this.storage=storage; this.questions=questions; this.base=knowledge.entities;
    this.learned=[]; this.profiles={};
    try { const data=JSON.parse(storage?.getItem('20q.learning.v1')||'{}');
      this.learned=(Array.isArray(data.entities)?data.entities:[]).filter(e=>e&&typeof e.name==='string'&&e.traits&&typeof e.traits==='object').slice(0,300);
      this.profiles=data.profiles&&typeof data.profiles==='object'?data.profiles:{};
    } catch { /* Private browsing and damaged saves must not stop a game. */ }
    this.entities=[...this.base,...this.learned]; this.state='idle';
  }
  start() {this.history=[];this.rejected=new Set();this.used=new Set();this.question=null;this.guess=null;this.scores=this.entities.map(()=>0);this.guesses=0;this.state='question';this.buildIndex();return this.next();}
  buildIndex(){const byId=new Map(this.questions.map(q=>[q.id,{q,entries:[]}]));this.entities.forEach((e,index)=>{const ids=e.source==='wordnet'?new Set([...Object.keys(e.traits),...Object.keys(this.profiles[e.id]||{})]):byId.keys();for(const id of ids){const column=byId.get(id);if(!column)continue;const v=this.value(e,id);if(v>0)column.entries.push({index,value:v,entropy:this.entropy(v)});}});this.columns=[...byId.values()];}
  value(entity,id) { const learned=this.profiles[entity.id]?.[id]; if(learned&&learned.n>=2)return learned.sum/learned.n; const v=entity.traits[id];return typeof v==='number'?v:entity.source==='wordnet'?0:.5; }
  ranked() {const valid=this.entities.map((entity,index)=>({entity,index,score:this.scores[index]})).filter(x=>!this.rejected.has(x.entity.id));if(!valid.length)return [];const max=Math.max(...valid.map(x=>x.score));let total=0;for(const x of valid){x.weight=Math.exp(x.score-max);total+=x.weight;}for(const x of valid)x.weight/=total;return valid.sort((a,b)=>b.weight-a.weight);}
  next() {
    const ranked=this.ranked();
    if(!ranked.length){this.state='failure';return this.view();}
    const count=this.history.length;
    if(count>=25 || (count>=6 && ranked[0].weight>=.84) || (count>=20 && this.guesses===0))return this.makeGuess(ranked[0].entity);
    let best=null,bestGain=-1;
    const weights=new Float64Array(this.entities.length);for(const x of ranked)weights[x.index]=x.weight;
    for(const {q,entries} of this.columns){if(this.used.has(q.id))continue;let p=0,uncertainty=0;
      for(const {index,value,entropy} of entries){p+=weights[index]*value;uncertainty+=weights[index]*entropy;}
      const gain=this.entropy(p)-uncertainty;
      if(gain>bestGain){bestGain=gain;best=q;}
    }
    if(!best || bestGain<.006)return this.makeGuess(ranked[0].entity);
    this.question=best;this.used.add(best.id);this.state='question';return this.view();
  }
  entropy(p){return p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);}
  makeGuess(entity){this.guess=entity;this.guesses++;this.state='guessing';return this.view();}
  answer(answer){if(!(answer in ANSWERS))return this.view();
    if(this.state==='guessing'){
      if(answer==='yes'){this.state='success';this.reinforce(this.guess);return this.view();}
      if(answer==='no'){this.rejected.add(this.guess.id);if(this.history.length>=25||this.guesses>=3){this.state='failure';return this.view();}return this.next();}
      return this.view();
    }
    if(this.state!=='question')return this.view();const value=ANSWERS[answer],id=this.question.id;
    this.history.push({id,answer,value});
    if(value!==null){this.entities.forEach((entity,i)=>{const p=.04+.92*this.value(entity,id);const likelihood=value===.5?.3+.7*(1-Math.abs(p-.5)*2):value===1?p:1-p;this.scores[i]+=Math.log(Math.max(.04,likelihood));});}
    return this.next();
  }
  view(){return {state:this.state,question:this.question?.text,guess:this.guess?.name,count:this.history?.length||0,guesses:this.guesses||0};}
  reinforce(entity){const profile=this.profiles[entity.id]||{};for(const {id,value} of this.history){if(value===null)continue;const old=profile[id]||{n:2,sum:this.value(entity,id)*2};profile[id]={n:old.n+1,sum:old.sum+value};}this.profiles[entity.id]=profile;return this.persist();}
  learn(name,category){name=name.trim().replace(/\s+/g,' ').slice(0,60);if(!name)return false;
    const existing=this.entities.find(e=>normalize(e.name)===normalize(name));if(existing)return this.reinforce(existing);
    if(this.learned.length>=300)return false;
    const traits={};for(const {id,value} of this.history){if(value!==null)traits[id]=value;}
    traits[category]=1;const entity={id:'local-'+Date.now().toString(36),name,category,traits};this.learned.push(entity);this.entities.push(entity);return this.persist();
  }
  persist(){try{this.storage?.setItem('20q.learning.v1',JSON.stringify({entities:this.learned,profiles:this.profiles}));return !!this.storage;}catch{return false;}}
}
