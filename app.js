// Unitats sense fitxes impreses (només a la web): pensament computacional i proves de competència
const NOFX=new Set(['PC','CP']);
// Fitxes de classe en PDF per unitat (alumne:unitat → carpeta).
const CLASSE={'M:1':'fitxes-classe/5e-u1-nombres-naturals','M:2':'fitxes-classe/5e-u2-multiplicacio-potencies','M:3':'fitxes-classe/5e-u3-divisio-multiples-divisors','M:4':'fitxes-classe/5e-u4-figures-geometriques','M:5':'fitxes-classe/5e-u5-fraccions-comparacio','M:6':'fitxes-classe/5e-u6-fraccions-suma-resta','M:7':'fitxes-classe/5e-u7-nombres-decimals','M:8':'fitxes-classe/5e-u8-operacions-decimals','M:9':'fitxes-classe/5e-u9-unitats-mesura','M:10':'fitxes-classe/5e-u10-arees','M:11':'fitxes-classe/5e-u11-sistema-sexagesimal','M:12':'fitxes-classe/5e-u12-probabilitat-estadistica','E:12':'fitxes-classe/1eso-u12-estadistica-probabilitat','E:11':'fitxes-classe/1eso-u11-funcions','E:10':'fitxes-classe/1eso-u10-perimetres-arees','E:9':'fitxes-classe/1eso-u9-quadrilaters-circumferencia','E:8':'fitxes-classe/1eso-u8-triangles','E:7':'fitxes-classe/1eso-u7-rectes-angles','E:6':'fitxes-classe/1eso-u6-proporcionalitat','E:5':'fitxes-classe/1eso-u5-algebra','E:4':'fitxes-classe/1eso-u4-decimals','E:2':'fitxes-classe/1eso-u2-enters','E:1':'fitxes-classe/1eso-u1-divisibilitat','E:3':'fitxes-classe/1eso-u3-fraccions'};
// Aplicació: perfils, unitats, sessions amb repetició espaiada, errades, teoria, informe.
{
const $=s=>document.querySelector(s);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const G={};M.G.forEach(g=>G[g.id]=g);const UN=window.UNITATS;
const KEY='repas-mates-v1';
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.p)S={who:'Marc',plus:{},unit:{},p:{}};
S.curs=S.curs||{};
/* perfils extra (a banda de Marc i Emma): usen les unitats del curs triat */
S.extra=S.extra||[];const BASES=Object.keys(UN);for(const x of S.extra)if(UN[x.b]&&!UN[x.n])UN[x.n]=UN[x.b];if(!UN[S.who])S.who=BASES[0];
for(const w of Object.keys(UN))S.p[w]=Object.assign({sk:{},err:[],log:[],days:[],n:0,ok:0,wk:null},S.p[w]||{});
let lastReal=S.who;
/* «Visitant» no guarda res: el seu progrés només viu mentre la pestanya està oberta */
/* mode pare: el que fa el pare dins de Marc o Emma és de prova. Es guarden els ajustos (S.curs, S.plus, S.qzCfg, calendari…), però el progrés (S.p) queda com estava.
   save(true) sí que guarda el progrés: esborrar, recuperar una còpia, esborrar registres de l'informe. */
