// «Connecta amb la realitat»: problemes amb taules, gràfics, horaris i ofertes,
// triar l'operació i estimar el resultat.
(function(){const{add,fmt,F}=M;
const NOMS=['Pau','Laia','Joan','Aina','Vicent','Neus','Àlex','Carla','Hugo','Martina','Biel','Noa'];
const tab=(head,rows)=>`<table style="border-collapse:collapse;margin:10px 0;font-size:17px">${'<tr>'+head.map(h=>`<th style="border:2px solid var(--line,#dde5f0);padding:6px 12px;background:var(--soft,#f2f6fc)">${h}</th>`).join('')+'</tr>'}${rows.map(r=>'<tr>'+r.map((c,i)=>`<td style="border:2px solid var(--line,#dde5f0);padding:6px 12px;text-align:${i?'right':'left'}">${c}</td>`).join('')+'</tr>').join('')}</table>`;
const eur=v=>fmt(v,2)+' €';
const hm=m=>`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;

add({id:'rv_taula',b:'Problemes',n:'Problemes amb taules (la carta, la botiga…)',
 th:['Busca a la taula només les dades que necessites.','Multiplica preu × quantitat per a cada cosa i després suma.','Per a saber el canvi, resta el total dels diners que dones.'],
 g(R,L){const items=R.sh([['Entrepà',R.i(25,45)/10,'entrepà','entrepans'],['Suc de taronja',R.i(12,22)/10,'suc de taronja','sucs de taronja'],['Aigua (ampolla)',R.i(6,12)/10,'ampolla d\'aigua','ampolles d\'aigua'],['Pizza (porció)',R.i(18,30)/10,'porció de pizza','porcions de pizza'],['Gelat',R.i(15,28)/10,'gelat','gelats'],['Iogurt',R.i(8,15)/10,'iogurt','iogurts']]).slice(0,4);
  const n=R.p(NOMS),pick=R.sh([0,1,2,3]).slice(0,R.d===1?2:3),qs=pick.map(()=>R.i(1,R.d===3?6:3));
  const tot=M.rnd(pick.reduce((a,j,x)=>a+items[j][1]*qs[x],0));const bill=[5,10,20,50].find(b=>b>tot);
  const ask=R.d===1?0:R.i(0,1);const lst=pick.map((j,x)=>`${qs[x]===1?(/^(ampolla|porció)/.test(items[j][2])?'una':'un'):qs[x]} ${qs[x]===1?items[j][2]:items[j][3]}`).join(', ').replace(/, ([^,]*)$/,' i $1');
  return{q:`Esta és la carta del bar de l'escola:${tab(['Producte','Preu'],items.map(([a,b])=>[a,eur(b)]))}${n} demana <b>${lst}</b>.${ask?` Paga amb un bitllet de <b>${bill} €</b>. Quant li tornen?`:' Quant ha de pagar?'}`,
   a:{t:'num',v:ask?M.rnd(bill-tot):tot,u:'€'},u:'€',st:[...pick.map((j,x)=>`${items[j][0]}: ${qs[x]} × ${eur(items[j][1])} = ${eur(M.rnd(items[j][1]*qs[x]))}`),`Total: <b>${eur(tot)}</b>`,...(ask?[`Canvi: ${bill} − ${fmt(tot,2)} = <b>${eur(M.rnd(bill-tot))}</b>`]:[])]}}});

