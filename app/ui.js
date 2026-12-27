{
const P=p=>T(p,p==='He'?'Lui':p==='She'?'Lei':p);// He / She / Sami
const $=s=>document.querySelector(s),el=(t,x,p={})=>Object.assign(document.createElement(t),{textContent:x??''},p);
let said='',coach=true,playing=false,S=null,nth=0,undo=true,order={};
const pic={};for(const n of new Set(['sami','door',...Talk.CASES.flatMap(c=>c.img.filter(Boolean))])){const i=new Image;i.alt='';i.dataset.n=n;$('#pics').append(i);pic[n]=i}
// The moving twin of each picture (design/make-motion.py). The door has none.
const live={},calmEyes=matchMedia('(prefers-reduced-motion:reduce)');let still=calmEyes.matches;
for(const n in pic)if(n!=='door'){const v=el('video','',{muted:true,loop:true,playsInline:true,preload:'auto'});v.addEventListener('playing',()=>v.classList.toggle('on',want===n&&!still));$('#pics').append(v);live[n]=v}
const film=n=>{const v=live[n];if(v&&!still&&!v.src)v.src=`live/${n}.mp4`;return v};
const move=n=>{for(const k in live)if(k!==n||still){live[k].classList.remove('on');live[k].pause()}const v=film(n);if(v&&!still&&v.paused){if(v.readyState)v.currentTime=0;v.play().catch(()=>{})}};
const jolt=()=>{if(!still)$('#pics').animate([[0,0],[-9,4],[8,-5],[-6,3],[3,-1],[0,0]].map(([x,y])=>({transform:`translate(${x}px,${y}px)`})),{duration:420,easing:'ease-out'})};
const load=n=>{if(!pic[n].src)pic[n].src=`img/${n}.jpg`};

// Keep the last face on screen until the next one has loaded.
let want;const face=n=>{want=n;load(n);document.body.style.setProperty('--img',`url(img/${n}.jpg)`);const i=pic[n],on=()=>{if(want===n)for(const k in pic)pic[k].classList.toggle('on',k===n),k===n&&move(n)};if(i.complete&&i.naturalWidth)on();else i.addEventListener('load',on,{once:true})};
// Every voice keeps one colour: colleagues, customers, you. No speaker = narration, plain white.
const voice=w=>!w?'':/^(Sami|Kari)/.test(w)?'team':'them';
function show(b,t,focus=true){
  $('#scene').dataset.by=voice(b.who);
  document.body.dataset.screen='scene';document.body.dataset.v=b.v;b.danger?document.body.dataset.danger='':delete document.body.dataset.danger;
  face(b.img);
  $('#scene').hidden=false;$('#debrief').hidden=true;$('#leave').hidden=!playing;
  $('#clock').textContent=t;$('#who').textContent=b.who||'';$('#body').textContent=b.body;
  const h=$('#line');h.setAttribute('aria-label',(b.you?`${T('You','Tu')}: ${b.you} `:'')+(b.who?b.who+': ':'')+b.line+' '+b.body);
  h.replaceChildren(...b.line.split(' ').flatMap((w,i)=>{const x=el('span',w);x.style.setProperty('--i',i);return[x,' ']}));
  $('#you').textContent=b.you?`${T('You','Tu')}: “${b.you}”`:'';$('#coach').replaceChildren();$('#coach').className='';$('#meter').hidden=true;delete document.body.dataset.a;
  $('#acts').replaceChildren();delete $('#acts').dataset.talk;delete $('#acts').dataset.go;$('#scene').scrollTop=0;if(focus){h.focus({preventScroll:true});scrollTo(0,0)}
}
const button=(label,fn)=>{const x=el('button',label);x.onclick=()=>{Sound.start();Sound.cue('tick');fn()};return x};
const mood=(m,a)=>Sound.mood(a,m.calm?'quiet':m.danger?'threat':'');

function start(focus){
  S=null;playing=false;coach=true;Sound.mood(1,'quiet');show(Talk.OPENING.start,'17:16',focus);
  const key=el('span',T('Colours show who is speaking: ','I colori mostrano chi parla: '),{className:'key'});key.append(el('b','Sami',{className:'team'}),', ',el('b',T('the customer','il cliente'),{className:'them'}),T(' and ',' e '),el('b',T('you','tu'),{className:'you'}),'.');$('#body').append(key);
  const on=button(T('Start','Inizia'),()=>{playing=true;Sound.start();Sound.mood(1);open('ask')});on.className='next';$('#acts').append(on);
  for(const n in pic)setTimeout(load,1200,n);
}
function open(k){if(k==='hi')return customer(0);const b=Talk.OPENING[k];show(b,b.t);
  $('#acts').append(...b.go.map(([label,to,flag])=>button(label,()=>{if(flag)said=flag;open(to)})))}
// ---- The argument: talk.js
const vol=(a,m)=>m?.danger||m?.calm?'quiet':a>=4?'loud':'plain';
function meter(from,to){const x=$('#meter'),L=[0,1,2,3,4,5].map(a=>Talk.level(S.c,a));x.hidden=false;document.body.dataset.a=to;x.replaceChildren(el('b',from===to?L[to]:`${L[from]} → ${L[to]}`));
  const bars=el('span');for(let i=1;i<6;i++)bars.append(el('i','',{className:i<=to?i>from?'on up':'on':''}));x.prepend(el('em',T('Anger','Rabbia')),bars)}
function customer(n){nth=n;playing=true;undo=true;order={};S=Talk.begin(Talk.CASES[n]);S.c.img.filter(Boolean).forEach(n=>{load(n);film(n)});Sound.cue('bell');moment()}
// Calm again after anger is not the same face as before it.
const look=(c,a)=>a<=2&&S.log.some(l=>l.to>=3)?c.soft:c.img[a];
function moment(){
  const m=Talk.moment(S),c=S.c,a=S.anger;
  show({img:m.img||look(c,a),v:vol(a,m),danger:m.danger,who:m.who||c.who,line:Talk.line(S),body:[m.body,m.calm&&Talk.ECHO[said],S.i?S.rose?c.signs[a]:'':c.intro].filter(Boolean).join(' ')},c.time);
  mood(m,a);if(!m.calm){meter(a-(S.rose||0),a);if(S.rose&&a>=4){Sound.cue('shout',.1);jolt()}}
  const list=$('#acts');list.dataset.talk='';// The answers change places every time you play, but not when you take one back.
  order[m.id]??=[0,1,2,3].map(k=>[Math.random(),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  for(const[j,k]of order[m.id].entries()){const r=m.replies[k],x=button(r.do?r.t:`“${r.t}”`,()=>say(k));x.style.setProperty('--k',j);if(r.do)x.className='do';list.append(x)}
}
// Your sentence, with the words that set them off marked.
function quote(r,lead=T('You: ','Tu: ')){const p=[lead+(r.do?'':'“')],i=coach&&r.hot?r.t.indexOf(r.hot):-1;
  if(i<0)p.push(r.t);else p.push(r.t.slice(0,i),el('mark',r.hot),r.t.slice(i+r.hot.length));return[...p,r.do?'':'”']}
function say(k){
  const m=Talk.moment(S),r=m.replies[k],c=S.c;S=Talk.reply(S,k);const l=S.log.at(-1),a=l.to,up=l.to!==l.from,[i,t]=Talk.MARK[r.m];
  show({img:r.narr?'door':m.img||look(c,a),v:r.narr?'plain':vol(a,m),danger:m.danger&&!r.narr,who:r.narr?'':m.who||c.who,line:r.r,body:up&&!m.calm?c.signs[a]:''},c.time);
  $('#you').replaceChildren(...quote(r));$('#line').setAttribute('aria-label',`${T('You','Tu')}: ${r.t} ${r.narr?'':(m.who||c.who)+': '}${r.r} ${$('#body').textContent}`);
  if(!m.calm&&!r.narr)meter(l.from,a);
  r.narr?Sound.mood(1,'quiet'):mood(m,a);if(r.narr)Sound.cue('door',.15);else if(a>l.from&&a>=4&&!m.calm){Sound.cue('shout',.1);jolt()}
  if(coach&&!r.narr)Sound.cue(r.m,.45);
  if(coach){const h=$('#coach');h.className=r.m;h.append(el('strong',`${i} ${t}`));
    if(r.heard)h.append(' ',el('span',`${P(m.pro||c.pro)} ${T('hears','sente')}: “${r.heard}”`,{className:'heard '+voice(m.who||c.who)}));
    h.append(' ',el('span',r.why+(l.owed?T(' And your promise came back at you.',' E la tua promessa ti è tornata contro.'):''),{className:'why'}));
    if(r.m!=='good'&&!undo)h.append(' ',el('span',`${T('Say instead','Meglio')}: “${Talk.bestOf(m).t}”`,{className:'better'}))}
  $('#acts').dataset.go='';const on=button(S.done?T('See how it went','Guarda com’è andata'):T('Go on','Avanti'),S.done?review:moment);on.className='next';$('#acts').append(on);
  if(coach&&undo&&r.m!=='good')$('#acts').append(button(T('Take it back (once)','Ritira la risposta (una volta)'),()=>{undo=false;S=Talk.back(S);moment()}));
}
const page=()=>{document.body.dataset.screen='debrief';delete document.body.dataset.danger;$('#scene').hidden=true;$('#leave').hidden=true;const d=$('#debrief');d.hidden=false;d.replaceChildren();return d};
// The anger over the whole conversation, one dot per sentence.
function curve(){const c=S.c,W=640,H=170,n=S.log.length,x=i=>n<2?W/2:34+i*(W-68)/(n-1),y=a=>H-34-(a-1)*27,N='http://www.w3.org/2000/svg';
  const mk=(t,a,txt)=>{const e=document.createElementNS(N,t);for(const k in a)e.setAttribute(k,a[k]);if(txt)e.textContent=txt;return e};
  const g=mk('svg',{viewBox:`0 0 ${W} ${H}`,role:'img',class:'curve','aria-label':T('Anger after each sentence: ','Rabbia dopo ogni frase: ')+S.log.map((l,i)=>`${i+1}, ${Talk.level(c,l.to)}`).join('; ')});
  g.append(mk('polyline',{points:S.log.map((l,i)=>`${x(i)},${y(l.to)}`).join(' ')}));
  S.log.forEach((l,i)=>{const m=l.m.replies[l.k].m;g.append(mk('circle',{cx:x(i),cy:y(l.to),r:m==='good'?8:12,class:m}),mk('text',{x:x(i),y:H-6},String(i+1)))});return g}
function review(){
  Sound.mood(1,'quiet');Sound.cue('end',.2);move();
  const was=coach;coach=true;const d=page(),c=S.c,[head,sum]=Talk.HEAD[Talk.result(S)],h=el('h1',head,{tabIndex:-1}),L=[0,1,2,3,4,5].map(a=>Talk.level(c,a));
  const Q=S.log.map((l,j)=>{const m=l.m;return{l,j,m,r:m.replies[l.k],pro:m.pro||c.pro}}),bad=Q.filter(x=>x.r.m!=='good'),ok=Q.filter(x=>x.r.m==='good');
  d.append(h,el('p',sum,{className:'sum'}),el('p',T(`${c.pro==='She'?'Her':'His'} anger after each thing you said. Higher is angrier.`,`La rabbia ${c.pro==='She'?'di lei':'di lui'} dopo ogni tua frase. Più in alto, più rabbia.`),{className:'cap'}),curve(),el('p',T(`${ok.length} of ${Q.length} sentences worked.`,`Hanno funzionato ${ok.length} frasi su ${Q.length}.`)+(bad.length?T(` ${bad.length===1?'One':bad.length} to change:`,` ${bad.length===1?'Una':bad.length} da cambiare:`):T(' Nothing to change.',' Niente da cambiare.')),{className:'tally'}));
  const row=(k,...v)=>{const x=el('div'),q=el('dd');q.append(...v);x.append(el('dt',k),q);return x};
  for(const{l,j,m,r,pro}of bad){const x=el('section','',{className:'fix '+r.m}),by=voice(m.who||c.who),dl=el('dl');
    x.append(el('h2',`${j+1}. ${Talk.STEP[m.step]}`),el('p',`${P(m.pro||c.pro)} ${T('said','ha detto')}: “${l.line}”`,{className:'cue '+by}));
    dl.append(row(T('You said','Hai detto'),...quote(r,'')),row(`${P(pro)} ${T('heard','ha sentito')}`,`“${r.heard}”`),row(T('Why it went wrong','Perché non ha funzionato'),(m.riseWhy?m.riseWhy+' ':'')+r.why+(m.calm||m.danger||l.to<=l.from?'':T(` Anger went from ${L[l.from].toLowerCase()} to ${L[l.to].toLowerCase()}.`,` La rabbia è salita: ${L[l.from].toLowerCase()} → ${L[l.to].toLowerCase()}.`))),row(T('Next time, say','La prossima volta di’'),`“${Talk.bestOf(m).t}”`));
    dl.children[0].className='you';dl.children[1].className=by;dl.lastChild.className='better';if(r.m==='okay')dl.children[2].firstChild.textContent=T('Why it was weak','Perché era debole');
    x.append(dl,button(T('Try this moment again','Riprova questo momento'),()=>{undo=true;S=S.log.slice(0,j).reduce((t,q)=>Talk.reply(t,q.k),Talk.begin(c));moment()}));x.lastChild.className='retry';d.append(x)}
  if(ok.length){d.append(el('h2',T('What you did well','Cosa hai fatto bene')));const u=el('ul','',{className:'well'});for(const{r}of ok){const x=el('li');x.append(el('b',r.do?r.t:`“${r.t}”`),' '+r.why);u.append(x)}d.append(u)}
  const all=el('details'),ol=el('ol','',{className:'order'});all.append(el('summary',T('The whole conversation, done right','Tutta la conversazione, fatta bene')));
  for(const m of c.moments){const x=el('li'),b=Talk.bestOf(m);x.append(el('h3',Talk.STEP[m.step]),el('p',b.do?b.t:`“${b.t}”`));ol.append(x)}all.append(ol);d.append(all);
  const src=el('details'),u=el('ul');src.append(el('summary',T('The real situations behind this','Le situazioni reali alla base')));for(const[text,label,href]of[...Talk.SOURCES[c.id],Talk.SOURCES.all]){const x=el('li',text+' ');x.append(el('a',label,{href,target:'_blank',rel:'noopener'}));u.append(x)}
  src.append(u,el('p',T('The people and their lines are fictional, written from the situations above. How much each sentence raises the anger is a design choice, not a measurement. It has not been tested for learning effect.','Le persone e le loro frasi sono inventate, scritte a partire dalle situazioni qui sopra. Quanto ogni frase fa salire la rabbia è una scelta di progetto, non una misura. L’effetto sull’apprendimento non è stato misurato.'),{className:'fine'}));d.append(src);
  const again=el('div','',{className:'acts'}),next=Talk.CASES[nth+1];if(next){again.append(button(`${T('Next customer','Prossimo cliente')}: ${next.name.toLowerCase()}`,()=>{coach=true;customer(nth+1)}));again.lastChild.className='next'}
  again.append(button(T('Same customer again','Di nuovo lo stesso cliente'),()=>{coach=true;customer(nth)}),button(T('Same customer, without the coach','Stesso cliente, senza suggerimenti'),()=>{coach=false;customer(nth)}),button(T('Back to the start','Torna all’inizio'),()=>start(true)));d.append(again);
  coach=was;
  scrollTo(0,0);h.focus({preventScroll:true});
}

$('#leave').onclick=()=>start(true);
$('#mute').onclick=()=>$('#mute').setAttribute('aria-pressed',Sound.toggle());
const freeze=on=>{still=on;$('#still').setAttribute('aria-pressed',!on);document.body.toggleAttribute('data-still',on);move(want)};
$('#still').onclick=()=>freeze(!still);calmEyes.addEventListener('change',()=>freeze(calmEyes.matches));
// Light on the glass follows the pointer.
addEventListener('pointermove',e=>{const b=e.target.closest?.('button');if(b){const q=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-q.left+'px');b.style.setProperty('--my',e.clientY-q.top+'px')}},{passive:true});
start(false);
const jump=+new URLSearchParams(location.search).get('customer');if(Talk.CASES[jump-1])customer(jump-1);
}
