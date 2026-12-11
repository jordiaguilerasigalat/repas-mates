// Generadors: àlgebra, estadística i probabilitat, i problemes de raonament.
(function(){const{add,fmt,F,mc}=M;const sg=M.sg;
const term=(c,first)=>{const a=Math.abs(c),s=c<0?'−':'+';return(first?(c<0?'−':''):` ${s} `)+(a===1?'':fmt(a))+'x'};
const cst=(c,first)=>c===0?'':first?fmt(c):(c<0?` − ${fmt(-c)}`:` + ${fmt(c)}`);

/* ----- àlgebra ----- */
add({id:'a_traduir',b:'Àlgebra',n:'Llenguatge algebraic',
 th:['Una <b>expressió algebraica</b> combina nombres i lletres: la lletra representa un nombre desconegut.','El doble d\'un nombre: 2x. El triple: 3x. La meitat: x/2. El següent: x + 1. L\'anterior: x − 1. El quadrat: x².','La suma d\'un nombre i el seu doble: x + 2x.'],
 g(R){const c=R.p([['El doble d\'un nombre més 5','2x + 5',['2(x + 5)','x + 10','5x + 2']],['La meitat d\'un nombre','x/2','2x;x − 2;x²'.split(';')],['El triple d\'un nombre menys 4','3x − 4',['3(x − 4)','4x − 3','x − 12']],['El quadrat d\'un nombre','x²',['2x','x + 2','x · 2']],['El següent d\'un nombre','x + 1',['x − 1','2x','x + 2']],['Un nombre més el seu doble','x + 2x',['2x + 2','x · 2x','x²']],['El doble de la suma d\'un nombre i 3','2(x + 3)',['2x + 3','x + 6','3(x + 2)']],['La quarta part d\'un nombre menys 1','x/4 − 1',['(x − 1)/4','4x − 1','x − 4']],['L\'edat d\'algú d\'ací a 5 anys','x + 5',['x − 5','5x','x/5']]]);
  return{q:`Com s'escriu en llenguatge algebraic? <i>«${c[0]}»</i>`,a:mc(R,c[1],c[2]),st:[`«${c[0]}» → <b>${c[1]}</b>`]}}});

add({id:'a_valor',b:'Àlgebra',n:'Valor numèric d\'una expressió',
 th:['Per a calcular el valor numèric, substituïx la lletra pel nombre i fes les operacions.','Posa els negatius entre parèntesis: si x = −2, 3x² = 3 · (−2)² = 12.'],
 g(R){const a=R.ni(-5,6),b=R.ni(-9,9),c=R.ni(-4,4),x=R.ni(-4,5),sq=R.ch(.4);
  const v=sq?a*x*x+b*x+c:a*x+b;const ex=sq?`${a===1?'':a===-1?'−':fmt(a)}x²${term(b)}${cst(c)}`:`${term(a,true)}${cst(b)}`;
  return{q:`Calcula el valor de <b>${ex}</b> per a x = ${fmt(x)}`,a:{t:'num',v},st:[`Substituïm x per ${sg(x)}:`,sq?`${fmt(a)} · ${sg(x)}² + ${sg(b)} · ${sg(x)} + ${sg(c)} = ${fmt(a*x*x)} + ${sg(b*x)} + ${sg(c)}`:`${fmt(a)} · ${sg(x)} + ${sg(b)} = ${fmt(a*x)} + ${sg(b)}`,`= <b>${fmt(v)}</b>`]}}});

add({id:'a_monomis',b:'Àlgebra',n:'Monomis i polinomis',
 th:['Un <b>monomi</b> té coeficient (nombre) i part literal (lletres): en −5x², el coeficient és −5 i la part literal x².','Monomis <b>semblants</b> tenen la mateixa part literal i es poden sumar: 3x + 5x = 8x.','No semblants no es poden ajuntar: 3x + 2 es queda així.','Multiplicar monomis: coeficients per coeficients i se sumen exponents: 2x · 3x² = 6x³.'],
 g(R){const k=R.i(0,2);
  if(k===0){const a=R.ni(-9,9),b=R.ni(-9,9),c=R.ni(-9,9),d=R.ni(-9,9);return{q:`Reduïx: <b>${term(a,true)}${cst(c)}${term(b)}${cst(d)}</b> = □x + □`,a:{t:'multi',f:[{l:'Coeficient de x',v:a+b},{l:'Terme independent',v:c+d}]},st:[`Agrupem les x: ${fmt(a)} + ${sg(b)} = ${fmt(a+b)}`,`Agrupem els nombres: ${fmt(c)} + ${sg(d)} = ${fmt(c+d)}`,`Resultat: <b>${term(a+b,true)}${cst(c+d)}</b>`]}}
  if(k===1){const a=R.ni(-6,6),b=R.ni(-6,6),m=R.i(1,3),n=R.i(1,3);const p=e=>e===1?'x':`x<sup>${e}</sup>`;return{q:`Multiplica: (${fmt(a)}${p(m)}) · (${fmt(b)}${p(n)}) = □ x<sup>□</sup>`,a:{t:'multi',f:[{l:'Coeficient',v:a*b},{l:'Exponent',v:m+n}]},st:[`Coeficients: ${fmt(a)} · ${sg(b)} = ${fmt(a*b)}`,`Exponents: ${m} + ${n} = ${m+n}`,`<b>${fmt(a*b)}x<sup>${m+n}</sup></b>`]}}
  const a=[R.ni(-5,5),R.ni(-5,5),R.ni(-9,9)],b=[R.ni(-5,5),R.ni(-5,5),R.ni(-9,9)];const P=c=>`${fmt(c[0])}x² ${c[1]<0?'−':'+'} ${fmt(Math.abs(c[1]))}x ${c[2]<0?'−':'+'} ${fmt(Math.abs(c[2]))}`;
  return{q:`Suma els polinomis: (${P(a)}) + (${P(b)}) = □x² + □x + □`,a:{t:'multi',f:[{l:'x²',v:a[0]+b[0]},{l:'x',v:a[1]+b[1]},{l:'Nombre',v:a[2]+b[2]}]},st:[`Sumem els termes semblants: x²: ${fmt(a[0])} + ${sg(b[0])} = ${fmt(a[0]+b[0])}; x: ${fmt(a[1])} + ${sg(b[1])} = ${fmt(a[1]+b[1])}; nombres: ${fmt(a[2])} + ${sg(b[2])} = ${fmt(a[2]+b[2])}`]}}});

add({id:'a_eq',b:'Àlgebra',n:'Equacions de primer grau',
 th:['Una equació és una igualtat amb una incògnita. Resoldre-la és trobar el valor que la fa certa.','Passos: 1) lleva parèntesis, 2) lleva denominadors (multiplica pel mcm), 3) x a un costat i nombres a l\'altre (el que suma passa restant, el que multiplica passa dividint), 4) aïlla x.','Comprova sempre substituint la solució.'],
 g(R,L){const x=R.ni(-9,9),k=L==='M'||R.d===1?0:R.d===2?R.i(0,2):R.i(1,3);
  if(k===0){const a=R.ni(2,9),b=R.ni(-15,15),c=a*x+b;return{q:`Resol: <b>${fmt(a)}x${cst(b)} = ${fmt(c)}</b>`,a:{t:'num',v:x},st:[`Passem ${fmt(b)} a l'altre costat: ${fmt(a)}x = ${fmt(c)} ${b<0?'+ '+fmt(-b):'− '+fmt(b)} = ${fmt(c-b)}`,`x = ${fmt(c-b)} : ${fmt(a)} = <b>${fmt(x)}</b>`]}}
  if(k===1){let a,c;do{a=R.ni(-6,8);c=R.ni(-6,8)}while(a===c);const b=R.ni(-12,12),d=a*x+b-c*x;return{q:`Resol: <b>${term(a,true)}${cst(b)} = ${term(c,true)}${cst(d)}</b>`,a:{t:'num',v:x},st:[`x a l'esquerra, nombres a la dreta: ${term(a,true)} ${c<0?'+':'−'} ${fmt(Math.abs(c))}x = ${fmt(d)} ${b<0?'+':'−'} ${fmt(Math.abs(b))}`,`${term(a-c,true)} = ${fmt(d-b)}`,`x = ${fmt(d-b)} : ${sg(a-c)} = <b>${fmt(x)}</b>`]}}
  if(k===2){const a=R.i(2,5),b=R.ni(-6,6),c=R.ni(-8,8),r=a*(x+b)+c;return{q:`Resol: <b>${a}(x${cst(b)})${cst(c)} = ${fmt(r)}</b>`,a:{t:'num',v:x},st:[`Llevem el parèntesi: ${a}x${cst(a*b)}${cst(c)} = ${fmt(r)}`,`${a}x = ${fmt(r)} ${a*b+c<0?'+ '+fmt(-(a*b+c)):'− '+fmt(a*b+c)} = ${fmt(r-a*b-c)}`,`x = <b>${fmt(x)}</b>`]}}
  const d=R.p([2,3,4,5]),xx=d*R.ni(-5,5),b=R.ni(-6,6),c=xx/d+b;
  return{q:`Resol: <b>${F('x',d)}${cst(b)} = ${fmt(c)}</b>`,a:{t:'num',v:xx},st:[`Multipliquem tot per ${d}: x${cst(b*d)} = ${fmt(c*d)}`,`x = ${fmt(c*d)} ${b*d<0?'+ '+fmt(-b*d):'− '+fmt(b*d)} = <b>${fmt(xx)}</b>`]}}});

add({id:'a_sol',b:'Àlgebra',n:'És solució?',
 th:['Un nombre és solució d\'una equació si, en substituir-lo, els dos membres donen el mateix.','Equacions equivalents: tenen la mateixa solució.'],
 g(R){const x=R.ni(-6,6),a=R.ni(-5,6),b=R.ni(-9,9),c=a*x+b,t=R.ch(.5)?x:x+R.p([-2,-1,1,2]);const l=a*t+b;
  return{q:`És <b>x = ${fmt(t)}</b> solució de <b>${term(a,true)}${cst(b)} = ${fmt(c)}</b>?`,a:M.yn(R,t===x),st:[`Substituïm: ${fmt(a)} · ${sg(t)}${cst(b)} = ${fmt(l)}`,l===c?`${fmt(l)} = ${fmt(c)} → <b>sí</b> és solució.`:`${fmt(l)} ≠ ${fmt(c)} → <b>no</b> és solució.`]}}});

/* ----- estadística i probabilitat ----- */
const NOMS=['Pau','Laia','Joan','Aina','Vicent','Neus','Àlex','Carla','Hugo','Martina','Biel','Noa'];
add({id:'e_mitjana',b:'Estadística',n:'Mitjana, moda, mediana i rang',
 th:['<b>Mitjana</b>: suma totes les dades i dividix entre quantes n\'hi ha.','<b>Moda</b>: la dada que més es repetix.','<b>Mediana</b>: la del mig, després d\'ordenar-les (si n\'hi ha dos al mig, la mitjana de les dos).','<b>Rang</b>: la més gran menys la més menuda.'],
 g(R,L){const k=R.i(0,L==='M'?1:3),n=R.d===1?R.i(3,5):R.d===3?R.i(8,11):R.i(5,8);let d;
  if(k===0){d=Array.from({length:n},()=>R.i(2,10));const s=d.reduce((a,b)=>a+b,0);const rem=s%n;if(rem){let k=n-rem,i=0;while(k>0){if(d[i%n]<10){d[i%n]++;k--}i++}}const S=d.reduce((a,b)=>a+b,0);
   return{q:`Notes d'un examen: <b>${d.join(', ')}</b>. Quina és la <b>mitjana</b>?`,a:{t:'num',v:S/n},st:[`Suma: ${d.join(' + ')} = ${S}`,`${S} : ${n} = <b>${fmt(S/n)}</b>`]}}
  if(k===1){const m=R.i(0,4);d=R.sh([m,m,m,...Array.from({length:Math.max(3,n-3)},()=>R.i(0,4))]);const cnt={};d.forEach(v=>cnt[v]=(cnt[v]||0)+1);const mx=Math.max(...Object.values(cnt));const modes=Object.keys(cnt).filter(k=>cnt[k]===mx);if(modes.length>1)return this.g(R,L);
   return{q:`Germans que tenen els alumnes de classe: <b>${d.join(', ')}</b>. Quina és la <b>moda</b>?`,a:{t:'num',v:+modes[0]},st:[`Comptem quantes vegades apareix cada dada: ${Object.keys(cnt).map(k=>`${k}→${cnt[k]}`).join(', ')}`,`La que més es repetix: <b>${modes[0]}</b>`]}}
  if(k===2){d=Array.from({length:n%2?n:n+1},()=>R.i(1,30));const o=d.slice().sort((a,b)=>a-b),md=o[(o.length-1)/2];
   return{q:`Calcula la <b>mediana</b> de: ${d.join(', ')}`,a:{t:'num',v:md},st:[`Ordenem: ${o.join(', ')}`,`La del mig (posició ${(o.length+1)/2}): <b>${md}</b>`]}}
  d=Array.from({length:n},()=>R.i(1,40));return{q:`Calcula el <b>rang</b> de: ${d.join(', ')}`,a:{t:'num',v:Math.max(...d)-Math.min(...d)},st:[`Major: ${Math.max(...d)}; menor: ${Math.min(...d)}`,`Rang = ${Math.max(...d)} − ${Math.min(...d)} = <b>${Math.max(...d)-Math.min(...d)}</b>`]}}});

add({id:'e_freq',b:'Estadística',n:'Freqüències',
 th:['<b>Freqüència absoluta</b>: quantes vegades apareix una dada.','<b>Freqüència relativa</b>: freqüència absoluta dividida entre el total de dades (es pot posar en fracció, decimal o %).','La suma de totes les freqüències relatives és 1.'],
 g(R){const cats=R.sh(['futbol','bàsquet','natació','tenis','handbol','pilota valenciana']).slice(0,4),f=cats.map(()=>R.i(1,9));const T=f.reduce((a,b)=>a+b,0),i=R.i(0,3);
  const tb=`<table class="tb"><tr><th>Esport</th>${cats.map(c=>`<td>${c}</td>`).join('')}</tr><tr><th>Alumnes</th>${f.map(v=>`<td>${v}</td>`).join('')}</tr></table>`;
  if(R.ch(.5))return{q:`Esport preferit dels alumnes d'una classe:${tb}Quants alumnes hi ha en total?`,a:{t:'num',v:T},st:[`Sumem les freqüències absolutes: ${f.join(' + ')} = <b>${T}</b>`]};
  return{q:`Esport preferit dels alumnes d'una classe:${tb}Quina és la <b>freqüència relativa</b> de <b>${cats[i]}</b>? (en fracció)`,a:{t:'frac',n:f[i],d:T},st:[`Total: ${T} alumnes.`,`fr = ${f[i]} : ${T} = <b>${F(f[i],T)}</b>${M.gcd(f[i],T)>1?' = '+F(...M.simp(f[i],T)):''}`]}}});

add({id:'e_grafic',b:'Estadística',n:'Llegir gràfics',
 th:['<b>Gràfic de barres</b>: l\'altura de cada barra és la quantitat.','<b>Gràfic lineal</b>: mostra com canvia una dada (per exemple, amb el temps).','<b>Gràfic de sectors</b>: cada tros és una part del total (el cercle sencer és el 100 %).','Llig bé el títol, els eixos i la graduació (de quant en quant va).'],
 g(R,L){const k=R.i(0,2);
  if(k===0){const labs=R.sh(['pomes','peres','plàtans','taronges','raïm','maduixes']).slice(0,R.i(4,5)),vals=labs.map(()=>R.i(1,12)*2);let[i,j]=R.sh([...labs.keys()]).slice(0,2);if(L==='M'&&vals[i]<vals[j])[i,j]=[j,i];const t=R.i(0,1);
   if(t===0)return{q:`Fruita venuda en una fruiteria (kg). Quants kg més de <b>${labs[i]}</b> que de <b>${labs[j]}</b>?${vals[i]<vals[j]?' (si n\'hi ha menys, posa-ho en negatiu)':''}`,fig:M.bars(labs,vals),a:{t:'num',v:vals[i]-vals[j]},st:[`${labs[i]}: ${vals[i]} kg; ${labs[j]}: ${vals[j]} kg`,`${vals[i]} − ${vals[j]} = <b>${fmt(vals[i]-vals[j])}</b>`]};
   return{q:'Fruita venuda en una fruiteria (kg). Quants kg s\'han venut en total?',fig:M.bars(labs,vals),a:{t:'num',v:vals.reduce((a,b)=>a+b,0),u:'kg'},u:'kg',st:[`Llegim cada barra: ${vals.join(' + ')}`,`= <b>${vals.reduce((a,b)=>a+b,0)} kg</b>`]}}
  if(k===1){const labs=['dl','dt','dc','dj','dv','ds','dg'],vals=labs.map(()=>R.i(10,30));const mx=Math.max(...vals),i=vals.indexOf(mx);
   return{q:'Temperatura màxima (°C) cada dia de la setmana. Quina diferència hi ha entre el dia més calent i el més fred?',fig:M.lineG(labs,vals),a:{t:'num',v:mx-Math.min(...vals),u:'°C'},u:'°C',st:[`Màxima: ${mx} °C (${labs[i]}); mínima: ${Math.min(...vals)} °C`,`${mx} − ${Math.min(...vals)} = <b>${mx-Math.min(...vals)} °C</b>`]}}
  const pc=R.p([[50,25,25],[50,25,12.5,12.5],[25,25,50]]),labs=R.sh(['autobús','a peu','cotxe','bici']).slice(0,pc.length),N=R.i(2,10)*8,i=R.i(0,pc.length-1);
  return{q:`Com van a l'escola els <b>${N}</b> alumnes d'un col·legi. Quants hi van ${labs[i]==='a peu'?'':'en '}<b>${labs[i]}</b>?`,fig:M.sectors(labs,pc),a:{t:'num',v:N*pc[i]/100},st:[`El sector de ${labs[i]} és ${pc[i]===50?'la meitat':pc[i]===25?'la quarta part':'la huitena part'} del cercle (${fmt(pc[i])} %).`,`${fmt(pc[i])} % de ${N} = <b>${fmt(N*pc[i]/100)}</b>`]}}});

add({id:'e_prob',b:'Probabilitat',n:'Probabilitat',
 th:['Un experiment és <b>aleatori</b> si no podem saber el resultat abans.','Succés <b>segur</b> (sempre passa), <b>impossible</b> (mai), <b>possible</b>.','<b>Regla de Laplace</b>: probabilitat = casos favorables / casos possibles. Va de 0 (impossible) a 1 (segur).'],
 g(R,L){const r=R.i(1,8),b=R.i(1,8),v=R.i(1,6),T=r+b+v;const k=L==='M'?R.i(0,1):R.i(0,2);const bag=`<b>${r}</b> ${r===1?'bola roja':'boles roges'}, <b>${b}</b> ${b===1?'blava':'blaves'} i <b>${v}</b> ${v===1?'verda':'verdes'}`;
  if(k===0){const opts=[['roja',r],['blava',b],['verda',v]];const mx=opts.reduce((a,c)=>c[1]>a[1]?c:a);if(opts.filter(o=>o[1]===mx[1]).length>1)return this.g(R,L);
   return{q:`En una bossa hi ha ${bag}. Quin color és <b>més probable</b> traure?`,a:{t:'mc',o:['roja','blava','verda'],i:['roja','blava','verda'].indexOf(mx[0])},st:[`Hi ha més boles de color ${mx[0]} (${mx[1]}).`,`És més probable traure-la <b>${mx[0]}</b>.`]}}
  if(k===1){const c=R.p([['roja',r],['blava',b]]);return{q:`En una bossa hi ha ${bag}. Quina és la probabilitat de traure una bola <b>${c[0]}</b>?`,a:{t:'frac',n:c[1],d:T},st:[`Casos favorables: ${c[1]}. Casos possibles: ${T}.`,`P = <b>${F(c[1],T)}</b>`]}}
  const d=R.p([['un nombre parell',3],['un múltiple de 3',2],['un nombre major que 4',2],['un 6',1],['un nombre primer',3],['un nombre menor que 5',4]]);
  return{q:`Llancem un dau de 6 cares. Quina és la probabilitat de traure <b>${d[0]}</b>?`,a:{t:'frac',n:d[1],d:6},st:[`Casos possibles: 6. Favorables: ${d[1]}.`,`P = ${F(d[1],6)}${M.gcd(d[1],6)>1?' = '+F(...M.simp(d[1],6)):''}`]}}});

/* ----- problemes de raonament (diversos passos) ----- */
const N=R=>R.p(NOMS);
add({id:'pr_compra',b:'Problemes',n:'Problemes de compres',
 th:['Llig dos vegades l\'enunciat i subratlla les dades.','Pregunta\'t: què em demanen? Quines operacions necessite i en quin ordre?','Resol pas a pas i comprova que el resultat té sentit.'],
 g(R){const n=N(R),a=R.i(2,6),pa=R.i(2,9)+R.p([0,.5,.25,.75]),b=R.i(1,4),pb=R.i(3,15)+R.p([0,.5]),bill=R.p([20,50,100]);const t0=M.rnd(a*pa+b*pb),dc=R.d===3?R.p([10,20,25]):0,tot=M.rnd(t0*(100-dc)/100);if(tot>=bill||Math.round(tot*100)!==tot*100)return this.g(R);
  return{q:`${n} compra <b>${a} llibretes</b> a <b>${fmt(pa,2)} €</b> cada una i <b>${b} ${b>1?'estoigs':'estoig'}</b> a <b>${fmt(pb,2)} €</b>.${dc?` La botiga li fa un <b>${dc} % de descompte</b> en el total.`:''} Paga amb un bitllet de <b>${bill} €</b>. Quant li tornen?`,a:{t:'num',v:M.rnd(bill-tot),tol:.001,u:'€'},u:'€',st:[`Llibretes: ${a} × ${fmt(pa,2)} = ${fmt(a*pa,2)} €`,`Estoigs: ${b} × ${fmt(pb,2)} = ${fmt(b*pb,2)} €`,`Total: ${fmt(t0,2)} €`,...(dc?[`Descompte: ${dc} % de ${fmt(t0,2)} = ${fmt(M.rnd(t0*dc/100),2)} € → paga ${fmt(tot,2)} €`]:[]),`Canvi: ${bill} − ${fmt(tot,2)} = <b>${fmt(bill-tot,2)} €</b>`]}}});

add({id:'pr_repartir',b:'Problemes',n:'Problemes de repartir',
 th:['Repartir en parts iguals és dividir.','Compte amb el residu: si sobren coses i totes han de cabre, cal una caixa (o un autobús…) més!'],
 g(R){const k=R.i(0,1);
  if(k===0){const c=R.p([24,36,48,55,60]),q=R.i(4,12),r=R.i(1,c-1),t=c*q+r;return{q:`Una excursió de <b>${fmt(t)}</b> persones. Cada autobús porta <b>${c}</b> persones. Quants autobusos calen com a mínim?`,a:{t:'num',v:q+1},st:[`${fmt(t)} : ${c} = ${q} i sobren ${r}.`,`Les ${r} persones que sobren necessiten un altre autobús: ${q} + 1 = <b>${q+1}</b>.`]}}
  const p=R.i(3,8),c=R.i(6,24),tot=p*c,g=R.i(2,4);return{q:`Una mestra té <b>${tot}</b> retoladors i els repartix en <b>${p}</b> grups iguals. Cada grup els repartix entre <b>${g}</b> alumnes${c%g?' i els que sobren els torna':''}. Quants retoladors té cada alumne?`,a:{t:'num',v:Math.floor(c/g)},st:[`Cada grup: ${tot} : ${p} = ${c}`,`Cada alumne: ${c} : ${g} = ${Math.floor(c/g)}${c%g?` i en sobren ${c%g}`:''} → <b>${Math.floor(c/g)}</b>`]}}});

add({id:'pr_fraccio',b:'Problemes',n:'Problemes de fraccions',
 th:['«Els 2/5 de…» → dividix entre 5 i multiplica per 2.','«La resta» → el total menys el que ja s\'ha gastat (o 1 − la fracció).','Si hi ha dos fraccions seguides, la segona sol ser «de la resta»: fes-ho pas a pas.'],
 g(R,L){const d=R.i(3,8),n=R.i(1,d-1),d2=R.p([2,3,4]),u=R.i(2,10),T=d*d2*u,g1=T/d*n,rest=T-g1,g2=rest/d2;const nm=N(R);
  if(L==='M'||R.ch(.4))return{q:`${nm} té <b>${fmt(T)} cromos</b>. En regala ${F(n,d)} al seu cosí. Quants cromos li queden?`,a:{t:'num',v:rest},st:[`${F(n,d)} de ${fmt(T)}: ${fmt(T)} : ${d} × ${n} = ${fmt(g1)}`,`Li queden: ${fmt(T)} − ${fmt(g1)} = <b>${fmt(rest)}</b>`]};
  return{q:`${nm} té <b>${fmt(T)} €</b>. Gasta ${F(n,d)} en un regal i ${F(1,d2)} del que li queda en un llibre. Quants diners li queden?`,a:{t:'num',v:rest-g2,u:'€'},u:'€',st:[`Regal: ${fmt(T)} : ${d} × ${n} = ${fmt(g1)} €`,`Li queden ${fmt(rest)} €. Llibre: ${F(1,d2)} de ${fmt(rest)} = ${fmt(g2)} €`,`Al final: ${fmt(rest)} − ${fmt(g2)} = <b>${fmt(rest-g2)} €</b>`]}}});

add({id:'pr_mesura',b:'Problemes',n:'Problemes de mesura',
 th:['Abans d\'operar, passa totes les dades a la <b>mateixa unitat</b>.','Mira en quina unitat et demanen la solució.'],
 g(R){const k=R.i(0,2);
  if(k===0){const l=R.i(2,6),v=R.p([25,33,50]),n=R.i(2,4);const tot=l*1000,used=n*v*10*R.i(1,4);if(used>=tot)return this.g(R);return{q:`Una garrafa té <b>${l} l</b> d'aigua. Omplim ${n} gots de <b>${v} cl</b>, ${used/(n*v*10)} vegades cada un. Quants <b>ml</b> queden a la garrafa?`,a:{t:'num',v:tot-used,u:'ml'},u:'ml',st:[`${l} l = ${fmt(tot)} ml; ${v} cl = ${v*10} ml`,`Gastem ${n} × ${v*10} × ${used/(n*v*10)} = ${fmt(used)} ml`,`Queden ${fmt(tot)} − ${fmt(used)} = <b>${fmt(tot-used)} ml</b>`]}}
  if(k===1){const km=R.i(1,4),m=R.i(100,900),d=R.i(5,25);return{q:`Una ruta fa <b>${km} km ${m} m</b>. Ja hem caminat <b>${d} hm</b>. Quants metres falten?`,a:{t:'num',v:km*1000+m-d*100,u:'m'},u:'m',st:[`Ruta: ${fmt(km*1000+m)} m. Caminat: ${d} hm = ${fmt(d*100)} m`,`Falten: ${fmt(km*1000+m)} − ${fmt(d*100)} = <b>${fmt(km*1000+m-d*100)} m</b>`]}}
  const p=R.i(2,8)*50,n=R.i(3,12);return{q:`Una caixa de galetes pesa <b>${p} g</b>. Quants <b>kg</b> pesen ${n} caixes?`,a:{t:'num',v:p*n/1000,u:'kg'},u:'kg',st:[`${n} × ${p} = ${fmt(p*n)} g`,`${fmt(p*n)} g : 1.000 = <b>${fmt(p*n/1000)} kg</b>`]}}});

add({id:'pr_area',b:'Problemes',n:'Problemes d\'àrees',
 th:['Fes un dibuix de la situació amb les mesures.','Rajoles, gespa, pintura → àrea. Tanca, sòcol, cinta → perímetre.'],
 g(R){const a=R.i(3,9),b=R.i(3,7),k=R.i(0,1);
  if(k===0){const pr=R.i(5,25);return{q:`Volem posar gespa en un jardí rectangular de <b>${a} m × ${b} m</b>. Cada m² costa <b>${pr} €</b>. Quant costarà?`,a:{t:'num',v:a*b*pr,u:'€'},u:'€',st:[`Àrea: ${a} × ${b} = ${a*b} m²`,`Preu: ${a*b} × ${pr} = <b>${fmt(a*b*pr)} €</b>`]}}
  const p=R.i(1,3);return{q:`Volem envoltar amb una tanca un camp de <b>${a*10} m × ${b*10} m</b>, deixant una porta de <b>${p} m</b>. Quants metres de tanca calen?`,a:{t:'num',v:2*(a+b)*10-p,u:'m'},u:'m',st:[`Perímetre: 2 × ${a*10} + 2 × ${b*10} = ${2*(a+b)*10} m`,`Sense la porta: ${2*(a+b)*10} − ${p} = <b>${2*(a+b)*10-p} m</b>`]}}});

add({id:'pr_mcmmcd',b:'Problemes',n:'Problemes de mcm i mcd',
 th:['<b>mcm</b>: quan coincidiran coses que es repetixen (autobusos, alarmes, voltes…).','<b>mcd</b>: repartir o tallar en parts iguals <b>el més grans possible</b>, sense que sobre res.'],
 g(R){if(R.ch(.5)){let a,b;do{a=R.p([6,8,10,12,15,18,20]);b=R.p([8,9,12,14,16,20,24,30])}while(a===b||M.lcm(a,b)>120);const l=M.lcm(a,b);
   return{q:`Un autobús passa cada <b>${a} minuts</b> i un altre cada <b>${b} minuts</b>. Si ara han coincidit, d'ací a quants minuts tornaran a coincidir?`,a:{t:'num',v:l,u:'min'},u:'min',st:['Busquem el primer múltiple comú → <b>mcm</b>.',`${a} = ${M.fstr(a)}; ${b} = ${M.fstr(b)}`,`mcm = <b>${l} minuts</b>`]}}
  const g=R.p([4,5,6,8,10,12,15]);let x,y;do{x=R.i(2,9);y=R.i(2,9)}while(M.gcd(x,y)!==1||x===y);
  return{q:`Tenim dos cordes de <b>${g*x} m</b> i <b>${g*y} m</b>. Volem tallar-les en trossos iguals, el més llargs possible, sense que sobre res. Quant farà cada tros?`,a:{t:'num',v:g,u:'m'},u:'m',st:['Trossos iguals el més grans possible → <b>mcd</b>.',`${g*x} = ${M.fstr(g*x)}; ${g*y} = ${M.fstr(g*y)}`,`mcd = <b>${g} m</b> (n'eixiran ${x} + ${y} = ${x+y} trossos)`]}}});

add({id:'pr_percent',b:'Problemes',n:'Problemes de percentatges',
 th:['Descompte del 15 % → pagues el 85 %.','Si et donen el preu rebaixat i vols el preu original: preu final : 0,85.','IVA del 21 %: preu × 1,21.'],
 g(R){const k=R.i(0,2);
  if(k===0){const p=R.p([10,15,20,25,30]),P=R.i(2,30)*20,v=P*(100-p)/100;return{q:`En rebaixes, uns pantalons tenen un ${p} % de descompte i ara costen <b>${fmt(v)} €</b>. Quant costaven abans?`,a:{t:'num',v:P,u:'€'},u:'€',st:[`Amb un descompte del ${p} % paguem el ${100-p} %.`,`${100-p} % del preu = ${fmt(v)} → preu = ${fmt(v)} : ${fmt((100-p)/100)} = <b>${fmt(P)} €</b>`]}}
  if(k===1){const T=R.i(2,12)*25,p=R.p([12,16,20,24,28,36,40,44]);const v=T*p/100;return{q:`En un institut de <b>${T}</b> alumnes, el ${p} % va a l'escola amb bici. Quants alumnes <b>no</b> hi van amb bici?`,a:{t:'num',v:T-v},st:[`${p} % de ${T} = ${fmt(v)} alumnes amb bici`,`${T} − ${fmt(v)} = <b>${fmt(T-v)}</b>`]}}
  const a=R.i(2,20)*10,b=a+R.p([5,10,15,20,25,30])*a/100;return{q:`Un videojoc costava <b>${fmt(a)} €</b> i ara costa <b>${fmt(b)} €</b>. Quin percentatge ha pujat?`,a:{t:'num',v:(b-a)/a*100,u:'%'},u:'%',st:[`Ha pujat ${fmt(b-a)} €.`,`${fmt(b-a)} : ${fmt(a)} = ${fmt((b-a)/a)} → <b>${fmt((b-a)/a*100)} %</b>`]}}});

add({id:'pr_equacio',b:'Problemes',n:'Problemes amb equacions',
 th:['1) Tria què és x (la incògnita). 2) Escriu l\'equació amb les dades. 3) Resol-la. 4) Comprova que té sentit.'],
 g(R){const k=R.i(0,2);
  if(k===0){const x=R.i(5,40),s=3*x+3;return{q:`La suma de tres nombres consecutius és <b>${s}</b>. Quin és el més menut?`,a:{t:'num',v:x},st:[`x + (x + 1) + (x + 2) = ${s}`,`3x + 3 = ${s} → 3x = ${s-3} → x = <b>${x}</b>`]}}
  if(k===1){const x=R.i(8,14),k2=R.i(3,5),e=k2*x;const n=N(R);return{q:`La mare de ${n} té ${k2} vegades l'edat de ${n}. Entre les dos edats sumen <b>${x+e}</b> anys. Quants anys té ${n}?`,a:{t:'num',v:x,u:'anys'},u:'anys',st:[`Edat de ${n}: x. Mare: ${k2}x.`,`x + ${k2}x = ${x+e} → ${k2+1}x = ${x+e} → x = <b>${x}</b>`]}}
  const x=R.i(3,20),P=6*x;return{q:`Un rectangle fa de llarg el <b>doble</b> que d'ample. El seu perímetre és <b>${P} cm</b>. Quant fa d'ample?`,a:{t:'num',v:x,u:'cm'},u:'cm',st:[`Ample: x. Llarg: 2x.`,`Perímetre: x + 2x + x + 2x = 6x = ${P}`,`x = ${P} : 6 = <b>${x} cm</b>`]}}});

add({id:'pr_prop',b:'Problemes',n:'Problemes de proporcionalitat',
 th:['Comprova que les magnituds són directament proporcionals (el doble → el doble).','Reduïx a la unitat o fes una regla de tres.'],
 g(R){const k=R.i(0,1);
  if(k===0){const p=R.i(2,6),g=p*R.p([25,40,50,60,75,100]),P=R.i(p+1,12);return{q:`Una recepta per a <b>${p} persones</b> porta <b>${g} g</b> de farina. Quanta farina caldrà per a <b>${P} persones</b>?`,a:{t:'num',v:M.rnd(g*P/p),tol:.01,u:'g'},u:'g',st:[`Per persona: ${g} : ${p} = ${fmt(g/p)} g`,`Per a ${P}: ${fmt(g/p)} × ${P} = <b>${fmt(M.rnd(g*P/p))} g</b>`]}}
  const e=R.p([100,200,500,1000]),c=R.i(2,15),km=c*e/1000;return{q:`En un plànol a escala <b>1:${fmt(e*100)}</b>, dos pobles estan a <b>${c} cm</b>. Quina és la distància real en <b>km</b>?`,a:{t:'num',v:km,u:'km'},u:'km',st:[`1 cm del plànol = ${fmt(e*100)} cm reals.`,`${c} × ${fmt(e*100)} = ${fmt(c*e*100)} cm = <b>${fmt(km)} km</b>`]}}});
})();
