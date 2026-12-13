// 3a auditoria: test amb errades típiques, marca totes les correctes, problemes guiats, dades que sobren o falten,
// relacionar, recta numèrica, gràfics de barres, rellotge i calendari, cossos, construccions, patrons i enunciats.
(function(){const{add,fmt,F}=M;const mc=M.mc,sg=M.sg,gcd=M.gcd,lcm=M.lcm;
const NM=['Marta','Pau','Laia','Biel','Noa','Joan','Aina','Hugo','Carla','Vicent','Neus','Àlex'];const nm=R=>R.p(NM);
const eur=v=>fmt(v,Number.isInteger(v)?0:2)+' €';
const sel=(R,items)=>{const o=R.sh(items);return{t:'sel',o:o.map(x=>x[0]),ok:o.map((x,i)=>x[1]?i:-1).filter(i=>i>=0),ans:o.map((x,i)=>x[1]?i:-1).filter(i=>i>=0)}};
const match=(R,pairs)=>{const r=R.sh(pairs.map((p,i)=>i));return{t:'match',l:pairs.map(p=>p[0]),r:r.map(i=>pairs[i][1]),want:pairs.map((p,i)=>r.indexOf(i)),ans:pairs.map((p,i)=>r.indexOf(i))}};
const multi=fs=>({t:'multi',f:fs.map(([l,v,tol])=>({l,v,tol}))});

/* ================= 3. test amb errades típiques ================= */
add({id:'x_combmc',b:'Operacions',n:'Ordre de les operacions (test)',
 th:['Primer parèntesis, després multiplicacions i divisions, i al final sumes i restes.'],
 g(R,L){const a=R.i(2,R.d===3?40:15),b=R.i(2,9),c=R.i(2,9),t=R.d===1?0:R.i(0,1);
  if(t===0){const ok=a+b*c;return{q:`Quant val <b>${a} + ${b} × ${c}</b>?`,a:mc(R,ok,[[(a+b)*c,`Has fet primer la suma (${a} + ${b} = ${a+b}). La multiplicació va abans!`],[a+b+c,'Has sumat tots els nombres: el × és una multiplicació.'],[a*b+c,'Has multiplicat el número equivocat: és '+b+' × '+c+'.']]),st:[`Primer la multiplicació: ${b} × ${c} = ${b*c}`,`Després la suma: ${a} + ${b*c} = <b>${ok}</b>`]}}
  const d=R.i(2,6),ok=a*d-b*c;if(ok<0)return this.g(R,L);
  return{q:`Quant val <b>${a} × ${d} − ${b} × ${c}</b>?`,a:mc(R,ok,[[(a*d-b)*c,`Has restat abans de multiplicar: primer les dos multiplicacions.`],[a*(d-b)*c,'Has fet la resta del mig primer: no hi ha parèntesis.'],[a*d+b*c,'És una resta, no una suma.']]),st:[`Multiplicacions: ${a} × ${d} = ${a*d}; ${b} × ${c} = ${b*c}`,`Resta: ${a*d} − ${b*c} = <b>${ok}</b>`]}}});

add({id:'x_fsummc',b:'Fraccions',n:'Suma de fraccions (test)',
 th:['Només se sumen els numeradors quan el denominador és el mateix. Si són diferents, primer reduïx a denominador comú.'],
 g(R,L){const same=R.d===1||L==='M';let b,d,a,c;if(same){b=d=R.i(3,12);a=R.i(1,b-1);c=R.i(1,b-a)}else{do{b=R.i(2,8);d=R.i(2,9)}while(b===d);a=R.i(1,b-1);c=R.i(1,d-1)}
  const m=same?b:lcm(b,d),N=a*m/b+c*m/d,[sn,sd]=M.simp(N,m);const ok=F(sn,sd);
  const w=[[F(a+c,b+d),'Has sumat també els denominadors. Els denominadors no se sumen!'],[F(a*c,b*d),'Has multiplicat: això és el producte, no la suma.']];if(!same)w.push([F(a+c,m),`Has posat el denominador comú (${m}) però has sumat els numeradors sense transformar-los.`]);else w.push([F(a+c,2*b),'El denominador es queda igual: no el dobles.']);
  return{q:`Quant val ${F(a,b)} + ${F(c,d)}?`,a:mc(R,ok,w),st:same?[`Mateix denominador: ${a} + ${c} = ${a+c} → ${F(a+c,b)}`,...(sn!==N?[`Simplificant: <b>${ok}</b>`]:[])]:[`mcm(${b}, ${d}) = ${m}`,`${F(a*m/b,m)} + ${F(c*m/d,m)} = ${F(N,m)}`,...(sn!==N?[`Simplificant: <b>${ok}</b>`]:[])]}}});

add({id:'x_mcdmcm',b:'Divisibilitat',n:'mcd i mcm sense confondre\'ls (test)',
 th:['<b>mcd</b>: el divisor comú més <b>gran</b> (sempre ≤ que els nombres).','<b>mcm</b>: el múltiple comú més <b>menut</b> (sempre ≥ que els nombres).'],
 g(R){let a,b;do{const g0=R.p([2,3,4,5,6]);a=g0*R.i(2,R.d===3?9:6);b=g0*R.i(2,R.d===3?9:6)}while(a===b||a%b===0||b%a===0);const g=gcd(a,b),l=lcm(a,b),isD=R.ch(.5);
  return{q:`Quin és el <b>${isD?'mcd':'mcm'}(${a}, ${b})</b>?`,a:mc(R,isD?g:l,isD?[[l,`${l} és el mcm. El mcd és un divisor: no pot ser més gran que ${Math.min(a,b)}.`],[a*b,'Multiplicar els dos nombres no dona el mcd.'],[1,`1 és divisor comú, però no el més gran.`]]:[[g,`${g} és el mcd. El mcm és un múltiple: ha de ser almenys ${Math.max(a,b)}.`],[a*b,`${a*b} és múltiple comú, però no el més menut.`],[a+b,'Sumar-los no dona un múltiple comú.']]),
   st:[`${a} = ${M.fstr(a)} · ${b} = ${M.fstr(b)}`,isD?`mcd: factors comuns amb l'exponent menor → <b>${g}</b>`:`mcm: tots els factors amb l'exponent major → <b>${l}</b>`]}}});

add({id:'x_decmc',b:'Decimals',n:'On va la coma? (test)',
 th:['Per a multiplicar decimals, multiplica sense comes i després posa tants decimals com sumen els dos factors.'],
 g(R){const a=R.i(11,R.d===3?99:49)/10,b=R.i(2,9)/(R.d===1?1:10),p=M.rnd(a*b),nd=s=>(String(s).split('.')[1]||'').length;
  return{q:`Quant val <b>${fmt(a)} × ${fmt(b)}</b>?`,a:mc(R,fmt(p),[[fmt(M.rnd(p*10)),`Has posat menys decimals dels que toca: ${fmt(a)} té ${nd(a)} i ${fmt(b)} en té ${nd(b)}.`],[fmt(M.rnd(p/10)),'Has posat un decimal de més.'],[fmt(M.rnd(a+b)),'Has sumat en compte de multiplicar.']]),st:[`Sense comes: ${Math.round(a*10)} × ${Math.round(b*(b<1||!Number.isInteger(b)?10:1))} = ${Math.round(p*10**(nd(a)+nd(b)))}`,`Decimals: ${nd(a)} + ${nd(b)} = ${nd(a)+nd(b)} → <b>${fmt(p)}</b>`]}}});

add({id:'x_potmc',b:'Potències',n:'Potències (test)',
 th:['a<sup>n</sup> és multiplicar a per ell mateix n vegades: 2<sup>3</sup> = 2 · 2 · 2 = 8 (no 2 · 3).'],
 g(R){let a,n;do{a=R.i(2,R.d===3?9:5);n=R.i(2,R.d===1?3:4)}while(a===n||a**n===n**a);
  return{q:`Quant val <b>${a}<sup>${n}</sup></b>?`,a:mc(R,a**n,[[a*n,`Has multiplicat ${a} × ${n}. La potència és ${Array(n).fill(a).join(' · ')}.`],[n**a,`Has canviat la base i l'exponent: això és ${n}<sup>${a}</sup>.`],[a+n,'Has sumat la base i l\'exponent.']]),st:[`${a}<sup>${n}</sup> = ${Array(n).fill(a).join(' · ')} = <b>${a**n}</b>`]}}});

add({id:'x_entersmc',b:'Nombres enters',n:'Sumes amb enters (test)',
 th:['Mateix signe: se sumen i es posa el signe. Signes diferents: es resten i es posa el signe del que té més valor absolut.'],
 g(R){const a=R.i(2,R.d===3?40:15),b=R.i(2,R.d===3?40:15),t=R.i(0,1);
  if(t===0){const ok=-a-b;return{q:`Quant val <b>−${a} − ${b}</b>?`,a:mc(R,fmt(ok),[[fmt(-a+b),'Els dos són negatius: se sumen (deutes + deutes).'],[fmt(a+b),'El resultat ha de ser negatiu: els dos nombres són negatius.'],[fmt(a-b),'Compte amb els signes: −'+a+' i −'+b+' van en la mateixa direcció.']]),st:[`Mateix signe: ${a} + ${b} = ${a+b}`,`Signe negatiu: <b>${fmt(ok)}</b>`]}}
  if(a===b)return this.g(R);const ok=-a+b;return{q:`Quant val <b>−${a} + ${b}</b>?`,a:mc(R,fmt(ok),[[fmt(-a-b),`Signes diferents: es resten, no se sumen.`],[fmt(-ok),`Has posat el signe equivocat: guanya el de més valor absolut (${a>b?'−'+a:'+'+b}).`],[fmt(a+b),'Has oblidat el signe menys del '+a+'.']]),st:[`Signes diferents: ${Math.max(a,b)} − ${Math.min(a,b)} = ${Math.abs(b-a)}`,`Signe del de més valor absolut: <b>${fmt(ok)}</b>`]}}});

add({id:'x_percmc',b:'Percentatges',n:'Percentatges (test)',
 th:['p % de N = N × p : 100. Per exemple, 20 % de 50 = 50 × 20 : 100 = 10.'],
 g(R){const p=R.p(R.d===1?[10,50,25]:[5,15,20,30,40,60,75]),N=R.i(2,R.d===3?40:20)*20,ok=N*p/100;
  return{q:`Quant és el <b>${p} %</b> de <b>${N}</b>?`,a:mc(R,fmt(ok),[[fmt(N*p),'Has oblidat dividir entre 100.'],[fmt(N-p),'El percentatge no es resta: és una part del total.'],[fmt(M.rnd(N/p)),`Has dividit ${N} entre ${p}. Has de multiplicar per ${p} i dividir entre 100.`]]),st:[`${N} × ${p} = ${N*p}`,`${N*p} : 100 = <b>${fmt(ok)}</b>`]}}});

add({id:'x_areamc',b:'Àrees',n:'Àrea del triangle (test)',
 th:['Àrea del triangle = base × altura : 2.','Perímetre = suma dels costats. No els confongues!'],
 g(R){const b=R.i(2,R.d===3?20:10)*2,h=R.i(3,R.d===3?20:12),c=R.i(Math.max(3,Math.ceil(h)),h+8);
  return{q:`Un triangle té <b>${b} cm</b> de base i <b>${h} cm</b> d'altura. Quina és la seua àrea?`,a:mc(R,`${b*h/2} cm²`,[[`${b*h} cm²`,'T\'has oblidat de dividir entre 2: això és l\'àrea del rectangle.'],[`${b+h} cm²`,'Has sumat base i altura.'],[`${b*h/4} cm²`,'Has dividit dos vegades entre 2.']]),st:[`(${b} × ${h}) : 2 = ${b*h} : 2 = <b>${b*h/2} cm²</b>`]}}});

add({id:'x_eqmc',b:'Àlgebra',n:'Equacions (test)',
 th:['El que suma passa restant; el que multiplica passa dividint.'],
 g(R){const a=R.i(2,R.d===3?12:6),x=R.ni(R.d===1?1:-9,R.d===3?15:9),b=R.ni(1,R.d===3?30:12),c=a*x+b;
  return{q:`Resol: <b>${a}x + ${b} = ${fmt(c)}</b>. Quant val x?`,a:mc(R,fmt(x),[[fmt(M.rnd((c+b)/a,2)),`El +${b} passa a l'altre costat <b>restant</b>, no sumant.`],[fmt((c-b)*a),`El ${a} multiplica: passa <b>dividint</b>.`],[fmt(c-b),`Has aïllat ${a}x però no has dividit entre ${a}.`]]),st:[`${a}x = ${fmt(c)} − ${b} = ${fmt(c-b)}`,`x = ${fmt(c-b)} : ${a} = <b>${fmt(x)}</b>`]}}});

add({id:'x_unitmc',b:'Mesura',n:'Canvis d\'unitats (test)',
 th:['km → hm → dam → m → dm → cm → mm: cada pas cap a la dreta multiplica per 10.'],
 g(R){const U=['km','hm','dam','m','dm','cm','mm'];let i,j;do{i=R.i(0,5);j=R.i(i+1,Math.min(6,i+(R.d===1?2:3)))}while(j<=i);const v=R.i(2,R.d===3?95:30)/(R.d===3?10:1),k=10**(j-i),ok=M.rnd(v*k);
  return{q:`Quants <b>${U[j]}</b> són <b>${fmt(v)} ${U[i]}</b>?`,a:mc(R,fmt(ok),[[fmt(M.rnd(v*k/10)),`De ${U[i]} a ${U[j]} hi ha ${j-i} passos: has multiplicat per ${fmt(k/10)} en compte de per ${fmt(k)}.`],[fmt(M.rnd(v*k*10)),`Has fet un pas de més: de ${U[i]} a ${U[j]} es multiplica per ${fmt(k)}.`],[fmt(M.rnd(v/k)),`Has dividit. Per a passar a una unitat <b>més menuda</b> es multiplica.`]]),st:[`De ${U[i]} a ${U[j]}: ${j-i} passos → × ${fmt(k)}`,`${fmt(v)} × ${fmt(k)} = <b>${fmt(ok)} ${U[j]}</b>`]}}});

/* ================= 4. marca totes les correctes ================= */
add({id:'s_multiples',b:'Divisibilitat',n:'Marca tots els múltiples',
 th:['Un nombre és múltiple de k si la divisió entre k és exacta.','Regles: 2 (acaba en parell), 3 (suma de xifres múltiple de 3), 5 (acaba en 0 o 5), 9 (suma de xifres múltiple de 9), 10 (acaba en 0).'],
 g(R){const k=R.p(R.d===1?[2,5,10]:R.d===2?[3,4,5,6]:[3,6,9,11,12]);const set=new Set();while(set.size<6){const ok=R.ch(.45);const v=ok?k*R.i(3,R.d===3?90:30):k*R.i(3,R.d===3?90:30)+R.i(1,k-1);set.add(v)}
  const vs=[...set];if(!vs.some(v=>v%k===0))vs[0]=k*R.i(3,30);if(vs.every(v=>v%k===0)){let x=vs[vs.length-1]+1;while(vs.includes(x)||x%k===0)x++;vs[vs.length-1]=x}const a=sel(R,vs.map(v=>[fmt(v),v%k===0]));
  return{q:`Marca <b>tots</b> els múltiples de <b>${k}</b>:`,a,st:vs.map(v=>`${fmt(v)} : ${k} = ${Math.floor(v/k)}${v%k?` i sobren ${v%k} → no`:' exacta → <b>sí</b>'}`)}}});

add({id:'s_fraceq',b:'Fraccions',n:'Marca totes les fraccions equivalents',
 th:['Dos fraccions són equivalents si representen la mateixa quantitat: multiplica o dividix numerador i denominador pel mateix nombre.','Comprovació: productes creuats iguals.'],
 g(R){const b=R.i(2,R.d===3?9:6),a=R.i(1,b-1);const[sa,sb]=M.simp(a,b);const opts=[];const ks=R.sh([2,3,4,5,6]).slice(0,R.i(2,3));for(const k of ks)opts.push([F(sa*k,sb*k),true]);
  const wr=[[sa+1,sb+1],[sa*2,sb*3],[sb,sa],[sa+2,sb*2]];for(const[x,y]of R.sh(wr))if(opts.length<6&&x*sb!==y*sa&&x>0&&y>1)opts.push([F(x,y),false]);
  return{q:`Marca <b>totes</b> les fraccions equivalents a ${F(sa,sb)}:`,a:sel(R,opts),st:[`Multipliquem numerador i denominador pel mateix nombre: ${ks.map(k=>`${F(sa,sb)} = ${F(sa*k,sb*k)}`).join('; ')}.`,'Sumar el mateix nombre dalt i baix, o girar la fracció, no dona fraccions equivalents.']}}});

add({id:'s_primers',b:'Divisibilitat',n:'Marca tots els nombres primers',
 th:['Un nombre primer només té dos divisors: 1 i ell mateix. L\'1 no és primer. El 2 és l\'únic primer parell.'],
 g(R){const pr=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97],cp=[1,9,15,21,25,27,33,35,39,45,49,51,57,63,69,77,81,87,91,93];
  const k=R.i(2,4),ps=R.sh(R.d===1?pr.slice(0,10):pr).slice(0,k),cs=R.sh(R.d===1?cp.slice(0,9):cp).slice(0,6-k);
  return{q:'Marca <b>tots</b> els nombres primers:',a:sel(R,[...ps.map(p=>[String(p),true]),...cs.map(c=>[String(c),false])]),st:[...cs.map(c=>c===1?'1 només té un divisor: no és primer.':`${c} = ${M.fstr(c).replace(/ · /g,' × ')} → compost`),`Primers: <b>${ps.slice().sort((x,y)=>x-y).join(', ')}</b>`]}}});

add({id:'s_figures',b:'Geometria',n:'Marca totes les propietats',
 th:['Quadrat: 4 costats iguals i 4 angles rectes. Rectangle: 4 angles rectes. Rombe: 4 costats iguals. Romboide: costats oposats iguals i paral·lels.'],
 g(R){const P=['Té 4 costats iguals','Té 4 angles rectes','Té els costats oposats paral·lels','Les diagonals són iguals','Les diagonals són perpendiculars','Té almenys un eix de simetria','Només té un parell de costats paral·lels'];
  const T={quadrat:[1,1,1,1,1,1,0],rectangle:[0,1,1,1,0,1,0],rombe:[1,0,1,0,1,1,0],romboide:[0,0,1,0,0,0,0]};const f=R.p(Object.keys(T));
  return{q:`Marca <b>totes</b> les propietats del <b>${f}</b>:`,a:sel(R,P.map((p,i)=>[p,!!T[f][i]])),st:[`El ${f}: ${P.filter((p,i)=>T[f][i]).map(p=>p.toLowerCase()).join('; ')}.`]}}});

add({id:'s_enters',b:'Nombres enters',n:'Marca tots els que complixen',
 th:['En la recta, els nombres de la dreta són més grans. Entre negatius, és més gran el que està més prop del 0.'],
 g(R){const t=R.ni(-8,5),big=R.ch(.5);const vs=[...new Set(Array.from({length:9},()=>R.ni(-15,15)))].filter(v=>v!==t).slice(0,6);
  /* almenys una correcta i una que no ho és (si no, no es pot contestar o és massa fàcil) */if(!vs.some(v=>big?v>t:v<t))vs[0]=big?t+R.i(1,6):t-R.i(1,6);if(vs.every(v=>big?v>t:v<t))vs[vs.length-1]=big?t-R.i(1,6):t+R.i(1,6);
  return{q:`Marca <b>tots</b> els nombres ${big?'<b>més grans</b>':'<b>més menuts</b>'} que <b>${fmt(t)}</b>:`,a:sel(R,vs.map(v=>[fmt(v),big?v>t:v<t])),st:[`Ordenats: ${vs.concat(t).sort((x,y)=>x-y).map(v=>v===t?`<u>${fmt(v)}</u>`:fmt(v)).join(' &lt; ')}`,`Els que queden a la ${big?'dreta':'esquerra'} de ${fmt(t)}.`]}}});

/* ================= 6. problemes guiats pas a pas ================= */
const PLA='<p class="note" style="margin:6px 0 0">Pla: 1) Llig i subratlla les dades. 2) Què em pregunten? 3) Quines operacions faig? 4) Comprova que té sentit.</p>';
add({id:'pg_compra',b:'Problemes',n:'Problema guiat: compres',
 th:['Resol per parts: cada casella és un pas del problema.'],
 g(R){const n=nm(R),a=R.i(2,R.d===3?9:5),pa=R.i(2,R.d===1?6:12)+(R.d===1?0:R.p([0,.5,.25])),b=R.i(1,3),pb=R.i(1,3)+(R.d===1?0:R.p([0,.5,.25])),bill=R.p([20,50,100]),A=M.rnd(a*pa),T=M.rnd(A+b*pb);if(T>=bill)return this.g(R);
  return{q:`${n} compra <b>${a} entrepans</b> a <b>${eur(pa)}</b> cada un i <b>${b} ${b>1?'sucs':'suc'}</b> a <b>${eur(pb)}</b>${b>1?' cada un':''}. Paga amb <b>${bill} €</b>.${PLA}`,a:multi([['1) Quant costen els entrepans? (€)',A,.001],['2) Quant costa tot? (€)',T,.001],['3) Quant li tornen? (€)',M.rnd(bill-T),.001]]),st:[`Entrepans: ${a} × ${fmt(pa)} = ${fmt(A)} €`,`Total: ${fmt(A)} + ${b} × ${fmt(pb)} = ${fmt(T)} €`,`Canvi: ${bill} − ${fmt(T)} = <b>${fmt(M.rnd(bill-T))} €</b>`]}}});

add({id:'pg_viatge',b:'Problemes',n:'Problema guiat: viatge',
 th:['Distància = velocitat × temps.'],
 g(R){const v=R.p([60,80,90,100,120]),h=R.i(2,R.d===3?6:4),p=R.i(2,R.d===3?5:3)*10,km=v*h,rest=R.i(1,4)*v/2;
  return{q:`Un cotxe va a <b>${v} km/h</b> durant <b>${h} hores</b>. Després para <b>${p} minuts</b> i fa encara <b>${fmt(rest)} km</b> més.${PLA}`,a:multi([['1) Quants km fa en les primeres hores?',km],['2) Quants km fa en total?',km+rest],[`3) Quant tarda a fer els últims ${fmt(rest)} km a la mateixa velocitat? (minuts)`,rest/v*60]]),st:[`${v} × ${h} = ${km} km`,`${km} + ${fmt(rest)} = ${fmt(km+rest)} km`,`${fmt(rest)} : ${v} = ${fmt(rest/v)} h = <b>${fmt(rest/v*60)} min</b>`]}}});

add({id:'pg_repartir',b:'Problemes',n:'Problema guiat: repartir',
 th:['Repartir en parts iguals és dividir. Pensa què fas amb el que sobra.'],
 g(R){const c=R.p([6,8,10,12]),g=R.i(3,R.d===3?9:6),per=R.i(4,R.d===3?15:9),tot=g*per*c+R.i(1,c-1)*(R.d===1?0:1);const caixes=Math.ceil(tot/c);
  return{q:`Una escola té <b>${g} classes</b> de <b>${per} alumnes</b>. Cada alumne ha de rebre <b>${c} galetes</b>${tot>g*per*c?` i, a més, en volen <b>${tot-g*per*c}</b> per als mestres`:''}. Les galetes venen en paquets de <b>${c}</b>.${PLA}`,a:multi([['1) Quants alumnes hi ha?',g*per],['2) Quantes galetes calen en total?',tot],['3) Quants paquets calen (encara que un no estiga ple)?',caixes]]),st:[`${g} × ${per} = ${g*per} alumnes`,`${g*per} × ${c} + ${tot-g*per*c} = ${tot} galetes`,`${tot} : ${c} = ${Math.floor(tot/c)}${tot%c?` i en sobren ${tot%c} → cal un paquet més`:''} → <b>${caixes}</b>`]}}});

add({id:'pg_fraccio',b:'Problemes',n:'Problema guiat: fraccions d\'un total',
 th:['Fracció d\'un nombre: dividix pel denominador i multiplica pel numerador.'],
 g(R){const b=R.p([3,4,5,6,8]),a=R.i(1,b-1),T=b*R.i(4,R.d===3?30:12),G=T/b*a;const c=R.p([2,3,4]),N=Math.round((T-G)/c)*c===T-G?(T-G):0;if(!N)return this.g(R);
  return{q:`Una botiga té <b>${T} samarretes</b>. Ven ${F(a,b)} el dissabte. Les que queden les repartix en <b>${c} prestatges</b> iguals.${PLA}`,a:multi([['1) Quantes ven el dissabte?',G],['2) Quantes en queden?',T-G],['3) Quantes en posa en cada prestatge?',(T-G)/c]]),st:[`${F(a,b)} de ${T} = ${T} : ${b} × ${a} = ${G}`,`${T} − ${G} = ${T-G}`,`${T-G} : ${c} = <b>${(T-G)/c}</b>`]}}});

add({id:'pg_percent',b:'Problemes',n:'Problema guiat: rebaixes',
 th:['Preu rebaixat = preu − descompte. Descompte = preu × % : 100.'],
 g(R){const p=R.i(4,R.d===3?30:15)*10,d=R.p(R.d===1?[10,20,50]:[15,20,25,30,40]),D=p*d/100,k=R.i(2,4);
  return{q:`Unes sabatilles costen <b>${p} €</b> i tenen un <b>${d} % de descompte</b>. En comprem <b>${k} parells</b>.${PLA}`,a:multi([['1) Quant és el descompte d\'un parell? (€)',D,.001],['2) Quant costa un parell rebaixat? (€)',p-D,.001],['3) Quant paguem per tots? (€)',(p-D)*k,.001]]),st:[`${p} × ${d} : 100 = ${fmt(D)} €`,`${p} − ${fmt(D)} = ${fmt(p-D)} €`,`${fmt(p-D)} × ${k} = <b>${fmt((p-D)*k)} €</b>`]}}});

add({id:'pg_equacio',b:'Problemes',n:'Problema guiat: plantejar una equació',
 th:['1) Tria què és x. 2) Escriu l\'equació amb l\'enunciat. 3) Resol-la. 4) Comprova.'],
 g(R){const x=R.i(5,R.d===3?40:20),k=R.p([2,3,4]),s=R.i(3,R.d===3?30:12),n=nm(R);const tot=x+k*x+s;
  return{q:`${n} té <b>x</b> cromos. La seua germana en té <b>${['','','el doble','el triple','el quàdruple','el quíntuple','el séxtuple'][k]||k+' vegades els de '+n}</b> i, a més, <b>${s}</b> de regal. Entre ${n} i la seua germana en tenen <b>${tot}</b>.${PLA}`,a:multi([[`1) Si x = 10, quants cromos tindria la germana?`,k*10+s],['2) Quant val el coeficient de x en l\'equació (x + '+k+'x + '+s+' = '+tot+' → ?·x + '+s+' = '+tot+')?',1+k],[`3) Quants cromos té ${n} (x)?`,x]]),st:[`Germana: ${k}x + ${s}. Si x = 10: ${k*10+s}.`,`x + ${k}x + ${s} = ${tot} → ${1+k}x + ${s} = ${tot}`,`${1+k}x = ${tot-s} → x = <b>${x}</b>`]}}});

/* ================= 5. problemes a cada unitat i dades que sobren o falten ================= */
add({id:'pr_dades',b:'Problemes',n:'Dades que sobren o que falten',
 th:['No sempre cal usar totes les dades. I de vegades en falta una per a poder resoldre el problema!'],
 g(R){const n=nm(R),T=R.i(0,1);const S=[
  ()=>{const a=R.i(3,8),p=R.i(2,6),e=R.i(8,14);return[`${n} té <b>${e} anys</b>. Compra <b>${a} bolis</b> a <b>${p} €</b> cada un. Quant paga?`,`L'edat (${e} anys)`,[`El preu d'un boli (${p} €)`,`Els bolis que compra (${a})`,'No sobra cap dada'],'Per a saber quant paga només cal multiplicar bolis × preu.']},
  ()=>{const k=R.i(40,90),h=R.i(2,5),g=R.i(20,45);return[`Un tren va a <b>${k*2} km/h</b> durant <b>${h} hores</b>. Hi viatgen <b>${g} persones</b>. Quants km recorre?`,`Les persones (${g})`,[`La velocitat (${k*2} km/h)`,`Les hores (${h})`,'No sobra cap dada'],'Distància = velocitat × temps. Les persones no hi influïxen.']},
  ()=>{const l=R.i(5,12),c=R.i(15,30);return[`Un jardí rectangular fa <b>${l} m</b> de llarg. Hi ha <b>${c} flors</b>. Quina és l'àrea del jardí?`,'Falta l\'ample del jardí',['Falta el nombre de flors','Falta el preu de les flors','No falta cap dada'],'Àrea = llarg × ample: sense l\'ample no es pot calcular.']},
  ()=>{const p=R.i(3,9);return[`${n} compra pomes a <b>${p} € el quilo</b>. Quant paga?`,'Falten els quilos que compra',['Falta el preu','Falta el nom de la botiga','No falta cap dada'],`Cal saber quants quilos compra per a multiplicar per ${p} €.`]},
  ()=>{const a=R.i(20,40),b=R.i(10,19),c=R.i(2,4);return[`En una classe hi ha <b>${a} alumnes</b>. <b>${b}</b> són xiques. La classe té <b>${c} finestres</b>. Quants xics hi ha?`,`Les finestres (${c})`,[`Els alumnes (${a})`,`Les xiques (${b})`,'No sobra cap dada'],`Xics = ${a} − ${b}. Les finestres no fan falta.`]}];
  const[q,ok,w,ex]=R.p(S)();return{q:`${q}<br><b>Quina dada sobra o falta?</b>`,a:mc(R,ok,w),st:[ex,`<b>${ok}</b>`]}}});

add({id:'pr_geofig',b:'Problemes',n:'Problemes de figures i perímetres',
 th:['Perímetre = suma de tots els costats. En un polígon regular, costat × nombre de costats.'],
 g(R){const T=R.i(0,2);
  if(T===0){const l=R.i(10,R.d===3?60:30),a=R.i(5,l-2),vol=R.i(2,4);return{q:`Volem posar una tanca a un camp rectangular de <b>${l} m</b> per <b>${a} m</b>, amb <b>${vol} voltes</b> de filferro. Quants metres de filferro calen?`,a:{t:'num',v:2*(l+a)*vol,u:'m'},u:'m',st:[`Perímetre: 2 × (${l} + ${a}) = ${2*(l+a)} m`,`${vol} voltes: ${2*(l+a)} × ${vol} = <b>${2*(l+a)*vol} m</b>`]}}
  if(T===1){const n=R.p([5,6,8]),c=R.i(3,R.d===3?25:12),nom={5:'pentagonal',6:'hexagonal',8:'octogonal'}[n];return{q:`Una plaça ${nom} regular té costats de <b>${c} m</b>. Hi posem un fanal cada <b>${c} m</b> del contorn. Quants metres fa el contorn i quants fanals hi ha?`,a:multi([['Contorn (m)',n*c],['Fanals',n]]),st:[`${n} costats × ${c} m = ${n*c} m`,`Un fanal a cada vèrtex: <b>${n}</b>`]}}
  const c=R.i(3,9);return{q:`Amb un fil de <b>${4*c*3} cm</b> fem <b>3 quadrats</b> iguals. Quant fa el costat de cada quadrat?`,a:{t:'num',v:c,u:'cm'},u:'cm',st:[`Cada quadrat: ${4*c*3} : 3 = ${4*c} cm de perímetre`,`Costat: ${4*c} : 4 = <b>${c} cm</b>`]}}});

add({id:'pr_dec',b:'Problemes',n:'Problemes amb decimals',
 th:['Coma davall de coma per a sumar i restar. Per a multiplicar, compta els decimals.'],
 g(R){const T=R.i(0,1),n=nm(R);
  if(T===0){const l=R.i(12,R.d===3?95:40)/10,k=R.i(3,R.d===3?9:5);return{q:`${n} talla una corda de <b>${fmt(l*k)} m</b> en <b>${k} trossos</b> iguals. Quant fa cada tros?`,a:{t:'num',v:l,u:'m'},u:'m',st:[`${fmt(l*k)} : ${k} = <b>${fmt(l)} m</b>`]}}
  const a=R.i(105,R.d===3?399:250)/100,b=R.i(105,250)/100,c=R.i(105,250)/100;return{q:`En un salt de llargària, ${n} fa <b>${fmt(a)} m</b>, <b>${fmt(b)} m</b> i <b>${fmt(c)} m</b>. Quants metres ha saltat en total? I quina diferència hi ha entre el millor i el pitjor salt?`,a:multi([['Total (m)',M.rnd(a+b+c)],['Diferència (m)',M.rnd(Math.max(a,b,c)-Math.min(a,b,c))]]),st:[`${fmt(a)} + ${fmt(b)} + ${fmt(c)} = ${fmt(M.rnd(a+b+c))} m`,`${fmt(Math.max(a,b,c))} − ${fmt(Math.min(a,b,c))} = <b>${fmt(M.rnd(Math.max(a,b,c)-Math.min(a,b,c)))} m</b>`]}}});

add({id:'pr_angles',b:'Problemes',n:'Problemes d\'angles',
 th:['Els angles d\'un triangle sumen 180°. Un angle pla fa 180° i un de complet 360°.'],
 g(R){const T=R.i(0,2);
  if(T===0){const a=R.i(30,R.d===3?110:80);return{q:`Una rampa forma un angle de <b>${a}°</b> amb el terra. Quin angle forma pel costat de dins amb el terra (el suplementari)?`,a:{t:'num',v:180-a,u:'°'},u:'°',st:[`Suplementaris sumen 180°: 180 − ${a} = <b>${180-a}°</b>`]}}
  if(T===1){const n=R.p([3,4,5,6,8,9,10,12]);return{q:`Una pizza es talla en <b>${n} porcions</b> iguals des del centre. Quants graus fa l'angle de cada porció?`,a:{t:'num',v:360/n,u:'°'},u:'°',st:[`360° : ${n} = <b>${fmt(360/n)}°</b>`]}}
  const a=R.i(20,80),b=R.i(20,150-a);return{q:`En un triangle de cartolina, un angle fa <b>${a}°</b> i un altre <b>${b}°</b>. Quant fa el tercer?`,a:{t:'num',v:180-a-b,u:'°'},u:'°',st:[`180 − ${a} − ${b} = <b>${180-a-b}°</b>`]}}});

add({id:'pr_roda',b:'Problemes',n:'Problemes amb la circumferència',
 th:['Longitud de la circumferència = 2 · π · r = π · d (usa π = 3,14).'],
 g(R){const d=R.i(4,R.d===3?9:7)*10,v=R.i(10,R.d===3?500:100);const L=M.rnd(3.14*d),T=M.rnd(L*v/100,2);
  return{q:`Una roda de bici fa <b>${d} cm</b> de diàmetre. Quants cm avança en una volta? Quants metres avança en <b>${v} voltes</b>? (π = 3,14)`,a:multi([['Una volta (cm)',L,.01],[`${v} voltes (m)`,T,.01]]),st:[`3,14 × ${d} = ${fmt(L)} cm`,`${fmt(L)} × ${v} = ${fmt(M.rnd(L*v))} cm = <b>${fmt(T)} m</b>`]}}});

add({id:'pr_tarifa',b:'Problemes',n:'Problemes de funcions: tarifes',
 th:['Una tarifa amb preu fix més preu per unitat és una funció: y = preu fix + preu × x.'],
 g(R){const f=R.i(2,5),p=R.p([0.5,1,1.5,2]),x=R.i(3,R.d===3?40:15),y=M.rnd(f+p*x),y2=M.rnd(f+p*(x+R.i(5,10)));const x2=Math.round((y2-f)/p);
  return{q:`Un taxi cobra <b>${eur(f)}</b> de baixada de bandera i <b>${eur(p)}</b> per km. Quant costa un viatge de <b>${x} km</b>? I quants km has fet si pagues <b>${eur(y2)}</b>?`,a:multi([['Preu (€)',y,.001],['Km',x2]]),st:[`y = ${fmt(f)} + ${fmt(p)}x`,`x = ${x}: ${fmt(f)} + ${fmt(p)} × ${x} = ${fmt(y)} €`,`${fmt(y2)} − ${fmt(f)} = ${fmt(M.rnd(y2-f))}; ${fmt(M.rnd(y2-f))} : ${fmt(p)} = <b>${x2} km</b>`]}}});

/* ================= 7. relacionar parelles ================= */
add({id:'m_fdp',b:'Fraccions',n:'Relaciona fracció, decimal i percentatge',
 th:['1/2 = 0,5 = 50 %; 1/4 = 0,25 = 25 %; 3/4 = 0,75 = 75 %; 1/5 = 0,2 = 20 %; 1/10 = 0,1 = 10 %.'],
 g(R,L){const P=[[1,2],[1,4],[3,4],[1,5],[2,5],[1,10],[3,10],[7,10],[1,20],[3,5]];const ps=R.sh(P).slice(0,R.d===1?3:4);const pct=R.ch(.5)&&L!=='M';
  return{q:`Relaciona cada fracció amb ${pct?'el seu percentatge':'el seu decimal'}:`,a:match(R,ps.map(([a,b])=>[F(a,b),pct?fmt(a/b*100)+' %':fmt(a/b)])),st:ps.map(([a,b])=>`${F(a,b)} = ${a} : ${b} = ${fmt(a/b)}${pct?' = '+fmt(a/b*100)+' %':''}`)}}});

add({id:'m_figura',b:'Geometria',n:'Relaciona cada figura amb la seua propietat',
 th:['Fixa\'t en els costats i en els angles.'],
 g(R){const P=R.sh([['Triangle equilàter','3 costats iguals'],['Triangle rectangle','Un angle de 90°'],['Quadrat','4 costats iguals i 4 angles rectes'],['Rombe','4 costats iguals, angles no rectes'],['Rectangle','4 angles rectes, costats no tots iguals'],['Trapezi','Només 2 costats paral·lels'],['Hexàgon','6 costats'],['Pentàgon','5 costats']]).slice(0,R.d===1?3:4);
  return{q:'Relaciona cada figura amb la seua propietat:',a:match(R,P),st:P.map(p=>`${p[0]}: ${p[1].toLowerCase()}.`)}}});

add({id:'m_expr',b:'Àlgebra',n:'Relaciona expressió i valor',
 th:['Substituïx x pel valor i calcula respectant l\'ordre de les operacions.'],
 g(R){const x=R.ni(-4,6);const E=R.sh([[a=>`${a}x`,a=>a*x],[a=>`x + ${a}`,a=>x+a],[a=>`${a}x − 1`,a=>a*x-1],[a=>`x<sup>2</sup> + ${a}`,a=>x*x+a],[a=>`${a}(x − 1)`,a=>a*(x-1)],[a=>`${a} − x`,a=>a-x]]);const ps=[];const used=new Set();
  for(const[e,v]of E){const a=R.i(2,7);const val=v(a);if(used.has(val))continue;used.add(val);ps.push([e(a),fmt(val)]);if(ps.length===4)break}
  return{q:`Si <b>x = ${fmt(x)}</b>, relaciona cada expressió amb el seu valor:`,a:match(R,ps),st:ps.map(p=>`${p[0]} → ${p[1]}`)}}});

add({id:'m_unitats',b:'Mesura',n:'Relaciona mesures iguals',
 th:['1 km = 1000 m; 1 m = 100 cm; 1 kg = 1000 g; 1 L = 1000 mL; 1 h = 60 min.'],
 g(R){const P=R.sh([['1 km','1000 m'],['1 m','100 cm'],['1 kg','1000 g'],['1 L','1000 mL'],['1 h','60 min'],['1 min','60 s'],['½ kg','500 g'],['¼ h','15 min'],['1 cm','10 mm'],['1 t','1000 kg']]).slice(0,4);
  return{q:'Relaciona les mesures que són iguals:',a:match(R,P),st:P.map(p=>`${p[0]} = ${p[1]}`)}}});

/* ================= 8. situa a la recta ================= */
add({id:'nl_frac',b:'Fraccions',n:'Situa fraccions a la recta',
 th:['Dividix cada unitat en tantes parts com diu el denominador i compta les que diu el numerador.'],
 g(R){const d=R.p(R.d===1?[2,4]:R.d===2?[3,4,5,6]:[4,6,8]),mx=R.d===3?2:1,n=d*mx;const ks=R.sh(Array.from({length:n-1},(_,i)=>i+1)).slice(0,R.d===1?2:3);
  return{q:'Arrossega cada fracció al seu lloc en la recta:',a:{t:'nl',min:0,max:mx,div:d,items:ks.map(k=>({l:F(k,d),t:`${k}/${d}`,v:M.rnd(k/d)})),ans:ks.map(k=>M.rnd(k/d))},st:[`Cada unitat està dividida en ${d} parts.`,...ks.map(k=>`${k}/${d}: compta ${k} parts des del 0.`)]}}});

add({id:'nl_dec',b:'Decimals',n:'Situa decimals a la recta',
 th:['Entre dos nombres enters hi ha 10 dècimes.'],
 g(R){const e=R.i(0,R.d===3?8:3),ks=R.sh(Array.from({length:19},(_,i)=>i+1).filter(k=>k%10)).slice(0,3);
  return{q:'Arrossega cada nombre decimal al seu lloc:',a:{t:'nl',min:e,max:e+2,div:10,items:ks.map(k=>({l:fmt(M.rnd(e+k/10)),v:M.rnd(e+k/10)})),ans:ks.map(k=>M.rnd(e+k/10))},st:['Cada marca menuda és una dècima (0,1).',...ks.map(k=>`${fmt(M.rnd(e+k/10))}: ${Math.floor(k/10)+e} i ${k%10} dècimes.`)]}}});

add({id:'nl_enters',b:'Nombres enters',n:'Situa enters a la recta',
 th:['Els negatius van a l\'esquerra del 0.'],
 g(R){const lim=R.d===3?10:6;const ks=[...new Set(Array.from({length:8},()=>R.ni(-lim,lim)))].slice(0,R.d===1?3:4);
  return{q:'Arrossega cada nombre enter al seu lloc:',a:{t:'nl',min:-lim,max:lim,div:1,items:ks.map(k=>({l:fmt(k),v:k})),ans:ks},st:['El 0 és al mig. Els positius a la dreta, els negatius a l\'esquerra.']}}});

/* ================= 9. gràfics de barres que fa l'alumne ================= */
add({id:'b_barres',b:'Estadística',n:'Fes el gràfic de barres',
 th:['L\'altura de cada barra és la freqüència (quantes vegades apareix).'],
 g(R){const C=R.p([['Futbol','Bàsquet','Natació','Tenis'],['Poma','Plàtan','Pera','Raïm'],['Gos','Gat','Peix','Conill'],['Blau','Roig','Verd','Groc']]);const k=R.d===1?3:4,st=R.d===3?2:1,cats=C.slice(0,k),want=cats.map(()=>R.i(1,R.d===3?8:6)*st);
  const lst=R.d===1?null:R.sh(cats.flatMap((c,i)=>Array(want[i]).fill(c)));
  return{q:lst?`Hem preguntat a uns quants companys. Estes són les respostes:<br><span class="note">${lst.join(', ')}</span><br>Compta-les i <b>fes el gràfic de barres</b>.`:`Fes el gràfic de barres d'esta taula:<table class="bt"><tr><th>Resposta</th>${cats.map(c=>`<th>${c}</th>`).join('')}</tr><tr><th>Vots</th>${want.map(v=>`<td>${v}</td>`).join('')}</tr></table>`,a:{t:'bars',cats,want,max:Math.max(...want)+st*2,step:st,ans:want},st:[`Freqüències: ${cats.map((c,i)=>`${c} ${want[i]}`).join(', ')}.`,'Cada barra arriba a la seua freqüència.']}}});

/* ================= 10. rellotge i calendari ================= */
const two=n=>String(n).padStart(2,'0');
add({id:'r_llegir',b:'Temps',n:'Quina hora és? (rellotge de busques)',
 th:['L\'agulla curta marca les hores i la llarga els minuts. Cada número de l\'esfera són 5 minuts.'],
 g(R){const h=R.i(1,12),m=R.d===1?R.p([0,15,30,45]):R.d===2?R.i(0,11)*5:R.i(0,59);
  return{q:'Quina hora marca el rellotge?',fig:M.clockSVG(h,m),a:multi([['Hores',h],['Minuts',m]]),st:[`L'agulla curta està ${m>=30?(h===1?'passada de la':'passada de les'):(h===1?'a la':'a les')} ${h} → ${h} h`,`L'agulla llarga: ${m} minuts${m%5===0&&m?' ('+m/5+' números × 5)':''}`,`<b>${h}:${two(m)}</b>`]}}});

add({id:'r_posar',b:'Temps',n:'Posa l\'hora en el rellotge',
 th:['Primer l\'agulla llarga (minuts): cada número són 5 minuts. Després la curta (hores).'],
 g(R){const h=R.i(1,12),m=R.d===1?R.p([0,30]):R.i(0,11)*5;const hh=x=>x===1?'la una':`les ${x}`;const txt=m===0?`${hh(h)} en punt`:m===30?`${hh(h)} i mitja`:m===15?`${hh(h)} i quart`:m===45?`tres quarts per a ${hh(h%12+1)}`:`${h===1?'la':'les'} ${h}:${two(m)}`;
  return{q:`Posa les agulles a <b>${txt}</b>.`,a:{t:'clock',h,m,ans:{h:h%12,m}},st:[`Minuts: ${m} → l'agulla llarga al ${m?m/5:12}.`,`Hores: l'agulla curta al ${h}${m?' (una mica passada)':''}.`]}}});

add({id:'r_durada',b:'Temps',n:'Quant de temps ha passat?',
 th:['Compta primer fins a l\'hora en punt i després les hores i minuts que falten.'],
 g(R){const h=R.i(7,R.d===3?18:16),m=R.i(0,11)*5,d=R.d===1?R.p([30,60,90,120]):R.i(4,R.d===3?40:24)*5;const t2=h*60+m+d;
  return{q:`Una pel·lícula comença a les <b>${h}:${two(m)}</b> i acaba a les <b>${Math.floor(t2/60)}:${two(t2%60)}</b>. Quant dura?`,a:multi([['Hores',Math.floor(d/60)],['Minuts',d%60]]),st:[`De ${h}:${two(m)} a ${Math.floor(t2/60)}:${two(t2%60)}`,`<b>${Math.floor(d/60)} h ${d%60} min</b> (${d} minuts)`]}}});

const DIES=['dilluns','dimarts','dimecres','dijous','divendres','dissabte','diumenge'],MESOS=[['gener',31],['febrer',28],['març',31],['abril',30],['maig',31],['juny',30],['juliol',31],['agost',31],['setembre',30],['octubre',31],['novembre',30],['desembre',31]];
add({id:'r_calendari',b:'Temps',n:'El calendari',
 th:['Una setmana té 7 dies: d\'ací 7 dies és el mateix dia de la setmana.','Els mesos tenen 30 o 31 dies (febrer, 28 o 29).'],
 g(R){const T=R.i(0,1);
  if(T===0){const w=R.i(0,6),n=R.i(R.d===1?2:8,R.d===3?60:20),r=(w+n)%7;return{q:`Hui és <b>${DIES[w]}</b>. Quin dia de la setmana serà d'ací <b>${n} dies</b>?`,a:mc(R,DIES[r],[[DIES[(r+1)%7],'Compta bé: comença a comptar des de demà.'],[DIES[(r+6)%7],'T\'has quedat un dia curt.'],[DIES[w],`Només torna al ${DIES[w]} si el nombre de dies és múltiple de 7.`]]),st:[`${n} : 7 = ${Math.floor(n/7)} setmanes i ${n%7} dies`,`${DIES[w]} + ${n%7} dies → <b>${DIES[r]}</b>`]}}
  const mi=R.i(0,10),[mn,md]=MESOS[mi],d1=R.i(1,md),d2=R.i(1,R.d===1?Math.min(md,15):MESOS[mi+1][1]),dif=md-d1+d2;
  return{q:`Hui és el <b>${d1} ${/^[aeiouàèéíòóú]/.test(mn)?'d\'':'de '}${mn}</b> i l'excursió és el <b>${d2} ${/^[aeiouàèéíòóú]/.test(MESOS[mi+1][0])?'d\'':'de '}${MESOS[mi+1][0]}</b>. Quants dies falten?`,a:{t:'num',v:dif},st:[`${mn} té ${md} dies: del ${d1} al ${md} hi ha ${md-d1} dies`,`Més ${d2} dies ${/^[aeiouàèéíòóú]/.test(MESOS[mi+1][0])?'d\'':'de '}${MESOS[mi+1][0]}: ${md-d1} + ${d2} = <b>${dif}</b>`]}}});

/* ================= 11. cossos geomètrics ================= */
add({id:'c_elements',b:'Geometria',n:'Cares, arestes i vèrtexs',
 th:['Prisma de base n: n + 2 cares, 3n arestes, 2n vèrtexs.','Piràmide de base n: n + 1 cares, 2n arestes, n + 1 vèrtexs.','Fórmula d\'Euler: cares + vèrtexs = arestes + 2.'],
 g(R){const n=R.i(3,R.d===1?4:R.d===2?6:10),pir=R.ch(.5),bn={3:'triangular',4:'quadrangular',5:'pentagonal',6:'hexagonal',7:'heptagonal',8:'octogonal',9:'eneagonal',10:'decagonal'}[n];
  const c=pir?n+1:n+2,a=pir?2*n:3*n,v=pir?n+1:2*n;
  return{q:`Una <b>${pir?'piràmide':'prisma'} ${bn}</b>${pir?'':''}: quantes cares, arestes i vèrtexs té?`.replace('Una <b>prisma','Un <b>prisma'),a:multi([['Cares',c],['Arestes',a],['Vèrtexs',v]]),st:[pir?`Cares: la base + ${n} triangles = ${c}`:`Cares: 2 bases + ${n} rectangles = ${c}`,pir?`Arestes: ${n} de la base + ${n} laterals = ${a}`:`Arestes: ${n} + ${n} de les bases + ${n} laterals = ${a}`,pir?`Vèrtexs: ${n} de la base + 1 de dalt = ${v}`:`Vèrtexs: ${n} + ${n} = ${v}`,`Comprovació d'Euler: ${c} + ${v} = ${a} + 2 ✓`]}}});

const NET={
 cub:()=>{let s='';const C=34,o=10;[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]].forEach(([x,y])=>s+=`<rect x="${o+x*C}" y="${o+y*C}" width="${C}" height="${C}" fill="#cfe0ff" stroke="#1d2033" stroke-width="2"/>`);return M.svg(160,125,s)},
 ortoedre:()=>{let s='';const o=10;[[30,0,40,20],[0,20,30,40],[30,20,40,40],[70,20,30,40],[100,20,40,40],[30,60,40,20]].forEach(([x,y,w,h])=>s+=`<rect x="${o+x}" y="${o+y}" width="${w}" height="${h}" fill="#cfe0ff" stroke="#1d2033" stroke-width="2"/>`);return M.svg(160,100,s)},
 prisma:()=>{const o=10;let s='';for(let i=0;i<3;i++)s+=`<rect x="${o+i*36}" y="${o+30}" width="36" height="50" fill="#cfe0ff" stroke="#1d2033" stroke-width="2"/>`;s+=`<polygon points="${o+36},${o+30} ${o+72},${o+30} ${o+54},${o}" fill="#ffe3c2" stroke="#1d2033" stroke-width="2"/><polygon points="${o+36},${o+80} ${o+72},${o+80} ${o+54},${o+110}" fill="#ffe3c2" stroke="#1d2033" stroke-width="2"/>`;return M.svg(140,125,s)},
 piramide:()=>{const o=40,C=44;let s=`<rect x="${o}" y="${o}" width="${C}" height="${C}" fill="#ffe3c2" stroke="#1d2033" stroke-width="2"/>`;s+=[[o,o,o+C,o,o+C/2,o-34],[o+C,o,o+C,o+C,o+C+34,o+C/2],[o,o+C,o+C,o+C,o+C/2,o+C+34],[o,o,o,o+C,o-34,o+C/2]].map(p=>`<polygon points="${p[0]},${p[1]} ${p[2]},${p[3]} ${p[4]},${p[5]}" fill="#cfe0ff" stroke="#1d2033" stroke-width="2"/>`).join('');return M.svg(124,128,s)},
 cilindre:()=>M.svg(150,140,`<rect x="10" y="40" width="130" height="56" fill="#cfe0ff" stroke="#1d2033" stroke-width="2"/><circle cx="50" cy="20" r="19" fill="#ffe3c2" stroke="#1d2033" stroke-width="2"/><circle cx="50" cy="116" r="19" fill="#ffe3c2" stroke="#1d2033" stroke-width="2"/>`),
 con:()=>M.svg(150,140,`<path d="M75,10 L20,90 A70,70 0 0,0 130,90 Z" fill="#cfe0ff" stroke="#1d2033" stroke-width="2"/><circle cx="75" cy="118" r="18" fill="#ffe3c2" stroke="#1d2033" stroke-width="2"/>`)};