var pinOK=false;
const esPare=()=>window.SEG&&SEG.connectat?SEG.esPare():pinOK;
const stored=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const save=force=>{try{let o=S;if(S.who!=='Visitant')lastReal=S.who;if(S.p.Visitant||S.who==='Visitant'){o=Object.assign({},S,{p:Object.assign({},S.p),who:lastReal});delete o.p.Visitant}
 if(force!==true&&esPare()){const sp=stored().p||{};o=Object.assign({},o,{p:Object.assign({},o.p)});for(const w in o.p)if(sp[w])o.p[w]=sp[w]}
 localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
/* torna a llegir el progrés guardat (descarta les proves del pare) */
function fromStore(){const sp=stored().p||{};for(const w of Object.keys(S.p))if(w!=='Visitant'&&sp[w])S.p[w]=Object.assign({sk:{},err:[],log:[],days:[],n:0,ok:0,wk:null},sp[w])}
const triat=()=>{try{return sessionStorage.getItem('rm-who')==='1'}catch(e){return false}};
if(window.SEG)SEG.qui(()=>triat()?S.who:'');
const P=()=>S.p[S.who];
const today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const GAP=[1,1,2,4,7,15,30];const GOAL=5;const weekNo=()=>Math.floor((today()+3)/7);
const weekN=p=>p.wk&&p.wk.w===weekNo()?p.wk.n:0;
const rseed=()=>Math.floor(Math.random()*2**31);
/* unitats de l'alumne actual */
function units(who){who=who||S.who;const U=UN[who];const base=U.u.map(([id,n,gs])=>({id,n,gs,L:U.L,plus:false}));
 const pv=(U.prev?U.prev.u:[]).map(([id,n,gs])=>({id,n,gs,L:U.prev.L,plus:false,prev:true}));
 return (S.plus[who]?base.concat(U.plus.u.map(([id,n,gs])=>({id,n,gs,L:U.plus.L,plus:true}))):base).concat(pv)}
/* les fitxes impreses (sèries A i B) estan congelades amb els cursos de 2026-27: Marc = 5è (+ Avançat 6è), Emma = 1r ESO (+ Avançat 2n ESO).
   fxQ dona la part «a=…&u=…» de la fitxa d'una unitat segons el seu nivell, o '' si no n'hi ha.
   Els cursos nous tenen fitxes pròpies congelades a fitxes-curs.html?c=… (FXC). */
const FXK={M:['Marc',''],E:['Emma','']},FXC={P:['6e','6è'],F:['2eso','2n ESO'],G:['3eso','3r ESO'],H:['4eso','4t ESO']};
const fxQ=u=>{const k=FXK[u.L],n=u.id.replace(/^[AR]/,'');return k&&!FXC[u.L]&&/^\d+$/.test(n)&&!NOFX.has(u.id)?`a=${k[0]}&u=${k[1]}${n}`:''};
/* enllaç a la fitxa (sèrie A o fitxes del curs) d'una unitat; f = número de fitxa */
const fxA=(u,f)=>{const n=u.id.replace(/^[AR]/,''),c=FXC[u.L];if(c)return /^\d+$/.test(n)?`fitxes-curs.html?c=${c[0]}&a=${encodeURIComponent(c[1])}&u=${n}${f?'&f='+f:''}`:'';const q=fxQ(u);return q?`fitxes.html?${q}${f?'&f='+f:''}`:''};
/* etiqueta curta d'una unitat: «Unitat 3», «Avançat 3», «Repàs 3» */
const uTag=u=>u.plus?'Avançat '+u.id.slice(1):u.prev?'Repàs '+u.id.slice(1):/^\d/.test(u.id)?'Unitat '+u.id:u.id;
const skills=u=>u.gs.map(g=>g.includes('|')?g:g+'|'+u.L).filter(k=>G[k.split('|')[0]]);
const allSkills=()=>[...new Set(units().flatMap(u=>u.prev?skills(u).filter(k=>P().sk[k]):skills(u)))];
const gOf=k=>G[k.split('|')[0]],LOf=k=>k.split('|')[1];
const st=k=>P().sk[k];
const lvl=k=>{const s=st(k);return s?Math.min(s.b,4)/4:0};
const mastery=u=>{const ks=skills(u);return ks.reduce((a,k)=>a+lvl(k),0)/ks.length};
const curUnit=()=>S.unit[S.who]||'1';
const streak=()=>{const ds=new Set(P().days);let d=today();if(!ds.has(d))d--;let n=0;while(ds.has(d)){n++;d--}return n};
/* half: encertat a la segona oportunitat (Jordi 15/12). Compta mig punt; per a la repetició espaiada és com un encert amb ajuda
   (no puja de nivell i torna demà), no va a les errades pendents i es guarda a p.si (pestanya «Segons intents»). */
function record(k,ok,seed,helped,pb,given,half){const p=P(),d=today();const s=p.sk[k]||(p.sk[k]={b:0,d:d,n:0,ok:0,last:null});
 s.n++;p.n++;if(ok){const v=half?.5:1;s.ok+=v;p.ok+=v}
 if(half){const dd=new Date();(p.si=p.si||[]).push({k,dt:`${dd.getDate()}/${dd.getMonth()+1}`,g:half.g,pb:pb?{q:pb.q,fig:pb.fig,a:pb.a,st:pb.st}:null});if(p.si.length>150)p.si.shift()}
 if(ok&&!helped&&!half){s.b=Math.min(s.b+1,GAP.length-1);s.d=d+GAP[s.b]}else if(ok){s.d=d+1}else{s.b=Math.max(0,s.b-2);s.d=d+1}
 s.last=ok?1:0;if(window.PREMIS&&!half)PREMIS.answer(p,ok);
 if(!ok){p.err=p.err.filter(e=>!(e.k===k&&e.s===seed));p.err.push({k,s:seed,g:given,pb:pb?{q:pb.q,fig:pb.fig,proto:pb.proto,a:pb.a,st:pb.st,u:pb.u}:null});if(p.err.length>40)p.err.shift();
  const dd=new Date();(p.hx=p.hx||[]).push({k,dt:`${dd.getDate()}/${dd.getMonth()+1}`,g:given,pb:pb?{q:pb.q,fig:pb.fig,a:pb.a,st:pb.st}:null});if(p.hx.length>150)p.hx.shift()}
 if(!p.days.includes(d)){p.days.push(d);if(p.days.length>400)p.days.shift()}save()}
const dOf=k=>{const s=P().sk[k];const b=s?s.b:0;return b<=1?1:b<=3?2:3};
const gen=(k,seed,d)=>{const g=gOf(k);const R=M.rng(seed);R.d=d||dOf(k);return g.g(R,LOf(k))};

/* ---------- capçalera i inici ---------- */
function renderHead(){const PV=VIEW==='pare',PM=esPare();document.body.dataset.who=PV?'Pare':S.who;const ex=S.extra.some(x=>x.n===S.who);document.body.style.setProperty('--c',ex?'#7a3fb8':'');document.body.style.setProperty('--band',ex?'#6a34a3':'');if(!ex){document.body.style.removeProperty('--c');document.body.style.removeProperty('--band')}
 $('#who').innerHTML=(PM?`<button class="chip ${PV?'on':''}" id="pareTab">👨‍👧 Panell del pare</button>`:'')+Object.keys(UN).filter(w=>w!=='Visitant'||(S.who==='Visitant'&&!PM)).map(w=>`<button class="chip ${w===S.who&&!PV?'on':''}" data-w="${esc(w)}">${esc(w)}<small>${UN[w].curs}</small></button>`).join('')+(PM?'':`<button class="chip" id="addWho" title="Entra com a visitant">+ Visitant</button>`);
 $("#sub").textContent=PV?'Panell del pare':UN[S.who].curs+(PM?' · 👀 mode pare (de prova, no compta)':'');$('#plus').parentElement.hidden=PV;
 $('#plus').checked=!!S.plus[S.who];$('#plusTxt').textContent=`Mostra també el nivell avançat (${UN[S.who].plus.nom.split('· ')[1]})`}
function nextAction(){const p=P();if(p.saved)return['resume','Continua on ho vas deixar',`${p.saved.label} · exercici ${p.saved.i+1} de ${p.saved.list.length}`];
 if(p.dd!==today())return['daily','Fes la sessió d\'hui','10 exercicis variats, uns 10 minuts'];
 {const ce=window.CAL&&CAL.soon(S,S.who);if(ce&&CAL.left(ce)>0&&CAL.left(ce)<=2&&p.calx!==today())return['calx','Fes un examen de prova',`Tens examen ${CAL.quan(CAL.left(ce))}: ${calName(ce)}`]}
 if(p.err.length)return['err',`Repassa les errades (${p.err.length})`,'Ja has fet la sessió d\'hui. Ara toca arreglar el que ha costat.'];
 return['prob','Fes un repte de problemes','Ja ho has fet tot per hui! Si vols més: fàcil → mitjà → difícil.']}
/* ---------- premis i rècords (premis.js) ---------- */
function pctx(){const q=P().qz||{};const qr=Object.values(q.rec||{}).filter(x=>typeof x==='number');return{streak:streak(),trophies:units().filter(u=>!u.prev&&mastery(u)>=.8).map(u=>uTag(u)+': '+u.n),
 extra:[['rep','Escalador','🧗','reptes de problemes superats',[1,5,15,40],c=>c.r.ladder||0,'repte de problemes superat'],['qz','Calculista','⏱️','nivells del Quinzet jugats',[1,3,6,12],()=>Object.keys(q.rec||{}).length,'nivell del Quinzet jugat']],
 records:[['⏱️ Millor Quinzet',qr.length?Math.max(...qr):null,true]]}}
/* ---------- calendari d'exàmens de l'escola (calendari.js) ---------- */
const uName=id=>{const u=findU(id)||(UN[S.who].u.map(([i,n])=>({id:i,n,plus:false})).find(x=>x.id===id));return u?(/^\d/.test(id)?`unitat ${id} (${u.n})`:u.n):id};
const calName=e=>e.t?e.t:e.u.map(uName).join(', ');
const calArg=e=>e.u.length===1?e.u[0]:'MIX:R:'+e.u.join('.')+'|10';
const calPrint=e=>e.u.length===1?exUrl(e.u[0]+':10'):exUrl('R:'+e.u.join('.'));
function calRender(){if(!window.CAL)return;const ce=CAL.soon(S,S.who);let h='';
 if(ce){const n=CAL.left(ce);h+=n===0?`<div class="calban dia"><h3>🍀 Hui tens l'examen: ${esc(calName(ce))}</h3><p>Molta sort! Si tens un moment, fes un repàs ràpid.</p><div class="row"><button class="btn sm" data-pu="${esc(ce.u[0])}">Repàs ràpid</button></div></div>`
  :`<div class="calban"><h3>📅 Examen el ${CAL.fmt(ce.d)}<span class="calcount">${CAL.quan(n)}</span></h3><p>${esc(calName(ce))}${ce.t&&ce.u.length?' · '+esc(ce.u.map(uName).join(', ')):''}. La sessió d'hui en trau més exercicis.</p><div class="row">${ce.u.filter(findU).map(u=>`<button class="btn alt sm" data-pu="${esc(u)}">Practica ${/^\d/.test(u)?'la unitat '+esc(u):esc(uName(u))}</button>`).join('')}<button class="btn sm" data-xc="${ce.id}">Examen de prova</button><a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="${calPrint(ce)}">🖨️ Imprimix-ne un</a></div></div>`}
 for(const e of CAL.pending(S,S.who))h+=`<div class="calban"><h3>Com t'ha anat l'examen?</h3><p>${esc(calName(e))} (${CAL.fmt(e.d)}). Si vols, escriu la nota que has tret:</p><div class="row"><input class="calnota" id="cn_${e.id}" inputmode="decimal" placeholder="Nota" aria-label="Nota de l'examen"><button class="btn sm" data-cnota="${e.id}">Guarda</button><button class="btn alt sm" data-camaga="${e.id}">Ara no</button></div></div>`;
 $('#calBan').innerHTML=h;
 const up=CAL.upcoming(S,S.who),fets=CAL.list(S,S.who).filter(e=>e.nota!=null).slice(-4).reverse();
 $('#calCard').innerHTML=`<h3 style="margin:0 0 6px">📅 Exàmens de l'escola</h3>${up.length?`<ul class="call">${up.map(e=>`<li><span><b>${CAL.fmt(e.d)}</b> · ${CAL.quan(CAL.left(e))}<small>${esc(calName(e))}</small></span><button class="btn alt sm" data-cdel="${e.id}" aria-label="Esborra'l">✕</button></li>`).join('')}</ul>`:'<p class="note">Apunta ací els exàmens del cole i la web t\'ajudarà a preparar-los els dies d\'abans.</p>'}
  ${fets.length?`<p class="note" style="margin:6px 0 2px">Notes de l'escola:</p><ul class="call">${fets.map(e=>`<li><span>${esc(calName(e))}<small>${CAL.fmt(e.d)}</small></span><b>${M.fmt(e.nota)}</b></li>`).join('')}</ul>`:''}<div class="row"><button class="btn sm" id="calAdd">+ Afig un examen</button></div>`}
function pzRender(){if(!window.PREMIS)return;const p=P(),c=pctx();const nw=PREMIS.check(p,c).med;save();
 $('#pzCard').innerHTML=`<h3 style="margin:0 0 6px">🏆 Els meus premis</h3><div class="pzhome"><span class="pzc">${PREMIS.count(p,c)}</span><span style="font-weight:800">medalles i trofeus</span><button class="btn alt sm" id="pzOpen">Obri la vitrina</button></div>${nw.length?`<p class="note"><b>Nou!</b> ${nw.map(esc).join(' · ')}</p>`:''}<p class="pznext">${PREMIS.next(p,c)}</p>`}
function renderHome(){renderHead();const p=P();const sv=p.saved;const na=nextAction();
 $('#goNext').innerHTML=`<span class="gn1">▶ ${esc(na[1])}</span><span class="gn2">${esc(na[2])}</span>`;$('#goNext').dataset.act=na[0];
 $('#resume').innerHTML=sv?`<div class="card resume"><div><b>Tens una sessió guardada</b><br><span>${esc(sv.label)} · vas per l'exercici ${sv.i+1} de ${sv.list.length} (${M.fmt(sv.ok)} encerts)</span></div><div class="row"><button class="btn alt sm" id="resDel">Descarta-la</button></div></div>`:'';const FK=FXK[UN[S.who].L]||FXK.M,FC0=FXC[UN[S.who].L];$('#fxLink').href=FC0?`fitxes-curs.html?c=${FC0[0]}`:'fitxes.html?a='+FK[0];const triOK=i=>UN[S.who].u.some(([id])=>/^\d+$/.test(id)&&+id>i*4&&+id<=i*4+4),triFx=!FK[1]||!!FC0;$('#triLinks').innerHTML=['1r','2n','3r'].map((t,i)=>!triOK(i)||!triFx?'':`<a class="btn alt" style="text-decoration:none;display:inline-flex;align-items:center" href="${FC0?`fitxes-curs.html?c=${FC0[0]}&a=${encodeURIComponent(FC0[1])}`:`fitxes.html?a=${FK[0]}`}&u=T${i+1}">${t} trimestre (unitats ${i*4+1}-${i*4+4})</a>`).join('');$('#triExams').innerHTML=['1r','2n','3r'].map((t,i)=>{if(!triOK(i))return'';const lx=(P().ex||[]).filter(e=>e.u==='T'+(i+1)).pop();return`<button class="btn alt" data-xu="T${i+1}">Examen del ${t} trimestre${lx?` · últim: ${M.fmt(lx.nota)}`:''}</button><a class="btn alt" style="text-decoration:none;display:inline-flex;align-items:center" href="${exUrl('T'+(i+1))}">🖨️ Imprimix-lo</a>`}).join('');
 $('#stStreak').textContent=streak();$('#stDone').textContent=p.n;$('#stAcc').textContent=p.n?Math.round(p.ok/p.n*100)+'%':'–';
 const wn=weekN(p);$('#week').innerHTML=`Objectiu de la setmana: ${Array.from({length:GOAL},(_,i)=>`<i class="${i<wn?'on':''}"></i>`).join('')} ${wn>=GOAL?'aconseguit! 🎉':`${wn} de ${GOAL} sessions`}`;
 $('#errTxt').textContent=p.err.length?`Tens ${p.err.length} exercici${p.err.length>1?'s':''} per a tornar a fer.`:'No tens errades pendents.';{const eu=errExUrl();$('#errEx').innerHTML=eu?`<a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="${eu}">🖨️ Examen de les meues errades</a>`:''}$('#goErr').disabled=!p.err.length;
 const us=units(),cu=curUnit();
 $('#unitSub').textContent=`Els exercicis seguixen les unitats del curs. Tria la unitat que fan ara a classe i la sessió d'hui en traurà més.`;
 $('#unitRow').innerHTML=`<label for="unitSel">Ara a classe estem en la</label><select id="unitSel">${UN[S.who].u.map(([id,n])=>`<option value="${id}" ${id===cu?'selected':''}>${/^\d/.test(id)?'unitat '+id+': ':''}${esc(n)}</option>`).join('')}</select>`;
 const card=u=>{const m=mastery(u),ks=skills(u),seen=ks.filter(k=>st(k)).length,num=/^\d+$/.test(u.id),fet=num&&!u.plus&&/^\d+$/.test(cu)&&+u.id<+cu;return`<div class="un ${u.id===cu&&!u.plus?'cur':''} ${num||u.plus||u.prev?'':'xtra'} ${u.plus||u.prev?'plusu':''}"><h3 data-tu="${u.id}" style="cursor:pointer" title="Obri el tema"><span class="nb">${u.plus||u.prev?u.id.slice(1):u.id}</span>${esc(u.n)}${u.id===cu&&!u.plus?'<span class="badge cur">▶ a classe</span>':''}${fet?'<span class="badge fet" title="Ja l\'heu fet a classe">✓ feta</span>':''}${!num&&!u.plus&&!u.prev?'<span class="badge">extra</span>':''}${m>=.8?'<span class="badge m">🏅</span>':''}</h3>
  <div class="bar"><i style="width:${Math.round(m*100)}%"></i></div><p class="meta">${ks.length} tipus d'exercici · ${seen?`${Math.round(m*100)}% dominat`:'sense començar'}</p>
  <div class="row"><button class="btn" data-pu="${u.id}">Practica</button><button class="btn alt" data-tu="${u.id}">Obri el tema</button><button class="btn alt" data-xu="${u.id}">Examen</button><a class="btn alt" style="text-decoration:none;display:inline-flex;align-items:center" href="${exUrl(u.id+':10')}">🖨️ Examen per imprimir</a>${!fxA(u)?'':`<a class="btn alt" style="text-decoration:none;display:inline-flex;align-items:center" href="${fxA(u)}">Fitxes</a>`}</div></div>`};
 $('#units').innerHTML=us.filter(u=>!u.plus&&!u.prev).map(card).join('');
 const pl=us.filter(u=>u.plus),pv=us.filter(u=>u.prev);$('#plusBox').innerHTML=(pl.length?`<h2 class="sec">${UN[S.who].plus.nom}</h2><p class="secp">Per a anar més enllà del curs.</p><div class="units">${pl.map(card).join('')}</div>`:'')
  +(pv.length?`<details class="prevBox" ${S.prevOpen&&S.prevOpen[S.who]?'open':''}><summary class="sec">${UN[S.who].prev.nom}</summary><p class="secp">Les unitats del curs passat, per a repassar. El que ja havies fet continua guardat i la sessió d'hui te'l torna a preguntar de tant en tant.</p><div class="units">${pv.map(card).join('')}</div></details>`:'');
 $('#log').innerHTML=p.log.slice(-6).reverse().map(l=>`<li><span>${l.d} · ${esc(l.t)}</span><b>${M.fmt(l.ok)}/${l.n}</b></li>`).join('')||'<li>Encara no hi ha cap sessió.</li>';
 calRender();pzRender();
 resetUI(false)}
function resetUI(ask){$('#resetRow').innerHTML=ask?`<span>Segur que vols esborrar tot el progrés de ${esc(S.who)}?</span><button class="btn sm" id="resetYes">Sí, esborra</button><button class="btn alt sm" id="resetNo">No</button>${S.extra.some(x=>x.n===S.who)?`<button class="btn alt sm" id="delWho">Esborra el perfil de ${esc(S.who)}</button>`:''}`:`<button class="btn alt sm" id="resetBtn">Esborra el progrés de ${esc(S.who)}</button>`}
let VIEW='home',VARG=null,NAV=[],BACKING=false;
function show(v,arg){if(!BACKING&&(v!==VIEW||arg!==VARG)){if(VIEW!=='end'&&!(VIEW==='quiz'&&v==='end')){NAV.push({v:VIEW,a:VARG});try{history.pushState({n:NAV.length},'')}catch(e){}}}
 if(window.visita&&v!=='home'&&(v!==VIEW||arg!==VARG))visita('mates/'+v+((v==='unit'||v==='resum')&&arg?'/'+arg:''));
 if(v==='home')NAV=[];VIEW=v;VARG=arg??null;
 for(const s of['home','quiz','end','unit','report','resum','qz','pare'])$('#'+s).hidden=s!==v;try{sessionStorage.setItem('rm-pv',v==='pare'?'1':'')}catch(e){}if(v!=='qz'&&window.QZ){QZ.stop();document.body.classList.remove('qzp')}document.body.classList.toggle('v-quiz',v==='quiz');if(v!=='quiz')scReset();$('#backF').hidden=v==='home'||v==='pare';window.scrollTo(0,0)}
/* tornar arrere: botó flotant i botó del navegador */
function goBack(){if(VIEW==='quiz'&&Q&&!Q.asked&&(Q.i>0||Q.done)){askLeave();return}
 if(VIEW==='qz'&&VARG&&window.QZ){BACKING=true;try{QZ.home()}finally{BACKING=false}return}
 let t=NAV.pop();while(t&&(t.v==='quiz'||t.v==='end'||(t.v==='qz'&&(t.a||VIEW==='qz'))))t=NAV.pop();if(!t)t={v:'home'};
 BACKING=true;try{if(t.v==='unit'&&findU(t.a))showUnit(t.a);else if(t.v==='resum'&&findU(t.a))showResum(t.a);else if(t.v==='report')renderReport();else if(t.v==='qz'&&window.QZ)QZ.home();else{renderHome();show('home')}}finally{BACKING=false}}
window.addEventListener('popstate',()=>{if(VIEW==='quiz'&&Q&&!Q.asked&&(Q.i>0||Q.done)){try{history.pushState({},'')}catch(e){}askLeave();return}goBack()});
function askLeave(){$('#leave').hidden=false;$('#leave').scrollIntoView({block:'nearest'})}
/* guardar la sessió a mitges */
function saveSession(){if(!Q)return;if(Q.kind==='prob'&&Q.done&&Q.i===Q.list.length-1&&!ladderNext())return;const i=Q.done?Q.i+1:Q.i;if(i>=Q.list.length)return;
 P().saved={kind:Q.kind,arg:Q.arg,label:Q.label,list:Q.list,i,ok:Q.ok,miss:Q.miss,half:Q.half,med0:[...Q.med0],when:Date.now()};save()}
function resumeSession(){const sv=P().saved;if(!sv)return;delete P().saved;save();
 Q={kind:sv.kind,arg:sv.arg,list:sv.list,i:sv.i,ok:sv.ok,miss:sv.miss||[],half:sv.half||[],label:sv.label,snap:window.PREMIS?PREMIS.snap(P(),pctx()):null,t0:Date.now(),med0:new Set(sv.med0||[])};show('quiz');renderQ()}
function leaveQuiz(keep){if(keep)saveSession();if(Q)Q.asked=true;$('#leave').hidden=true;goBack()}
/* còpia del progrés en un fitxer */
function exportData(){if(esPare())fromStore();const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=document.createElement('a');const d=new Date();
 a.href=URL.createObjectURL(b);a.download=`repas-mates-${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function importData(f){const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||!o.p)throw 0;for(const w in UN)if(o.p[w])S.p[w]=Object.assign({sk:{},err:[],log:[],days:[],n:0,ok:0,wk:null},o.p[w]);save(true);if(VIEW==='pare'){renderPare();$('#pIoMsg').textContent='Progrés recuperat.'}else{renderHome();$('#ioMsg').textContent='Progrés recuperat.'}}catch(e){$(VIEW==='pare'?'#pIoMsg':'#ioMsg').textContent='Eixe fitxer no és una còpia vàlida.'}};r.readAsText(f)}
const findU=id=>units().find(u=>u.id===id);
/* exàmens a mida: tria temes i quantes preguntes de cada un (10 en total) */
const exUrl=t=>`examen.html?a=${encodeURIComponent(S.who)}&t=${encodeURIComponent(t)}`;
let MIX={},MIXR=new Set(),MIXM='n',MIXN=10;
function mixSpec(){return MIXM==='r'?(MIXR.size?'R:'+units().filter(u=>MIXR.has(u.id)).map(u=>u.id).join('.'):''):units().filter(u=>MIX[u.id]>0).map(u=>u.id+':'+MIX[u.id]).join(',')}
const durOf=n=>((EXAM.DUR.find(x=>x[1]===n)||[n+' preguntes'])[0]).toLowerCase();
/* examen de les errades: tipus fallats (tots o d'una unitat) */
function errExUrl(uid){const u=uid&&findU(uid);const ks=EXAM.errKeys(P(),u?new Set(skills(u)):null);return ks.length?exUrl('E')+'&k='+encodeURIComponent(ks.join(','))+(u?'&eu='+encodeURIComponent(u.id):''):''}
function mixOpen(){const l0=document.querySelector('#mbox .mixl'),sc=l0?l0.scrollTop:0;const us=units();const tot=MIXM==='r'?MIXN:us.reduce((a,u)=>a+(MIX[u.id]||0),0);const sp=mixSpec();const ready=MIXM==='r'?MIXR.size>0:tot===MIXN;
 modal(`<h2>Examen a mida</h2><div class="row" style="margin:0 0 8px"><button type="button" class="btn ${MIXM==='n'?'':'alt'} sm" data-mxm="n">Tria quantes de cada unitat</button><button type="button" class="btn ${MIXM==='r'?'':'alt'} sm" data-mxm="r">🎲 Mescla a l'atzar les que tries</button></div>
 <p class="note" style="margin:0 0 8px"><label style="font-weight:800">Durada: <select id="mixDur">${EXAM.DUR.map(([m,n])=>`<option value="${n}" ${n===MIXN?'selected':''}>${m} (${n} preguntes)</option>`).join('')}</select></label> Sempre val 10 punts. El temps aproximat ix a l'examen, segons els exercicis que toquen.</p>
 <p class="note" style="margin:0 0 8px">${MIXM==='r'?`Marca les unitats que vols. La web reparte les ${MIXN} preguntes a l'atzar (almenys una de cada si n'hi ha prou), i cada examen nou ix diferent.`:`Tria quantes preguntes vols de cada unitat. En total han de ser <b>${MIXN}</b>.`}</p>
 <div class="mixl">${us.map(u=>`<div class="mixr"><span><b>${esc(uTag(u))}</b> ${esc(u.n)}</span><span class="mixn">${MIXM==='r'?`<button type="button" class="btn ${MIXR.has(u.id)?'':'alt'} sm" data-mxr="${u.id}" aria-pressed="${MIXR.has(u.id)}">${MIXR.has(u.id)?'✓ Triada':'Tria-la'}</button>`:`<button type="button" class="btn alt sm" data-mx="${u.id}|-1" aria-label="Una menys">−</button><b>${MIX[u.id]||0}</b><button type="button" class="btn alt sm" data-mx="${u.id}|1" aria-label="Una més">+</button>`}</span></div>`).join('')}</div>
 <p style="font-weight:800;margin:10px 0">${MIXM==='r'?(MIXR.size?`${MIXR.size} unitat${MIXR.size>1?'s':''} · durada ${durOf(MIXN)} (${MIXN} preguntes): a punt!`:'Marca almenys una unitat.'):tot===MIXN?`${MIXN} preguntes: a punt!`:tot<MIXN?`Portes ${tot} de ${MIXN}: en falten ${MIXN-tot}.`:`Portes ${tot}: en sobren ${tot-MIXN}.`}</p>
 <div class="row">${ready?`<a class="btn" style="text-decoration:none;display:inline-flex;align-items:center" href="${exUrl(sp)}&n=${MIXN}">🖨️ Imprimix</a><button class="btn alt" id="mixGo">Fes-lo en pantalla</button>`:''}${MIXM==='r'?`<button class="btn alt" id="mixAll">Totes</button>`:''}<button class="btn alt" id="mixReset">Torna a començar</button><button class="btn alt" id="mixClose">Tanca</button></div>`);const l1=document.querySelector('#mbox .mixl');if(l1)l1.scrollTop=sc;
 const sd=document.getElementById('mixDur');if(sd)sd.onchange=()=>{MIXN=+sd.value;mixOpen()}}
/* ---------- sessions ---------- */
let Q=null;
/* repte en escala: fàcil → mitjà → difícil; si falla, un altre problema del mateix nivell */
const NIV=['','fàcil','mitjà','difícil'];
function probPick(used,d){const L0=UN[S.who].L,LP=UN[S.who].plus.L;const ids=[...new Set(allSkills().filter(k=>k.startsWith('pr_')||k.startsWith('rv_')).map(k=>k.split('|')[0]).concat(M.G.filter(g=>g.id.startsWith('rv_')).map(g=>g.id)))].filter(id=>G[id]);
 const uu=new Set(used.map(k=>k.split('|')[0]));let c=ids.filter(id=>!uu.has(id));if(!c.length)c=ids;return shuf(c)[0]+'|'+(d===3?LP:L0)}
function ladderNext(){const it=Q.list[Q.list.length-1];if(it.r&&it.d===3)return false;if(Q.list.length>=15)return false;
 const d=it.r?it.d+1:it.d;Q.list.push({k:probPick(Q.list.map(x=>x.k),d),s:rseed(),d});return true}
function start(kind,arg){let list=[],label='';const d=today();
 if(kind==='daily'){const all=allSkills(),ce=window.CAL&&CAL.soon(S,S.who),cuu=(ce?ce.u:[curUnit()]).map(findU).filter(Boolean),cus=[...new Set(cuu.flatMap(skills))];
  const due=shuf(all.filter(k=>st(k)&&st(k).d<=d)).sort((a,b)=>st(a).b-st(b).b).slice(0,5);
  const curNew=shuf(cus.filter(k=>!due.includes(k))).sort((a,b)=>lvl(a)-lvl(b));const nCur=ce?Math.max(6,9-due.length):Math.max(3,7-due.length);
  const fresh=shuf(all.filter(k=>!st(k)&&!due.includes(k)&&!cus.includes(k)));
  let ks=due.concat(curNew.slice(0,nCur));if(ce)for(const k of shuf(cus)){if(ks.length>=Math.min(8,cus.length+due.length))break;if(!ks.includes(k))ks.push(k)}for(const k of fresh){if(ks.length>=10)break;ks.push(k)}
  for(const k of shuf(all)){if(ks.length>=10)break;ks.push(k)}
  list=shuf(ks.slice(0,10)).map(k=>({k,s:rseed()}));label=ce?"Sessió d'hui · prepara l'examen":"Sessió d'hui"}
 else if(kind==='err'){const uk=arg?new Set(skills(findU(arg))):null;list=shuf(P().err.filter(e=>G[e.k.split('|')[0]]&&(!uk||uk.has(e.k)))).slice(0,10).map(e=>({k:e.k,s:e.s,re:1,pb:e.pb}));label=arg?`Errades de la unitat ${arg}`:'Les meues errades'}
 else if(kind==='prob'){list=[{k:probPick([],1),s:rseed(),d:1}];P().rp=P().rp&&P().rp.d===today()?{d:today(),n:P().rp.n+1}:{d:today(),n:1};save();label=`Repte de problemes${P().rp.n>1?' nº '+P().rp.n+' d\'hui':''}`}
 else if(kind==='unit'){const u=findU(arg);const ks=skills(u);list=Array.from({length:10},(_,i)=>({k:ks[i%ks.length],s:rseed()}));list=shuf(list);label=`Unitat ${u.id}: ${u.n}`}
 else if(kind==='exam'){const us=EXAM.units(UN,S.who),sd=rseed(),[a0,an]=String(arg).split('|'),t=/^T\d$/.test(a0)?a0:a0.startsWith('MIX:')?a0.slice(4):a0+':10';const parts=EXAM.parse(t,us,sd,+an||0);if(!parts.length)return;
  list=EXAM.list(parts,sd);label='Examen · '+EXAM.title(t,parts)}
 else if(kind==='skill'){list=Array.from({length:8},()=>({k:arg,s:rseed()}));label=gOf(arg).n}
 if(!list.length)return;
 Q={kind,arg,list,i:0,ok:0,miss:[],half:[],label,t0:Date.now(),med0:new Set(units().filter(u=>mastery(u)>=.8).map(u=>u.id))};show('quiz');renderQ()}
function renderQ(){const it=Q.list[Q.i];$('#leave').hidden=true;if(!$('#scratch').hidden)setTimeout(scOpen,0);if(!it.pb&&!it.d)it.d=dOf(it.k);const pb=it.pb?JSON.parse(JSON.stringify(it.pb)):gen(it.k,it.s,it.d);Q.pb=pb;Q.done=false;Q.helped=0;Q.t2=null;
 if(Q.kind==='prob'){$('#qLabel').textContent=`${Q.label} · nivell ${NIV[it.d]} (${it.d} de 3)`;$('#qProg').style.width=((it.d-1)/3*100)+'%'}else if(it.qn){$('#qLabel').textContent=`${Q.label} · pregunta ${it.qn}${it.al?' '+it.al+')':''} de 10`;$('#qProg').style.width=(Q.i/Q.list.length*100)+'%'}else{$('#qLabel').textContent=`${Q.label} · ${Q.i+1} de ${Q.list.length}`;$('#qProg').style.width=(Q.i/Q.list.length*100)+'%'}
 $('#qIns').textContent=(Q.kind==='skill'?'':gOf(it.k).n+'  ')+(it.d?'●'.repeat(it.d)+'○'.repeat(3-it.d):'')+(it.pt?'  · '+EXAM.pts(it.pt):'');
 $('#qQ').innerHTML=pb.q;const fig=pb.proto!=null?W.proto(pb.proto):pb.fig;$('#qFig').innerHTML=fig?`<div class="figw">${fig}</div>`:'';$('#qGrid').classList.toggle('hasfig',!!fig||/<table|<svg/.test(pb.q));
 const h=$('#qA');delete h.dataset.lock;Q.w=(W[pb.a.t]||W.num)(h,pb.a,pb,submit);
 if(!Q.w.auto)h.insertAdjacentHTML('beforeend',`<div class="row" style="margin-top:12px"><button class="btn" id="chk">Comprova</button></div>`);
 const c=$('#chk');if(c)c.onclick=submit;
 keypad(h);
 h.querySelectorAll('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit()}}));
 const fi=h.querySelector('input,svg.w');if(fi&&window.matchMedia('(pointer:fine)').matches)setTimeout(()=>fi.focus(),60);
 $('#help').className='help';$('#help').innerHTML='';$('#helpBtn').hidden=Q.kind==='exam';$('#helpBtn').textContent='Ajuda pas a pas';
 const fb=$('#fb');fb.className='fb';fb.innerHTML='';$('#next').hidden=true}
/* teclat numèric en pantalla (mòbils i tauletes, o si es demana) */
const coarse=()=>window.matchMedia('(pointer:coarse)').matches;
function keypad(h){const ins=[...h.querySelectorAll('input.n')];if(!ins.length||Q.pb.a.t==='txt')return;let cur=ins[0];
 ins.forEach(i=>i.addEventListener('focus',()=>cur=i));const on=coarse()||S.kp;
 if(coarse())ins.forEach(i=>i.setAttribute('inputmode','none'));
 const keys=['7','8','9','4','5','6','1','2','3','−','0',','];
 const box=document.createElement('div');box.className='kp';box.hidden=!on;
 box.innerHTML=keys.map(k=>`<button type="button" data-k="${k}">${k}</button>`).join('')+'<button type="button" data-k="del" aria-label="Esborra">⌫</button>'+(ins.length>1?'<button type="button" data-k="next">Següent casella</button>':'');
 const tg=document.createElement('button');tg.type='button';tg.className='kptg';tg.textContent=on?'Amaga el teclat':'Teclat en pantalla';
 tg.onclick=()=>{box.hidden=!box.hidden;S.kp=!box.hidden;save();tg.textContent=box.hidden?'Teclat en pantalla':'Amaga el teclat'};
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||cur.disabled)return;const k=b.dataset.k;
  if(k==='del')cur.value=cur.value.slice(0,-1);else if(k==='next'){let j=ins.indexOf(cur);for(let t=0;t<ins.length;t++){j=(j+1)%ins.length;if(!ins[j].disabled)break}cur=ins[j]}
  else if(k==='−'){cur.value=cur.value.startsWith('−')||cur.value.startsWith('-')?cur.value.slice(1):'−'+cur.value}else cur.value+=k;
  ins.forEach(i=>i.classList.toggle('kpcur',i===cur))});
 ins[0].classList.toggle('kpcur',on);const anchor=h.querySelector('.ans');anchor.after(box);box.before(tg)}
function helpStep(){if(Q.done)return;const st=Q.pb.st||[];const n=Math.min(st.length-1,Q.helped+1);if(st.length<2&&Q.helped>=1)return;
 Q.helped=Math.max(1,n);const shown=st.slice(0,Math.max(1,st.length>1?n:1));
 $('#help').className='help show';$('#help').innerHTML=`<b>Pistes</b><ol>${shown.map(s=>`<li>${s}</li>`).join('')}</ol>${Q.pb.hf?`<div class="hf">${Q.pb.hf}</div>`:''}`;
 if(shown.length>=st.length-1)$('#helpBtn').hidden=true;else $('#helpBtn').textContent='Una altra pista'}
function givenTxt(a,v){try{if(M.given){const g=M.given(a,v);if(g!=null)return g}if(a.t==='mc')return a.o[v];if(a.t==='frac')return v.n+'/'+v.d;if(a.t==='multi')return v.join(' · ');if(typeof v==='object')return null;return String(v)}catch(e){return null}}
const PRAISE=['Molt bé!','Perfecte!','Genial!','Correcte!','Així es fa!'];
function submit(){if(Q.done)return;if(Q.w.empty()){const i=$('#qA input');if(i)i.focus();return}
 const bad=v=>v!=null&&String(v).trim()&&isNaN(EQ.num(v))&&!EQ.frac(v);const gv=Q.w.get();
 if(((Q.pb.a.t==='num'||Q.pb.a.t==='multi')&&M.badInput(Q.pb.a,gv,Q.pb))||(Q.pb.a.t==='frac'&&(bad(gv.n)||bad(gv.d)))){const tip=document.querySelector('#qA .wtip')||(()=>{const p=document.createElement('p');p.className='wtip';$('#qA .ans').after(p);return p})();tip.innerHTML='<b style="color:var(--bad)">Escriu la resposta amb xifres (per exemple 800000 o 3,5). Si poses la unitat, que siga la de l\'enunciat.</b>';return}
 if(M.needUnit(Q.pb.a,gv,Q.pb)){const tip=document.querySelector('#qA .wtip')||(()=>{const p=document.createElement('p');p.className='wtip';$('#qA .ans').after(p);return p})();tip.innerHTML='<b style="color:var(--bad)">Gairebé! Falta la unitat: escriu-la al costat del número per a continuar.</b>';const i=$('#qA input');if(i)i.focus();return}
 const it=Q.list[Q.i],pb=Q.pb,ok=M.check(pb.a,gv,pb),NOTES=M.notes(pb.a,gv,pb);
 // segona oportunitat (menys als exàmens): ni solució, ni explicació, ni avisos que la donen
 if(!ok&&!Q.t2&&Q.kind!=='exam'&&EQ.retryOK($('#qA'))){Q.t2={g:givenTxt(pb.a,gv)};EQ.retry($('#qA'),pb.a,gv,pb);
  document.querySelectorAll('#qA .wtip').forEach(e=>{if(!e.closest('.ans'))e.innerHTML=''});
  // l'avís just davall de la resposta (al mòbil el quadre de baix queda amagat pel teclat en pantalla)
  const hq=$('#qA'),an=hq.querySelector('.ans')||hq.querySelector('.opts')||hq.querySelector('svg.w');if(!hq.querySelector('.seg2')){const t=document.createElement('p');t.className='seg2';t.setAttribute('role','alert');t.textContent='🔁 '+EQ.SEG;if(an&&an.parentNode===hq)an.after(t);else hq.prepend(t)}
  $('#fb').className='fb';$('#fb').innerHTML='';setTimeout(()=>beep(false),0);
  const fi=[...$('#qA').querySelectorAll('input')].find(e=>!e.disabled&&e.offsetParent);if(fi)try{fi.focus({preventScroll:true})}catch(e){}
  return}
 Q.done=true;it.r=ok;const half=ok&&Q.t2?Q.t2:null;document.querySelectorAll('#qA .seg2').forEach(e=>e.remove());if(half)it.half=1;
 const g2=givenTxt(pb.a,gv),gTxt=Q.t2&&!ok?`1r intent: ${Q.t2.g==null?'?':Q.t2.g} · 2n intent: ${g2==null?'?':g2}`:g2;
 record(it.k,ok,it.s,Q.helped>0,pb,ok?null:gTxt,half);if(half)Q.half.push({it,pb,g:half.g});if(ok){Q.ok+=half?.5:1;if(it.re){P().err=P().err.filter(e=>!(e.k===it.k&&e.s===it.s));if(window.PREMIS)PREMIS.fixed(P());save()}}else Q.miss.push({it,pb,g:gTxt});
 Q.w.lock(ok);document.querySelectorAll('#qA .kp,#qA .kptg').forEach(e=>e.remove());const c=$('#chk');if(c)c.parentNode.remove();$('#helpBtn').hidden=true;$('#help').className='help';
 const fb=$('#fb');fb.className='fb show '+(ok?'good':'bad');setTimeout(()=>beep(ok),0);
 fb.innerHTML=`<strong class="t">${ok?(half?'Correcte a la segona! Compta mig punt.':PRAISE[Math.floor(Math.random()*PRAISE.length)])+(Q.helped?' (amb ajuda)':''):Q.t2?'Tampoc és correcte.':'No és correcte.'}</strong>${NOTES.map(t=>`<p class="why">💡 ${t}</p>`).join('')}${ok?'':`${pb.a.why&&pb.a.why[gv]?`<p class="why">⚠️ ${pb.a.why[gv]}</p>`:''}<p>La resposta és: <b>${M.show(pb.a)}</b></p>`}
  ${pb.st&&pb.st.length?`<details ${ok?'':'open'}><summary><b>Com es resol</b></summary><ol>${pb.st.map(s=>`<li>${s}</li>`).join('')}</ol></details>`:''}`;
 const n=$('#next');n.hidden=false;n.textContent=Q.i+1<Q.list.length?'Següent':'Acaba';
 if(Q.kind==='prob'){n.textContent=ok?(it.d===3?'Acaba el repte 🏆':`Puja al nivell ${NIV[it.d+1]}`):'Un altre problema del mateix nivell';if(!ok)fb.insertAdjacentHTML('afterbegin','<p style="margin:0 0 6px"><b>Llig com es resol i torna-ho a provar amb un problema nou del mateix nivell.</b></p>')}
 n.focus()}
function finish(){if(window.SEG)try{SEG.sessio({tema:Q.label,ok:Q.ok,n:Q.list.length,segons:(Date.now()-(Q.t0||Date.now()))/1000,errades:Q.miss.map(({it,pb,g})=>({p:gOf(it.k).n+': '+pb.q,r:g==null?'':String(g),c:M.show(pb.a)})).concat(Q.half.map(({it,pb,g})=>({p:gOf(it.k).n+': '+pb.q,r:g==null?'':String(g),c:M.show(pb.a),s2:1})))})}catch(e){}
 const p=P(),d=new Date(),rid=Date.now();if(Q.kind==='daily')p.dd=today();p.log.push({id:rid,d:`${d.getDate()}/${d.getMonth()+1}`,t:Q.label,ok:Q.ok,n:Q.list.length,u:(Q.kind==='unit'||Q.kind==='exam'||(Q.kind==='err'&&Q.arg))?Q.arg:(Q.kind==='skill'?(units().find(u=>skills(u).includes(Q.arg))||{}).id:undefined)});if(p.log.length>80)p.log.shift();
 const w0=weekN(p);if(Q.list.length>=5)p.wk={w:weekNo(),n:w0+1};save();let r=Q.ok/Q.list.length;
 $('#eLabel').textContent=Q.label;$('#eScore').textContent=`${M.fmt(Q.ok)}/${Q.list.length}`;
 const lastIt=Q.list[Q.list.length-1],won=Q.kind==='prob'&&lastIt.r&&lastIt.d===3;if(Q.kind==='prob')$('#eScore').textContent=won?'🏆 Repte superat!':`Has arribat al nivell ${NIV[Math.max(...Q.list.map(x=>x.d))]}`;
 if(Q.kind==='exam'){const nota=Q.list.every(x=>x.pt)?Math.round(Q.list.reduce((a,x)=>a+(x.r?x.pt:0),0)*100)/100:Math.round(Q.ok/Q.list.length*100)/10;r=nota/10;(p.ex=p.ex||[]).push({id:rid,d:`${d.getDate()}/${d.getMonth()+1}`,u:Q.arg,t:Q.label.replace(/^Examen · /,''),nota});if(p.ex.length>60)p.ex.shift();save();
  $('#eScore').innerHTML=`Nota: ${M.fmt(nota)}<small style="font-size:.45em"> / 10</small>`}
 const extra=[];if(w0<GOAL&&weekN(p)>=GOAL)extra.push('Objectiu de la setmana aconseguit! 🎉');
 if(window.PREMIS){PREMIS.session(p,Q.ok,Q.list.length,weekNo(),weekN(p)>=GOAL);if(won)p.rec.ladder=(p.rec.ladder||0)+1;const pr=PREMIS.check(p,pctx(),Q.snap);if(pr.rec.length)extra.push('🎉 Nou rècord: '+pr.rec.join(', ')+'!');extra.push(...pr.med);save()}
 else{const nm=units().filter(u=>mastery(u)>=.8&&!Q.med0.has(u.id));if(nm.length)extra.push('Nova medalla 🏅: '+nm.map(u=>u.n).join(', '))}
 $('#eMsg').textContent=Q.kind==='prob'?(won?`Has fet els tres nivells (fàcil, mitjà i difícil) en ${Q.list.length} problemes.`+(Q.list.length===3?' Sense cap errada! 🎉':''):'Torna-ho a provar amb un repte nou.'):(Q.kind==='exam'?(r>=.9?'Excel·lent! ':r>=.7?'Notable! ':r>=.5?'Aprovat. ':'Encara no està aprovat. ')+(r<1?'Mira a baix què has fallat i repassa-ho. ':''):'')+(Q.kind==='exam'?'':(r===1?'Perfecte! Ho domines.':r>=.8?'Molt bé! Quasi tot correcte.':r>=.5?'Bé! Repassa les que has fallat.':'Cal repassar-ho una mica més. Les errades tornaran a eixir.'))+(extra.length?' '+extra.join(' '):'');
 $('#again').textContent=Q.kind==='exam'?'Un altre examen':Q.kind==='prob'?'Un altre repte (problemes nous)':'Una altra ronda';$('#eMiss').innerHTML=(Q.miss.length?'<li><b>Per a repassar</b></li>'+Q.miss.map(({it,pb})=>`<li><small>${esc(gOf(it.k).n)}</small><br>${pb.q}<br><small>Resposta:</small> <b>${M.show(pb.a)}</b></li>`).join(''):'')
  +(Q.half.length?`<li><b>🔁 Segons intents</b> <small>(bé a la segona: mig punt cada un)</small></li>`+Q.half.map(({it,pb,g})=>`<li><small>${esc(gOf(it.k).n)}</small><br>${pb.q}<br><small>La primera vegada vas posar:</small> <b style="color:var(--bad)">${esc(g==null?'?':String(g))}</b> · <small>Resposta:</small> <b>${M.show(pb.a)}</b></li>`).join(''):'');
 show('end')}

/* ---------- teoria i exemples de la unitat ---------- */
/* ---------- pàgina del tema: tot el que té a veure amb la unitat ---------- */
const TIPS={'Nombres':['Confondre el lloc d\'una xifra amb el seu valor (el 8 de 800 000 val 800 000, no 8).','Arrodonir mirant una xifra que no toca: mira sempre la de just a la dreta.'],
 'Operacions':['Oblidar el buit (o el 0) en la segona fila de la multiplicació.','En la divisió, deixar un residu més gran que el divisor.'],
 'Càlcul mental':['Fer el càlcul llarg en compte de buscar el truc (× 5 = × 10 : 2).'],
 'Divisibilitat':['Pensar que l\'1 és primer, o que tots els primers són senars (el 2 és primer).','Confondre mcd (el més gran que dividix) amb mcm (el més menut múltiple comú).'],
 'Nombres enters':['Pensar que −8 és més gran que −3.','Oblidar la regla dels signes: (−)·(−) = +.','Confondre −3² (= −9) amb (−3)² (= 9).'],
 'Problemes':['No llegir la pregunta fins al final i contestar una altra cosa.','Oblidar les unitats (€, cm, kg) o fer només un pas quan en calen dos.'],
 'Fraccions':['Sumar també els denominadors: 1/4 + 1/4 no és 2/8.','En amplificar, multiplicar només el numerador.','Pensar que 1/8 és més gran que 1/5 perquè 8 > 5.'],
 'Decimals':['Pensar que 3,45 > 3,5 perquè 45 > 5.','Posar mal la coma en multiplicar: compta els decimals dels dos factors.'],
 'Percentatges':['Confondre augmentar un 20 % amb sumar 20.'],'Proporcionalitat':['Aplicar la regla de tres quan les magnituds no són proporcionals.'],
 'Mesura':['Moure la coma cap al costat contrari en canviar d\'unitat.','En superfície, cada pas d\'unitat és × 100, no × 10.'],
 'Temps i angles':['Fer comptes de temps com si foren decimals (1 h 50 min + 20 min no és 1 h 70 min).','Llegir l\'escala del transportador que no toca.'],
 'Geometria':['Confondre radi i diàmetre.','Pensar que un quadrat no és un rectangle.'],'Àrees':['Confondre perímetre (vora) i àrea (superfície).','Oblidar dividir entre 2 en l\'àrea del triangle.'],
 'Funcions':['Canviar l\'ordre de les coordenades: primer x (horitzontal) i després y.'],
 'Àlgebra':['Sumar termes que no són semblants (3x + 2 ≠ 5x).','No canviar el signe en passar un terme a l\'altre membre.'],
 'Estadística':['Oblidar dividir entre el nombre de dades per a fer la mitjana.','Confondre moda (la que més es repetix) i mitjana.'],
 'Probabilitat':['Posar els casos possibles dalt i els favorables baix.'],'Potències':['Fer a × n en compte de a · a · … (2³ no és 6).','Pensar que a⁰ = 0 (és 1).'],
 'Vertader o fals':['Contestar sense comprovar-ho amb un exemple.'],'Raonament':['Calcular de seguida sense pensar primer si el resultat ha de ser gran o menut.'],"Troba l'error":['Mirar només el resultat final i no cada línia.']};
function showResum(id){const u=findU(id);if(!u)return;const ks=skills(u);
 const hs=t=>{let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;return h};
 $('#rsLabel').textContent=(u.plus?UN[S.who].plus.nom:u.prev?UN[S.who].prev.nom:'Unitat '+u.id)+' · Full resum';
 $('#rsOut').innerHTML=`<div class="rs"><h1>${esc(u.n)}</h1><p class="note">${UN[S.who].curs} · teoria i un exemple resolt de cada tipus d'exercici</p>${ks.map(k=>{const g=gOf(k);let pb;try{const R=M.rng(hs(k+u.id));R.d=2;pb=g.g(R,LOf(k))}catch(e){pb=null}
  const fig=pb&&(pb.proto!=null?W.proto(pb.proto):pb.fig);
  return`<div class="rsk"><h3>${esc(g.n)}</h3><ul>${(g.th||[]).map(t=>`<li>${t}</li>`).join('')}</ul>${pb?`<div class="rex"><b>Exemple:</b> ${pb.q}${fig?`<div>${fig}</div>`:''}<ol>${(pb.st||[]).map(x=>`<li>${x}</li>`).join('')}</ol><b>Solució:</b> ${M.show(pb.a)}</div>`:''}</div>`}).join('')}</div>`;
 show('resum',id)}
function showUnit(id){const u=findU(id);if(!u)return;Q=null;const p=P(),ks=skills(u),kset=new Set(ks);
 const n=ks.reduce((a,k)=>a+(st(k)?st(k).n:0),0),ok=ks.reduce((a,k)=>a+(st(k)?st(k).ok:0),0),m=mastery(u);
 const exs=(p.ex||[]).filter(e=>e.u===u.id),lx=exs[exs.length-1],errs=p.err.filter(e=>kset.has(e.k)),hx=(p.hx||[]).filter(e=>kset.has(e.k)),si=(p.si||[]).filter(e=>kset.has(e.k));
 $('#uLabel').textContent=u.plus?UN[S.who].plus.nom:u.prev?UN[S.who].prev.nom:'Unitat '+u.id;$('#uTitle').textContent=u.n;
 const nav=[['uRes','Resultats'],['uCor','Correccions'+(errs.length?` (${errs.length})`:'')],['uSeg','Segons intents'+(si.length?` (${si.length})`:'')],['uFreq','Errades freqüents'],['uTeo','Teoria i exercicis'],['uFxA','Fitxes']].filter(x=>x[0]!=='uFxA'||!NOFX.has(u.id));
 $('#uGo').innerHTML=`<div class="ustats"><div class="stat"><b>${Math.round(m*100)}%</b><span>dominat</span></div><div class="stat"><b>${n}</b><span>exercicis</span></div><div class="stat"><b>${n?Math.round(ok/n*100)+'%':'–'}</b><span>encerts</span></div><div class="stat"><b>${lx?M.fmt(lx.nota):'–'}</b><span>últim examen</span></div></div>
  <div class="bar" style="margin:10px 0 14px"><i style="width:${Math.round(m*100)}%"></i></div>
  <div class="row"><button class="btn" data-pu="${u.id}">Practica tota la unitat</button><button class="btn alt" data-xu="${u.id}">Examen (nota sobre 10)</button><a class="btn alt" style="text-decoration:none;display:inline-flex;align-items:center" href="${exUrl(u.id+':10')}">🖨️ Imprimix un examen</a><button class="btn alt" data-rs="${u.id}">📄 Full resum</button>${errs.length?`<button class="btn alt" data-eu="${u.id}">Repetix les ${errs.length} errades</button>`:''}${errExUrl(u.id)?`<a class="btn alt" style="text-decoration:none;display:inline-flex;align-items:center" href="${errExUrl(u.id)}">🖨️ Examen de les errades</a>`:''}</div>
  <nav class="unav">${nav.map(([a,t])=>`<a href="#${a}" data-go="${a}">${t}</a>`).join('')}</nav>`;
 // resultats
 const logs=p.log.filter(l=>l.u===u.id).slice(-8).reverse();
 const sk=ks.filter(k=>st(k)).map(k=>({k,s:st(k)}));
 let h=`<h3 class="usec" id="uRes">Resultats</h3>`;
 h+=exs.length?`<table class="ut"><tr><th>Examen</th><th>Nota</th></tr>${exs.slice(-6).reverse().map(e=>`<tr><td>${e.d}</td><td class="n"><b style="color:${e.nota>=5?'var(--ok)':'var(--bad)'}">${M.fmt(e.nota)}</b></td></tr>`).join('')}</table>`:'<p class="note">Encara no has fet l\'examen d\'esta unitat.</p>';
 if(logs.length)h+=`<table class="ut"><tr><th>Sessió</th><th></th><th>Encerts</th></tr>${logs.map(l=>`<tr><td>${l.d}</td><td>${esc(l.t)}</td><td class="n">${M.fmt(l.ok)}/${l.n}</td></tr>`).join('')}</table>`;
 // correccions
 h+=`<h3 class="usec" id="uCor">Correccions</h3>`;
 const showE=e=>{const pb=e.pb;if(!pb)return'';return`<details class="cor"><summary><small>${esc(gOf(e.k).n)}${e.dt?' · '+e.dt:''}</small><br>${pb.q}</summary>${pb.fig?`<div class="figw">${pb.fig}</div>`:''}${e.g!=null?`<p>Vas contestar: <b style="color:var(--bad)">${esc(String(e.g))}</b></p>`:''}<p>Resposta correcta: <b style="color:var(--ok)">${M.show(pb.a)}</b></p>${pb.st&&pb.st.length?`<ol>${pb.st.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}</details>`};
 const recent=hx.slice(-12).reverse();
 h+=recent.length?`<p class="note">Les últimes errades d'esta unitat, amb la resposta i com es resol. Toca una per a obrir-la.</p>${recent.map(showE).join('')}`:'<p class="note">Cap errada en esta unitat. Molt bé!</p>';
 // segons intents: els que va fallar la primera vegada i va encertar a la segona (compten mig punt)
 h+=`<h3 class="usec" id="uSeg">Segons intents</h3>`;
 const showS=e=>{const pb=e.pb;if(!pb)return'';return`<details class="cor"><summary><small>${esc(gOf(e.k).n)}${e.dt?' · '+e.dt:''}</small><br>${pb.q}</summary>${pb.fig?`<div class="figw">${pb.fig}</div>`:''}${e.g!=null?`<p>La primera vegada vas posar: <b style="color:var(--bad)">${esc(String(e.g))}</b></p>`:''}<p>A la segona ho vas encertar: <b style="color:var(--ok)">${M.show(pb.a)}</b></p>${pb.st&&pb.st.length?`<ol>${pb.st.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}</details>`};
 const sr=si.slice(-12).reverse();
 h+=sr.length?`<p class="note">Exercicis que no estaven bé la primera vegada i vas arreglar a la segona. Compten mig punt. Toca'n un per a veure què havies posat.</p>${sr.map(showS).join('')}`:'<p class="note">Cap exercici encertat a la segona oportunitat en esta unitat.</p>';
 // errades freqüents
 const weak=sk.filter(x=>x.s.n>x.s.ok).sort((a,b)=>(b.s.n-b.s.ok)/b.s.n-(a.s.n-a.s.ok)/a.s.n).slice(0,5);
 h+=`<h3 class="usec" id="uFreq">Errades freqüents</h3>`;
 h+=weak.length?`<p class="note">On has fallat més:</p><ul class="weak">${weak.map(x=>`<li><span>${esc(gOf(x.k).n)}</span><b>${M.fmt(x.s.n-x.s.ok)} de ${x.s.n}</b><button class="btn sm" data-sk="${x.k}">Practica-ho</button></li>`).join('')}</ul>`:'<p class="note">Encara no hi ha errades a esta unitat.</p>';
 const bs=[...new Set(ks.map(k=>gOf(k).b))].filter(b=>TIPS[b]);
 if(bs.length)h+=`<p class="note" style="margin-top:12px">Compte amb estes errades típiques:</p><ul class="th">${bs.flatMap(b=>TIPS[b]).slice(0,8).map(t=>`<li>${t}</li>`).join('')}</ul>`;
 $('#uInfo').innerHTML=h;
 $('#uFx').innerHTML=!fxA(u)?'':`<h3 class="usec" id="uFxA">Fitxes per imprimir</h3><p class="note" style="margin:0 0 8px">Cada fitxa amb el seu solucionari. ●○○ fitxes 1-7, ●●○ 8-14, ●●● 15-20. També les pots <b>fer en pantalla</b>: obri una fitxa i prem «✍️ Respon en pantalla» (amb borrador i nota).</p>${fxQ(u)?'<p class="note" style="margin:4px 0"><b>Sèrie A</b></p>':''}<div class="fxn">${Array.from({length:20},(_,i)=>`<a href="${fxA(u,i+1)}">Fitxa ${i+1}</a>`).join('')}</div>${fxQ(u)?`<p class="note" style="margin:10px 0 4px"><b>Sèrie B</b> · amb els tipus d'exercici nous (pintar, ordenar, taules, gràfiques…)</p><div class="fxn">${Array.from({length:20},(_,i)=>`<a href="fitxes-b.html?${fxQ(u)}&f=${i+1}">Fitxa B${i+1}</a>`).join('')}</div>`:''}`;
 const FC=CLASSE[u.L+':'+u.id.replace(/^[AR]/,'')];if(FC){let R={};try{R=((JSON.parse(localStorage.getItem('repas-mates-classe'))||{})[S.who]||{})[FC]||{}}catch(e){}const fx=t=>[1,2,3,4].slice(0,t==='M'?2:4).map(i=>{const r=R[t+i];return`<a href="classe.html?u=${encodeURIComponent(FC)}&f=${t}${i}">✏️ Fitxa ${t}${i}${r&&r.best!=null?` · nota ${M.fmt(Math.round(r.best*10)/10)}`:''}</a>`}).join('');
 $('#uFx').innerHTML=`<h3 class="usec" id="uFxC">Fitxes de classe</h3><p class="note" style="margin:0 0 6px"><b>Fes-les ací mateix</b>: toca una fitxa, escriu les respostes (tens el borrador per a fer els càlculs) i prem «Corregeix». També les pots imprimir en PDF.</p>${[['E','exercicis','Exercicis'],['P','problemes','Problemes'],['M','mixtes','Mixtes']].map(([k,f,t])=>`<p class="note" style="margin:8px 0 4px"><b>${t}</b></p><div class="fxn" style="display:flex;flex-wrap:wrap">${fx(k)}<a href="${FC}/${f}.pdf" target="_blank" rel="noopener">🖨️ PDF</a><a href="${FC}/solucions-${f}.pdf" target="_blank" rel="noopener">🖨️ Solucions</a></div>`).join('')}`+$('#uFx').innerHTML}
 $('#uSkills').innerHTML=`<h3 class="usec" id="uTeo">Teoria i tipus d'exercici</h3><p class="note">Tria el tipus d'exercici que vols practicar. Cada un té la teoria i un exemple resolt.</p>`+ks.map(k=>{const g=gOf(k),s=st(k);const lv=s?(s.b>=3?'<span class="badge m">dominat</span>':`<span class="badge">${M.fmt(s.ok)}/${s.n}</span>`):'<span class="badge">nou</span>';return`<div class="skill" data-k="${k}"><h3>${esc(g.n)} ${lv}</h3><ul class="th">${(g.th||[]).map(t=>`<li>${t}</li>`).join('')}</ul>
  <div class="ex" hidden></div><div class="row" style="margin-top:10px"><button class="btn alt sm" data-ex="${k}">Exemple resolt</button><button class="btn sm" data-sk="${k}">Practica això</button></div></div>`}).join('');
 show('unit',id)}
function example(k){const box=document.querySelector(`.skill[data-k="${k}"] .ex`);const pb=gen(k,rseed());const fig=pb.proto!=null?W.proto(pb.proto):pb.fig;
 box.hidden=false;box.innerHTML=`<div class="q">${pb.q}</div>${fig?`<div class="figw">${fig}</div>`:''}<p><b>Solució:</b> ${M.show(pb.a)}</p><ol>${(pb.st||[]).map(s=>`<li>${s}</li>`).join('')}</ol>`;
 document.querySelector(`[data-ex="${k}"]`).textContent='Un altre exemple'}

/* ---------- informe ---------- */
/* esborrar un registre de l'informe (p. ex. una prova del pare): log, exàmens i partides del Quinzet. Els que es van fer junts (mateix id) s'esborren junts. */
const delBtn=(who,k,i)=>`<button class="btn alt sm rdel" data-rdel="${esc(who)}|${k}|${i}" title="Esborra este registre">🗑</button>`;
function delRec(who,k,i){const p=S.p[who];if(!p)return;const L={log:p.log,ex:p.ex||[],qz:(p.qz&&p.qz.hist)||[]};const it=L[k][i];if(!it)return;L[k].splice(i,1);
 if(it.id)for(const x in L){const j=L[x].findIndex(e=>e.id===it.id);if(j>=0)L[x].splice(j,1)}
 if(p.qz&&window.QZ)QZ.recalc(p.qz);save(true)}
function renderReport(){if(esPare())fromStore();const cur=S.who;let h='';
 for(const who of Object.keys(UN)){S.who=who;const p=P();
  h+=`<h2>${who} · ${UN[who].curs}</h2><p>${p.n} exercicis, ${p.n?Math.round(p.ok/p.n*100):0}% d'encerts · ${streak()} dies seguits · ${weekN(p)} de ${GOAL} sessions esta setmana · ${p.err.length} errades pendents${(p.si||[]).length?` · ${p.si.length} encertats a la segona oportunitat (mig punt)`:''}.</p>`;
  h+=`<h3>Unitats${S.unit[who]?` (a classe: unitat ${S.unit[who]})`:''}</h3><table><tr><th>Unitat</th><th>Dominat</th><th>Exercicis</th><th>Encerts</th></tr>`;
  for(const u of units(who)){const ks=skills(u),n=ks.reduce((a,k)=>a+(st(k)?st(k).n:0),0),ok=ks.reduce((a,k)=>a+(st(k)?st(k).ok:0),0);if(!n&&(u.plus||u.prev))continue;
   h+=`<tr><td>${u.plus||u.prev?esc(uTag(u))+'. ':u.id+'. '}${esc(u.n)}</td><td class="n">${Math.round(mastery(u)*100)}%</td><td class="n">${n}</td><td class="n">${n?Math.round(ok/n*100)+'%':'–'}</td></tr>`}
  h+='</table>';
  const weak=allSkills().filter(k=>st(k)&&st(k).n>=3&&st(k).ok/st(k).n<.6).sort((a,b)=>st(a).ok/st(a).n-st(b).ok/st(b).n).slice(0,8);
  h+=`<h3>On costa més</h3>${weak.length?`<table><tr><th>Tipus d'exercici</th><th>Encerts</th></tr>${weak.map(k=>`<tr><td>${esc(gOf(k).n)}</td><td class="n">${M.fmt(st(k).ok)}/${st(k).n}</td></tr>`).join('')}</table>`:'<p class="note">Encara no hi ha prou dades o ho porta tot bé.</p>'}`;
  const ex=(p.ex||[]).map((e,i)=>[e,i]).slice(-10).reverse();h+=`<h3>Exàmens d'unitat</h3>${ex.length?`<table><tr><th>Data</th><th>Unitat</th><th>Nota</th><th></th></tr>${ex.map(([e,i])=>`<tr><td>${e.d}</td><td>${esc(e.t)}</td><td class="n"><b style="color:${e.nota>=5?'var(--ok)':'var(--bad)'}">${M.fmt(e.nota)}</b></td><td>${delBtn(who,'ex',i)}</td></tr>`).join('')}</table>`:'<p class="note">Encara no ha fet cap examen.</p>'}`;
  {const si=(p.si||[]).slice(-10).reverse();h+=`<h3>Segons intents</h3>${si.length?`<p class="note">Fallats la primera vegada i encertats a la segona oportunitat (compten mig punt). Els últims:</p><table><tr><th>Data</th><th>Tipus d'exercici</th><th>1r intent</th><th>Correcta</th></tr>${si.map(e=>`<tr><td>${e.dt}</td><td>${esc(gOf(e.k)?gOf(e.k).n:e.k)}</td><td style="color:var(--bad)">${esc(e.g==null?'?':String(e.g))}</td><td>${e.pb?M.show(e.pb.a):''}</td></tr>`).join('')}</table>`:'<p class="note">Encara cap.</p>'}`}
  if(window.QZ)h+=QZ.report(p,who,delBtn);
  h+=`<h3>Últimes sessions</h3>${p.log.length?`<table>${p.log.map((l,i)=>[l,i]).slice(-15).reverse().map(([l,i])=>`<tr><td>${l.d}</td><td>${esc(l.t)}</td><td class="n">${M.fmt(l.ok)}/${l.n}</td><td>${delBtn(who,'log',i)}</td></tr>`).join('')}</table>`:'<p class="note">Cap sessió encara.</p>'}`}
 S.who=cur;$('#repOut').innerHTML=h;show('report')}

/* 15. opcions: lletra gran, alt contrast, sons */
function applyOpt(){const o=S.opt||{};document.documentElement.classList.toggle('big',!!o.big);document.documentElement.classList.toggle('hc',!!o.hc);$('#optBig').checked=!!o.big;$('#optHc').checked=!!o.hc;$('#optSnd').checked=!!o.snd}
['optBig','optHc','optSnd'].forEach(id=>$('#'+id).addEventListener('change',e=>{S.opt=S.opt||{};S.opt[{optBig:'big',optHc:'hc',optSnd:'snd'}[id]]=e.target.checked;save();applyOpt()}));
let AC=null;function beep(ok){if(!(S.opt&&S.opt.snd))return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;(ok?[523,659,784]:[220,180]).forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.type=ok?'triangle':'sine';g.gain.setValueAtTime(.0001,t+i*.11);g.gain.exponentialRampToValueAtTime(.18,t+i*.11+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.11+.2);o.connect(g).connect(AC.destination);o.start(t+i*.11);o.stop(t+i*.11+.22)})}catch(e){}
 if(ok&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const r=$('#fb').getBoundingClientRect();for(let i=0;i<10;i++){const e=document.createElement('span');e.className='burst';e.textContent=['⭐','✨','🎉','💙'][i%4];e.style.left=(r.left+40)+'px';e.style.top=(r.top+10)+'px';e.style.setProperty('--dx',(Math.random()*240-120)+'px');e.style.setProperty('--dy',(-Math.random()*140-20)+'px');document.body.appendChild(e);setTimeout(()=>e.remove(),1100)}}}