add({id:'rv_grafic',b:'Problemes',n:'Problemes amb gràfics',
 th:['Llig el títol i què indica cada eix.','Mira bé l\'escala: cada línia pot valer 2, 5, 10…','Per a «quants més», resta; per a «en total», suma.'],
 g(R,L){const ctx=R.p([['Llibres llegits per la classe',['gen.','febr.','març','abr.','maig'],'llibres'],['Visitants del museu (centenars)',['Dl','Dm','Dc','Dj','Dv'],'centenars'],['Litres de pluja',['gen.','febr.','març','abr.','maig'],'litres'],['Punts de l\'equip',['P1','P2','P3','P4','P5'],'punts']]);
  const st=R.d===1?2:5,vals=ctx[1].map(()=>st*R.i(1,R.d===1?10:12));const t=R.i(0,R.d===1?1:3),mx=Math.max(...vals),i=vals.indexOf(mx),mn=Math.min(...vals),j=vals.indexOf(mn);
  const fig=M.bars(ctx[1],vals,{step:st});const sum=vals.reduce((a,b)=>a+b,0);
  if(t===0)return{q:`${ctx[0]}. Quants ${ctx[2]} més hi ha a <b>${ctx[1][i]}</b> que a <b>${ctx[1][j]}</b>?`,fig,a:{t:'num',v:mx-mn},st:[`${ctx[1][i]}: ${mx}; ${ctx[1][j]}: ${mn}.`,`${mx} − ${mn} = <b>${mx-mn}</b>`]};
  if(t===1)return{q:`${ctx[0]}. Quants ${ctx[2]} hi ha en total?`,fig,a:{t:'num',v:sum},st:[`Llegim les barres: ${vals.join(' + ')}`,`= <b>${sum}</b>`]};
  if(t===2){const v=M.rnd(sum/vals.length);return{q:`${ctx[0]}. Quina és la mitjana?`,fig,a:{t:'num',v},st:[`Suma: ${vals.join(' + ')} = ${sum}`,`${sum} : ${vals.length} = <b>${fmt(v)}</b>`]}}
  const k=R.i(0,4);const pc=Math.round(vals[k]/sum*1000)/10;return{q:`${ctx[0]}. Quina fracció del total correspon a <b>${ctx[1][k]}</b>? (simplifica-la)`,fig,a:{t:'frac',n:vals[k]/M.gcd(vals[k],sum),d:sum/M.gcd(vals[k],sum)},st:[`${ctx[1][k]}: ${vals[k]}; total: ${sum}.`,`${F(vals[k],sum)} = <b>${F(vals[k]/M.gcd(vals[k],sum),sum/M.gcd(vals[k],sum))}</b> (≈ ${fmt(pc)} %)`]}}});

add({id:'rv_horari',b:'Problemes',n:'Horaris i durades',
 th:['Per a calcular quant dura, resta l\'hora d\'eixida de la d\'arribada.','Si els minuts no arriben, passa 1 hora a 60 minuts.','Per a saber a quina hora arriba, suma la durada a l\'hora d\'eixida.'],
 g(R,L){const stops=['Eixida','Plaça Major','Estació','Poliesportiu','Platja'],ts=[];let t=R.i(7*60,9*60)+R.p([0,5,10,15,20]);for(let i=0;i<5;i++){ts.push(t);t+=R.i(4,R.d===1?12:28)}
  const a=R.i(0,2),b=R.i(a+1,4),d=ts[b]-ts[a];const T=R.i(0,1);
  const fig=tab(['Parada','Hora'],stops.map((s,i)=>[s,hm(ts[i])]));
  if(T===0)return{q:`Horari de l'autobús:${fig}Quants minuts tarda l'autobús de <b>${stops[a]}</b> a <b>${stops[b]}</b>?`,a:{t:'num',v:d,u:'min'},u:'min',st:[`${stops[a]}: ${hm(ts[a])}; ${stops[b]}: ${hm(ts[b])}.`,`De ${hm(ts[a])} a ${hm(ts[b])} hi ha <b>${d} minuts</b>.`]};
  const w=R.i(5,25),arr=ts[4]-w;return{q:`Horari de l'autobús:${fig}${R.p(NOMS)} ha d'estar a la <b>Platja</b> a les <b>${hm(ts[4]+w)}</b>. Si agafa este autobús, quants minuts li sobraran?`,a:{t:'num',v:w,u:'min'},u:'min',st:[`L'autobús arriba a la Platja a les ${hm(ts[4])}.`,`De ${hm(ts[4])} a ${hm(ts[4]+w)}: <b>${w} minuts</b>.`]}}});

add({id:'rv_oferta',b:'Problemes',n:'Quina oferta ix més a compte?',
 th:['Calcula quant pagaries amb cada oferta per la mateixa quantitat.','«3 × 2»: n\'emportes 3 i en pagues 2.','Un descompte del 25 % és pagar el 75 %.'],
 g(R,L){const p=R.i(2,9)+R.p([0,0.5]),n=R.p([3,6]),pc=R.p([20,25,30,40]);
  const A=M.rnd(p*n*2/3),B=M.rnd(p*n*(100-pc)/100);const best=A<B?0:A>B?1:2;
  const o=['Oferta A (3 × 2)',`Oferta B (−${pc} %)`,'Les dos igual'];
  return{q:`Un paquet de galetes val <b>${eur(p)}</b>. Vols comprar-ne <b>${n}</b>. La botiga A fa <b>3 × 2</b> i la botiga B fa un <b>${pc} % de descompte</b>. On t'ix més barat?`,a:{t:'mc',o,i:best},
   st:[`A: per cada 3 en pagues 2 → pagues ${n*2/3} paquets → ${n*2/3} × ${eur(p)} = ${eur(A)}.`,`B: pagues el ${100-pc} % → ${fmt(p*n,2)} × ${(100-pc)/100} = ${eur(B)}.`,`Ix més barat: <b>${o[best]}</b>.`]}}});

