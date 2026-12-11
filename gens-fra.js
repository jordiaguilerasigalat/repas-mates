// Generadors: fraccions, decimals, percentatges i proporcionalitat.
(function(){const{add,fmt,F,mc}=M;const gcd=M.gcd,lcm=M.lcm,S=M.simp;
const FS=(n,d)=>{const[a,b]=S(n,d);return F(a,b)};

/* ----- fraccions ----- */
add({id:'f_llegir',b:'Fraccions',n:'Què és una fracció',
 th:['Una fracció indica parts iguals d\'una unitat: el <b>denominador</b> (baix) diu en quantes parts es dividix; el <b>numerador</b> (dalt), quantes n\'agafem.','3/4 es llig «tres quarts». 2/5 «dos cinquens». 7/10 «set desens».'],
 g(R){const n=R.i(2,12),k=R.i(1,n-1),pie=R.ch(.5);
  return{q:'Quina fracció està pintada?',fig:pie?M.pie(k,n):M.barF(k,n),a:{t:'frac',n:k,d:n},st:[`La figura està dividida en <b>${n}</b> parts iguals (denominador).`,`N'hi ha <b>${k}</b> de pintades (numerador): ${F(k,n)}.`]}}});

add({id:'f_unitat',b:'Fraccions',n:'Fraccions i la unitat',
 th:['Numerador <b>menor</b> que el denominador → la fracció és <b>menor que 1</b> (pròpia).','Numerador <b>igual</b> → <b>igual a 1</b>.','Numerador <b>major</b> → <b>major que 1</b> (impròpia).'],
 g(R){const d=R.i(2,12),t=R.i(0,2),n=t===0?R.i(1,d-1):t===1?d:R.i(d+1,3*d);const r=['menor que 1','igual a 1','major que 1'][t];
  return{q:`La fracció ${F(n,d)} és…`,a:{t:'mc',o:['menor que 1','igual a 1','major que 1'],i:t},st:[`Comparem numerador (${n}) i denominador (${d}).`,`${n} ${['&lt;','=','&gt;'][t]} ${d} → és <b>${r}</b>.`]}}});

add({id:'f_comparar',b:'Fraccions',n:'Comparar fraccions',
 th:['Mateix denominador: és major la de numerador major (5/8 > 3/8).','Mateix numerador: és major la de denominador menor (3/4 > 3/7).','Diferents: reduïx a denominador comú (o multiplica en creu): 2/3 i 3/5 → 10/15 i 9/15 → 2/3 > 3/5.'],
 g(R,L){const t=L==='M'?R.i(0,1):R.i(0,2);let a,b,c,d;
  if(t===0){b=d=R.i(3,12);a=R.i(1,b+2);do c=R.i(1,b+2);while(c===a)}
  else if(t===1){a=c=R.i(1,9);b=R.i(2,12);do d=R.i(2,12);while(d===b)}
  else{do{a=R.i(1,9);b=R.i(2,10);c=R.i(1,9);d=R.i(2,10)}while(a*d===c*b||b===d)}
  const s=a*d>c*b?'&gt;':'&lt;',sym=a*d>c*b?'>':'<';const m=lcm(b,d);
  const st=t===0?[`Mateix denominador: comparem numeradors ${a} i ${c}.`]:t===1?[`Mateix numerador: és major la que té el denominador menor.`]:[`Denominador comú: mcm(${b}, ${d}) = ${m}.`,`${F(a,b)} = ${F(a*m/b,m)} i ${F(c,d)} = ${F(c*m/d,m)}.`];
  return{q:`Quin signe va entre ${F(a,b)} □ ${F(c,d)}?`,a:{t:'mc',o:['&gt;','&lt;','='],i:sym==='>'?0:1},st:[...st,`Per tant: ${F(a,b)} <b>${s}</b> ${F(c,d)}.`]}}});

add({id:'f_dun',b:'Fraccions',n:'Fracció d\'un nombre',
 th:['Per a calcular una fracció d\'un nombre: <b>dividix entre el denominador i multiplica pel numerador</b>.','3/5 de 40 → 40 : 5 = 8 → 8 × 3 = 24.','Al revés (E.S.O.): si 3/5 del total són 24, una cinquena part és 24 : 3 = 8 i el total 8 × 5 = 40.'],
 g(R,L){const d=R.i(2,10),n=R.i(1,d-1),u=R.i(2,L==='M'?15:40),N=d*u;
  if(L!=='M'&&R.ch(.4))return{q:`Els ${F(n,d)} d'un nombre són <b>${fmt(n*u)}</b>. Quin és el nombre?`,a:{t:'num',v:N},st:[`Si ${n} parts són ${fmt(n*u)}, una part és ${fmt(n*u)} : ${n} = ${u}.`,`El total són ${d} parts: ${u} × ${d} = <b>${fmt(N)}</b>.`]};
  return{q:`Calcula ${F(n,d)} de <b>${fmt(N)}</b>`,a:{t:'num',v:n*u},st:[`Dividim entre el denominador: ${fmt(N)} : ${d} = ${u}.`,`Multipliquem pel numerador: ${u} × ${n} = <b>${fmt(n*u)}</b>.`]}}});

add({id:'f_divisio',b:'Fraccions',n:'La fracció com a divisió',
 th:['Una fracció és una divisió: <b>3/4 = 3 : 4 = 0,75</b>.','Si el numerador és múltiple del denominador, el resultat és un nombre natural: 12/4 = 3.','Una fracció equivalent a un natural: 5 = 10/2 = 15/3…'],
 g(R){const d=R.p([2,4,5,8,10,20,25]),n=R.i(1,3*d),v=n/d;
  return{q:`Escriu com a nombre: ${F(n,d)} = ?`,a:{t:'num',v},st:[`Fem la divisió: ${n} : ${d} = <b>${fmt(v)}</b>.`]}}});

add({id:'f_equiv',b:'Fraccions',n:'Fraccions equivalents',
 th:['Dos fraccions són <b>equivalents</b> si representen la mateixa quantitat: 1/2 = 2/4 = 3/6.','S\'obtenen multiplicant (amplificar) o dividint (simplificar) numerador i denominador pel mateix nombre.','Comprovació en creu: a/b = c/d si a·d = b·c.'],
 g(R){const d=R.i(2,9),n=R.i(1,d-1),k=R.i(2,8),top=R.ch(.5);
  return top?{q:`Completa: ${F(n,d)} = ${F('?',d*k)}`,a:{t:'num',v:n*k},st:[`El denominador s'ha multiplicat per ${k} (${d} × ${k} = ${d*k}).`,`El numerador també: ${n} × ${k} = <b>${n*k}</b>.`]}
   :{q:`Completa: ${F(n*k,d*k)} = ${F(n,'?')}`,a:{t:'num',v:d},st:[`El numerador s'ha dividit entre ${k} (${n*k} : ${k} = ${n}).`,`El denominador també: ${d*k} : ${k} = <b>${d}</b>.`]}}});

add({id:'f_mixt',b:'Fraccions',n:'Nombres mixtos',
 th:['Una fracció major que 1 es pot escriure com a <b>nombre mixt</b>: una part entera i una fracció.','17/5 → 17 : 5 = 3 i sobren 2 → <b>3 i 2/5</b>.','Al revés: 3 i 2/5 = (3 × 5 + 2)/5 = 17/5.'],
 g(R){const d=R.i(2,9),e=R.i(1,6),r=R.i(1,d-1),n=e*d+r;
  if(R.ch(.5))return{q:`Escriu ${F(n,d)} com a nombre mixt.`,a:{t:'multi',f:[{l:'Part entera',v:e},{l:'Numerador',v:r},{l:'Denominador',v:d}]},st:[`${n} : ${d} = ${e} i sobren ${r}.`,`<b>${e} i ${F(r,d)}</b>`]};
  return{q:`Escriu <b>${e} i ${F(r,d)}</b> com a fracció.`,a:{t:'frac',n,d},st:[`${e} × ${d} + ${r} = ${n}`,`<b>${F(n,d)}</b>`]}}});

add({id:'f_simpl',b:'Fraccions',n:'Fracció irreductible',
 th:['Simplificar és dividir numerador i denominador pel mateix nombre.','La fracció <b>irreductible</b> ja no es pot simplificar més: dividix directament entre el mcd.','36/48 → mcd = 12 → 3/4.'],
 g(R){const d=R.i(2,12),n=R.i(1,d-1);if(gcd(n,d)!==1)return this.g(R);const k=R.i(2,9),N=n*k,D=d*k;
  return{q:`Simplifica fins a la fracció irreductible: ${F(N,D)}`,a:{t:'frac',n,d,irr:true},st:[`mcd(${N}, ${D}) = ${gcd(N,D)}.`,`${N} : ${gcd(N,D)} = ${n} i ${D} : ${gcd(N,D)} = ${d} → <b>${F(n,d)}</b>.`]}}});

add({id:'f_suma',b:'Fraccions',n:'Suma i resta de fraccions',
 th:['<b>Mateix denominador</b>: se sumen (o resten) els numeradors i es deixa el denominador: 2/7 + 3/7 = 5/7.','<b>Denominador diferent</b>: primer reduïx a denominador comú amb el mcm, després suma: 1/4 + 1/6 = 3/12 + 2/12 = 5/12.','Al final, simplifica si es pot.'],
 g(R,L){const same=L==='M'||R.d===1||(R.d===2&&R.ch(.25)),sub=R.ch(.4);let a,b,c,d;
  if(same){b=d=R.i(3,12);a=R.i(1,b);c=R.i(1,b);if(sub&&c>a)[a,c]=[c,a];if(sub&&a===c)a++;}
  else{do{b=R.i(2,R.d===3?15:10);d=R.i(2,R.d===3?15:10);a=R.i(1,b+1);c=R.i(1,d)}while(b===d||(sub&&a*d<=c*b))}
  const m=same?b:lcm(b,d),A=a*m/b,C=c*m/d,N=sub?A-C:A+C,op=sub?'−':'+',[sn,sd]=S(N,m);
  const st=same?[`Mateix denominador: ${a} ${op} ${c} = ${N} → ${F(N,m)}`]:[`mcm(${b}, ${d}) = ${m}`,`${F(a,b)} = ${F(A,m)} i ${F(c,d)} = ${F(C,m)}`,`${F(A,m)} ${op} ${F(C,m)} = ${F(N,m)}`];
  if(sn!==N)st.push(`Simplificant: <b>${F(sn,sd)}</b>`);
  const irr=L!=='M'&&L!=='P';return{q:`Calcula: ${F(a,b)} ${op} ${F(c,d)}${irr?' (dona el resultat simplificat)':''}`,a:irr?{t:'frac',n:sn,d:sd,irr:true}:{t:'frac',n:N,d:m},st}}});

add({id:'f_mult',b:'Fraccions',n:'Multiplicació i divisió de fraccions',
 th:['<b>Multiplicar</b>: numerador per numerador i denominador per denominador: 2/3 · 4/5 = 8/15.','<b>Dividir</b>: multiplica en creu: 2/3 : 4/5 = (2·5)/(3·4) = 10/12 = 5/6.','Un natural és una fracció amb denominador 1: 3 · 2/7 = 6/7.'],
 g(R){const[a,b]=M.cp(R,1,9,2,9),[c,d]=M.cp(R,1,9,2,9),div=R.ch(.5);const N=div?a*d:a*c,D=div?b*c:b*d,[sn,sd]=S(N,D);
  return{q:`Calcula: ${F(a,b)} ${div?':':'·'} ${F(c,d)} (dona el resultat simplificat)`,a:{t:'frac',n:sn,d:sd,irr:true},st:[div?`Multipliquem en creu: (${a} · ${d}) / (${b} · ${c}) = ${F(N,D)}`:`Numeradors: ${a} · ${c} = ${N}; denominadors: ${b} · ${d} = ${D} → ${F(N,D)}`,...(sn!==N?[`Simplificant: <b>${F(sn,sd)}</b>`]:[])]}}});

add({id:'f_comb',b:'Fraccions',n:'Operacions combinades amb fraccions',
 th:['Mateix ordre que amb naturals: parèntesis, multiplicacions i divisions, sumes i restes.','Simplifica en cada pas per a treballar amb nombres més menuts.'],
 g(R){const[a,b]=M.cp(R,1,5,2,6),[c,d]=M.cp(R,1,5,2,6),[e,f]=M.cp(R,1,5,2,6);
  const pN=c*e,pD=d*f,m=lcm(b,pD),N=a*m/b+pN*m/pD,[sn,sd]=S(N,m);
  return{q:`Calcula: ${F(a,b)} + ${F(c,d)} · ${F(e,f)} (dona el resultat simplificat)`,a:{t:'frac',n:sn,d:sd,irr:true},st:[`Primer la multiplicació: ${F(c,d)} · ${F(e,f)} = ${F(pN,pD)}`,`Denominador comú ${m}: ${F(a*m/b,m)} + ${F(pN*m/pD,m)} = ${F(N,m)}`,...(sn!==N?[`Simplificant: <b>${F(sn,sd)}</b>`]:[])]}}});

add({id:'f_recta',b:'Fraccions',n:'Fraccions en la recta numèrica',
 th:['Dividix cada unitat en tantes parts com diu el denominador.','Compta tantes parts com diu el numerador des del 0.','Si la fracció és negativa, compta cap a l\'esquerra.'],
 g(R,L){const d=R.p([2,3,4,5,6,8,10]),neg=L!=='M'&&R.ch(.4),n=R.i(1,2*d-1)*(neg?-1:1);
  return{q:`Situa ${F(n,d)} en la recta numèrica (arrossega el punt).`,a:{t:'line',min:neg?-2:0,max:2,div:d,v:n/d,lab:F(n,d)},st:[`Cada unitat està dividida en ${d} parts.`,`Compta ${Math.abs(n)} parts des del 0 cap a la ${neg?'esquerra':'dreta'}.`]}}});

/* ----- decimals ----- */
add({id:'d_valor',b:'Decimals',n:'Unitats decimals',
 th:['1 unitat = 10 dècimes = 100 centèsimes = 1.000 mil·lèsimes.','En 3,457: 3 unitats, 4 dècimes, 5 centèsimes, 7 mil·lèsimes.','0,1 = 1/10; 0,01 = 1/100; 0,001 = 1/1000.'],
 g(R){const n=R.i(1000,99999)/1000,s=fmt(n,3),[e,dd]=s.split(','),p=R.i(0,2),nm=['dècimes','centèsimes','mil·lèsimes'][p];
  if(R.ch(.5))return{q:`Quantes <b>${nm}</b> hi ha en ${s}?`,a:{t:'num',v:Math.floor(Math.round(n*1000)/10**(2-p))},st:[`1 unitat = ${['10','100','1.000'][p]} ${nm}.`,`${s} = <b>${fmt(Math.floor(Math.round(n*1000)/10**(2-p)))}</b> ${nm}${p<2?' (i una mica més)':''}.`]};
  return{q:`En ${s}, quina xifra està en les <b>${nm}</b>?`,a:{t:'num',v:+dd[p]},st:[`Després de la coma: dècimes (${dd[0]}), centèsimes (${dd[1]}), mil·lèsimes (${dd[2]}).`,`Resposta: <b>${dd[p]}</b>.`]}}});

add({id:'d_comparar',b:'Decimals',n:'Comparar i ordenar decimals',
 th:['Primer compara la part entera.','Si és igual, compara les dècimes, després les centèsimes…','Truc: posa el mateix nombre de decimals afegint zeros: 3,5 = 3,50 > 3,45.'],
 g(R){const e=R.i(0,20),vs=[...new Set([e+R.i(1,9)/10,e+R.i(10,99)/100,e+R.i(100,999)/1000,e+R.i(1,9)/100,e+R.i(10,99)/1000])].slice(0,4),big=R.ch(.6),t=big?Math.max(...vs):Math.min(...vs);
  return{q:`Quin és el nombre ${big?'<b>més gran</b>':'<b>més menut</b>'}?`,a:mc(R,fmt(t),vs.filter(v=>v!==t).map(v=>[fmt(v),`Iguala els decimals: ${fmt(v,3)} i ${fmt(t,3)}. ${String(fmt(v)).length>String(fmt(t)).length?'Tindre més xifres decimals no el fa més gran. ':''}Compara xifra a xifra des de l'esquerra.`])),st:[`Amb tres decimals: ${vs.map(v=>fmt(v,3)).join(' · ')}.`,`El ${big?'més gran':'més menut'} és <b>${fmt(t)}</b>.`]}}});

add({id:'d_arrod',b:'Decimals',n:'Aproximar decimals',
 th:['Mira la xifra de la dreta de la que vols aproximar: si és 5 o més, puja 1; si és menor de 5, es queda igual.','4,267 a les dècimes → 4,3. A les centèsimes → 4,27. A les unitats → 4.'],
 g(R){const n=R.i(1001,99999)/1000,p=R.i(0,2),nm=['unitats','dècimes','centèsimes'][p],r=Math.round(n*10**p)/10**p,s=fmt(n,3);
  return{q:`Aproxima <b>${s}</b> a les <b>${nm}</b>.`,a:{t:'num',v:r},st:[`Mirem la xifra següent a les ${nm}: ${s.split(',')[1][p]}.`,`Resultat: <b>${fmt(r,p)}</b>.`]}}});

add({id:'d_frac',b:'Decimals',n:'Fraccions decimals i decimals',
 th:['Fracció decimal: el denominador és 10, 100, 1.000…','37/100 = 0,37 (tants decimals com zeros té el denominador).','0,5 = 1/2; 0,25 = 1/4; 0,75 = 3/4; 0,2 = 1/5.'],
 g(R){const d=R.p([10,100,1000]),n=R.i(1,d*3-1);if(n%10===0)return this.g(R);const v=n/d;
  if(R.ch(.5))return{q:`Escriu en forma decimal: ${F(n,d)}`,a:{t:'num',v},st:[`El denominador ${fmt(d)} té ${String(d).length-1} ${d===10?'zero':'zeros'} → ${String(d).length-1} ${d===10?'decimal':'decimals'}: <b>${fmt(v)}</b>.`]};
  return{q:`Escriu <b>${fmt(v)}</b> com a fracció decimal.`,a:{t:'frac',n,d},st:[`${fmt(v)} té ${String(d).length-1} decimals → denominador ${fmt(d)}: <b>${F(n,d)}</b>.`]}}});

add({id:'d_classif',b:'Decimals',n:'Fracció a decimal i classificació',
 th:['Dividix numerador entre denominador.','<b>Exacte</b>: té decimals que s\'acaben (3/8 = 0,375).','<b>Periòdic pur</b>: es repetix des de la coma (1/3 = 0,333…).','<b>Periòdic mixt</b>: abans del període hi ha alguna xifra que no es repetix (1/6 = 0,1666…).','Truc: si el denominador (simplificat) només té factors 2 i 5 → exacte.'],
 g(R){const c=R.p([[3,8,'exacte','0,375'],[1,3,'periòdic pur','0,333…'],[1,6,'periòdic mixt','0,1666…'],[7,4,'exacte','1,75'],[2,9,'periòdic pur','0,222…'],[5,12,'periòdic mixt','0,41666…'],[4,11,'periòdic pur','0,3636…'],[7,20,'exacte','0,35'],[7,15,'periòdic mixt','0,4666…'],[5,7,'periòdic pur','0,714285714…'],[9,25,'exacte','0,36'],[11,30,'periòdic mixt','0,3666…']]);
  return{q:`Quin tipus de decimal és ${F(c[0],c[1])}?`,a:{t:'mc',o:['exacte','periòdic pur','periòdic mixt'],i:['exacte','periòdic pur','periòdic mixt'].indexOf(c[2])},st:[`${c[0]} : ${c[1]} = ${c[3]}`,`És <b>${c[2]}</b>. (Denominador ${c[1]} = ${M.fstr(c[1])}: ${M.factor(c[1]).every(f=>f[0]===2||f[0]===5)?'només 2 i 5, per això és exacte':'té factors diferents de 2 i 5, per això és periòdic'}.)`]}}});

add({id:'d_suma',b:'Decimals',n:'Sumes i restes de decimals',
 th:['Col·loca els nombres amb les <b>comes alineades</b> (unitats davall d\'unitats).','Completa amb zeros si cal: 5,3 − 2,47 → 5,30 − 2,47 = 2,83.'],
 g(R){const a=R.i(100,99999)/R.p([10,100,1000]),b=R.i(100,9999)/R.p([10,100]),sub=R.ch(.5);const[x,y]=sub&&b>a?[b,a]:[a,b];const r=M.rnd(sub?x-y:x+y),dp=Math.max(...[x,y].map(v=>(fmt(v).split(',')[1]||'').length));
  return{q:`Calcula: <b>${fmt(x)} ${sub?'−':'+'} ${fmt(y)}</b>`,a:{t:'num',v:r},st:[`Alineem les comes i completem amb zeros: ${fmt(x,dp)} ${sub?'−':'+'} ${fmt(y,dp)}`,`Resultat: <b>${fmt(r)}</b>`]}}});

add({id:'d_mult',b:'Decimals',n:'Multiplicació de decimals',
 th:['Multiplica com si no hi haguera comes.','El resultat té tants decimals com tenen els dos factors junts.','2,4 × 1,35 → 24 × 135 = 3.240 → 1+2 = 3 decimals → 3,240 = 3,24.'],
 g(R,L){const nat=R.d===1||(L==='M'&&R.d===2&&R.ch(.5)),a=R.i(11,999)/R.p([10,100]),b=nat?R.i(2,25):R.d===3?R.i(101,999)/100:R.i(11,99)/10;const da=(fmt(a).split(',')[1]||'').length,db=(fmt(b).split(',')[1]||'').length;
  const r=M.rnd(a*b),A=Math.round(a*10**da),B=Math.round(b*10**db);
  return{q:`Calcula: <b>${fmt(a)} × ${fmt(b)}</b>`,a:{t:'num',v:r},st:[`Sense comes: ${fmt(A)} × ${fmt(B)} = ${fmt(A*B)}`+(String(A*B).length<=7?M.vmul(Math.max(A,B),Math.min(A,B)):''),`Decimals: ${da} + ${db} = ${da+db} → <b>${fmt(r)}</b>`]}}});

add({id:'d_div',b:'Decimals',n:'Divisió de decimals',
 th:['<b>Decimal entre natural</b>: dividix normal i posa la coma al quocient quan baixes la primera xifra decimal.','<b>Entre un decimal</b>: multiplica dividend i divisor per 10, 100… fins que el divisor no tinga comes: 4,5 : 0,15 = 450 : 15 = 30.','Per a traure decimals al quocient, afig un 0 al residu i continua.'],
 g(R,L){if(L==='M'||R.ch(.5)){const d=R.i(2,9),q=R.i(11,999)/R.p([10,100]);const D=M.rnd(d*q);return{q:`Calcula: <b>${fmt(D)} : ${d}</b>`,a:{t:'num',v:q},st:[`Dividim com amb naturals; quan baixem la primera xifra decimal, posem la coma al quocient.`,`${fmt(D)} : ${d} = <b>${fmt(q)}</b> (prova: ${d} × ${fmt(q)} = ${fmt(D)}).`]}}
  const d=R.i(2,99)/R.p([10,100]),q=R.i(2,60),D=M.rnd(d*q),k=(fmt(d).split(',')[1]||'').length;
  return{q:`Calcula: <b>${fmt(D)} : ${fmt(d)}</b>`,a:{t:'num',v:q},st:[`Multipliquem els dos per ${fmt(10**k)}: ${fmt(M.rnd(D*10**k))} : ${fmt(M.rnd(d*10**k))}`,`= <b>${q}</b>`]}}});

add({id:'d_estima',b:'Decimals',n:'Estimacions amb decimals',
 th:['Arrodonix a les unitats (o desenes) i calcula de cap.','19,8 × 5,1 ≈ 20 × 5 = 100.'],
 g(R){const a=R.i(2,30)+R.p([-.2,-.1,.1,.2,.3]),b=R.i(2,9)+R.p([-.1,.1,.2]),e=Math.round(a)*Math.round(b);
  return{q:`Quin és el resultat més aproximat de <b>${fmt(a)} × ${fmt(b)}</b>?`,a:mc(R,fmt(e),[[fmt(e*10),'Mira on va la coma: el resultat és 10 vegades massa gran.'],[fmt(e/10),'Mira on va la coma: el resultat és 10 vegades massa menut.'],[fmt(Math.round(a)+Math.round(b)),'Has sumat, però l\'operació és una multiplicació.']]),st:[`${fmt(a)} ≈ ${Math.round(a)} i ${fmt(b)} ≈ ${Math.round(b)}`,`${Math.round(a)} × ${Math.round(b)} = <b>${e}</b> (exacte: ${fmt(M.rnd(a*b))}).`]}}});

/* ----- percentatges i proporcionalitat ----- */
add({id:'p_percent',b:'Percentatges',n:'Percentatges',
 th:['Un percentatge és una fracció de denominador 100: 25 % = 25/100.','Per a calcular el % d\'una quantitat: multiplica pel % i dividix entre 100. 30 % de 80 = 80 × 30 : 100 = 24.','Fàcils: 50 % = la meitat; 25 % = la quarta part; 10 % = dividir entre 10; 75 % = tres quartes parts.'],
 g(R,L){const p=R.p(R.d===1?[10,25,50]:L==='M'&&R.d===2?[10,20,25,50,75,5]:[5,12,15,16,30,35,40,60,65,80,95]),N=R.i(2,L==='M'?40:90)*(100/M.gcd(p,100));const v=N*p/100;
  if((L!=='M'&&R.d>1&&R.ch(.35))||(R.d===3&&R.ch(.5))){return{q:`El ${p} % d'un nombre és <b>${fmt(v)}</b>. Quin és el nombre?`,a:{t:'num',v:N},st:[`L'1 % és ${fmt(v)} : ${p} = ${fmt(v/p)}.`,`El 100 % és ${fmt(v/p)} × 100 = <b>${fmt(N)}</b>.`]}}
  return{q:`Calcula el <b>${p} %</b> de <b>${fmt(N)}</b>`,a:{t:'num',v},st:[`${fmt(N)} × ${p} : 100`,`= ${fmt(N*p)} : 100 = <b>${fmt(v)}</b>`]}}});

add({id:'p_augment',b:'Percentatges',n:'Augments i disminucions percentuals',
 th:['<b>Augment</b> del 20 %: calcula el 20 % i suma\'l. O directament ×1,20.','<b>Descompte</b> del 20 %: calcula el 20 % i resta\'l. O directament ×0,80.','Exemple: jaqueta de 50 € amb un 30 % de descompte → 50 × 0,70 = 35 €.'],
 g(R,L){const p=R.p([10,20,25,30,40,50,15,5]),N=R.i(2,30)*20,up=R.ch(.4),v=N*p/100,r=up?N+v:N-v;
  return{q:`Un article costa <b>${fmt(N)} €</b>. ${up?`Puja un <b>${p} %</b>`:`Té un descompte del <b>${p} %</b>`}. Quant costa ara?`,a:{t:'num',v:r,u:'€'},u:'€',st:[`${p} % de ${fmt(N)} = ${fmt(N)} × ${p} : 100 = ${fmt(v)} €`,`${fmt(N)} ${up?'+':'−'} ${fmt(v)} = <b>${fmt(r)} €</b>`,`(Directament: ${fmt(N)} × ${fmt((100+(up?p:-p))/100)} = ${fmt(r)})`]}}});

add({id:'p_prop',b:'Proporcionalitat',n:'Raó i proporció',
 th:['Una <b>raó</b> és un quocient entre dos quantitats: a/b.','Una <b>proporció</b> és una igualtat de dos raons: a/b = c/d.','Propietat: els productes en creu són iguals: a · d = b · c.','Terme desconegut: 3/5 = x/20 → x = 3 · 20 / 5 = 12.'],
 g(R){const a=R.i(1,12),b=R.i(2,12),k=R.i(2,9),c=a*k,d=b*k;const pos=R.i(0,3);const t=[a,b,c,d];const v=t[pos];t[pos]='x';
  return{q:`Calcula x en la proporció: ${F(t[0],t[1])} = ${F(t[2],t[3])}`,a:{t:'num',v},st:[`Productes en creu: ${t[0]} · ${t[3]} = ${t[1]} · ${t[2]}`,`x = <b>${v}</b>`]}}});

add({id:'p_directa',b:'Proporcionalitat',n:'Regla de tres directa',
 th:['Dos magnituds són <b>directament proporcionals</b> si quan una es multiplica per 2, 3… l\'altra també.','Regla de tres: si 3 kg costen 6 €, 7 kg costen x → x = 7 · 6 / 3 = 14 €.','També per reducció a la unitat: 1 kg costa 6 : 3 = 2 €, 7 kg costen 14 €.'],
 g(R){const k=R.i(0,5),a=R.i(2,9);let b;do b=R.i(2,15);while(b===a);
  const C=[[1,3,(x,y)=>`Si <b>${a} kg</b> de pomes costen <b>${fmt(x)} €</b>, quant costaran <b>${b} kg</b>?`,'€','kg'],[1,2,(x)=>`Si <b>${a} litres</b> de gasolina costen <b>${fmt(x)} €</b>, quant costaran <b>${b} litres</b>?`,'€','litre'],[5,9,(x)=>`Si <b>${a} entrades</b> de cine costen <b>${fmt(x)} €</b>, quant costaran <b>${b} entrades</b>?`,'€','entrada'],[8,15,(x)=>`Per <b>${a} hores</b> de treball cobres <b>${fmt(x)} €</b>. Quant cobraràs per <b>${b} hores</b>?`,'€','hora'],[60,110,(x)=>`Un cotxe fa <b>${fmt(x)} km</b> en <b>${a} hores</b>. Quants km farà en <b>${b} hores</b> a la mateixa velocitat?`,'km','hora'],[6,12,(x)=>`Si <b>${a} paquets</b> porten <b>${fmt(x)} galetes</b>, quantes galetes porten <b>${b} paquets</b>?`,'galetes','paquet']][k];
  const u=R.i(C[0],C[1]);
  return{q:C[2](a*u),a:{t:'num',v:b*u,u:C[3]},u:C[3],st:[`Reducció a la unitat: ${fmt(a*u)} : ${a} = ${u} ${C[3]} per ${C[4]}`,`${b} × ${u} = <b>${fmt(b*u)} ${C[3]}</b>`]}}});

add({id:'p_repart',b:'Proporcionalitat',n:'Repartiments proporcionals',
 th:['Per a repartir una quantitat de manera directament proporcional a uns nombres: suma els nombres, dividix la quantitat entre la suma i multiplica per cada un.','Repartir 120 € proporcionalment a 2 i 4 → 120 : 6 = 20 → 40 € i 80 €.'],
 g(R){const a=R.i(1,6),b=R.i(2,8),u=R.i(3,30)*5,T=(a+b)*u;
  return{q:`Repartim <b>${fmt(T)} €</b> entre dos germanes de manera directament proporcional a les hores que han treballat: <b>${a} h</b> i <b>${b} h</b>. Quant cobra cada una?`,a:{t:'multi',f:[{l:`La de ${a} h`,v:a*u},{l:`La de ${b} h`,v:b*u}]},st:[`Total de parts: ${a} + ${b} = ${a+b}`,`Una part: ${fmt(T)} : ${a+b} = ${fmt(u)} €`,`${a} × ${fmt(u)} = <b>${fmt(a*u)} €</b>; ${b} × ${fmt(u)} = <b>${fmt(b*u)} €</b>`]}}});
})();