/* paper de borrador: dibuixar amb el ratolí, el dit o el llapis */
const SC={tool:'pen',col:'#1d2033',ctx:null,key:null,w:0,h:0,g:(()=>{try{return JSON.parse(localStorage.getItem('mates-scg'))}catch(_){return null}})()};
function scLayout(){const el=$('#scratch');if(el.hidden)return;const vw=document.documentElement.clientWidth,a=document.querySelector('.abar'),ab=a&&getComputedStyle(a).display!=='none'?a.getBoundingClientRect().height:0,vh=innerHeight-ab;let g=SC.g?{...SC.g}:null,dock=null;
 if(!g){if(vw>=700){const w=Math.round(Math.min(Math.max(vw*.38,300),560));g={x:vw-w-6,y:6,w,h:vh-12};dock='r'}else{const h=Math.round(Math.max(vh*.48,240));g={x:4,y:vh-h-4,w:vw-8,h};dock='b'}}
 g.w=Math.max(220,Math.min(g.w,vw-8));g.h=Math.max(180,Math.min(g.h,vh-8));g.x=Math.max(0,Math.min(g.x,vw-g.w));g.y=Math.max(0,Math.min(g.y,vh-g.h));SC.cur=g;
 Object.assign(el.style,{left:g.x+'px',top:g.y+'px',width:g.w+'px',height:g.h+'px'});const b=document.body;b.classList.toggle('sc-dr',dock==='r');b.classList.toggle('sc-db',dock==='b');b.style.setProperty('--scw',(g.w+14)+'px');b.style.setProperty('--sch',(g.h+20)+'px');$('#scDock').hidden=!SC.g;scSize()}
