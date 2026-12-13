// Continguts del currículum que faltaven (revisió del currículum valencià, desembre de 2026):
// probabilitat composta i simulació, pensament computacional, més estadística, girs i altres transformacions,
// orientació, 2n d'ESO (notació científica, interés, exponents negatius, generatriu, irracionals, errors),
// negatius i diners per a 5è, estimació de mesures i estratègies de resolució de problemes.
(function(){const{add,fmt,F}=M;
const mc=(R,ok,wr)=>M.mc(R,ok,wr);
const RN=(x,n)=>n==null?M.rnd(x):Number(M.rnd(x).toFixed(n));
const simA=(m,x)=>Object.assign(m,x,{t:'sim',ans:m.i});
const sel=(R,items)=>{const o=R.sh(items);const ok=o.map((x,i)=>x[1]?i:-1).filter(i=>i>=0);return{t:'sel',o:o.map(x=>x[0]),ok,ans:ok.slice()}};
const ordre=(R,steps)=>{const it=R.sh(steps.map((s,i)=>i));return{t:'order',items:it.map(i=>steps[i]),want:steps.map((s,i)=>it.indexOf(i)),sep:'→'}};
const NOMS=['Pau','Laia','Joan','Aina','Vicent','Neus','Àlex','Carla','Hugo','Martina','Iu','Sara'];
const SVG=(w,h,s,mw)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:min(${mw||w}px,100%)" role="img">${s}</svg>`;
const T=(x,y,t,o)=>M.txt(x,y,t,o);
const tbl=(head,rows)=>`<table class="dt" style="border-collapse:collapse;margin:8px 0;font-weight:700">${head?`<tr>${head.map(h=>`<th style="border:1.5px solid var(--line,#ccd);padding:4px 10px;background:var(--soft,#eef)">${h}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map((c,j)=>`<td style="border:1.5px solid var(--line,#ccd);padding:4px 10px;text-align:center${j===0?';background:var(--soft,#eef)':''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;

/* =====================================================================
   1. PROBABILITAT
   ===================================================================== */
const EXP={moneda:{n:'llançar una moneda',r:['cara','creu']},dau:{n:'llançar un dau',r:['1','2','3','4','5','6']},
 r3:{n:'girar una ruleta de 3 colors (roig, verd i blau)',r:['roig','verd','blau']},r4:{n:'girar una ruleta numerada de l\'1 al 4',r:['1','2','3','4']},
 bossa:{n:'traure una bola d\'una bossa amb una bola groga, una blanca, una negra, una roja i una verda',r:['groga','blanca','negra','roja','verda']}};

add({id:'pb_espai',b:'Probabilitat',n:'Espai mostral d\'experiments compostos',
 th:['L\'<b>espai mostral</b> és el conjunt de tots els resultats possibles d\'un experiment.','Si fem dos experiments seguits, el nombre de resultats és el <b>producte</b>: moneda (2) i dau (6) → 2 × 6 = 12 resultats.','Un diagrama d\'arbre ajuda a no deixar-se\'n cap.'],
 g(R,L){const ks=Object.keys(EXP);const a=R.p(R.d===1?['moneda','r3']:ks),b=R.p(R.d===1?['moneda','r3','r4']:ks.filter(k=>k!==a||k==='moneda'||k==='dau'));const A=EXP[a],B=EXP[b];
  const both=a===b?`${A.n} dos vegades`:`${A.n} i ${B.n}`;
  if(R.ch(.5)){const tot=A.r.length*B.r.length;return{q:`Fem este experiment: <b>${both}</b>. Quants resultats possibles hi ha en total?`,a:{t:'num',v:tot},st:[`El primer experiment té ${A.r.length} resultats: ${A.r.join(', ')}.`,`Per a cada un, el segon en té ${B.r.length}.`,`${A.r.length} × ${B.r.length} = <b>${tot}</b> resultats.`]}}
  const good=[],bad=[];while(good.length<3){const x=R.p(A.r)+' i '+R.p(B.r);if(!good.includes(x))good.push(x)}
  const fake=[...(a==='dau'||b==='dau'?['7']:[]),...(a==='moneda'||b==='moneda'?['cara i creu alhora']:[]),'groc','0','taronja','5 i 5 i 5'];
  bad.push(R.p(A.r)+' i '+R.p(fake.filter(f=>!B.r.includes(f)&&f!=='cara i creu alhora'&&f!=='5 i 5 i 5')));
  if(a==='moneda'||b==='moneda')bad.push('cara i creu alhora');else bad.push(R.p(['taronja','0'])+' i '+R.p(B.r));
  const it=[...good.map(x=>[x,true]),...[...new Set(bad)].filter(x=>!good.includes(x)).map(x=>[x,false])];
  return{q:`Fem este experiment: <b>${both}</b>. Marca els resultats que són possibles.`,a:sel(R,it),st:[`Primer experiment: ${A.r.join(', ')}.`,`Segon experiment: ${B.r.join(', ')}.`,'Un resultat possible agafa un valor del primer i un valor del segon, i res més.']}}});

/* arbre de dos etapes */
const treeSVG=(A,B,hi)=>{const n1=A.length,n2=B.length,N=n1*n2,H=Math.max(160,N*26+20),W=360;let s='';const y2=k=>20+k*(H-40)/(N-1||1);
 A.forEach((x,i)=>{const ys=[...Array(n2)].map((_,j)=>y2(i*n2+j)),y1=(ys[0]+ys[n2-1])/2;
  s+=`<line x1="20" y1="${H/2}" x2="130" y2="${y1}" stroke="currentColor" stroke-width="2"/>`+T(150,y1,x,{fs:14});
  B.forEach((z,j)=>{const on=hi&&hi[0]===i&&hi[1]===j;s+=`<line x1="${172}" y1="${y1}" x2="${262}" y2="${ys[j]}" stroke="${on?'var(--c)':'currentColor'}" stroke-width="${on?4:1.6}"/>`+T(266,ys[j],z,{a:'start',fs:13})})});
 return SVG(W,H,`<circle cx="20" cy="${H/2}" r="5" fill="currentColor"/>`+s,380)};
add({id:'pb_arbre',b:'Probabilitat',n:'Diagrames d\'arbre',
 th:['En un diagrama d\'arbre, cada camí de l\'esquerra a la dreta és un resultat.','Si tots els resultats són igual de probables: <b>probabilitat = casos favorables / casos possibles</b> (regla de Laplace).','Dos monedes: CC, CX, XC, XX → P(almenys una cara) = 3/4.'],
 g(R,L){const pool=R.d===1?['moneda','r3']:['moneda','r3','r4'];const a=R.p(pool),b=R.p(pool);const A=EXP[a].r,B=EXP[b].r,N=A.length*B.length;
  const ab=a===b?`${EXP[a].n} dos vegades`:`${EXP[a].n} i després ${EXP[b].n}`;const t=R.i(0,a==='moneda'&&b==='moneda'?2:1);
  if(t===0){const i=R.i(0,A.length-1),j=R.i(0,B.length-1);return{q:`Fem este experiment: <b>${ab}</b>. Quina és la probabilitat d'obtindre <b>${A[i]}</b> i després <b>${B[j]}</b>?`,fig:treeSVG(A,B),a:{t:'frac',n:1,d:N},st:[`L'arbre té ${A.length} × ${B.length} = ${N} camins (casos possibles).`,`Només un camí és ${A[i]} → ${B[j]}.`,`P = <b>${F(1,N)}</b>`]}}
  if(t===1){const j=R.i(0,B.length-1);const[n,d]=M.simp(A.length,N);return{q:`Fem este experiment: <b>${ab}</b>. Quina és la probabilitat que el <b>segon</b> resultat siga <b>${B[j]}</b>?`,fig:treeSVG(A,B),a:{t:'frac',n:A.length,d:N},st:[`Casos possibles: ${N}.`,`Acaben en ${B[j]}: un camí per cada resultat del primer → ${A.length}.`,`P = ${F(A.length,N)}${n!==A.length?' = '+F(n,d):''}`]}}
  const q=R.p([['almenys una cara',3,'CC, CX i XC'],['dos resultats iguals',2,'CC i XX'],['cap cara',1,'XX']]);
  return{q:`Llancem una moneda <b>dos vegades</b>. Quina és la probabilitat d'obtindre <b>${q[0]}</b>?`,fig:treeSVG(['C','X'],['C','X']),a:{t:'frac',n:q[1],d:4},st:['Camins: CC, CX, XC, XX → 4 casos possibles (C = cara, X = creu).',`Favorables: ${q[2]} → ${q[1]}.`,`P = <b>${F(q[1],4)}</b>`]}}});

add({id:'pb_taula',b:'Probabilitat',n:'Taules de doble entrada i probabilitat',
 th:['Una <b>taula de doble entrada</b> (o de contingència) creua dos característiques: cada casella és una combinació.','Per a la probabilitat, compta les caselles (o persones) favorables i divideix entre el total.','Dos daus: 6 × 6 = 36 resultats; la suma 7 ix en 6 d\'ells.'],
 g(R,L){if(R.ch(.5)){const rows=[1,2,3,4,5,6].map(x=>[`<b>${x}</b>`,...[1,2,3,4,5,6].map(y=>x+y)]);const s=R.i(3,11);let c=0;for(let x=1;x<=6;x++)for(let y=1;y<=6;y++)if(x+y===s)c++;
   const tb=tbl(['+','1','2','3','4','5','6'],rows);
   if(R.d===1)return{q:`Llancem <b>dos daus</b> i sumem els punts. Mira la taula: en quantes caselles la suma és <b>${s}</b>?`+tb,a:{t:'num',v:c},st:[`Busca el ${s} dins de la taula.`,`Apareix <b>${c}</b> vegades.`]};
   const[n,d]=M.simp(c,36);return{q:`Llancem <b>dos daus</b> i sumem els punts. Quina és la probabilitat que la suma siga <b>${s}</b>?`+tb,a:{t:'frac',n:c,d:36},st:['La taula té 6 × 6 = 36 caselles (casos possibles).',`La suma ${s} apareix en ${c} caselles.`,`P = ${F(c,36)}${d!==36?' = '+F(n,d):''}`]}}
  const sp=R.sh(['futbol','bàsquet','natació','handbol']).slice(0,3);const m=sp.map(()=>R.i(2,9)),f=sp.map(()=>R.i(2,9));const tot=[...m,...f].reduce((x,y)=>x+y,0);
  const tb=tbl(['',...sp,'Total'],[['Xics',...m,m.reduce((x,y)=>x+y,0)],['Xiques',...f,f.reduce((x,y)=>x+y,0)],['Total',...sp.map((_,i)=>m[i]+f[i]),tot]].map(r=>r.map(String)));
  const k=R.i(0,2),who=R.ch(.5);const fav=R.ch(.5)?(who?f[k]:m[k]):m[k]+f[k];const txt=fav===m[k]+f[k]?`algú que fa <b>${sp[k]}</b>`:`${who&&fav===f[k]?'una <b>xica</b>':'un <b>xic</b>'} que fa <b>${sp[k]}</b>`;
  return{q:`L'esport preferit dels alumnes d'un curs:${tb}Triem un alumne a l'atzar. Quina és la probabilitat que siga ${txt}?`,a:{t:'frac',n:fav,d:tot},st:[`Total d'alumnes (casos possibles): ${tot}.`,`Casos favorables: ${fav}.`,`P = <b>${F(fav,tot)}</b>`]}}});

/* simulador: l'alumne llança i observa la freqüència relativa */
add({id:'pb_simula',b:'Probabilitat',n:'Simulació: llança i observa',
 th:['La <b>freqüència relativa</b> d\'un resultat és les vegades que ix dividit entre el total de llançaments.','Com més llançaments fem, més s\'acosta la freqüència relativa a la probabilitat (<b>llei dels grans nombres</b>).','Un dau just: cada cara ix al voltant d\'1 de cada 6 vegades (≈ 0,17).'],
 g(R,L){const t=R.i(0,2);
  if(t===0){const o=['≈ 0,5','≈ 0,25','≈ 0,1','≈ 0,9'];return{q:'Fes almenys <b>200 llançaments</b> amb el simulador de la moneda. Cap a quin valor s\'acosta la freqüència relativa de <b>cara</b>?',a:simA(mc(R,o[0],o.slice(1)),{t:'sim',kind:'moneda',faces:['cara','creu']}),st:['Mira la columna de freqüència relativa de cara.','Com més llançaments, més s\'acosta a <b>0,5</b>: la moneda té dos cares igual de probables.']}}
  if(t===1){const f=R.i(1,6);const o=['≈ 0,17','≈ 0,5','≈ 0,6','≈ 0,02'];return{q:`Fes almenys <b>300 llançaments</b> amb el simulador del dau. Cap a quin valor s'acosta la freqüència relativa de traure un <b>${f}</b>?`,a:simA(mc(R,o[0],o.slice(1)),{t:'sim',kind:'dau',faces:['1','2','3','4','5','6']}),st:[`Dividix les vegades que ha eixit el ${f} entre el total de llançaments.`,'S\'acosta a 1/6 ≈ <b>0,17</b>: el dau té 6 cares igual de probables.']}}
  const bias=R.i(1,6);return{q:'Este dau podria estar <b>trucat</b>. Fes almenys <b>300 llançaments</b> amb el simulador. Quina cara ix més sovint?',a:simA(mc(R,String(bias),[1,2,3,4,5,6].filter(x=>x!==bias).map(String)),{t:'sim',kind:'dau',faces:['1','2','3','4','5','6'],bias}),st:['Amb pocs llançaments pot eixir qualsevol cosa; amb molts, la cara trucada destaca.',`La cara que ix molt més que 1/6 de les vegades és el <b>${bias}</b>.`]}}});

add({id:'pb_recompte',b:'Probabilitat',n:'Comptar combinacions (regla del producte)',
 th:['Si una tria té <b>a</b> opcions i una altra en té <b>b</b>, juntes en tenen <b>a × b</b>.','Si no es pot repetir (un podi, triar delegat i sotsdelegat), cada tria té una opció menys: 5 × 4 × 3.','Si es pot repetir (un codi), totes les posicions tenen les mateixes opcions: 10 × 10 × 10.'],
 g(R,L){const t=R.i(0,3);
  if(t===0){const a=R.i(3,6),b=R.i(2,5),c=R.d===1?1:R.i(2,4);const v=a*b*c;return{q:`${R.p(NOMS)} té ${a} samarretes, ${b} pantalons${c>1?` i ${c} parells de sabatilles`:''}. Quantes maneres diferents té de vestir-se?`,a:{t:'num',v},st:[`Per a cada samarreta pot triar ${b} pantalons${c>1?` i ${c} sabatilles`:''}.`,`${a} × ${b}${c>1?' × '+c:''} = <b>${v}</b>`]}}
  if(t===1){const p=R.i(3,4),s=R.i(2,4),d=R.i(2,3);const v=p*s*d;return{q:`Un menú té ${p} primers plats, ${s} segons i ${d} postres. Quants menús diferents es poden fer triant un de cada?`,a:{t:'num',v},st:[`${p} × ${s} × ${d} = <b>${v}</b> menús.`]}}
  if(t===2){const n=R.i(5,8),k=3;const v=n*(n-1)*(n-2);return{q:`En una cursa hi ha ${n} corredors. De quantes maneres diferents pot quedar el podi (1r, 2n i 3r)?`,a:{t:'num',v},st:[`Primer lloc: ${n} opcions. Segon: ${n-1} (un ja està al podi). Tercer: ${n-2}.`,`${n} × ${n-1} × ${n-2} = <b>${v}</b>`]}}
  const d=R.p([3,4,5]),x=R.i(2,3);const v=d**x;return{q:`Un cadenat té un codi de <b>${x} xifres</b> i cada xifra pot ser de l'1 al ${d} (es poden repetir). Quants codis diferents hi ha?`,a:{t:'num',v},st:[`Cada posició té ${d} opcions.`,`${Array(x).fill(d).join(' × ')} = <b>${v}</b>`]}}});

/* simulador (widget) */
(function(){const reg=()=>{const W=window.W;if(!W||W.sim)return;
 W.sim=function(h,a,p,submit){const n=a.faces.length,cnt=Array(n).fill(0);let tot=0;
  const roll=()=>{if(a.bias){const r=Math.random();if(r<.25)return a.bias-1;return Math.floor(Math.random()*n)}return Math.floor(Math.random()*n)};
  h.innerHTML=`<div class="simb" style="border:2px solid var(--line,#ccd);border-radius:12px;padding:10px;margin-bottom:10px"><div class="row" style="gap:6px;flex-wrap:wrap"><b style="align-self:center">${a.kind==='dau'?'🎲 Simulador del dau':'🪙 Simulador de la moneda'}</b>${[1,10,100].map(k=>`<button type="button" class="btn alt sm" data-k="${k}">Llança ${k}</button>`).join('')}<button type="button" class="btn alt sm" data-k="0">Torna a començar</button></div><div class="simt"></div></div>`+
   `<div class="opts">${a.o.map((x,j)=>`<button class="opt" data-o="${j}"><b>${j+1}</b><span>${x}</span></button>`).join('')}</div>`;
  const draw=()=>{h.querySelector('.simt').innerHTML=`<p style="margin:6px 0">Llançaments: <b>${tot}</b></p><table style="border-collapse:collapse;font-weight:700"><tr><th style="padding:3px 8px">Resultat</th>${a.faces.map(f=>`<td style="padding:3px 8px;text-align:center">${f}</td>`).join('')}</tr><tr><th style="padding:3px 8px">Vegades</th>${cnt.map(c=>`<td style="padding:3px 8px;text-align:center">${c}</td>`).join('')}</tr><tr><th style="padding:3px 8px">Freq. relativa</th>${cnt.map(c=>`<td style="padding:3px 8px;text-align:center">${tot?fmt(RN(c/tot,2)):'–'}</td>`).join('')}</tr></table>`};
  h.querySelector('.simb').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=+b.dataset.k;if(!k){cnt.fill(0);tot=0}else for(let i=0;i<k;i++){cnt[roll()]++;tot++}draw()};draw();
  let v=null;h.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(h.dataset.lock)return;v=+b.dataset.o;submit()});
  return{get:()=>v,empty:()=>v==null,auto:true,lock(){h.dataset.lock=1;h.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===a.i)b.classList.add('ok');else if(j===v)b.classList.add('ko')})}}};
 const gv=M.given;M.given=(a,v)=>a.t==='sim'?a.o[v]:(gv?gv(a,v):null)};
 if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',reg);else reg()}
 const ck=M.check,sh=M.show;M.check=(a,v)=>a.t==='sim'?v===a.i:ck(a,v);M.show=a=>a.t==='sim'?a.o[a.i]:sh(a);
})();

