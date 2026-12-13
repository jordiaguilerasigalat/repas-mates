// Premis i rècords personals (Jordi, 13/12): cada xiquet competix amb ell mateix, no amb el germà.
// Medalles de bronze, plata, or i diamant per fites, trofeus per tema dominat, rècords personals i «Nou rècord!».
// El mateix fitxer a les dues webs; el que és propi de cada web arriba en ctx (vegeu app.js / index.html).
// Dades a p.rec: {run, bestRun, day:{d,n}, bestDay, perfect, weeks:[], fixed, bestStreak, got:{'id:tier':'d/m'}}
(function(){
const TIER=[['Bronze','🥉','#b06a2c'],['Plata','🥈','#7d8796'],['Or','🥇','#c99700'],['Diamant','💎','#2a8fc7']];
const BASE=[
 ['ex','Treballador','✏️','exercicis fets',[100,500,1500,4000],c=>c.p.n||0],
 ['dies','Constància','🔥','dies seguits estudiant (el teu rècord)',[3,7,15,30],c=>c.r.bestStreak],
 ['run','Ratxa','⚡','encerts seguits sense fallar (el teu rècord)',[10,25,50,100],c=>c.r.bestRun],
 ['dia','Maratonià','🏃','exercicis en un sol dia (el teu rècord)',[30,60,100,150],c=>c.r.bestDay],
 ['perf','Perfecte','💯','sessions sense cap errada (de 5 exercicis o més)',[1,5,15,40],c=>c.r.perfect,'sessió sense cap errada'],
 ['set','Setmanes complides','📅','setmanes amb l\'objectiu complit',[1,4,10,25],c=>c.r.weeks.length,'setmana amb l\'objectiu complit'],
 ['fix','Arreglaerrades','🔧','errades que has tornat a fer bé',[10,50,150,400],c=>c.r.fixed],
 ['nota','Examinador','📝','exàmens amb un 9 o més',[1,3,8,20],c=>c.ex9,'examen amb un 9 o més']];
const today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const dm=()=>{const d=new Date();return`${d.getDate()}/${d.getMonth()+1}`};
const longest=days=>{const s=[...new Set(days||[])].sort((a,b)=>a-b);let b=0,c=0,prev=null;for(const d of s){c=prev!=null&&d===prev+1?c+1:1;b=Math.max(b,c);prev=d}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function R(p){if(!p.rec){const lg=p.log||[];p.rec={run:0,bestRun:0,day:{d:0,n:0},bestDay:0,perfect:lg.filter(l=>l.n>=5&&l.ok===l.n).length,weeks:[],fixed:0,bestStreak:longest(p.days),got:{},init:1}}
 const r=p.rec;r.weeks=r.weeks||[];r.got=r.got||{};return r}
function meds(c){return BASE.concat(c.extra||[])}
function ctxOf(p,c){c=Object.assign({},c);c.p=p;c.r=R(p);if(c.streak!=null)c.r.bestStreak=Math.max(c.r.bestStreak,c.streak);
 const ex=p.ex||[];c.ex9=c.ex9!=null?c.ex9:ex.filter(e=>e.nota>=9).length;c.bestNota=c.bestNota!=null?c.bestNota:(ex.length?Math.max(...ex.map(e=>e.nota)):null);return c}
const desc=(m,n)=>(n===1&&m[6]?m[6]:m[3]).replace(/ \(el teu rècord\)/,'');
const tierOf=(m,v)=>{let t=-1;m[4].forEach((x,i)=>{if(v>=x)t=i});return t};
const P={TIER,
 // cada resposta: ratxa d'encerts i exercicis del dia
 answer(p,ok){const r=R(p),d=today();if(ok){r.run++;r.bestRun=Math.max(r.bestRun,r.run)}else r.run=0;
  if(r.day.d!==d)r.day={d,n:0};r.day.n++;r.bestDay=Math.max(r.bestDay,r.day.n)},
 // en acabar una sessió
 session(p,ok,n,weekNo,weekDone){const r=R(p);if(n>=5&&ok===n)r.perfect++;if(weekDone&&!r.weeks.includes(weekNo))r.weeks.push(weekNo)},
 fixed(p,n){R(p).fixed+=n==null?1:n},
 // foto dels rècords abans de començar, per a dir «Nou rècord!» en acabar
 snap(p,c){c=ctxOf(p,c);return{run:c.r.bestRun,day:c.r.bestDay,st:c.r.bestStreak,nota:c.bestNota,x:(c.records||[]).map(x=>x[1])}},
 // medalles noves (des de l'última vegada) i rècords nous (des de la foto)
 check(p,c,snap){c=ctxOf(p,c);const r=c.r,out=[];
  for(const m of meds(c)){const t=tierOf(m,m[5](c));let nw=-1;for(let i=0;i<=t;i++){const k=m[0]+':'+i;if(!r.got[k]){r.got[k]=dm();nw=i}}
   if(nw>=0&&!r.init)out.push(`${TIER[nw][1]} Medalla ${TIER[nw][0].toLowerCase()} «${m[1]}»: ${m[4][nw]} ${desc(m,m[4][nw])}`)}
  for(const t of c.trophies||[]){const k='tr:'+t;if(!r.got[k]){r.got[k]=dm();if(!r.init)out.push(`🏆 Trofeu: has dominat «${t}»`)}}
  delete r.init;
  const rec=[];if(snap){if(r.bestRun>snap.run&&r.bestRun>=5)rec.push(`${r.bestRun} encerts seguits`);if(r.bestDay>snap.day&&r.bestDay>=20&&snap.day>0)rec.push(`${r.bestDay} exercicis en un dia`);
   if(r.bestStreak>snap.st&&r.bestStreak>=2)rec.push(`${r.bestStreak} dies seguits`);if(c.bestNota!=null&&(snap.nota==null||c.bestNota>snap.nota)&&snap.nota!=null)rec.push(`millor nota d'examen: ${String(c.bestNota).replace('.',',')}`);
   (c.records||[]).forEach((x,i)=>{if(x[2]&&snap.x[i]!=null&&x[1]>snap.x[i])rec.push(`${x[0]}: ${x[1]}`)})}
  return{med:out,rec}},
 // el repte més a prop: la medalla que tens més a prop d'aconseguir, o batre un rècord
 next(p,c){c=ctxOf(p,c);let best=null;
  for(const m of meds(c)){const v=m[5](c),t=tierOf(m,v);if(t>=3)continue;const goal=m[4][t+1],from=t>=0?m[4][t]:0,f=(v-from)/(goal-from);if(!best||f>best.f)best={f,m,v,goal,t:t+1}}
  if(!best)return'Ho tens tot! Ara intenta batre els teus rècords.';
  const falta=best.goal-best.v;return`${TIER[best.t][1]} Et ${falta===1?'falta':'falten'} <b>${falta}</b> per a la medalla ${TIER[best.t][0].toLowerCase()} «${best.m[1]}» (${best.goal} ${desc(best.m,best.goal)}).`},
 count(p,c){c=ctxOf(p,c);return meds(c).reduce((a,m)=>a+tierOf(m,m[5](c))+1,0)+(c.trophies||[]).length},
 // la vitrina
 html(p,c){c=ctxOf(p,c);const r=c.r;
  const recs=[['🔥 Dies seguits',r.bestStreak],['⚡ Encerts seguits',r.bestRun],['🏃 Exercicis en un dia',r.bestDay],['📝 Millor nota d\'examen',c.bestNota==null?'–':String(c.bestNota).replace('.',',')]].concat((c.records||[]).map(x=>[x[0],x[1]==null?'–':x[1]]));
  const card=m=>{const v=m[5](c),t=tierOf(m,v),nx=m[4][t+1];return`<div class="pz ${t>=0?'on':''}" style="--tc:${t>=0?TIER[t][2]:'#b9bfd3'}"><div class="pzi">${t>=0?TIER[t][1]:'🔒'}<span>${m[2]}</span></div><b>${esc(m[1])}</b><small>${esc(m[3])}</small>
   <div class="pzt">${m[4].map((x,i)=>`<i class="${i<=t?'on':''}" title="${TIER[i][0]}: ${x}">${TIER[i][1]}</i>`).join('')}</div>${nx!=null?`<div class="pzb"><i style="width:${Math.min(100,Math.round(v/nx*100))}%"></i></div><small>${v} de ${nx}</small>`:'<small>Totes aconseguides!</small>'}</div>`};
  return`<h2 style="margin-top:0">🏆 Els meus premis</h2><p class="note">Competixes amb tu mateix: cada medalla té quatre graus (bronze, plata, or i diamant).</p>
   <p class="pznext">${P.next(p,c)}</p>
   <h3>Els meus rècords</h3><div class="pzr">${recs.map(x=>`<div><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>
   <h3>Medalles</h3><div class="pzg">${meds(c).map(card).join('')}</div>
   <h3>Trofeus de tema dominat</h3>${(c.trophies||[]).length?`<div class="pztr">${c.trophies.map(t=>`<span>🏆 ${esc(t)}</span>`).join('')}</div>`:'<p class="note">Quan domines un tema (80 %), guanyes el seu trofeu.</p>'}`},
 css:`.pznext{background:#fff6d6;color:#5a4300;border-radius:12px;padding:10px 12px;font-weight:800}
.pzr{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin:6px 0 10px}.pzr div{background:var(--soft,#f2f5fb);border-radius:12px;padding:8px 10px;display:flex;flex-direction:column}.pzr b{font-size:26px;font-weight:900;color:var(--c)}.pzr span{font-size:13px;font-weight:800;color:var(--mute)}
.pzg{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin:6px 0 10px}
.pz{border:2px solid var(--line);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:3px;opacity:.75}.pz.on{opacity:1;border-color:var(--tc)}
.pzi{font-size:30px;display:flex;gap:6px;align-items:center}.pzi span{font-size:20px}.pz b{font-weight:900}.pz small{color:var(--mute);font-weight:700;font-size:12.5px}
.pzt{display:flex;gap:2px;font-size:15px}.pzt i{font-style:normal;filter:grayscale(1);opacity:.35}.pzt i.on{filter:none;opacity:1}
.pzb{height:8px;background:var(--soft,#eef);border-radius:99px;overflow:hidden}.pzb i{display:block;height:100%;background:var(--tc)}
.pztr{display:flex;flex-wrap:wrap;gap:6px}.pztr span{background:#fff6d6;border-radius:99px;padding:4px 10px;font-weight:800;font-size:14px}
.pzhome{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.pzhome .pzc{font-size:28px;font-weight:900}`};
window.PREMIS=P;
try{const st=document.createElement('style');st.textContent=P.css;document.head.appendChild(st)}catch(e){}
})();