function scSize(){const c=$('#scCanvas'),r=c.getBoundingClientRect(),dpr=window.devicePixelRatio||1;if(!r.width)return;const W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);if(W===c.width&&H===c.height)return;
 const old=c.width?c.toDataURL():null;c.width=W;c.height=H;SC.ctx=c.getContext('2d');SC.ctx.lineCap='round';SC.ctx.lineJoin='round';if(old){const im=new Image();im.onload=()=>SC.ctx.drawImage(im,0,0);im.src=old}}
function scOpen(){const k=Q?Q.i+'|'+(Q.list[Q.i]||{}).s:'x';if(SC.key!==k){SC.key=k;const c=$('#scCanvas');c.width=0}$('#scratch').hidden=false;document.body.classList.add('sc-open');scLayout()}
function scReset(){SC.key=null;scHide()}
function scHide(){$('#scratch').hidden=true;document.body.classList.remove('sc-open','sc-dr','sc-db')}
(function(){const c=$('#scCanvas');let on=false,last=null;const pt=e=>{const r=c.getBoundingClientRect(),dpr=c.width/r.width;return[(e.clientX-r.left)*dpr,(e.clientY-r.top)*dpr]};
 c.addEventListener('pointerdown',e=>{scSize();on=true;last=pt(e);try{c.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();draw(e)});
 const draw=e=>{if(!on)return;const p=pt(e),x=SC.ctx,dpr=window.devicePixelRatio||1;x.globalCompositeOperation=SC.tool==='eraser'?'destination-out':'source-over';x.strokeStyle=SC.col;x.lineWidth=(SC.tool==='eraser'?26:3)*dpr*(e.pointerType==='pen'&&e.pressure?(.6+e.pressure):1);x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(p[0]+.01,p[1]);x.stroke();last=p};
 c.addEventListener('pointermove',draw);const up=()=>on=false;c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 $('#scratch').addEventListener('click',e=>{const b=e.target.closest('.sb');if(!b)return;
  if(b.dataset.tool){SC.tool=b.dataset.tool}if(b.dataset.col){SC.col=b.dataset.col;SC.tool='pen'}
  document.querySelectorAll('#scratch [data-tool]').forEach(x=>x.classList.toggle('on',x.dataset.tool===SC.tool));
  if(b.id==='scClear'&&SC.ctx){SC.ctx.globalCompositeOperation='source-over';SC.ctx.clearRect(0,0,c.width,c.height)}
  if(b.id==='scClose')scHide();if(b.id==='scDock'){SC.g=null;localStorage.removeItem('mates-scg');scLayout()}});
 {let st=null;const el=$('#scratch');const down=(e,m)=>{st={m,px:e.clientX,py:e.clientY,g:{...SC.cur}};try{e.target.setPointerCapture(e.pointerId)}catch(_){}el.classList.add('drag');e.preventDefault()};
  $('#scGrip').addEventListener('pointerdown',e=>down(e,'mv'));el.querySelectorAll('.rz').forEach(r=>r.addEventListener('pointerdown',e=>down(e,r.dataset.rz)));
  const mv=e=>{if(!st)return;const dx=e.clientX-st.px,dy=e.clientY-st.py,g={...st.g};if(st.m==='mv'){g.x+=dx;g.y+=dy}else if(st.m==='r'){g.w+=dx;g.h+=dy}else{g.x+=dx;g.w-=dx;g.h+=dy;if(g.w<220){g.x-=220-g.w;g.w=220}}SC.g=g;scLayout()};
  const up=()=>{if(!st)return;st=null;el.classList.remove('drag');try{localStorage.setItem('mates-scg',JSON.stringify(SC.cur))}catch(_){}};
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up)}
 window.addEventListener('resize',()=>{if(!$('#scratch').hidden)scLayout()})})();