/* =====================================================================
   2. PENSAMENT COMPUTACIONAL
   ===================================================================== */
const DIRS={'↑':[0,-1],'↓':[0,1],'→':[1,0],'←':[-1,0]};const COLS='ABCDEF';
const cellName=(x,y)=>COLS[x]+(y+1);
const robotSVG=(n,start,goal,walls)=>{const C=46,o=28;let s='';for(let i=0;i<n;i++){s+=T(o+i*C+C/2,14,COLS[i],{fs:14})+T(12,o+i*C+C/2,i+1,{fs:14})}
 for(const[x,y]of walls||[])s+=`<rect x="${o+x*C}" y="${o+y*C}" width="${C}" height="${C}" fill="#9aa6b8"/>`;
 for(let i=0;i<=n;i++)s+=`<line x1="${o+i*C}" y1="${o}" x2="${o+i*C}" y2="${o+n*C}" stroke="#c9d3e3" stroke-width="1.5"/><line x1="${o}" y1="${o+i*C}" x2="${o+n*C}" y2="${o+i*C}" stroke="#c9d3e3" stroke-width="1.5"/>`;
 s+=T(o+start[0]*C+C/2,o+start[1]*C+C/2+2,'🤖',{fs:28});if(goal)s+=T(o+goal[0]*C+C/2,o+goal[1]*C+C/2+2,'⭐',{fs:26});
 return SVG(o+n*C+8,o+n*C+8,s,330)};
const prog=cmds=>cmds.map(([d,k])=>`<b style="display:inline-block;border:2px solid var(--c);border-radius:8px;padding:2px 8px;margin:2px">${d}${k>1?' ×'+k:''}</b>`).join(' ');
const runP=(p,cmds)=>{let[x,y]=p;for(const[d,k]of cmds){x+=DIRS[d][0]*k;y+=DIRS[d][1]*k}return[x,y]};
const randProg=(R,n,start,len)=>{for(let t=0;t<200;t++){const c=[];let p=start.slice(),ok=true,last=null;for(let i=0;i<len;i++){const d=R.p(Object.keys(DIRS).filter(z=>z!==last));const k=R.i(1,3);c.push([d,k]);p=[p[0]+DIRS[d][0]*k,p[1]+DIRS[d][1]*k];last=d;if(p[0]<0||p[1]<0||p[0]>=n||p[1]>=n){ok=false;break}}if(ok&&(p[0]!==start[0]||p[1]!==start[1]))return c}return[['→',1]]};
add({id:'pc_robot',b:'Pensament computacional',n:'Programa el robot',
 th:['Un <b>programa</b> és una llista d\'ordres que s\'executen una darrere l\'altra, en ordre.','→ ×3 vol dir «avança 3 caselles cap a la dreta».','Per a comprovar un programa, seguix-lo pas a pas amb el dit.'],
 g(R,L){const n=6,start=[R.i(0,5),R.i(0,5)],len=R.d===1?2:R.d===2?3:4;const c=randProg(R,n,start,len);const end=runP(start,c);
  if(R.ch(.5)){const inv=c.map(([d,k])=>[{'↑':'↓','↓':'↑','→':'←','←':'→'}[d],k]);const e2=runP(start,inv),e3=runP(start,c.slice(0,-1)),e4=[end[1],end[0]];
   const wr=[e2,e3,e4,[end[0]+1,end[1]],[end[0],end[1]-1]].filter(p=>p[0]>=0&&p[1]>=0&&p[0]<n&&p[1]<n).map(p=>[cellName(p[0],p[1]),'Segueix totes les ordres, en ordre i en la direcció de la fletxa.']);
   if(wr.length<2)wr.push([cellName((end[0]+2)%n,end[1]),''],[cellName(end[0],(end[1]+2)%n),'']);
   return{q:`El robot està a <b>${cellName(...start)}</b>. On acaba després d'este programa?<br>${prog(c)}`,fig:robotSVG(n,start),a:mc(R,cellName(...end),wr),st:[`Comença a ${cellName(...start)}.`,...c.map(([d,k],i)=>{const p=runP(start,c.slice(0,i+1));return`${d}${k>1?' ×'+k:''} → ${cellName(...p)}`}),`Acaba a <b>${cellName(...end)}</b>.`]}}
  const fx=(cmds)=>prog(cmds).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();const ok=fx(c);const w=[];
  const alt1=c.map(([d,k],i)=>i===0?[d,k+1]:[d,k]),alt2=c.map(([d,k])=>[{'↑':'↓','↓':'↑','→':'→','←':'←'}[d],k]),alt3=c.map(([d,k])=>[{'→':'←','←':'→','↑':'↑','↓':'↓'}[d],k]),alt4=c.slice(0,-1);
  for(const a of[alt1,alt2,alt3,alt4]){const e=runP(start,a);if(e[0]!==end[0]||e[1]!==end[1])w.push(fx(a))}
  return{q:`Quin programa porta el robot 🤖 fins a l'estrela ⭐?`,fig:robotSVG(n,start,end),a:mc(R,ok,w),st:['Prova cada programa des del robot, ordre per ordre.',`El correcte és <b>${ok}</b>.`]}}});

