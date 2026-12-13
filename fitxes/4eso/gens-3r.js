// Tipus d'exercici propis de 3r d'ESO (curs 2028-29): polinomis, radicals, intervals, progressions,
// funcions quadràtiques, moviments en el pla, cossos de revolució, globus terraqüi i dispersió.
(function(){const{add,fmt}=M;
const NOMS=['Pau','Laia','Joan','Aina','Vicent','Neus','Àlex','Carla','Hugo','Martina'];
const term=(c,v,first)=>{if(c===0)return'';const s=c<0?(first?'−':' − '):(first?'':' + ');const a=Math.abs(c);return s+(v&&a===1?'':a)+v};
const pol=cs=>{let s='',f=true;for(const[c,v]of cs){const t=term(c,v,f);if(t){s+=t;f=false}}return s||'0'};
const X=['','x','x<sup>2</sup>','x<sup>3</sup>'];
const P=cs=>pol(cs.map((c,i)=>[c,X[i]]).reverse()); // cs[i] = coeficient de x^i
const nz=(R,a,b)=>{let v=0;while(!v)v=R.i(a,b);return v};
const par=v=>v<0?`(${fmt(v)})`:fmt(v);
const r2=v=>Math.round(v*100)/100;

/* ---------- polinomis ---------- */
add({id:'pol_suma',b:'Àlgebra',n:'Suma i resta de polinomis',
 th:['Per a sumar polinomis, sumem els <b>monomis semblants</b> (els que tenen la mateixa part literal).','Per a restar, canviem el signe de <b>tots</b> els termes del segon polinomi i sumem.','Ordena el resultat de grau major a menor.'],
 g(R,L){const g=R.d===1?2:3,A=[],B=[];for(let i=0;i<=g;i++){A.push(R.i(-9,9));B.push(R.i(-9,9))}A[g]=nz(R,-6,6);B[g]=nz(R,-6,6);const sub=R.ch(.5);
  const C=A.map((a,i)=>sub?a-B[i]:a+B[i]);const f=[];for(let i=g;i>=0;i--)f.push({l:i?'x'+(i>1?(i===2?'²':'³'):''):'nombre',v:C[i]});
  return{q:`Calcula <b>(${P(A)}) ${sub?'−':'+'} (${P(B)})</b>. Escriu el coeficient de cada terme.`,a:{t:'multi',f},
   st:[sub?`Canviem el signe de tots els termes del segon: ${P(B.map(x=>-x))}.`:'Agrupem els monomis semblants.',...[...Array(g+1).keys()].reverse().map(i=>`${X[i]||'nombres'}: ${fmt(A[i])} ${sub?'−':'+'} ${par(B[i])} = ${fmt(C[i])}`),`Resultat: <b>${P(C)}</b>`]}}});

add({id:'pol_prod',b:'Àlgebra',n:'Producte de polinomis',
 th:['Per a multiplicar polinomis, multipliquem <b>cada terme</b> del primer per <b>cada terme</b> del segon (propietat distributiva).','Després sumem els monomis semblants.','x<sup>a</sup> · x<sup>b</sup> = x<sup>a+b</sup>'],
 g(R,L){const T=R.d===1?0:R.i(0,1);
  if(T===0){const m=nz(R,-5,5),e=R.i(1,2),b=nz(R,-6,6),c=R.i(-9,9),a=nz(R,-4,4);// m x^e (a x + b ... ) -> m x^e · (a x^2 + b x + c)
   const Q=[c,b,a],C=[0,0,0,0,0,0];Q.forEach((q,i)=>C[i+e]+=m*q);const f=[];for(let i=2+e;i>=e;i--)f.push({l:'x'+(i===1?'':i===2?'²':i===3?'³':'⁴'),v:C[i]});
   const mon=(m===1?'':m===-1?'−':fmt(m))+(e===1?'x':'x<sup>2</sup>');
   return{q:`Calcula <b>${mon} · (${P(Q)})</b>. Escriu els coeficients.`,a:{t:'multi',f},st:[`Multipliquem ${mon} per cada terme.`,...Q.map((q,i)=>q?`${mon} · ${pol([[q,X[i]]])} = ${pol([[m*q,i+e===1?'x':`x<sup>${i+e}</sup>`]])}`:'').filter(Boolean)]}}
  const a=nz(R,-4,4),b=nz(R,-7,7),c=nz(R,-4,4),d=nz(R,-7,7);const C2=a*c,C1=a*d+b*c,C0=b*d;
  return{q:`Calcula <b>(${P([b,a])}) · (${P([d,c])})</b>. Escriu els coeficients de x², de x i el terme independent.`,a:{t:'multi',f:[{l:'x²',v:C2},{l:'x',v:C1},{l:'nombre',v:C0}]},
   st:[`${pol([[a,'x']])} · ${pol([[c,'x']])} = ${pol([[C2,'x<sup>2</sup>']])}`,`${pol([[a,'x']])} · ${par(d)} + ${par(b)} · ${pol([[c,'x']])} = ${pol([[C1,'x']])||'0'}`,`${par(b)} · ${par(d)} = ${fmt(C0)}`,`Resultat: <b>${P([C0,C1,C2])}</b>`]}}});

add({id:'pol_factor',b:'Àlgebra',n:'Traure factor comú i factoritzar',
 th:['<b>Factor comú</b>: busquem el mcd dels coeficients i la x amb l\'exponent més menut: 6x<sup>2</sup> + 9x = 3x(2x + 3).','Identitats notables al revés: x<sup>2</sup> + 6x + 9 = (x + 3)<sup>2</sup>; x<sup>2</sup> − 25 = (x + 5)(x − 5).','Comprova sempre multiplicant: has de tornar a l\'expressió inicial.'],
 g(R,L){const T=R.i(0,R.d===1?0:2);
  if(T===0){const k=R.p([2,3,4,5,6]),a=R.i(1,5),b=nz(R,-7,7),e=R.i(1,2);const gc=(p,q)=>q?gc(q,p%q):p;if(gc(a,Math.abs(b))>1)return this.g(R,L);
   const xe=e===1?'x':'x<sup>2</sup>',hi=e===1?'x<sup>2</sup>':'x<sup>3</sup>';const ok=`${k}${xe}(${pol([[a,'x'],[b,'']])})`;
   const expr=pol([[k*a,hi],[k*b,xe]]);
   return{q:`Trau factor comú: <b>${expr}</b>`,a:M.mc(R,ok,[[`${k}(${pol([[a,hi],[b,xe]])})`,'Falta traure també la x, que està en els dos termes.'],[`${k}${xe}(${pol([[a,'x'],[b*k,'']])})`,'Has de dividir els dos termes pel factor comú.'],[`${xe}(${pol([[k*a,'x'],[k*b,'']])})`,'Els coeficients també tenen un factor comú: '+k+'.']]),
    st:[`mcd(${k*a}, ${Math.abs(k*b)}) = ${k} i la x amb exponent menor és ${xe}.`,`Dividim cada terme per ${k}${xe}: ${pol([[a,'x']])} i ${fmt(b)}.`,`<b>${ok}</b>`]}}
  if(T===1){const b=R.i(1,9),s=R.ch(.5);const expr=pol([[1,'x<sup>2</sup>'],[s?2*b:-2*b,'x'],[b*b,'']]);const ok=`(x ${s?'+':'−'} ${b})²`;
   return{q:`Escriu com un quadrat: <b>${expr}</b>`,a:M.mc(R,ok,[[`(x ${s?'−':'+'} ${b})²`,'Mira el signe del terme en x.'],[`(x + ${b})(x − ${b})`,'Això dona una diferència de quadrats, sense terme en x.'],`(x ${s?'+':'−'} ${2*b})²`]),
    st:[`x<sup>2</sup> = x · x i ${b*b} = ${b} · ${b}.`,`El doble producte és 2 · x · ${b} = ${2*b}x, amb signe ${s?'+':'−'}.`,`<b>${ok}</b>`]}}
  const b=R.i(2,12);const ok=`(x + ${b})(x − ${b})`;
  return{q:`Factoritza: <b>x<sup>2</sup> − ${b*b}</b>`,a:M.mc(R,ok,[[`(x − ${b})²`,'(x − b)² té terme en x: −2bx.'],[`(x + ${b})²`,'(x + b)² té terme en x i el nombre és positiu.'],`(x − ${b*b})(x + 1)`]),
   st:[`És una diferència de quadrats: x<sup>2</sup> − ${b}<sup>2</sup>.`,`a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b) → <b>${ok}</b>`]}}});

add({id:'pol_residu',b:'Àlgebra',n:'Teorema del residu i arrels',
 th:['<b>Teorema del residu</b>: el residu de dividir P(x) entre (x − a) és P(a).','Si P(a) = 0, aleshores <b>a és una arrel</b> de P(x) i (x − a) és un factor.','Les arrels enteres d\'un polinomi amb coeficients enters són divisors del terme independent.','La regla de Ruffini permet fer la divisió entre (x − a) ràpidament.'],
 g(R,L){const g=R.d===3?3:2,C=[];for(let i=0;i<=g;i++)C.push(R.i(-6,6));C[g]=nz(R,-3,3);const a=nz(R,-3,3);
  let v=0;for(let i=g;i>=0;i--)v=v*a+C[i];
  const div=a>0?`x − ${a}`:`x + ${-a}`;
  const T=R.ch(.35);
  if(T){// és arrel?
   const ok=v===0;return{q:`És <b>x = ${fmt(a)}</b> una arrel del polinomi P(x) = <b>${P(C)}</b>?`,a:M.yn(R,ok),st:[`Calculem P(${fmt(a)}) substituint x per ${fmt(a)}.`,`P(${fmt(a)}) = ${fmt(v)}`,ok?'Com que dona 0, <b>sí</b> que és una arrel.':'No dona 0, així que <b>no</b> és una arrel.']}}
  return{q:`Quin és el residu de dividir P(x) = <b>${P(C)}</b> entre <b>(${div})</b>?`,a:{t:'num',v},st:[`Pel teorema del residu, el residu és P(${fmt(a)}).`,`Substituïm x per ${fmt(a)}: P(${fmt(a)}) = <b>${fmt(v)}</b>.`]}}});

/* ---------- radicals i intervals ---------- */
add({id:'r_radicals',b:'Potències',n:'Radicals: simplificar i operar',
 th:['√(a<sup>2</sup> · b) = a√b: traiem fora de l\'arrel els factors que estan al quadrat. Per exemple, √50 = √(25 · 2) = 5√2.','Només podem sumar radicals <b>semblants</b> (amb el mateix radicand): 3√2 + 5√2 = 8√2.','√a · √b = √(a · b) i √a : √b = √(a : b).'],
 g(R,L){const T=R.i(0,R.d===1?0:2);const rads=[2,3,5,6,7];
  if(T===0){const k=R.i(2,R.d===3?9:6),m=R.p(rads),n=k*k*m;return{q:`Simplifica <b>√${n}</b> = a√b. Escriu a i b.`,a:{t:'multi',f:[{l:'a (fora)',v:k},{l:'b (dins)',v:m}]},st:[`Descomponem: ${n} = ${k*k} · ${m} = ${k}<sup>2</sup> · ${m}.`,`El ${k}<sup>2</sup> ix fora com a ${k}: <b>${k}√${m}</b>.`]}}
  if(T===1){const m=R.p(rads),a=R.i(2,4),b=R.i(2,4),c=R.i(1,9),d=nz(R,-9,9),s1=c*a,s2=d*b;// c√(a²m) + d√(b²m)
   const tot=c*a+d*b;return{q:`Calcula: <b>${c}√${a*a*m} ${d<0?'−':'+'} ${Math.abs(d)}√${b*b*m}</b> = k√${m}. Quant val k?`,a:{t:'num',v:tot},st:[`√${a*a*m} = ${a}√${m}, així que ${c}√${a*a*m} = ${s1}√${m}.`,`√${b*b*m} = ${b}√${m}, així que ${d<0?'−':''}${Math.abs(d)}√${b*b*m} = ${fmt(s2)}√${m}.`,`Són semblants: ${s1} ${s2<0?'−':'+'} ${Math.abs(s2)} = <b>${fmt(tot)}</b> → ${fmt(tot)}√${m}.`]}}
  const a=R.p([2,3,5,6,8,10,12]),k=R.p([2,3,5]);const b=a*k*k;// √a·√b = √(a²k²) = a k
  return{q:`Calcula: <b>√${a} · √${b}</b>`,a:{t:'num',v:a*k},st:[`√${a} · √${b} = √(${a} · ${b}) = √${a*b}.`,`${a*b} = ${a*k}<sup>2</sup>, així que √${a*b} = <b>${a*k}</b>.`]}}});

add({id:'n_interval',b:'Nombres',n:'Intervals i semirectes',
 th:['[a, b]: els nombres entre a i b, <b>incloent-hi</b> a i b (a ≤ x ≤ b).','(a, b): entre a i b, <b>sense</b> a ni b (a &lt; x &lt; b).','[a, +∞): x ≥ a. (−∞, a): x &lt; a. A l\'infinit sempre va parèntesi.','En la recta: punt ple = inclòs, punt buit = no inclòs.'],
 g(R,L){const a=R.i(-8,4),b=a+R.i(2,9);const T=R.i(0,5);
  const D=[[`${a} ≤ x ≤ ${b}`,`[${a}, ${b}]`],[`${a} &lt; x &lt; ${b}`,`(${a}, ${b})`],[`${a} ≤ x &lt; ${b}`,`[${a}, ${b})`],[`${a} &lt; x ≤ ${b}`,`(${a}, ${b}]`],[`x ≥ ${a}`,`[${a}, +∞)`],[`x &lt; ${b}`,`(−∞, ${b})`]];
  const[ine,ok]=D[T];const wr=D.filter((_,j)=>j!==T).map(x=>x[1]);
  const inv=R.ch(.4);
  if(inv)return{q:`Quina desigualtat correspon a l'interval <b>${ok.replace(/-/g,'−')}</b>?`,a:M.mc(R,ine.replace(/-/g,'−'),R.sh(D.filter((_,j)=>j!==T).map(x=>x[0].replace(/-/g,'−'))).slice(0,3)),st:['Claudàtor [ ] = l\'extrem està inclòs (≤ o ≥).','Parèntesi ( ) = no està inclòs (&lt; o &gt;).',`<b>${ok.replace(/-/g,'−')}</b> ↔ <b>${ine.replace(/-/g,'−')}</b>`]};
  return{q:`Escriu com un interval: <b>${ine.replace(/-/g,'−')}</b>`,a:M.mc(R,ok.replace(/-/g,'−'),R.sh(wr).slice(0,3).map(x=>x.replace(/-/g,'−'))),st:['Si l\'extrem està inclòs (≤, ≥), claudàtor; si no (&lt;, &gt;), parèntesi.','Amb l\'infinit sempre parèntesi.',`<b>${ok.replace(/-/g,'−')}</b>`]}}});

/* ---------- successions i progressions ---------- */
add({id:'su_arit',b:'Àlgebra',n:'Progressions aritmètiques',
 th:['En una <b>progressió aritmètica</b> cada terme s\'obté sumant al anterior un nombre fix, la <b>diferència</b> d.','Terme general: a<sub>n</sub> = a<sub>1</sub> + (n − 1) · d.','Suma dels n primers termes: S<sub>n</sub> = (a<sub>1</sub> + a<sub>n</sub>) · n / 2.'],
 g(R,L){const a1=R.i(-10,15),d=nz(R,-6,8),T=R.i(0,R.d===1?1:3);const t=n=>a1+(n-1)*d;const seq=[1,2,3,4].map(t).map(x=>fmt(x)).join(', ');
  if(T===0){const n=R.i(8,R.d===3?60:25);return{q:`Progressió aritmètica: <b>${seq}, …</b> Quant val el terme <b>a<sub>${n}</sub></b>?`,a:{t:'num',v:t(n)},st:[`d = ${fmt(t(2))} − ${par(a1)} = ${fmt(d)}.`,`a<sub>${n}</sub> = ${fmt(a1)} + (${n} − 1) · ${par(d)} = ${fmt(a1)} + ${par((n-1)*d)} = <b>${fmt(t(n))}</b>`]}}
  if(T===1){return{q:`Escriu el terme general de la progressió <b>${seq}, …</b> com a<sub>n</sub> = p · n + q. Quant valen p i q?`,a:{t:'multi',f:[{l:'p',v:d},{l:'q',v:a1-d}]},st:[`d = ${fmt(d)} i a<sub>1</sub> = ${fmt(a1)}.`,`a<sub>n</sub> = ${fmt(a1)} + (n − 1) · ${par(d)} = ${fmt(d)}n ${a1-d<0?'−':'+'} ${Math.abs(a1-d)}.`,`<b>p = ${fmt(d)}, q = ${fmt(a1-d)}</b>`]}}
  if(T===2){const n=R.i(6,20),an=t(n),S=(a1+an)*n/2;return{q:`Calcula la suma dels <b>${n} primers termes</b> de la progressió <b>${seq}, …</b>`,a:{t:'num',v:S},st:[`a<sub>${n}</sub> = ${fmt(a1)} + ${n-1} · ${par(d)} = ${fmt(an)}.`,`S<sub>${n}</sub> = (${fmt(a1)} + ${par(an)}) · ${n} / 2 = <b>${fmt(S)}</b>`]}}
  const nm=R.p(NOMS),e=R.p([5,10,20]),s0=R.p([20,30,50]),w=R.i(8,20);const tot=s0+(w-1)*e;
  return{q:`${nm} estalvia ${s0} € la primera setmana i cada setmana ${e} € més que l'anterior. Quant estalviarà la <b>setmana ${w}</b>?`,a:{t:'num',v:tot,u:'€'},u:'€',st:[`És una progressió aritmètica amb a<sub>1</sub> = ${s0} i d = ${e}.`,`a<sub>${w}</sub> = ${s0} + ${w-1} · ${e} = <b>${tot} €</b>`]}}});

add({id:'su_geom',b:'Àlgebra',n:'Progressions geomètriques',
 th:['En una <b>progressió geomètrica</b> cada terme s\'obté multiplicant l\'anterior per un nombre fix, la <b>raó</b> r.','Terme general: a<sub>n</sub> = a<sub>1</sub> · r<sup>n − 1</sup>.','Si r &gt; 1 els termes creixen molt ràpid (creixement exponencial).'],
 g(R,L){const a1=R.p([1,2,3,5]),r=R.p(R.d===1?[2,3]:[2,3,-2,10]),T=R.i(0,2);const t=n=>a1*r**(n-1);const seq=[1,2,3,4].map(t).map(x=>fmt(x)).join(', ');
  if(T===0){const n=R.i(5,R.d===3?9:7);return{q:`Progressió geomètrica: <b>${seq}, …</b> Quant val <b>a<sub>${n}</sub></b>?`,a:{t:'num',v:t(n)},st:[`r = ${fmt(t(2))} : ${fmt(a1)} = ${fmt(r)}.`,`a<sub>${n}</sub> = ${fmt(a1)} · ${par(r)}<sup>${n-1}</sup> = ${fmt(a1)} · ${fmt(r**(n-1))} = <b>${fmt(t(n))}</b>`]}}
  if(T===1){return{q:`Quina és la <b>raó</b> de la progressió geomètrica <b>${seq}, …</b>?`,a:{t:'num',v:r},st:[`Dividim un terme entre l'anterior: ${fmt(t(3))} : ${par(t(2))} = <b>${fmt(r)}</b>.`]}}
  const h=R.p([2,3,4,5]),b0=R.p([10,50,100]);const n=h;const tot=b0*2**n;
  return{q:`Una colònia de bacteris es duplica cada hora. Si ara n'hi ha ${b0}, quants n'hi haurà d'ací a <b>${h} hores</b>?`,a:{t:'num',v:tot},st:[`És una progressió geomètrica de raó 2.`,`${b0} · 2<sup>${h}</sup> = ${b0} · ${2**h} = <b>${fmt(tot)}</b>`]}}});

/* ---------- funcions quadràtiques ---------- */
add({id:'fn_quad',b:'Funcions',n:'Funcions quadràtiques (paràboles)',
 th:['La gràfica de y = ax<sup>2</sup> + bx + c és una <b>paràbola</b>.','Si a &gt; 0 obri cap amunt (∪); si a &lt; 0, cap avall (∩).','<b>Vèrtex</b>: x<sub>v</sub> = −b / (2a); y<sub>v</sub> s\'obté substituint.','Tall amb l\'eix Y: (0, c). Talls amb l\'eix X: resolent ax<sup>2</sup> + bx + c = 0.'],
 g(R,L){const a=R.p(R.d===1?[1,-1]:[1,-1,2,-2]),xv=R.i(-4,4),k=R.i(-6,6);const b=-2*a*xv,c=a*xv*xv+k;const f=`y = ${pol([[a,'x<sup>2</sup>'],[b,'x'],[c,'']])}`;const T=R.i(0,2);
  if(T===0)return{q:`Calcula el <b>vèrtex</b> de la paràbola <b>${f}</b>.`,a:{t:'multi',f:[{l:'x',v:xv},{l:'y',v:k}]},st:[`x<sub>v</sub> = −b / (2a) = ${fmt(-b)} / ${fmt(2*a)} = ${fmt(xv)}.`,`y<sub>v</sub> = ${fmt(a)}·${par(xv)}<sup>2</sup> ${b<0?'−':'+'} ${Math.abs(b)}·${par(xv)} ${c<0?'−':'+'} ${Math.abs(c)} = ${fmt(k)}.`,`Vèrtex: <b>(${fmt(xv)}, ${fmt(k)})</b>`]};
  if(T===1)return{q:`On talla la paràbola <b>${f}</b> l'eix Y? Escriu l'ordenada del punt (0, ?).`,a:{t:'num',v:c},st:['En l\'eix Y, x = 0.',`y = ${fmt(a)}·0 + ${fmt(b)}·0 + ${fmt(c)} = <b>${fmt(c)}</b> → (0, ${fmt(c)})`]};
  const up=a>0;return{q:`La paràbola <b>${f}</b>, cap on s'obri i el vèrtex és un màxim o un mínim?`,a:M.mc(R,up?'Cap amunt; mínim':'Cap avall; màxim',[up?['Cap avall; màxim','Mira el signe de a: és positiu.']:['Cap amunt; mínim','Mira el signe de a: és negatiu.'],up?'Cap amunt; màxim':'Cap avall; mínim',up?'Cap avall; mínim':'Cap amunt; màxim']),st:[`a = ${fmt(a)} ${up?'&gt;':'&lt;'} 0.`,up?'Obri cap amunt (∪) i el vèrtex és el punt més baix: <b>mínim</b>.':'Obri cap avall (∩) i el vèrtex és el punt més alt: <b>màxim</b>.']}}});

/* ---------- geometria ---------- */
add({id:'g_mov',b:'Geometria',n:'Moviments en el pla: translacions, girs i simetries',
 th:['<b>Translació</b> de vector v = (a, b): el punt (x, y) va a (x + a, y + b).','<b>Simetria</b> respecte de l\'eix X: (x, y) → (x, −y). Respecte de l\'eix Y: (x, y) → (−x, y).','<b>Gir</b> de 180° amb centre l\'origen: (x, y) → (−x, −y). Gir de 90° (sentit antihorari): (x, y) → (−y, x).'],
 g(R,L){const x=nz(R,-7,7),y=nz(R,-7,7),T=R.i(0,R.d===1?1:3);let q,nx,ny,st;
  if(T===0){const a=nz(R,-6,6),b=nz(R,-6,6);nx=x+a;ny=y+b;q=`Aplica la translació de vector <b>v = (${fmt(a)}, ${fmt(b)})</b> al punt <b>P(${fmt(x)}, ${fmt(y)})</b>.`;st=[`Sumem el vector: (${fmt(x)} + ${par(a)}, ${fmt(y)} + ${par(b)}).`]}
  else if(T===1){const ex=R.ch(.5);nx=ex?x:-x;ny=ex?-y:y;q=`Troba el simètric del punt <b>P(${fmt(x)}, ${fmt(y)})</b> respecte de l'<b>eix ${ex?'X':'Y'}</b>.`;st=[ex?'Respecte de l\'eix X canvia de signe la y.':'Respecte de l\'eix Y canvia de signe la x.']}
  else if(T===2){nx=-x;ny=-y;q=`Gira <b>180°</b> el punt <b>P(${fmt(x)}, ${fmt(y)})</b> amb centre l'origen.`;st=['Un gir de 180° canvia el signe de les dues coordenades.']}
  else{nx=-y;ny=x;q=`Gira <b>90°</b> en sentit antihorari el punt <b>P(${fmt(x)}, ${fmt(y)})</b> amb centre l'origen.`;st=['Gir de 90° antihorari: (x, y) → (−y, x).']}
  st.push(`P' = <b>(${fmt(nx)}, ${fmt(ny)})</b>`);return{q:q+' Escriu les coordenades del punt transformat.',a:{t:'multi',f:[{l:'x',v:nx},{l:'y',v:ny}]},st}}});

add({id:'g_cossos3',b:'Mesura',n:'Cilindre, con i esfera',
 th:['<b>Cilindre</b>: V = π r<sup>2</sup> h. Àrea lateral = 2π r h.','<b>Con</b>: V = π r<sup>2</sup> h / 3.','<b>Esfera</b>: V = 4/3 π r<sup>3</sup>. Àrea = 4π r<sup>2</sup>.','Usa π ≈ 3,14 i arredonix a les centèsimes.'],
 g(R,L){const T=R.i(0,R.d===1?1:3),r=R.i(1,R.d===3?12:6),h=R.i(2,15),pi=3.14;let q,v,st,u='cm³';
  if(T===0){v=pi*r*r*h;q=`Calcula el volum d'un <b>cilindre</b> de radi <b>${r} cm</b> i altura <b>${h} cm</b> (π ≈ 3,14).`;st=[`V = π · r<sup>2</sup> · h = 3,14 · ${r*r} · ${h}`]}
  else if(T===1){v=pi*r*r*h/3;q=`Calcula el volum d'un <b>con</b> de radi <b>${r} cm</b> i altura <b>${h} cm</b> (π ≈ 3,14).`;st=[`V = π · r<sup>2</sup> · h / 3 = 3,14 · ${r*r} · ${h} / 3`]}
  else if(T===2){v=4/3*pi*r**3;q=`Calcula el volum d'una <b>esfera</b> de radi <b>${r} cm</b> (π ≈ 3,14).`;st=[`V = 4/3 · π · r<sup>3</sup> = 4/3 · 3,14 · ${r**3}`]}
  else{v=4*pi*r*r;u='cm²';q=`Calcula l'<b>àrea</b> d'una esfera de radi <b>${r} cm</b> (π ≈ 3,14).`;st=[`A = 4 · π · r<sup>2</sup> = 4 · 3,14 · ${r*r}`]}
  v=r2(v);st.push(`= <b>${fmt(v)} ${u}</b>`);return{q,a:{t:'num',v,u,tol:0.02},u,st}}});

add({id:'g_globus',b:'Geometria',n:'El globus terraqüi: coordenades i fusos',
 th:['<b>Latitud</b>: distància en graus a l\'equador (0° a 90°, nord o sud). Es mesura sobre els meridians.','<b>Longitud</b>: distància en graus al meridià de Greenwich (0° a 180°, est o oest).','La Terra gira 360° en 24 hores: cada <b>15°</b> de longitud és <b>1 hora</b> de diferència.','Cap a l\'est l\'hora és més avançada; cap a l\'oest, més endarrerida.'],
 g(R,L){const T=R.i(0,2);
  if(T===0){const g=R.p([15,30,45,60,75,90,105,120,135,150]),e=R.ch(.5),h=R.i(8,14);const dh=g/15,nh=((e?h+dh:h-dh)+24)%24;
   return{q:`A Greenwich són les <b>${h}:00</b>. Quina hora és en una ciutat a <b>${g}° ${e?'est':'oest'}</b>? (Escriu només l'hora, de 0 a 23.)`,a:{t:'num',v:nh},st:[`${g}° : 15° = ${dh} hores de diferència.`,`Cap a l'${e?'est l\'hora va avançada: ':'oest l\'hora va endarrerida: '}${h} ${e?'+':'−'} ${dh} = <b>${nh}:00</b>`]}}
  if(T===1){const a=R.i(0,6)*15,b=R.i(1,6)*15,e1=R.ch(.5),e2=R.ch(.5);const diff=e1===e2?Math.abs(a-b):a+b;if(diff===0||diff>180)return this.g(R,L);
   return{q:`Dues ciutats estan a longitud <b>${a}° ${e1?'E':'O'}</b> i <b>${b}° ${e2?'E':'O'}</b>. Quantes hores de diferència horària hi ha?`,a:{t:'num',v:diff/15},st:[e1===e2?`Estan al mateix costat: ${Math.max(a,b)}° − ${Math.min(a,b)}° = ${diff}°.`:`Estan a costats diferents de Greenwich: ${a}° + ${b}° = ${diff}°.`,`${diff}° : 15° = <b>${diff/15} h</b>`]}}
  const it=R.p([['L\'equador','Latitud 0°'],['El pol nord','Latitud 90° N'],['El meridià de Greenwich','Longitud 0°'],['El pol sud','Latitud 90° S'],['L\'antimeridià (canvi de data)','Longitud 180°']]);
  const all=['Latitud 0°','Latitud 90° N','Longitud 0°','Latitud 90° S','Longitud 180°','Latitud 45° N'];
  return{q:`Quina coordenada correspon a: <b>${it[0]}</b>?`,a:M.mc(R,it[1],R.sh(all.filter(x=>x!==it[1])).slice(0,3)),st:['Latitud: respecte de l\'equador (nord/sud). Longitud: respecte de Greenwich (est/oest).',`<b>${it[0]}</b> → <b>${it[1]}</b>`]}}});

/* ---------- estadística: dispersió ---------- */
add({id:'e_disp',b:'Estadística',n:'Mesures de dispersió',
 th:['El <b>rang</b> (o recorregut) és la dada major menys la menor.','La <b>variància</b> és la mitjana dels quadrats de les distàncies a la mitjana: σ<sup>2</sup> = Σ(x − x̄)<sup>2</sup> / n.','La <b>desviació típica</b> σ és l\'arrel quadrada de la variància. Com més gran, més disperses estan les dades.','El <b>coeficient de variació</b> CV = σ / x̄ permet comparar la dispersió de dos grups.'],
 g(R,L){const n=R.d===1?4:5;let d;for(let k=0;k<50;k++){d=Array.from({length:n},()=>R.i(1,12));const s=d.reduce((a,b)=>a+b,0);if(s%n===0)break}
  const s=d.reduce((a,b)=>a+b,0),m=s/n;if(s%n)return this.g(R,L);const T=R.i(0,R.d===1?0:2);
  if(T===0){const rg=Math.max(...d)-Math.min(...d);return{q:`Dades: <b>${d.join(', ')}</b>. Calcula el <b>rang</b>.`,a:{t:'num',v:rg},st:[`Major: ${Math.max(...d)}. Menor: ${Math.min(...d)}.`,`Rang = ${Math.max(...d)} − ${Math.min(...d)} = <b>${rg}</b>`]}}
  const dv=d.map(x=>(x-m)**2),va=dv.reduce((a,b)=>a+b,0)/n;
  if(T===1)return{q:`Dades: <b>${d.join(', ')}</b>. Calcula la <b>variància</b> (arredonix a les centèsimes).`,a:{t:'num',v:r2(va),tol:0.02},st:[`Mitjana: ${s} / ${n} = ${fmt(m)}.`,`Quadrats de les distàncies: ${dv.map(x=>fmt(x)).join(', ')}.`,`σ<sup>2</sup> = ${fmt(dv.reduce((a,b)=>a+b,0))} / ${n} = <b>${fmt(r2(va))}</b>`]};
  const sd=r2(Math.sqrt(va));return{q:`Dades: <b>${d.join(', ')}</b>. Calcula la <b>desviació típica</b> (arredonix a les centèsimes).`,a:{t:'num',v:sd,tol:0.02},st:[`Mitjana: ${s} / ${n} = ${fmt(m)}.`,`Variància: (${dv.map(x=>fmt(x)).join(' + ')}) / ${n} = ${fmt(r2(va))}.`,`σ = √${fmt(r2(va))} ≈ <b>${fmt(sd)}</b>`]}}});
})();