const NOMC={cub:'cub',ortoedre:'ortoedre (prisma rectangular)',prisma:'prisma triangular',piramide:'piràmide quadrangular',cilindre:'cilindre',con:'con'};
add({id:'c_desenv',b:'Geometria',n:'Quin cos forma este desenvolupament?',
 th:['Imagina que doblegues el paper per les línies. Les figures de les bases et diuen quin cos és.'],
 g(R){const k=R.p(Object.keys(NET));const conf={cub:[['ortoedre (prisma rectangular)','Totes les cares són quadrats iguals: és un cub.']],ortoedre:[['cub','Hi ha rectangles, no tots són quadrats: és un ortoedre.']],prisma:[['piràmide quadrangular','Té dos triangles (bases) i rectangles: és un prisma.']],piramide:[['prisma triangular','Té una base i triangles que es junten en un punt: és una piràmide.']],cilindre:[['con','Té dos cercles i un rectangle: és un cilindre.']],con:[['cilindre','Té un sol cercle i una part corba que acaba en punta: és un con.']]}[k];
  const others=Object.values(NOMC).filter(x=>x!==NOMC[k]&&x!==conf[0][0]);
  return{q:'Si doblegues este desenvolupament, quin cos geomètric formes?',fig:NET[k](),a:mc(R,NOMC[k],[...conf,...R.sh(others)]),st:[conf[0][1]]}}});

