// Continguts de 2n d'ESO per al nivell avançat d'Emma: polinomis i identitats notables,
// equacions de segon grau, sistemes, semblança i Tales, escales, volums i funcions lineals.
(function(){const{add,fmt,F}=M;const sg=M.sg;
const NOMS=['Pau','Laia','Joan','Aina','Vicent','Neus','Àlex','Carla','Hugo','Martina'];
const term=(c,v,first)=>{if(c===0)return'';const s=c<0?(first?'−':' − '):(first?'':' + ');const a=Math.abs(c);return s+(v&&a===1?'':a)+v};
const pol=cs=>{let s='',f=true;for(const[c,v]of cs){const t=term(c,v,f);if(t){s+=t;f=false}}return s||'0'};

add({id:'q_notables',b:'Àlgebra',n:'Identitats notables',
 th:['(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>','(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>','(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>'],
 g(R,L){const a=R.i(1,R.d===1?1:3),b=R.i(1,9),T=R.i(0,2);const ax=a===1?'x':a+'x';
  const q=T===0?`(${ax} + ${b})<sup>2</sup>`:T===1?`(${ax} − ${b})<sup>2</sup>`:`(${ax} + ${b})(${ax} − ${b})`;
  const c2=a*a,c1=T===0?2*a*b:T===1?-2*a*b:0,c0=T===2?-b*b:b*b;
  return{q:`Desenvolupa <b>${q}</b>. Escriu els coeficients de x<sup>2</sup>, de x i el terme independent.`,a:{t:'multi',f:[{l:'x²',v:c2},{l:'x',v:c1},{l:'nombre',v:c0}]},
   st:[T===2?'Suma per diferència = diferència de quadrats.':`Quadrat d'una ${T===0?'suma':'diferència'}: primer al quadrat ${T===0?'+':'−'} doble del primer pel segon + segon al quadrat.`,`= <b>${pol([[c2,'x<sup>2</sup>'],[c1,'x'],[c0,'']])}</b>`]}}});

add({id:'q_eq2inc',b:'Àlgebra',n:'Equacions de 2n grau incompletes',
 th:['ax<sup>2</sup> = c → x<sup>2</sup> = c/a → x = ±√(c/a). Hi ha dues solucions.','ax<sup>2</sup> + bx = 0 → traiem factor comú: x(ax + b) = 0 → x = 0 o x = −b/a.'],
 g(R,L){if(R.ch(.5)){const a=R.i(1,R.d===1?1:4),r=R.i(1,9),c=a*r*r;const k=R.d===3?R.i(1,20):0;
   return{q:`Resol: <b>${a===1?'':a}x<sup>2</sup>${k?' − '+k:''} = ${c-k}</b>${k?'':''}. Escriu les dues solucions.`,a:{t:'multi',any:true,f:[{l:'x₁',v:r},{l:'x₂',v:-r}]},st:[...(k?[`Passem el ${k}: ${a===1?'':a}x<sup>2</sup> = ${c}`]:[]),`x<sup>2</sup> = ${c} : ${a} = ${r*r}`,`x = ±√${r*r} = <b>±${r}</b>`]}}
  const a=R.i(1,5),r=R.i(-9,9)||3,b=-a*r;
  return{q:`Resol: <b>${pol([[a,'x<sup>2</sup>'],[b,'x']])} = 0</b>. Escriu les dues solucions.`,a:{t:'multi',any:true,f:[{l:'x₁',v:0},{l:'x₂',v:r}]},st:[`Factor comú: x(${pol([[a,'x'],[b,'']])}) = 0`,`x = 0, o bé ${pol([[a,'x'],[b,'']])} = 0 → x = ${fmt(r)}`,`Solucions: <b>0 i ${fmt(r)}</b>`]}}});

add({id:'q_eq2',b:'Àlgebra',n:'Equacions de 2n grau completes',
 th:['ax<sup>2</sup> + bx + c = 0 → x = (−b ± √(b<sup>2</sup> − 4ac)) / 2a','El discriminant Δ = b<sup>2</sup> − 4ac diu quantes solucions hi ha: Δ > 0 dues, Δ = 0 una, Δ < 0 cap.'],
 g(R,L){const a=R.d===3?R.i(1,3):1;let r1=R.i(-8,8),r2=R.i(-8,8);if(r1===r2)r2=r1+R.p([-3,2]);
  const b=-a*(r1+r2),c=a*r1*r2,D=b*b-4*a*c;
  return{q:`Resol: <b>${pol([[a,'x<sup>2</sup>'],[b,'x'],[c,'']])} = 0</b>. Escriu les dues solucions.`,a:{t:'multi',any:true,f:[{l:'x₁',v:r1},{l:'x₂',v:r2}]},
   st:[`a = ${a}, b = ${b}, c = ${c}`,`Δ = (${b})<sup>2</sup> − 4 · ${a} · (${c}) = ${D}; √${D} = ${Math.sqrt(D)}`,`x = (${-b} ± ${Math.sqrt(D)}) / ${2*a}`,`x₁ = <b>${Math.max(r1,r2)}</b>, x₂ = <b>${Math.min(r1,r2)}</b>`]}}});

add({id:'q_sistema',b:'Àlgebra',n:'Sistemes d\'equacions',
 th:['<b>Substitució</b>: aïlla una incògnita en una equació i substitueix-la en l\'altra.','<b>Reducció</b>: multiplica les equacions perquè una incògnita tinga coeficients oposats i suma-les.','Comprova la solució en les dues equacions.'],
 g(R,L){const x=R.i(-6,9),y=R.i(-6,9);const a=R.d===1?1:R.i(1,4),b=R.i(1,4)*R.p([1,-1]),c=R.i(1,4),d=R.d===1?1:R.i(1,4)*R.p([1,-1]);
  if(a*d-b*c===0)return this.g(R,L);const e1=a*x+b*y,e2=c*x+d*y;const eq=(p,q,r)=>`${pol([[p,'x'],[q,'y']])} = ${fmt(r)}`;
  return{q:`Resol el sistema:<br><b>${eq(a,b,e1)}</b><br><b>${eq(c,d,e2)}</b>`,a:{t:'multi',f:[{l:'x',v:x},{l:'y',v:y}]},
   st:[`Per exemple, per reducció: multipliquem la 1a per ${c} i la 2a per ${a} perquè la x tinga el mateix coeficient.`,`${c*a}x ${c*b<0?'−':'+'} ${Math.abs(c*b)}y = ${c*e1} i ${a*c}x ${a*d<0?'−':'+'} ${Math.abs(a*d)}y = ${a*e2}`,`Restem: ${c*b-a*d}y = ${c*e1-a*e2} → y = <b>${y}</b>`,`Substituïm i trobem x = <b>${x}</b>. Comprova: ${a}·${sg(x)} ${b<0?'−':'+'} ${Math.abs(b)}·${sg(y)} = ${e1} ✓`]}}});

add({id:'pr_sistema',b:'Problemes',n:'Problemes amb sistemes',
 th:['Tria dues incògnites (x i y) i escriu què vol dir cada una.','Busca dues relacions en l\'enunciat: seran les dues equacions.'],
 g(R,L){const T=R.i(0,2);
  if(T===0){const g=R.i(4,20),c=R.i(3,15);return{q:`En una granja hi ha gallines i conills. En total hi ha <b>${g+c} caps</b> i <b>${2*g+4*c} potes</b>. Quantes gallines i quants conills hi ha?`,a:{t:'multi',f:[{l:'Gallines',v:g},{l:'Conills',v:c}]},st:['x = gallines, y = conills.',`x + y = ${g+c}; 2x + 4y = ${2*g+4*c}`,`De la 1a, x = ${g+c} − y. Substituïm: 2(${g+c} − y) + 4y = ${2*g+4*c} → 2y = ${2*c} → y = ${c}`,`<b>${g} gallines i ${c} conills</b>`]}}
  if(T===1){const a=R.i(2,8),b=R.i(10,30),na=R.i(5,15),nb=R.i(3,12);return{q:`En una caixa hi ha monedes de <b>${a} €</b> i bitllets de <b>${b} €</b>. En total són <b>${na+nb}</b> i sumen <b>${a*na+b*nb} €</b>. Quantes monedes i quants bitllets hi ha?`,a:{t:'multi',f:[{l:'Monedes',v:na},{l:'Bitllets',v:nb}]},st:['x = monedes, y = bitllets.',`x + y = ${na+nb}; ${a}x + ${b}y = ${a*na+b*nb}`,`x = ${na+nb} − y → ${a}(${na+nb} − y) + ${b}y = ${a*na+b*nb} → ${b-a}y = ${(b-a)*nb} → y = ${nb}`,`<b>${na} monedes i ${nb} bitllets</b>`]}}
  const n=R.p(NOMS),f=R.i(30,45),s=R.i(8,15);return{q:`${n} i son pare sumen <b>${f+s} anys</b>. El pare té <b>${f-s} anys més</b> que ${n}. Quants anys té cada un?`,a:{t:'multi',f:[{l:n,v:s},{l:'Pare',v:f}]},st:[`x = edat de ${n}, y = edat del pare.`,`x + y = ${f+s}; y − x = ${f-s}`,`Sumem: 2y = ${2*f} → y = ${f}; x = ${s}`,`<b>${n}: ${s} anys; pare: ${f} anys</b>`]}}});

add({id:'g_tales',b:'Geometria',n:'Semblança i teorema de Tales',
 th:['Dos triangles són <b>semblants</b> si tenen els angles iguals; llavors els costats són proporcionals.','Raó de semblança k = costat gran / costat menut.','Tales: rectes paral·leles tallades per dues secants determinen segments proporcionals.'],
 g(R,L){const T=R.i(0,1);
  if(T===0){const a=R.i(2,9),b=R.i(3,12),k=R.p([2,3,1.5,2.5]),A=a*k,B=b*k;const f=M.svg(360,150,`<polygon points="20,130 ${20+a*9},130 20,${130-b*8}" fill="var(--c,#1f5fbf)" fill-opacity=".2" stroke="var(--c,#1f5fbf)" stroke-width="3"/><text x="${20+a*4.5}" y="146" text-anchor="middle" font-size="14">${fmt(a)}</text><text x="8" y="${130-b*4}" font-size="14">${b}</text><polygon points="170,130 ${170+Math.min(A,20)*9},130 170,${130-Math.min(B,15)*8}" fill="var(--c,#1f5fbf)" fill-opacity=".2" stroke="var(--c,#1f5fbf)" stroke-width="3"/><text x="${170+Math.min(A,20)*4.5}" y="146" text-anchor="middle" font-size="14">${fmt(A)}</text><text x="155" y="${130-Math.min(B,15)*4}" font-size="14">?</text>`);
   return{q:`Els dos triangles són <b>semblants</b>. Quant fa el costat marcat amb ?`,fig:f,a:{t:'num',v:B},st:[`Raó de semblança: ${fmt(A)} : ${fmt(a)} = ${fmt(k)}`,`? = ${b} × ${fmt(k)} = <b>${fmt(B)}</b>`]}}
  const a=R.i(2,8),b=R.i(2,8),c=R.i(3,10),d=M.rnd(b*c/a);if(!Number.isInteger(d*10))return this.g(R,L);
  return{q:`Unes rectes paral·leles tallen dues secants. En una secant els segments fan <b>${a} cm</b> i <b>${b} cm</b>; en l'altra, el segment que correspon al de ${a} cm fa <b>${c} cm</b>. Quant fa l'altre?`,a:{t:'num',v:d,u:'cm'},u:'cm',st:[`Tales: ${a} / ${b} = ${c} / x`,`x = ${b} · ${c} / ${a} = <b>${fmt(d)} cm</b>`]}}});

add({id:'g_escala',b:'Mesura',n:'Escales: plànols i mapes',
 th:['Escala 1 : 50.000 vol dir que 1 cm del mapa són 50.000 cm reals (= 500 m).','Distància real = distància al mapa × escala.','Passa a m o km dividint entre 100 o 100.000.'],
 g(R,L){const e=R.p([10000,25000,50000,100000,200000]),cm=R.i(2,15)+R.p([0,0.5]);const real=cm*e,km=real/100000;
  if(R.ch(.5))return{q:`En un mapa a escala <b>1 : ${fmt(e)}</b>, dos pobles estan a <b>${fmt(cm)} cm</b>. Quina és la distància real en <b>km</b>?`,a:{t:'num',v:M.rnd(km,3),u:'km'},u:'km',st:[`${fmt(cm)} × ${fmt(e)} = ${fmt(real)} cm`,`${fmt(real)} cm : 100.000 = <b>${fmt(M.rnd(km,3))} km</b>`]};
  return{q:`Dos pobles que estan a <b>${fmt(M.rnd(km,3))} km</b> apareixen a <b>${fmt(cm)} cm</b> al mapa. Quina és l'escala? Escriu el nombre que va darrere de «1 :».`,a:{t:'num',v:e},st:[`${fmt(M.rnd(km,3))} km = ${fmt(real)} cm`,`${fmt(real)} : ${fmt(cm)} = <b>${fmt(e)}</b> → escala 1 : ${fmt(e)}`]}}});

add({id:'v_volum',b:'Mesura',n:'Volums de cossos geomètrics',
 th:['Prisma i cilindre: V = àrea de la base × altura.','Piràmide i con: V = (àrea de la base × altura) / 3.','1 dm³ = 1 litre; 1 m³ = 1.000 litres.'],
 g(R,L){const T=R.i(0,R.d===1?1:4);
  if(T===0){const a=R.i(2,12);return{q:`Calcula el volum d'un <b>cub</b> d'aresta <b>${a} cm</b>.`,a:{t:'num',v:a**3,u:'cm³'},u:'cm³',st:[`V = a<sup>3</sup> = ${a} · ${a} · ${a} = <b>${a**3} cm³</b>`]}}
  if(T===1){const a=R.i(2,15),b=R.i(2,12),c=R.i(2,10);return{q:`Una piscina té forma d'ortoedre de <b>${a} m × ${b} m × ${c} m</b>. Quants <b>litres</b> d'aigua hi caben?`,a:{t:'num',v:a*b*c*1000,u:'L'},u:'L',st:[`V = ${a} · ${b} · ${c} = ${a*b*c} m³`,`1 m³ = 1.000 L → <b>${fmt(a*b*c*1000)} L</b>`]}}
  if(T===2){const r=R.i(1,10),h=R.i(2,20),v=M.rnd(3.14*r*r*h,2);return{q:`Calcula el volum d'un <b>cilindre</b> de radi <b>${r} cm</b> i altura <b>${h} cm</b> (usa π = 3,14).`,a:{t:'num',v,u:'cm³',tol:0.05},u:'cm³',st:[`Base: π · r<sup>2</sup> = 3,14 · ${r*r} = ${fmt(M.rnd(3.14*r*r,2))} cm²`,`V = ${fmt(M.rnd(3.14*r*r,2))} · ${h} = <b>${fmt(v)} cm³</b>`]}}
  if(T===3){const a=R.i(2,10)*3,h=R.i(2,12);const v=a*a*h/3;return{q:`Calcula el volum d'una <b>piràmide</b> de base quadrada de costat <b>${a} cm</b> i altura <b>${h} cm</b>.`,a:{t:'num',v,u:'cm³'},u:'cm³',st:[`Base: ${a}<sup>2</sup> = ${a*a} cm²`,`V = ${a*a} · ${h} / 3 = <b>${fmt(v)} cm³</b>`]}}
  const r=R.i(1,6)*3,h=R.i(2,10),v=M.rnd(3.14*r*r*h/3,2);return{q:`Calcula el volum d'un <b>con</b> de radi <b>${r} cm</b> i altura <b>${h} cm</b> (π = 3,14).`,a:{t:'num',v,u:'cm³',tol:0.05},u:'cm³',st:[`Base: 3,14 · ${r*r} = ${fmt(M.rnd(3.14*r*r,2))} cm²`,`V = ${fmt(M.rnd(3.14*r*r,2))} · ${h} / 3 = <b>${fmt(v)} cm³</b>`]}}});

add({id:'fn_lineal',b:'Funcions',n:'Funcions lineals i afins',
 th:['y = mx + n: m és el <b>pendent</b> (quant puja y quan x augmenta 1) i n l\'<b>ordenada a l\'origen</b> (on talla l\'eix Y).','Pendent amb dos punts: m = (y₂ − y₁) / (x₂ − x₁).'],
 g(R,L){const m=R.ni(-4,4),n=R.i(-6,6),T=R.i(0,2);const fx=`y = ${pol([[m,'x'],[n,'']])}`;
  if(T===0){const x=R.i(-5,5);return{q:`Si <b>${fx}</b>, quant val y quan x = ${fmt(x)}?`,a:{t:'num',v:m*x+n},st:[`y = ${fmt(m)}·${sg(x)} ${n<0?'−':'+'} ${Math.abs(n)}`,`= <b>${fmt(m*x+n)}</b>`]}}
  if(T===1){const x1=R.i(-4,2),x2=x1+R.i(1,4),y1=m*x1+n,y2=m*x2+n;return{q:`Una recta passa pels punts <b>(${x1}, ${y1})</b> i <b>(${x2}, ${y2})</b>. Quin és el seu pendent?`,a:{t:'num',v:m},st:[`m = (${y2} − ${sg(y1)}) / (${x2} − ${sg(x1)}) = ${y2-y1} / ${x2-x1}`,`= <b>${fmt(m)}</b>`]}}
  return{q:`Escriu el pendent i l'ordenada a l'origen de <b>${fx}</b>.`,a:{t:'multi',f:[{l:'pendent m',v:m},{l:'ordenada n',v:n}]},st:[`En y = mx + n, m multiplica la x i n és el nombre sol.`,`m = <b>${fmt(m)}</b>, n = <b>${fmt(n)}</b>`]}}});
})();
