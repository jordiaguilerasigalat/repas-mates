// 4a auditoria (11/12): pictogrames, histogrames i preguntes de raonament (estimar, justificar, triar l'estratègia).
(function(){const{add,fmt}=M;const mc=M.mc;

/* ================= pictogrames (5è) ================= */
const ICO={'🍎':'pomes','⚽':'pilotes','📚':'llibres','🚲':'bicis'};
add({id:'e_pictograma',b:'Estadística',n:'Llegir pictogrames',
 th:['En un <b>pictograma</b> cada dibuix val una quantitat: mira la <b>clau</b> abans de comptar.','Mig dibuix val la meitat.','Quantitat = nombre de dibuixos × el que val cada dibuix.'],
 g(R,L){const[ic,nom]=R.p(Object.entries(ICO)),val=R.p(R.d===1?[2,5]:[2,4,5,10]),dies=['Dl','Dm','Dc','Dj','Dv'];
  const half=R.d>1&&val%2===0,ns=dies.map(()=>R.i(1,6)+(half&&R.ch(.35)?.5:0));
  const W=360,H=dies.length*34+40;let s='';
  dies.forEach((d,i)=>{s+=M.txt(22,30+i*34,d,{fs:14});const n=ns[i];for(let j=0;j<Math.ceil(n);j++){const x=46+j*34,part=n-j<1;
   s+=part?`<clipPath id="pc${i}${j}"><rect x="${x}" y="${14+i*34}" width="15" height="34"/></clipPath><text x="${x}" y="${38+i*34}" font-size="26" clip-path="url(#pc${i}${j})">${ic}</text>`:`<text x="${x}" y="${38+i*34}" font-size="26">${ic}</text>`}});
  s+=M.txt(W/2,H-12,`Clau: ${ic} = ${val} ${nom}`,{fs:14});
  const fig=M.svg(W,H,s),t=R.i(0,2),i=R.i(0,4),j=(i+R.i(1,4))%5,q=n=>M.rnd(n*val);
  if(t===0)return{q:`${nom[0].toUpperCase()+nom.slice(1)} venudes cada dia. Quantes se'n van vendre el <b>${dies[i]}</b>?`,fig,a:{t:'num',v:q(ns[i])},st:[`El ${dies[i]} hi ha ${fmt(ns[i])} dibuixos.`,`${fmt(ns[i])} × ${val} = <b>${fmt(q(ns[i]))}</b>`]};
  if(t===1){const tot=ns.reduce((a,b)=>a+b,0);return{q:`${nom[0].toUpperCase()+nom.slice(1)} venudes cada dia. Quantes se'n van vendre en total?`,fig,a:{t:'num',v:q(tot)},st:[`Dibuixos: ${ns.map(x=>fmt(x)).join(' + ')} = ${fmt(tot)}`,`${fmt(tot)} × ${val} = <b>${fmt(q(tot))}</b>`]}}
  const d=q(ns[i])-q(ns[j]);if(d<=0)return this.g(R,L);
  return{q:`${nom[0].toUpperCase()+nom.slice(1)} venudes cada dia. Quantes se'n van vendre <b>més</b> el ${dies[i]} que el ${dies[j]}?`,fig,a:{t:'num',v:d},st:[`${dies[i]}: ${fmt(q(ns[i]))}; ${dies[j]}: ${fmt(q(ns[j]))}`,`${fmt(q(ns[i]))} − ${fmt(q(ns[j]))} = <b>${fmt(d)}</b>`]}}});

/* ================= histogrames ================= */
add({id:'e_histograma',b:'Estadística',n:'Llegir histogrames',
 th:['Un <b>histograma</b> és un gràfic de barres <b>juntes</b>: cada barra és un <b>interval</b> de valors (per exemple, de 140 a 150 cm).','L\'altura de la barra diu quantes dades hi ha en eixe interval.','Per a saber quantes dades hi ha en diversos intervals, suma les barres.'],
 g(R,L){const ctx=R.p([['Altura dels alumnes de 1r d\'ESO (cm)',140,10,'alumnes'],['Temps que tarden a arribar a l\'institut (minuts)',0,5,'alumnes'],['Pes dels melons collits (kg)',1,1,'melons']]);
  const k=5,f=Array.from({length:k},()=>R.i(1,R.d===1?8:14)),lab=i=>`${ctx[1]+i*ctx[2]}–${ctx[1]+(i+1)*ctx[2]}`;
  const W=360,H=230,x0=44,y0=190,h=150,top=Math.ceil(Math.max(...f)/2)*2,bw=(W-x0-20)/k;let s='';
  for(let v=0;v<=top;v+=2){const y=y0-v/top*h;s+=`<line x1="${x0}" x2="${W-10}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1.5"/>`+M.txt(x0-8,y,v,{a:'end',fs:13,fw:700})}
  f.forEach((v,i)=>{const bh=v/top*h;s+=`<rect x="${x0+i*bw}" y="${y0-bh}" width="${bw}" height="${bh}" fill="var(--c)" stroke="var(--paper)" stroke-width="2"/>`+M.txt(x0+i*bw,y0+16,ctx[1]+i*ctx[2],{fs:12})});
  s+=M.txt(x0+k*bw,y0+16,ctx[1]+k*ctx[2],{fs:12})+`<line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y0-h-6}" stroke="currentColor" stroke-width="2"/><line x1="${x0}" x2="${W-10}" y1="${y0}" y2="${y0}" stroke="currentColor" stroke-width="2"/>`;
  const fig=M.svg(W,H+10,s),t=R.i(0,R.d===1?1:2),i=R.i(0,k-1);
  if(t===0)return{q:`${ctx[0]}. Quants ${ctx[3]} hi ha en l'interval <b>${lab(i)}</b>?`,fig,a:{t:'num',v:f[i]},st:[`La barra de ${lab(i)} arriba a <b>${f[i]}</b>.`]};
  const tot=f.reduce((a,b)=>a+b,0);
  if(t===1)return{q:`${ctx[0]}. Quants ${ctx[3]} hi ha en total?`,fig,a:{t:'num',v:tot},st:[`Sumem totes les barres: ${f.join(' + ')} = <b>${tot}</b>`]};
  const c=R.i(1,k-2),m=f.slice(c).reduce((a,b)=>a+b,0);
  return{q:`${ctx[0]}. Quants ${ctx[3]} tenen <b>${ctx[1]+c*ctx[2]} o més</b>?`,fig,a:{t:'num',v:m},st:[`Sumem les barres des de ${ctx[1]+c*ctx[2]}: ${f.slice(c).join(' + ')} = <b>${m}</b>`]}}});

/* ================= raonament ================= */
add({id:'r_raona',b:'Raonament',n:'Raona sense fer tot el càlcul',
 th:['Abans de calcular, <b>estima</b>: arrodonix i mira si el resultat ha de ser més gran o més menut.','Per a justificar que una cosa <b>no</b> sempre és certa, n\'hi ha prou amb un exemple que no la complix.','Pensa quina operació va primer i per què.'],
 g(R,L){const E='EFGH'.includes(L),t=R.i(0,E?5:3);
  if(t===0){const a=R.i(31,89)*10+R.i(1,9),b=R.i(11,49),lim=Math.round(a/100)*100*Math.round(b/10)*10,ok=a*b>lim;
   return{q:`Sense fer la multiplicació exacta: <b>${fmt(a)} × ${b}</b> és més gran o més menut que <b>${fmt(lim)}</b>?`,a:mc(R,ok?'Més gran':'Més menut',[ok?'Més menut':'Més gran','No es pot saber sense calcular-ho']),st:[`Arrodonim: ${fmt(a)} ≈ ${fmt(Math.round(a/100)*100)} i ${b} ≈ ${Math.round(b/10)*10} → ${fmt(lim)}.`,`Exacte: ${fmt(a*b)}, que és <b>${ok?'més gran':'més menut'}</b>.`]}}
  if(t===1){const T=R.p([['La suma de dos nombres senars és sempre…','parell',['senar','depén dels nombres'],'Senar + senar: les dos unitats que sobren fan una parella. Exemple: 3 + 5 = 8.'],['El producte de dos nombres parells és sempre…','parell',['senar','depén dels nombres'],'Si un factor ja és parell, el producte és múltiple de 2. Exemple: 4 × 6 = 24.'],['La suma d\'un parell i un senar és sempre…','senar',['parell','depén dels nombres'],'Al parell li sumem un senar: sobra una unitat. Exemple: 4 + 3 = 7.']]);
   return{q:T[0],a:mc(R,T[1],T[2]),st:[T[3],`Resposta: <b>${T[1]}</b>.`]}}
  if(t===2){const n=R.i(3,6),p=R.p([2,3,4,5])*n,e=R.i(2,9);
   return{q:`${R.p(['Laia','Pau','Nil','Aina'])} compra <b>${n} llibretes</b> iguals i paga <b>${p} €</b>. Després en compra <b>${e}</b> més del mateix preu. Quin és el <b>primer</b> pas per a saber quant paga per les noves?`,a:mc(R,`Dividir ${p} : ${n} per a saber el preu d'una`,[`Multiplicar ${p} × ${e}`,`Sumar ${p} + ${e}`,`Restar ${p} − ${n}`]),st:[`Primer necessitem el preu d'una llibreta: ${p} : ${n} = ${p/n} €.`,`Després: ${e} × ${p/n} = ${e*p/n} €.`]}}
  if(t===3){const a=R.i(2,9),b=R.i(2,9);
   return{q:`Joan diu: «Si multiplique un nombre per un altre, el resultat sempre és més gran que els dos». Quin exemple demostra que <b>no</b> sempre és cert?`,a:mc(R,`${a} × 1 = ${a}`,[`${a} × ${b} = ${a*b}`,`${a} + ${b} = ${a+b}`,`${b} × 10 = ${b*10}`]),st:[`Multiplicar per 1 deixa el nombre igual: ${a} × 1 = ${a}, que no és més gran que ${a}.`,'Un sol exemple que no es complix ja demostra que l\'afirmació és falsa.']}}
  if(t===4){const a=R.i(2,9);
   return{q:`Quin d'estos raonaments és correcte per a comparar <b>−${a}</b> i <b>−${a+3}</b>?`,a:mc(R,`−${a} és més gran perquè està més a la dreta en la recta`,[`−${a+3} és més gran perquè ${a+3} > ${a}`,`Són iguals perquè els dos són negatius`,`No es poden comparar dos negatius`]),st:[`En la recta numèrica, el de més a la dreta és el major.`,`−${a} està a la dreta de −${a+3} → <b>−${a} > −${a+3}</b>.`]}}
  const x=R.i(2,9),k=R.i(2,5),c=k*x+R.i(1,9);
  return{q:`Per a resoldre <b>${k}x + ${c-k*x} = ${c}</b>, Marta fa primer «${c} : ${k}». Té raó?`,a:mc(R,`No: primer cal restar ${c-k*x} als dos membres`,[`Sí: sempre es dividix primer`,`Sí: la x va amb el ${k}`]),st:[`Primer aïllem el terme amb x: ${k}x = ${c} − ${c-k*x} = ${k*x}.`,`Després dividim: x = ${k*x} : ${k} = <b>${x}</b>.`]}}});
})();