add({id:'pc_algorisme',b:'Pensament computacional',n:'Segueix l\'algorisme',
 th:['Un <b>algorisme</b> és una sèrie de passos ordenats per a resoldre un problema.','<b>Repetix n vegades</b>: fes els passos de dins n vegades.','<b>Si … si no …</b>: tria el camí segons si la condició es complix.','<b>Mentre …</b>: repetix fins que la condició deixa de complir-se.'],
 g(R,L){const t=R.i(0,R.d===1?0:2);const box=l=>`<div style="font-family:ui-monospace,Menlo,monospace;border-left:4px solid var(--c);padding:6px 12px;margin:8px 0;background:var(--soft,#f3f5fb);font-weight:700">${l.join('<br>')}</div>`;
  if(t===0){const s=R.i(1,12),k=R.i(3,R.d===3?6:4),op=R.p(['suma','dobla']),a=R.i(2,9);let v=s;const st=[];for(let i=0;i<k;i++){const v0=v;v=op==='suma'?v+a:v*2;st.push(`Volta ${i+1}: ${v0} → ${v}`)}
   return{q:'Quin nombre ix al final?'+box([`nombre ← ${s}`,`repetix ${k} vegades:`,`&nbsp;&nbsp;${op==='suma'?'nombre ← nombre + '+a:'nombre ← nombre × 2'}`,'escriu nombre']),a:{t:'num',v},st:[...st,`Ix <b>${fmt(v)}</b>.`]}}
  if(t===1){const s=R.i(3,30),k=R.i(3,R.d===3?6:4);let v=s;const st=[];for(let i=0;i<k;i++){const v0=v;v=v%2===0?v/2:3*v+1;st.push(`${v0} és ${v0%2===0?'parell → ÷ 2':'senar → × 3 + 1'} = ${v}`)}
   return{q:'Quin nombre ix al final?'+box([`n ← ${s}`,`repetix ${k} vegades:`,'&nbsp;&nbsp;si n és parell: n ← n : 2','&nbsp;&nbsp;si no: n ← 3 × n + 1','escriu n']),a:{t:'num',v},st:[...st,`Ix <b>${v}</b>.`]}}
  const s=R.i(1,5),m=R.p([2,3]),lim=R.p([50,100,200]);let v=s,c=0;const st=[];while(v<lim){v*=m;c++;st.push(`Volta ${c}: ${v}`)}
  return{q:'Quantes voltes fa el bucle (quantes vegades es multiplica)?'+box([`n ← ${s}`,`mentre n &lt; ${lim}:`,`&nbsp;&nbsp;n ← n × ${m}`]),a:{t:'num',v:c},st:[...st,`${v} ja no és menor que ${lim}: para. <b>${c}</b> voltes.`]}}});

const ALGS=[['calcular la mitjana d\'unes notes',['Escriu totes les notes.','Suma-les totes.','Compta quantes notes hi ha.','Dividix la suma entre el nombre de notes.']],
 ['sumar dos fraccions amb denominador diferent',['Calcula el mcm dels denominadors.','Passa cada fracció a una equivalent amb eixe denominador.','Suma els numeradors i deixa el denominador.','Simplifica el resultat si es pot.']],
 ['calcular l\'àrea d\'un triangle',['Mesura la base.','Mesura l\'altura.','Multiplica la base per l\'altura.','Dividix el resultat entre 2.']],
 ['resoldre una equació de primer grau',['Lleva els parèntesis.','Passa les x a un costat i els nombres a l\'altre.','Agrupa els termes semblants.','Aïlla la x dividint pel seu coeficient.']],
 ['calcular el 15 % d\'un preu',['Escriu el preu.','Multiplica el preu per 15.','Dividix el resultat entre 100.','Escriu la resposta amb la unitat (€).']],
 ['trobar el mcd de dos nombres',['Descompon els dos nombres en factors primers.','Busca els factors comuns.','Agafa cada factor comú amb l\'exponent més menut.','Multiplica eixos factors.']]];
add({id:'pc_ordena',b:'Pensament computacional',n:'Ordena els passos de l\'algorisme',
 th:['En un algorisme l\'ordre importa: si canvies l\'ordre, el resultat pot ser un altre.','Pensa què necessites tindre abans de fer cada pas.'],
 g(R,L){const pool=L==='M'||L==='P'?[0,2,4]:[0,1,2,3,4,5];const[nm,st]=ALGS[R.p(pool)];return{q:`Ordena els passos de l'algorisme per a <b>${nm}</b>:`,a:ordre(R,st),st:st.map((s,i)=>`${i+1}. ${s}`)}}});

const ERRS=[['calcular el perímetre d\'un rectangle de 6 cm per 4 cm',['Suma la base i l\'altura: 6 + 4 = 10','Multiplica per 2: 10 × 2 = 20','El perímetre és 20 cm²'],2,'El perímetre és una longitud: es mesura en cm, no en cm².'],
 ['calcular la mitjana de 4, 6 i 8',['Suma: 4 + 6 + 8 = 18','Hi ha 3 dades','Mitjana: 18 : 2 = 9'],2,'Cal dividir entre el nombre de dades, que és 3: 18 : 3 = 6.'],
 ['calcular 3 + 4 × 2',['Fem primer la suma: 3 + 4 = 7','Multipliquem: 7 × 2 = 14','Resultat: 14'],0,'La multiplicació va abans que la suma: 4 × 2 = 8 i 3 + 8 = 11.'],
 ['calcular el 20 % de 50',['Multiplica 50 × 20 = 1000','Dividix entre 10: 1000 : 10 = 100','El 20 % de 50 és 100'],1,'Per a un percentatge es dividix entre 100: 1000 : 100 = 10.'],
 ['passar 2,5 m a cm',['1 m = 100 cm','2,5 × 10 = 25','2,5 m = 25 cm'],1,'Cal multiplicar per 100: 2,5 × 100 = 250 cm.'],
 ['resoldre x + 7 = 12',['Volem deixar la x sola','Passem el 7 a l\'altre costat sumant: x = 12 + 7','x = 19'],1,'El 7 que suma passa restant: x = 12 − 7 = 5.']];
add({id:'pc_error',b:'Pensament computacional',n:'Troba el pas que falla',
 th:['Per a trobar un error (<b>depurar</b>), comprova els passos un per un.','Pregunta\'t en cada pas: «Això és cert? Té sentit?»'],
 g(R,L){const[nm,steps,bad,why]=R.p(ERRS);const o=steps.map((s,i)=>`Pas ${i+1}`);return{q:`Algú ha fet este algorisme per a <b>${nm}</b>. Quin pas està malament?<ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol>`,a:mc(R,o[bad],o.filter((x,i)=>i!==bad)),st:[`El pas ${bad+1} falla.`,why]}}});

add({id:'pc_nim',b:'Pensament computacional',n:'Jocs d\'estratègia: el joc dels bastonets',
 th:['Joc: hi ha uns quants bastonets i, per torns, cada jugador en lleva 1, 2 o 3. <b>Guanya qui lleva l\'últim.</b>','Truc: si deixes a l\'altre un <b>múltiple de 4</b>, sempre pots guanyar: si ell en lleva 1, tu en lleves 3; si 2, tu 2; si 3, tu 1.','Pensa a l\'inrevés: des del final cap al principi.'],
 g(R,L){let N;do N=R.i(R.d===1?5:9,R.d===3?30:18);while(N%4===0);const k=N%4;
  return{q:`Joc dels bastonets: hi ha <b>${N}</b> bastonets. Per torns, cada jugador en lleva 1, 2 o 3, i <b>guanya qui lleva l'últim</b>. És el teu torn. Quants en lleves per a assegurar-te que guanyes?<div style="font-size:26px;letter-spacing:2px;margin:6px 0">${'|'.repeat(N)}</div>`,a:{t:'num',v:k},st:['Si li deixes a l\'altre 4 bastonets, en lleve els que en lleve, tu agafes l\'últim.','Igual amb 8, 12, 16…: deixa-li sempre un múltiple de 4.',`${N} = ${Math.floor(N/4)} × 4 + ${k} → lleva <b>${k}</b> i en deixes ${N-k}.`]}}});

add({id:'pc_blocs',b:'Pensament computacional',n:'Programació per blocs: dibuixa amb el llapis',
 th:['El llapis avança i gira. Per a tancar un polígon regular, en total ha de girar <b>360°</b>.','Gir de cada vèrtex = 360° : nombre de costats. Quadrat: 360 : 4 = 90°. Triangle: 360 : 3 = 120°.'],
 g(R,L){const P=[[3,'un triangle equilàter'],[4,'un quadrat'],[5,'un pentàgon regular'],[6,'un hexàgon regular'],[8,'un octògon regular'],[10,'un decàgon regular']];const pool=R.d===1?P.slice(0,4):P;const[n,nm]=R.p(pool);const g=360/n,len=R.p([40,50,80,100]);
  const blk=(t,c)=>`<div style="display:inline-block;background:${c};color:#fff;border-radius:8px;padding:4px 12px;margin:2px 0;font-weight:800">${t}</div>`;
  const code=`<div style="margin:8px 0">${blk('quan es fa clic','#c2410c')}<br>${blk('baixa el llapis','#1d8a4e')}<br>${blk(`repetix ${n} vegades`,'#b8860b')}<div style="margin-left:22px">${blk(`avança ${len} passos`,'#1f5fbf')}<br>${blk(`gira ↻ ${g} graus`,'#1f5fbf')}</div></div>`;
  if(R.ch(.5))return{q:'Quina figura dibuixa este programa?'+code,a:mc(R,nm[0].toUpperCase()+nm.slice(1),P.filter(p=>p[0]!==n).map(p=>p[1][0].toUpperCase()+p[1].slice(1))),st:[`Repetix ${n} vegades: dibuixa ${n} costats iguals.`,`Gira ${g}° cada vegada: ${n} × ${g} = 360°, la figura es tanca.`,`És <b>${nm}</b>.`]};
  return{q:`Vols que el llapis dibuixe <b>${nm}</b>. Quants graus ha de girar en cada vèrtex?`+code.replace(`gira ↻ ${g} graus`,'gira ↻ ? graus'),a:{t:'num',v:g,u:'°'},st:[`Ha de girar 360° en total, repartits en ${n} girs.`,`360 : ${n} = <b>${g}°</b>`]}}});

/* =====================================================================
   3. ESTADÍSTICA
   ===================================================================== */
