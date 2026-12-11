// Generadors afegits per a les unitats 1-4 de 5é: ordres d'unitats, romans, distributiva, multiplicació amb zeros, problemes de diversos passos.
(function(){const{add,fmt,mc}=M;
const POS=['unitats','desenes','centenes','unitats de miler','desenes de miler','centenes de miler','unitats de milió','desenes de milió','centenes de milió'];
const AB=['U','D','C','UM','DM','CM','U. de milió','D. de milió','C. de milió'];

add({id:'n_antpost',b:'Nombres',n:'Nombre anterior i posterior',
 th:['El <b>posterior</b> és el nombre + 1; l\'<b>anterior</b>, el nombre − 1.','Compte quan hi ha 9 o 0 al final: el posterior de 6.999.999 és 7.000.000; l\'anterior de 1.000.100 és 1.000.099.'],
 g(R){const k=R.i(3,7),base=R.i(1,9)*10**k,n=R.p([base,base-1,base+R.p([1,10,100]),base+10**R.i(1,k-1)]);
  return{q:`Escriu l'anterior i el posterior de <b>${fmt(n)}</b>.`,a:{t:'multi',f:[{l:'Anterior',v:n-1},{l:'Posterior',v:n+1}]},st:[`Anterior: ${fmt(n)} − 1 = <b>${fmt(n-1)}</b>`,`Posterior: ${fmt(n)} + 1 = <b>${fmt(n+1)}</b>`]}}});

add({id:'n_entre',b:'Nombres',n:'Entre quins nombres està',
 th:['Per a saber entre quines centenes de miler està 618.500, mira la xifra de les centenes de miler (6): està entre 600.000 i 700.000.','Esta idea servix per a aproximar: després mires quin dels dos està més a prop.'],
 g(R){const k=R.i(3,7),n=R.i(10**(k+1),10**(k+2)-1),lo=Math.floor(n/10**k)*10**k;if(n===lo)return this.g(R);
  return{q:`Entre quines <b>${POS[k]}</b> està <b>${fmt(n)}</b>?`,a:{t:'multi',f:[{l:'Entre',v:lo},{l:'i',v:lo+10**k}]},st:[`Mirem fins a la xifra de les ${POS[k]} i la resta la posem a zero: ${fmt(lo)}.`,`La següent és ${fmt(lo)} + ${fmt(10**k)} = ${fmt(lo+10**k)}.`,`Està entre <b>${fmt(lo)}</b> i <b>${fmt(lo+10**k)}</b>.`]}}});

add({id:'n_buit',b:'Nombres',n:'Completa perquè siga cert',
 th:['Per a comparar dos nombres de les mateixes xifres, mira d\'esquerra a dreta la primera xifra diferent.','Si una xifra està amagada, pensa quins valors fan que la comparació siga certa.'],
 g(R){const n=R.i(10000000,999999999),s=String(n),p=R.i(1,s.length-3);const a=+s[p];if(a===0)return this.g(R);
  const rest=s.slice(p+1),rest2=String(R.i(0,10**rest.length-1)).padStart(rest.length,'0');if(rest===rest2)return this.g(R);
  const big=rest>rest2?a:a-1;const fm=t=>fmt(+t).replace('□','□');
  const B=s.slice(0,p)+'□'+rest2;const show=x=>{const c=x.split('');let o='';for(let i=0;i<c.length;i++){o+=c[i];const r=c.length-1-i;if(r>0&&r%3===0)o+='.'}return o};
  return{q:`Quina és la xifra <b>més gran</b> que pot anar en el buit perquè siga cert?<br>${show(s)} &gt; ${show(B)}`,a:{t:'num',v:big},
   st:[`Les xifres anteriors al buit són iguals. Ara comparem ${a} amb □.`,rest>rest2?`Si □ = ${a}, decidixen les xifres següents: ${rest} &gt; ${rest2}, i també és cert.`:`Si □ = ${a}, les xifres següents (${rest} i ${rest2}) farien que no fóra cert.`,`La més gran possible és <b>${big}</b>.`]}}});

add({id:'n_descompon',b:'Nombres',n:'Descomposició de nombres',
 th:['Descompondre és separar el nombre en el valor de cada xifra.','1.654.320 = 1 U. de milió + 6 CM + 5 DM + 4 UM + 3 C + 2 D = 1.000.000 + 600.000 + 50.000 + 4.000 + 300 + 20.','1 U. de milió = 10 CM = 1.000 UM = 1.000.000 U.'],
 g(R){if(R.ch(.4)){const d=R.i(1,9),k=R.i(4,8);return{q:`Quantes unitats són <b>${d} ${AB[k]}</b>?`,a:{t:'num',v:d*10**k},st:[`1 ${AB[k]} = ${fmt(10**k)} unitats.`,`${d} × ${fmt(10**k)} = <b>${fmt(d*10**k)}</b>`]}}
  const n=R.i(1000000,99999999),s=String(n).split('').reverse();const parts=s.map((d,i)=>[+d,i]).filter(x=>x[0]).reverse();const hide=R.i(0,parts.length-1);
  const txt=parts.map(([d,i],j)=>j===hide?`□ ${AB[i]}`:`${d} ${AB[i]}`).join(' + ');
  return{q:`Completa la descomposició:<br>${fmt(n)} = ${txt}`,a:{t:'num',v:parts[hide][0]},st:[`La xifra de les ${POS[parts[hide][1]]} de ${fmt(n)} és <b>${parts[hide][0]}</b>.`,`${fmt(n)} = ${parts.map(([d,i])=>fmt(d*10**i)).join(' + ')}`]}}});

add({id:'n_serie',b:'Nombres',n:'Sèries numèriques',
 th:['Mira quant augmenta (o disminuïx) d\'un terme al següent i continua igual.','97.000, 98.000, 99.000… va de 1.000 en 1.000: el següent és 100.000.'],
 g(R){const st=R.p([10,100,1000,10000,100000,5000,25000,250]),neg=R.ch(.3),a=R.i(5,99)*st*(R.ch(.5)?10:1);const t=[0,1,2,3].map(i=>neg?a+3*st-i*st:a+i*st);
  return{q:`Quin és el terme següent? <b>${t.slice(0,3).map(x=>fmt(x)).join(', ')}, …</b>`,a:{t:'num',v:t[3]},st:[`Cada terme ${neg?'baixa':'puja'} ${fmt(st)}.`,`${fmt(t[2])} ${neg?'−':'+'} ${fmt(st)} = <b>${fmt(t[3])}</b>`]}}});

add({id:'n_romans2',b:'Nombres',n:'Romans: ratlla i segles',
 th:['Una ratlla damunt d\'una lletra o grup de lletres multiplica el seu valor per 1.000: V̄ = 5.000, X̄V̄ = 15.000.','Per a saber el segle d\'un any, suma 1 al nombre format per les xifres dels milers i les centenes: 1825 → 18 + 1 = 19 → segle XIX (si l\'any acaba en 00, és l\'últim del segle anterior: 1900 → segle XIX).'],
 g(R){if(R.ch(.5)){const y=R.i(101,2099);const c=y%100===0?y/100:Math.floor(y/100)+1;const rom=M.romans(c).map(x=>x[1]).join('');
   return{q:`En quin segle és l'any <b>${y}</b>? Escriu-lo en nombres romans.`,a:{t:'txt',v:[rom]},st:[y%100===0?`Acaba en 00: és l'últim any del segle ${c}.`:`${Math.floor(y/100)} + 1 = ${c}`,`Segle <b>${rom}</b>`]}}
  const a=R.i(2,39),b=R.ch(.5)?R.i(1,999):0;const ra=M.romans(a).map(x=>x[1]).join(''),rb=b?M.romans(b).map(x=>x[1]).join(''):'';
  return{q:`Quin valor té <b><span style="text-decoration:overline">${ra}</span>${rb}</b>?`,a:{t:'num',v:a*1000+b},st:[`La ratlla multiplica per 1.000: ${ra} = ${a} → ${fmt(a*1000)}.`,...(b?[`${rb} = ${b}`]:[]),`Total: <b>${fmt(a*1000+b)}</b>`]}}});

add({id:'o_factcomu',b:'Operacions',n:'Distributiva al revés (factor comú)',
 th:['Si dos productes tenen un factor igual, es pot traure fora: <b>7 × 6 + 7 × 4 = 7 × (6 + 4) = 70</b>.','També amb restes: 9 × 8 − 9 × 5 = 9 × (8 − 5) = 27.','Així és més fàcil calcular de cap.'],
 g(R){const a=R.i(2,9),b=R.i(2,9),c=R.i(1,9),neg=R.ch(.4)&&b>c,op=neg?'−':'+',s=neg?b-c:b+c;
  return{q:`Calcula traient el factor comú: <b>${a} × ${b} ${op} ${a} × ${c}</b>`,a:{t:'num',v:a*s},st:[`El factor que es repetix és ${a}.`,`${a} × (${b} ${op} ${c}) = ${a} × ${s}`,`= <b>${a*s}</b>`]}}});

add({id:'o_multzeros',b:'Operacions',n:'Multiplicar amb zeros',
 th:['Si un factor acaba en zeros, multiplica sense els zeros i afig-los al final: 453 × 780 → 453 × 78 = 35.334 → 353.340.','Si el multiplicador té un 0 al mig (852 × 607), no multipliques pel 0: escriu un 0 i continua amb la xifra següent.'],
 g(R){if(R.ch(.5)){const a=R.i(101,999),z=R.i(1,2),b0=R.i(12,99),b=b0*10**z;let bb=b0,zz=z;while(bb%10===0){bb/=10;zz++}return{q:`${fmt(a)} × ${fmt(b)} =`,a:{t:'num',v:a*b},st:[`Multipliquem sense zeros: ${fmt(a)} × ${bb} = ${fmt(a*bb)}`,`Afegim ${zz} zero${zz>1?'s':''}: <b>${fmt(a*b)}</b>`]}}
  const a=R.i(101,999),b=R.i(1,9)*100+R.i(1,9);return{q:`${fmt(a)} × ${b} =`,a:{t:'num',v:a*b},st:[`${fmt(a)} × ${b%10} = ${fmt(a*(b%10))}`,`Les desenes són 0: escrivim un 0 i multipliquem per les centenes: ${fmt(a)} × ${Math.floor(b/100)} centenes = ${fmt(a*Math.floor(b/100)*100)}`,`Sumem: ${fmt(a*(b%10))} + ${fmt(a*Math.floor(b/100)*100)} = <b>${fmt(a*b)}</b>`]}}});

add({id:'c_desenes',b:'Càlcul mental',n:'Sumar i restar desenes de cap',
 th:['Per a sumar desenes, suma només a la xifra de les desenes: 419 + 70 → 41 + 7 = 48 → 489.','Per a restar desenes igual: 346 − 20 → 34 − 2 = 32 → 326.','Si passes de 9 desenes, pugen les centenes: 548 + 70 = 618.'],
 g(R){const a=R.i(120,980),d=R.i(1,9)*10,neg=R.ch(.5)&&a>d,v=neg?a-d:a+d;
  return{q:`Calcula de cap: <b>${a} ${neg?'−':'+'} ${d}</b>`,a:{t:'num',v},st:[`Treballem amb les desenes: ${Math.floor(a/10)} ${neg?'−':'+'} ${d/10} = ${Math.floor(v/10)}`,`Les unitats (${a%10}) no canvien: <b>${v}</b>`]}}});

const NOMS=['Pau','Laia','Joan','Aina','Vicent','Neus','Àlex','Carla'];
add({id:'pr_passos',b:'Problemes',n:'Problemes de diverses operacions',
 th:['Llig-lo dos vegades. Què saps? Què et pregunten?','Pensa què has de calcular <b>primer</b> i què <b>després</b>. Escriu cada pas amb la seua operació.','Comprova que la solució té sentit (no poden quedar més persones de les que hi havia!).'],
 g(R){const k=R.i(0,4);
  if(k===0){const b=R.i(2,5),p=R.p([45,50,55,60]),x=R.i(20,p-5);return{q:`Una escola va d'excursió en <b>${b} autobusos de ${p} places</b> plens i un altre autobús amb <b>${x} alumnes</b>. Quants alumnes hi van en total?`,a:{t:'num',v:b*p+x},st:[`Autobusos plens: ${b} × ${p} = ${b*p}`,`Més l'altre: ${b*p} + ${x} = <b>${b*p+x}</b>`]}}
  if(k===1){const g=R.i(6,15),p=R.i(20,40),n=R.i(30,g*p-50);return{q:`A una ruta van <b>${g} grups de ${p} persones</b>. D'elles, <b>${n}</b> eren xiquets i xiquetes. Quantes persones adultes hi van anar?`,a:{t:'num',v:g*p-n},st:[`Total de persones: ${g} × ${p} = ${g*p}`,`Adults: ${g*p} − ${n} = <b>${g*p-n}</b>`]}}
  if(k===2){const gr=R.i(3,6),q=R.i(15,40),ab=R.i(5,30),T=gr*q+ab;return{q:`Un grup de <b>${T} persones</b> comença una ruta. A mitjan camí, <b>${ab}</b> l'abandonen i la resta fan <b>${gr} grups iguals</b>. Quantes persones hi ha en cada grup?`,a:{t:'num',v:q},st:[`Primer, les que continuen: ${T} − ${ab} = ${T-ab}`,`Després repartim: ${T-ab} : ${gr} = <b>${q}</b>`]}}
  if(k===3){const c=R.i(4,9),f=R.i(10,24),g=R.i(10,30),n=R.p(NOMS);return{q:`${n} té <b>${c} caixes amb ${f} fitxes</b> cada una i en regala <b>${g}</b>. Després repartix les que li queden a parts iguals entre els seus dos amics. Quantes en té cadascú?${(c*f-g)%2?` (si en sobra una, se la queda ${n})`:''}`,a:{t:'num',v:Math.floor((c*f-g)/2)},st:[`Fitxes: ${c} × ${f} = ${c*f}`,`Després de regalar: ${c*f} − ${g} = ${c*f-g}`,`Entre 2: ${c*f-g} : 2 = <b>${Math.floor((c*f-g)/2)}</b>${(c*f-g)%2?' i en sobra 1':''}`]}}
  const pr=R.i(3,9),u=R.i(12,30),pv=R.i(pr+2,pr+8);return{q:`Una botiga compra <b>${u} samarretes a ${pr} €</b> cada una i les ven totes a <b>${pv} €</b>. Quant guanya?`,a:{t:'num',v:u*(pv-pr),u:'€'},u:'€',st:[`Li costen: ${u} × ${pr} = ${u*pr} €`,`Les ven per: ${u} × ${pv} = ${u*pv} €`,`Guany: ${u*pv} − ${u*pr} = <b>${u*(pv-pr)} €</b>`]}}});
})();