/* finestra emergent */
function modal(html){$('#mbox').innerHTML=html;$('#modal').hidden=false;const i=$('#mbox input');if(i)setTimeout(()=>i.focus(),50)}
function closeModal(){$('#modal').hidden=true;$('#mbox').innerHTML=''}
/* 12. qui eres? (cada vegada que s'obri, si no s'ha demanat recordar-ho) */
const COL={Marc:'#2e7d32',Emma:'#0f7f86'};
/* curs actual de cada xiquet: el canvia el pare a mà a final de curs. El progrés es guarda per nivell, així que no es perd res. */
function cursUI(){const N=window.NIVELLS,C=window.CURSOS;modal(`<h2>🎓 Curs actual</h2><p>Tria el curs que fa cada un. Canvia'l a mà quan acabe el curs.</p><div class="cursf">${Object.keys(window.CURS_DEF).map(w=>`<label for="curs_${w}">${esc(w)}<select id="curs_${w}">${N.map(L=>`<option value="${L}" ${L===window.cursDe(w)?'selected':''}>${C[L].curs}</option>`).join('')}</select></label>`).join('')}</div><p class="note">No es perd res: el que ha fet en altres cursos queda guardat. Les unitats del curs passat ixen a «Repàs del curs passat» i les del curs següent a «Avançat». La unitat «a classe» torna a ser la 1.</p><div class="row" style="margin-top:14px"><button class="btn" id="cursOk">Guarda</button><button class="btn alt" id="cursNo">Torna</button></div>`)}
function askWho(){modal(`<h2>Qui eres?</h2><div class="who2">${Object.keys(UN).filter(w=>w!=='Visitant').map(w=>`<button data-pick="${esc(w)}" style="background:${COL[w]||'#7a3fb8'}">${esc(w)}<small>${UN[w].curs}</small></button>`).join('')}<button id="addWho" style="background:#5d6280">Visitant<small>prova-la sense guardar res</small></button></div><p style="text-align:center;margin:10px 0 0"><button class="btn alt" id="segPare">Sóc el pare</button></p>`)}
/* canviar de perfil: Marc i Emma demanen el PIN (una vegada per pestanya) */
function posaQui(n){const fes=()=>{if(esPare())fromStore();S.who=n;save();try{sessionStorage.setItem('rm-who','1')}catch(x){}closeModal();show('home');renderHome();if(window.SEG)SEG.perfil(n)};if(window.SEG)SEG.porta(n,fes);else fes()}
/* 12b. panell del pare: pestanya de dalt en mode pare, amb tots els ajustos */
function openPare(){closeModal();fromStore();show('pare');renderHead();renderPare()}
window.obrePare=()=>withPin(openPare);
function renderPare(){const K=Object.keys(UN).filter(w=>w!=='Visitant');
 $('#pareOut').innerHTML=`<div class="card"><p style="margin-top:0">Toca <b>${K.map(esc).join('</b> o <b>')}</b> a les pestanyes de dalt per a veure la web tal com la veuen. No et demanarà el PIN mentre esta pestanya estiga oberta.</p><p class="note" style="margin-bottom:0">El que faces dins dels seus perfils és de prova: no canvia el seu progrés i el seguiment el marca com a teu. Els ajustos (curs, nivell avançat, Quinzet, calendari) sí que es guarden.</p></div>
 <h2 class="sec">Seguiment</h2><div class="card"><div class="row"><button class="btn" id="pRep">📋 Informe per a pares</button>${window.SEG&&SEG.connectat?'<button class="btn alt" id="pVis">📊 Visites i activitat</button>':''}</div></div>
 <h2 class="sec">Curs i nivell</h2><div class="card"><div class="row"><button class="btn alt" id="pCurs">🎓 Curs actual</button></div>${K.map(w=>`<label class="plus" style="display:block;margin-top:10px;color:inherit"><input type="checkbox" data-pplus="${esc(w)}" ${S.plus[w]?'checked':''}> ${esc(w)}: mostra també el nivell avançat (${esc(UN[w].plus.nom.split('· ')[1]||'')})</label>`).join('')}</div>
 <h2 class="sec">Quinzet</h2><div class="card"><div class="row">${K.map(w=>`<button class="btn alt" data-pqz="${esc(w)}">⏱️ Ajustos del Quinzet · ${esc(w)}</button>`).join('')}</div></div>
 <h2 class="sec">Progrés</h2><div class="card"><div class="row">${K.map(w=>`<button class="btn alt" data-preset="${esc(w)}">Esborra el progrés de ${esc(w)}</button>`).join('')}</div>
  <div class="row" style="margin-top:10px"><button class="btn alt sm" data-pio="exp">Guarda una còpia del progrés (fitxer)</button><button class="btn alt sm" data-pio="imp">Recupera una còpia</button><span class="note" id="pIoMsg"></span></div></div>
 <div class="row" style="margin-top:16px"><button class="btn alt" id="pareSurt">Surt del mode pare</button></div>`}