add({id:'e_histo',b:'Estadística',n:'Histogrames',
 th:['Un <b>histograma</b> és un gràfic de barres <b>juntes</b> per a dades agrupades en intervals (altures, temps, pesos…).','[140, 145) vol dir «de 140 fins a menys de 145».','Per a saber quants n\'hi ha per davall d\'un valor, suma les barres d\'abans.'],
 g(R,L){const a0=R.p([130,135,140]),w=5,k=R.i(4,6);const lab=[...Array(k)].map((_,i)=>a0+i*w);const f=lab.map(()=>R.i(1,R.d===1?8:14));const max=Math.max(...f),top=Math.ceil(max/2)*2;
  const W=60+k*56,H=240,x0=46,y0=200,h=170,bw=(W-x0-20)/k;let s='';for(let v=0;v<=top;v+=2){const y=y0-v/top*h;s+=`<line x1="${x0}" x2="${W-10}" y1="${y}" y2="${y}" stroke="var(--line,#dde)"/>`+T(x0-8,y,v,{a:'end',fs:12,fw:700})}
  f.forEach((v,i)=>{s+=`<rect x="${x0+i*bw}" y="${y0-v/top*h}" width="${bw}" height="${v/top*h}" fill="var(--c)" fill-opacity=".75" stroke="currentColor" stroke-width="1.5"/>`});
  lab.concat([a0+k*w]).forEach((l,i)=>{s+=T(x0+i*bw,y0+16,l,{fs:12})});s+=T(W/2,y0+34,'altura (cm)',{fs:12,fw:700});
  const fig=SVG(W,H,s);const t=R.i(0,2),i=R.i(0,k-1);
  if(t===0)return{q:`L'histograma mostra les altures dels alumnes d'un curs. Quants alumnes mesuren entre <b>${lab[i]}</b> i menys de <b>${lab[i]+w}</b> cm?`,fig,a:{t:'num',v:f[i]},st:[`Busca la barra de l'interval [${lab[i]}, ${lab[i]+w}).`,`La seua altura és <b>${f[i]}</b>.`]};
  if(t===1){const j=R.i(1,k-1),v=f.slice(0,j).reduce((x,y)=>x+y,0);return{q:`Quants alumnes mesuren <b>menys de ${lab[j]} cm</b>?`,fig,a:{t:'num',v},st:[`Suma les barres anteriors a ${lab[j]}: ${f.slice(0,j).join(' + ')}.`,`= <b>${v}</b>`]}}
  const tot=f.reduce((x,y)=>x+y,0);return{q:'Quants alumnes hi ha en total?',fig,a:{t:'num',v:tot},st:[`Suma totes les barres: ${f.join(' + ')} = <b>${tot}</b>`]}}});

add({id:'e_picto',b:'Estadística',n:'Pictogrames',
 th:['En un <b>pictograma</b> cada dibuix val una quantitat (mira la llegenda).','Mig dibuix val la meitat.'],
 g(R,L){const ic=R.p([['🍎','pomes venudes'],['📚','llibres prestats'],['⚽','gols marcats'],['🚲','bicis llogades']]);const u=R.p(R.d===1?[2,10]:[2,4,5,10,20]);const days=['Dl','Dm','Dc','Dj','Dv'];
  const n=days.map(()=>R.i(1,6)+(R.d>1&&R.ch(.4)?.5:0));const val=n.map(x=>x*u);
  const rows=days.map((d,i)=>`<tr><td style="padding:2px 10px;font-weight:800">${d}</td><td style="font-size:24px;letter-spacing:2px">${ic[0].repeat(Math.floor(n[i]))}${n[i]%1?`<span style="display:inline-block;width:.55em;overflow:hidden;vertical-align:bottom">${ic[0]}</span>`:''}</td></tr>`).join('');
  const fig=`<table style="margin:6px 0">${rows}</table><p style="margin:0"><b>Llegenda:</b> ${ic[0]} = ${u} ${ic[1]}</p>`;const i=R.i(0,4);
  if(R.ch(.6))return{q:`El pictograma mostra les ${ic[1]} cada dia.${fig}Quantes ${ic[1]} hi ha el <b>${days[i]}</b>?`,a:{t:'num',v:val[i]},st:[`El ${days[i]} hi ha ${fmt(n[i])} dibuixos.`,`${fmt(n[i])} × ${u} = <b>${fmt(val[i])}</b>`]};
  const tot=val.reduce((x,y)=>x+y,0);return{q:`El pictograma mostra les ${ic[1]} cada dia.${fig}Quantes n'hi ha en <b>tota la setmana</b>?`,a:{t:'num',v:tot},st:[`Dibuixos en total: ${fmt(n.reduce((x,y)=>x+y,0))}.`,`× ${u} = <b>${fmt(tot)}</b>`]}}});

add({id:'e_poligon',b:'Estadística',n:'Polígon de freqüències',
 th:['El <b>polígon de freqüències</b> unix amb línies els punts (valor, freqüència).','A l\'eix horitzontal hi ha els valors de la variable; al vertical, quantes vegades ix cada un.'],
 g(R,L){const xs=[0,1,2,3,4],f=xs.map(()=>R.i(1,12));while(new Set(f).size<5)f[R.i(0,4)]=R.i(1,14);const fig=M.lineG(xs.map(String),f,{step:2});const t=R.i(0,2);
  if(t===0){const i=R.i(0,4);return{q:`Hem preguntat als alumnes quants germans tenen. Quants alumnes tenen <b>${i}</b> germans?`,fig,a:{t:'num',v:f[i]},st:[`Busca el ${i} a l'eix horitzontal i puja fins al punt.`,`Està a l'altura <b>${f[i]}</b>.`]}}
  if(t===1){const m=f.indexOf(Math.max(...f));return{q:'Hem preguntat als alumnes quants germans tenen. Quina és la <b>moda</b> (el nombre de germans més repetit)?',fig,a:{t:'num',v:m},st:['La moda és el valor amb el punt més alt.',`El punt més alt és en el <b>${m}</b>.`]}}
  const tot=f.reduce((x,y)=>x+y,0);return{q:'Hem preguntat als alumnes quants germans tenen. Quants alumnes han contestat?',fig,a:{t:'num',v:tot},st:[`Suma les freqüències: ${f.join(' + ')} = <b>${tot}</b>`]}}});

add({id:'e_acum',b:'Estadística',n:'Freqüència acumulada i relativa',
 th:['<b>Freqüència absoluta</b> (f): quantes vegades ix un valor.','<b>Acumulada</b> (F): la suma de les freqüències fins a eixe valor.','<b>Relativa</b>: f dividit entre el total (es pot donar en % multiplicant per 100).'],
 g(R,L){const xs=[1,2,3,4,5],f=xs.map(()=>R.i(1,9));const tot=f.reduce((x,y)=>x+y,0);const Fa=f.map((_,i)=>f.slice(0,i+1).reduce((x,y)=>x+y,0));const i=R.i(1,4);const rel=R.d>1&&R.ch(.4);
  const rows=xs.map((x,j)=>[String(x),String(f[j]),j===i&&!rel?'?':String(Fa[j])]);const tb=tbl(['Nota (x)','f','F'],rows);
  if(rel){const v=RN(f[i]/tot*100,1);return{q:`Notes d'un control (de l'1 al 5):${tb}Quin <b>percentatge</b> d'alumnes ha tret un ${xs[i]}? (arredonix a les dècimes)`,a:{t:'num',v,tol:.11,u:'%'},st:[`Total: ${tot} alumnes.`,`${f[i]} : ${tot} = ${fmt(RN(f[i]/tot,4))}`,`× 100 = <b>${fmt(v)} %</b>`]}}
  return{q:`Notes d'un control (de l'1 al 5). Completa la freqüència acumulada que falta (?):${tb}`,a:{t:'num',v:Fa[i]},st:[`F de ${xs[i]} = F anterior + f de ${xs[i]}.`,`${Fa[i-1]} + ${f[i]} = <b>${Fa[i]}</b>`]}}});

const GR=[['Com ha canviat la temperatura durant el dia','Gràfic lineal'],['Quina part de la classe va a l\'escola a peu, en bici o en cotxe (parts d\'un total)','Gràfic de sectors'],['Quants llibres ha llegit cada alumne d\'un grup de 5','Gràfic de barres'],['Les altures de 100 alumnes agrupades de 5 en 5 cm','Histograma'],['Com han evolucionat els preus de la llum mes a mes','Gràfic lineal'],['En què gasta una família el sou (percentatges que sumen el 100 %)','Gràfic de sectors'],['La fruita preferida dels alumnes de la classe','Gràfic de barres'],['El temps que tarden 50 corredors a acabar una cursa, en intervals','Histograma']];
add({id:'e_quingrafic',b:'Estadística',n:'Tria el gràfic adequat',
 th:['<b>Barres</b>: comparar quantitats de categories.','<b>Lineal</b>: veure com canvia una dada amb el temps.','<b>Sectors</b>: parts d\'un total.','<b>Histograma</b>: dades numèriques agrupades en intervals.'],
 g(R,L){const[q,a]=R.p(GR);const all=['Gràfic de barres','Gràfic lineal','Gràfic de sectors','Histograma'];return{q:`Quin gràfic és el més adequat per a mostrar: <b>${q}</b>?`,a:mc(R,a,all.filter(x=>x!==a)),st:[{'Gràfic lineal':'Quan una dada canvia al llarg del temps, el gràfic lineal mostra si puja o baixa.','Gràfic de sectors':'Quan són parts d\'un total, els sectors mostren quina porció ocupa cada part.','Gràfic de barres':'Per a comparar quantitats de categories, les barres són les més clares.','Histograma':'Dades numèriques en intervals → histograma (barres juntes).'}[a],`<b>${a}</b>`]}}});

add({id:'e_engany',b:'Estadística',n:'Gràfics que enganyen',
 th:['Mira sempre on comença l\'eix vertical. Si no comença en 0, les diferències pareixen molt més grans.','Compara els <b>nombres</b>, no només la grandària de les barres.'],
 g(R,L){const a=R.i(92,99),b=R.i(80,a-6),base=R.p([70,75]);const W=260,H=230,x0=50,y0=200,h=170,sc=h/(100-base);let s='';
  for(let v=base;v<=100;v+=5){const y=y0-(v-base)*sc;s+=`<line x1="${x0}" x2="${W-10}" y1="${y}" y2="${y}" stroke="var(--line,#dde)"/>`+T(x0-8,y,v,{a:'end',fs:12,fw:700})}
  s+=`<rect x="${x0+20}" y="${y0-(a-base)*sc}" width="70" height="${(a-base)*sc}" fill="var(--c)"/><rect x="${x0+120}" y="${y0-(b-base)*sc}" width="70" height="${(b-base)*sc}" fill="#c2410c"/>`+T(x0+55,y0+16,'Marca A',{fs:13})+T(x0+155,y0+16,'Marca B',{fs:13});
  const fig=SVG(W,H,s);const r=RN(a/b,2);
  return{q:`Un anunci diu: «Els clients de la marca A estan molt més contents!». El gràfic mostra el percentatge de clients contents (A: ${a} %, B: ${b} %). Per què el gràfic pot enganyar?`,fig,a:mc(R,`L'eix vertical comença en ${base}, no en 0: la diferència pareix més gran del que és`,['Perquè les barres tenen colors diferents','Perquè la marca A té el doble de clients contents que la B','Perquè no hi ha títol']),st:[`L'eix comença en ${base}, no en 0.`,`De veritat, ${a} % i ${b} % són prou semblants: A és només ${fmt(r)} vegades B, no el doble ni el triple.`]}}});

const ENQ=[['Vols saber el temps que dediquen a l\'esport els alumnes de l\'institut. Quina pregunta és millor?','Quantes hores fas esport a la setmana?',['No t\'agrada gens l\'esport, veritat?','Fas esport?','Quin és el millor esport del món?']],
 ['Vols saber quin menjar preferixen els alumnes. Quina mostra és millor?','Alumnes triats a l\'atzar de tots els cursos',['Els alumnes del teu equip de futbol','Els alumnes que hui dinen pizza','Els teus amics de la classe']],
 ['Vols saber quant llegixen els xiquets del poble. On fas l\'enquesta?','A la porta de diversos col·legis, a xiquets a l\'atzar',['A la teua classe, als companys que vulguen','A la biblioteca, a la gent que hi haja una vesprada','A la llibreria, als clients que compren llibres']],
 ['Quina pregunta d\'enquesta NO influïx en la resposta?','Quin és el teu animal preferit?',['No creus que els gossos són els millors animals?','Tots els xiquets llestos preferixen els gats. I tu?','Veritat que els peixos són avorrits?']]];