/* ================= 12. construccions ================= */
add({id:'k_passos',b:'Geometria',n:'Ordena els passos de la construcció',
 th:['Mediatriu: punts que estan a la mateixa distància dels dos extrems del segment.','Bisectriu: semirecta que dividix un angle en dos angles iguals.'],
 g(R){const C=R.p([['la <b>mediatriu</b> del segment AB',['Punxa el compàs en A amb una obertura més gran que la meitat de AB','Traça un arc per damunt i un altre per davall del segment','Amb la mateixa obertura, punxa en B i traça els dos arcs','Uneix amb el regle els dos punts on es tallen els arcs']],['la <b>bisectriu</b> de l\'angle',['Punxa el compàs en el vèrtex i traça un arc que talle els dos costats','Punxa en un dels punts de tall i traça un arc cap a dins de l\'angle','Amb la mateixa obertura, punxa en l\'altre punt de tall i traça un altre arc','Uneix el vèrtex amb el punt on es tallen els dos arcs']],['un <b>triangle</b> de costats 5, 4 i 3 cm',['Dibuixa amb el regle un segment de 5 cm','Punxa en un extrem amb obertura de 4 cm i traça un arc','Punxa en l\'altre extrem amb obertura de 3 cm i traça un arc','Uneix el punt de tall amb els dos extrems']]]);
  const it=R.sh(C[1].map((s,i)=>i));return{q:`Ordena els passos per a construir ${C[0]} amb regle i compàs:`,a:{t:'order',items:it.map(i=>C[1][i]),want:C[1].map((s,i)=>it.indexOf(i)),sep:'→'},st:C[1].map((s,i)=>`${i+1}. ${s}`)}}});

