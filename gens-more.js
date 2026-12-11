// Més tipus d'exercici per a les unitats que en tenien menys, exercicis interactius
// (pintar fraccions, situar decimals, ordenar tocant) i més 2n d'ESO.
(function(){const{add,fmt,F}=M;const sg=M.sg;
const NOMS=['Pau','Laia','Joan','Aina','Vicent','Neus','Àlex','Carla','Hugo','Martina'];
const ORD=(R,vals,show,desc)=>{const items=show?vals.map(show):[];const idx=vals.map((v,i)=>i).sort((i,j)=>desc?vals[j]-vals[i]:vals[i]-vals[j]);return{t:'order',items,want:idx,sep:desc?'&gt;':'&lt;'}};

/* ---------- interactius ---------- */
add({id:'f_pinta',b:'Fraccions',n:'Pinta la fracció',
 th:['El denominador diu en quantes parts iguals es dividix el total.','Si el rectangle té 24 quadrets i vols pintar 3/8: 24 : 8 = 3 quadrets cada part; 3 parts → 9 quadrets.'],
 g(R,L){const d=R.p(R.d===1?[2,3,4]:[3,4,5,6,8]),n=R.i(1,d-1),k=R.p(R.d===1?[1,2]:[2,3]);const tot=d*k;let nx=tot,ny=1;for(const c of [6,5,4,3,2])if(tot%c===0&&tot/c<=12&&c<=tot/c+2){ny=c;nx=tot/c;break}
  if(nx>12){ny=Math.ceil(tot/12);nx=tot/ny}
  return{q:`El rectangle té <b>${tot} quadrets</b>. Pinta ${F(n,d)} del rectangle.`,a:{t:'paint',nx,ny,area:n*k,sol:`${n*k} quadrets (qualsevol)`,C:40},st:[`${tot} : ${d} = ${k} quadrets cada part.`,`${n} parts → ${n} × ${k} = <b>${n*k} quadrets</b>.`]}}});

add({id:'d_recta',b:'Decimals',n:'Situa decimals en la recta',
 th:['Entre dos nombres enters hi ha 10 dècimes.','3,7 està entre 3 i 4: compta 7 ratlletes des del 3.'],
 g(R,L){const a=R.i(0,R.d===1?5:15),t=R.i(1,9),v=M.rnd(a+t/10);return{q:`Situa <b>${fmt(v)}</b> en la recta numèrica.`,a:{t:'line',min:a,max:a+1,div:10,v,lab:fmt(v)},st:[`La recta va de ${a} a ${a+1}, dividida en dècimes.`,`Compta ${t} ratlletes des del ${a}: <b>${fmt(v)}</b>.`]}}});

add({id:'n_ordtoca',b:'Nombres',n:'Ordena tocant',
 th:['Compara primer el nombre de xifres (en naturals) o la part entera (en decimals).','Si és igual, compara xifra a xifra d\'esquerra a dreta.'],
 g(R,L){const T=R.i(0,L==='M'||L==='P'?1:2),desc=R.ch(.4);let vals,show;
  if(T===0){const base=R.i(1,9)*100000;vals=[];while(vals.length<5){const v=base+R.p([R.i(0,99999),R.i(0,9)*10000+R.i(0,999)]);if(!vals.includes(v))vals.push(v)}show=v=>fmt(v)}
  else if(T===1){const e=R.i(0,9);vals=[];while(vals.length<5){const v=M.rnd(e+R.p([R.i(1,9)/10,R.i(1,99)/100,R.i(1,999)/1000]),3);if(!vals.includes(v))vals.push(v)}show=v=>fmt(v)}
  else{vals=[];while(vals.length<6){const v=R.i(-15,15);if(!vals.includes(v))vals.push(v)}show=v=>fmt(v)}
  const a=ORD(R,vals,show,desc);return{q:`Ordena de ${desc?'<b>major a menor</b>':'<b>menor a major</b>'} tocant els nombres:`,a,st:[T===2?'Els negatius són menors que el 0; entre negatius, és menor el que està més lluny del 0.':T===1?'Iguala els decimals afegint zeros i compara.':'Compara xifra a xifra des de l\'esquerra.',`<b>${M.show(a)}</b>`]}}});

add({id:'f_ordtoca',b:'Fraccions',n:'Ordena fraccions tocant',
 th:['Passa-les a decimal o reduïx-les a denominador comú.','Mateix denominador: ordena pels numeradors.'],
 g(R,L){const desc=R.ch(.4);const fs=[];while(fs.length<4){const d=R.p(R.d===1?[4,8]:[2,3,4,5,6,8,10]),n=R.i(1,R.d===3?2*d:d-1);const v=n/d;if(!fs.some(f=>Math.abs(f[2]-v)<1e-9))fs.push([n,d,v])}
  const a=ORD(R,fs.map(f=>f[2]),null,desc);a.items=fs.map(f=>F(f[0],f[1]));return{q:`Ordena de ${desc?'<b>major a menor</b>':'<b>menor a major</b>'}:`,a,st:[`En decimal: ${fs.map(f=>F(f[0],f[1])+' = '+fmt(M.rnd(f[2],3))).join('; ')}.`,`<b>${M.show(a)}</b>`]}}});

/* ---------- decimals (Marc 7) ---------- */
add({id:'d_descompon',b:'Decimals',n:'Descomposició de decimals',
 th:['3,47 = 3 unitats + 4 dècimes + 7 centèsimes.','També: 3 + 0,4 + 0,07.'],
 g(R,L){const u=R.i(0,99),d=R.i(0,9),c=R.i(1,9),v=M.rnd(u+d/10+c/100);return{q:`Descompon <b>${fmt(v)}</b>: quantes unitats, dècimes i centèsimes té?`,a:{t:'multi',f:[{l:'Unitats',v:u},{l:'Dècimes',v:d},{l:'Centèsimes',v:c}]},st:[`${fmt(v)} = ${u} + ${fmt(d/10)} + ${fmt(c/100)}`,`<b>${u} U, ${d} d, ${c} c</b>`]}}});

/* ---------- mesura (Marc 9) ---------- */
add({id:'m_adequada',b:'Mesura',n:'Tria la unitat adequada',
 th:['Coses llargues (carreteres): km. Habitacions, persones: m o cm. Coses menudes: cm o mm.','Líquids: L, dL, cL, mL. Pes: kg, g; camions: tones.'],
 g(R,L){const T=R.p([['L\'altura d\'una porta','m',['km','mm','L']],['La distància entre València i Alacant','km',['m','cm','kg']],['El gruix d\'una moneda','mm',['m','km','L']],['L\'aigua d\'una piscina','L',['mL','kg','m']],['Una cullerada de xarop','mL',['L','kg','km']],['El pes d\'un elefant','kg',['g','mg','L']],['El pes d\'una formiga','mg',['kg','t','L']],['La llargària d\'un llapis','cm',['km','L','kg']],['El pes d\'un camió carregat','t',['g','mg','cm']]]);
  return{q:`Quina unitat és la més adequada per a mesurar: <b>${T[0][0].toLowerCase()+T[0].slice(1)}</b>?`,a:M.mc(R,T[1],T[2]),st:[`Pensa la grandària real de la cosa.`,`La més adequada és <b>${T[1]}</b>.`]}}});

add({id:'m_ordmesures',b:'Mesura',n:'Ordena mesures',
 th:['Per a comparar mesures, passa-les totes a la mateixa unitat.'],
 g(R,L){const T=R.i(0,1);const U=T===0?[['km',1000],['m',1],['cm',.01],['mm',.001]]:[['kg',1000],['g',1],['mg',.001]];const vals=[],items=[];
  while(vals.length<4){const u=R.p(U),n=R.i(1,T===0?(u[0]==='km'?3:u[0]==='m'?3000:9000):(u[0]==='kg'?4:4000));const v=M.rnd(n*u[1],6);if(!vals.includes(v)){vals.push(v);items.push(fmt(n)+' '+u[0])}}
  const a=ORD(R,vals,null,false);a.items=items;return{q:`Ordena de <b>menor a major</b>:`,a,st:[`Passem tot a ${T===0?'metres':'grams'}: ${items.map((t,i)=>t+' = '+fmt(vals[i])+(T===0?' m':' g')).join('; ')}.`,`<b>${M.show(a)}</b>`]}}});

/* ---------- estadística (Marc 12, Emma 12) ---------- */
add({id:'e_moda',b:'Estadística',n:'Moda, mediana i rang',
 th:['<b>Moda</b>: la dada que més es repetix.','<b>Mediana</b>: ordena les dades; és la del mig (si són parells, la mitjana de les dos del mig).','<b>Rang</b>: dada més gran − dada més menuda.'],
 g(R,L){const n=R.p([5,7,9]);const ds=Array.from({length:n},()=>R.i(1,10));const mo=R.i(0,n-1);ds[(mo+1)%n]=ds[mo];const cnt={};ds.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Math.max(...Object.values(cnt));const modes=Object.keys(cnt).filter(k=>cnt[k]===mx);
  if(modes.length>1)return this.g(R,L);const s=[...ds].sort((a,b)=>a-b);const T=L==='M'?R.p([0,2]):R.i(0,2);
  const q=`Notes de ${n} alumnes: <b>${ds.join(', ')}</b>. `;
  if(T===0)return{q:q+'Quina és la <b>moda</b>?',a:{t:'num',v:+modes[0]},st:[`Comptem: ${Object.keys(cnt).map(k=>k+' ('+cnt[k]+')').join(', ')}.`,`La que més es repetix: <b>${modes[0]}</b>`]};
  if(T===1)return{q:q+'Quina és la <b>mediana</b>?',a:{t:'num',v:s[(n-1)/2]},st:[`Ordenades: ${s.join(', ')}`,`La del mig (posició ${(n+1)/2}): <b>${s[(n-1)/2]}</b>`]};
  return{q:q+'Quin és el <b>rang</b>?',a:{t:'num',v:s[n-1]-s[0]},st:[`Màxim ${s[n-1]}, mínim ${s[0]}.`,`${s[n-1]} − ${s[0]} = <b>${s[n-1]-s[0]}</b>`]}}});

add({id:'e_taulafreq',b:'Estadística',n:'Completa la taula de freqüències',
 th:['Freqüència absoluta: quantes vegades apareix una dada.','Freqüència relativa: absoluta : total (també en %).','La suma de les freqüències absolutes és el total de dades.'],
 g(R,L){const cats=R.sh(['futbol','bàsquet','natació','tenis','handbol']).slice(0,4);const f=cats.map(()=>R.i(2,12));const tot=f.reduce((a,b)=>a+b,0);const k=R.i(0,3);
  if(L==='M'||R.ch(.5)){const tab=`<table style="border-collapse:collapse;margin:8px 0">${cats.map((c,i)=>`<tr><td style="border:1px solid var(--line);padding:4px 10px">${c}</td><td style="border:1px solid var(--line);padding:4px 10px;text-align:right">${i===k?'?':f[i]}</td></tr>`).join('')}<tr><td style="border:1px solid var(--line);padding:4px 10px"><b>Total</b></td><td style="border:1px solid var(--line);padding:4px 10px;text-align:right"><b>${tot}</b></td></tr></table>`;
   return{q:`Esport preferit de la classe:${tab}Quina és la freqüència de <b>${cats[k]}</b>?`,a:{t:'num',v:f[k]},st:[`Total − la resta: ${tot} − ${f.filter((x,i)=>i!==k).join(' − ')}`,`= <b>${f[k]}</b>`]}}
  const v=Math.round(f[k]/tot*1000)/10;return{q:`Esport preferit: ${cats.map((c,i)=>c+' '+f[i]).join(', ')}. Quin <b>percentatge</b> preferix ${cats[k]}? (arrodonit a les dècimes)`,a:{t:'num',v,u:'%',tol:.051},u:'%',st:[`Total: ${tot}. Relativa: ${f[k]} : ${tot} = ${fmt(M.rnd(f[k]/tot,3))}`,`× 100 = <b>${fmt(v)} %</b>`]}}});

/* ---------- triangles (Emma 8) ---------- */
add({id:'g_isosceles',b:'Geometria',n:'Angles del triangle isòsceles',
 th:['El triangle isòsceles té dos angles iguals (els de la base).','Els tres angles sumen 180°.'],
 g(R,L){const T=R.i(0,1);if(T===0){const a=R.i(20,140)/1;const b=(180-a)/2;if(!Number.isInteger(b))return this.g(R,L);return{q:`En un triangle <b>isòsceles</b>, l'angle desigual fa <b>${a}°</b>. Quant fa cadascun dels altres dos?`,a:{t:'num',v:b,u:'°'},u:'°',st:[`180° − ${a}° = ${180-a}°`,`Es repartix entre dos angles iguals: ${180-a} : 2 = <b>${b}°</b>`]}}
  const b=R.i(20,85);return{q:`En un triangle <b>isòsceles</b>, cadascun dels angles iguals fa <b>${b}°</b>. Quant fa l'angle desigual?`,a:{t:'num',v:180-2*b,u:'°'},u:'°',st:[`2 × ${b}° = ${2*b}°`,`180° − ${2*b}° = <b>${180-2*b}°</b>`]}}});

add({id:'g_notables',b:'Geometria',n:'Rectes i punts notables',
 th:['Mediatrius → <b>circumcentre</b> (centre de la circumferència circumscrita).','Bisectrius → <b>incentre</b> (centre de la inscrita).','Mitjanes → <b>baricentre</b>. Altures → <b>ortocentre</b>.'],
 g(R,L){const T=R.p([['mediatrius','circumcentre'],['bisectrius','incentre'],['mitjanes','baricentre'],['altures','ortocentre']]);const inv=R.ch(.5);
  const all=['circumcentre','incentre','baricentre','ortocentre'],rs=['mediatrius','bisectrius','mitjanes','altures'];
  if(inv)return{q:`Com es diu el punt on es tallen les <b>${T[0]}</b> d'un triangle?`,a:M.mc(R,T[1],all.filter(x=>x!==T[1])),st:[`Les ${T[0]} es tallen en ${/^[aeiou]/.test(T[1])?'l\'':'el '}<b>${T[1]}</b>.`]};
  return{q:`${/^[aeiou]/.test(T[1])?'L\'':'El '}<b>${T[1]}</b> és el punt on es tallen les…`,a:M.mc(R,T[0],rs.filter(x=>x!==T[0])),st:[`${/^[aeiou]/.test(T[1])?'L\'':'El '}${T[1]} és la intersecció de les <b>${T[0]}</b>.`]}}});

add({id:'pr_pitag',b:'Problemes',n:'Problemes amb Pitàgores',
 th:['Fes un dibuix i busca el triangle rectangle.','La hipotenusa és el costat oposat a l\'angle recte (el més llarg).','h² = c₁² + c₂²'],
 g(R,L){const tr=R.p([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20]]);const T=R.i(0,2);
  if(T===0)return{q:`Una escala de <b>${tr[2]} m</b> està recolzada en una paret. El peu està a <b>${tr[0]} m</b> de la paret. A quina altura arriba?`,a:{t:'num',v:tr[1],u:'m'},u:'m',st:[`${tr[2]}² = ${tr[0]}² + h² → h² = ${tr[2]**2} − ${tr[0]**2} = ${tr[1]**2}`,`h = √${tr[1]**2} = <b>${tr[1]} m</b>`]};
  if(T===1)return{q:`Una pantalla fa <b>${tr[0]*10} cm</b> d'ample i <b>${tr[1]*10} cm</b> d'alt. Quant fa la diagonal?`,a:{t:'num',v:tr[2]*10,u:'cm'},u:'cm',st:[`d² = ${tr[0]*10}² + ${tr[1]*10}² = ${(tr[2]*10)**2}`,`d = <b>${tr[2]*10} cm</b>`]};
  return{q:`Un camp rectangular fa <b>${tr[0]*10} m</b> per <b>${tr[1]*10} m</b>. Quants metres t'estalvies si el travesses en diagonal en compte d'anar per la vora?`,a:{t:'num',v:(tr[0]+tr[1]-tr[2])*10,u:'m'},u:'m',st:[`Per la vora: ${tr[0]*10} + ${tr[1]*10} = ${(tr[0]+tr[1])*10} m. Diagonal: √(${(tr[0]*10)**2} + ${(tr[1]*10)**2}) = ${tr[2]*10} m.`,`Estalvi: <b>${(tr[0]+tr[1]-tr[2])*10} m</b>`]}}});

/* ---------- àrees (Emma 10) ---------- */
add({id:'a_trapezi',b:'Àrees',n:'Àrea del trapezi i dels polígons regulars',
 th:['Trapezi: A = (B + b) · h / 2.','Polígon regular: A = perímetre · apotema / 2.'],
 g(R,L){if(R.ch(.5)){const B=R.i(6,20),b=R.i(2,B-2),h=R.i(2,12);const A=(B+b)*h/2;const f=M.svg(260,140,`<polygon points="20,120 ${20+B*11},120 ${20+B*11-(B-b)*5.5},${120-h*8} ${20+(B-b)*5.5},${120-h*8}" fill="var(--c,#1f5fbf)" fill-opacity=".2" stroke="var(--c,#1f5fbf)" stroke-width="3"/><text x="${20+B*5.5}" y="136" text-anchor="middle" font-size="14">B = ${B}</text><text x="${20+B*5.5}" y="${112-h*8}" text-anchor="middle" font-size="14">b = ${b}</text><line x1="${20+(B-b)*5.5}" y1="120" x2="${20+(B-b)*5.5}" y2="${120-h*8}" stroke="#d23b2a" stroke-dasharray="4 3"/><text x="${26+(B-b)*5.5}" y="${120-h*4}" font-size="14" fill="#d23b2a">h = ${h}</text>`,'sm');
   return{q:`Calcula l'àrea del trapezi (mesures en cm).`,fig:f,a:{t:'num',v:A,u:'cm²'},u:'cm²',st:[`A = (${B} + ${b}) · ${h} / 2`,`= ${B+b} · ${h} / 2 = <b>${fmt(A)} cm²</b>`]}}
  const n=R.p([5,6,8]),c=R.i(2,10)*2,ap=M.rnd(c*[.69,.87,1.21][[5,6,8].indexOf(n)],1);const A=M.rnd(n*c*ap/2,2);
  return{q:`Un ${n===5?'pentàgon':n===6?'hexàgon':'octàgon'} regular té costat <b>${c} cm</b> i apotema <b>${fmt(ap)} cm</b>. Quina és la seua àrea?`,a:{t:'num',v:A,u:'cm²',tol:.05},u:'cm²',st:[`Perímetre: ${n} · ${c} = ${n*c} cm`,`A = ${n*c} · ${fmt(ap)} / 2 = <b>${fmt(A)} cm²</b>`]}}});

/* ---------- funcions (Emma 11) ---------- */
add({id:'fn_expressio',b:'Funcions',n:'De la taula a l\'expressió',
 th:['Si y = k · x (proporcionalitat directa), k = y : x és sempre igual.','Si a més se suma un nombre: y = m·x + n; n és el valor quan x = 0.'],
 g(R,L){const m=R.i(2,6),n=L==='E'&&R.ch(.5)?0:R.i(1,6),xs=[0,1,2,3,4].slice(n?0:1);const tab=`<table style="border-collapse:collapse;margin:8px 0"><tr><td style="border:1px solid var(--line);padding:4px 10px"><b>x</b></td>${xs.map(x=>`<td style="border:1px solid var(--line);padding:4px 10px">${x}</td>`).join('')}</tr><tr><td style="border:1px solid var(--line);padding:4px 10px"><b>y</b></td>${xs.map(x=>`<td style="border:1px solid var(--line);padding:4px 10px">${m*x+n}</td>`).join('')}</tr></table>`;
  return{q:`La taula correspon a <b>y = m · x + n</b>.${tab}Quant valen m i n?`,a:{t:'multi',f:[{l:'m',v:m},{l:'n',v:n}]},st:[`Cada vegada que x augmenta 1, y augmenta ${m} → m = ${m}.`,`Quan x = 0, y = ${n} → n = ${n}. <b>y = ${m}x${n?' + '+n:''}</b>`]}}});

add({id:'fn_punt',b:'Funcions',n:'Un punt és de la gràfica?',
 th:['Substituïx la x del punt en la fórmula i mira si dona la y del punt.'],
 g(R,L){const m=R.ni(-3,4),n=R.i(-5,5),x=R.i(-4,5),ok=R.ch(.5),y=m*x+n+(ok?0:R.p([-2,-1,1,2]));
  return{q:`El punt <b>(${x}, ${y})</b> és de la gràfica de <b>y = ${m===1?'':m===-1?'−':fmt(m)}x${n<0?' − '+(-n):n?' + '+n:''}</b>?`,a:M.yn(R,ok),st:[`x = ${x} → y = ${fmt(m)} · ${sg(x)} ${n<0?'−':'+'} ${Math.abs(n)} = ${fmt(m*x+n)}`,ok?`Dona ${fmt(y)}: <b>sí</b> és de la gràfica.`:`Dona ${fmt(m*x+n)}, no ${fmt(y)}: <b>no</b> és de la gràfica.`]}}});

/* ---------- 2n ESO: sistemes i volums ---------- */
add({id:'q_sisgrafic',b:'Àlgebra',n:'Sistemes: mètode gràfic',
 th:['Cada equació és una recta. La solució del sistema és el punt on es tallen.','Si les rectes són paral·leles no hi ha solució; si coincidixen, n\'hi ha infinites.'],
 g(R,L){const x=R.i(-4,4),y=R.i(-4,4);const m1=R.p([1,2,-1]),m2=R.p([-2,-1,1/2,3]);if(m1===m2)return this.g(R,L);const n1=y-m1*x,n2=y-m2*x;
  const S=26,O=130,P=(px,py)=>`${O+px*S},${O-py*S}`;let g='';for(let i=-5;i<=5;i++){g+=`<line x1="${O+i*S}" y1="${O-5*S}" x2="${O+i*S}" y2="${O+5*S}" stroke="#dde3ee"/><line x1="${O-5*S}" y1="${O+i*S}" x2="${O+5*S}" y2="${O+i*S}" stroke="#dde3ee"/>`}
  g+=`<line x1="${O-5*S}" y1="${O}" x2="${O+5*S}" y2="${O}" stroke="#555" stroke-width="2"/><line x1="${O}" y1="${O-5*S}" x2="${O}" y2="${O+5*S}" stroke="#555" stroke-width="2"/>`;
  const ln=(m,n,c)=>`<line x1="${P(-5,m*-5+n).split(',')[0]}" y1="${P(-5,m*-5+n).split(',')[1]}" x2="${P(5,m*5+n).split(',')[0]}" y2="${P(5,m*5+n).split(',')[1]}" stroke="${c}" stroke-width="3"/>`;
  g=`<defs><clipPath id="cpq"><rect x="${O-5*S}" y="${O-5*S}" width="${10*S}" height="${10*S}"/></clipPath></defs>`+g+`<g clip-path="url(#cpq)">${ln(m1,n1,'#1f5fbf')}${ln(m2,n2,'#d23b2a')}</g>`;
  const eq=(m,n)=>`y = ${m===1?'':m===-1?'−':fmt(m)}x${n<0?' − '+fmt(-n):n?' + '+fmt(n):''}`;
  return{q:`Les rectes <b style="color:#1f5fbf">${eq(m1,n1)}</b> i <b style="color:#d23b2a">${eq(m2,n2)}</b> estan dibuixades. Quina és la solució del sistema?`,fig:M.svg(260,260,g,'sm'),a:{t:'multi',f:[{l:'x',v:x},{l:'y',v:y}]},st:['Busca el punt on es tallen les dos rectes.',`Es tallen en (${x}, ${y}): <b>x = ${x}, y = ${y}</b>.`,`Comprova: ${fmt(m1)}·${sg(x)} ${n1<0?'−':'+'} ${fmt(Math.abs(n1))} = ${y} ✓`]}}});

add({id:'q_sistipus',b:'Àlgebra',n:'Quantes solucions té el sistema?',
 th:['<b>Una</b> solució (compatible determinat): rectes que es tallen.','<b>Cap</b> (incompatible): rectes paral·leles (mateixa inclinació, diferent nombre).','<b>Infinites</b> (compatible indeterminat): és la mateixa recta multiplicada.'],
 g(R,L){const a=R.i(1,4),b=R.ni(-4,4),c=R.i(-9,9),k=R.i(2,3),T=R.i(0,2);let a2,b2,c2;if(T===0){a2=R.i(1,4);b2=R.ni(-4,4);if(a*b2===a2*b)b2+=1}else{a2=a*k;b2=b*k;c2=T===2?c*k:c*k+R.p([-3,3])}if(T===0)c2=R.i(-9,9);
  if(T===0&&a*b2===a2*b)return this.g(R,L);const e=(p,q,r)=>`${p===1?'':p}x ${q<0?'−':'+'} ${Math.abs(q)===1?'':Math.abs(q)}y = ${fmt(r)}`;const o=['Una','Cap','Infinites'];
  return{q:`Quantes solucions té el sistema?<br><b>${e(a,b,c)}</b><br><b>${e(a2,b2,c2)}</b>`,a:{t:'mc',o,i:T},st:[T===0?`Els coeficients no són proporcionals (${a}/${a2} ≠ ${b}/${b2}): les rectes es tallen.`:`La 2a té els coeficients de la 1a multiplicats per ${k}${T===2?', i també el terme independent: és la mateixa recta':', però el terme independent no: rectes paral·leles'}.`,`<b>${o[T]}</b>`]}}});

add({id:'v_unitats',b:'Mesura',n:'Unitats de volum i capacitat',
 th:['Cada pas entre unitats de volum (m³, dm³, cm³) és × 1.000 o : 1.000.','1 dm³ = 1 L; 1 cm³ = 1 mL; 1 m³ = 1.000 L.'],
 g(R,L){const T=R.p([['m³','L',1000],['dm³','L',1],['cm³','mL',1],['m³','dm³',1000],['dm³','cm³',1000],['L','cm³',1000],['cm³','L',.001],['mL','dm³',.001]]);const n=R.p([R.i(2,90),R.i(11,99)/10,R.i(101,999)]);const v=M.rnd(n*T[2],6);
  return{q:`<b>${fmt(n)} ${T[0]}</b> = ? <b>${T[1]}</b>`,a:{t:'num',v,u:T[1]},u:T[1],st:[`1 ${T[0]} = ${fmt(T[2])} ${T[1]}`,`${fmt(n)} × ${fmt(T[2])} = <b>${fmt(v)} ${T[1]}</b>`]}}});

add({id:'v_superficie',b:'Mesura',n:'Àrea dels cossos geomètrics',
 th:['Cub: 6 cares quadrades → A = 6a².','Ortoedre: A = 2(ab + ac + bc).','Cilindre: A = 2πr² + 2πr·h.'],
 g(R,L){const T=R.i(0,2);if(T===0){const a=R.i(2,12);return{q:`Quina és l'àrea total d'un <b>cub</b> d'aresta ${a} cm?`,a:{t:'num',v:6*a*a,u:'cm²'},u:'cm²',st:[`Una cara: ${a}² = ${a*a} cm²`,`6 cares: <b>${6*a*a} cm²</b>`]}}
  if(T===1){const a=R.i(2,10),b=R.i(2,10),c=R.i(2,10),A=2*(a*b+a*c+b*c);return{q:`Quina és l'àrea total d'una caixa (ortoedre) de <b>${a} × ${b} × ${c} cm</b>?`,a:{t:'num',v:A,u:'cm²'},u:'cm²',st:[`Cares: ${a*b}, ${a*c} i ${b*c} cm² (cadascuna dos vegades).`,`2 · (${a*b} + ${a*c} + ${b*c}) = <b>${A} cm²</b>`]}}
  const r=R.i(1,8),h=R.i(2,15),A=M.rnd(2*3.14*r*r+2*3.14*r*h,2);return{q:`Quina és l'àrea total d'un <b>cilindre</b> de radi ${r} cm i altura ${h} cm? (π = 3,14)`,a:{t:'num',v:A,u:'cm²',tol:.05},u:'cm²',st:[`Bases: 2 · 3,14 · ${r*r} = ${fmt(M.rnd(2*3.14*r*r,2))}`,`Lateral: 2 · 3,14 · ${r} · ${h} = ${fmt(M.rnd(2*3.14*r*h,2))}`,`Total: <b>${fmt(A)} cm²</b>`]}}});

add({id:'pr_volum',b:'Problemes',n:'Problemes de volums',
 th:['Calcula el volum en m³ o dm³ i passa\'l a litres si cal.','Temps d\'omplir = litres : litres per minut.'],
 g(R,L){const a=R.i(2,6),b=R.i(2,5),c=R.i(1,2),q=R.p([50,100,200,250]);const Lt=a*b*c*1000;const t=Lt/q;
  return{q:`Un dipòsit fa <b>${a} m × ${b} m × ${c} m</b>. Una aixeta hi aboca <b>${q} L per minut</b>. Quantes <b>hores</b> tarda a omplir-se?`,a:{t:'num',v:M.rnd(t/60,2),u:'h',tol:.01},u:'h',st:[`V = ${a} · ${b} · ${c} = ${a*b*c} m³ = ${fmt(Lt)} L`,`${fmt(Lt)} : ${q} = ${fmt(t)} min`,`${fmt(t)} : 60 = <b>${fmt(M.rnd(t/60,2))} h</b>`]}}});
})();