add({id:'e_enquesta',b:'Estadística',n:'Dissenyar una enquesta',
 th:['Una bona pregunta d\'enquesta és clara i <b>no empeny</b> cap a una resposta.','La <b>mostra</b> (les persones que preguntes) ha de representar tota la població: tria a l\'atzar i de grups diferents.'],
 g(R,L){const[q,ok,w]=R.p(ENQ);return{q,a:mc(R,ok,w),st:['Busca l\'opció clara, que no influïsca i que represente tothom.',`<b>${ok}</b>`]}}});

/* =====================================================================
   4. GEOMETRIA I ORIENTACIÓ
   ===================================================================== */
const SH=[[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[0,1],[1,1],[0,2]],[[1,0],[2,0],[0,1],[1,1],[1,2]],[[0,0],[1,0],[2,0],[2,1]],[[0,0],[0,1],[1,1],[2,1],[2,2]]];
const rotCW=(c,cx,cy)=>c.map(([x,y])=>[cx-y+cy-1,cy+x-cx]),rotCCW=(c,cx,cy)=>c.map(([x,y])=>[cx+y-cy,cy-x+cx-1]),rot180=(c,cx,cy)=>c.map(([x,y])=>[2*cx-x-1,2*cy-y-1]);
add({id:'g_gir',b:'Geometria',n:'Gira la figura',
 th:['Un <b>gir</b> fa rodar la figura al voltant d\'un punt (el centre de gir), sense canviar-la de forma ni de grandària.','Gir de 90° en el sentit de les agulles del rellotge ↻: el que anava cap amunt va cap a la dreta.','Truc: gira el full (o el cap) i mira on queda cada quadret.'],
 g(R,L){const nx=10,ny=10,cx=5,cy=5;const base=R.p(SH);const ox=R.i(0,1),oy=R.i(0,1);const fix=base.map(([x,y])=>[cx+ox+x,cy-3-oy+y]);
  const k=R.d===1?R.p(['180','cw']):R.p(['cw','ccw','180']);const want=k==='cw'?rotCW(fix,cx,cy):k==='ccw'?rotCCW(fix,cx,cy):rot180(fix,cx,cy);
  const txt=k==='cw'?'<b>90° en el sentit de les agulles del rellotge ↻</b>':k==='ccw'?'<b>90° en sentit contrari a les agulles del rellotge ↺</b>':'<b>180°</b> (mitja volta)';
  return{q:`Gira la figura grisa ${txt} al voltant del punt roig. Pinta on queda.`,a:{t:'paint',nx,ny,fix,pt:[cx,cy],want},st:['Tria un quadret de la figura i mira a quina distància està del punt roig.',k==='180'?'Amb mitja volta, el que estava amunt i a la dreta passa a baix i a l\'esquerra, a la mateixa distància.':'Amb un quart de volta, el que estava amunt queda '+(k==='cw'?'a la dreta':'a l\'esquerra')+' del punt, a la mateixa distància.',`Són ${want.length} quadrets.`]}}});

add({id:'g_moviment',b:'Geometria',n:'Quin moviment és?',
 th:['<b>Translació</b>: la figura es mou sense girar.','<b>Simetria</b>: la figura es reflectix com en un espill (queda «al revés»).','<b>Gir</b>: la figura roda al voltant d\'un punt.'],
 g(R,L){const nx=12,ny=8;const base=R.p(SH);const fix=base.map(([x,y])=>[1+x,2+y]);const k=R.p(['tr','sim','gir']);let cells;
  if(k==='tr'){const dx=R.i(5,7),dy=R.i(-1,2);cells=fix.map(([x,y])=>[x+dx,y+dy])}else if(k==='sim'){const ax=5;cells=fix.map(([x,y])=>[2*ax-1-x,y])}else{cells=rotCW(fix,5,5).map(([x,y])=>[x+2,y-1])}
  const nm={tr:'Translació',sim:'Simetria',gir:'Gir'};const fig=M.gridSVG({nx,ny,fix,ax:k==='sim'?{v:5}:null},cells,'var(--c)');
  return{q:'Quin moviment transforma la figura grisa en la de color?',fig,a:mc(R,nm[k],Object.values(nm).filter(x=>x!==nm[k])),st:[k==='tr'?'La figura de color té la mateixa orientació: només s\'ha mogut.':k==='sim'?'La figura de color està «al revés», com en un espill: és una simetria (la línia roja és l\'eix).':'La figura de color ha canviat d\'orientació sense quedar «al revés»: ha girat.',`<b>${nm[k]}</b>`]}}});

const POLC=[[[0,0],[4,0],[4,3],[0,3]],[[0,0],[3,0],[4,2],[2,4],[0,2]],[[1,0],[3,0],[4,2],[3,4],[1,4],[0,2]],[[0,0],[4,1],[2,4]]];
const POLK=[[[0,0],[4,0],[4,4],[2,2],[0,4]],[[0,0],[2,1],[4,0],[3,2],[4,4],[0,4]],[[0,0],[4,0],[4,1],[1,1],[1,4],[0,4]],[[2,0],[3,2],[5,2],[3,3],[4,5],[2,4],[0,5],[1,3],[-1,2],[1,2]]];
add({id:'g_concau',b:'Geometria',n:'Polígons còncaus i convexos',
 th:['Un polígon és <b>convex</b> si tots els seus angles són menors de 180°: no té cap «entrant».','És <b>còncau</b> si té algun angle de més de 180° (té una part que entra cap a dins).','Truc: si pots unir dos punts de dins amb una línia que isca fora, és còncau.'],
 g(R,L){const cv=R.ch(.5);const p=R.p(cv?POLC:POLK);return{q:'Este polígon és còncau o convex?',fig:M.poly(p,[],{sc:34}),a:mc(R,cv?'Convex':'Còncau',[cv?'Còncau':'Convex']),st:[cv?'Tots els angles són menors de 180°: no té cap entrant.':'Té un angle de més de 180° (un entrant cap a dins).',`És <b>${cv?'convex':'còncau'}</b>.`]}}});

add({id:'g_mosaic',b:'Geometria',n:'Mosaics amb polígons regulars',
 th:['Amb un sol tipus de polígon regular es pot cobrir el pla (fer un mosaic) si el seu angle interior cap un nombre exacte de vegades en 360°.','Triangle equilàter (60°): 6 al voltant d\'un punt. Quadrat (90°): 4. Hexàgon (120°): 3.','Pentàgon (108°): 360 : 108 no és exacte → no fa mosaic.'],
 g(R,L){const P=[['Triangle equilàter',60,true],['Quadrat',90,true],['Pentàgon regular',108,false],['Hexàgon regular',120,true],['Octògon regular',135,false],['Decàgon regular',144,false]];
  if(R.ch(.5)){const it=R.sh(P).slice(0,5);if(!it.some(x=>x[2]))it[0]=P[1];if(it.every(x=>x[2]))it[0]=P[2];return{q:'Marca els polígons regulars que, tots iguals, poden cobrir el terra sense deixar buits (fer un mosaic):',a:sel(R,it.map(x=>[`${x[0]} (angle ${x[1]}°)`,x[2]])),st:['Dividix 360° entre l\'angle interior: ha de donar un nombre exacte.',...it.map(x=>`${x[0]}: 360 : ${x[1]} = ${fmt(RN(360/x[1],2))} → ${x[2]?'sí':'no'}`)]}}
  const x=R.p(P.filter(p=>p[2]));return{q:`Quants <b>${x[0].toLowerCase()}s</b> caben al voltant d'un vèrtex en un mosaic? (L'angle interior és de ${x[1]}°.)`,a:{t:'num',v:360/x[1]},st:[`360 : ${x[1]} = <b>${360/x[1]}</b>`]}}});

add({id:'g_semblant',b:'Geometria',n:'Ampliacions i reduccions',
 th:['En una <b>ampliació</b> o <b>reducció</b> totes les longituds es multipliquen pel mateix nombre (la raó o escala).','Si les longituds es multipliquen per k, l\'àrea es multiplica per k × k.','Dos rectangles són semblants si base i altura canvien en la mateixa proporció.'],
 g(R,L){const t=R.i(0,R.d===1?1:2);const b=R.i(2,6),h=R.i(2,5),k=R.p([2,3,4]);
  if(t===0)return{q:`Un rectangle fa ${b} cm × ${h} cm. L'ampliem al <b>${k === 2?'doble':k===3?'triple':'quàdruple'}</b>. Quant medix la base nova?`,a:{t:'num',v:b*k,u:'cm'},st:[`Totes les longituds es multipliquen per ${k}.`,`${b} × ${k} = <b>${b*k} cm</b>`]};
  if(t===1){const o=[[b*k,h*k,true],[b*k,h+k,false],[b+k,h+k,false],[b*k,h,false]].map(([x,y,ok])=>[`${x} cm × ${y} cm`,ok]);const ok=o[0][0];return{q:`Quin rectangle és una ampliació del de ${b} cm × ${h} cm?`,a:mc(R,ok,o.slice(1).map(x=>[x[0],'En una ampliació base i altura es multipliquen pel mateix nombre, no se\'ls suma.'])),st:[`Busca el que té base i altura multiplicades pel mateix nombre (${k}).`,`<b>${ok}</b>`]}}
  return{q:`Un rectangle de ${b} cm × ${h} cm (àrea ${b*h} cm²) s'amplia a escala ${k}. Quina és l'àrea nova?`,a:{t:'num',v:b*h*k*k,u:'cm²'},st:[`Costats nous: ${b*k} cm × ${h*k} cm.`,`Àrea: ${b*k} × ${h*k} = <b>${b*h*k*k} cm²</b> (${k} × ${k} = ${k*k} vegades més).`]}}});

