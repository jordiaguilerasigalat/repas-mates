// Formats d'activitat de final de tema: vertader o fals, troba l'error,
// activitats flaix i potències d'exponent 0 i 1.
(function(){const{add,fmt,F}=M;const sg=M.sg;
const VF=(R,ok,fx)=>({t:'vf',o:['Vertader','Fals'],i:ok?0:1,...(fx!=null?{fix:{v:fx}}:{}),ans:{c:ok?0:1,v:!ok&&fx!=null?M.fmt(fx):''}});
const vfQ=s=>`<b>Vertader o fals?</b><br>${s}`;
const pw=(b,e)=>`${b}<sup>${e}</sup>`;
/* tria una afirmació: cada plantilla torna [text, és vertadera, explicació] */
const pick=(R,ts)=>{const[s,ok,ex,fx]=R.p(ts)();return{q:vfQ(s),a:VF(R,ok,fx),st:[ex,`Per tant, és <b>${ok?'vertader':'fals'}</b>${!ok&&fx!=null?`: el valor correcte és <b>${M.fmt(fx)}</b>`:''}.`]}};

/* ---------- vertader o fals ---------- */
add({id:'vf_nat',b:'Vertader o fals',n:'Vertader o fals: nombres i operacions',
 th:['Llig l\'afirmació a poc a poc i comprova-la fent el càlcul.','Si trobes <b>un sol cas</b> en què no es complix, ja és falsa.'],
 g(R,L){return pick(R,[
  ()=>{const n=R.i(1000000,9999999),u=R.p([10000,100000]),r=Math.round(n/u)*u,ok=R.ch(.5),v=ok?r:r+R.p([-1,1])*u;
   return[`${fmt(n)} arrodonit a les ${u===10000?'desenes':'centenes'} de miler és ${fmt(v)}.`,ok,`Arrodonit a les ${u===10000?'desenes':'centenes'} de miler, ${fmt(n)} → ${fmt(r)}.`,r]},
  ()=>{const a=R.i(3,15),b=R.i(4,30),c=R.i(2,20),ok=R.ch(.5),rhs=ok?`${a} × ${b} + ${a} × ${c}`:`${a} × ${b} + ${c}`;
   return[`${a} × (${b} + ${c}) = ${rhs}`,ok,`Propietat distributiva: ${a} × (${b} + ${c}) = ${a} × ${b} + ${a} × ${c} = ${a*(b+c)}.${ok?'':` En canvi, ${a} × ${b} + ${c} = ${a*b+c}.`}`]},
  ()=>{const k=R.p([3,4,6,7,8,9,12]),m=R.i(5,40),ok=R.ch(.5),n=ok?k*m:k*m+R.i(1,k-1);
   return[`${fmt(n)} és múltiple de ${k}.`,ok,`${fmt(n)} : ${k} = ${Math.floor(n/k)} i residu ${n%k}.`]},
  ()=>{const d=R.i(12,60),q=R.i(11,99),r=R.i(0,d-1),D=d*q+r,ok=R.ch(.5),rr=ok?r:(r+R.i(1,d-1))%d;
   return[`En la divisió ${fmt(D)} : ${d}, el residu és ${rr}.`,ok,`${d} × ${q} = ${fmt(d*q)} i ${fmt(D)} − ${fmt(d*q)} = ${r}.`,r]},
  ()=>{const a=R.i(2,9),ok=R.ch(.5),e=R.i(2,4),v=ok?a**e:a*e;return[`${pw(a,e)} = ${v}`,ok||a**e===a*e,`${pw(a,e)} = ${Array(e).fill(a).join(' × ')} = ${a**e}. No és ${a} × ${e}.`,a**e]},
  ()=>{const ok=R.ch(.5),n=R.i(2,9)*1000+R.i(0,999);const x=ok?R.p([1,2,5,10]):R.p([3,7]);return[`${fmt(n)}${x===10?'0':''} és divisible per ${x}${x===10?'':''}.`,(+(String(n)+(x===10?'0':'')))%x===0,`${fmt(+(String(n)+(x===10?'0':'')))} : ${x} dona residu ${(+(String(n)+(x===10?'0':'')))%x}.`]}])}});

add({id:'vf_divis',b:'Vertader o fals',n:'Vertader o fals: divisibilitat i potències',
 th:['a<sup>0</sup> = 1 (si a ≠ 0) i a<sup>1</sup> = a.','Un nombre és primer si només té dos divisors: 1 i ell mateix.','Si un nombre és divisible per 6, ho és per 2 i per 3; però si és divisible per 4, no té per què ser-ho per 8.'],
 g(R,L){return pick(R,[
  ()=>{const a=R.i(2,30),t=R.i(0,3);const S=[[`${pw(a,0)} = 1`,true],[`${pw(a,0)} = 0`,false],[`${pw(a,1)} = ${a}`,true],[`${pw(a,1)} = 1`,false]][t];return[S[0],S[1],`Qualsevol nombre (no zero) elevat a 0 és 1, i elevat a 1 és ell mateix: ${pw(a,0)} = 1 i ${pw(a,1)} = ${a}.`]},
  ()=>{const a=R.i(2,7),m=R.i(2,5),n=R.i(2,5),ok=R.ch(.5);return[`${pw(a,m)} · ${pw(a,n)} = ${pw(a,ok?m+n:m*n)}`,ok||m+n===m*n,`Amb la mateixa base, el producte <b>suma</b> els exponents: ${pw(a,m)} · ${pw(a,n)} = ${pw(a,m+n)}.`]},
  ()=>{const a=R.i(2,7),m=R.i(5,9),n=R.i(2,4),ok=R.ch(.5);return[`${pw(a,m)} : ${pw(a,n)} = ${pw(a,ok?m-n:Math.round(m/n))}`,ok||m-n===Math.round(m/n),`En la divisió de potències de la mateixa base es <b>resten</b> els exponents: ${pw(a,m-n)}.`]},
  ()=>{const p=R.p([23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]),c=R.p([21,27,33,39,49,51,57,63,69,77,81,87,91,93]),ok=R.ch(.5),n=ok?p:c;
   return[`${n} és un nombre primer.`,M.prime(n),M.prime(n)?`${n} només és divisible per 1 i per ${n}.`:`${n} = ${M.fstr?M.fstr(n):M.factor(n).join(' · ')}, té més divisors.`]},
  ()=>{const a=R.i(2,12)*R.p([2,3,5]),b=R.i(2,12)*R.p([2,3,5]),g=M.gcd(a,b),ok=R.ch(.5),v=ok?g:R.p([g*2,a*b/g,1,g+1]);return[`mcd(${a}, ${b}) = ${v}`,v===g,`El divisor comú més gran de ${a} i ${b} és ${g}.`,g]},
  ()=>{const T=R.p([['Si un nombre és divisible per 6, també ho és per 3.',true,'6 = 2 · 3, així que si un nombre és múltiple de 6 també ho és de 3.'],['Si un nombre és divisible per 4, també ho és per 8.',false,'Per exemple, 12 és divisible per 4 però no per 8.'],['Tots els nombres primers són senars.',false,'El 2 és primer i és parell.'],['L\'1 és un nombre primer.',false,'L\'1 només té un divisor; els primers en tenen exactament dos.'],['Un nombre acabat en 0 és divisible per 2, per 5 i per 10.',true,'Si acaba en 0 és múltiple de 10 = 2 · 5.'],['Si la suma de les xifres és múltiple de 3, el nombre és divisible per 3.',true,'És el criteri de divisibilitat del 3.']]);return T},
  ()=>{const n=R.i(100,999)*10+R.i(0,9),s=String(n).split('').reduce((x,y)=>x+ +y,0),k=R.p([3,9]);return[`${fmt(n)} és divisible per ${k}.`,n%k===0,`Suma de xifres: ${String(n).split('').join(' + ')} = ${s}, que ${s%k===0?'sí':'no'} és múltiple de ${k}.`]}])}});

add({id:'vf_enters',b:'Vertader o fals',n:'Vertader o fals: nombres enters',
 th:['Entre negatius, és més gran el que està més prop del 0: −2 > −7.','Regla dels signes: (−)·(−) = +, (+)·(−) = −.','(−a)<sup>parell</sup> és positiu; −a<sup>2</sup> és negatiu perquè el signe no està elevat.'],
 g(R,L){return pick(R,[
  ()=>{const a=R.i(1,15),b=R.i(1,15);if(a===b)return[`−${a} = −${b}`,true,'Són el mateix nombre.'];return[`−${a} &lt; −${b}`,-a<-b,`En la recta, ${-a<-b?`−${a} està més a l'esquerra que −${b}`:`−${a} està més a la dreta que −${b}`}.`]},
  ()=>{const a=R.i(2,9),b=R.i(2,9),ok=R.ch(.5);return[`(−${a}) · (−${b}) = ${ok?a*b:'−'+a*b}`,ok,`Menys per menys és més: (−${a}) · (−${b}) = +${a*b}.`,a*b]},
  ()=>{const a=R.i(2,5),e=R.p([2,3,4]),ok=R.ch(.5),v=(-a)**e;return[`(−${a})<sup>${e}</sup> = ${ok?sg(v):sg(-v)}`,ok,`(−${a})<sup>${e}</sup> = ${Array(e).fill('(−'+a+')').join(' · ')} = ${sg(v)}. Exponent ${e%2?'senar → negatiu':'parell → positiu'}.`,v]},
  ()=>{const a=R.i(2,9);return[`−${a}<sup>2</sup> = (−${a})<sup>2</sup>`,false,`−${a}<sup>2</sup> = −${a*a}, però (−${a})<sup>2</sup> = +${a*a}.`]},
  ()=>{const a=R.i(3,20),b=R.i(3,20),ok=R.ch(.5),v=ok?b-a:a-b;return[`−${a} + ${b} = ${sg(v)}`,ok||a===b,`−${a} + ${b} = ${sg(b-a)}.`,b-a]},
  ()=>{const a=R.i(2,30),ok=R.ch(.5);return[`El valor absolut de −${a} és ${ok?a:'−'+a}.`,ok,`|−${a}| = ${a}: el valor absolut és la distància al 0 i sempre és positiu.`,a]},
  ()=>{const a=R.i(2,9),b=R.i(2,9),ok=R.ch(.5);return[`${a} − (−${b}) = ${ok?a+b:a-b}`,ok||b===0,`Restar un negatiu és sumar: ${a} − (−${b}) = ${a} + ${b} = ${a+b}.`,a+b]}])}});

add({id:'vf_frac',b:'Vertader o fals',n:'Vertader o fals: fraccions',
 th:['Dos fraccions són equivalents si a·d = b·c.','Una fracció és més gran que 1 si el numerador és més gran que el denominador.','Per a sumar fraccions <b>no</b> se sumen els denominadors.'],
 g(R,L){return pick(R,[
  ()=>{const a=R.i(1,6),b=R.i(a+1,9),k=R.i(2,5),ok=R.ch(.5),c=a*k,d=ok?b*k:b*k+R.p([-1,1]);return[`${F(a,b)} = ${F(c,d)}`,a*d===b*c,`Productes creuats: ${a} · ${d} = ${a*d} i ${b} · ${c} = ${b*c}.`]},
  ()=>{const a=R.i(2,15),b=R.i(2,15);if(a===b)return[`${F(a,b)} = 1`,true,'Numerador i denominador són iguals.'];return[`${F(a,b)} és més gran que la unitat.`,a>b,`El numerador (${a}) és ${a>b?'més gran':'més menut'} que el denominador (${b}).`]},
  ()=>{const b=R.i(3,9),a=R.i(1,b-1),c=R.i(1,b-1);return[`${F(a,b)} + ${F(c,b)} = ${F(a+c,2*b)}`,false,`Amb el mateix denominador se sumen només els numeradors: ${F(a,b)} + ${F(c,b)} = ${F(a+c,b)}.`]},
  ()=>{const b=R.p([2,3,4,5,6,8,10]),a=R.i(1,b-1),n=b*R.i(2,12),ok=R.ch(.5),v=ok?n/b*a:n/b*a+R.p([-2,-1,1,2]);return[`${F(a,b)} de ${n} és ${v}.`,v===n/b*a,`${n} : ${b} = ${n/b}; ${n/b} × ${a} = ${n/b*a}.`,n/b*a]},
  ()=>{const a=R.i(1,8),b=R.i(a+1,12),c=R.i(1,8),d=R.i(c+1,12);if(a*d===b*c)return[`${F(a,b)} = ${F(c,d)}`,true,`${a} · ${d} = ${b} · ${c}.`];return[`${F(a,b)} &gt; ${F(c,d)}`,a*d>b*c,`Comparem ${a} · ${d} = ${a*d} amb ${b} · ${c} = ${b*c}.`]}].concat(L==='M'?[]:[
  ()=>{const a=R.i(1,5),b=R.i(2,7),c=R.i(1,5),d=R.i(2,7),ok=R.ch(.5);return[`${F(a,b)} · ${F(c,d)} = ${ok?F(a*c,b*d):F(a*d,b*c)}`,ok||a*d*b*d===a*c*b*c,`Es multipliquen numeradors i denominadors: ${F(a*c,b*d)}.`]}]))}});

add({id:'vf_dec',b:'Vertader o fals',n:'Vertader o fals: decimals',
 th:['Els zeros al final de la part decimal no canvien el valor: 0,5 = 0,50.','Per a comparar, iguala el nombre de decimals: 3,45 i 3,50.','Multiplicar per 10, 100, 1000 mou la coma 1, 2 o 3 llocs a la dreta.'],
 g(R,L){return pick(R,[
  ()=>{const a=R.i(1,9);return[`0,${a} = 0,${a}0`,true,'Afegir zeros a la dreta de la part decimal no canvia el valor.']},
  ()=>{const e=R.i(1,9),x=R.i(10,99),y=R.i(1,9);const A=e+x/100,B=e+y/10;return[`${fmt(A)} &gt; ${fmt(B)}`,A>B,`Igualem decimals: ${fmt(A)} i ${fmt(B,2)} → ${fmt(A)} ${A>B?'&gt;':'&lt;'} ${fmt(B)}.`]},
  ()=>{const a=R.i(101,999)/100,k=R.p([10,100,1000]),ok=R.ch(.5),v=ok?M.rnd(a*k):M.rnd(a*k/10);return[`${fmt(a)} × ${fmt(k)} = ${fmt(v)}`,ok,`× ${fmt(k)}: la coma es mou ${String(k).length-1} ${k===10?'lloc':'llocs'} a la dreta → ${fmt(M.rnd(a*k))}.`,M.rnd(a*k)]},
  ()=>{const T=R.p([[F(1,4),'0,25',true],[F(1,2),'0,5',true],[F(3,4),'0,75',true],[F(1,5),'0,2',true],[F(1,4),'0,4',false],[F(1,5),'0,5',false],[F(3,10),'0,03',false],[F(7,100),'0,07',true]]);return[`${T[0]} = ${T[1]}`,T[2],`Dividim numerador entre denominador.`]},
  ()=>{const a=R.i(11,99)/10,b=R.i(11,99)/10,ok=R.ch(.5),v=ok?M.rnd(a+b):M.rnd(a+b+R.p([-1,1]));return[`${fmt(a)} + ${fmt(b)} = ${fmt(v)}`,v===M.rnd(a+b),`Coma davall de coma: ${fmt(a)} + ${fmt(b)} = ${fmt(M.rnd(a+b))}.`,M.rnd(a+b)]}])}});

add({id:'vf_geo',b:'Vertader o fals',n:'Vertader o fals: geometria',
 th:['Els angles d\'un triangle sumen 180°; els d\'un quadrilàter, 360°.','Un quadrat és alhora rectangle i rombe.','El diàmetre fa el doble del radi.'],
 g(R,L){return pick(R,[
  ()=>R.p([['Un triangle pot tindre dos angles obtusos.',false,'Dos angles de més de 90° ja sumarien més de 180°.'],['Un triangle equilàter també és isòsceles.',true,'Té almenys dos costats iguals (en té tres).'],['Un quadrat és un rombe.',true,'Té els quatre costats iguals.'],['Tots els rectangles són quadrats.',false,'Un rectangle pot tindre costats de 3 i 5 cm.'],['Les diagonals d\'un rectangle són iguals.',true,'En un rectangle les dos diagonals fan el mateix.'],['Dos rectes paral·leles es tallen en un punt.',false,'Les paral·leles no es tallen mai.'],['Un angle recte fa 90°.',true,'Per definició.'],['Un angle de 120° és agut.',false,'Agut vol dir menor de 90°; 120° és obtús.'],['Un hexàgon té 5 costats.',false,'Un hexàgon en té 6; el de 5 és el pentàgon.'],['Un triangle rectangle té un angle de 90°.',true,'Per això es diu rectangle.']]),
  ()=>{const a=R.i(30,80),b=R.i(20,150-a),c=180-a-b,ok=R.ch(.5),v=ok?c:c+R.p([-10,10]);return[`Si dos angles d'un triangle fan ${a}° i ${b}°, el tercer fa ${v}°.`,v===c,`180° − ${a}° − ${b}° = ${c}°.`,c]},
  ()=>{const r=R.i(2,15),ok=R.ch(.5);return[`Si el radi d'una circumferència fa ${r} cm, el diàmetre fa ${ok?2*r:r/2} cm.`,ok,`El diàmetre és el doble del radi: ${2*r} cm.`,2*r]},
  ()=>{const a=R.i(20,85),ok=R.ch(.5);return[`El complementari d'un angle de ${a}° fa ${ok?90-a:180-a}°.`,ok,`Complementaris sumen 90°: 90° − ${a}° = ${90-a}°.`,90-a]}])}});

add({id:'vf_alg',b:'Vertader o fals',n:'Vertader o fals: àlgebra',
 th:['Només se sumen els monomis semblants (mateixa part literal).','2x · 3x = 6x<sup>2</sup>.','Per a saber si un valor és solució, substituïx i comprova.'],
 g(R,L){return pick(R,[
  ()=>{const a=R.i(2,9),b=R.i(2,9),ok=R.ch(.5);return[`${a}x + ${b}x = ${ok?(a+b)+'x':(a+b)+'x<sup>2</sup>'}`,ok,`Són semblants: se sumen els coeficients, ${a} + ${b} = ${a+b}, i la x es queda igual.`]},
  ()=>{const a=R.i(2,9),b=R.i(2,9);return[`${a}x + ${b} = ${a+b}x`,false,`${a}x i ${b} no són semblants: no es poden sumar.`]},
  ()=>{const a=R.i(2,6),b=R.i(2,6),ok=R.ch(.5);return[`${a}x · ${b}x = ${a*b}x${ok?'<sup>2</sup>':''}`,ok,`${a}x · ${b}x = ${a*b} · x · x = ${a*b}x<sup>2</sup>.`]},
  ()=>{const a=R.i(2,6),x=R.i(-5,8),b=R.i(-9,9),c=a*x+b,t=R.ch(.5)?x:x+R.p([-1,1]);return[`x = ${sg(t)} és solució de ${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${sg(c)}`,t===x,`${a} · ${sg(t)} ${b<0?'−':'+'} ${Math.abs(b)} = ${sg(a*t+b)}${a*t+b===c?' ✓':' ≠ '+sg(c)}.`]},
  ()=>{const a=R.i(2,9),x=R.i(2,6),ok=R.ch(.5);return[`Si x = ${x}, el valor de ${a}x − 1 és ${ok?a*x-1:a*(x-1)}.`,ok||a*x-1===a*(x-1),`${a} · ${x} − 1 = ${a*x-1}.`,a*x-1]}])}});

/* ---------- troba l'error ---------- */
// Cada exercici mostra una resolució amb una línia equivocada. Les línies de després
// continuen a partir de l'error, així només hi ha una línia que no lliga amb l'anterior.
const teQ=(intro,ls)=>`<b>Troba l'error.</b> ${intro}<div style="margin:10px 0;padding:10px 14px;border-left:4px solid var(--c,#1f5fbf);background:var(--soft,#f2f6fc);border-radius:8px;font-size:1.05em">${ls.map((l,i)=>`<div style="margin:4px 0"><b>${i+1})</b> ${l}</div>`).join('')}</div>En quina línia està l'error?`;
const teA=(n,e)=>({t:'mc',o:Array.from({length:n},(_,i)=>`Línia ${i+1}`),i:e});

add({id:'te_comb',b:'Troba l\'error',n:'Troba l\'error: operacions combinades',
 th:['Primer parèntesis, després multiplicacions i divisions, i al final sumes i restes.','Una errada típica és sumar abans de multiplicar.'],
 g(R,L){const a=R.i(3,30),b=R.i(2,9),c=R.i(2,9),d=R.i(1,a+b*c-1),e=R.i(0,2);
  const P=e===0?(a+b)*c:b*c;const l1=e===0?`${a} + ${b} × ${c} − ${d} = ${P} − ${d}`:`${a} + ${b} × ${c} − ${d} = ${a} + ${P} − ${d}`;
  const S=e===0?P:(e===1?a+P+R.p([10,-10]):a+P);const l2=e===0?`= ${P-d}`:`= ${S} − ${d}`;
  const lines=e===0?[l1,`= ${fmt(P-d)}`,'']:[l1,l2,`= ${fmt(e===2?S-d+R.p([1,-1,2]):S-d)}`];
  if(e===0)lines.length=2;
  const ok=a+b*c-d;
  return{q:teQ('Calcula:',lines),a:teA(lines.length,e),st:[e===0?`A la línia 1 s'ha sumat ${a} + ${b} abans de multiplicar.`:e===1?`A la línia 2, ${a} + ${P} no fa ${S}: fa ${a+P}.`:`A la línia 3, ${S} − ${d} = ${S-d}.`,`La correcta: ${a} + ${b} × ${c} − ${d} = ${a} + ${b*c} − ${d} = ${a+b*c} − ${d} = <b>${ok}</b>.`]}}});

add({id:'te_frac',b:'Troba l\'error',n:'Troba l\'error: suma de fraccions',
 th:['Per a sumar fraccions cal el mateix denominador, i llavors només se sumen els numeradors.','Quan amplifiques, multiplica numerador <b>i</b> denominador pel mateix nombre.'],
 g(R,L){if(L==='M'){const b=R.i(4,12),a=R.i(1,b-2),c=R.i(1,b-a-1),e=R.i(0,1);
   const l1=e===0?`${F(a,b)} + ${F(c,b)} = ${F(a+c,b+b)}`:`${F(a,b)} + ${F(c,b)} = ${F(a+c,b)}`;const l2=e===0?`En sumar, el resultat ha de ser més gran que ${F(a,b)}.`:`${F(a+c,b)} és més gran que ${F(a,b)} perquè té més numerador.`;
   if(e===1){const l3=`Per tant, ${F(a,b)} + ${F(c,b)} = ${F(a+c+1,b)}`;return{q:teQ('Suma les fraccions:',[l1,l2,l3]),a:teA(3,2),st:[`A la línia 3 el resultat no coincidix: ${a} + ${c} = ${a+c}.`,`Correcte: <b>${F(a+c,b)}</b>.`]}}
   return{q:teQ('Suma les fraccions:',[l1,l2]),a:teA(2,0),st:['A la línia 1 s\'han sumat també els denominadors.',`Amb el mateix denominador: ${F(a,b)} + ${F(c,b)} = <b>${F(a+c,b)}</b>.`]}}
  let b=R.p([2,3,4,6]),d=R.p([3,4,5,6,8,9,10]);if(b===d)d=b*2;const a=R.i(1,b),c=R.i(1,d),m=M.lcm(b,d),e=R.i(0,2);
  const A=a*m/b,C=c*m/d;const A2=e===0?a:A;const S=e===1?A2+C+R.p([1,-1]):A2+C;const g=M.gcd(S,m);
  const fin=e===2?F(S/g,m):F(S/g,m/g);const fin2=e===2&&g===1?F(S,m)+' = '+F(S+1,m):'';
  const lines=[`mcm(${b}, ${d}) = ${m}`,`${F(a,b)} + ${F(c,d)} = ${F(A2,m)} + ${F(C,m)}`,`= ${F(S,m)}`,`= ${e===2?(g>1?fin:F(S+1,m)):fin}`];
  return{q:teQ('Suma i simplifica:',lines),a:teA(4,e+1),st:[e===0?`A la línia 2, en passar ${F(a,b)} a denominador ${m}, el numerador també s'ha de multiplicar per ${m/b}: ${F(A,m)}.`:e===1?`A la línia 3, ${A2} + ${C} = ${A2+C}, no ${S}.`:`A la línia 4 la simplificació està mal feta${g>1?': cal dividir numerador i denominador per '+g:''}.`,`La correcta: ${F(A,m)} + ${F(C,m)} = ${F(A+C,m)}${M.gcd(A+C,m)>1?' = <b>'+F((A+C)/M.gcd(A+C,m),m/M.gcd(A+C,m))+'</b>':''}.`]}}});

add({id:'te_pot',b:'Troba l\'error',n:'Troba l\'error: potències',
 th:['a<sup>n</sup> és multiplicar a per ell mateix n vegades, <b>no</b> a × n.','Producte de la mateixa base: se sumen els exponents. Quocient: es resten.'],
 g(R,L){const a=R.p([2,3]),m=R.i(2,4),n=R.i(2,3),e=R.i(0,2);const E=e===0?m*n:m+n;const v=e===1?a*E:a**E;
  const lines=[`${pw(a,m)} · ${pw(a,n)} = ${pw(a,e===0?m+'·'+n:m+'+'+n)}`,`= ${pw(a,E)}`,`= ${fmt(v)}`];
  if(e===0&&m*n===m+n)return this.g(R,L);
  return{q:teQ('Calcula:',lines),a:teA(3,e===1?2:0),st:[e===1?`A la línia 3, ${pw(a,E)} no és ${a} × ${E}: és ${Array(E).fill(a).join(' · ')} = ${fmt(a**E)}.`:`A la línia 1 s'han multiplicat els exponents; amb la mateixa base se sumen.`,`La correcta: ${pw(a,m)} · ${pw(a,n)} = ${pw(a,m+n)} = <b>${fmt(a**(m+n))}</b>.`]}}});
// e===2 genera el mateix cas que e===0 (multiplicar exponents), per això només hi ha dos errades diferents.

add({id:'te_eq',b:'Troba l\'error',n:'Troba l\'error: equacions',
 th:['Quan un terme canvia de membre, canvia de signe.','Un nombre que multiplica la x passa a l\'altre membre dividint.'],
 g(R,L){const c=R.i(1,4),a=c+R.i(1,4),x=R.i(-4,8),b=R.i(-9,9),d=(a-c)*x+b,e=R.i(0,2);
  const k=a-c;const rhs=e===0?d+b:d-b;const xs=e===2?rhs-k:rhs/k;
  const T=(co,cst)=>`${co}x${cst===0?'':cst<0?' − '+(-cst):' + '+cst}`;
  const lines=[`${T(a,b)} = ${T(c,d)}`,`${a}x − ${c}x = ${sg(d)} ${e===0?'+':'−'} ${sg(b)}`,`${k}x = ${sg(rhs)}`,`x = ${e===2?`${sg(rhs)} − ${k}`:`${sg(rhs)} : ${k}`} = ${fmt(M.rnd(xs))}`];
  if(e===0&&b===0)return this.g(R,L);
  return{q:teQ('Resol l\'equació:',lines),a:teA(4,e===0?1:e===1?(rhs===d-b?3:2):3),st:[e===0?`A la línia 2, el ${sg(b)} passa a la dreta canviant de signe: ${sg(d)} − ${sg(b)}.`:e===2?`A la línia 4, el ${k} multiplica la x i passa dividint, no restant.`:`Revisa la línia indicada.`,`La correcta: ${k}x = ${d-b} → x = <b>${x}</b>.`]}}});

add({id:'te_dec',b:'Troba l\'error',n:'Troba l\'error: operacions amb decimals',
 th:['Per a multiplicar decimals, multiplica sense comes i després posa tants decimals com sumen els dos factors.'],
 g(R,L){const A=R.i(11,99),B=R.i(11,99),da=1,db=R.p([1,2]),e=R.i(0,2);const P=e===0?A*B+R.p([10,-10]):A*B;const nd=e===1?Math.max(da,db):da+db;
  const res=e===2?P/10**(nd-1):P/10**nd;const a=A/10,b=B/10**db;
  const lines=[`Sense comes: ${A} × ${B} = ${fmt(P)}`,`Decimals: ${da} + ${db} = ${nd}`,`${fmt(a)} × ${fmt(b)} = ${fmt(M.rnd(res))}`];
  if(e===1&&nd===da+db)lines[1]=`Decimals: ${da} + ${db} = ${da+db+1}`;
  const real=M.rnd(a*b);
  return{q:teQ('Calcula:',lines),a:teA(3,e),st:[e===0?`A la línia 1, ${A} × ${B} = ${fmt(A*B)}.`:e===1?`A la línia 2, ${da} + ${db} = ${da+db}.`:`A la línia 3 la coma no està al seu lloc: han de quedar ${da+db} decimals.`,`La correcta: ${fmt(a)} × ${fmt(b)} = <b>${fmt(real)}</b>.`]}}});

/* ---------- potències d'exponent 0 i 1 ---------- */
add({id:'z_pot01',b:'Potències',n:'Potències d\'exponent 0 i 1',
 th:['a<sup>1</sup> = a: el nombre es queda igual.','a<sup>0</sup> = 1 per a qualsevol a ≠ 0.','Compte: −a<sup>0</sup> = −1, però (−a)<sup>0</sup> = 1.'],
 g(R,L){const neg='EFGH'.includes(L);const a=R.i(2,25),b=R.i(2,25),c=R.i(2,12),t=R.i(0,neg?4:2);
  if(t===0){const v=1+b;return{q:`Calcula: <b>${pw(a,0)} + ${pw(b,1)}</b>`,a:{t:'num',v},st:[`${pw(a,0)} = 1 i ${pw(b,1)} = ${b}.`,`1 + ${b} = <b>${v}</b>`]}}
  if(t===1){const v=a*1+c;return{q:`Calcula: <b>${pw(a,1)} · ${pw(b,0)} + ${pw(c,1)}</b>`,a:{t:'num',v},st:[`${pw(a,1)} = ${a}, ${pw(b,0)} = 1, ${pw(c,1)} = ${c}.`,`${a} · 1 + ${c} = <b>${v}</b>`]}}
  if(t===2){const v=(1+c)**2;return{q:`Calcula: <b>(${pw(a,0)} + ${pw(c,1)})<sup>2</sup></b>`,a:{t:'num',v},st:[`Dins del parèntesi: 1 + ${c} = ${1+c}.`,`${pw(1+c,2)} = <b>${v}</b>`]}}
  if(t===3){const v=-1+1;return{q:`Calcula: <b>−${pw(a,0)} + (−${a})<sup>0</sup></b>`,a:{t:'num',v},st:[`−${pw(a,0)}: només s'eleva el ${a} → −1.`,`(−${a})<sup>0</sup> = 1 (s'eleva tot el parèntesi).`,`−1 + 1 = <b>0</b>`]}}
  const v=-a+1;return{q:`Calcula: <b>(−${a})<sup>1</sup> + (−${b})<sup>0</sup></b>`,a:{t:'num',v},st:[`(−${a})<sup>1</sup> = −${a} i (−${b})<sup>0</sup> = 1.`,`−${a} + 1 = <b>${sg(v)}</b>`]}}});

/* ---------- activitat flaix ---------- */
add({id:'fl_flaix',b:'Càlcul mental',n:'Activitat flaix (càlcul ràpid)',
 th:['Són càlculs per a fer de cap, ràpid.','× 10, 100, 1000: afig zeros o mou la coma. : 10, 100: lleva zeros o mou la coma a l\'esquerra.','Doble: × 2. Meitat: : 2. Per a sumar 99, suma 100 i resta 1.'],
 g(R,L){const pool=L==='M'||L==='P'?[
  ()=>{const n=R.i(12,999),k=R.p([10,100,1000]);return{l:`${fmt(n)} × ${fmt(k)}`,v:n*k,s:`afegim ${String(k).length-1} zero${k>10?'s':''}`}},
  ()=>{const n=R.i(2,99)*100,k=R.p([10,100]);return{l:`${fmt(n)} : ${k}`,v:n/k,s:`llevem ${String(k).length-1} zero${k>10?'s':''}`}},
  ()=>{const n=R.i(13,499);return{l:`Doble de ${n}`,v:2*n,s:`${n} + ${n}`}},
  ()=>{const n=R.i(7,250)*2;return{l:`Meitat de ${n}`,v:n/2,s:`${n} : 2`}},
  ()=>{const n=R.i(101,899);return{l:`${n} + 99`,v:n+99,s:`${n} + 100 − 1`}},
  ()=>{const n=R.i(12,88)*2;return{l:`${n} × 5`,v:n*5,s:`${n} × 10 : 2`}},
  ()=>{const n=R.i(1,99)*10;return{l:`${fmt(1000-n)} + ? = 1000`,v:n,s:`complementari fins a 1000`}},
  ()=>{const n=R.i(11,99)/10,k=R.p([10,100]);return{l:`${fmt(n)} × ${k}`,v:M.rnd(n*k),s:`movem la coma ${String(k).length-1} lloc${k>10?'s':''}`}}]:[
  ()=>{const a=R.i(2,15);return{l:`${a}<sup>2</sup>`,v:a*a,s:`${a} · ${a}`}},
  ()=>{const a=R.i(2,15);return{l:`√${a*a}`,v:a,s:`${a} · ${a} = ${a*a}`}},
  ()=>{const a=R.i(2,30);return{l:`${a}<sup>0</sup> + ${a}<sup>1</sup>`,v:1+a,s:`1 + ${a}`}},
  ()=>{const a=R.i(2,6);return{l:`(−${a})<sup>2</sup>`,v:a*a,s:`exponent parell → positiu`}},
  ()=>{const b=R.p([2,4,5,10]),n=b*R.i(2,12),a=R.i(1,b-1);return{l:`${F(a,b)} de ${n}`,v:n/b*a,s:`${n} : ${b} × ${a}`}},
  ()=>{const n=R.i(2,90)*10;return{l:`10 % de ${n}`,v:n/10,s:`${n} : 10`}},
  ()=>{const a=R.i(-12,12),b=R.i(-12,12);return{l:`${sg(a)} + ${b<0?sg(b):b>0?'(+'+b+')':'0'}`,v:a+b,s:`${sg(a+b)}`}},
  ()=>{const n=R.i(11,999)/100,k=R.p([10,100]);return{l:`${fmt(n)} : ${k}`,v:M.rnd(n/k,5),s:`movem la coma a l'esquerra`}}];
  const its=R.sh(pool).slice(0,4).map(f=>f());
  return{q:'<b>Activitat flaix.</b> Calcula de cap, tan ràpid com pugues:',a:{t:'multi',f:its.map(x=>({l:x.l+' =',v:x.v}))},st:its.map(x=>`${x.l} = <b>${fmt(x.v)}</b> (${x.s})`)}}});
})();
