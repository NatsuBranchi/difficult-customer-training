// The room, in sound. Everything is computed here: no recordings, no files.
// Only short sounds tied to an event, and six fading heartbeats when the anger changes. No continuous background: it was annoying.
{
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function build(ctx,to){
  const now=()=>ctx.currentTime,R=ctx.sampleRate,gain=(v,d)=>{const g=ctx.createGain();g.gain.value=v;g.connect(d);return g},low=(f,d)=>{const x=ctx.createBiquadFilter();x.frequency.value=f;x.connect(d);return x};
  const buffer=(sec,fill)=>{const b=ctx.createBuffer(1,sec*R,R);fill(b.getChannelData(0));return b},play=(b,d,loop,t=0)=>{const s=ctx.createBufferSource();s.buffer=b;s.loop=loop;s.connect(d);s.start(t);return s};
  const noise=buffer(4,d=>{for(let i=0;i<d.length;i++)d[i]=rnd()*2-1});
  const ping=(f,t,len,v,type='sine',f2)=>{const g=gain(0,to),o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+len*.6);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);o.start(t);o.stop(t+len+.02)};
  const hiss=(f,t,len,v)=>{const g=gain(0,to);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);play(noise,low(f,g),false,t).stop(t+len+.02)};
  let bpm=0,loud=0,next=0,left=0;
  const CUE={tick:t=>ping(1250,t,.07,.05),good:t=>{ping(523,t,.5,.07,'triangle');ping(784,t+.11,.7,.06,'triangle')},okay:t=>ping(415,t,.4,.06,'triangle'),wrong:t=>{ping(196,t,.45,.08,'triangle');ping(207,t,.45,.08,'triangle')},
    shout:t=>{ping(95,t,.6,.5,'sine',38);hiss(700,t,.3,.35)},bell:t=>{for(const[f,v]of[[1318,.06],[1765,.05],[3320,.015]]){ping(f,t,1.3,v);ping(f*1.02,t+.17,1.5,v*.7)}},door:t=>{hiss(320,t,.35,.6);ping(80,t,.4,.4,'sine',45);hiss(5000,t+.42,.03,.12);hiss(5000,t+.5,.03,.1)},end:t=>{for(const[i,f]of[262,392,523].entries())ping(f,t+i*.09,1.6,.045,'triangle')}};
  return{
    // a: anger 1 to 5. mode: '' in the argument, 'threat', 'quiet' for Sami and the review.
    mood(a,mode=''){const t=now(),threat=mode==='threat',calm=mode==='quiet';
      const was=bpm;bpm=threat?52:calm?0:[0,0,0,76,108,116][a];if(bpm!==was)left=6;loud=threat?.6:a>=4?.4:.22;next=Math.max(next,t+.15)},
    cue(name,wait=0){CUE[name](now()+.01+wait)},
    // Heartbeats, planned a little ahead of time.
    beat(until){while(bpm&&left&&next<until){const v=loud*left--/6;ping(64,next,.2,v,'sine',40);ping(56,next+.24,.22,v*.65,'sine',36);next+=60/bpm}}};
}
let ctx,room,out,on=true,last=[1,'quiet'];
const level=()=>{if(out)out.gain.setTargetAtTime(on?.8:0,ctx.currentTime,.05)};
globalThis.Sound={build,
  start(){if(ctx)return;const A=globalThis.AudioContext;if(!A)return;ctx=new A();out=ctx.createGain();out.gain.value=on?.8:0;const c=ctx.createDynamicsCompressor();out.connect(c);c.connect(ctx.destination);room=build(ctx,out);room.mood(...last);
    setInterval(()=>room.beat(ctx.currentTime+.6),250);document.addEventListener('visibilitychange',()=>document.hidden?ctx.suspend():ctx.resume())},
  mood(...m){last=m;room?.mood(...m)},cue(n,w){if(on)room?.cue(n,w)},toggle(){on=!on;level();return on}};
}
