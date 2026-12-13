// Tipus d'exercici propis de 6è de primària (curs 2027-28): arrel quadrada, potències de base 10 i volum del cub i l'ortoedre.
(function(){const{add,fmt}=M;

add({id:'n_arrel',b:'Operacions',n:'Quadrats perfectes i arrel quadrada',
 th:['L\'<b>arrel quadrada</b> d\'un nombre és el nombre que, multiplicat per ell mateix, dona eixe nombre: √49 = 7 perquè 7 × 7 = 49.','Els nombres com 1, 4, 9, 16, 25… són <b>quadrats perfectes</b>: tenen arrel exacta.','Si no és exacta, busquem entre quins quadrats està: √40 està entre 6 (36) i 7 (49). L\'<b>arrel entera</b> és 6 i el <b>residu</b> és 40 − 36 = 4.'],
 g(R,L){const k=R.d===1?R.i(0,1):R.d===2?R.i(0,2):R.i(1,3);
  if(k===0){const r=R.i(2,R.d===1?10:15),n=r*r;return{q:`Calcula <b>√${fmt(n)}</b>`,a:{t:'num',v:r},st:[`Busquem un nombre que multiplicat per ell mateix done ${fmt(n)}.`,`${r} × ${r} = ${fmt(n)}, així que <b>√${fmt(n)} = ${r}</b>.`]}}
  if(k===1){const r=R.i(3,R.d===3?30:12);return{q:`Calcula el quadrat de ${r}: <b>${r}<sup>2</sup></b>`,a:{t:'num',v:r*r},st:[`${r}<sup>2</sup> = ${r} × ${r} = <b>${fmt(r*r)}</b>`]}}
  if(k===2){const r=R.i(3,R.d===3?20:12),n=r*r+R.i(1,2*r);return{q:`Quina és l'<b>arrel entera</b> de ${fmt(n)}? (el nombre més gran que, al quadrat, no passa de ${fmt(n)})`,a:{t:'num',v:r},st:[`${r}<sup>2</sup> = ${fmt(r*r)} i ${r+1}<sup>2</sup> = ${fmt((r+1)**2)}.`,`${fmt(n)} està entre els dos, així que l'arrel entera és <b>${r}</b> (i sobren ${fmt(n-r*r)}).`]}}
  const r=R.i(4,20),n=r*r+R.i(1,2*r);return{q:`Arrel quadrada entera de ${fmt(n)}: quin és el <b>residu</b>?`,a:{t:'num',v:n-r*r},st:[`L'arrel entera és ${r}, perquè ${r}<sup>2</sup> = ${fmt(r*r)} ≤ ${fmt(n)} < ${fmt((r+1)**2)} = ${r+1}<sup>2</sup>.`,`Residu = ${fmt(n)} − ${fmt(r*r)} = <b>${fmt(n-r*r)}</b>.`]}}});

const ORD=['unitats','desenes','centenes','unitats de miler','desenes de miler','centenes de miler','unitats de milió'];
add({id:'n_pot10',b:'Nombres',n:'Potències de 10 i descomposició polinòmica',
 th:['10<sup>1</sup> = 10, 10<sup>2</sup> = 100, 10<sup>3</sup> = 1 000… L\'exponent diu quants zeros hi ha darrere de l\'1.','Descomposició polinòmica: 4 305 = 4 × 10<sup>3</sup> + 3 × 10<sup>2</sup> + 5.','Per a multiplicar per 10<sup>n</sup> s\'afigen n zeros (o la coma es mou n llocs a la dreta).'],
 g(R,L){const k=R.i(0,R.d===1?1:2);
  if(k===0){const e=R.i(2,R.d===1?4:6);return{q:`Quants zeros té <b>10<sup>${e}</sup></b>?`,a:{t:'num',v:e},st:[`10<sup>${e}</sup> = ${fmt(10**e)}: un 1 seguit de <b>${e}</b> zeros.`]}}
  if(k===1){const nx=R.d===1?4:R.d===2?5:7;let ds=[R.i(1,9)];for(let i=1;i<nx;i++)ds.push(R.ch(.3)?0:R.i(1,9));const n=+ds.join('');const parts=ds.map((d,i)=>[d,nx-1-i]).filter(([d])=>d);const hide=R.p(parts.filter(([,e])=>e>0));
   const txt=parts.map(([d,e])=>e===0?`${d}`:(d===hide[0]&&e===hide[1]?`□ × 10<sup>${e}</sup>`:`${d} × 10<sup>${e}</sup>`)).join(' + ');
   return{q:`Completa la descomposició polinòmica: <b>${fmt(n)}</b> = ${txt}`,a:{t:'num',v:hide[0]},st:[`La xifra de les ${ORD[hide[1]]} va amb 10<sup>${hide[1]}</sup>.`,`En ${fmt(n)} eixa xifra és <b>${hide[0]}</b>.`]}}
  const a=R.i(2,R.d===3?99:9),e=R.i(2,4);return{q:`Calcula: <b>${a} × 10<sup>${e}</sup></b>`,a:{t:'num',v:a*10**e},st:[`10<sup>${e}</sup> = ${fmt(10**e)}. Multiplicar per ${fmt(10**e)} és afegir ${e} zeros.`,`${a} × ${fmt(10**e)} = <b>${fmt(a*10**e)}</b>`]}}});

const box=(a,b,c)=>{const s=14,x0=30,y0=30+c*s*.5;const W=a*s,H=b*s,D=c*s*.5;
 const P=(x,y)=>`${x},${y}`;return`<svg class="fig" viewBox="0 0 ${W+D+80} ${H+D+70}" style="max-width:min(${Math.min(320,W+D+80)}px,100%)" role="img" aria-label="Ortoedre">
 <polygon points="${P(x0,y0)} ${P(x0+W,y0)} ${P(x0+W,y0+H)} ${P(x0,y0+H)}" fill="#e7f0ff" stroke="#335" stroke-width="2"/>
 <polygon points="${P(x0,y0)} ${P(x0+D,y0-D)} ${P(x0+W+D,y0-D)} ${P(x0+W,y0)}" fill="#cfe0ff" stroke="#335" stroke-width="2"/>
 <polygon points="${P(x0+W,y0)} ${P(x0+W+D,y0-D)} ${P(x0+W+D,y0+H-D)} ${P(x0+W,y0+H)}" fill="#b8d0fb" stroke="#335" stroke-width="2"/></svg>`};
add({id:'v_ortoedre',b:'Mesura',n:'Volum del cub i de l\'ortoedre',
 th:['El <b>volum</b> és l\'espai que ocupa un cos. Es mesura en unitats cúbiques: cm<sup>3</sup>, dm<sup>3</sup>, m<sup>3</sup>.','Ortoedre (caixa): <b>V = llarg × ample × alt</b>.','Cub: les tres arestes són iguals: <b>V = a × a × a = a<sup>3</sup></b>.','1 dm<sup>3</sup> = 1 litre.'],
 g(R,L){const k=R.i(0,R.d===1?1:3);const u=R.p(['cm','dm','m']);
  if(k===0){const a=R.i(2,R.d===1?5:7),b=R.i(2,5),c=R.i(2,4);return{q:`Esta caixa està feta de cubets d'1 cm<sup>3</sup>: té ${a} de llarg, ${b} d'ample i ${c} d'alt. Quants cubets té? (el volum en cm<sup>3</sup>)${box(a,c,b)}`,a:{t:'num',v:a*b*c},st:[`Cada capa té ${a} × ${b} = ${a*b} cubets.`,`Hi ha ${c} capes: ${a*b} × ${c} = <b>${a*b*c} cm<sup>3</sup></b>.`]}}
  if(k===1){const a=R.i(2,R.d===3?15:9);return{q:`Calcula el volum d'un cub de ${a} ${u} d'aresta (en ${u}<sup>3</sup>).`,a:{t:'num',v:a**3},st:[`V = a<sup>3</sup> = ${a} × ${a} × ${a}`,`= <b>${fmt(a**3)} ${u}<sup>3</sup></b>`]}}
  if(k===2){const a=R.i(3,20),b=R.i(2,12),c=R.i(2,10);return{q:`Calcula el volum d'un ortoedre de ${a} ${u} × ${b} ${u} × ${c} ${u} (en ${u}<sup>3</sup>).`,a:{t:'num',v:a*b*c},st:[`V = llarg × ample × alt = ${a} × ${b} × ${c}`,`= <b>${fmt(a*b*c)} ${u}<sup>3</sup></b>`]}}
  const a=R.i(2,6)*5,b=R.i(2,6)*5,c=R.i(2,8)*5,v=a*b*c;return{q:`Un aquari té forma d'ortoedre de ${a} cm × ${b} cm × ${c} cm. Quants <b>litres</b> d'aigua hi caben? (1 L = 1 000 cm<sup>3</sup>)`,a:{t:'num',v:v/1000},st:[`V = ${a} × ${b} × ${c} = ${fmt(v)} cm<sup>3</sup>.`,`${fmt(v)} cm<sup>3</sup> : 1 000 = <b>${fmt(v/1000)} L</b>.`]}}});
})();