add({id:'k_mitja',b:'Geometria',n:'Marca el punt mitjà i la mediatriu',
 th:['El punt mitjà d\'un segment està a la mateixa distància dels dos extrems.','La mediatriu passa pel punt mitjà i és perpendicular al segment.'],
 g(R){const hor=R.ch(.5),L=R.i(2,4)*2,c=R.i(L/2+1,9-L/2),k=R.i(1,9);const A=hor?[c-L/2,k]:[k,c-L/2],B=hor?[c+L/2,k]:[k,c+L/2],P=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  return{q:`Marca el <b>punt mitjà</b> del segment AB (per ell passa la mediatriu).`,a:{t:'point',x:P[0],y:P[1],min:0,max:10,quad:true,show:[[A[0],A[1],'A'],[B[0],B[1],'B']]},st:[`A(${A}) i B(${B})`,`El punt mitjà: (${A[0]}+${B[0]})/2 = ${P[0]}, (${A[1]}+${B[1]})/2 = ${P[1]} → <b>(${P[0]}, ${P[1]})</b>`]}}});

add({id:'k_triangle',b:'Geometria',n:'Quins triangles es poden construir?',
 th:['Desigualtat triangular: cada costat ha de ser més menut que la suma dels altres dos.'],
 g(R){const ts=[];while(ts.length<5){const a=R.i(2,12),b=R.i(2,12),c=R.i(2,14);const k=[a,b,c].sort((x,y)=>x-y).join(',');if(!ts.some(t=>t[0]===k))ts.push([k,a+b>c&&a+c>b&&b+c>a])}if(!ts.some(t=>t[1]))ts[0]=['3,4,5',true];if(ts.every(t=>t[1])){const a=R.i(2,5),b=R.i(2,6);ts[ts.length-1]=[[a,b,a+b+R.i(0,3)].sort((x,y)=>x-y).join(','),false]}
  return{q:'Marca <b>tots</b> els triangles que es poden construir (costats en cm):',a:sel(R,ts.map(([k,ok])=>[k.replace(/,/g,', ')+' cm',ok])),st:ts.map(([k,ok])=>{const[a,b,c]=k.split(',').map(Number);return`${k.replace(/,/g,', ')}: ${a} + ${b} = ${a+b} ${a+b>c?'&gt;':'≤'} ${c} → ${ok?'<b>sí</b>':'no'}`})}}});

