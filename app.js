// Aplicació: perfils, unitats, sessions amb repetició espaiada, errades, teoria, informe.
{
const $=s=>document.querySelector(s);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const G={};M.G.forEach(g=>G[g.id]=g);const UN=window.UNITATS;
const KEY='repas-mates-v1';
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.p)S={who:'Marc',plus:{},unit:{},p:{}};
for(const w of Object.keys(UN))S.p[w]=Object.assign({sk:{},err:[],log:[],days:[],n:0,ok:0,wk:null},S.p[w]||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const P=()=>S.p[S.who];
const today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const GAP=[1,1,2,4,7,15,30];const GOAL=5;const weekNo=()=>Math.floor((today()+3)/7);
const weekN=p=>p.wk&&p.wk.w===weekNo()?p.wk.n:0;
const rseed=()=>Math.floor(Math.random()*2**31);
/* unitats de l'alumne actual */
function units(who){who=who||S.who;const U=UN[who];const base=U.u.map(([id,n,gs])=>({id,n,gs,L:U.L,plus:false}));
 return S.plus[who]?base.concat(U.plus.u.map(([id,n,gs])=>({id,n,gs,L:U.plus.L,plus:true}))):base}
const skills=u=>u.gs.filter(g=>G[g]).map(g=>g+'|'+u.L);
const allSkills=()=>[...new Set(units().flatMap(skills))];
const gOf=k=>G[k.split('|')[0]],LOf=k=>k.split('|')[1];
const st=k=>P().sk[k];
const lvl=k=>{const s=st(k);return s?Math.min(s.b,4)/4:0};
const mastery=u=>{const ks=skills(u);return ks.reduce((a,k)=>a+lvl(k),0)/ks.length};
const curUnit=()=>S.unit[S.who]||'1';
const streak=()=>{const ds=new Set(P().days);let d=today();if(!ds.has(d))d--;let n=0;while(ds.has(d)){n++;d--}return n};
function record(k,ok,seed,helped,pb){const p=P(),d=today();const s=p.sk[k]||(p.sk[k]={b:0,d:d,n:0,ok:0,last:null});
 s.n++;p.n++;if(ok){s.ok++;p.ok++}
 if(ok&&!helped){s.b=Math.min(s.b+1,GAP.length-1);s.d=d+GAP[s.b]}else if(ok){s.d=d+1}else{s.b=Math.max(0,s.b-2);s.d=d+1}
 s.last=ok?1:0;
 if(!ok){p.err=p.err.filter(e=>!(e.k===k&&e.s===seed));p.err.push({k,s:seed,pb:pb?{q:pb.q,fig:pb.fig,proto:pb.proto,a:pb.a,st:pb.st,u:pb.u}:null});if(p.err.length>40)p.err.shift()}
 if(!p.days.includes(d)){p.days.push(d);if(p.days.length>400)p.days.shift()}save()}
const dOf=k=>{const s=P().sk[k];const b=s?s.b:0;return b<=1?1:b<=3?2:3};
const gen=(k,seed,d)=>{const g=gOf(k);const R=M.rng(seed);R.d=d||dOf(k);return g.g(R,LOf(k))};

/* ---------- capçalera i inici ---------- */
function renderHead(){document.body.dataset.who=S.who;
 $('#who').innerHTML=Object.keys(UN).map(w=>`<button class="chip ${w===S.who?'on':''}" data-w="${w}">${w}<small>${UN[w].curs}</small></button>`).join('');
 $('#sub').textContent=`${UN[S.who].curs} · ${UN[S.who].llibre}`;
 $('#plus').checked=!!S.plus[S.who];$('#plusTxt').textContent=`Mostra també el nivell avançat (${UN[S.who].plus.nom.split('· ')[1]})`}
function renderHome(){renderHead();const p=P();const sv=p.saved;
 $('#resume').innerHTML=sv?`<div class="card resume"><div><b>Tens una sessió guardada</b><br><span>${esc(sv.label)} · vas per l'exercici ${sv.i+1} de ${sv.list.length} (${sv.ok} encerts)</span></div><div class="row"><button class="btn" id="resGo">Continua on ho vas deixar</button><button class="btn alt sm" id="resDel">Descarta-la</button></div></div>`:'';$('#fxLink').href='fitxes.html?a='+S.who;
 $('#stStreak').textContent=streak();$('#stDone').textContent=p.n;$('#stAcc').textContent=p.n?Math.round(p.ok/p.n*100)+'%':'–';
 const wn=weekN(p);$('#week').innerHTML=`Objectiu de la setmana: ${Array.from({length:GOAL},(_,i)=>`<i class="${i<wn?'on':''}"></i>`).join('')} ${wn>=GOAL?'aconseguit! 🎉':`${wn} de ${GOAL} sessions`}`;
 $('#errTxt').textContent=p.err.length?`Tens ${p.err.length} exercici${p.err.length>1?'s':''} per a tornar a fer.`:'No tens errades pendents.';$('#goErr').disabled=!p.err.length;
 const us=units(),cu=curUnit();
 $('#unitSub').textContent=`Els exercicis segueixen les unitats del llibre. Tria la unitat que fan ara a classe i la sessió d'avui en traurà més.`;
 $('#unitRow').innerHTML=`<label for="unitSel">Ara a classe estem en la</label><select id="unitSel">${UN[S.who].u.map(([id,n])=>`<option value="${id}" ${id===cu?'selected':''}>unitat ${id}: ${esc(n)}</option>`).join('')}</select>`;
 const card=u=>{const m=mastery(u),ks=skills(u),seen=ks.filter(k=>st(k)).length;return`<div class="un ${u.id===cu&&!u.plus?'cur':''}"><h3><span class="nb">${u.id}</span>${esc(u.n)}${u.id===cu&&!u.plus?'<span class="badge cur">a classe</span>':''}${m>=.8?'<span class="badge m">🏅</span>':''}</h3>
  <div class="bar"><i style="width:${Math.round(m*100)}%"></i></div><p class="meta">${ks.length} tipus d'exercici · ${seen?`${Math.round(m*100)}% dominat`:'sense començar'}</p>
  <div class="row"><button class="btn" data-pu="${u.id}">Practica</button><button class="btn alt" data-tu="${u.id}">Teoria i exemples</button><button class="btn alt" data-xu="${u.id}">Examen</button><a class="btn alt" style="text-decoration:none;display:inline-flex;align-items:center" href="fitxes.html?a=${S.who}&u=${u.id}">Fitxes</a></div></div>`};
 $('#units').innerHTML=us.filter(u=>!u.plus).map(card).join('');
 const pl=us.filter(u=>u.plus);$('#plusBox').innerHTML=pl.length?`<h2 class="sec">${UN[S.who].plus.nom}</h2><p class="secp">Per a anar més enllà del curs.</p><div class="units">${pl.map(card).join('')}</div>`:'';
 $('#log').innerHTML=p.log.slice(-6).reverse().map(l=>`<li><span>${l.d} · ${esc(l.t)}</span><b>${l.ok}/${l.n}</b></li>`).join('')||'<li>Encara no hi ha cap sessió.</li>';
 resetUI(false)}
function resetUI(ask){$('#resetRow').innerHTML=ask?`<span>Segur que vols esborrar tot el progrés de ${S.who}?</span><button class="btn sm" id="resetYes">Sí, esborra</button><button class="btn alt sm" id="resetNo">No</button>`:`<button class="btn alt sm" id="resetBtn">Esborra el progrés de ${S.who}</button>`}
let VIEW='home',VARG=null,NAV=[],BACKING=false;
function show(v,arg){if(!BACKING&&(v!==VIEW||arg!==VARG)){if(VIEW!=='end'&&!(VIEW==='quiz'&&v==='end')){NAV.push({v:VIEW,a:VARG});try{history.pushState({n:NAV.length},'')}catch(e){}}}
 if(v==='home')NAV=[];VIEW=v;VARG=arg??null;
 for(const s of['home','quiz','end','unit','report'])$('#'+s).hidden=s!==v;$('#backF').hidden=v==='home';window.scrollTo(0,0)}
/* tornar arrere: botó flotant i botó del navegador */
function goBack(){if(VIEW==='quiz'&&Q&&!Q.asked&&(Q.i>0||Q.done)){askLeave();return}
 let t=NAV.pop();while(t&&(t.v==='quiz'||t.v==='end'))t=NAV.pop();if(!t)t={v:'home'};
 BACKING=true;try{if(t.v==='unit'&&findU(t.a))showUnit(t.a);else if(t.v==='report')renderReport();else{renderHome();show('home')}}finally{BACKING=false}}
window.addEventListener('popstate',()=>{if(VIEW==='quiz'&&Q&&!Q.asked&&(Q.i>0||Q.done)){try{history.pushState({},'')}catch(e){}askLeave();return}goBack()});
function askLeave(){$('#leave').hidden=false;$('#leave').scrollIntoView({block:'nearest'})}
/* guardar la sessió a mitges */
function saveSession(){if(!Q)return;const i=Q.done?Q.i+1:Q.i;if(i>=Q.list.length)return;
 P().saved={kind:Q.kind,arg:Q.arg,label:Q.label,list:Q.list,i,ok:Q.ok,miss:Q.miss,med0:[...Q.med0],when:Date.now()};save()}
function resumeSession(){const sv=P().saved;if(!sv)return;delete P().saved;save();
 Q={kind:sv.kind,arg:sv.arg,list:sv.list,i:sv.i,ok:sv.ok,miss:sv.miss||[],label:sv.label,med0:new Set(sv.med0||[])};show('quiz');renderQ()}
function leaveQuiz(keep){if(keep)saveSession();if(Q)Q.asked=true;$('#leave').hidden=true;goBack()}
/* còpia del progrés en un fitxer */
function exportData(){const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=document.createElement('a');const d=new Date();
 a.href=URL.createObjectURL(b);a.download=`repas-mates-${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function importData(f){const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||!o.p)throw 0;for(const w in UN)if(o.p[w])S.p[w]=Object.assign({sk:{},err:[],log:[],days:[],n:0,ok:0,wk:null},o.p[w]);save();renderHome();$('#ioMsg').textContent='Progrés recuperat.'}catch(e){$('#ioMsg').textContent='Eixe fitxer no és una còpia vàlida.'}};r.readAsText(f)}
const findU=id=>units().find(u=>u.id===id);

/* ---------- sessions ---------- */
let Q=null;
function start(kind,arg){let list=[],label='';const d=today();
 if(kind==='daily'){const all=allSkills(),cu=findU(curUnit()),cus=cu?skills(cu):[];
  const due=shuf(all.filter(k=>st(k)&&st(k).d<=d)).sort((a,b)=>st(a).b-st(b).b).slice(0,5);
  const curNew=shuf(cus.filter(k=>!due.includes(k))).sort((a,b)=>lvl(a)-lvl(b));
  const fresh=shuf(all.filter(k=>!st(k)&&!due.includes(k)&&!cus.includes(k)));
  let ks=due.concat(curNew.slice(0,Math.max(3,7-due.length)));for(const k of fresh){if(ks.length>=10)break;ks.push(k)}
  for(const k of shuf(all)){if(ks.length>=10)break;ks.push(k)}
  list=shuf(ks.slice(0,10)).map(k=>({k,s:rseed()}));label="Sessió d'avui"}
 else if(kind==='err'){list=shuf(P().err.filter(e=>G[e.k.split('|')[0]])).slice(0,10).map(e=>({k:e.k,s:e.s,re:1,pb:e.pb}));label='Les meues errades'}
 else if(kind==='prob'){const pk=allSkills().filter(k=>k.startsWith('pr_'));list=Array.from({length:6},(_,i)=>({k:shuf(pk)[0],s:rseed()}));label='Repte de problemes'}
 else if(kind==='unit'){const u=findU(arg);const ks=skills(u);list=Array.from({length:10},(_,i)=>({k:ks[i%ks.length],s:rseed()}));list=shuf(list);label=`Unitat ${u.id}: ${u.n}`}
 else if(kind==='exam'){const u=findU(arg);const ks=shuf(skills(u));const ds=[1,1,1,2,2,2,2,3,3,3];list=ds.map((d,i)=>({k:ks[i%ks.length],s:rseed(),d}));label=`Examen · ${u.plus?'Avançat ':'Unitat '}${u.id}: ${u.n}`}
 else if(kind==='skill'){list=Array.from({length:8},()=>({k:arg,s:rseed()}));label=gOf(arg).n}
 if(!list.length)return;
 Q={kind,arg,list,i:0,ok:0,miss:[],label,med0:new Set(units().filter(u=>mastery(u)>=.8).map(u=>u.id))};show('quiz');renderQ()}
function renderQ(){const it=Q.list[Q.i];$('#leave').hidden=true;if(!it.pb&&!it.d)it.d=dOf(it.k);const pb=it.pb?JSON.parse(JSON.stringify(it.pb)):gen(it.k,it.s,it.d);Q.pb=pb;Q.done=false;Q.helped=0;
 $('#qLabel').textContent=`${Q.label} · ${Q.i+1} de ${Q.list.length}`;$('#qProg').style.width=(Q.i/Q.list.length*100)+'%';
 $('#qIns').textContent=(Q.kind==='skill'?'':gOf(it.k).n+'  ')+(it.d?'●'.repeat(it.d)+'○'.repeat(3-it.d):'');
 $('#qQ').innerHTML=pb.q;const fig=pb.proto!=null?W.proto(pb.proto):pb.fig;$('#qFig').innerHTML=fig?`<div class="figw">${fig}</div>`:'';
 const h=$('#qA');Q.w=(W[pb.a.t]||W.num)(h,pb.a,pb,submit);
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
  if(k==='del')cur.value=cur.value.slice(0,-1);else if(k==='next'){cur=ins[(ins.indexOf(cur)+1)%ins.length]}
  else if(k==='−'){cur.value=cur.value.startsWith('−')||cur.value.startsWith('-')?cur.value.slice(1):'−'+cur.value}else cur.value+=k;
  ins.forEach(i=>i.classList.toggle('kpcur',i===cur))});
 ins[0].classList.toggle('kpcur',on);const anchor=h.querySelector('.ans');anchor.after(box);box.before(tg)}
function helpStep(){if(Q.done)return;const st=Q.pb.st||[];const n=Math.min(st.length-1,Q.helped+1);if(st.length<2&&Q.helped>=1)return;
 Q.helped=Math.max(1,n);const shown=st.slice(0,Math.max(1,st.length>1?n:1));
 $('#help').className='help show';$('#help').innerHTML=`<b>Pistes</b><ol>${shown.map(s=>`<li>${s}</li>`).join('')}</ol>`;
 if(shown.length>=st.length-1)$('#helpBtn').hidden=true;else $('#helpBtn').textContent='Una altra pista'}
const PRAISE=['Molt bé!','Perfecte!','Genial!','Correcte!','Així es fa!'];
function submit(){if(Q.done)return;if(Q.w.empty()){const i=$('#qA input');if(i)i.focus();return}
 const bad=v=>v!=null&&String(v).trim()&&isNaN(M.parse(v));const gv=Q.w.get();
 if((Q.pb.a.t==='num'&&bad(gv))||(Q.pb.a.t==='multi'&&gv.some(bad))||(Q.pb.a.t==='frac'&&(bad(gv.n)||bad(gv.d)))){const tip=document.querySelector('#qA .wtip')||(()=>{const p=document.createElement('p');p.className='wtip';$('#qA .ans').after(p);return p})();tip.innerHTML='<b style="color:var(--bad)">Escriu la resposta amb xifres (per exemple 800.000 o 3,5).</b>';return}
 Q.done=true;const it=Q.list[Q.i],pb=Q.pb,ok=M.check(pb.a,gv);
 record(it.k,ok,it.s,Q.helped>0,pb);if(ok){Q.ok++;if(it.re)P().err=P().err.filter(e=>!(e.k===it.k&&e.s===it.s)),save()}else Q.miss.push({it,pb});
 Q.w.lock(ok);document.querySelectorAll('#qA .kp,#qA .kptg').forEach(e=>e.remove());const c=$('#chk');if(c)c.parentNode.remove();$('#helpBtn').hidden=true;$('#help').className='help';
 const fb=$('#fb');fb.className='fb show '+(ok?'good':'bad');
 fb.innerHTML=`<strong class="t">${ok?PRAISE[Math.floor(Math.random()*PRAISE.length)]+(Q.helped?' (amb ajuda)':''):'No és correcte.'}</strong>${ok?'':`<p>La resposta és: <b>${M.show(pb.a)}</b></p>`}
  ${pb.st&&pb.st.length?`<details ${ok?'':'open'}><summary><b>Com es resol</b></summary><ol>${pb.st.map(s=>`<li>${s}</li>`).join('')}</ol></details>`:''}`;
 const n=$('#next');n.hidden=false;n.textContent=Q.i+1<Q.list.length?'Següent':'Acaba';n.focus()}
function finish(){const p=P(),d=new Date();p.log.push({d:`${d.getDate()}/${d.getMonth()+1}`,t:Q.label,ok:Q.ok,n:Q.list.length});if(p.log.length>80)p.log.shift();
 const w0=weekN(p);if(Q.list.length>=5)p.wk={w:weekNo(),n:w0+1};save();const r=Q.ok/Q.list.length;
 $('#eLabel').textContent=Q.label;$('#eScore').textContent=`${Q.ok}/${Q.list.length}`;
 if(Q.kind==='exam'){const nota=Math.round(Q.ok/Q.list.length*100)/10;(p.ex=p.ex||[]).push({d:`${d.getDate()}/${d.getMonth()+1}`,u:Q.arg,t:Q.label.replace(/^Examen · /,''),nota});if(p.ex.length>60)p.ex.shift();save();
  $('#eScore').innerHTML=`Nota: ${M.fmt(nota)}<small style="font-size:.45em"> / 10</small>`}
 const extra=[];if(w0<GOAL&&weekN(p)>=GOAL)extra.push('Objectiu de la setmana aconseguit! 🎉');
 const nm=units().filter(u=>mastery(u)>=.8&&!Q.med0.has(u.id));if(nm.length)extra.push('Nova medalla 🏅: '+nm.map(u=>u.n).join(', '));
 $('#eMsg').textContent=(Q.kind==='exam'?(r>=.9?'Excel·lent! ':r>=.7?'Notable! ':r>=.5?'Aprovat. ':'Encara no està aprovat. ')+(r<1?'Mira a baix què has fallat i repassa-ho. ':''):'')+(Q.kind==='exam'?'':(r===1?'Perfecte! Ho domines.':r>=.8?'Molt bé! Quasi tot correcte.':r>=.5?'Bé! Repassa les que has fallat.':'Cal repassar-ho una mica més. Les errades tornaran a eixir.'))+(extra.length?' '+extra.join(' '):'');
 $('#again').textContent=Q.kind==='exam'?'Un altre examen':'Una altra ronda';$('#eMiss').innerHTML=Q.miss.length?'<li><b>Per a repassar</b></li>'+Q.miss.map(({it,pb})=>`<li><small>${esc(gOf(it.k).n)}</small><br>${pb.q}<br><small>Resposta:</small> <b>${M.show(pb.a)}</b></li>`).join(''):'';
 show('end')}

/* ---------- teoria i exemples de la unitat ---------- */
function showUnit(id){const u=findU(id);if(!u)return;Q=null;
 $('#uLabel').textContent=`${u.plus?UN[S.who].plus.nom:'Unitat '+u.id} · Teoria i exemples`;$('#uTitle').textContent=u.n;
 const lx=(P().ex||[]).filter(e=>e.u===u.id).pop();$('#uGo').innerHTML=`<button class="btn" data-pu="${u.id}">Practica tota la unitat</button><button class="btn alt" data-xu="${u.id}">Fes l'examen (10 preguntes, nota sobre 10)</button>${lx?`<span class="note">Últim examen: <b>${M.fmt(lx.nota)}</b> (${lx.d})</span>`:''}`;
 $('#uFx').innerHTML=`<h3 style="margin:18px 0 6px;font-size:20px">Fitxes per imprimir</h3><p class="note" style="margin:0 0 8px">Cada fitxa amb el seu solucionari. ●○○ fitxes 1-7, ●●○ 8-14, ●●● 15-20.</p><div class="fxn">${Array.from({length:20},(_,i)=>`<a href="fitxes.html?a=${S.who}&u=${u.id}&f=${i+1}">Fitxa ${i+1}</a>`).join('')}</div>`;
 $('#uSkills').innerHTML=skills(u).map(k=>{const g=gOf(k),s=st(k);return`<div class="skill" data-k="${k}"><h3>${esc(g.n)}${s&&s.b>=3?' <span class="badge m">dominat</span>':''}</h3><ul class="th">${(g.th||[]).map(t=>`<li>${t}</li>`).join('')}</ul>
  <div class="ex" hidden></div><div class="row" style="margin-top:10px"><button class="btn alt sm" data-ex="${k}">Exemple resolt</button><button class="btn sm" data-sk="${k}">Practica això</button></div></div>`}).join('');
 show('unit',id)}
function example(k){const box=document.querySelector(`.skill[data-k="${k}"] .ex`);const pb=gen(k,rseed());const fig=pb.proto!=null?W.proto(pb.proto):pb.fig;
 box.hidden=false;box.innerHTML=`<div class="q">${pb.q}</div>${fig?`<div class="figw">${fig}</div>`:''}<p><b>Solució:</b> ${M.show(pb.a)}</p><ol>${(pb.st||[]).map(s=>`<li>${s}</li>`).join('')}</ol>`;
 document.querySelector(`[data-ex="${k}"]`).textContent='Un altre exemple'}

/* ---------- informe ---------- */
function renderReport(){const cur=S.who;let h='';
 for(const who of Object.keys(UN)){S.who=who;const p=P();
  h+=`<h2>${who} · ${UN[who].curs}</h2><p>${p.n} exercicis, ${p.n?Math.round(p.ok/p.n*100):0}% d'encerts · ${streak()} dies seguits · ${weekN(p)} de ${GOAL} sessions esta setmana · ${p.err.length} errades pendents.</p>`;
  h+=`<h3>Unitats${S.unit[who]?` (a classe: unitat ${S.unit[who]})`:''}</h3><table><tr><th>Unitat</th><th>Dominat</th><th>Exercicis</th><th>Encerts</th></tr>`;
  for(const u of units(who)){const ks=skills(u),n=ks.reduce((a,k)=>a+(st(k)?st(k).n:0),0),ok=ks.reduce((a,k)=>a+(st(k)?st(k).ok:0),0);if(!n&&u.plus)continue;
   h+=`<tr><td>${u.plus?'Avançat ':''}${u.id}. ${esc(u.n)}</td><td class="n">${Math.round(mastery(u)*100)}%</td><td class="n">${n}</td><td class="n">${n?Math.round(ok/n*100)+'%':'–'}</td></tr>`}
  h+='</table>';
  const weak=allSkills().filter(k=>st(k)&&st(k).n>=3&&st(k).ok/st(k).n<.6).sort((a,b)=>st(a).ok/st(a).n-st(b).ok/st(b).n).slice(0,8);
  h+=`<h3>On costa més</h3>${weak.length?`<table><tr><th>Tipus d'exercici</th><th>Encerts</th></tr>${weak.map(k=>`<tr><td>${esc(gOf(k).n)}</td><td class="n">${st(k).ok}/${st(k).n}</td></tr>`).join('')}</table>`:'<p class="note">Encara no hi ha prou dades o ho porta tot bé.</p>'}`;
  const ex=(p.ex||[]).slice(-10).reverse();h+=`<h3>Exàmens d'unitat</h3>${ex.length?`<table><tr><th>Data</th><th>Unitat</th><th>Nota</th></tr>${ex.map(e=>`<tr><td>${e.d}</td><td>${esc(e.t)}</td><td class="n"><b style="color:${e.nota>=5?'var(--ok)':'var(--bad)'}">${M.fmt(e.nota)}</b></td></tr>`).join('')}</table>`:'<p class="note">Encara no ha fet cap examen.</p>'}`;
  h+=`<h3>Últimes sessions</h3>${p.log.length?`<table>${p.log.slice(-8).reverse().map(l=>`<tr><td>${l.d}</td><td>${esc(l.t)}</td><td class="n">${l.ok}/${l.n}</td></tr>`).join('')}</table>`:'<p class="note">Cap sessió encara.</p>'}`}
 S.who=cur;$('#repOut').innerHTML=h;show('report')}

/* ---------- esdeveniments ---------- */
$('#impF').addEventListener('change',e=>{if(e.target.files[0])importData(e.target.files[0]);e.target.value=''});
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-w]');if(!t)return;
 if(t.dataset.w){S.who=t.dataset.w;save();renderHome();show('home');return}
 if(t.dataset.pu){start('unit',t.dataset.pu);return}
 if(t.dataset.xu){start('exam',t.dataset.xu);return}
 if(t.dataset.tu){showUnit(t.dataset.tu);return}
 if(t.dataset.ex){example(t.dataset.ex);return}
 if(t.dataset.sk){start('skill',t.dataset.sk);return}
 switch(t.id){
  case'goDaily':start('daily');break;case'goErr':start('err');break;case'goProb':start('prob');break;
  case'next':Q.i++;if(Q.i<Q.list.length)renderQ();else finish();break;
  case'helpBtn':helpStep();break;
  case'quit':case'backF':case'uBack':case'repBack':goBack();break;
  case'home2':renderHome();show('home');break;
  case'qSave':leaveQuiz(true);break;
  case'lvSave':leaveQuiz(true);break;case'lvNo':leaveQuiz(false);break;case'lvStay':$('#leave').hidden=true;break;
  case'resGo':resumeSession();break;case'resDel':delete P().saved;save();renderHome();break;
  case'expBtn':exportData();break;case'impBtn':$('#impF').click();break;
  case'again':start(Q.kind,Q.arg);break;
  case'goRep':renderReport();break;
  case'repPrint':case'uPrint':window.print();break;
  case'resetBtn':resetUI(true);break;case'resetNo':resetUI(false);break;
  case'resetYes':S.p[S.who]={sk:{},err:[],log:[],days:[],n:0,ok:0,wk:null};save();renderHome();break;
  case'updGo':location.reload();break}});
document.addEventListener('change',e=>{if(e.target.id==='plus'){S.plus[S.who]=e.target.checked;save();renderHome()}
 if(e.target.id==='unitSel'){S.unit[S.who]=e.target.value;save();renderHome()}});
document.addEventListener('keydown',e=>{if(!$('#quiz').hidden&&Q&&Q.done&&e.key==='Enter'&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();$('#next').click()}
 if(!$('#quiz').hidden&&Q&&!Q.done&&Q.w&&Q.w.auto&&/^[1-4]$/.test(e.key)){const b=document.querySelectorAll('.opt')[+e.key-1];if(b)b.click()}});

renderHome();show('home');
const APPV=document.querySelector('meta[name=app-version]').content;
async function checkV(){try{const r=await fetch('index.html',{cache:'no-store'});const t=await r.text();const m=t.match(/name="app-version" content="([^"]+)"/);if(m&&m[1]!==APPV)$('#upd').hidden=false}catch(e){}}
if(location.protocol.startsWith('http')){setTimeout(checkV,3000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkV()})}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
