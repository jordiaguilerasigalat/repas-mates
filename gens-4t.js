// Tipus d'exercici propis de 4t d'ESO, Matemàtiques B (curs 2029-30): logaritmes, equacions biquadrades,
// inequacions, trigonometria, geometria analítica, combinatòria, probabilitat condicionada i funció exponencial.
(function(){const{add,fmt}=M;
const nz=(R,a,b)=>{let v=0;while(!v)v=R.i(a,b);return v};
const par=v=>v<0?`(${fmt(v)})`:fmt(v);
const r2=v=>Math.round(v*100)/100;
const term=(c,v,first)=>{if(c===0)return'';const s=c<0?(first?'−':' − '):(first?'':' + ');const a=Math.abs(c);return s+(v&&a===1?'':a)+v};
const pol=cs=>{let s='',f=true;for(const[c,v]of cs){const t=term(c,v,f);if(t){s+=t;f=false}}return s||'0'};
const fact=n=>n<=1?1:n*fact(n-1);

/* ---------- logaritmes ---------- */
add({id:'log_calc',b:'Nombres',n:'Logaritmes',
 th:['log<sub>a</sub> b = c vol dir que a<sup>c</sup> = b. Per exemple, log<sub>2</sub> 8 = 3 perquè 2<sup>3</sup> = 8.','log<sub>a</sub> 1 = 0 i log<sub>a</sub> a = 1.','log(x · y) = log x + log y; log(x / y) = log x − log y; log(x<sup>n</sup>) = n · log x.','Sense base escrita, la base és 10: log 1000 = 3.'],
 g(R,L){const T=R.i(0,R.d===1?1:3);
  if(T===0){const a=R.p([2,3,5,10]),c=R.i(0,a===10?4:a===2?7:4);return{q:`Calcula <b>log<sub>${a}</sub> ${fmt(a**c)}</b>`,a:{t:'num',v:c},st:[`Busquem l'exponent: ${a} elevat a quant dona ${fmt(a**c)}?`,`${a}<sup>${c}</sup> = ${fmt(a**c)} → <b>${c}</b>`]}}
  if(T===1){const a=R.p([2,3,10]),c=-R.i(1,3);const v=a**(-c);return{q:`Calcula <b>log<sub>${a}</sub> (1/${v})</b>`,a:{t:'num',v:c},st:[`1/${v} = 1/${a}<sup>${-c}</sup> = ${a}<sup>${c}</sup>.`,`Per tant, el logaritme és <b>${c}</b>.`]}}
  if(T===2){const a=R.p([2,3,5]),m=R.i(1,4),n=R.i(1,4);return{q:`Usa les propietats: <b>log<sub>${a}</sub> ${a**m} + log<sub>${a}</sub> ${a**n}</b>`,a:{t:'num',v:m+n},st:[`log x + log y = log(x · y): log<sub>${a}</sub> ${a**(m+n)}.`,`${a**m} · ${a**n} = ${a}<sup>${m+n}</sup> → <b>${m+n}</b>`]}}
  const x=R.p([2,3,5]),n=R.i(2,5),k=r2(Math.log10(x));return{q:`Si log ${x} ≈ ${fmt(k)}, quant val <b>log ${x**n}</b>? (arredonix a les centèsimes)`,a:{t:'num',v:r2(n*k),tol:0.02},st:[`${x**n} = ${x}<sup>${n}</sup>, i log(x<sup>n</sup>) = n · log x.`,`${n} · ${fmt(k)} = <b>${fmt(r2(n*k))}</b>`]}}});

/* ---------- equacions i inequacions ---------- */
add({id:'eq_biq',b:'Àlgebra',n:'Equacions biquadrades',
 th:['Una equació <b>biquadrada</b> és ax<sup>4</sup> + bx<sup>2</sup> + c = 0.','Canviem x<sup>2</sup> = t i resolem at<sup>2</sup> + bt + c = 0.','Per a cada solució t ≥ 0, x = ±√t. Si t &lt; 0, no dona solucions.'],
 g(R,L){const p=R.p([1,4,9,16]),q=R.p([1,4,9,16,25,36].filter(z=>z!==p));const b=-(p+q),c=p*q;const sp=Math.sqrt(p),sq=Math.sqrt(q);
  const big=Math.max(sp,sq);
  return{q:`Resol <b>${pol([[1,'x<sup>4</sup>'],[b,'x<sup>2</sup>'],[c,'']])} = 0</b>. Escriu la solució <b>positiva més gran</b>.`,a:{t:'num',v:big},st:[`Canvi x<sup>2</sup> = t: t<sup>2</sup> ${b<0?'−':'+'} ${Math.abs(b)}t + ${c} = 0.`,`t = ${p} i t = ${q} (sumen ${p+q} i multipliquen ${c}).`,`x = ±√${p} = ±${sp} i x = ±√${q} = ±${sq}.`,`Les quatre solucions són ±${sp} i ±${sq}. La positiva més gran és <b>${big}</b>.`]}}});

add({id:'ineq_lin',b:'Àlgebra',n:'Inequacions de primer grau',
 th:['Es resolen com les equacions, però el resultat és un interval.','Si multipliques o divideixes per un nombre <b>negatiu</b>, la desigualtat <b>canvia de sentit</b>: −2x &gt; 6 → x &lt; −3.','La solució s\'escriu com un interval: x ≥ 2 → [2, +∞).'],
 g(R,L){const a=nz(R,-5,5),x0=R.i(-6,6),b=R.i(-9,9),c=a*x0+b;const s=R.p(['&lt;','&gt;','≤','≥']);
  const flip={'&lt;':'&gt;','&gt;':'&lt;','≤':'≥','≥':'≤'};const fs=a<0?flip[s]:s;
  const iv={'&lt;':`(−∞, ${fmt(x0)})`,'≤':`(−∞, ${fmt(x0)}]`,'&gt;':`(${fmt(x0)}, +∞)`,'≥':`[${fmt(x0)}, +∞)`};
  const ok=iv[fs],wrong=[iv[flip[fs]],iv[{'&lt;':'≤','≤':'&lt;','&gt;':'≥','≥':'&gt;'}[fs]],iv[{'&lt;':'≥','≤':'&gt;','&gt;':'≤','≥':'&lt;'}[fs]]];
  return{q:`Resol la inequació <b>${pol([[a,'x'],[b,'']])} ${s} ${fmt(c)}</b>`,a:M.mc(R,ok,a<0?[[wrong[0],'Has dividit per un nombre negatiu: la desigualtat canvia de sentit.'],wrong[1],wrong[2]]:wrong),
   st:[`${pol([[a,'x']])} ${s} ${fmt(c)} ${b<0?'+':'−'} ${Math.abs(b)} = ${fmt(c-b)}`,a<0?`Dividim per ${fmt(a)}, que és negatiu: canvia el sentit → x ${fs} ${fmt(x0)}`:`Dividim per ${fmt(a)}: x ${fs} ${fmt(x0)}`,`Solució: <b>${ok}</b>`]}}});

/* ---------- trigonometria ---------- */
const TRI=[[3,4,5],[5,12,13],[8,15,17],[6,8,10],[7,24,25],[9,12,15]];
add({id:'trig_rao',b:'Geometria',n:'Raons trigonomètriques',
 th:['En un triangle rectangle, per a un angle agut α:','sin α = catet oposat / hipotenusa','cos α = catet contigu / hipotenusa','tan α = catet oposat / catet contigu','Relació fonamental: sin<sup>2</sup> α + cos<sup>2</sup> α = 1.'],
 g(R,L){const[a,b,c]=R.p(TRI);const T=R.i(0,2);const nm=['sin','cos','tan'][T];const v=[a/c,b/c,a/b][T];const fr=[`${a}/${c}`,`${b}/${c}`,`${a}/${b}`][T];
  return{q:`En un triangle rectangle, el catet <b>oposat</b> a l'angle α mesura <b>${a}</b>, el <b>contigu</b> mesura <b>${b}</b> i la hipotenusa <b>${c}</b>. Calcula <b>${nm} α</b> (amb dos decimals).`,a:{t:'num',v:r2(v),tol:0.011},
   st:[['sin = oposat / hipotenusa','cos = contigu / hipotenusa','tan = oposat / contigu'][T],`${nm} α = ${fr} ≈ <b>${fmt(r2(v))}</b>`]}}});

add({id:'trig_res',b:'Geometria',n:'Resoldre triangles rectangles',
 th:['Si coneixes un angle i un costat, usa la raó que relaciona el costat conegut amb el que busques.','Catet oposat = hipotenusa · sin α. Catet contigu = hipotenusa · cos α. Catet oposat = catet contigu · tan α.','Valors útils: sin 30° = 0,5; cos 60° = 0,5; tan 45° = 1; sin 60° = cos 30° ≈ 0,87.'],
 g(R,L){const ang=R.p([30,45,60]),T=R.i(0,2);const S={30:0.5,45:0.71,60:0.87},C={30:0.87,45:0.71,60:0.5},Tn={30:0.58,45:1,60:1.73};
  if(T===0){const h=R.i(4,20);return{q:`Una escala de <b>${h} m</b> forma un angle de <b>${ang}°</b> amb el terra. A quina <b>altura</b> arriba? (sin ${ang}° ≈ ${fmt(S[ang])})`,a:{t:'num',v:r2(h*S[ang]),u:'m',tol:0.1},u:'m',st:['L\'altura és el catet oposat a l\'angle i l\'escala, la hipotenusa.',`altura = ${h} · sin ${ang}° ≈ ${h} · ${fmt(S[ang])} = <b>${fmt(r2(h*S[ang]))} m</b>`]}}
  if(T===1){const h=R.i(4,20);return{q:`Una rampa de <b>${h} m</b> forma un angle de <b>${ang}°</b> amb el terra. Quina distància <b>horitzontal</b> ocupa? (cos ${ang}° ≈ ${fmt(C[ang])})`,a:{t:'num',v:r2(h*C[ang]),u:'m',tol:0.1},u:'m',st:['La distància horitzontal és el catet contigu.',`d = ${h} · cos ${ang}° ≈ ${h} · ${fmt(C[ang])} = <b>${fmt(r2(h*C[ang]))} m</b>`]}}
  const d=R.i(5,40);return{q:`Des de <b>${d} m</b> d'un arbre, veus la copa amb un angle de <b>${ang}°</b>. Quina altura té l'arbre? (tan ${ang}° ≈ ${fmt(Tn[ang])})`,a:{t:'num',v:r2(d*Tn[ang]),u:'m',tol:0.1},u:'m',st:['L\'altura és el catet oposat i la distància, el contigu: usem la tangent.',`h = ${d} · tan ${ang}° ≈ ${d} · ${fmt(Tn[ang])} = <b>${fmt(r2(d*Tn[ang]))} m</b>`]}}});

/* ---------- geometria analítica ---------- */
add({id:'ga_vector',b:'Geometria',n:'Vectors: coordenades i mòdul',
 th:['El vector que va d\'A(x<sub>1</sub>, y<sub>1</sub>) a B(x<sub>2</sub>, y<sub>2</sub>) és AB = (x<sub>2</sub> − x<sub>1</sub>, y<sub>2</sub> − y<sub>1</sub>).','El <b>mòdul</b> (longitud) de v = (a, b) és |v| = √(a<sup>2</sup> + b<sup>2</sup>).','La distància entre dos punts és el mòdul del vector que els unix.','Punt mitjà: ((x<sub>1</sub> + x<sub>2</sub>)/2, (y<sub>1</sub> + y<sub>2</sub>)/2).'],
 g(R,L){const x1=R.i(-6,6),y1=R.i(-6,6);const T=R.i(0,R.d===1?0:2);
  if(T===0){const x2=R.i(-6,6),y2=R.i(-6,6);return{q:`Calcula les coordenades del vector <b>AB</b>, amb A(${fmt(x1)}, ${fmt(y1)}) i B(${fmt(x2)}, ${fmt(y2)}).`,a:{t:'multi',f:[{l:'x',v:x2-x1},{l:'y',v:y2-y1}]},st:[`AB = (${fmt(x2)} − ${par(x1)}, ${fmt(y2)} − ${par(y1)}) = <b>(${fmt(x2-x1)}, ${fmt(y2-y1)})</b>`]}}
  if(T===1){const[a,b,c]=R.p(TRI.slice(0,4));const sx=R.ch(.5)?1:-1,sy=R.ch(.5)?1:-1;const x2=x1+sx*a,y2=y1+sy*b;return{q:`Calcula la <b>distància</b> entre A(${fmt(x1)}, ${fmt(y1)}) i B(${fmt(x2)}, ${fmt(y2)}).`,a:{t:'num',v:c},st:[`AB = (${fmt(x2-x1)}, ${fmt(y2-y1)}).`,`d = √(${par(x2-x1)}<sup>2</sup> + ${par(y2-y1)}<sup>2</sup>) = √(${a*a} + ${b*b}) = √${c*c} = <b>${c}</b>`]}}
  const x2=x1+2*R.i(-4,4),y2=y1+2*R.i(-4,4);return{q:`Calcula el <b>punt mitjà</b> del segment d'extrems A(${fmt(x1)}, ${fmt(y1)}) i B(${fmt(x2)}, ${fmt(y2)}).`,a:{t:'multi',f:[{l:'x',v:(x1+x2)/2},{l:'y',v:(y1+y2)/2}]},st:[`x = (${fmt(x1)} + ${par(x2)}) / 2 = ${fmt((x1+x2)/2)}`,`y = (${fmt(y1)} + ${par(y2)}) / 2 = ${fmt((y1+y2)/2)}`,`M = <b>(${fmt((x1+x2)/2)}, ${fmt((y1+y2)/2)})</b>`]}}});

add({id:'ga_recta',b:'Funcions',n:'Equació de la recta per dos punts',
 th:['La <b>pendent</b> de la recta que passa per (x<sub>1</sub>, y<sub>1</sub>) i (x<sub>2</sub>, y<sub>2</sub>) és m = (y<sub>2</sub> − y<sub>1</sub>) / (x<sub>2</sub> − x<sub>1</sub>).','Equació explícita: y = mx + n. Per a trobar n, substituïm un punt.','Dues rectes paral·leles tenen la mateixa pendent.'],
 g(R,L){const m=nz(R,-4,4),n=R.i(-8,8),x1=R.i(-4,2),x2=x1+R.i(1,4);const y1=m*x1+n,y2=m*x2+n;
  return{q:`Troba l'equació <b>y = mx + n</b> de la recta que passa per <b>(${fmt(x1)}, ${fmt(y1)})</b> i <b>(${fmt(x2)}, ${fmt(y2)})</b>. Escriu m i n.`,a:{t:'multi',f:[{l:'m',v:m},{l:'n',v:n}]},
   st:[`m = (${fmt(y2)} − ${par(y1)}) / (${fmt(x2)} − ${par(x1)}) = ${fmt(y2-y1)} / ${fmt(x2-x1)} = ${fmt(m)}.`,`Substituïm (${fmt(x1)}, ${fmt(y1)}): ${fmt(y1)} = ${fmt(m)} · ${par(x1)} + n → n = ${fmt(n)}.`,`<b>y = ${pol([[m,'x'],[n,'']])}</b>`]}}});

/* ---------- combinatòria i probabilitat ---------- */
add({id:'comb',b:'Probabilitat',n:'Combinatòria: variacions, permutacions i combinacions',
 th:['<b>Permutacions</b>: ordenar n elements: P<sub>n</sub> = n! (5! = 5·4·3·2·1 = 120).','<b>Variacions</b>: triar k de n i l\'ordre importa: V<sub>n,k</sub> = n·(n−1)·… (k factors).','<b>Combinacions</b>: triar k de n i l\'ordre NO importa: C<sub>n,k</sub> = V<sub>n,k</sub> / k!.','Pregunta clau: importa l\'ordre? Hi entren tots els elements?'],
 g(R,L){const T=R.i(0,2);
  if(T===0){const n=R.i(3,6);return{q:`De quantes maneres es poden asseure <b>${n} amics</b> en ${n} cadires en fila?`,a:{t:'num',v:fact(n)},st:['Hi entren tots i importa l\'ordre: permutacions.',`P<sub>${n}</sub> = ${n}! = ${[...Array(n).keys()].map(i=>n-i).join(' · ')} = <b>${fact(n)}</b>`]}}
  if(T===1){const n=R.i(5,10),k=R.i(2,3);let v=1;for(let i=0;i<k;i++)v*=n-i;return{q:`En una carrera de <b>${n} corredors</b>, de quantes maneres es poden repartir ${k===2?'l\'or i la plata':'l\'or, la plata i el bronze'}?`,a:{t:'num',v},st:['Triem '+k+' de '+n+' i l\'ordre importa (no és igual primer que segon): variacions.',`V<sub>${n},${k}</sub> = ${[...Array(k).keys()].map(i=>n-i).join(' · ')} = <b>${v}</b>`]}}
  const n=R.i(5,10),k=R.i(2,3);let v=1;for(let i=0;i<k;i++)v*=n-i;const c=v/fact(k);return{q:`D'un grup de <b>${n} alumnes</b> volem triar <b>${k}</b> per a formar una comissió. Quantes comissions diferents hi ha?`,a:{t:'num',v:c},st:['L\'ordre no importa (la comissió és la mateixa): combinacions.',`C<sub>${n},${k}</sub> = (${[...Array(k).keys()].map(i=>n-i).join(' · ')}) / ${k}! = ${v} / ${fact(k)} = <b>${c}</b>`]}}});

add({id:'pb_cond',b:'Probabilitat',n:'Probabilitat condicionada i taules de contingència',
 th:['P(A | B) és la probabilitat que passe A <b>sabent</b> que ha passat B: P(A | B) = P(A i B) / P(B).','En una taula de contingència, mira només la fila o columna de la condició i dividix.','Dos successos són <b>independents</b> si P(A | B) = P(A).'],
 g(R,L){const a=R.i(4,15),b=R.i(4,15),c=R.i(4,15),d=R.i(4,15);// files: nois/xiques; columnes: esport sí/no
  const tab=`<table style="border-collapse:collapse;margin:8px 0">${[['','Fa esport','No en fa'],['Xics',a,b],['Xiques',c,d]].map(r=>`<tr>${r.map(x=>`<td style="border:1px solid var(--line);padding:4px 10px">${x}</td>`).join('')}</tr>`).join('')}</table>`;
  const T=R.i(0,2);
  if(T===0){const v=r2(c/(c+d));return{q:`${tab}Triem una persona a l'atzar. Sabent que és una <b>xica</b>, quina és la probabilitat que <b>faça esport</b>? (amb dos decimals)`,a:{t:'num',v,tol:0.011},st:[`Només mirem les xiques: ${c} + ${d} = ${c+d}.`,`P = ${c} / ${c+d} ≈ <b>${fmt(v)}</b>`]}}
  if(T===1){const v=r2(a/(a+c));return{q:`${tab}Sabent que una persona <b>fa esport</b>, quina és la probabilitat que siga un <b>xic</b>? (amb dos decimals)`,a:{t:'num',v,tol:0.011},st:[`Només mirem la columna dels que fan esport: ${a} + ${c} = ${a+c}.`,`P = ${a} / ${a+c} ≈ <b>${fmt(v)}</b>`]}}
  const t=a+b+c+d,v=r2(b/t);return{q:`${tab}Triem una persona a l'atzar entre totes. Quina és la probabilitat que siga un <b>xic que no fa esport</b>? (amb dos decimals)`,a:{t:'num',v,tol:0.011},st:[`Total: ${t} persones.`,`P = ${b} / ${t} ≈ <b>${fmt(v)}</b>`]}}});

/* ---------- funció exponencial ---------- */
add({id:'fn_exp',b:'Funcions',n:'Creixement exponencial i interés compost',
 th:['Una funció exponencial és y = k · a<sup>x</sup>. Si a &gt; 1 creix; si 0 &lt; a &lt; 1 decreix.','Augment d\'un r % cada període: es multiplica per (1 + r/100).','<b>Interés compost</b>: C<sub>final</sub> = C · (1 + r/100)<sup>t</sup>.'],
 g(R,L){const T=R.i(0,2);
  if(T===0){const k=R.p([2,3,5]),a=R.p([2,3]),x=R.i(1,5);return{q:`Si f(x) = ${k} · ${a}<sup>x</sup>, quant val <b>f(${x})</b>?`,a:{t:'num',v:k*a**x},st:[`f(${x}) = ${k} · ${a}<sup>${x}</sup> = ${k} · ${a**x} = <b>${fmt(k*a**x)}</b>`]}}
  if(T===1){const C=R.p([1000,2000,5000]),r=R.p([2,3,4,5]),t=R.i(2,4);const v=r2(C*(1+r/100)**t);return{q:`Deposites <b>${fmt(C)} €</b> al <b>${r} %</b> d'interés compost anual. Quants diners tindràs als <b>${t} anys</b>? (arredonix als cèntims)`,a:{t:'num',v,u:'€',tol:0.02},u:'€',st:[`C = ${fmt(C)} · (1 + ${r}/100)<sup>${t}</sup> = ${fmt(C)} · ${fmt(1+r/100)}<sup>${t}</sup>`,`= <b>${fmt(v)} €</b>`]}}
  const p=R.p([1000,2000,5000]),r=R.p([10,20,50]);const v=p*(1+r/100)**2;return{q:`Una població de <b>${fmt(p)}</b> habitants creix un <b>${r} %</b> cada any. Quants habitants tindrà d'ací a <b>2 anys</b>?`,a:{t:'num',v:r2(v),tol:0.5},st:[`Cada any es multiplica per ${fmt(1+r/100)}.`,`${fmt(p)} · ${fmt(1+r/100)}<sup>2</sup> = <b>${fmt(r2(v))}</b>`]}}});
})();