/* ================= 13. patrons i terme general ================= */
add({id:'t_terme',b:'Àlgebra',n:'Terme general d\'una sèrie',
 th:['Si la sèrie suma sempre d, el terme general és a<sub>n</sub> = d·n + (primer terme − d).','Comprova-ho amb n = 1 i n = 2.'],
 g(R){const d=R.i(2,R.d===3?9:6),a1=R.ni(R.d===1?1:-5,9),c=a1-d,ser=[1,2,3,4].map(n=>d*n+c),ex=n=>`${d}n${c?(c>0?' + '+c:' − '+(-c)):''}`;
  return{q:`Quin és el terme general de la sèrie <b>${ser.map(x=>fmt(x)).join(', ')}, …</b>?`,a:mc(R,ex(),[[`n + ${d}`,`Amb n + ${d}, el primer terme seria ${1+d}. La sèrie suma ${d} cada vegada: va amb ${d}n.`],[`${d}n`,`Amb ${d}n, el primer terme seria ${d}, no ${fmt(a1)}.`],[`${a1}n + ${d}`,'Has canviat el paper del primer terme i de la diferència.'],[`${d}n + ${a1}`,`Amb n = 1 donaria ${d+a1}, no ${fmt(a1)}.`]]),st:[`Cada terme suma ${d} → ${d}n`,`n = 1: ${d} · 1 = ${d}; per a obtindre ${fmt(a1)} cal ${c>=0?'sumar':'restar'} ${Math.abs(c)}`,`a<sub>n</sub> = <b>${ex()}</b>`]}}});