const LLOCS=['🏫 escola','🌳 parc','🏥 centre de salut','🏪 forn','⛪ església','🏊 piscina','📚 biblioteca','🏠 casa'];
add({id:'g_cardinal',b:'Geometria',n:'Orientació: punts cardinals',
 th:['<b>Nord</b> (N) amunt, <b>sud</b> (S) avall, <b>est</b> (E) a la dreta i <b>oest</b> (O) a l\'esquerra en un mapa.','Truc: N amunt i, en el sentit de les agulles del rellotge, E, S i O.','Per a seguir instruccions, mou-te quadre a quadre.'],
 g(R,L){const n=5;const pl=R.sh(LLOCS).slice(0,6);const pos=[];while(pos.length<6){const p=[R.i(0,n-1),R.i(0,n-1)];if(!pos.some(q=>q[0]===p[0]&&q[1]===p[1]))pos.push(p)}
  const C=56,o=34;let s='';for(let i=0;i<=n;i++)s+=`<line x1="${o+i*C}" y1="${o}" x2="${o+i*C}" y2="${o+n*C}" stroke="#c9d3e3"/><line x1="${o}" y1="${o+i*C}" x2="${o+n*C}" y2="${o+i*C}" stroke="#c9d3e3"/>`;
  pos.forEach(([x,y],i)=>{s+=T(o+x*C+C/2,o+y*C+C/2,pl[i].split(' ')[0],{fs:26})});s+=T(o+n*C/2,16,'N',{fs:16})+T(o+n*C/2,o+n*C+16,'S',{fs:16})+T(14,o+n*C/2,'O',{fs:16})+T(o+n*C+16,o+n*C/2,'E',{fs:16});
  const fig=SVG(o*2+n*C,o*2+n*C,s,340)+`<p class="note" style="margin:2px 0">${pl.map(x=>x).join(' · ')}</p>`;
  const from=R.i(0,5);for(let t=0;t<60;t++){const dx=R.i(-3,3),dy=R.i(-3,3);if(!dx&&!dy)continue;const tx=pos[from][0]+dx,ty=pos[from][1]+dy;const j=pos.findIndex(q=>q[0]===tx&&q[1]===ty);if(j<0||j===from)continue;
   const ins=[dx?`${Math.abs(dx)} ${Math.abs(dx)>1?'quadres':'quadre'} cap a l'<b>${dx>0?'est':'oest'}</b>`:'',dy?`${Math.abs(dy)} ${Math.abs(dy)>1?'quadres':'quadre'} cap al <b>${dy>0?'sud':'nord'}</b>`:''].filter(Boolean).join(' i després ');
   const nm=x=>x.split(' ').slice(1).join(' ');return{q:`Estàs al <b>${nm(pl[from])}</b>. Camines ${ins}. On arribes?`,fig,a:mc(R,nm(pl[j]),pl.filter((_,i)=>i!==j&&i!==from).map(nm)),st:['Recorda: N amunt, S avall, E a la dreta, O a l\'esquerra.',`Arribes al <b>${nm(pl[j])}</b>.`]}}
  const i=R.i(0,5),j=(i+1)%6;const dx=pos[j][0]-pos[i][0],dy=pos[j][1]-pos[i][1];const d=Math.abs(dx)>=Math.abs(dy)?(dx>0?'est':'oest'):(dy>0?'sud':'nord');const nm=x=>x.split(' ').slice(1).join(' ');
  return{q:`Des del <b>${nm(pl[i])}</b>, cap a quin punt cardinal està, sobretot, el <b>${nm(pl[j])}</b>?`,fig,a:mc(R,d,['nord','sud','est','oest'].filter(x=>x!==d)),st:[`Mira on queda el ${nm(pl[j])} respecte del ${nm(pl[i])}.`,`Sobretot cap a l'<b>${d}</b>.`]}}});

/* =====================================================================
   5. AVANÇAT 2n D'ESO
   ===================================================================== */
const SUP=n=>`10<sup>${n}</sup>`;
add({id:'n_cientifica',b:'Potències',n:'Notació científica',
 th:['Un nombre en <b>notació científica</b> és a × 10<sup>n</sup>, amb 1 ≤ a &lt; 10.','Nombres grans: n positiu (quantes posicions es mou la coma cap a l\'esquerra). 340 000 = 3,4 × 10<sup>5</sup>.','Nombres menuts: n negatiu. 0,0072 = 7,2 × 10<sup>−3</sup>.'],
 g(R,L){const big=R.ch(.55);const a=RN(R.i(11,99)/10,1),n=big?R.i(3,R.d===1?6:9):-R.i(2,R.d===1?4:5);const v=Number(String(a)+'e'+n);
  if(R.ch(.5))return{q:`Escriu <b>${fmt(v)}</b> en notació científica: a × 10<sup>n</sup>.`,a:{t:'multi',f:[{l:'a =',v:a},{l:'n =',v:n}]},st:[`Mou la coma fins que quede una sola xifra no nul·la a l'esquerra: ${fmt(a)}.`,`L'has moguda ${Math.abs(n)} posicions cap a ${big?'l\'esquerra (nombre gran → n positiu)':'la dreta (nombre menut → n negatiu)'}.`,`<b>${fmt(a)} × ${SUP(n)}</b>`]};
  return{q:`Escriu en forma decimal: <b>${fmt(a)} × ${SUP(n)}</b>`,a:{t:'num',v},st:[n>0?`Multiplicar per ${SUP(n)}: la coma es mou ${n} llocs a la dreta.`:`Multiplicar per ${SUP(n)}: la coma es mou ${-n} llocs a l'esquerra.`,`<b>${fmt(v)}</b>`]}}});

add({id:'p_interes',b:'Percentatges',n:'Interés simple',
 th:['L\'<b>interés simple</b> és el que guanyes (o pagues) cada any per uns diners: I = C × r × t : 100.','C = capital (els diners), r = rèdit (% anual), t = temps en anys.','Si el temps és en mesos, t = mesos : 12.'],
 g(R,L){const C=R.p([500,800,1000,1200,1500,2000,2500,3000,5000]),r=R.p([1,1.5,2,2.5,3,4,5]),t=R.i(1,R.d===1?3:5);const I=RN(C*r*t/100,2);
  if(R.ch(.6))return{q:`Deixes <b>${fmt(C)} €</b> al banc a un <b>${fmt(r)} %</b> d'interés simple anual durant <b>${t} ${t>1?'anys':'any'}</b>. Quants diners guanyes d'interés?`,a:{t:'num',v:I,u:'€'},st:['I = C × r × t : 100',`I = ${fmt(C)} × ${fmt(r)} × ${t} : 100`,`<b>${fmt(I)} €</b>`]};
  return{q:`Deixes <b>${fmt(C)} €</b> al banc a un <b>${fmt(r)} %</b> d'interés simple anual durant <b>${t} ${t>1?'anys':'any'}</b>. Quants diners tindràs en total al final?`,a:{t:'num',v:RN(C+I,2),u:'€'},st:[`Interés: ${fmt(C)} × ${fmt(r)} × ${t} : 100 = ${fmt(I)} €`,`Total: ${fmt(C)} + ${fmt(I)} = <b>${fmt(RN(C+I,2))} €</b>`]}}});

add({id:'z_potneg',b:'Potències',n:'Exponents negatius i propietats',
 th:['Un exponent negatiu vol dir «la inversa»: a<sup>−n</sup> = 1 / a<sup>n</sup>. 2<sup>−3</sup> = 1/8.','Mateixa base: a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup> i a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup>.','Potència d\'una potència: (a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup>.'],
 g(R,L){const t=R.i(0,1);
  if(t===0){const b=R.p([2,3,4,5,10]),n=R.i(1,b===2?4:b===10?3:2);return{q:`Escriu com a fracció: <b>${b}<sup>−${n}</sup></b>`,a:{t:'frac',n:1,d:b**n},st:[`${b}<sup>−${n}</sup> = 1 / ${b}<sup>${n}</sup>`,`= <b>${F(1,b**n)}</b>`]}}
  const b=R.p([2,3,5,7,'a','x']),m=R.i(-4,7),n=R.i(-4,6),k=R.p(['·',':','^']);const e=k==='·'?m+n:k===':'?m-n:m*n;const sh=x=>x<0?`(${fmt(x)})`:x;
  const q=k==='^'?`(${b}<sup>${fmt(m)}</sup>)<sup>${fmt(n)}</sup>`:`${b}<sup>${fmt(m)}</sup> ${k} ${b}<sup>${fmt(n)}</sup>`;
  return{q:`Escriu com una sola potència de base ${b}: <b>${q}</b>. Quin és l'exponent?`,a:{t:'num',v:e},st:[k==='·'?'Producte de mateixa base: se sumen els exponents.':k===':'?'Quocient de mateixa base: es resten els exponents.':'Potència d\'una potència: es multipliquen els exponents.',`${fmt(m)} ${k==='·'?'+':k===':'?'−':'×'} ${sh(n)} = <b>${fmt(e)}</b> → ${b}<sup>${fmt(e)}</sup>`]}}});

const OV=s=>`<span style="text-decoration:overline">${s}</span>`;
add({id:'d_generatriu',b:'Decimals',n:'Fracció generatriu',
 th:['<b>Periòdic pur</b> (0,<span style="text-decoration:overline">ab</span>): fracció = període / tantes 9 com xifres té el període. 0,<span style="text-decoration:overline">3</span> = 3/9 = 1/3.','<b>Periòdic mixt</b>: (nombre sense coma − part no periòdica) / (tants 9 com xifres del període i tants 0 com xifres de l\'anteperíode).','Exacte: 0,25 = 25/100 = 1/4.'],
 g(R,L){const t=R.i(0,R.d===1?0:1);
  if(t===0){const p=R.ch(.5)?R.i(1,8):R.i(10,98);const e=R.i(0,R.d===3?3:1);const k=String(p).length,d=10**k-1;const num=e*d+p;const[n2,d2]=M.simp(num,d);const ps=String(p).padStart(k,'0');
   return{q:`Escriu la fracció generatriu (simplificada) de <b>${e},${OV(ps)}</b>`,a:{t:'frac',n:n2,d:d2,irr:true},st:[`Període: ${ps} (${k} ${k>1?'xifres':'xifra'}) → denominador ${d}.`,`${e?`(${e}${ps} − ${e}) / ${d}`:`${p} / ${d}`} = ${F(num,d)}`,`Simplificada: <b>${F(n2,d2)}</b>`]}}
  const a=R.i(1,9),p=R.i(1,9);if(a===p)return this.g(R,L);const num=a*10+p-a,d=90;const[n2,d2]=M.simp(num,d);
  return{q:`Escriu la fracció generatriu (simplificada) de <b>0,${a}${OV(p)}</b>`,a:{t:'frac',n:n2,d:d2,irr:true},st:['Anteperíode: '+a+' (1 xifra); període: '+p+' (1 xifra) → denominador 90.',`(${a}${p} − ${a}) / 90 = ${F(num,90)}`,`Simplificada: <b>${F(n2,d2)}</b>`]}}});

add({id:'n_irracional',b:'Nombres',n:'Racionals i irracionals',
 th:['<b>Racional</b>: es pot escriure com a fracció (enters, decimals exactes i periòdics).','<b>Irracional</b>: té infinites xifres decimals <b>sense període</b>: π, √2, √3, 1,01001000100001…','√9 = 3 és racional: l\'arrel és exacta.'],
 g(R,L){const IR=[['π',true],['√2',true],['√3',true],['√5',true],['1,010010001…',true],['√7',true]],RA=[['√9',false],['0,'+OV('3'),false],['3/7',false],['−5',false],['2,25',false],['√16',false],['0,12'+OV('5'),false]];
  const it=[...R.sh(IR).slice(0,R.i(2,3)),...R.sh(RA).slice(0,R.i(3,4))];return{q:'Marca els nombres <b>irracionals</b>:',a:sel(R,it),st:['Les arrels exactes (√9, √16), els enters, les fraccions i els decimals exactes o periòdics són racionals.','Són irracionals: '+it.filter(x=>x[1]).map(x=>`<b>${x[0]}</b>`).join(', ')+'.']}}});

add({id:'m_error',b:'Mesura',n:'Error absolut i relatiu',
 th:['<b>Error absolut</b> = |valor real − valor aproximat|.','<b>Error relatiu</b> = error absolut : valor real (en % multiplicant per 100). Diu si l\'error és gran o menut <b>en proporció</b>.','<b>Arredonir</b> mira la xifra següent; <b>truncar</b> la talla sense mirar.'],
 g(R,L){const t=R.i(0,2);
  if(t===0){const v=RN(R.i(1000,9999)/100,2),k=R.p([0,1]);const ap=Number(v.toFixed(k));const e=RN(Math.abs(v-ap),2);return{q:`Arredonim <b>${fmt(v)}</b> a ${k?'les dècimes':'les unitats'} i obtenim ${fmt(ap)}. Quin és l'error absolut?`,a:{t:'num',v:e},st:[`|${fmt(v)} − ${fmt(ap)}|`,`= <b>${fmt(e)}</b>`]}}
  if(t===1){const real=R.p([50,80,100,200,250,400,500]),e=R.p([1,2,4,5]);const r=RN(e/real*100,2);return{q:`Una cinta que medix <b>${real} cm</b> l'hem mesurada com a ${real+e} cm. Quin és l'error relatiu, en %?`,a:{t:'num',v:r,tol:.011,u:'%'},st:[`Error absolut: ${e} cm.`,`${e} : ${real} = ${fmt(RN(e/real,4))}`,`× 100 = <b>${fmt(r)} %</b>`]}}
  const v=RN(R.i(1000,9999)/1000+R.i(1,9),3),tr=Math.trunc(v*100)/100,ar=RN(Math.round(v*100)/100,2);const trn=R.ch(.5);if(tr===ar)return this.g(R,L);
  return{q:`${trn?'Trunca':'Arredonix'} <b>${fmt(v)}</b> a les centèsimes.`,a:{t:'num',v:trn?RN(tr,2):ar},st:[trn?'Truncar: talla després de les centèsimes, sense mirar res més.':'Arredonir: mira la xifra de les mil·lèsimes; si és 5 o més, puja una centèsima.',`<b>${fmt(trn?RN(tr,2):ar)}</b>`]}}});