/* 13. PIN de pares: protegix l'informe, esborrar el progrés i recuperar còpies */
function withPin(fn){if(window.SEG&&SEG.connectat)return SEG.pare(fn);if(pinOK)return fn();
 if(!S.pin){modal(`<h2>PIN de pares</h2><p>Crea un PIN de 4 xifres. Es demanarà per a obrir l'informe i per a esborrar el progrés.</p><input class="pin" id="pin1" inputmode="numeric" maxlength="4" autocomplete="off"><p>Pista per si l'oblides (opcional):</p><input id="pinHint" style="width:100%;padding:8px;border-radius:10px;border:2px solid var(--line)"><div class="row" style="margin-top:14px"><button class="btn" id="pinSet">Guarda el PIN</button><button class="btn alt" id="pinCancel">Cancel·la</button></div><p class="note" id="pinMsg"></p>`);PINFN=fn;return}
 modal(`<h2>PIN de pares</h2><input class="pin" id="pin2" inputmode="numeric" maxlength="4" autocomplete="off"><div class="row" style="margin-top:14px"><button class="btn" id="pinGo">Entra</button><button class="btn alt" id="pinCancel">Cancel·la</button></div><p class="note" id="pinMsg">${S.pinHint?'Pista: '+esc(S.pinHint):''}</p>`);PINFN=fn}