add({id:'t_figures',b:'Àlgebra',n:'Patrons amb figures',
 th:['Mira quant creix d\'una figura a la següent i busca la regla.'],
 g(R){const T=R.p(['quadrats','triangles']);const per=T==='quadrats'?3:2,ini=T==='quadrats'?4:3,n=R.i(R.d===1?5:8,R.d===3?50:15);const v=k=>ini+per*(k-1);
  let s='';const C=22;for(let k=1;k<=3;k++){const x0=10+(k-1)*(k*C+40)-(k>2?20:0);for(let j=0;j<k;j++){const x=10+[0,70,160][k-1]+j*C;if(T==='quadrats')s+=`<rect x="${x}" y="20" width="${C}" height="${C}" fill="none" stroke="#c2410c" stroke-width="3"/>`;else{const bx=10+[0,70,160][k-1]+j*C/2;s+=j%2?`<polygon points="${bx},${50-C} ${bx+C},${50-C} ${bx+C/2},50" fill="none" stroke="#c2410c" stroke-width="3"/>`:`<polygon points="${bx},50 ${bx+C},50 ${bx+C/2},${50-C}" fill="none" stroke="#c2410c" stroke-width="3"/>`}}s+=`<text x="${10+[0,70,160][k-1]}" y="75" font-size="12" font-weight="800" fill="currentColor">Figura ${k}</text>`}
  return{q:`Amb escuradents fem ${T} seguits. La figura 1 té <b>${v(1)}</b> escuradents, la 2 en té <b>${v(2)}</b> i la 3 en té <b>${v(3)}</b>. Quants escuradents tindrà la <b>figura ${n}</b>?`,fig:M.svg(260,85,s),a:{t:'num',v:v(n)},st:[`Cada figura en suma ${per}.`,`Regla: ${ini} + ${per} · (n − 1) = ${per}n + ${ini-per}`,`n = ${n}: ${per} · ${n} + ${ini-per} = <b>${v(n)}</b>`]}}});

