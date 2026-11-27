export class ToyAudio {
  constructor(){this.enabled=true;try{this.enabled=localStorage.getItem('20q.sound')!=='off';}catch{}this.context=null;}
  toggle(){this.enabled=!this.enabled;try{localStorage.setItem('20q.sound',this.enabled?'on':'off');}catch{}if(this.enabled)this.play('click');return this.enabled;}
  play(effect='click'){
    if(!this.enabled)return;
    try{const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Audio)return;this.context??=new Audio();this.context.resume().catch(()=>{});
      const notes={click:[480],startup:[523,659,784],thinking:[330,440],question:[740,880],success:[523,659,784,1047],failure:[440,349,262]}[effect]||[480];
      const now=this.context.currentTime;
      notes.forEach((frequency,i)=>{const o=this.context.createOscillator(),g=this.context.createGain();o.type='square';o.frequency.value=frequency;const t=now+i*.09;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.022,t+.007);g.gain.exponentialRampToValueAtTime(.001,t+.085);o.connect(g);g.connect(this.context.destination);o.start(t);o.stop(t+.09);});
    }catch{/* Sound is optional on restricted devices. */}
  }
}