add({id:'rv_operacio',b:'Problemes',n:'Tria l\'operació',
 th:['<b>Sumar</b>: ajuntar o afegir. <b>Restar</b>: llevar, comparar, quant falta.','<b>Multiplicar</b>: grups iguals repetits. <b>Dividir</b>: repartir a parts iguals o fer grups.','Abans de calcular, pensa si el resultat ha de ser més gran o més menut.'],
 g(R,L){const n=R.p(NOMS);const a=R.i(4,12),b=R.i(12,60);const T=R.i(0,3);
  const S=[[`${n} té ${b} cromos i en guanya ${a} més. Quants en té ara?`,`${b} + ${a}`,b+a],[`En una caixa hi ha ${b} ous i se'n trenquen ${a}. Quants en queden sencers?`,`${b} − ${a}`,b-a],[`Hi ha ${a} files de cadires amb ${b} cadires cada una. Quantes cadires hi ha?`,`${a} × ${b}`,a*b],[`Es repartixen ${a*b} caramels entre ${a} xiquets a parts iguals. Quants en toca a cada un?`,`${a*b} : ${a}`,b]][T];
  const ops=T===3?[`${a*b} : ${a}`,`${a*b} − ${a}`,`${a*b} × ${a}`,`${a*b} + ${a}`]:[`${b} + ${a}`,`${b} − ${a}`,`${a} × ${b}`,`${b} : ${a}`];
  const o=R.sh(ops);return{q:`${S[0]}<br><b>Quina operació resol el problema?</b>`,a:{t:'mc',o,i:o.indexOf(S[1])},st:[T===0?'Afegim: és una suma.':T===1?'Llevem: és una resta.':T===2?'Grups iguals: és una multiplicació.':'Repartim a parts iguals: és una divisió.',`${S[1]} = <b>${fmt(S[2])}</b>`]}}});

add({id:'rv_estima',b:'Problemes',n:'Estima el resultat',
 th:['Arrodonix els nombres a uns de fàcils (desenes, centenes) i calcula de cap.','L\'estimació no ha de ser exacta: ha d\'estar prop del resultat real.','Servix per a saber si un resultat té sentit.'],
 g(R,L){const T=R.i(0,2);let q,v,how;
  if(T===0){const a=R.i(18,49)*10+R.i(1,9),b=R.i(11,39);v=Math.round(a/100)*100*Math.round(b/10)*10;q=`Un cine té <b>${a} butaques</b> i fa <b>${b} sessions</b> al mes, totes plenes. Aproximadament, quants espectadors té al mes?`;how=`${a} ≈ ${Math.round(a/100)*100} i ${b} ≈ ${Math.round(b/10)*10} → ${Math.round(a/100)*100} × ${Math.round(b/10)*10} = ${fmt(v)}. (Exacte: ${fmt(a*b)})`}
  else if(T===1){const ps=[R.i(19,99)/10,R.i(19,99)/10,R.i(19,99)/10];v=ps.reduce((s,x)=>s+Math.round(x),0);q=`Al supermercat agafes coses de <b>${ps.map(x=>eur(x)).join('</b>, <b>')}</b>. Aproximadament, quant pagaràs?`;how=`Arrodonim a euros: ${ps.map(x=>Math.round(x)).join(' + ')} = ${v} €. (Exacte: ${eur(M.rnd(ps[0]+ps[1]+ps[2]))})`}
  else{const a=R.i(41,98)*10+R.i(1,9),b=R.p([4,5,6,8]);const ar=Math.round(a/(b*10))*b*10||b*10;v=ar/b;q=`Un viatge de <b>${a} km</b> es fa en <b>${b} dies</b>, cada dia la mateixa distància. Aproximadament, quants km es fan cada dia?`;how=`${a} ≈ ${ar} (fàcil de dividir entre ${b}) → ${ar} : ${b} = ${v}. (Exacte: ${fmt(M.rnd(a/b,1))})`}
  const o=M.mc(R,fmt(v),[fmt(v*10),fmt(v/10),fmt(v*2)].filter(x=>x!==fmt(v)));
  return{q:q+'<br><b>Tria la millor estimació:</b>',a:o,st:[how,`La millor estimació és <b>${fmt(v)}</b>.`]}}});
})();