/* ================= 14. l'enunciat que va amb l'operació ================= */
add({id:'i_enunciat',b:'Problemes',n:'Quin enunciat va amb esta operació?',
 th:['Sumar: ajuntar o afegir. Restar: llevar, comparar o quant falta. Multiplicar: grups iguals. Dividir: repartir en parts iguals o fer grups.'],
 g(R){const a=R.i(3,9),b=R.i(3,9),N=a*b,op=R.i(0,3),n=nm(R);
  const S=[[`${N} + ${a}`,`${n} té ${N} cromos i li'n regalen ${a}. Quants en té ara?`],[`${N} − ${a}`,`${n} té ${N} cromos i en perd ${a}. Quants li'n queden?`],[`${a} × ${b}`,`${n} compra ${a} paquets de ${b} cromos. Quants cromos té?`],[`${N} : ${a}`,`${n} repartix ${N} cromos entre ${a} amics a parts iguals. Quants en dona a cada un?`]];
  const wy=['Este enunciat ajunta: és una suma.','Este enunciat lleva: és una resta.','Este enunciat parla de grups iguals: és una multiplicació.','Este enunciat repartix: és una divisió.'];
  return{q:`Quin enunciat es resol amb l'operació <b>${S[op][0]}</b>?`,a:mc(R,S[op][1],S.map((s,i)=>[s[1],wy[i]]).filter((s,i)=>i!==op)),st:[wy[op].replace('Este enunciat','L\'enunciat correcte')]}}});

add({id:'i_pregunta',b:'Problemes',n:'Quina pregunta respon esta operació?',
 th:['Llig les dades i pensa què calcula cada operació.'],
 g(R){const n=nm(R),e=R.i(3,8),p=R.i(2,5),q=R.i(2,4);const tot=e*p+q;
  const Q=[[`${e} × ${p}`,'Quant costen les entrades?'],[`${e} × ${p} + ${q}`,'Quant gasten en total?'],[`${e} + ${q}`,'Quantes coses compren?'],[`${q} : ${e}`,'Quant costa l\'aigua per persona?']];const k=R.i(0,1);
  return{q:`<b>${e} amics</b> van al cine. Cada entrada costa <b>${p} €</b> i entre tots compren una aigua de <b>${q} €</b>.<br>Quina pregunta es respon amb <b>${Q[k][0]}</b>?`,a:mc(R,Q[k][1],Q.filter((x,i)=>i!==k).map(x=>[x[1],`Eixa pregunta es respon amb ${x[0]}.`])),st:[`${Q[k][0]} = ${k?tot:e*p} → «${Q[k][1]}»`]}}});
})();