/* =====================================================================
   6. 5è: NOMBRES NEGATIUS, TEMPERATURA I DINERS
   ===================================================================== */
const termo=(v,mn,mx)=>{const H=220,y0=190,top=20,sc=(y0-top)/(mx-mn),Y=t=>y0-(t-mn)*sc;let s=`<rect x="40" y="${top-6}" width="22" height="${y0-top+12}" rx="11" fill="var(--paper,#fff)" stroke="currentColor" stroke-width="2"/><rect x="45" y="${Y(v)}" width="12" height="${y0-Y(v)+6}" fill="#d23b2a"/><circle cx="51" cy="${y0+14}" r="14" fill="#d23b2a"/>`;
 for(let t=mn;t<=mx;t++){const l=t%5===0;s+=`<line x1="62" x2="${l?78:70}" y1="${Y(t)}" y2="${Y(t)}" stroke="currentColor" stroke-width="${l?2:1}"/>`;if(l)s+=T(96,Y(t),fmt(t),{fs:12,fw:800})}
 return SVG(130,H+20,s,140)};
add({id:'z_temp',b:'Nombres enters',n:'Temperatures, plantes i nombres negatius',
 th:['Els <b>nombres negatius</b> són menors que 0: −3 °C és més fred que 0 °C.','Per a saber quants graus ha pujat la temperatura, compta les ratlletes des de la més baixa fins a la més alta (passant pel 0).','En un ascensor: la planta −2 és dos pisos davall de la planta baixa (0).'],
 g(R,L){const t=R.i(0,2);
  if(t===0){const v=R.i(-8,12);return{q:'Quina temperatura marca el termòmetre (en °C)?',fig:termo(v,-10,15),a:{t:'num',v,u:'°C'},st:['Cada ratlleta és 1 °C. Mira on acaba el roig.',v<0?`Està ${-v} ratlletes per davall del 0: <b>${fmt(v)} °C</b>.`:`<b>${v} °C</b>`]}}
  if(t===1){const a=R.i(-9,-1),b=R.i(1,14);const up=R.ch(.6);return up?{q:`A les 7 del matí fa <b>${fmt(a)} °C</b> i a les 3 de la vesprada fa <b>${b} °C</b>. Quants graus ha pujat la temperatura?`,a:{t:'num',v:b-a,u:'°C'},st:[`De ${fmt(a)} a 0: ${-a} graus. De 0 a ${b}: ${b} graus.`,`${-a} + ${b} = <b>${b-a} °C</b>`]}:{q:`A migdia fa <b>${b} °C</b> i a la nit baixa <b>${b-a} graus</b>. Quina temperatura fa a la nit?`,a:{t:'num',v:a,u:'°C'},st:[`Baixem ${b} graus fins a 0 i encara en falten ${b-a-b}.`,`0 − ${-a} = <b>${fmt(a)} °C</b>`]}}
  const a=R.i(-3,2),d=R.i(2,6),up=R.ch(.5);const b=up?a+d:a-d;const pl=x=>x===0?'la planta baixa (0)':`la planta ${fmt(x)}`;return{q:`L'ascensor està en ${pl(a)} i ${up?'puja':'baixa'} <b>${d}</b> plantes. A quina planta arriba?`,a:{t:'num',v:b},st:[`${fmt(a)} ${up?'+':'−'} ${d} = <b>${fmt(b)}</b>`,'Les plantes de davall de la planta baixa són negatives (soterranis).']}}});

const PECES=[50,20,10,5,2,1,0.5,0.2,0.1,0.05,0.02,0.01];
add({id:'di_canvi',b:'Problemes',n:'Diners: el canvi i les monedes',
 th:['Per a calcular el canvi: <b>diners que dones − preu</b>.','Per a tornar el canvi amb poques peces, comença per la moneda o el bitllet més gran que càpiga.','Monedes: 1, 2, 5, 10, 20, 50 cèntims, 1 € i 2 €. Bitllets: 5, 10, 20, 50 €…'],
 g(R,L){const p=RN(R.i(105,R.d===1?1900:4890)/100,2);const pay=[5,10,20,50].find(x=>x>p);const c=RN(pay-p,2);
  if(R.ch(.55))return{q:`Compres una cosa que val <b>${fmt(p,2)} €</b> i pagues amb un bitllet de <b>${pay} €</b>. Quant et tornen?`,a:{t:'num',v:c,u:'€'},st:[`${pay} − ${fmt(p,2)}`,`= <b>${fmt(c,2)} €</b>`]};
  let r=Math.round(c*100),n=0;const used=[];for(const x of PECES){const k=Math.round(x*100);while(r>=k){r-=k;n++;used.push(x>=1?x+' €':Math.round(x*100)+' c')}}
  return{q:`Has de tornar <b>${fmt(c,2)} €</b> de canvi. Quin és el <b>mínim nombre</b> de monedes i bitllets que necessites?`,a:{t:'num',v:n},st:['Comença per la peça més gran que càpiga i continua amb el que queda.',used.join(' + '),`<b>${n}</b> peces.`]}}});

/* =====================================================================
   7. ESTIMAR MESURES
   ===================================================================== */
const EST=[['L\'altura d\'una porta','2 m',['20 cm','20 m','2 km']],['La llargària d\'un llapis','15 cm',['15 mm','1,5 m','15 m']],['La massa d\'una poma','150 g',['15 kg','1,5 g','150 kg']],['La capacitat d\'una botella d\'aigua gran','1,5 L',['15 mL','150 L','15 L']],['La llargària d\'un camp de futbol','100 m',['100 cm','10 km','1000 m']],
 ['La massa d\'un xiquet de 10 anys','35 kg',['350 kg','3,5 kg','35 g']],['La capacitat d\'una cullereta','5 mL',['5 L','50 L','0,5 L']],['L\'altura d\'un edifici de 5 pisos','15 m',['150 m','1,5 m','15 km']],['La distància entre València i Alacant','170 km',['17 km','1700 km','170 m']],['La massa d\'un cotxe','1200 kg',['120 kg','12 kg','12 000 kg']],['La temperatura d\'un dia d\'estiu a la platja','32 °C',['70 °C','3 °C','−5 °C']],['El temps que es tarda a dutxar-se','10 minuts',['10 hores','10 segons','1 dia']]];
const INS=[['la massa d\'un paquet','balança'],['l\'amplària del pupitre','regle o cinta mètrica'],['la temperatura de l\'aigua','termòmetre'],['el temps d\'una cursa','cronòmetre'],['un angle d\'un triangle','transportador d\'angles'],['la capacitat d\'un got','gerra o proveta graduada'],['la llargària del pati','cinta mètrica']];
add({id:'m_estima',b:'Mesura',n:'Estimar mesures reals',
 th:['Fes servir referències: una porta fa uns 2 m; un pas, uns 60 cm; una botella gran, 1,5 L; una poma, uns 150 g.','Compara amb coses que coneixes i descarta les opcions absurdes.'],
 g(R,L){if(R.ch(.65)){const[q,ok,w]=R.p(EST);return{q:`Quina mesura és més raonable? <b>${q}</b>:`,a:mc(R,ok,w),st:['Pensa en una cosa que conegues i compara.',`<b>${ok}</b>`]}}
  const[q,ok]=R.p(INS);return{q:`Quin instrument faries servir per a mesurar <b>${q}</b>?`,a:mc(R,ok,INS.map(x=>x[1]).filter(x=>x!==ok)),st:[`Per a ${q}: <b>${ok}</b>.`]}}});

/* =====================================================================
   8. ESTRATÈGIES DE RESOLUCIÓ DE PROBLEMES
   ===================================================================== */
add({id:'es_problema',b:'Problemes',n:'Estratègies: final, dibuix, assaig i patró',
 th:['<b>Començar pel final</b>: desfés les operacions a l\'inrevés (si sumava, resta; si multiplicava, dividix).','<b>Fer un dibuix</b>: arbres en una fila, tanques… dibuixa\'n uns quants i compta.','<b>Assaig i error</b>: prova un valor, comprova i ajusta.','<b>Buscar un patró</b>: fes els casos menuts i mira com creixen.'],
 g(R,L){const t=R.i(0,3);
  if(t===0){const x=R.i(2,15),m=R.i(2,5),s=R.i(1,9);const r=x*m+s;return{q:`<b>Comença pel final.</b> Pense un nombre, el multiplique per ${m} i li sume ${s}. Em dona ${r}. Quin nombre havia pensat?`,a:{t:'num',v:x},st:['Desfem a l\'inrevés: primer la suma i després la multiplicació.',`${r} − ${s} = ${r-s}`,`${r-s} : ${m} = <b>${x}</b>`]}}
  if(t===1){const d=R.p([2,3,4,5,10]),n=R.i(4,12);const L2=d*n;return{q:`<b>Fes un dibuix.</b> Un camí fa ${L2} m i posem un arbre a cada punta i un cada ${d} m. Quants arbres hi ha?`,a:{t:'num',v:n+1},st:[`${L2} : ${d} = ${n} trams.`,'Amb arbres a les dos puntes, hi ha un arbre més que trams.',`${n} + 1 = <b>${n+1}</b> arbres.`]}}
  if(t===2){let a,b;do{a=R.i(2,12);b=R.i(2,12)}while(a===b);const s=a+b,p=a*b;return{q:`<b>Assaig i error.</b> Dos nombres sumen ${s} i multiplicats donen ${p}. Quin és el més gran?`,a:{t:'num',v:Math.max(a,b)},st:['Prova parelles que sumen '+s+' i mira el producte.',`${Math.min(a,b)} + ${Math.max(a,b)} = ${s} i ${Math.min(a,b)} × ${Math.max(a,b)} = ${p}.`,`El més gran és <b>${Math.max(a,b)}</b>.`]}}
  const n=R.i(4,R.d===1?6:10);const v=n*(n-1)/2;return{q:`<b>Busca un patró.</b> En una festa hi ha ${n} persones i cada una dona la mà una vegada a cada una de les altres. Quantes encaixades de mà hi ha?`,a:{t:'num',v},st:['2 persones: 1. 3 persones: 1 + 2 = 3. 4 persones: 1 + 2 + 3 = 6.',`${n} persones: 1 + 2 + … + ${n-1} = <b>${v}</b>`]}}});