let PINFN=null;
/* barra d'accions fixa (mòbil i tauleta) */
function syncBar(){if(!Q||VIEW!=='quiz')return;const m=$('#abMain'),hb=$('#abHelp');hb.hidden=$('#helpBtn').hidden||Q.done;hb.textContent=$('#helpBtn').textContent.replace('Ajuda pas a pas','Ajuda');
 if(Q.done){m.disabled=false;m.textContent=$('#next').textContent}else if(Q.w&&Q.w.auto){m.disabled=true;m.textContent='Tria una opció'}else{m.disabled=false;m.textContent='Comprova'}}
new MutationObserver(()=>syncBar()).observe(document.getElementById('quiz'),{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
/* 11. dreceres de teclat (ordinador) */
document.addEventListener('keydown',e=>{if(!$('#modal').hidden){if(e.key==='Enter'){const b=$('#pinGo')||$('#pinSet');if(b){e.preventDefault();b.click()}}if(e.key==='Escape'&&!$('#mbox .who2')&&!$('#visitOk'))closeModal();return}
 if(VIEW!=='quiz'||!Q||e.ctrlKey||e.metaKey||e.altKey)return;const typing=/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||'');
 if(Q.done&&(e.key==='Enter'||e.key===' ')&&!typing){e.preventDefault();$('#next').click();return}
 if(Q.done&&e.key==='Enter'&&typing){e.preventDefault();$('#next').click();return}
 if(typing)return;
 if(!Q.done&&/^[1-6]$/.test(e.key)){const o=document.querySelectorAll('#qA .opt');const b=o[+e.key-1];if(b){e.preventDefault();b.click()}return}
 if(!Q.done&&(e.key==='a'||e.key==='A')){e.preventDefault();helpStep();return}
 if(e.key==='Escape'){e.preventDefault();goBack()}});
/* ---------- esdeveniments ---------- */
$('#impF').addEventListener('change',e=>{if(e.target.files[0])importData(e.target.files[0]);e.target.value=''});
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-w],[data-tu],[data-go],[data-pick]');if(!t)return;
 if(t.dataset.rdel){if(!t.dataset.sure){t.dataset.sure='1';t.textContent='Esborra?';t.classList.remove('alt');return}const[w,k,i]=t.dataset.rdel.split('|');delRec(w,k,+i);const y=scrollY;renderReport();scrollTo(0,y);return}
 if(t.dataset.go){e.preventDefault();const el=document.getElementById(t.dataset.go);if(el)el.scrollIntoView({behavior:'smooth'});return}
 if(t.dataset.pick){posaQui(t.dataset.pick);return}
 if(t.dataset.w){if(t.dataset.w!==S.who||VIEW==='pare')posaQui(t.dataset.w);return}
 if(t.dataset.preset){const w=t.dataset.preset;if(!t.dataset.sure){t.dataset.sure='1';t.textContent=`Segur? Esborra tot el de ${w}`;t.classList.remove('alt');return}S.p[w]={sk:{},err:[],log:[],days:[],n:0,ok:0,wk:null};save(true);renderPare();return}
 if(t.dataset.pqz){fromStore();S.who=t.dataset.pqz;try{sessionStorage.setItem('rm-who','1')}catch(x){}save();if(window.QZ){QZ.home();renderHead();QZ.settings()}return}
 if(t.dataset.pio){t.dataset.pio==='exp'?exportData():$('#impF').click();return}
 if(t.dataset.pu){start('unit',t.dataset.pu);return}
 if(t.dataset.xu){start('exam',t.dataset.xu);return}
 if(t.dataset.mxm){MIXM=t.dataset.mxm;mixOpen();return}
 if(t.dataset.mxr){const id=t.dataset.mxr;MIXR.has(id)?MIXR.delete(id):MIXR.add(id);mixOpen();return}
 if(t.dataset.mx){const[id,d]=t.dataset.mx.split('|');MIX[id]=Math.max(0,Math.min(15,(MIX[id]||0)+ +d));mixOpen();return}
 if(t.dataset.eu){start('err',t.dataset.eu);return}
 if(t.dataset.xc){const ce=CAL.find(S,S.who,t.dataset.xc);if(ce){P().calx=today();save();start('exam',calArg(ce))}return}
 if(t.dataset.cdel){if(!t.dataset.sure){t.dataset.sure='1';t.textContent='Segur?';return}CAL.del(S,S.who,t.dataset.cdel);save();renderHome();return}
 if(t.dataset.cnota){const e=CAL.find(S,S.who,t.dataset.cnota),i=document.getElementById('cn_'+t.dataset.cnota);const v=EQ.num(i?i.value:'');if(!e)return;if(isNaN(v)||v<0||v>10){if(i)i.focus();return}e.nota=v;save();renderHome();return}
 if(t.dataset.camaga){const e=CAL.find(S,S.who,t.dataset.camaga);if(e){e.amaga=1;save();renderHome()}return}
 if(t.dataset.rs){showResum(t.dataset.rs);return}
 if(t.dataset.tu){showUnit(t.dataset.tu);return}
 if(t.dataset.ex){example(t.dataset.ex);return}
 if(t.dataset.sk){start('skill',t.dataset.sk);return}
 switch(t.id){
  case'pinSet':{const v=$('#pin1').value.trim();if(!/^\d{4}$/.test(v)){$('#pinMsg').textContent='Han de ser 4 xifres.';break}S.pin=v;S.pinHint=$('#pinHint').value.trim();save();pinOK=true;closeModal();if(PINFN)PINFN();break}
  case'pinGo':{if($('#pin2').value.trim()===S.pin){pinOK=true;closeModal();if(PINFN)PINFN()}else{$('#pinMsg').textContent='PIN incorrecte.'+(S.pinHint?' Pista: '+S.pinHint:'');$('#pin2').value=''}break}
  case'pinCancel':closeModal();break;
  case'mixBtn':mixOpen();break;case'mixReset':MIX={};MIXR=new Set();mixOpen();break;case'mixAll':units().forEach(u=>MIXR.add(u.id));mixOpen();break;case'mixClose':closeModal();break;
  case'mixGo':{const sp=mixSpec();closeModal();start('exam','MIX:'+sp+'|'+MIXN);break}
  case'addWho':modal(`<h2>Visitant</h2><p>Pots provar la web lliurement. No es guarda el progrés.</p><p>Quin curs vols provar?</p><select id="nwBase" style="width:100%;padding:10px;border-radius:10px;font:inherit">${window.NIVELLS.map(L=>`<option value="${L}">${window.CURSOS[L].curs}</option>`).join('')}</select><div class="row" style="margin-top:14px"><button class="btn" id="visitOk">Comença</button><button class="btn alt" id="visitBack">Torna</button></div>`);break;
  case'visitBack':askWho();break;
  case'segPare':withPin(openPare);break;
  case'pareTab':openPare();break;case'pRep':renderReport();break;case'pCurs':cursUI();break;case'pVis':if(window.SEG)SEG.panell();break;
  case'pareSurt':if(window.SEG&&SEG.surtPare)SEG.surtPare();pinOK=false;fromStore();try{sessionStorage.removeItem('rm-who')}catch(x){}show('home');renderHome();askWho();break;
  case'visitOk':{const b=$('#nwBase').value;const VU=window.unitatsDe(b);UN.Visitant=Object.assign({},VU,{curs:VU.curs+' · visitant',prev:{L:b,nom:'',u:[]}});S.p.Visitant={sk:{},err:[],log:[],days:[],n:0,ok:0,wk:null};posaQui('Visitant');break}
  case'delWho':{const n=S.who;S.extra=S.extra.filter(x=>x.n!==n);delete S.p[n];delete UN[n];S.who=BASES[0];save();renderHome();show('home');break}
  case'scratchBtn':case'abScratch':$('#scratch').hidden?scOpen():scHide();break;
  case'rsPrint':window.print();break;case'rsBack':goBack();break;
  case'abBack':goBack();break;case'abHelp':helpStep();break;case'abMain':if(Q&&Q.done)$('#next').click();else submit();break;
  case'goNext':{const a=t.dataset.act;if(a==='resume')resumeSession();else if(a==='calx'){const ce=CAL.soon(S,S.who);P().calx=today();save();start('exam',calArg(ce))}else start(a);break}
  case'pzOpen':modal(PREMIS.html(P(),pctx())+'<div class="row" style="margin-top:12px"><button class="btn" id="pzClose">Tanca</button></div>');break;case'pzClose':closeModal();break;
  case'calAdd':modal(CAL.form(units().filter(u=>!u.prev).map(u=>[u.id,uTag(u)+': '+u.n])));break;case'calClose':closeModal();break;
  case'calSave':{const r=CAL.read();if(r.err){$('#calMsg').textContent=r.err;break}CAL.add(S,S.who,r.e);save();closeModal();renderHome();break}
  case'goDaily':start('daily');break;case'goQz':if(window.QZ)QZ.home();break;case'goErr':start('err');break;case'goProb':start('prob');break;
  case'next':if(Q.kind==='prob'&&Q.i===Q.list.length-1&&!ladderNext()){finish();break}Q.i++;if(Q.i<Q.list.length)renderQ();else finish();break;
  case'helpBtn':helpStep();break;
  case'quit':case'backF':case'uBack':case'repBack':goBack();break;
  case'home2':renderHome();show('home');break;
  case'qSave':leaveQuiz(true);break;
  case'lvSave':leaveQuiz(true);break;case'lvNo':leaveQuiz(false);break;case'lvStay':$('#leave').hidden=true;break;
  case'resGo':resumeSession();break;case'resDel':delete P().saved;save();renderHome();break;
  case'expBtn':exportData();break;case'impBtn':$('#impF').click();break;
  case'again':start(Q.kind,Q.arg);break;
  case'goRep':withPin(renderReport);break;
  case'goCurs':withPin(cursUI);break;case'cursNo':closeModal();break;
  case'cursOk':{let ch=false;for(const w of Object.keys(window.CURS_DEF)){const el=document.getElementById('curs_'+w);if(!el)continue;const L=el.value;if(L!==window.cursDe(w)){S.curs[w]=L;S.unit[w]='1';ch=true}}save();closeModal();if(ch)location.reload();break}
  case'repPrint':case'uPrint':window.print();break;
  case'resetBtn':withPin(()=>resetUI(true));break;case'resetNo':resetUI(false);break;
  case'resetYes':S.p[S.who]={sk:{},err:[],log:[],days:[],n:0,ok:0,wk:null};save(true);renderHome();break;
  case'updGo':recarrega();break}});
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('prevBox')){S.prevOpen=S.prevOpen||{};S.prevOpen[S.who]=t.open;save()}},true);
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.pplus){S.plus[e.target.dataset.pplus]=e.target.checked;save();return}
 if(e.target.id==='plus'){S.plus[S.who]=e.target.checked;save();renderHome()}
 if(e.target.id==='unitSel'){S.unit[S.who]=e.target.value;save();renderHome()}});
