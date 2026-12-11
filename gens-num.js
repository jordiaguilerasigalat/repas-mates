// Generadors: nombres naturals, operacions, càlcul mental, divisibilitat i enters.
// L = nivell: 'M' (5é), 'P' (6é), 'E' (1r ESO), 'F' (2n ESO)
(function(){const{add,fmt,F,mc,yn}=M;const sg=M.sg;

/* ----- lectura de nombres en valencià ----- */
const U=['zero','u','dos','tres','quatre','cinc','sis','set','huit','nou','deu','onze','dotze','tretze','catorze','quinze','setze','dèsset','díhuit','dènou'];
const D=['','','vint','trenta','quaranta','cinquanta','seixanta','setanta','huitanta','noranta'];
function w99(n,un){if(n<20)return n===1&&un?'un':U[n];const d=Math.floor(n/10),u=n%10;if(!u)return D[d];return D[d]+(d===2?'-i-':'-')+(u===1&&un?'un':U[u])}
function w999(n,un){const c=Math.floor(n/100),r=n%100;let s=c===0?'':c===1?'cent':U[c]+'-cents';if(r)s+=(s?' ':'')+w99(r,un);return s}
M.words=function(n){if(n===0)return'zero';let s=[];const mil=Math.floor(n/1e6),k=Math.floor(n/1000)%1000,r=n%1000;
 if(mil)s.push(mil===1?'un milió':w999(mil,true)+' milions');if(k)s.push(k===1?'mil':w999(k,true)+' mil');if(r)s.push(w999(r,false));return s.join(' ')};
const POS=['unitats','desenes','centenes','unitats de miler','desenes de miler','centenes de miler','unitats de milió','desenes de milió','centenes de milió'];

add({id:'n_valor',b:'Nombres',n:'Valor de posició de les xifres',
 th:['Cada xifra val diferent segons la posició: <b>U</b> unitats, <b>D</b> desenes (10), <b>C</b> centenes (100), <b>UM</b> unitats de miler (1.000), <b>DM</b> (10.000), <b>CM</b> (100.000), <b>U. de milió</b> (1.000.000)…','Exemple: en 3.<b>4</b>71.025 el 4 està en les centenes de miler: val 400.000.'],
 g(R,L){const n=R.i(L==='M'?100000:1000000,L==='M'?99999999:999999999),s=String(n);let p;do p=R.i(1,s.length-1);while(s[s.length-1-p]==='0');
  const d=+s[s.length-1-p];const html=fmt(n).replace(/\d/g,(()=>{let k=s.length;return c=>(--k===p?`<u>${c}</u>`:c)})());
  return{q:`Quin valor té, <b>en unitats</b>, la xifra subratllada en <b>${html}</b>? <i>(Escriu-ho amb xifres: per exemple, si val 3 centenes, escriu 300.)</i>`,a:{t:'num',v:d*10**p},
   st:[`La xifra ${d} està en la posició de les <b>${POS[p]}</b>.`,`Les ${POS[p]} valen ${fmt(10**p)}, així que ${d} × ${fmt(10**p)} = <b>${fmt(d*10**p)}</b>.`]}}});

add({id:'n_llegir',b:'Nombres',n:'Llegir i escriure nombres grans',
 th:['Separa el nombre en grups de tres xifres des de la dreta: milions · milers · unitats.','2.305.040 es llig <i>dos milions tres-cents cinc mil quaranta</i>.','Si falta un ordre, posa un 0: <i>cinc mil vint</i> = 5.020.'],
 g(R,L){const big=L!=='M'||R.ch(.5);let n=big?R.i(1,99)*1e6+R.p([0,R.i(1,999)])*1000+R.i(0,999):R.i(10,999)*1000+R.i(0,999);
  if(R.ch(.5)){const sw=s=>{const t=String(s);return+t.replace(/(\d)0(\d)/,'$1$2'+'0')};const w=[n+R.p([1,10,100])*1000,n-(n%1000)+((n%1000)*10)%1000,Number(String(n).replace(/0/,'')+'0'),n+9e5,n*10];
   return{q:`Com s'escriu amb xifres <i>«${M.words(n)}»</i>?`,a:mc(R,fmt(n),w.filter(x=>x>0&&x!==n).map(x=>fmt(x))),st:[`Separa per ordres: ${big?`<b>${fmt(Math.floor(n/1e6))}</b> milions, `:''}<b>${Math.floor(n/1000)%1000}</b> mil i <b>${n%1000}</b>.`,`Omplint amb zeros els buits: <b>${fmt(n)}</b>.`]}}
  return{q:`Com es llig <b>${fmt(n)}</b>?`,a:mc(R,M.words(n),[M.words(n+R.p([1,10,100])*1000),M.words(n+R.i(1,9)*100),M.words(big?n+1e6:n+1e5)]),st:[`Separa en grups de tres: ${fmt(n)}.`,`Es llig: <b>${M.words(n)}</b>.`]}}});

add({id:'n_arrod',b:'Nombres',n:'Aproximacions',
 th:['Per a aproximar a una xifra, mira la <b>xifra de la dreta</b>.','Si és 0, 1, 2, 3 o 4 → es queda igual i la resta es fan zeros.','Si és 5, 6, 7, 8 o 9 → la xifra puja 1.','Exemple: 347.812 a les unitats de miler → mira el 8 → 348.000.'],
 g(R,L){const k=R.d===1?R.p([1,2,3]):R.d===3?R.p([4,5,6]):R.p(L==='M'?[1,2,3,4,5]:[2,3,4,5,6]),nm=['','desenes','centenes','unitats de miler','desenes de miler','centenes de miler','unitats de milió'][k];
  const n=R.i(10**(k+1),10**(k+3)-1),r=Math.round(n/10**k)*10**k,s=String(n),nx=+s[s.length-k];
  return{q:`Aproxima <b>${fmt(n)}</b> a les <b>${nm}</b>.`,a:{t:'num',v:r},st:[`La xifra de les ${nm} és ${s[s.length-1-k]}. Mirem la de la seua dreta: <b>${nx}</b>.`,nx>=5?`Com que ${nx} ≥ 5, la xifra puja una unitat.`:`Com que ${nx} < 5, la xifra es queda igual.`,`Resultat: <b>${fmt(r)}</b>.`]}}});

add({id:'n_romans',b:'Nombres',n:'Nombres romans',
 th:['I=1, V=5, X=10, L=50, C=100, D=500, M=1.000.','Una lletra a la <b>dreta</b> d\'una major suma (VI=6); I, X o C a l\'<b>esquerra</b> d\'una major resta (IV=4, XC=90, CM=900).','No es repetix una lletra més de tres vegades: 40 és XL, no XXXX.','Una ratlla damunt multiplica per 1.000.'],
 g(R){const n=R.i(4,R.p([100,500,3999])),p=M.romans(n),rom=p.map(x=>x[1]).join('');const st=[`Separa per ordres: ${p.map(x=>`${x[1]} = ${fmt(x[0])}`).join(' · ')}`,`Total: <b>${fmt(n)}</b> = <b>${rom}</b>.`];
  if(R.ch(.5))return{q:`Quin nombre és <b>${rom}</b>?`,a:{t:'num',v:n},st};
  return{q:`Escriu <b>${fmt(n)}</b> en nombres romans.`,a:{t:'txt',v:[rom]},st}}});

add({id:'n_ordenar',b:'Nombres',n:'Comparar i ordenar nombres',
 th:['Té més xifres → és major.','Amb les mateixes xifres, compara d\'esquerra a dreta fins trobar-ne una diferent.','Signes: <b>&gt;</b> major que, <b>&lt;</b> menor que.'],
 g(R){const n=R.i(100000,9999999);const vs=[n,n+R.p([1,-1])*10**R.i(1,3),Number(String(n).split('').reverse().join('')),n+R.p([-1,1])*10**R.i(4,5)];const mx=Math.max(...vs);
  return{q:`Quin és el nombre <b>més gran</b>?`,a:mc(R,fmt(mx),vs.filter(v=>v!==mx).map(x=>fmt(x))),st:[`Comparem: ${vs.map(x=>fmt(x)).join(' · ')}.`,`Primer mirem quantes xifres té cada un; si en tenen les mateixes, comparem xifra a xifra des de l'esquerra.`,`El més gran és <b>${fmt(mx)}</b>.`]}}});

/* ----- operacions ----- */
add({id:'o_mult',b:'Operacions',n:'Multiplicacions de diverses xifres',
 th:['Multiplica pel nombre de les unitats, després pel de les desenes (deixant un buit o un 0), després per les centenes…','Al final suma els productes parcials.','Comprova-ho estimant: 498 × 21 ≈ 500 × 20 = 10.000.'],
 g(R,L){const D=R.d,a=D===1?R.i(12,R.p([99,999])):D===3?R.i(1002,9999):R.i(102,L==='M'?999:9999),b=D===1?R.i(2,R.p([9,49])):D===3?R.i(102,999):R.i(12,L==='M'?99:999),bs=String(b).split('').reverse();
  const pp=bs.map((d,i)=>a*(+d)*10**i);
  return{q:`${fmt(a)} × ${fmt(b)} =`,a:{t:'num',v:a*b},st:[`Col·loquem els nombres en vertical, unitats davall d'unitats:`+M.vmul(a,b),...pp.map((p,i)=>`${fmt(a)} × ${bs[i]}${i?' '+['','desenes','centenes','milers'][i]:''} = <b>${fmt(p)}</b>`),...(pp.length>1?[`Sumem: ${pp.map(x=>fmt(x)).join(' + ')} = <b>${fmt(a*b)}</b>`]:[])]}}});

add({id:'o_distrib',b:'Operacions',n:'Propietat distributiva',
 th:['Multiplicar per una suma és el mateix que multiplicar per cada sumand i sumar: <b>a × (b + c) = a × b + a × c</b>.','També amb restes: 6 × (10 − 2) = 6 × 10 − 6 × 2 = 48.','Servix per a calcular de cap: 7 × 23 = 7 × 20 + 7 × 3 = 161.'],
 g(R){const a=R.i(3,9),b=R.p([10,20,30,40,100]),c=R.i(1,9),neg=R.ch(.3),r=neg?a*(b-c):a*(b+c),op=neg?'−':'+';
  if(R.ch(.5))return{q:`Completa: ${a} × (${b} ${op} ${c}) = ${a} × ${b} ${op} ${a} × <b>?</b>`,a:{t:'num',v:c},st:[`Cada sumand de dins del parèntesi es multiplica per ${a}.`,`Falta ${a} × <b>${c}</b>.`]};
  return{q:`Calcula aplicant la propietat distributiva: ${a} × ${b+(neg?-c:c)} = ${a} × (${b} ${op} ${c})`,a:{t:'num',v:r},st:[`${a} × ${b} = ${a*b}`,`${a} × ${c} = ${a*c}`,`${a*b} ${op} ${a*c} = <b>${r}</b>`]}}});

add({id:'o_pot',b:'Operacions',n:'Potències',
 th:['Una potència és una multiplicació de factors iguals: <b>2<sup>5</sup> = 2·2·2·2·2 = 32</b>. El 2 és la <b>base</b>, el 5 l\'<b>exponent</b>.','Al quadrat (exponent 2) i al cub (exponent 3).','Potències de 10: 10<sup>n</sup> és un 1 seguit de n zeros.','Producte de potències de la mateixa base: es sumen els exponents (a<sup>m</sup>·a<sup>n</sup> = a<sup>m+n</sup>). Quocient: es resten. Potència d\'una potència: es multipliquen.'],
 g(R,L){const k=L==='M'?R.i(0,2):R.i(0,4);
  if(k===0){const b=R.i(2,L==='M'?10:15),e=b>6?2:R.i(2,L==='M'?4:5);return{q:`Calcula <b>${b}<sup>${e}</sup></b>`,a:{t:'num',v:b**e},st:[`${b}<sup>${e}</sup> = ${Array(e).fill(b).join(' × ')}`,`= <b>${fmt(b**e)}</b>`]}}
  if(k===1){const e=R.i(2,7);return{q:`Calcula <b>10<sup>${e}</sup></b>`,a:{t:'num',v:10**e},st:[`Un 1 seguit de ${e} zeros: <b>${fmt(10**e)}</b>`]}}
  if(k===2){const b=R.i(2,9),e=R.i(2,5);return{q:`Escriu com a potència: ${Array(e).fill(b).join(' × ')} = ${b}<sup>?</sup>`,a:{t:'num',v:e},st:[`Hi ha ${e} factors iguals a ${b}: <b>${b}<sup>${e}</sup></b>.`]}}
  const b=R.i(2,9),m=R.i(2,8),n=R.i(2,6);
  if(k===3){const div=R.ch(.5)&&m>n;return{q:`Escriu com una sola potència: ${b}<sup>${m}</sup> ${div?':':'·'} ${b}<sup>${n}</sup> = ${b}<sup>?</sup>`,a:{t:'num',v:div?m-n:m+n},st:[div?`Quocient de la mateixa base: es <b>resten</b> els exponents: ${m} − ${n} = <b>${m-n}</b>.`:`Producte de la mateixa base: es <b>sumen</b> els exponents: ${m} + ${n} = <b>${m+n}</b>.`]}}
  return{q:`Escriu com una sola potència: (${b}<sup>${m}</sup>)<sup>${n}</sup> = ${b}<sup>?</sup>`,a:{t:'num',v:m*n},st:[`Potència d'una potència: es <b>multipliquen</b> els exponents: ${m} × ${n} = <b>${m*n}</b>.`]}}});

// operacions combinades amb passos
function comb(R,L){const z=L!=='M';const v=()=>z?R.ni(-12,12):R.i(2,15);
 const t=R.d===1?R.p([0,1]):R.d===3?R.p([2,3,4]):R.i(0,4),a=v(),b=v(),c=v(),d=v();let q,st=[],r;
 const S=x=>z?sg(x):fmt(x);
 if(t===0){r=a+b*c;q=`${S(a)} + ${S(b)} × ${S(c)}`;st=[`Primer la multiplicació: ${S(b)} × ${S(c)} = ${fmt(b*c)}`,`Després la suma: ${S(a)} + ${S(b*c)} = <b>${fmt(r)}</b>`]}
 else if(t===1){r=(a+b)*c;q=`(${S(a)} + ${S(b)}) × ${S(c)}`;st=[`Primer el parèntesi: ${S(a)} + ${S(b)} = ${fmt(a+b)}`,`Després: ${S(a+b)} × ${S(c)} = <b>${fmt(r)}</b>`]}
 else if(t===2){let x=a,y=z?b:Math.min(a*b,b);r=x*b-c*d;if(!z&&r<0){r=c*d-x*b;q=`${S(c)} × ${S(d)} − ${S(x)} × ${S(b)}`;st=[`Multiplicacions primer: ${fmt(c*d)} i ${fmt(x*b)}`,`Resta: ${fmt(c*d)} − ${fmt(x*b)} = <b>${fmt(r)}</b>`]}else{q=`${S(x)} × ${S(b)} − ${S(c)} × ${S(d)}`;st=[`Multiplicacions primer: ${fmt(x*b)} i ${fmt(c*d)}`,`Resta: ${S(x*b)} − ${S(c*d)} = <b>${fmt(r)}</b>`]}}
 else if(t===3){const k=z?R.ni(-6,6):R.i(2,9),m=z?R.ni(-9,9):R.i(2,12);const p=k*m;r=p/k+c*a;q=`${S(p)} : ${S(k)} + ${S(c)} × ${S(a)}`;st=[`Divisió i multiplicació d'esquerra a dreta: ${S(p)} : ${S(k)} = ${fmt(m)}; ${S(c)} × ${S(a)} = ${fmt(c*a)}`,`Suma: ${S(m)} + ${S(c*a)} = <b>${fmt(r)}</b>`]}
 else{const e=z?R.ni(-5,5):R.i(2,6);let inner=b-c;if(!z&&inner<=0){inner=b+c;r=a*(b+c)-e;if(r<0)r=a*(b+c)+e,q=`${S(a)} × (${S(b)} + ${S(c)}) + ${S(e)}`;else q=`${S(a)} × (${S(b)} + ${S(c)}) − ${S(e)}`;
   st=[`Parèntesi: ${S(b)} + ${S(c)} = ${fmt(b+c)}`,`Multiplicació: ${S(a)} × ${fmt(b+c)} = ${fmt(a*(b+c))}`,`Al final: <b>${fmt(r)}</b>`]}
  else{r=a*inner-e;q=`${S(a)} × (${S(b)} − ${S(c)}) − ${S(e)}`;if(!z&&r<0){r=a*inner+e;q=q.replace(/− ([^−]*)$/,'+ $1')}
   st=[`Parèntesi: ${S(b)} − ${S(c)} = ${fmt(inner)}`,`Multiplicació: ${S(a)} × ${S(inner)} = ${fmt(a*inner)}`,`Al final: <b>${fmt(r)}</b>`]}}
 return{q:`Calcula: <b>${q}</b>`,a:{t:'num',v:r},st:['Ordre: 1r parèntesis, 2n multiplicacions i divisions (d\'esquerra a dreta), 3r sumes i restes.',...st]}}
add({id:'o_comb',b:'Operacions',n:'Operacions combinades',
 th:['Ordre: <b>1r</b> parèntesis, <b>2n</b> potències, <b>3r</b> multiplicacions i divisions (d\'esquerra a dreta), <b>4t</b> sumes i restes.','Exemple: 5 + 3 × 4 = 5 + 12 = 17 (no 32!).'],g:comb});

add({id:'o_estima',b:'Operacions',n:'Estimacions',
 th:['Per a estimar, arrodonix els nombres a una xifra fàcil i calcula de cap.','498 × 21 ≈ 500 × 20 = 10.000.','L\'estimació servix per a comprovar si un resultat té sentit.'],
 g(R){const a=R.i(11,99)*10+R.p([-2,-1,1,2]),b=R.i(11,49)+R.p([-1,1]),ra=Math.round(a/10)*10,rb=Math.round(b/10)*10,e=ra*rb;
  return{q:`Quin és el resultat més aproximat de <b>${fmt(a)} × ${b}</b>?`,a:mc(R,fmt(e),[[fmt(e*10),'Compta els zeros: n\'has posat un de més.'],[fmt(e/10),'Compta els zeros: te n\'has deixat un.'],[fmt(ra+rb),'Has sumat els nombres, però l\'operació és una multiplicació.']]),st:[`Arrodonim: ${fmt(a)} ≈ ${fmt(ra)} i ${b} ≈ ${rb}.`,`${fmt(ra)} × ${rb} = <b>${fmt(e)}</b> (el resultat exacte és ${fmt(a*b)}).`]}}});

add({id:'o_div',b:'Operacions',n:'Divisions',
 th:['Dividend = divisor × quocient + residu. El residu sempre és menor que el divisor.','Amb divisor de dos xifres: agafa al dividend les xifres que calguen, estima quantes vegades hi cap (prova amb les primeres xifres) i comprova.','Prova: divisor × quocient + residu ha de donar el dividend.'],
 g(R,L){const DF=R.d,d=DF===1?R.i(2,9):DF===3?R.i(101,350):(L==='M'&&R.ch(.8)?R.i(12,99):R.i(101,350)),q=DF===1?R.i(12,250):R.i(L==='M'?12:21,L==='M'?400:999),r=R.i(0,d-1),D=d*q+r;
  return{q:`Fes la divisió: <b>${fmt(D)} : ${d}</b>`,a:{t:'multi',f:[{l:'Quocient',v:q},{l:'Residu',v:r}]},st:[`Busquem quantes vegades cap ${d} en ${fmt(D)}.`,`En vertical (dividend a l'esquerra, divisor a la dreta i el quocient davall):`+M.vdiv(D,d),`${d} × ${fmt(q)} = ${fmt(d*q)}, i ${fmt(D)} − ${fmt(d*q)} = ${r} (menor que ${d}).`,`Quocient <b>${fmt(q)}</b>, residu <b>${r}</b>.`,`Prova: ${d} × ${fmt(q)} + ${r} = ${fmt(D)} ✓`]}}});

/* ----- càlcul mental ----- */
add({id:'c_mental',b:'Càlcul mental',n:'Càlcul mental',
 th:['<b>Complementaris</b>: quant falta per a la desena, la centena o el miler (37 → 100: falta 63).','<b>Compensació</b>: +99 és +100 −1; −101 és −100 −1.','<b>Doble i meitat</b>: doble de 47 = 80+14 = 94.','<b>×5</b> = ×10 i la meitat. <b>×4</b> = el doble del doble. <b>:5</b> = :10 i el doble. <b>:4</b> = meitat de la meitat.','×10, ×100, ×1.000: afig zeros o mou la coma a la dreta.'],
 g(R){const k=R.i(0,9);let q,v,st;
  if(k===0){const t=R.p([100,1000]),a=R.i(11,t-11);q=`Quant falta a ${fmt(a)} per a arribar a ${fmt(t)}?`;v=t-a;st=[`Primer fins a la desena següent, després fins a ${fmt(t)}.`,`${fmt(t)} − ${fmt(a)} = <b>${fmt(v)}</b>`]}
  else if(k===1){const a=R.i(120,899),s=R.p([99,199,299,101,201,301,98,97]),c=Math.round(s/100)*100,neg=R.ch(.5)&&a>s+20;v=neg?a-s:a+s;q=`${a} ${neg?'−':'+'} ${s}`;st=[`${s} = ${c} ${s<c?'− '+(c-s):'+ '+(s-c)}`,`${a} ${neg?'−':'+'} ${c} = ${neg?a-c:a+c}, i ${neg?(s<c?'+ ':'− '):(s<c?'− ':'+ ')}${Math.abs(c-s)} → <b>${v}</b>`]}
  else if(k===2){const a=R.i(16,99)*R.p([1,10]);q=`El doble de ${a}`;v=2*a;st=[`Doble de les desenes i de les unitats per separat i suma: <b>${v}</b>`]}
  else if(k===3){const a=R.i(16,99)*2*R.p([1,10]);q=`La meitat de ${a}`;v=a/2;st=[`Meitat de cada part i suma: <b>${v}</b>`]}
  else if(k===4){const a=R.i(12,99)*R.p([1,2]);q=`${a} × 5`;v=a*5;st=[`×5 = ×10 i la meitat: ${a*10} : 2 = <b>${v}</b>`]}
  else if(k===5){const a=R.i(12,99);q=`${a} × 4`;v=a*4;st=[`×4 = doble del doble: ${a*2} → <b>${v}</b>`]}
  else if(k===6){const a=R.i(12,99)*5;q=`${a} : 5`;v=a/5;st=[`:5 = :10 i el doble: ${fmt(a/10)} × 2 = <b>${v}</b>`]}
  else if(k===7){const a=R.i(6,60)*4;q=`${a} : 4`;v=a/4;st=[`:4 = meitat de la meitat: ${a/2} → <b>${v}</b>`]}
  else if(k===8){const a=R.i(3,999)/R.p([1,10,100]),f=R.p([10,100,1000]),mul=R.ch(.5);v=mul?a*f:a/f;q=`${fmt(a)} ${mul?'×':':'} ${fmt(f)}`;st=[`${mul?'Multiplicar':'Dividir'} per ${fmt(f)}: la coma es mou ${String(f).length-1} ${f===10?'lloc':'llocs'} ${mul?'a la dreta':'a l\'esquerra'} → <b>${fmt(v)}</b>`]}
  else{const a=R.i(2,9)*R.p([10,100]),b=R.i(2,9)*R.p([1,10,100]);q=`${fmt(a)} × ${fmt(b)}`;v=a*b;st=[`Multiplica les xifres sense zeros i afig tots els zeros al final: <b>${fmt(v)}</b>`]}
  return{q:`Calcula de cap: <b>${q}</b>`,a:{t:'num',v},st}}});

/* ----- divisibilitat ----- */
add({id:'n_multiples',b:'Divisibilitat',n:'Múltiples',
 th:['Els múltiples d\'un nombre s\'obtenen multiplicant-lo per 0, 1, 2, 3…: múltiples de 6 → 0, 6, 12, 18, 24…','a és múltiple de b si la divisió a : b és exacta.','Criteris: per 2 si acaba en parell; per 3 si la suma de xifres és múltiple de 3; per 5 si acaba en 0 o 5; per 10 si acaba en 0; per 9 si la suma de xifres és múltiple de 9; per 11 si (xifres de lloc parell) − (lloc senar) és 0 o múltiple d\'11.'],
 g(R,L){const k=R.p(L==='M'?[3,4,6,7,8,9,12,15,25]:[6,7,9,11,12,13,15,18]),ok=k*R.i(5,L==='M'?30:80);
  const m=ok/k,w=[(k+1)*m,(k-1)*m,ok+1,ok-1,ok+2].filter(x=>x>0&&x%k);
  return{q:`Quin d'estos nombres és <b>múltiple de ${k}</b>?`,a:mc(R,fmt(ok),w.map(x=>[fmt(x),`${fmt(x)} : ${k} = ${Math.floor(x/k)} i sobren ${x%k}: la divisió no és exacta.${x%(k+1)===0&&x!==ok?` (És múltiple de ${k+1}, no de ${k}.)`:x%(k-1)===0&&k>2?` (És múltiple de ${k-1}, no de ${k}.)`:''}`])),st:[`Dividim cada nombre entre ${k} i busquem la divisió exacta.`,`${fmt(ok)} : ${k} = ${fmt(ok/k)}, exacta → <b>${fmt(ok)}</b> és múltiple de ${k}.`]}}});

add({id:'n_divisors',b:'Divisibilitat',n:'Divisors',
 th:['Un divisor d\'un nombre el dividix de manera exacta.','Per a trobar-los tots, dividix entre 1, 2, 3… i apunta les parelles: 24 = 1·24 = 2·12 = 3·8 = 4·6 → divisors: 1, 2, 3, 4, 6, 8, 12, 24.','Para quan els factors es creuen.'],
 g(R){const n=R.p([12,18,20,24,28,30,36,40,42,45,48,56,60,72,84,90,96,100]),dv=M.divs(n),pairs=dv.filter(d=>d*d<=n).map(d=>`${d}·${n/d}`);
  if(R.ch(.5))return{q:`Quants divisors té <b>${n}</b>?`,a:{t:'num',v:dv.length},st:[`Parelles: ${n} = ${pairs.join(' = ')}`,`Divisors: ${dv.join(', ')} → <b>${dv.length}</b>`]};
  let no;do no=R.i(4,n-1);while(n%no===0);
  return{q:`Quin d'estos nombres <b>NO</b> és divisor de ${n}?`,a:mc(R,String(no),R.sh(dv.filter(d=>d>1&&d<n)).slice(0,3).map(String)),st:[`Divisors de ${n}: ${dv.join(', ')}.`,`${n} : ${no} no és exacta → <b>${no}</b> no és divisor.`]}}});

add({id:'n_primers',b:'Divisibilitat',n:'Nombres primers i compostos',
 th:['Un nombre <b>primer</b> només té dos divisors: l\'1 i ell mateix (2, 3, 5, 7, 11, 13, 17, 19, 23, 29…).','Un nombre <b>compost</b> en té més de dos.','L\'1 no és ni primer ni compost.','Per a saber si és primer, prova a dividir entre 2, 3, 5, 7, 11… mentre el divisor al quadrat no passe del nombre.'],
 g(R){const pr=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97],cp=[21,27,33,39,49,51,57,63,69,77,81,87,91,93,99,111,119,133];
  const p=R.p(pr),w=R.sh(cp).slice(0,3);
  return{q:`Quin d'estos nombres és <b>primer</b>?`,a:mc(R,String(p),w.map(c=>[String(c),`${c} = ${M.fstr(c).replace(/ · /g,' × ')}: té més divisors que 1 i ell mateix, així que és compost. Que siga senar no vol dir que siga primer.`])),st:[...w.map(c=>`${c} = ${M.fstr(c).replace(/ · /g,' × ')} → compost`),`${p} només es pot dividir entre 1 i ${p} → <b>primer</b>.`]}}});

add({id:'n_factor',b:'Divisibilitat',n:'Descomposició en factors primers',
 th:['Dividix el nombre entre el primer més menut possible (2, 3, 5, 7…) i repetix amb el quocient fins arribar a 1.','Escriu els factors com a potències: 360 = 2<sup>3</sup> · 3<sup>2</sup> · 5.'],
 g(R){let a,b,c,n;do{a=R.i(0,5);b=R.i(0,3);c=R.i(0,2);n=2**a*3**b*5**c}while(n<12||n>2000||(a>0)+(b>0)+(c>0)<2);
  const st=[];let m=n;for(const p of[2,3,5])while(m%p===0){st.push(`${fmt(m)} : ${p} = ${fmt(m/p)}`);m/=p}
  return{q:`Descompon <b>${fmt(n)}</b> en factors primers: ${fmt(n)} = 2<sup>?</sup> · 3<sup>?</sup> · 5<sup>?</sup>`,a:{t:'multi',f:[{l:'Exponent del 2',v:a},{l:'Exponent del 3',v:b},{l:'Exponent del 5',v:c}]},st:[...st,`${fmt(n)} = <b>${M.fstr(n)}</b> (si un primer no apareix, l'exponent és 0).`]}}});

add({id:'n_mcd',b:'Divisibilitat',n:'Màxim comú divisor (mcd)',
 th:['El mcd és el divisor més gran que tenen en comú.','Mètode: descompon i agafa els factors <b>comuns</b> amb el <b>menor</b> exponent.','Exemple: 12 = 2<sup>2</sup>·3, 18 = 2·3<sup>2</sup> → mcd = 2·3 = 6.','Problemes de mcd: repartir en grups iguals el més grans possible, tallar en trossos iguals el més llargs possible.'],
 g(R){const g=R.p([2,3,4,5,6,7,8,9,10,12,14,15]);let x,y;do{x=R.i(2,9);y=R.i(2,9)}while(M.gcd(x,y)!==1||x===y);const a=g*x,b=g*y;
  return{q:`Calcula el <b>mcd(${a}, ${b})</b>`,a:{t:'num',v:g},st:[`${a} = ${M.fstr(a)}`,`${b} = ${M.fstr(b)}`,`Factors comuns amb el menor exponent: mcd = <b>${g}</b>`]}}});

add({id:'n_mcm',b:'Divisibilitat',n:'Mínim comú múltiple (mcm)',
 th:['El mcm és el múltiple més menut (sense comptar el 0) que tenen en comú.','Mètode: descompon i agafa els factors <b>comuns i no comuns</b> amb el <b>major</b> exponent.','Exemple: 12 = 2<sup>2</sup>·3, 18 = 2·3<sup>2</sup> → mcm = 2<sup>2</sup>·3<sup>2</sup> = 36.','Problemes de mcm: coses que es repetixen i volem saber quan coincidiran.'],
 g(R){let a,b;do{a=R.i(4,30);b=R.i(4,30)}while(a===b||M.lcm(a,b)>240||M.lcm(a,b)===Math.max(a,b)&&R.ch(.6));const l=M.lcm(a,b);
  return{q:`Calcula el <b>mcm(${a}, ${b})</b>`,a:{t:'num',v:l},st:[`${a} = ${M.fstr(a)}`,`${b} = ${M.fstr(b)}`,`Comuns i no comuns amb el major exponent: mcm = ${M.fstr(l)} = <b>${l}</b>`]}}});

add({id:'n_xifra',b:'Divisibilitat',n:'Xifra perquè siga divisible',
 th:['Per 2: l\'última xifra parell. Per 3: la suma de xifres, múltiple de 3. Per 5: acaba en 0 o 5. Per 9: la suma de xifres, múltiple de 9. Per 10: acaba en 0. Per 11: (suma de les xifres de lloc senar) − (suma de les de lloc parell) és 0 o múltiple de 11.'],
 g(R){const k=R.p([3,9,3,9]);let a,b,c,ok;do{a=R.i(1,9);b=R.i(0,9);c=R.i(0,9);ok=[];for(let x=0;x<10;x++)if((a+b+c+x)%k===0)ok.push(x)}while(ok.length!==1&&k===9||!ok.length);
  const x=ok[0],w=[0,1,2,3,4,5,6,7,8,9].filter(y=>!ok.includes(y));
  return{q:`Quina xifra pot anar en el buit perquè <b>${a}${b}□${c}</b> siga divisible per ${k}?`,a:mc(R,String(x),R.sh(w).slice(0,3).map(String)),st:[`Divisible per ${k}: la suma de les xifres ha de ser múltiple de ${k}.`,`${a} + ${b} + ${c} = ${a+b+c}. Si afegim ${x}: ${a+b+c+x}, que és múltiple de ${k} → <b>${x}</b>${ok.length>1?` (també valdrien ${ok.slice(1).join(', ')})`:''}.`]}}});

/* ----- enters ----- */
add({id:'z_comparar',b:'Nombres enters',n:'Comparar i ordenar enters',
 th:['Els enters són els naturals amb signe: positius (+5), negatius (−5) i el 0.','En la recta numèrica, el de més a la dreta és el major.','Tot positiu és major que tot negatiu. Entre negatius, és major el que té el valor absolut menor: −2 > −7.','Valor absolut |−7| = 7: la distància al 0.'],
 g(R){const vs=R.sh([...new Set(Array.from({length:6},()=>R.ni(-20,20)))]).slice(0,4);while(vs.length<4)vs.push(vs[0]+vs.length*3+1);const big=R.ch(.5),t=big?Math.max(...vs):Math.min(...vs);
  return{q:`Quin és el nombre ${big?'<b>major</b>':'<b>menor</b>'}?`,a:mc(R,fmt(t),vs.filter(v=>v!==t).map(x=>[fmt(x),x<0&&t<0?`Entre negatius, com més lluny del 0, més menut: ${fmt(x)} ${x<t?'&lt;':'&gt;'} ${fmt(t)}.`:`En la recta, ${fmt(x)} està a la ${x<t?'esquerra':'dreta'} de ${fmt(t)}, així que és ${x<t?'menor':'major'}.`])),st:[`Ordenats de menor a major: ${vs.slice().sort((a,b)=>a-b).map(x=>fmt(x)).join(' &lt; ')}.`,`El ${big?'major':'menor'} és <b>${fmt(t)}</b>.`]}}});

add({id:'z_suma',b:'Nombres enters',n:'Sumes i restes d\'enters',
 th:['Mateix signe: se sumen els valors absoluts i es posa el signe comú: (−3) + (−5) = −8.','Signe diferent: es resten i es posa el signe del de major valor absolut: (−8) + 3 = −5.','Restar és sumar l\'oposat: 4 − (−6) = 4 + 6 = 10.','Eliminar parèntesis: +(+a)=+a, +(−a)=−a, −(+a)=−a, −(−a)=+a.'],
 g(R){const n=R.d===1?2:R.d===3?R.i(4,5):R.i(3,4),vs=Array.from({length:n},()=>R.ni(R.d===3?-40:-15,R.d===3?40:15)),ops=vs.map((_,i)=>i?R.p(['+','−']):'');
  let tot=0;const lin=vs.map((v,i)=>{const s=ops[i]==='−'?-v:v;tot+=s;return s});
  return{q:`Calcula: <b>${vs.map((v,i)=>(i?` ${ops[i]} `:'')+(i||v<0?sg(v):fmt(v))).join('')}</b>`,a:{t:'num',v:tot},
   st:[`Eliminem parèntesis: ${lin.map((v,i)=>i?(v<0?' − '+fmt(-v):' + '+fmt(v)):fmt(v)).join('')}`,`Positius: ${fmt(lin.filter(v=>v>0).reduce((a,b)=>a+b,0))}; negatius: ${fmt(lin.filter(v=>v<0).reduce((a,b)=>a+b,0))}`,`Resultat: <b>${fmt(tot)}</b>`]}}});

add({id:'z_mult',b:'Nombres enters',n:'Multiplicació i divisió d\'enters',
 th:['Regla dels signes: <b>+ · + = +</b>, <b>− · − = +</b>, <b>+ · − = −</b>, <b>− · + = −</b>. Igual per a dividir.','Primer el signe, després el número: (−6) · (−4) = +24.'],
 g(R){const a=R.ni(-12,12),b=R.ni(-12,12),div=R.ch(.4);const sgn=(x,y)=>(x<0)===(y<0)?'+':'−';
  if(div){const p=a*b;return{q:`Calcula: <b>${sg(p)} : ${sg(a)}</b>`,a:{t:'num',v:b},st:[`Signe: ${p<0?'−':'+'} : ${a<0?'−':'+'} = ${sgn(p,a)}`,`${Math.abs(p)} : ${Math.abs(a)} = ${Math.abs(b)} → <b>${fmt(b)}</b>`]}}
  return{q:`Calcula: <b>${sg(a)} · ${sg(b)}</b>`,a:{t:'num',v:a*b},st:[`Signe: ${a<0?'−':'+'} · ${b<0?'−':'+'} = ${sgn(a,b)}`,`${Math.abs(a)} · ${Math.abs(b)} = ${Math.abs(a*b)} → <b>${fmt(a*b)}</b>`]}}});

add({id:'z_pot',b:'Nombres enters',n:'Potències i arrels d\'enters',
 th:['Base negativa i exponent <b>parell</b> → resultat positiu: (−2)<sup>4</sup> = 16.','Base negativa i exponent <b>senar</b> → resultat negatiu: (−2)<sup>3</sup> = −8.','Compte: −2<sup>4</sup> = −16 (el signe no està dins de la potència).','Un nombre positiu té dos arrels quadrades: les de 49 són 7 i −7 (±7), perquè 7 · 7 = 49 i (−7) · (−7) = 49. El símbol √49 indica la positiva: √49 = 7. Un nombre negatiu no té arrel quadrada.'],
 g(R){if(R.ch(.4)){const k=R.i(2,15),neg=R.ch(.25),v=k*k;return{q:`Quines són les arrels quadrades de <b>${neg?fmt(-v):fmt(v)}</b>?`,a:mc(R,neg?'No en té':`±${k}`,neg?[`±${k}`,`−${k}`,`${k}`]:[`${k}`,`−${k}`,'No en té']),st:neg?[`Cap nombre multiplicat per ell mateix dona un negatiu: <b>no en té</b>.`]:[`${k} · ${k} = ${v} i (−${k}) · (−${k}) = ${v} → <b>±${k}</b>`]}}
  const b=R.ni(-6,6),e=R.i(2,b*b>16?3:5),v=b**e;return{q:`Calcula: <b>${sg(b)}<sup>${e}</sup></b>`,a:{t:'num',v},st:[`${Array(e).fill(sg(b)).join(' · ')}`,b<0?`Base negativa, exponent ${e%2?'senar → negatiu':'parell → positiu'}: <b>${fmt(v)}</b>`:`= <b>${fmt(v)}</b>`]}}});

add({id:'z_comb',b:'Nombres enters',n:'Operacions combinades amb enters',
 th:['Ordre: parèntesis i claudàtors (de dins a fora), potències i arrels, multiplicacions i divisions, sumes i restes.','Compte amb els signes: aplica la regla dels signes en cada pas.'],g:(R)=>comb(R,'E')});
})();
