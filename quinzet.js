// Quinzet: càlcul mental contra rellotge.
//  · Mode joc: sumes → restes → sumes i restes alternades → multiplicacions → divisions → tot combinat.
//    Si arriba a l'objectiu (p. ex. 40 bé en 2 minuts) passa al nivell següent; si no, torna a fer el mateix nivell.
//    Volta 1 = Quinzet clàssic (números menuts, taules fins al 12). Després, voltes segons el curs triat a «Ajustos».
//  · Mode lliure: tria operacions, quantes, temps i nivell de números.
// Basat en el Quinzet de rapidesa de càlcul (2 minuts, fulls per curs) i en el càlcul mental del currículum de 5è-6è i 1r-2n d'ESO.
// Negatius i decimals només si el pare els activa a «Ajustos».
(function(){
const SIG={s:'+',r:'−',m:'×',d:'÷'};
const NOM={s:'Sumes',r:'Restes',m:'Multiplicacions',d:'Divisions'};
const NIVS=[{ops:['s'],n:'Sumes'},{ops:['r'],n:'Restes'},{ops:['s','r'],alt:1,n:'Sumes i restes alternades'},{ops:['m'],n:'Multiplicacions'},{ops:['d'],n:'Divisions'},{ops:['s','r','m','d'],n:'Tot combinat'}];
/* conjunts de números */
const SETS={Q:'Quinzet clàssic',M5:'5è de primària',M6:'6è de primària',E1:'1r d\'ESO',E2:'2n d\'ESO'};
/* dificultat triada a «Ajustos» → voltes del joc */
const TRACK={Q:['Q'],M5:['Q','M5','M6'],M6:['Q','M6'],E1:['Q','E1','E2'],E2:['Q','E2']};
const TRNOM={Q:'Quinzet clàssic (una volta)',M5:'5è de primària (clàssic → 5è → 6è)',M6:'6è de primària (clàssic → 6è)',E1:'1r d\'ESO (clàssic → 1r → 2n d\'ESO)',E2:'2n d\'ESO (clàssic → 2n d\'ESO)'};
/* objectius per defecte (encerts en el temps donat). El pare els pot canviar a «Ajustos». */
const DEF={M:{t:120,g:[40,35,35,35,30,30],dif:'M5'},E:{t:120,g:[45,40,40,40,35,35],dif:'E1'}};

const ri=(R,a,b)=>a+Math.floor(R()*(b-a+1));
const sg=(R,v)=>R()<.5?-v:v;
const fmt=v=>(v<0?'−':'')+String(Math.round(Math.abs(v)*100)/100).replace('.',',');
const par=v=>v<0?`(${fmt(v)})`:fmt(v);
const mk=(q,res)=>({q,res:Math.round(res*100)/100,ans:fmt(res)});
const two=(R,a,b,o,res)=>R()<.5?mk(`${fmt(a)} ${SIG[o]} ${par(b)}`,res):mk(`${fmt(b)} ${SIG[o]} ${par(a)}`,res);
/* naturals: suma i la resta inversa a partir de dos sumands */
const sumR=(R,o,a,b)=>o==='s'?two(R,a,b,'s',a+b):(R()<.5?mk(`${fmt(a+b)} − ${fmt(b)}`,a):mk(`${fmt(a+b)} − ${fmt(a)}`,b));
const taula=(R,o,maxB)=>{const a=ri(R,2,12),b=ri(R,2,maxB);return o==='m'?two(R,a,b,'m',a*b):mk(`${a*b} ÷ ${a}`,b)};
const dec=(R,lo,hi)=>{let v;do v=ri(R,lo,hi);while(v%10===0);return v/10};
/* signes: almenys un negatiu */
const ints=(R,lo,hi)=>{let a,b;do{a=sg(R,ri(R,lo,hi));b=sg(R,ri(R,lo,hi))}while(a>0&&b>0);return[a,b]};
const G={
 Q:(o,R)=>{if(o==='s'||o==='r'){const a=ri(R,2,12),b=ri(R,2,Math.min(12,20-a));return sumR(R,o,a,b)}return taula(R,o,10)},
 M5:(o,R)=>{const x=R();
  if(o==='s'||o==='r'){if(x<.6)return sumR(R,o,ri(R,11,89),ri(R,2,9));if(x<.8)return sumR(R,o,ri(R,1,9)*10,ri(R,1,9)*10);const a=ri(R,11,59);return sumR(R,o,a,ri(R,11,Math.min(39,99-a)))}
  if(o==='m'){if(x<.6)return taula(R,o,12);if(x<.8){if(R()<.6){const n=ri(R,2,99);return two(R,n,10,'m',n*10)}const n=ri(R,2,9);return two(R,n,100,'m',n*100)}const n=ri(R,11,49);return mk(`2 × ${n}`,2*n)}
  if(x<.6)return taula(R,o,12);if(x<.8){const n=ri(R,2,99);return mk(`${n*10} ÷ 10`,n)}const n=ri(R,11,49);return mk(`${2*n} ÷ 2`,n)},
 M6:(o,R,O)=>{const x=R();
  if(o==='s'){if(O.dec&&x<.25){const a=dec(R,2,29),b=dec(R,2,29);return two(R,a,b,'s',a+b)}return sumR(R,o,ri(R,21,89),ri(R,11,79))}
  if(o==='r'){if(O.dec&&x<.2){const a=dec(R,2,29),b=dec(R,2,29);return mk(`${fmt(a+b)} − ${fmt(b)}`,a)}if(x<.55){const n=ri(R,11,89);return mk(`100 − ${n}`,100-n)}return sumR(R,o,ri(R,21,89),ri(R,11,79))}
  if(o==='m'){if(O.dec&&x<.2){const v=dec(R,11,99),k=R()<.6?10:100;return two(R,v,k,'m',v*k)}if(x<.45)return taula(R,o,12);if(x<.7){const n=ri(R,12,19);return two(R,11,n,'m',11*n)}const n=ri(R,2,12);return two(R,25,n,'m',25*n)}
  if(O.dec&&x<.25){const n=ri(R,11,99);if(n%10)return mk(`${n} ÷ 10`,n/10)}if(x<.5)return taula(R,o,12);if(x<.7){const n=ri(R,2,12);return mk(`${25*n} ÷ 25`,n)}const n=ri(R,26,99);return mk(`${2*n} ÷ 2`,n)},
 E1:(o,R,O)=>{const x=R();
  if(!O.neg||x<.3){/* sense negatius: com 5è però amb sumes fins a 100 i ×1000 */
   if(o==='s'||o==='r'){if(R()<.5){const a=ri(R,11,79);return sumR(R,o,a,ri(R,11,99-a))}return G.M5(o,R,O)}
   if(o==='m'&&R()<.25){const n=ri(R,2,9);return two(R,n,1000,'m',n*1000)}return G.M5(o,R,O)}
  if(o==='s'){const[a,b]=ints(R,2,20);return mk(`${fmt(a)} + ${par(b)}`,a+b)}
  if(o==='r'){if(R()<.3){const a=ri(R,2,12),b=ri(R,a+1,20);return mk(`${a} − ${b}`,a-b)}const[a,b]=ints(R,2,20);return mk(`${fmt(a)} − ${par(b)}`,a-b)}
  const[a,b]=ints(R,2,12);if(o==='m')return mk(`${fmt(a)} × ${par(b)}`,a*b);return mk(`${fmt(a*b)} ÷ ${par(a)}`,b)},
 E2:(o,R,O)=>{const x=R();
  if(o==='s'||o==='r'){if(!O.neg||x<.35)return G.M6(o,R,O);const[a,b]=ints(R,2,60);return mk(`${fmt(a)} ${SIG[o]} ${par(b)}`,o==='s'?a+b:a-b)}
  if(o==='m'){if(x<.35){const n=ri(R,2,15);return mk(`${n}²`,n*n)}if(x<.65){const p=[10,50,25][ri(R,0,2)];const n=p===10?ri(R,2,90)*10:p===50?2*ri(R,6,99):4*ri(R,3,50);return mk(`${p}% de ${n}`,n*p/100)}
   if(O.neg){const[a,b]=ints(R,2,12);return mk(`${fmt(a)} × ${par(b)}`,a*b)}return taula(R,o,12)}
  if(x<.4){const n=ri(R,2,15);return mk(`√${n*n}`,n)}if(O.neg&&x<.75){const[a,b]=ints(R,2,12);return mk(`${fmt(a*b)} ÷ ${par(a)}`,b)}return R()<.5?taula(R,o,12):G.M6(o,R,{})}
};
/* una operació: o = s/r/m/d, set = Q/M5/M6/E1/E2, O = {neg,dec} → {q,res,ans} */
function op(o,set,R,O){return G[set](o,R,O||{})}
function rng(){return Math.random}

/* ---------- interfície ---------- */
let C=null,P=null;// C = context de l'app; P = partida en marxa
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LV=()=>(C.UN[C.S.who].L==='E'||C.UN[C.S.who].L==='F')?'E':'M';
function cfg(){const d=DEF[LV()],c=(C.S.qzCfg||{})[C.S.who]||{};const dif=TRACK[c.dif]?c.dif:d.dif;return{t:c.t||d.t,g:d.g.map((x,i)=>(c.g&&c.g[i])||x),dif,track:TRACK[dif],neg:!!c.neg,dec:!!c.dec}}
function st(){const p=C.P();const q=p.qz||(p.qz={niv:1,volta:1,rec:{},hist:[],lli:{ops:['s','r'],n:0,t:120},recL:{}});const n=TRACK[cfg().dif].length;if(q.volta>n){q.volta=n;q.niv=1}return q}
const min=s=>s%60?`${Math.floor(s/60)?Math.floor(s/60)+' min ':''}${s%60} s`:`${s/60} minut${s>60?'s':''}`;
const clock=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const dt=()=>{const d=new Date();return`${d.getDate()}/${d.getMonth()+1}`};
const setOf=q=>cfg().track[Math.min(q.volta,cfg().track.length)-1];
const lliSet=()=>{const L=st().lli,c=cfg();return SETS[L.set]?L.set:c.track[c.track.length>1?1:0]};

function home(){stop();C.show('qz');const q=st(),c=cfg(),done=q.fi,V=c.track.length,set=setOf(q);
 const path=NIVS.map((n,i)=>{const k=i+1,cur=!done&&k===q.niv,ok=done||k<q.niv,r=q.rec[set+'-'+k];
  return`<button class="qzl ${cur?'cur':''} ${ok?'ok':''}" ${ok||cur?`data-qzn="${k}"`:'disabled'} title="${ok?'Superat: pots tornar a jugar-lo':cur?'Nivell actual':'Encara no'}"><b>${ok?'✓':cur?'▶':'🔒'} ${k}</b><span>${n.n}</span><small>objectiu ${c.g[i]}${r!=null?` · rècord ${r}`:''}</small></button>`}).join('');
 const L=q.lli,h=q.hist.slice(-8).reverse(),ls=lliSet();
 $('#qzOut').innerHTML=`<div class="qzhead"><h2 class="q" style="margin:0">⏱️ Quinzet</h2><button class="btn alt sm" id="qzCfg">Ajustos (pare)</button></div>
 <p class="note" style="margin:4px 0 16px">Fes tantes operacions de cap com pugues abans que s'acabe el temps.</p>
 <div class="card qzc"><h3>Joc per nivells ${V>1?`<span class="badge">volta ${q.volta} de ${V}</span>`:''} <span class="badge">${SETS[set]}</span></h3>
  <p class="meta">Si arribes a l'objectiu en ${min(c.t)}, passes al nivell següent. Si no, tornes a fer el mateix nivell.${q.volta>1?' En esta volta els números són més grans.':''}</p>
  <div class="qzpath">${path}</div>
  ${done?`<p class="qzwin">🏆 Has superat ${V>1?`les ${V} voltes`:'tots els nivells'} del Quinzet! Pots tornar a jugar qualsevol nivell per a batre els teus rècords.</p>`:`<button class="gonext" data-qzn="${q.niv}" style="margin:14px 0 0"><span class="gn1">▶ Juga el nivell ${q.niv}: ${NIVS[q.niv-1].n}</span><span class="gn2">Objectiu: ${c.g[q.niv-1]} bé en ${min(c.t)}</span></button>`}
 </div>
 <div class="card qzc"><h3>Mode lliure</h3><p class="meta">Tria tu què vols practicar.</p>
  <div class="qzops">${Object.keys(SIG).map(o=>`<label class="qzop"><input type="checkbox" data-qzo="${o}" ${L.ops.includes(o)?'checked':''}><b>${SIG[o]}</b><span>${NOM[o]}</span></label>`).join('')}</div>
  <div class="qzsel"><label>Quantes operacions<select id="qzN">${[[10,'10'],[20,'20'],[30,'30'],[40,'40'],[50,'50'],[0,'Totes les que pugues']].map(([v,t])=>`<option value="${v}" ${L.n===v?'selected':''}>${t}</option>`).join('')}</select></label>
  <label>Temps<select id="qzT">${[[60,'1 minut'],[120,'2 minuts'],[180,'3 minuts'],[300,'5 minuts'],[0,'Sense límit (cronòmetre)']].map(([v,t])=>`<option value="${v}" ${L.t===v?'selected':''}>${t}</option>`).join('')}</select></label>
  <label>Números<select id="qzD">${Object.keys(SETS).map(k=>`<option value="${k}" ${ls===k?'selected':''}>${SETS[k]}</option>`).join('')}</select></label></div>
  <p class="note" id="qzMsg"></p><p class="note" id="qzRecL"></p>
  <button class="btn" id="qzFree">Comença</button>
 </div>
 <div class="card qzc"><h3>Últimes partides</h3>${h.length?`<ul class="log">${h.map(x=>`<li><span>${x.d} · ${esc(x.t)}${x.sup?' ✓':''}</span><b>${x.ok} bé${x.ko?` · ${x.ko} mal`:''} · ${clock(x.s)}</b></li>`).join('')}</ul>`:'<p class="note">Encara no has jugat cap partida.</p>'}</div>`;
 C.hideBack(false);freeInfo()}

function freeRead(){if(!$('#qzN'))return Object.assign({},st().lli,{set:lliSet()});const ops=[...document.querySelectorAll('[data-qzo]')].filter(x=>x.checked).map(x=>x.dataset.qzo);return{ops,n:+$('#qzN').value,t:+$('#qzT').value,set:$('#qzD').value}}
const lkey=L=>L.ops.slice().sort().join('')+L.set;
function freeInfo(){const L=freeRead(),m=$('#qzMsg');let err='';if(!L.ops.length)err='Tria almenys una operació.';else if(!L.n&&!L.t)err='Sense límit de temps, tria quantes operacions vols fer.';
 m.textContent=err;$('#qzFree').disabled=!!err;const r=st().recL[lkey(L)];$('#qzRecL').textContent=r?`El teu rècord amb estes operacions i estos números: ${String(r).replace('.',',')} bé per minut.`:'';if(!err){st().lli=L;C.save()}}

/* ---------- partida ---------- */
function start(mode,arg){stop();const q=st(),c=cfg();let g;const O={neg:c.neg,dec:c.dec};
 if(mode==='joc'){const k=arg,n=NIVS[k-1],set=setOf(q);g={mode,k,volta:q.volta,set,ops:n.ops,alt:n.alt,t:c.t,n:0,goal:c.g[k-1],label:`Nivell ${k}: ${n.n}`+(c.track.length>1?` (${SETS[set]})`:'')}}
 else{const L=freeRead();g={mode,ops:L.ops,t:L.t,n:L.n,set:L.set,label:`Lliure: ${L.ops.map(o=>SIG[o]).join(' ')} (${SETS[L.set]})`}}
 const kNeg=O.neg&&(g.set==='E1'||g.set==='E2'),kDec=O.dec&&(g.set==='M6'||g.set==='E2');
 Object.assign(g,{O,ok:0,ko:0,miss:[],i:0,cur:null,inp:'',lock:false,t0:0,last:''});P=g;
 C.show('qz','play');C.hideBack(true);
 const keys=['7','8','9','4','5','6','1','2','3','del','0','ok'].concat(kNeg?['−']:[],kDec?[',']:[]);
 $('#qzOut').innerHTML=`<div class="qzplay"><div class="qztop"><span class="qlabel">${esc(g.label)}</span><button class="btn alt sm" id="qzStop">Atura</button></div>
  <div class="qzbar"><i id="qzBar"></i></div>
  <div class="qzinfo"><span class="qzclk" id="qzClk">${g.t?clock(g.t):'0:00'}</span><span class="qzcnt"><b id="qzOk">0</b> bé · <span id="qzKo">0</span> mal${g.goal?` · objectiu <b>${g.goal}</b>`:g.n?` · de ${g.n}`:''}</span></div>
  <div class="qzq" id="qzQ" aria-live="polite"><span class="qzcd" id="qzCd">3</span></div>
  <div class="qzans" id="qzA">&nbsp;</div>
  <div class="qzkp" id="qzKp">${keys.map(k=>`<button type="button" data-qzk="${k}" ${k==='ok'?'class="okk"':''}>${k==='del'?'⌫':k==='ok'?'OK':k}</button>`).join('')}</div>
  <p class="kbh">Pots escriure amb el teclat: números${kNeg?', − (signe menys)':''}${kDec?', coma':''}, ⌫ per a esborrar i Intro per a comprovar.</p></div>`;
 let cd=3;g.cdT=setInterval(()=>{cd--;if(!P||P!==g)return;if(cd>0){$('#qzCd').textContent=cd}else{clearInterval(g.cdT);go()}},700)}
function go(){const g=P;g.t0=performance.now();next();g.tick=setInterval(tick,100);tick()}
function tick(){const g=P;if(!g||!g.t0)return;const el=(performance.now()-g.t0)/1000;
 if(g.t){const left=g.t-el;$('#qzClk').textContent=clock(left);$('#qzBar').style.width=Math.max(0,left/g.t*100)+'%';$('#qzClk').classList.toggle('low',left<=10);if(left<=0)end()}
 else{$('#qzClk').textContent=clock(el);$('#qzBar').style.width=g.n?((g.ok+g.ko)/g.n*100)+'%':'0%'}}
function next(){const g=P;if(g.n&&g.ok+g.ko>=g.n){end();return}
 const o=g.alt?g.ops[g.i%g.ops.length]:g.ops[Math.floor(Math.random()*g.ops.length)];let x,tries=0;
 do{x=op(o,g.set,rng(),g.O)}while(x.q===g.last&&++tries<10);g.last=x.q;g.cur=x;g.i++;g.inp='';g.lock=false;
 $('#qzQ').innerHTML=esc(x.q).replace(/ ([+−×÷]) /g,' <span class="qzs">$1</span> ')+' <span class="qzs">=</span>';paintA()}
function paintA(cls){const a=$('#qzA');a.className='qzans'+(cls?' '+cls:'');a.innerHTML=P.inp?esc(P.inp):'<span class="qzph">?</span>'}
function key(k){const g=P;if(!g||!g.cur||g.lock)return;
 if(k==='del'){g.inp=g.inp.slice(0,-1);paintA();return}
 if(k==='ok'){if(g.inp&&g.inp!=='−')check();return}
 if(k==='−'){g.inp=g.inp.startsWith('−')?g.inp.slice(1):'−'+g.inp;paintA();return}
 if(k===','){if(!g.inp.includes(',')){g.inp=(g.inp.replace('−','')?g.inp:g.inp+'0')+',';paintA()}return}
 if(!/^\d$/.test(k)||g.inp.length>=7)return;g.inp+=k;paintA();
 if(g.inp.length>=g.cur.ans.length)check()}
const val=s=>parseFloat(s.replace('−','-').replace(',','.'));
function check(){const g=P,x=g.cur,ok=Math.abs(val(g.inp)-x.res)<1e-9;g.lock=true;
 if(ok){g.ok++;$('#qzOk').textContent=g.ok;paintA('ok');setTimeout(()=>{if(P===g&&g.t0)next()},140)}
 else{g.ko++;$('#qzKo').textContent=g.ko;g.miss.push({q:x.q,r:g.inp,c:x.ans});$('#qzA').className='qzans ko';$('#qzA').innerHTML=`<s>${esc(g.inp)}</s> <b>${esc(x.ans)}</b>`;setTimeout(()=>{if(P===g&&g.t0)next()},900)}}
function stop(){if(!P)return;clearInterval(P.tick);clearInterval(P.cdT);P.t0=0;P=null}

function end(){const g=P;if(!g||!g.t0)return;const secs=Math.min(g.t||1e9,(performance.now()-g.t0)/1000);clearInterval(g.tick);g.t0=0;P=null;
 const q=st(),c=cfg(),p=C.P(),n=g.ok+g.ko,pm=secs>0?Math.round(g.ok/(secs/60)*10)/10:0,V=c.track.length;let msg='',sup=false,rec=false,btn='';
 if(g.mode==='joc'){const rk=g.set+'-'+g.k;if(q.rec[rk]==null||g.ok>q.rec[rk]){rec=q.rec[rk]!=null;q.rec[rk]=g.ok}
  sup=g.ok>=g.goal;const cur=!q.fi&&g.k===q.niv&&g.volta===q.volta;
  if(sup&&cur){if(q.niv<NIVS.length){q.niv++;msg=`Objectiu aconseguit! 🎉 Passes al nivell ${q.niv}: ${NIVS[q.niv-1].n}.`}
   else if(q.volta<V){q.volta++;q.niv=1;msg=`Has superat tots els nivells! 🎉 Comença la volta ${q.volta} (${SETS[setOf(q)]}), amb números més grans.`}
   else{q.fi=1;msg='Has superat tot el Quinzet! 🏆'}}
  else if(sup)msg='Objectiu aconseguit! 🎉';
  else msg=`Et falten ${g.goal-g.ok} per a arribar a ${g.goal}. Torna-ho a provar: ho tornaràs a fer millor!`;
  btn=sup&&cur&&!q.fi?`<button class="btn" data-qzn="${q.niv}">Juga el nivell ${q.niv}</button>`:`<button class="btn" data-qzn="${g.k}">${sup?'Torna a jugar-lo':'Torna-ho a provar'}</button>`}
 else{const k=lkey(g);if(g.ok&&(q.recL[k]==null||pm>q.recL[k])){rec=q.recL[k]!=null;q.recL[k]=pm}
  msg=g.ok===n&&n?'Totes bé! 🎉':g.ok>=n*.8?'Molt bé!':'Bé! Mira a baix les que has fallat.';btn=`<button class="btn" id="qzAgain">Una altra</button>`}
 const rid=Date.now();q.hist.push({id:rid,d:dt(),m:g.mode,t:g.label,ok:g.ok,ko:g.ko,s:Math.round(secs),sup,rk:g.mode==='joc'?g.set+'-'+g.k:'L'+lkey(g),pm});if(q.hist.length>60)q.hist.shift();
 p.log.push({id:rid,d:dt(),t:'Quinzet · '+g.label,ok:g.ok,n});if(p.log.length>80)p.log.shift();
 const d=C.today();if(n&&!p.days.includes(d)){p.days.push(d);if(p.days.length>400)p.days.shift()}C.save();
 if(window.SEG&&n)try{SEG.sessio({tema:'Quinzet · '+g.label+(g.mode==='joc'?` · objectiu ${g.goal} en ${min(g.t)} · ${sup?'superat':'no superat'}`:''),ok:g.ok,n,segons:secs,errades:g.miss.map(m=>({p:m.q,r:m.r,c:m.c}))})}catch(e){}
 C.show('qz','res');C.hideBack(false);
 $('#qzOut').innerHTML=`<div class="qzres"><p class="qlabel">Quinzet · ${esc(g.label)}</p>
  <p class="score">${g.ok}<small style="font-size:.4em"> bé</small></p>
  <p class="meta" style="font-size:17px">${g.ko} mal · ${clock(secs)} · ${String(pm).replace('.',',')} bé per minut${rec&&g.ok?' · <b>nou rècord!</b>':''}</p>
  <p class="q" style="font-size:24px">${msg}</p>
  ${g.miss.length?`<h3>Per a repassar</h3><ul class="qzmiss">${g.miss.map(m=>`<li>${esc(m.q)} = <b>${esc(m.c)}</b> <small>(vas posar ${esc(m.r)})</small></li>`).join('')}</ul>`:''}
  <div class="row" style="margin-top:14px">${btn}<button class="btn alt" id="qzHome">Torna al Quinzet</button></div></div>`}

/* ---------- ajustos (amb la clau o el PIN del pare) ---------- */
function settings(){const c=cfg(),q=st();
 C.modal(`<h2>Ajustos del Quinzet · ${esc(C.S.who)}</h2>
 <label class="qzrow" style="flex-wrap:wrap">Dificultat <select id="qzcD" style="width:100%">${Object.keys(TRACK).map(k=>`<option value="${k}" ${c.dif===k?'selected':''}>${TRNOM[k]}</option>`).join('')}</select></label>
 <p class="note" style="margin:0 0 6px">La volta 1 sempre és el Quinzet clàssic: sumes i restes fins a 20, taules fins al 12 i les seues divisions. Les voltes següents usen els números del curs.</p>
 <label class="qzrow">Amb nombres negatius (1r i 2n d'ESO) <input type="checkbox" id="qzcN" ${c.neg?'checked':''} style="width:24px;height:24px"></label>
 <label class="qzrow">Amb decimals (6è i 2n d'ESO) <input type="checkbox" id="qzcC" ${c.dec?'checked':''} style="width:24px;height:24px"></label>
 <label class="qzrow">Temps de cada partida <select id="qzcT">${[60,90,120,150,180].map(v=>`<option value="${v}" ${c.t===v?'selected':''}>${min(v)}</option>`).join('')}</select></label>
 <p class="note" style="margin:8px 0 0">Objectiu de cada nivell: quantes operacions bé ha de fer en el temps.</p>
 ${NIVS.map((n,i)=>`<label class="qzrow">${i+1}. ${n.n} <input type="number" min="1" max="200" id="qzcG${i}" value="${c.g[i]}"></label>`).join('')}
 <p class="note">Ara està en el nivell ${q.niv}${c.track.length>1?`, volta ${q.volta} de ${c.track.length}`:''}.</p>
 <div class="row" style="margin-top:12px"><button class="btn" id="qzcSave">Guarda</button><button class="btn alt" id="qzcDef">Valors per defecte</button><button class="btn alt" id="qzcX">Tanca</button></div>
 <div class="row" style="margin-top:10px"><button class="btn alt sm" id="qzcReset">Torna a començar el joc des del nivell 1</button></div>`)}
function saveSettings(def){const S=C.S;S.qzCfg=S.qzCfg||{};if(def)delete S.qzCfg[S.who];else{const g=NIVS.map((_,i)=>Math.max(1,Math.min(200,Math.round(+$('#qzcG'+i).value)||DEF[LV()].g[i])));S.qzCfg[S.who]={t:+$('#qzcT').value,g,dif:$('#qzcD').value,neg:$('#qzcN').checked,dec:$('#qzcC').checked}}
 const q=st();if(q.fi&&q.volta<cfg().track.length)delete q.fi;C.save();C.closeModal();home()}

/* informe per a pares (dins de renderReport, amb S.who ja canviat) */
function report(p,who,del){const q=p.qz;del=del||(()=>'');if(!q||!q.hist.length)return'<h3>Quinzet</h3><p class="note">Encara no ha jugat al Quinzet.</p>';const c=cfg(),V=c.track.length;
 return`<h3>Quinzet</h3><p>${q.fi?'Ha superat tot el Quinzet 🏆':`Va pel nivell ${q.niv} (${NIVS[q.niv-1].n})${V>1?`, volta ${Math.min(q.volta,V)} de ${V}`:''}`} · dificultat: ${TRNOM[c.dif]}${c.neg?' · amb negatius':''}${c.dec?' · amb decimals':''} · objectius: ${c.g.join(', ')} en ${min(c.t)}.</p>
 <table><tr><th>Data</th><th>Partida</th><th>Bé</th><th>Mal</th><th>Temps</th><th></th></tr>${q.hist.map((x,i)=>[x,i]).slice(-10).reverse().map(([x,i])=>`<tr><td>${x.d}</td><td>${esc(x.t)}${x.sup?' ✓':''}</td><td class="n">${x.ok}</td><td class="n">${x.ko}</td><td class="n">${clock(x.s)}</td><td>${del(who,'qz',i)}</td></tr>`).join('')}</table>`}
/* rècords tornats a calcular després d'esborrar partides (només les que porten clau) */
function recalc(q){const R={},RL={},legacy=q.hist.some(h=>!h.rk);
 for(const h of q.hist){if(!h.rk)continue;if(h.rk[0]==='L'){if(h.pm!=null){const k=h.rk.slice(1);RL[k]=Math.max(RL[k]||0,h.pm)}}else R[h.rk]=Math.max(R[h.rk]||0,h.ok)}
 if(legacy){Object.assign(q.rec,R);Object.assign(q.recL,RL)}else{q.rec=R;q.recL=RL}}

function bind(){
 document.addEventListener('click',e=>{if(!C)return;const t=e.target.closest('[data-qzn],[data-qzk],#qzCfg,#qzFree,#qzStop,#qzHome,#qzAgain,#qzcSave,#qzcDef,#qzcX,#qzcReset');if(!t)return;
  if(t.dataset.qzn){start('joc',+t.dataset.qzn);return}
  if(t.dataset.qzk){key(t.dataset.qzk);return}
  switch(t.id){case'qzFree':case'qzAgain':start('lliure');break;
   case'qzStop':stop();C.back();break;case'qzHome':home();break;
   case'qzCfg':C.withPin(settings);break;case'qzcSave':saveSettings(false);break;case'qzcDef':saveSettings(true);break;case'qzcX':C.closeModal();break;
   case'qzcReset':{const q=st();q.niv=1;q.volta=1;delete q.fi;C.save();C.closeModal();home();break}}});
 document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('.qzc')&&(e.target.dataset.qzo||/^qz[NTD]$/.test(e.target.id)))freeInfo()});
 document.addEventListener('keydown',e=>{if(!P||!P.t0||e.ctrlKey||e.metaKey||e.altKey)return;if(!$('#modal').hidden)return;
  if(/^\d$/.test(e.key)){e.preventDefault();key(e.key)}else if(e.key==='-'&&$('[data-qzk="−"]')){e.preventDefault();key('−')}else if((e.key===','||e.key==='.')&&$('[data-qzk=","]')){e.preventDefault();key(',')}
  else if(e.key==='Backspace'){e.preventDefault();key('del')}else if(e.key==='Enter'){e.preventDefault();key('ok')}
  else if(e.key==='Escape'){e.preventDefault();stop();C.back()}})}

window.QZ={op,NIVS,DEF,SETS,TRACK,SIG,fmt,
 init(ctx){C=ctx;bind()},home,stop,report,recalc,settings,
 playing:()=>!!P};
})();