document.addEventListener('keydown',e=>{if(!$('#quiz').hidden&&Q&&Q.done&&e.key==='Enter'&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();$('#next').click()}
 if(!$('#quiz').hidden&&Q&&!Q.done&&Q.w&&Q.w.auto&&/^[1-4]$/.test(e.key)){const b=document.querySelectorAll('.opt')[+e.key-1];if(b)b.click()}});

if(window.QZ)QZ.init({get S(){return S},P,save,show,today,UN,withPin,modal,closeModal,back:goBack,hideBack:h=>{$('#backF').hidden=h;document.body.classList.toggle('qzp',h)}});
{let pv=false;try{pv=sessionStorage.getItem('rm-pv')==='1'}catch(e){}applyOpt();renderHome();show('home');if(esPare()&&(pv||!triat()))openPare();else if(!triat()&&location.hash!=='#prova')askWho()}
const APPV=document.querySelector('meta[name=app-version]').content;
{const u=document.querySelector('meta[name=app-updated]');const d=u&&u.content?new Date(u.content):null;if(d&&!isNaN(d)){const f=new Intl.DateTimeFormat('ca-ES',{timeZone:'Europe/Madrid',day:'numeric',month:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(d);$('#updAt').textContent='Última actualització: '+f.replace(',',' a les')}}
/* versió nova: a l'inici (sense res a mitges) es recarrega sola; en un exercici, avís amb botó «Actualitza» */
const quiet=()=>VIEW==='home'&&$('#modal').hidden&&!document.querySelector('.seg-ov')&&!/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||'');
let RL=false;const recarrega=()=>{if(RL)return;RL=true;location.reload()};
async function checkV(){try{const r=await fetch('index.html',{cache:'no-store'});const t=await r.text();const m=t.match(/name="app-version" content="([^"]+)"/);if(m&&m[1]!==APPV){if(quiet())recarrega();else $('#upd').hidden=false}}catch(e){}}
let SWR=null;
if(location.protocol.startsWith('http')){setTimeout(checkV,3000);const torna=()=>{if(document.hidden)return;checkV();if(SWR)SWR.update().catch(()=>{})};document.addEventListener('visibilitychange',torna);addEventListener('pageshow',e=>{if(e.persisted)torna()});setInterval(torna,30*60e3)}
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{SWR=r}).catch(()=>{});
 const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)checkV()})}
window.dbg={get Q(){return Q},start,allSkills,submit};
}
