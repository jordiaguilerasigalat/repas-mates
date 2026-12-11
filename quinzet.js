// Quinzet: càlcul mental contra rellotge.
//  · Mode joc: sumes → restes → sumes i restes alternades → multiplicacions → divisions → tot combinat.
//    Si arriba a l'objectiu (p. ex. 40 bé en 2 minuts) passa al nivell següent; si no, torna a fer el mateix nivell.
//    Quan supera «tot combinat» comença una volta nova amb números una mica més grans (3 voltes).
//  · Mode lliure: tria operacions, quantes, temps i dificultat.
// Els números sempre es poden fer de cap i depenen del curs (5è comença més fàcil que 1r d'ESO).
(function(){
const SIG={s:'+',r:'−',m:'×',d:'÷'};
const NOM={s:'Sumes',r:'Restes',m:'Multiplicacions',d:'Divisions'};
const NIVS=[{ops:['s'],n:'Sumes'},{ops:['r'],n:'Restes'},{ops:['s','r'],alt:1,n:'Sumes i restes alternades'},{ops:['m'],n:'Multiplicacions'},{ops:['d'],n:'Divisions'},{ops:['s','r','m','d'],n:'Tot combinat'}];
const VOLTES=3;
/* objectius per defecte (encerts en el temps donat). El pare els pot canviar a «Ajustos». */
const DEF={M:{t:120,g:[40,35,35,35,30,30],tier:1},E:{t:120,g:[45,40,40,40,35,35],tier:2}};
const ri=(R,a,b)=>a+Math.floor(R()*(b-a+1));
/* dos sumands segons la dificultat (1 = la més fàcil, 4 = la més difícil) */
function sumands(R,t){
 if(t<=1)return R()<.3?[ri(R,2,10),ri(R,2,10)]:[ri(R,11,89),ri(R,2,9)];
 if(t===2){const a=ri(R,11,79),b=ri(R,11,100-a);return R()<.5?[a,b]:[b,a]}
 if(t===3)return R()<.35?[ri(R,1,8)*100+ri(R,1,9)*10,ri(R,1,9)*10]:[ri(R,21,99),ri(R,11,99)];
 return R()<.4?[ri(R,11,69)*10,ri(R,11,29)*10]:[ri(R,101,499),ri(R,11,99)]}
/* dos factors */
function factors(R,t){let f;
 if(t<=1)f=[ri(R,2,9),ri(R,2,9)];
 else if(t===2)f=R()<.2?[ri(R,2,9),R()<.6?10:100]:[ri(R,2,10),ri(R,2,12)];
 else if(t===3)f=R()<.5?[ri(R,2,9),ri(R,2,9)*10]:[ri(R,2,9),ri(R,11,19)];
 else{const x=R();f=x<.3?[ri(R,11,15),ri(R,11,15)]:x<.65?[ri(R,3,9),ri(R,21,35)]:[ri(R,2,9)*10,ri(R,2,9)*10]}
 return R()<.5?f:[f[1],f[0]]}
/* una operació: {a,b,o,res,q} */
function op(o,t,R){let a,b,res;
 if(o==='s'){[a,b]=sumands(R,t);res=a+b}
 else if(o==='r'){const[x,y]=sumands(R,t);a=x+y;if(R()<.5){b=y;res=x}else{b=x;res=y}}
 else if(o==='m'){[a,b]=factors(R,t);res=a*b}
 else{const[x,y]=factors(R,t);a=x*y;/* es dividix per un factor «de taula» quasi sempre */const sm=Math.min(x,y),bg=Math.max(x,y);if(bg>12||R()<.7){b=sm;res=bg}else{b=bg;res=sm}}
 return{a,b,o,res,q:`${a} ${SIG[o]} ${b}`}}
function rng(){return Math.random}

/* ---------- interfície ---------- */
let C=null,G=null;// C = context de l'app; G = partida en marxa
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LV=()=>(C.UN[C.S.who].L==='E'||C.UN[C.S.who].L==='F')?'E':'M';
function cfg(){const d=DEF[LV()],c=(C.S.qzCfg||{})[C.S.who]||{};return{t:c.t||d.t,g:d.g.map((x,i)=>(c.g&&c.g[i])||x),tier:d.tier}}
function st(){const p=C.P();return p.qz||(p.qz={niv:1,volta:1,rec:{},hist:[],lli:{ops:['s','r'],n:0,t:120,dif:1},recL:{}})}
const min=s=>s%60?`${Math.floor(s/60)?Math.floor(s/60)+' min ':''}${s%60} s`:`${s/60} minut${s>60?'s':''}`;
const clock=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const tierOf=v=>Math.min(4,cfg().tier+v-1);
const dt=()=>{const d=new Date();return`${d.getDate()}/${d.getMonth()+1}`};

function home(){stop();C.show('qz');const q=st(),c=cfg(),done=q.fi;
 const path=NIVS.map((n,i)=>{const k=i+1,cur=!done&&k===q.niv,ok=done||k<q.niv,r=q.rec[q.volta+'-'+k];
  return`<button class="qzl ${cur?'cur':''} ${ok?'ok':''}" ${ok||cur?`data-qzn="${k}"`:'disabled'} title="${ok?'Superat: pots tornar a jugar-lo':cur?'Nivell actual':'Encara no'}"><b>${ok?'✓':cur?'▶':'🔒'} ${k}</b><span>${n.n}</span><small>objectiu ${c.g[i]}${r!=null?` · rècord ${r}`:''}</small></button>`}).join('');
 const L=q.lli,h=q.hist.slice(-8).reverse();
 $('#qzOut').innerHTML=`<div class="qzhead"><h2 class="q" style="margin:0">⏱️ Quinzet</h2><button class="btn alt sm" id="qzCfg">Ajustos (pare)</button></div>
 <p class="note" style="margin:4px 0 16px">Fes tantes operacions de cap com pugues abans que s'acabe el temps.</p>
 <div class="card qzc"><h3>Joc per nivells <span class="badge">volta ${q.volta} de ${VOLTES}</span></h3>
  <p class="meta">Si arribes a l'objectiu en ${min(c.t)}, passes al nivell següent. Si no, tornes a fer el mateix nivell.${q.volta>1?' En esta volta els números són més grans.':''}</p>
  <div class="qzpath">${path}</div>
  ${done?`<p class="qzwin">🏆 Has superat les ${VOLTES} voltes del Quinzet! Pots tornar a jugar qualsevol nivell per a batre els teus rècords.</p>`:`<button class="gonext" data-qzn="${q.niv}" style="margin:14px 0 0"><span class="gn1">▶ Juga el nivell ${q.niv}: ${NIVS[q.niv-1].n}</span><span class="gn2">Objectiu: ${c.g[q.niv-1]} bé en ${min(c.t)}</span></button>`}
 </div>
 <div class="card qzc"><h3>Mode lliure</h3><p class="meta">Tria tu què vols practicar.</p>
  <div class="qzops">${Object.keys(SIG).map(o=>`<label class="qzop"><input type="checkbox" data-qzo="${o}" ${L.ops.includes(o)?'checked':''}><b>${SIG[o]}</b><span>${NOM[o]}</span></label>`).join('')}</div>
  <div class="qzsel"><label>Quantes operacions<select id="qzN">${[[10,'10'],[20,'20'],[30,'30'],[40,'40'],[50,'50'],[0,'Totes les que pugues']].map(([v,t])=>`<option value="${v}" ${L.n===v?'selected':''}>${t}</option>`).join('')}</select></label>
  <label>Temps<select id="qzT">${[[60,'1 minut'],[120,'2 minuts'],[180,'3 minuts'],[300,'5 minuts'],[0,'Sense límit (cronòmetre)']].map(([v,t])=>`<option value="${v}" ${L.t===v?'selected':''}>${t}</option>`).join('')}</select></label>
  <label>Dificultat<select id="qzD">${[[1,'Com al joc'],[2,'Més difícil'],[3,'Molt difícil']].map(([v,t])=>`<option value="${v}" ${L.dif===v?'selected':''}>${t}</option>`).join('')}</select></label></div>
  <p class="note" id="qzMsg"></p><p class="note" id="qzRecL"></p>
  <button class="btn" id="qzFree">Comença</button>
 </div>
 <div class="card qzc"><h3>Últimes partides</h3>${h.length?`<ul class="log">${h.map(x=>`<li><span>${x.d} · ${esc(x.t)}${x.sup?' ✓':''}</span><b>${x.ok} bé${x.ko?` · ${x.ko} mal`:''} · ${clock(x.s)}</b></li>`).join('')}</ul>`:'<p class="note">Encara no has jugat cap partida.</p>'}</div>`;
 C.hideBack(false);freeInfo()}

function freeRead(){if(!$('#qzN'))return Object.assign({},st().lli);const ops=[...document.querySelectorAll('[data-qzo]')].filter(x=>x.checked).map(x=>x.dataset.qzo);return{ops,n:+$('#qzN').value,t:+$('#qzT').value,dif:+$('#qzD').value}}
const lkey=L=>L.ops.slice().sort().join('')+L.dif;
function freeInfo(){const L=freeRead(),m=$('#qzMsg');let err='';if(!L.ops.length)err='Tria almenys una operació.';else if(!L.n&&!L.t)err='Sense límit de temps, tria quantes operacions vols fer.';
 m.textContent=err;$('#qzFree').disabled=!!err;const r=st().recL[lkey(L)];$('#qzRecL').textContent=r?`El teu rècord amb estes operacions i esta dificultat: ${r} bé per minut.`:'';if(!err){st().lli=L;C.save()}}

/* ---------- partida ---------- */
function start(mode,arg){stop();const q=st(),c=cfg();let g;
 if(mode==='joc'){const k=arg,n=NIVS[k-1];g={mode,k,volta:q.volta,ops:n.ops,alt:n.alt,t:c.t,n:0,goal:c.g[k-1],tier:tierOf(q.volta),label:`Nivell ${k}: ${n.n}`+(q.volta>1?` (volta ${q.volta})`:'')}}
 else{const L=freeRead();g={mode,ops:L.ops,t:L.t,n:L.n,tier:Math.min(4,c.tier+L.dif-1),dif:L.dif,label:`Lliure: ${L.ops.map(o=>SIG[o]).join(' ')}`}}
 Object.assign(g,{ok:0,ko:0,miss:[],i:0,cur:null,inp:'',lock:false,t0:0,last:''});G=g;
 C.show('qz','play');C.hideBack(true);
 $('#qzOut').innerHTML=`<div class="qzplay"><div class="qztop"><span class="qlabel">${esc(g.label)}</span><button class="btn alt sm" id="qzStop">Atura</button></div>
  <div class="qzbar"><i id="qzBar"></i></div>
  <div class="qzinfo"><span class="qzclk" id="qzClk">${g.t?clock(g.t):'0:00'}</span><span class="qzcnt"><b id="qzOk">0</b> bé · <span id="qzKo">0</span> mal${g.goal?` · objectiu <b>${g.goal}</b>`:g.n?` · de ${g.n}`:''}</span></div>
  <div class="qzq" id="qzQ" aria-live="polite"><span class="qzcd" id="qzCd">3</span></div>
  <div class="qzans" id="qzA">&nbsp;</div>
  <div class="qzkp" id="qzKp">${['7','8','9','4','5','6','1','2','3','del','0','ok'].map(k=>`<button type="button" data-qzk="${k}" ${k==='ok'?'class="okk"':''}>${k==='del'?'⌫':k==='ok'?'OK':k}</button>`).join('')}</div>
  <p class="kbh">Pots escriure amb el teclat: números, ⌫ per a esborrar i Intro per a comprovar.</p></div>`;
 let cd=3;g.cdT=setInterval(()=>{cd--;if(!G||G!==g)return;if(cd>0){$('#qzCd').textContent=cd}else{clearInterval(g.cdT);go()}},700)}
function go(){const g=G;g.t0=performance.now();next();g.tick=setInterval(tick,100);tick()}
function tick(){const g=G;if(!g||!g.t0)return;const el=(performance.now()-g.t0)/1000;
 if(g.t){const left=g.t-el;$('#qzClk').textContent=clock(left);$('#qzBar').style.width=Math.max(0,left/g.t*100)+'%';$('#qzClk').classList.toggle('low',left<=10);if(left<=0)end(false)}
 else{$('#qzClk').textContent=clock(el);$('#qzBar').style.width=g.n?((g.ok+g.ko)/g.n*100)+'%':'0%'}}
function next(){const g=G;if(g.n&&g.ok+g.ko>=g.n){end(false);return}
 const o=g.alt?g.ops[g.i%g.ops.length]:g.ops[Math.floor(Math.random()*g.ops.length)];let x,tries=0;
 do{x=op(o,g.tier,rng())}while(x.q===g.last&&++tries<10);g.last=x.q;g.cur=x;g.i++;g.inp='';g.lock=false;
 $('#qzQ').innerHTML=`${x.a} <span class="qzs">${SIG[x.o]}</span> ${x.b} <span class="qzs">=</span>`;paintA()}
function paintA(cls){const a=$('#qzA');a.className='qzans'+(cls?' '+cls:'');a.innerHTML=G.inp?esc(G.inp):'<span class="qzph">?</span>'}
function key(k){const g=G;if(!g||!g.cur||g.lock)return;
 if(k==='del'){g.inp=g.inp.slice(0,-1);paintA();return}
 if(k==='ok'){if(g.inp)check();return}
 if(!/^\d$/.test(k)||g.inp.length>=6)return;g.inp+=k;paintA();
 if(g.inp.length>=String(g.cur.res).length)check()}
function check(){const g=G,x=g.cur,ok=+g.inp===x.res;g.lock=true;
 if(ok){g.ok++;$('#qzOk').textContent=g.ok;paintA('ok');setTimeout(()=>{if(G===g&&g.t0)next()},140)}
 else{g.ko++;$('#qzKo').textContent=g.ko;g.miss.push({q:x.q,r:g.inp,c:x.res});$('#qzA').className='qzans ko';$('#qzA').innerHTML=`<s>${esc(g.inp)}</s> <b>${x.res}</b>`;setTimeout(()=>{if(G===g&&g.t0)next()},900)}}
function stop(){if(!G)return;clearInterval(G.tick);clearInterval(G.cdT);G.t0=0;G=null}

function end(){const g=G;if(!g||!g.t0)return;const secs=Math.min(g.t||1e9,(performance.now()-g.t0)/1000);clearInterval(g.tick);g.t0=0;G=null;
 const q=st(),c=cfg(),p=C.P(),n=g.ok+g.ko,pm=secs>0?Math.round(g.ok/(secs/60)*10)/10:0;let msg='',sup=false,rec=false,btn='';
 if(g.mode==='joc'){const rk=g.volta+'-'+g.k;if(q.rec[rk]==null||g.ok>q.rec[rk]){rec=q.rec[rk]!=null;q.rec[rk]=g.ok}
  sup=g.ok>=g.goal;const cur=!q.fi&&g.k===q.niv&&g.volta===q.volta;
  if(sup&&cur){if(q.niv<NIVS.length){q.niv++;msg=`Objectiu aconseguit! 🎉 Passes al nivell ${q.niv}: ${NIVS[q.niv-1].n}.`}
   else if(q.volta<VOLTES){q.volta++;q.niv=1;msg=`Has superat tots els nivells! 🎉 Comença la volta ${q.volta}, amb números més grans.`}
   else{q.fi=1;msg=`Has superat les ${VOLTES} voltes del Quinzet! 🏆`}}
  else if(sup)msg='Objectiu aconseguit! 🎉';
  else msg=`Et falten ${g.goal-g.ok} per a arribar a ${g.goal}. Torna-ho a provar: ho tornaràs a fer millor!`;
  btn=sup&&cur&&!q.fi?`<button class="btn" data-qzn="${q.niv}">Juga el nivell ${q.niv}</button>`:`<button class="btn" data-qzn="${g.k}">${sup?'Torna a jugar-lo':'Torna-ho a provar'}</button>`}
 else{const k=lkey(g);if(g.ok&&(q.recL[k]==null||pm>q.recL[k])){rec=q.recL[k]!=null;q.recL[k]=pm}
  msg=g.ok===n&&n?'Totes bé! 🎉':g.ok>=n*.8?'Molt bé!':'Bé! Mira a baix les que has fallat.';btn=`<button class="btn" id="qzAgain">Una altra</button>`}
 q.hist.push({d:dt(),m:g.mode,t:g.label,ok:g.ok,ko:g.ko,s:Math.round(secs),sup});if(q.hist.length>60)q.hist.shift();
 p.log.push({d:dt(),t:'Quinzet · '+g.label,ok:g.ok,n});if(p.log.length>80)p.log.shift();
 const d=C.today();if(n&&!p.days.includes(d)){p.days.push(d);if(p.days.length>400)p.days.shift()}C.save();
 if(window.SEG&&n)try{SEG.sessio({tema:'Quinzet · '+g.label+(g.mode==='joc'?` · objectiu ${g.goal} en ${min(g.t)} · ${sup?'superat':'no superat'}`:''),ok:g.ok,n,segons:secs,errades:g.miss.map(m=>({p:m.q,r:m.r,c:String(m.c)}))})}catch(e){}
 C.show('qz','res');C.hideBack(false);
 $('#qzOut').innerHTML=`<div class="qzres"><p class="qlabel">Quinzet · ${esc(g.label)}</p>
  <p class="score">${g.ok}<small style="font-size:.4em"> bé</small></p>
  <p class="meta" style="font-size:17px">${g.ko} mal · ${clock(secs)} · ${String(pm).replace('.',',')} bé per minut${rec&&g.ok?' · <b>nou rècord!</b>':''}</p>
  <p class="q" style="font-size:24px">${msg}</p>
  ${g.miss.length?`<h3>Per a repassar</h3><ul class="qzmiss">${g.miss.map(m=>`<li>${esc(m.q)} = <b>${m.c}</b> <small>(vas posar ${esc(m.r)})</small></li>`).join('')}</ul>`:''}
  <div class="row" style="margin-top:14px">${btn}<button class="btn alt" id="qzHome">Torna al Quinzet</button></div></div>`}

/* ---------- ajustos (amb la clau o el PIN del pare) ---------- */
function settings(){const c=cfg(),q=st();
 C.modal(`<h2>Ajustos del Quinzet · ${esc(C.S.who)}</h2><p class="note">Objectiu de cada nivell: quantes operacions bé ha de fer en el temps.</p>
 <label class="qzrow">Temps de cada partida <select id="qzcT">${[60,90,120,150,180].map(v=>`<option value="${v}" ${c.t===v?'selected':''}>${min(v)}</option>`).join('')}</select></label>
 ${NIVS.map((n,i)=>`<label class="qzrow">${i+1}. ${n.n} <input type="number" min="1" max="200" id="qzcG${i}" value="${c.g[i]}"></label>`).join('')}
 <p class="note">Ara està en el nivell ${q.niv}, volta ${q.volta}.</p>
 <div class="row" style="margin-top:12px"><button class="btn" id="qzcSave">Guarda</button><button class="btn alt" id="qzcDef">Valors per defecte</button><button class="btn alt" id="qzcX">Tanca</button></div>
 <div class="row" style="margin-top:10px"><button class="btn alt sm" id="qzcReset">Torna a començar el joc des del nivell 1</button></div>`)}
function saveSettings(def){const S=C.S;S.qzCfg=S.qzCfg||{};if(def)delete S.qzCfg[S.who];else{const g=NIVS.map((_,i)=>Math.max(1,Math.min(200,Math.round(+$('#qzcG'+i).value)||DEF[LV()].g[i])));S.qzCfg[S.who]={t:+$('#qzcT').value,g}}C.save();C.closeModal();home()}

/* informe per a pares (dins de renderReport, amb S.who ja canviat) */
function report(p){const q=p.qz;if(!q||!q.hist.length)return'<h3>Quinzet</h3><p class="note">Encara no ha jugat al Quinzet.</p>';const c=cfg();
 return`<h3>Quinzet</h3><p>${q.fi?`Ha superat les ${VOLTES} voltes 🏆`:`Va pel nivell ${q.niv} (${NIVS[q.niv-1].n}), volta ${q.volta} de ${VOLTES}`} · objectius: ${c.g.join(', ')} en ${min(c.t)}.</p>
 <table><tr><th>Data</th><th>Partida</th><th>Bé</th><th>Mal</th><th>Temps</th></tr>${q.hist.slice(-8).reverse().map(x=>`<tr><td>${x.d}</td><td>${esc(x.t)}${x.sup?' ✓':''}</td><td class="n">${x.ok}</td><td class="n">${x.ko}</td><td class="n">${clock(x.s)}</td></tr>`).join('')}</table>`}

function bind(){
 document.addEventListener('click',e=>{if(!C)return;const t=e.target.closest('[data-qzn],[data-qzk],#qzCfg,#qzFree,#qzStop,#qzHome,#qzAgain,#qzcSave,#qzcDef,#qzcX,#qzcReset');if(!t)return;
  if(t.dataset.qzn){start('joc',+t.dataset.qzn);return}
  if(t.dataset.qzk){key(t.dataset.qzk);return}
  switch(t.id){case'qzFree':case'qzAgain':start('lliure');break;
   case'qzStop':stop();C.back();break;case'qzHome':home();break;
   case'qzCfg':C.withPin(settings);break;case'qzcSave':saveSettings(false);break;case'qzcDef':saveSettings(true);break;case'qzcX':C.closeModal();break;
   case'qzcReset':{const q=st();q.niv=1;q.volta=1;delete q.fi;C.save();C.closeModal();home();break}}});
 document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('.qzc')&&(e.target.dataset.qzo||/^qz[NTD]$/.test(e.target.id)))freeInfo()});
 document.addEventListener('keydown',e=>{if(!G||!G.t0||e.ctrlKey||e.metaKey||e.altKey)return;if(!$('#modal').hidden)return;
  if(/^\d$/.test(e.key)){e.preventDefault();key(e.key)}else if(e.key==='Backspace'){e.preventDefault();key('del')}else if(e.key==='Enter'){e.preventDefault();key('ok')}
  else if(e.key==='Escape'){e.preventDefault();stop();C.back()}})}

window.QZ={op,NIVS,DEF,VOLTES,SIG,
 init(ctx){C=ctx;bind()},home,stop,report,
 playing:()=>!!G};
})();
