import test from 'node:test';import assert from 'node:assert/strict';import '../app/talk.js';
const {CASES,begin,moment,line,reply,back,result,bestOf,STEP,HEAD,MARK,SOURCES,LEVEL}=Talk;
const play=(c,pick)=>{let s=begin(c);while(!s.done)s=reply(s,pick(moment(s)));return s};
const isGood=m=>m.replies.indexOf(bestOf(m)),worst=m=>m.replies.reduce((w,r,i)=>r.m==='wrong'&&r.d>(m.replies[w].m==='wrong'?m.replies[w].d:-9)?i:w,0);
test('every path of every customer: ends, stays in range, has words, can be taken back',()=>{for(const c of CASES){const ends={},seen=new Set;let n=0;
  const walk=s=>{if(s.done){n++;const r=result(s);assert(HEAD[r],r);ends[r]=(ends[r]||0)+1;return}
    const m=moment(s);seen.add(m.id);assert(line(s));assert(STEP[m.step]);assert(s.anger>=1&&s.anger<=5&&c.img[s.anger]!==undefined);if(s.rose)assert(m.riseWhy);
    for(let k=0;k<4;k++)walk(reply(s,k))};walk(begin(c));
  assert.equal(seen.size,c.moments.length);assert(Object.keys(ends).length>=3,c.id);console.log(c.id,n,JSON.stringify(ends))}});
test('back undoes exactly one reply',()=>{for(const c of CASES){let s=begin(c);while(!s.done){const n=reply(s,isGood(moment(s)));assert.deepEqual({...back(n),rose:0},{...s,rose:0});s=n}}});
test('the right words work: each customer visibly gets angry, then ends well',()=>{const [a,b,c]=CASES.map(c=>play(c,isGood));
  assert.equal(result(a),'solved');assert.equal(result(b),'solved');assert.equal(result(c),'safe');
  for(const s of[a,b]){assert(Math.max(...s.log.map(l=>l.from))>=3);assert(s.anger<=2)}assert(c.log.some(l=>l.from>=4))});
test('the worst words lose the customer or reach the threat early',()=>{const [a,b,c]=CASES.map(c=>play(c,worst));assert.equal(result(a),'left');assert.equal(result(b),'left');assert(c.log.some(l=>CASES[2].moments[l.i].id==='outside'));assert.equal(result(c)==='safe',false)});
test('a first outburst never ends the talk by itself',()=>{for(const c of CASES)for(const m of c.moments)if(m.rise)for(const r of m.replies){let s=begin(c);while(moment(s).id!==m.id)s=reply(s,isGood(moment(s)));s=reply(s,m.replies.indexOf(r));assert.equal(s.left,false)}});
test('a promise you cannot keep comes back',()=>{const c=CASES[0];let s=reply(begin(c),2);s=reply(s,isGood(moment(s)));assert.match(line(s),/bring it right out/);assert.equal(reply(s,0).log.at(-1).owed,1)});
test('four answers each, one or two right, and none gives itself away by length or place',()=>{let longest=0,shortest=0,all=0;for(const c of CASES){assert(SOURCES[c.id].length);for(const m0 of c.moments)for(const loud of m0.replies.some(r=>r.loud)?[0,1]:[0]){
  const m=loud?{...m0,replies:m0.replies.map(r=>({...r,...r.loud}))}:m0;all++;assert.equal(m.replies.length,4);const good=m.replies.filter(r=>r.m==='good').length;assert(good>=1&&good<=2&&m.replies.some(r=>r.m==='wrong'),m.id);
  for(const r of m.replies){assert(r.t&&r.r&&r.why&&MARK[r.m]&&!(r.m==='good'&&r.d>0));assert(r.m==='good'?!r.heard:r.heard&&r.hot&&r.t.includes(r.hot),r.t);assert(r.t.length<=95,r.t)}
  const L=m.replies.map(r=>r.t.length),g=m.replies[isGood(m)].t.length;if(g===Math.max(...L))longest++;if(g===Math.min(...L))shortest++;if(!m.danger&&m.id!=='insult')assert(Math.min(...L)>=.6*Math.max(...L),m.id)}}
  console.log('right is longest',longest,'shortest',shortest,'of',all);assert(longest<=all*.4&&shortest<=all*.4)});
test('the same words can be right for a calm customer and wrong for a shouting one',()=>{for(const[n,id]of[[0,'solve'],[1,'rule']]){const c=CASES[n],i=c.moments.findIndex(m=>m.id===id),at=a=>bestOf(moment({...begin(c),i,anger:a})).t;assert.notEqual(at(2),at(4))}});
test('guessing rarely works',()=>{let x=7;const rnd=()=>(x=x*16807%2147483647)/2147483647;const w=CASES.map(c=>{let ok=0;for(let i=0;i<4000;i++)if(['solved','safe'].includes(result(play(c,()=>Math.floor(rnd()*4)))))ok++;return ok/40});console.log('guessing wins %',w);assert(w[0]<8&&w[1]<8&&w[2]<30)});