const RAO=[['Quants anys té l\'àvia? Resultat: 7 anys.',false],['Quant medix una aula? Resultat: 8 m de llarg.',true],['Quant pesa una motxilla? Resultat: 300 kg.',false],['Quant costa un entrepà? Resultat: 3,50 €.',true],['Quants alumnes van d\'excursió si caben 25 per autobús i en necessitem 3? Resultat: 2,4 autobusos.',false],['Quants minuts dura un partit de futbol? Resultat: 90 minuts.',true],['Quina velocitat porta una bici? Resultat: 15 km/h.',true],['Quantes persones viuen en una casa? Resultat: −3 persones.',false],['Quants litres d\'aigua cap en una piscina olímpica? Resultat: 12 L.',false],['Quant fa d\'alt un xiquet de 10 anys? Resultat: 1,40 m.',true]];
add({id:'es_sentit',b:'Problemes',n:'Té sentit la solució?',
 th:['Abans de donar per bona una solució, pregunta\'t: <b>és raonable?</b>','Una persona no pot ser negativa ni mitja; un autobús no es pot dividir; una motxilla no pesa 300 kg.'],
 g(R,L){const[q,ok]=R.p(RAO);return{q:`Algú ha resolt este problema. Té sentit la solució?<br><b>${q}</b>`,a:mc(R,ok?'Sí, és raonable':'No, no té sentit',[ok?'No, no té sentit':'Sí, és raonable']),st:[ok?'El resultat és un valor normal en la vida real.':'El resultat és impossible o absurd en la vida real: cal revisar el problema.']}}});

/* =====================================================================
   9. PROVES DE COMPETÈNCIA (situacions reals amb un document: taula, horari, factura, plànol…)
   ===================================================================== */
add({id:'cp_excursio',b:'Competència',n:'Organitzem una excursió',
 th:['Llig bé el document i subratlla les dades que necessites.','Fes un pla: què calcules primer i què després.','Comprova si el resultat té sentit.'],
 g(R,L){const n=R.i(18,28),bus=R.p([180,210,240,260]),ent=R.p([3,4,5,6]),din=R.p([5,6,7]),prof=2;const tb=tbl(['Concepte','Preu'],[['Autobús (tot el grup)',bus+' €'],['Entrada al museu (per persona)',ent+' €'],['Dinar (per persona)',din+' €'],['Mestres','no paguen entrada ni dinar']]);
  const tot=bus+n*(ent+din),per=RN(tot/n,2);const T2=R.i(0,1);
  if(T2===0)return{q:`La classe de ${R.p(NOMS)} (${n} alumnes i ${prof} mestres) prepara una excursió.${tb}Quant costa l'excursió en total?`,a:{t:'num',v:tot,u:'€'},st:[`Entrades i dinars: ${n} × (${ent} + ${din}) = ${n*(ent+din)} €.`,`Més l'autobús: ${n*(ent+din)} + ${bus} = <b>${tot} €</b>.`]};
  return{q:`La classe de ${R.p(NOMS)} (${n} alumnes i ${prof} mestres) prepara una excursió i el cost es repartix entre els alumnes.${tb}Quant ha de pagar cada alumne? (Arredonix als cèntims.)`,a:{t:'num',v:per,tol:.011,u:'€'},st:[`Total: ${bus} + ${n} × (${ent} + ${din}) = ${tot} €.`,`${tot} : ${n} = <b>${fmt(per)} €</b> per alumne.`]}}});

add({id:'cp_horari',b:'Competència',n:'Llegir un horari',
 th:['En un horari, cada fila és un tren o autobús i cada columna una parada.','Per a calcular quant dura el viatge, resta l\'hora d\'arribada menys la d\'eixida.'],
 g(R,L){const st=['Gandia','Xàtiva','Alzira','València'];const base=R.i(7,9)*60+R.p([0,10,15,20]);const gaps=[R.i(20,30),R.i(12,20),R.i(25,40)];const trens=[0,1,2,3].map(k=>{let t=base+k*R.p([45,60]);const r=[t];for(const g of gaps){t+=g+(k===2?5:0);r.push(t)}return r});
  const hh=m=>`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;const tb=tbl(['Tren',...st],trens.map((r,k)=>['T'+(k+1),...r.map(hh)]));const k=R.i(0,3);
  if(R.ch(.5)){const d=trens[k][3]-trens[k][0];return{q:`Horari dels trens:${tb}Quants minuts tarda el tren <b>T${k+1}</b> de Gandia a València?`,a:{t:'num',v:d,u:'min'},st:[`Ix a les ${hh(trens[k][0])} i arriba a les ${hh(trens[k][3])}.`,`${hh(trens[k][3])} − ${hh(trens[k][0])} = <b>${d} minuts</b>.`]}}
  const arr=trens[k][1]-R.i(5,25),j=trens.findIndex(r=>r[1]>=arr);const ok=hh(trens[j][3]);
  return{q:`Horari dels trens:${tb}Arribes a l'estació de <b>Xàtiva</b> a les <b>${hh(arr)}</b>. A quina hora arribaràs a València amb el primer tren que pugues agafar?`,a:mc(R,ok,trens.filter((r,i)=>i!==j).map(r=>hh(r[3]))),st:[`Busca a la columna de Xàtiva el primer tren que passa després de les ${hh(arr)}: el T${j+1} (${hh(trens[j][1])}).`,`Eixe tren arriba a València a les <b>${ok}</b>.`]}}});

add({id:'cp_tarifa',b:'Competència',n:'Quina tarifa ix més a compte?',
 th:['Calcula el cost de cada opció amb les mateixes dades.','Quota fixa + preu per unitat × unitats.','Compara: la més barata és la que ix més a compte.'],
 g(R,L){const fA=R.p([5,8,10]),pA=R.p([.1,.15,.2]),fB=R.p([15,20,25]),pB=R.p([.02,.05]),u=R.p([50,80,100,150,200,300]);const cA=RN(fA+pA*u,2),cB=RN(fB+pB*u,2);if(Math.abs(cA-cB)<.01)return this.g(R,L);
  const tb=tbl(['Tarifa','Quota al mes','Cada minut'],[['A',fA+' €',fmt(pA)+' €'],['B',fB+' €',fmt(pB)+' €']]);const best=cA<cB?'Tarifa A':'Tarifa B';
  if(R.ch(.5))return{q:`Dos companyies de mòbil oferixen estes tarifes:${tb}${R.p(NOMS)} parla uns <b>${u} minuts</b> al mes. Quina tarifa li ix més a compte?`,a:mc(R,best,[best==='Tarifa A'?'Tarifa B':'Tarifa A','Costen igual']),st:[`A: ${fA} + ${fmt(pA)} × ${u} = ${fmt(cA)} €.`,`B: ${fB} + ${fmt(pB)} × ${u} = ${fmt(cB)} €.`,`Ix més a compte la <b>${best}</b>.`]};
  return{q:`Dos companyies de mòbil oferixen estes tarifes:${tb}Quant pagaria al mes amb la <b>tarifa A</b> algú que parla ${u} minuts?`,a:{t:'num',v:cA,u:'€'},st:[`${fA} + ${fmt(pA)} × ${u}`,`= <b>${fmt(cA)} €</b>`]}}});

add({id:'cp_recepta',b:'Competència',n:'Adaptar una recepta',
 th:['Si la recepta és per a 4 persones i en sou 6, multiplica cada ingredient per 6/4 = 1,5.','Primer calcula quant correspon a una persona i després multiplica.'],
 g(R,L){const ing=[['farina','g',R.p([200,250,300])],['llet','mL',R.p([400,500,600])],['ous','',R.p([2,4])],['sucre','g',R.p([80,100,120])]];const n0=4,n1=R.p(L==='M'?[2,8,12]:[2,6,8,10]);const i=R.i(0,3);const v=RN(ing[i][2]*n1/n0,2);
  const tb=tbl(['Ingredient','Quantitat'],ing.map(x=>[x[0],x[2]+(x[1]?' '+x[1]:'')]));
  return{q:`Recepta de creps per a <b>${n0} persones</b>:${tb}Quina quantitat ${i===2?'d\'':'de '}<b>${ing[i][0]}</b> cal per a <b>${n1} persones</b>?`,a:{t:'num',v,u:ing[i][1]},st:[`Per a 1 persona: ${ing[i][2]} : ${n0} = ${fmt(ing[i][2]/n0)}${ing[i][1]?' '+ing[i][1]:''}.`,`Per a ${n1}: ${fmt(ing[i][2]/n0)} × ${n1} = <b>${fmt(v)}${ing[i][1]?' '+ing[i][1]:''}</b>.`]}}});

add({id:'cp_planol',b:'Competència',n:'Plànol de casa a escala',
 th:['Escala 1:100 vol dir que 1 cm del plànol són 100 cm (1 m) de la realitat.','Passa les mesures del plànol a metres i després calcula l\'àrea (llarg × ample).'],
 g(R,L){const e=R.p([100,200]),a=R.i(3,7),b=R.i(2,5);const ra=a*e/100,rb=b*e/100;const W=360,H=230,sc=34;
  const fig=SVG(W,H,`<rect x="40" y="30" width="${a*sc}" height="${b*sc}" fill="var(--soft,#eef)" stroke="currentColor" stroke-width="3"/>`+T(40+a*sc/2,18,a+' cm',{fs:14})+T(24,30+b*sc/2,b+' cm',{fs:14})+T(40+a*sc/2,30+b*sc/2,'Dormitori',{fs:14}));
  if(R.ch(.5))return{q:`En un plànol a escala <b>1:${e}</b>, el dormitori fa ${a} cm × ${b} cm. Quina és la seua <b>àrea real</b> en m²?`,fig,a:{t:'num',v:RN(ra*rb,2),u:'m²'},st:[`1 cm del plànol = ${e/100} m reals.`,`Mesures reals: ${fmt(ra)} m × ${fmt(rb)} m.`,`Àrea: <b>${fmt(RN(ra*rb,2))} m²</b>.`]};
  return{q:`En un plànol a escala <b>1:${e}</b>, el dormitori fa ${a} cm × ${b} cm. Quants metres de sòcol (vora de la paret) calen per a tot el perímetre?`,fig,a:{t:'num',v:RN(2*(ra+rb),2),u:'m'},st:[`Mesures reals: ${fmt(ra)} m × ${fmt(rb)} m.`,`Perímetre: 2 × (${fmt(ra)} + ${fmt(rb)}) = <b>${fmt(RN(2*(ra+rb),2))} m</b>.`]}}});

add({id:'cp_grafic',b:'Competència',n:'Interpretar un gràfic de la vida real',
 th:['Llig el títol i els eixos abans de mirar els punts.','Per a una diferència, resta els dos valors; per a una tendència, mira si la línia puja o baixa.'],
 g(R,L){const m=['Gen','Feb','Mar','Abr','Mai','Jun'];let v=R.i(10,30);const vals=m.map(()=>{v=Math.max(2,v+R.i(-6,9));return v});const fig=M.lineG(m,vals,{step:5});const t=R.i(0,2);
  if(t===0){const i=vals.indexOf(Math.max(...vals)),j=vals.indexOf(Math.min(...vals));return{q:'El gràfic mostra els visitants (en milers) d\'un museu cada mes. Quants milers de visitants més hi va haver en el millor mes que en el pitjor?',fig,a:{t:'num',v:vals[i]-vals[j]},st:[`Millor mes: ${m[i]} (${vals[i]}). Pitjor: ${m[j]} (${vals[j]}).`,`${vals[i]} − ${vals[j]} = <b>${vals[i]-vals[j]}</b> milers.`]}}
  if(t===1){const tot=vals.reduce((x,y)=>x+y,0);return{q:'El gràfic mostra els visitants (en milers) d\'un museu cada mes. Quants milers de visitants va tindre en total el primer semestre?',fig,a:{t:'num',v:tot},st:[`${vals.join(' + ')} = <b>${tot}</b> milers.`]}}
  let k=0;for(let i=1;i<6;i++)if(vals[i]>vals[i-1])k++;return{q:'El gràfic mostra els visitants (en milers) d\'un museu cada mes. En quants mesos van <b>pujar</b> els visitants respecte del mes anterior?',fig,a:{t:'num',v:k},st:['Compara cada mes amb l\'anterior: compta les vegades que la línia puja.',`Puja <b>${k}</b> vegades.`]}}});
})();
