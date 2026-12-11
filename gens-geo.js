// Generadors: mesura, temps i angles, geometria, àrees, coordenades i funcions.
(function(){const{add,fmt,F,mc}=M;const T=M.txt;

/* ----- unitats de mesura ----- */
const SC={l:['km','hm','dam','m','dm','cm','mm'],c:['kl','hl','dal','l','dl','cl','ml'],m:['kg','hg','dag','g','dg','cg','mg']};
const NOMS={l:'longitud',c:'capacitat',m:'massa'};
add({id:'m_conv',b:'Mesura',n:'Unitats de longitud, capacitat i massa',
 th:['Escala: <b>km · hm · dam · m · dm · cm · mm</b> (igual amb l per a capacitat i g per a massa).','Cada esglaó cap a la dreta (unitat més menuda): <b>× 10</b>. Cada esglaó cap a l\'esquerra: <b>: 10</b>.','De km a m: 3 esglaons → × 1.000. De cl a l: 2 esglaons cap a l\'esquerra → : 100.','També: 1 tona (t) = 1.000 kg.'],
 g(R){const k=R.p(['l','c','m']),u=SC[k];let i,j;do{i=R.i(0,6);j=R.i(0,6)}while(i===j||Math.abs(i-j)>3);
  const v=R.i(1,999)/R.p([1,1,10,100]),f=10**(j-i),r=M.rnd(v*f);
  return{q:`${fmt(v)} ${u[i]} = ? ${u[j]}`,a:{t:'num',v:r,u:u[j]},u:u[j],st:[`De ${u[i]} a ${u[j]} hi ha ${Math.abs(j-i)} esglaó${Math.abs(j-i)>1?'ns':''} cap a la ${j>i?'dreta':'esquerra'} → ${j>i?'×':':'} ${fmt(10**Math.abs(j-i))}.`,`${fmt(v)} ${j>i?'×':':'} ${fmt(10**Math.abs(j-i))} = <b>${fmt(r)} ${u[j]}</b>`]}}});

add({id:'m_complexa',b:'Mesura',n:'Expressions complexes i incomplexes',
 th:['Una mesura <b>complexa</b> usa diverses unitats (3 km 250 m); una <b>incomplexa</b>, només una (3.250 m).','Per a passar a incomplexa, convertix cada part a la mateixa unitat i suma.'],
 g(R){const k=R.p(['l','c','m']),u=SC[k],i=R.i(0,2),a=R.i(1,9),b=R.i(1,9),c=R.i(1,99),j=i+3;
  const r=a*1000+b*100+c;
  return{q:`Expressa en <b>${u[j]}</b>: ${a} ${u[i]} ${b} ${u[i+1]} ${c} ${u[j]}`,a:{t:'num',v:r,u:u[j]},u:u[j],st:[`${a} ${u[i]} = ${fmt(a*1000)} ${u[j]}`,`${b} ${u[i+1]} = ${b*100} ${u[j]}`,`${fmt(a*1000)} + ${b*100} + ${c} = <b>${fmt(r)} ${u[j]}</b>`]}}});

add({id:'m_sup',b:'Mesura',n:'Unitats de superfície',
 th:['Escala: <b>km² · hm² · dam² · m² · dm² · cm² · mm²</b>.','Cada esglaó: <b>× 100</b> o <b>: 100</b> (el doble de zeros que en longitud).','1 m² = 100 dm² = 10.000 cm². També: 1 hm² = 1 hectàrea (ha).'],
 g(R){const u=['km²','hm²','dam²','m²','dm²','cm²','mm²'];let i,j;do{i=R.i(1,6);j=R.i(1,6)}while(i===j||Math.abs(i-j)>2);
  const v=R.i(1,99)*R.p([1,1,10]),f=100**(j-i),r=M.rnd(v*f);
  return{q:`${fmt(v)} ${u[i]} = ? ${u[j]}`,a:{t:'num',v:r,u:u[j]},u:u[j],st:[`${Math.abs(j-i)} esglaó${Math.abs(j-i)>1?'ns':''} cap a la ${j>i?'dreta':'esquerra'} → ${j>i?'×':':'} ${fmt(100**Math.abs(j-i))}.`,`<b>${fmt(r)} ${u[j]}</b>`]}}});

/* ----- sistema sexagesimal ----- */
add({id:'s_temps',b:'Temps i angles',n:'Mesura del temps',
 th:['1 hora = 60 minuts; 1 minut = 60 segons; 1 hora = 3.600 segons.','Per a sumar temps, suma segons, minuts i hores per separat; cada 60 segons fan 1 minut i cada 60 minuts, 1 hora.','Durada: compta des de l\'hora d\'inici fins a l\'hora en punt, i després fins a l\'hora final.'],
 g(R){const k=R.i(0,3);
  if(k===0){const h=R.i(1,5),m=R.i(1,59);return{q:`Quants minuts són <b>${h} h ${m} min</b>?`,a:{t:'num',v:h*60+m,u:'min'},u:'min',st:[`${h} h = ${h} × 60 = ${h*60} min`,`${h*60} + ${m} = <b>${h*60+m} min</b>`]}}
  if(k===1){const m=R.i(2,30),s=R.i(1,59);return{q:`Quants segons són <b>${m} min ${s} s</b>?`,a:{t:'num',v:m*60+s,u:'s'},u:'s',st:[`${m} × 60 = ${m*60} s`,`${m*60} + ${s} = <b>${m*60+s} s</b>`]}}
  if(k===2){const t=R.i(70,400),h=Math.floor(t/60),m=t%60;return{q:`Expressa <b>${t} minuts</b> en hores i minuts.`,a:{t:'multi',f:[{l:'Hores',v:h},{l:'Minuts',v:m}]},st:[`${t} : 60 = ${h} i sobren ${m}.`,`<b>${h} h ${m} min</b>`]}}
  const h1=R.i(7,16),m1=R.i(0,11)*5,d=R.i(25,200),e=h1*60+m1+d,pad=x=>String(x).padStart(2,'0');
  return{q:`Una pel·lícula comença a les <b>${h1}:${pad(m1)}</b> i acaba a les <b>${Math.floor(e/60)}:${pad(e%60)}</b>. Quants minuts dura?`,a:{t:'num',v:d,u:'min'},u:'min',st:e<=(h1+1)*60?[`De ${h1}:${pad(m1)} a ${Math.floor(e/60)}:${pad(e%60)} hi ha <b>${d} min</b>.`]:[`De ${h1}:${pad(m1)} a ${h1+1}:00 hi ha ${60-m1} min.`,`De ${h1+1}:00 a ${Math.floor(e/60)}:${pad(e%60)} hi ha ${e-(h1+1)*60} min.`,`Total: ${60-m1} + ${e-(h1+1)*60} = <b>${d} min</b>`]}}});

add({id:'s_angles',b:'Temps i angles',n:'Unitats d\'angles',
 th:['Els angles es mesuren en <b>graus (°)</b>, <b>minuts (\')</b> i <b>segons (")</b>: 1° = 60\' i 1\' = 60".','Igual que les hores: es pot sumar i restar portant de 60 en 60.','Angle recte = 90°, pla = 180°, complet = 360°.'],
 g(R){const k=R.i(0,2);
  if(k===0){const g=R.i(1,9),m=R.i(1,59);return{q:`Quants minuts són <b>${g}° ${m}'</b>?`,a:{t:'num',v:g*60+m,u:"'"},u:"'",st:[`${g}° = ${g*60}'`,`${g*60} + ${m} = <b>${g*60+m}'</b>`]}}
  if(k===1){const a=R.i(10,80),b=R.i(10,59),c=R.i(10,80),d=R.i(10,59),mm=b+d,G=a+c+Math.floor(mm/60),Mi=mm%60;
   return{q:`Suma: <b>${a}° ${b}' + ${c}° ${d}'</b>`,a:{t:'multi',f:[{l:'Graus',v:G},{l:'Minuts',v:Mi}]},st:[`Graus: ${a}+${c} = ${a+c}; minuts: ${b}+${d} = ${mm}`,mm>=60?`${mm}' = 1° ${Mi}' → <b>${G}° ${Mi}'</b>`:`<b>${G}° ${Mi}'</b>`]}}
  const a=R.i(10,80),b=R.i(1,59);const c=89-a,d=60-b;
  return{q:`Quin angle és el <b>complementari</b> de ${a}° ${b}'? (sumen 90°)`,a:{t:'multi',f:[{l:'Graus',v:c},{l:'Minuts',v:d}]},st:[`90° = 89° 60'`,`89° 60' − ${a}° ${b}' = <b>${c}° ${d}'</b>`]}}});

add({id:'g_angletipus',b:'Temps i angles',n:'Classificació d\'angles',
 th:['<b>Agut</b>: menor de 90°. <b>Recte</b>: 90°. <b>Obtús</b>: entre 90° i 180°. <b>Pla</b>: 180°. <b>Còncau</b>: més de 180°.','<b>Complementaris</b>: sumen 90°. <b>Suplementaris</b>: sumen 180°.','<b>Consecutius</b>: tenen el vèrtex i un costat en comú. <b>Adjacents</b>: consecutius i suplementaris.'],
 g(R){const t=R.i(0,4),deg=[R.i(15,80),90,R.i(100,170),180,R.i(200,330)][t];const o=['agut','recte','obtús','pla','còncau'];
  return{q:'Quin tipus d\'angle és?',fig:M.angleFig(deg,{rot:R.i(0,1)?0:R.i(0,30)}),a:{t:'mc',o,i:t},st:[`Compara'l amb un angle recte (90°) i amb un pla (180°).`,`Mesura uns ${deg}°: és <b>${o[t]}</b>.`]}}});

add({id:'g_anglecalc',b:'Temps i angles',n:'Calcular angles',
 th:['Els angles d\'un <b>triangle</b> sumen 180°.','Els d\'un <b>quadrilàter</b> sumen 360°.','Polígon de n costats: els angles sumen (n − 2) · 180°.','Complementari: 90° − angle. Suplementari: 180° − angle.'],
 g(R,L){const k=R.i(0,L==='M'?2:4);
  if(k===0){const a=R.i(5,85);return{q:`Quin és el <b>complementari</b> d'un angle de ${a}°?`,a:{t:'num',v:90-a,u:'°'},u:'°',st:[`Complementaris sumen 90°: 90 − ${a} = <b>${90-a}°</b>`]}}
  if(k===1){const a=R.i(5,175);return{q:`Quin és el <b>suplementari</b> d'un angle de ${a}°?`,a:{t:'num',v:180-a,u:'°'},u:'°',st:[`Suplementaris sumen 180°: 180 − ${a} = <b>${180-a}°</b>`]}}
  if(k===2){const a=R.i(20,100),b=R.i(20,160-a);return{q:`Dos angles d'un triangle fan <b>${a}°</b> i <b>${b}°</b>. Quant fa el tercer?`,a:{t:'num',v:180-a-b,u:'°'},u:'°',st:[`Els tres sumen 180°.`,`180 − ${a} − ${b} = <b>${180-a-b}°</b>`]}}
  if(k===3){const a=R.i(50,130),b=R.i(50,130),c=R.i(50,Math.min(130,360-a-b-30));return{q:`Tres angles d'un quadrilàter fan ${a}°, ${b}° i ${c}°. Quant fa el quart?`,a:{t:'num',v:360-a-b-c,u:'°'},u:'°',st:[`Els quatre sumen 360°.`,`360 − ${a} − ${b} − ${c} = <b>${360-a-b-c}°</b>`]}}
  const n=R.i(5,10),nm={5:'pentàgon',6:'hexàgon',7:'heptàgon',8:'octàgon',9:'enneàgon',10:'decàgon'}[n],s=(n-2)*180,reg=R.ch(.5)&&s%n===0;
  return reg?{q:`Quant mesura cada angle d'un <b>${nm} regular</b>?`,a:{t:'num',v:s/n,u:'°'},u:'°',st:[`Suma: (${n} − 2) · 180 = ${s}°`,`Regular → tots iguals: ${s} : ${n} = <b>${fmt(s/n)}°</b>`]}
   :{q:`Quant sumen els angles d'un <b>${nm}</b>?`,a:{t:'num',v:s,u:'°'},u:'°',st:[`Es pot dividir en ${n-2} triangles des d'un vèrtex.`,`(${n} − 2) · 180 = <b>${s}°</b>`]}}});

/* ----- angles interactius ----- */
add({id:'g_angfer',b:'Temps i angles',n:'Dibuixar angles amb el transportador',
 th:['Col·loca el centre del transportador en el vèrtex i el 0 sobre un costat.','Compta els graus seguint l\'escala que comença en 0.','Marca el punt i traça el segon costat.'],
 g(R){const v=R.i(2,34)*5;return{q:`Mou el costat roig fins a formar un angle de <b>${v}°</b>.`,a:{t:'angle',v,tol:2},st:[`El 0 del transportador està en el costat fix (a la dreta).`,`Puja per l'escala fins al ${v} i deixa el costat allí.`]}}});
add({id:'g_angmesura',b:'Temps i angles',n:'Mesurar angles',
 th:['Centre del transportador en el vèrtex, 0 sobre un costat.','Llig el número per on passa l\'altre costat, a l\'escala que comença en 0.'],
 g(R){const v=R.i(5,175);return{q:'Quant mesura este angle? Llig el transportador.',a:{t:'num',v,tol:1,u:'°'},u:'°',proto:v,st:[`L'escala comença en 0 al costat de la dreta.`,`L'altre costat passa pel <b>${v}°</b>.`]}}});

/* ----- figures planes ----- */
add({id:'g_triangles',b:'Geometria',n:'Classificació de triangles',
 th:['Pels <b>costats</b>: <b>equilàter</b> (3 iguals), <b>isòsceles</b> (2 iguals), <b>escalé</b> (cap igual).','Pels <b>angles</b>: <b>acutangle</b> (3 aguts), <b>rectangle</b> (un recte), <b>obtusangle</b> (un obtús).'],
 g(R){if(R.ch(.5)){const t=R.i(0,2);let a,b,c;if(t===0)a=b=c=R.i(3,9);else if(t===1){a=b=R.i(4,9);c=R.i(3,a+2);if(c===a)c++}else{a=R.i(4,9);b=a+R.i(1,3);c=b+R.i(1,2)}
   const o=['equilàter','isòsceles','escalé'];return{q:`Un triangle té costats de <b>${a} cm, ${b} cm i ${c} cm</b>. Com és segons els costats?`,a:{t:'mc',o,i:t},st:[`Costats iguals: ${t===0?'els tres':t===1?'dos':'cap'}.`,`És <b>${o[t]}</b>.`]}}
  const t=R.i(0,2),A=t===1?90:t===2?R.i(100,140):R.i(50,80),B=R.i(20,Math.min(85,170-A));const o=['acutangle','rectangle','obtusangle'];
  const C=180-A-B;const tt=Math.max(A,B,C)>90?2:Math.max(A,B,C)===90?1:0;
  return{q:`Un triangle té angles de <b>${A}°, ${B}° i ${C}°</b>. Com és segons els angles?`,a:{t:'mc',o,i:tt},st:[`L'angle més gran fa ${Math.max(A,B,C)}°.`,`${tt===0?'Tots són aguts':tt===1?'Té un angle recte':'Té un angle obtús'} → <b>${o[tt]}</b>.`]}}});

add({id:'g_quadri',b:'Geometria',n:'Quadrilàters i polígons',
 th:['<b>Paral·lelograms</b> (costats paral·lels dos a dos): quadrat (4 costats iguals i 4 angles rectes), rectangle (4 angles rectes), rombe (4 costats iguals), romboide.','<b>Trapezi</b>: només dos costats paral·lels. <b>Trapezoide</b>: cap.','Polígons per costats: triangle 3, quadrilàter 4, pentàgon 5, hexàgon 6, heptàgon 7, octàgon 8, enneàgon 9, decàgon 10.'],
 g(R){if(R.ch(.5)){const n=R.i(3,10),nm=['','','','triangle','quadrilàter','pentàgon','hexàgon','heptàgon','octàgon','enneàgon','decàgon'];
   const pts=Array.from({length:n},(_,i)=>[Math.cos(i*2*Math.PI/n-Math.PI/2),Math.sin(i*2*Math.PI/n-Math.PI/2)]);
   return{q:'Com es diu este polígon?',fig:M.poly(pts,[],{sc:80}),a:mc(R,nm[n],[nm[n<10?n+1:n-1],nm[n>3?n-1:n+2],nm[n<9?n+2:n-2]]),st:[`Té ${n} costats → <b>${nm[n]}</b>.`]}}
  const c=R.p([['quadrat','Té 4 costats iguals i 4 angles rectes.'],['rectangle','Té 4 angles rectes i els costats iguals dos a dos.'],['rombe','Té 4 costats iguals però els angles no són rectes.'],['romboide','Té els costats paral·lels i iguals dos a dos, sense angles rectes i no tots els costats iguals.'],['trapezi','Només té dos costats paral·lels.']]);
  return{q:`Quin quadrilàter és? <i>${c[1]}</i>`,a:mc(R,c[0],['quadrat','rectangle','rombe','romboide','trapezi'].filter(x=>x!==c[0])),st:[`<b>${c[0]}</b>: ${c[1].toLowerCase()}`]}}});

add({id:'g_circ',b:'Geometria',n:'Circumferència i cercle',
 th:['<b>Circumferència</b>: la línia corba; <b>cercle</b>: la superfície de dins.','<b>Radi</b>: del centre a la circumferència. <b>Diàmetre</b>: passa pel centre i val el doble del radi. <b>Corda</b>: unix dos punts. <b>Arc</b>: tros de circumferència.','Recta i circumferència: <b>exterior</b> (no es toquen), <b>tangent</b> (un punt), <b>secant</b> (dos punts).'],
 g(R){const k=R.i(0,2);
  if(k===0){const r=R.i(2,40),d=R.ch(.5);return d?{q:`El radi d'una circumferència fa ${r} cm. Quant fa el diàmetre?`,a:{t:'num',v:2*r,u:'cm'},u:'cm',st:[`Diàmetre = 2 × radi = <b>${2*r} cm</b>`]}:{q:`El diàmetre fa ${2*r} cm. Quant fa el radi?`,a:{t:'num',v:r,u:'cm'},u:'cm',st:[`Radi = diàmetre : 2 = <b>${r} cm</b>`]}}
  if(k===1){const t=R.i(0,2),y=[30,80,185][t];const s=`<circle cx="150" cy="100" r="70" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="10" x2="290" y1="${y}" y2="${y}" stroke="var(--c)" stroke-width="3"/>`;const o=["tangent","secant","exterior"];
   const dist=Math.abs(y-100),rel=dist>70?'exterior':dist===70?'tangent':'secant';
   return{q:'Quina posició té la recta respecte de la circumferència?',fig:M.svg(300,200,s),a:{t:'mc',o,i:o.indexOf(rel)},st:[`Compta quants punts toca: ${rel==='secant'?'dos':rel==='tangent'?'un':'cap'} → <b>${rel}</b>.`]}}
  const c=R.p([['radi','segment que va del centre a la circumferència'],['diàmetre','corda que passa pel centre'],['corda','segment que unix dos punts de la circumferència'],['arc','tros de circumferència entre dos punts']]);
  return{q:`Com s'anomena el <i>${c[1]}</i>?`,a:mc(R,c[0],['radi','diàmetre','corda','arc'].filter(x=>x!==c[0])),st:[`És el <b>${c[0]}</b>.`]}}});

add({id:'g_rectes',b:'Geometria',n:'Rectes, mediatriu i bisectriu',
 th:['<b>Paral·leles</b>: no es tallen mai. <b>Secants</b>: es tallen en un punt. <b>Perpendiculars</b>: secants que formen angles rectes.','<b>Mediatriu</b> d\'un segment: la perpendicular pel punt mitjà. Els seus punts estan a la mateixa distància dels extrems.','<b>Bisectriu</b> d\'un angle: la semirecta que el dividix en dos angles iguals.','En el triangle: mediatrius → <b>circumcentre</b>; bisectrius → <b>incentre</b>; altures → <b>ortocentre</b>; mitjanes → <b>baricentre</b>.'],
 g(R,L){const qs=[['Com són dos rectes que es tallen formant angles rectes?','perpendiculars',['paral·leles','secants no perpendiculars','coincidents']],['Com són dos rectes que no es tallen mai (en el pla)?','paral·leles',['perpendiculars','secants','tangents']],['La recta perpendicular a un segment pel seu punt mitjà és…','la mediatriu',['la bisectriu','l\'altura','la mitjana']],['La semirecta que dividix un angle en dos angles iguals és…','la bisectriu',['la mediatriu','l\'altura','el radi']]];
  if(L==='M')qs.splice(2,2);
  if(L!=='M')qs.push(['Les tres mediatrius d\'un triangle es tallen en el…','circumcentre',['incentre','baricentre','ortocentre']],['Les tres bisectrius d\'un triangle es tallen en l\'…','incentre',['circumcentre','baricentre','ortocentre']],['Les tres mitjanes d\'un triangle es tallen en el…','baricentre',['circumcentre','incentre','ortocentre']],['Les tres altures d\'un triangle es tallen en l\'…','ortocentre',['circumcentre','incentre','baricentre']]);
  if(L==='M'&&R.ch(.4)){const t=R.i(0,2);const s=[`<line x1="20" y1="40" x2="280" y2="40" stroke="currentColor" stroke-width="3"/><line x1="20" y1="110" x2="280" y2="110" stroke="var(--c)" stroke-width="3"/>`,`<line x1="20" y1="75" x2="280" y2="75" stroke="currentColor" stroke-width="3"/><line x1="150" y1="5" x2="150" y2="145" stroke="var(--c)" stroke-width="3"/>`,`<line x1="20" y1="120" x2="280" y2="30" stroke="currentColor" stroke-width="3"/><line x1="40" y1="20" x2="260" y2="140" stroke="var(--c)" stroke-width="3"/>`][t];
   const o=['paral·leles','perpendiculars','secants (no perpendiculars)'];return{q:'Com són estes dos rectes?',fig:M.svg(300,150,s),a:{t:'mc',o,i:t},st:[`${['No es tallen mai','Es tallen formant angles rectes','Es tallen però no formen angles rectes'][t]} → <b>${o[t]}</b>.`]}}
  const c=R.p(qs);return{q:c[0],a:mc(R,c[1],c[2]),st:[`Resposta: <b>${c[1]}</b>.`]}}});

/* ----- simetries i translacions (pla amb quadrícula) ----- */
add({id:'g_simetria',b:'Geometria',n:'Simetries',
 th:['En una simetria, cada punt i el seu simètric estan a la <b>mateixa distància</b> de l\'eix, a l\'altre costat.','Compta els quadrets fins a l\'eix i compta els mateixos a l\'altra banda.','Una figura té <b>eix de simetria</b> si en doblegar-la per l\'eix les dos meitats coincidixen.'],
 g(R){const vert=R.ch(.5),ax=R.i(3,7),x=R.i(0,10),y=R.i(0,10);let px=x,py=y;if(vert){px=R.i(Math.max(0,2*ax-10),ax-1);if(R.ch(.5))px=2*ax-px}else{py=R.i(Math.max(0,2*ax-10),ax-1);if(R.ch(.5))py=2*ax-py}
  const sx=vert?2*ax-px:px,sy=vert?py:2*ax-py;
  return{q:`Marca el punt <b>simètric</b> del punt A respecte de l'eix ${vert?'vertical':'horitzontal'} (la línia de color).`,a:{t:'point',x:sx,y:sy,min:0,max:10,quad:true,show:[[px,py,'A']],axis:vert?{x:ax}:{y:ax}},st:[`A està a ${Math.abs((vert?px:py)-ax)} quadrets de l'eix.`,`Compta ${Math.abs((vert?px:py)-ax)} quadrets a l'altre costat: <b>(${sx}, ${sy})</b>.`]}}});
add({id:'g_translacio',b:'Geometria',n:'Translacions',
 th:['Una translació mou tots els punts la mateixa distància i en la mateixa direcció.','Es descriu amb un moviment: per exemple, 3 quadrets a la dreta i 2 cap amunt.','La figura no gira ni canvia de grandària.'],
 g(R){const dx=R.ni(-4,4),dy=R.ni(-4,4),x=R.i(Math.max(0,-dx),Math.min(10,10-dx)),y=R.i(Math.max(0,-dy),Math.min(10,10-dy));
  const d=(n,a,b)=>`${Math.abs(n)} quadret${Math.abs(n)>1?'s':''} ${n>0?a:b}`;
  return{q:`Trasllada el punt A: <b>${d(dx,'a la dreta','a l\'esquerra')}</b> i <b>${d(dy,'cap amunt','cap avall')}</b>. Marca on queda.`,a:{t:'point',x:x+dx,y:y+dy,min:0,max:10,quad:true,show:[[x,y,'A']]},st:[`A és en (${x}, ${y}).`,`Horitzontal: ${x} ${dx>0?'+':'−'} ${Math.abs(dx)} = ${x+dx}. Vertical: ${y} ${dy>0?'+':'−'} ${Math.abs(dy)} = ${y+dy}.`,`Queda en <b>(${x+dx}, ${y+dy})</b>.`]}}});

add({id:'g_coord',b:'Funcions',n:'Coordenades cartesianes',
 th:['Un punt es dona amb dos nombres (x, y): primer l\'horitzontal (abscissa), després el vertical (ordenada).','Des de l\'origen (0, 0): x positiva cap a la dreta, negativa cap a l\'esquerra; y positiva cap amunt, negativa cap avall.','Quadrants: I (+,+), II (−,+), III (−,−), IV (+,−).'],
 g(R,L){const neg=L!=='M',x=neg?R.i(-6,6):R.i(0,10),y=neg?R.i(-6,6):R.i(0,10);
  return{q:`Marca el punt <b>(${fmt(x)}, ${fmt(y)})</b>.`,a:{t:'point',x,y,min:neg?-6:0,max:neg?6:10},st:[`Comença a l'origen (0, 0).`,`Mou-te ${Math.abs(x)} cap a la ${x<0?'esquerra':'dreta'} i ${Math.abs(y)} cap ${y<0?'avall':'amunt'}.`]}}});

/* ----- perímetres i àrees ----- */
const rectFig=(b,h,lb,lh)=>M.poly([[0,0],[b,0],[b,h],[0,h]],[lb,lh,'','']);
add({id:'a_perim',b:'Àrees',n:'Perímetres',
 th:['El <b>perímetre</b> és la suma de tots els costats.','Rectangle: 2 · base + 2 · altura. Quadrat: 4 · costat.','Polígon regular: nombre de costats · costat.'],
 g(R){const k=R.i(0,2);
  if(k===0){const b=R.i(3,25),h=R.i(2,18);return{q:'Calcula el perímetre del rectangle.',fig:rectFig(b,h,b+' cm',h+' cm'),a:{t:'num',v:2*(b+h),u:'cm'},u:'cm',st:[`Té dos costats de ${b} cm i dos de ${h} cm.`,`2 · ${b} + 2 · ${h} = <b>${2*(b+h)} cm</b>`]}}
  if(k===1){const n=R.i(3,8),l=R.i(2,15),nm=['','','','triangle equilàter','quadrat','pentàgon regular','hexàgon regular','heptàgon regular','octàgon regular'][n];const pts=Array.from({length:n},(_,i)=>[Math.cos(i*2*Math.PI/n-Math.PI/2),Math.sin(i*2*Math.PI/n-Math.PI/2)]);
   return{q:`Calcula el perímetre d'un <b>${nm}</b> de costat ${l} cm.`,fig:M.poly(pts,[l+' cm'],{sc:80}),a:{t:'num',v:n*l,u:'cm'},u:'cm',st:[`Té ${n} costats iguals.`,`${n} · ${l} = <b>${n*l} cm</b>`]}}
  const a=R.i(6,14),b=R.i(6,12),c=R.i(2,a-2),d=R.i(2,b-2);// figura en L
  return{q:'Calcula el perímetre d\'esta figura (tots els angles són rectes).',fig:M.poly([[0,0],[a,0],[a,d],[c,d],[c,b],[0,b]],[a+' m',d+' m','',(b-d)+' m','',b+' m']),a:{t:'num',v:2*(a+b),u:'m'},u:'m',st:[`Calculem els costats que falten: ${a} − ${c}… i ${b} − ${d}…`,`Truc: en una figura en L, el perímetre és igual al del rectangle que l'envolta: 2 · ${a} + 2 · ${b}.`,`= <b>${2*(a+b)} m</b>`]}}});

add({id:'a_area',b:'Àrees',n:'Àrees de figures planes',
 th:['<b>Rectangle i romboide</b>: base × altura. <b>Quadrat</b>: costat × costat.','<b>Triangle</b>: (base × altura) : 2.','<b>Rombe</b>: (diagonal major × diagonal menor) : 2.','<b>Trapezi</b>: (base major + base menor) × altura : 2.','<b>Polígon regular</b>: perímetre × apotema : 2.','<b>Cercle</b>: π × radi², amb π ≈ 3,14.','L\'altura sempre és perpendicular a la base.'],
 g(R,L){const opts=R.d===1?['rect','quad','tri']:L==='M'?(R.d===3?['romb','tri','cerc']:['rect','quad','romb','tri','cerc']):(R.d===3?['trap','reg','cerc','rombe']:['rect','tri','romb','rombe','trap','reg','cerc']);const k=R.p(opts);
  if(k==='rect'||k==='quad'){const b=R.i(3,20),h=k==='quad'?b:R.i(2,15);return{q:`Calcula l'àrea del ${k==='quad'?'quadrat':'rectangle'}.`,fig:rectFig(b,h,b+' cm',k==='quad'?'':h+' cm'),a:{t:'num',v:b*h,u:'cm²'},u:'cm²',st:[`Àrea = base × altura`,`${b} × ${h} = <b>${b*h} cm²</b>`]}}
  if(k==='romb'){const b=R.i(4,16),h=R.i(3,10),s=R.i(1,4);const ex=(P,sc,pad)=>`<line x1="${P[3][0]}" y1="${P[3][1]}" x2="${P[3][0]}" y2="${P[0][1]}" stroke="var(--c)" stroke-width="2" stroke-dasharray="5 4"/>`+T(P[3][0]+16,(P[3][1]+P[0][1])/2,h+' cm',{f:'var(--c)'});
   return{q:'Calcula l\'àrea del romboide.',fig:M.poly([[s,0],[s+b,0],[b,h],[0,h]],['','','',''],{extra:(P)=>ex([P[0],P[1],P[2],[P[0][0],P[3][1]]])+T((P[2][0]+P[3][0])/2,P[3][1]+18,b+' cm')}),a:{t:'num',v:b*h,u:'cm²'},u:'cm²',st:[`Romboide: base × altura (l'altura és la línia de punts, no el costat inclinat).`,`${b} × ${h} = <b>${b*h} cm²</b>`]}}
  if(k==='tri'){const b=R.i(3,20)*2,h=R.i(2,15),p=R.i(1,b-1);const sx=220/b,sy=Math.min(130/h,sx*1.5),W2=b*sx+40,H2=h*sy+40;const hf=M.svg(W2,H2,`<rect x="20" y="20" width="${b*sx}" height="${h*sy}" fill="#1f5fbf" fill-opacity=".12" stroke="#1f5fbf" stroke-width="2" stroke-dasharray="6 4"/><polygon points="20,${20+h*sy} ${20+b*sx},${20+h*sy} ${20+p*sx},20" fill="var(--c,#cc0000)" fill-opacity=".35" stroke="var(--c,#cc0000)" stroke-width="2"/><text x="${20+b*sx/2}" y="${H2-4}" text-anchor="middle" font-size="13">el triangle és la meitat del rectangle ${b} × ${h}</text>`);return{hf,q:'Calcula l\'àrea del triangle.',fig:M.poly([[0,h],[b,h],[p,0]],[b+' cm','',''],{extra:(P)=>`<line x1="${P[2][0]}" y1="${P[2][1]}" x2="${P[2][0]}" y2="${P[0][1]}" stroke="var(--c)" stroke-width="2" stroke-dasharray="5 4"/>`+T(P[2][0]+18,(P[2][1]+P[0][1])/2,h+' cm',{f:'var(--c)'})}),a:{t:'num',v:b*h/2,u:'cm²'},u:'cm²',st:[`Triangle: (base × altura) : 2`,`${b} × ${h} = ${b*h}; ${b*h} : 2 = <b>${fmt(b*h/2)} cm²</b>`]}}
  if(k==='rombe'){const D=R.i(3,12)*2,d=R.i(2,8)*2;return{q:`Calcula l'àrea d'un rombe de diagonals <b>${D} cm</b> i <b>${d} cm</b>.`,fig:M.poly([[D/2,0],[D,d/2],[D/2,d],[0,d/2]],[],{extra:(P)=>`<line x1="${P[3][0]}" y1="${P[3][1]}" x2="${P[1][0]}" y2="${P[1][1]}" stroke="var(--c)" stroke-dasharray="5 4" stroke-width="2"/><line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[2][0]}" y2="${P[2][1]}" stroke="var(--c)" stroke-dasharray="5 4" stroke-width="2"/>`}),a:{t:'num',v:D*d/2,u:'cm²'},u:'cm²',st:[`Rombe: (D × d) : 2`,`${D} × ${d} : 2 = <b>${D*d/2} cm²</b>`]}}
  if(k==='trap'){const B=R.i(8,20),b=R.i(3,B-2),h=R.i(3,12),o=R.i(0,B-b);return{q:'Calcula l\'àrea del trapezi.',fig:M.poly([[o,0],[o+b,0],[B,h],[0,h]],[b+' cm','',B+' cm',''],{extra:(P)=>`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[0][0]}" y2="${P[3][1]}" stroke="var(--c)" stroke-width="2" stroke-dasharray="5 4"/>`+T(P[0][0]+16,(P[0][1]+P[3][1])/2,h+' cm',{f:'var(--c)'})}),a:{t:'num',v:(B+b)*h/2,u:'cm²'},u:'cm²',st:[`Trapezi: (B + b) × h : 2`,`(${B} + ${b}) × ${h} : 2 = ${B+b} × ${h} : 2 = <b>${fmt((B+b)*h/2)} cm²</b>`]}}
  if(k==='reg'){const n=R.p([5,6,8]),l=R.i(2,12)*2,ap=R.i(2,15),nm={5:'pentàgon',6:'hexàgon',8:'octàgon'}[n];return{q:`Calcula l'àrea d'un <b>${nm} regular</b> de costat ${l} cm i apotema ${ap} cm.`,a:{t:'num',v:n*l*ap/2,u:'cm²'},u:'cm²',st:[`Perímetre: ${n} × ${l} = ${n*l} cm`,`Àrea = perímetre × apotema : 2 = ${n*l} × ${ap} : 2 = <b>${fmt(n*l*ap/2)} cm²</b>`]}}
  const r=R.i(1,12),v=M.rnd(3.14*r*r);return{q:`Calcula l'àrea d'un cercle de radi <b>${r} cm</b> (usa π = 3,14).`,fig:M.svg(200,200,`<circle cx="100" cy="100" r="80" fill="var(--soft)" stroke="currentColor" stroke-width="2.5"/><line x1="100" y1="100" x2="180" y2="100" stroke="var(--c)" stroke-width="3"/>${T(140,86,r+' cm',{f:'var(--c)'})}<circle cx="100" cy="100" r="4" fill="currentColor"/>`,'sm'),a:{t:'num',v,tol:.01,u:'cm²'},u:'cm²',st:[`Àrea = π × r²`,`3,14 × ${r} × ${r} = 3,14 × ${r*r} = <b>${fmt(v)} cm²</b>`]}}});

add({id:'a_circ',b:'Àrees',n:'El nombre π i la longitud de la circumferència',
 th:['En qualsevol circumferència, la longitud dividida entre el diàmetre dona sempre el mateix: <b>π ≈ 3,14</b>.','Longitud = π × diàmetre = 2 × π × radi.'],
 g(R){const r=R.i(1,20),dia=R.ch(.5),v=M.rnd(2*3.14*r);
  return{q:`Calcula la longitud d'una circumferència de ${dia?'diàmetre':'radi'} <b>${dia?2*r:r} cm</b> (π = 3,14).`,a:{t:'num',v,tol:.01,u:'cm'},u:'cm',st:[dia?`L = π × d = 3,14 × ${2*r}`:`L = 2 × π × r = 2 × 3,14 × ${r}`,`= <b>${fmt(v)} cm</b>`]}}});

add({id:'a_compost',b:'Àrees',n:'Àrea de figures compostes',
 th:['Descompon la figura en figures conegudes (rectangles, triangles…).','Calcula l\'àrea de cada part i suma-les. O bé calcula un rectangle gran i resta el tros que sobra.'],
 g(R){const a=R.i(6,14),b=R.i(6,12),c=R.i(2,a-2),d=R.i(2,b-2);const A=a*d+c*(b-d);
  return{q:'Calcula l\'àrea d\'esta figura (tots els angles són rectes).',fig:M.poly([[0,0],[a,0],[a,d],[c,d],[c,b],[0,b]],[a+' m',d+' m',(a-c)+' m',(b-d)+' m',c+' m',b+' m']),a:{t:'num',v:A,u:'m²'},u:'m²',st:[`Partim la figura en dos rectangles: un de ${a} × ${d} i un altre de ${c} × ${b-d}.`,`${a} × ${d} = ${a*d}; ${c} × ${b-d} = ${c*(b-d)}`,`Total: ${a*d} + ${c*(b-d)} = <b>${A} m²</b>`]}}});

add({id:'a_quad',b:'Àrees',n:'Dibuixa rectangles (àrea i perímetre)',
 th:['Àrea d\'un rectangle en quadrets: compta les files i les columnes i multiplica.','Perímetre: compta els costats dels quadrets que fan la vora.','Rectangles diferents poden tindre la mateixa àrea i perímetres diferents!'],
 g(R){let w,h;do{w=R.i(2,9);h=R.i(2,7)}while(w===h&&R.ch(.7));const k=R.i(0,2);
  if(k===0)return{q:`Dibuixa un rectangle d'<b>àrea ${w*h} quadrets</b> i <b>perímetre ${2*(w+h)}</b>. (Arrossega la cantonada.)`,a:{t:'rect',area:w*h,per:2*(w+h),sol:`${w} × ${h}`},st:[`Busca dos nombres que multiplicats donen ${w*h} i sumats donen ${w+h} (la meitat del perímetre).`,`${w} × ${h} = ${w*h} i ${w} + ${h} = ${w+h} → rectangle de <b>${w} × ${h}</b>.`]};
  if(k===1)return{q:`Dibuixa un rectangle de <b>${w*h} quadrets d'àrea</b>.`,a:{t:'rect',area:w*h,sol:`per exemple ${w} × ${h}`},st:[`Busca dos nombres que multiplicats donen ${w*h}: per exemple ${w} × ${h}.`]};
  return{q:`Dibuixa un rectangle de <b>perímetre ${2*(w+h)}</b> quadrets.`,a:{t:'rect',per:2*(w+h),sol:`per exemple ${w} × ${h}`},st:[`Base + altura ha de fer la meitat del perímetre: ${w+h}.`,`Per exemple ${w} × ${h}.`]}}});

add({id:'g_pitag',b:'Geometria',n:'Teorema de Pitàgores',
 th:['En un triangle rectangle, la hipotenusa (h) és el costat oposat a l\'angle recte; els altres dos són els catets (a i b).','<b>h² = a² + b²</b>.','Per a un catet: a² = h² − b².','Ternes conegudes: 3-4-5, 6-8-10, 5-12-13, 8-15-17.'],
 g(R){const t=R.p([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[12,16,20],[20,21,29]]),k=R.p([1,1,2,3]),[a,b,h]=t.map(x=>x*(k>1&&t[2]<20?k:1));
  const fig=M.poly([[0,b],[a,b],[0,0]],[a+' cm',R.ch(.5)?'?':'','',''],{extra:(P)=>`<path d="M${P[0][0]+14},${P[0][1]} L${P[0][0]+14},${P[0][1]-14} L${P[0][0]},${P[0][1]-14}" fill="none" stroke="var(--c)" stroke-width="2"/>`});
  if(R.ch(.6))return{q:`Els catets d'un triangle rectangle fan <b>${a} cm</b> i <b>${b} cm</b>. Quant fa la hipotenusa?`,a:{t:'num',v:h,u:'cm'},u:'cm',st:[`h² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${h*h}`,`h = √${h*h} = <b>${h} cm</b>`]};
  return{q:`La hipotenusa d'un triangle rectangle fa <b>${h} cm</b> i un catet <b>${a} cm</b>. Quant fa l'altre catet?`,a:{t:'num',v:b,u:'cm'},u:'cm',st:[`b² = ${h}² − ${a}² = ${h*h} − ${a*a} = ${b*b}`,`b = √${b*b} = <b>${b} cm</b>`]}}});

/* ----- funcions ----- */
add({id:'fn_taula',b:'Funcions',n:'Funcions: taula, equació i gràfica',
 th:['Una funció relaciona dos magnituds: a cada valor de x li correspon un únic valor de y.','Es pot donar amb una <b>taula</b>, una <b>equació</b> (y = 2x + 1) o una <b>gràfica</b>.','Per a calcular y, substituïx x en l\'equació.','<b>Proporcionalitat directa</b>: y = k · x (recta que passa per l\'origen).'],
 g(R){const m=R.ni(-4,5),n=R.i(-6,6),x=R.i(-5,6),y=m*x+n;const eq=`y = ${m===1?'':m===-1?'−':fmt(m)}x${n?(n>0?' + '+n:' − '+(-n)):''}`;
  if(R.ch(.5))return{q:`Si <b>${eq}</b>, quant val y quan x = ${fmt(x)}?`,a:{t:'num',v:y},st:[`Substituïm: y = ${fmt(m)} · ${M.sg(x)}${n?(n>0?' + '+n:' − '+(-n)):''}`,`y = ${fmt(m*x)}${n?(n>0?' + '+n:' − '+(-n)):''} = <b>${fmt(y)}</b>`]};
  const k=R.i(2,6),xs=[1,2,3,4];const tb=`<table class="tb"><tr><th>x</th>${xs.map(v=>`<td>${v}</td>`).join('')}</tr><tr><th>y</th>${xs.map(v=>`<td>${v*k}</td>`).join('')}</tr></table>`;
  return{q:`Esta taula és de proporcionalitat directa. Quant val la constant k en y = k · x?${tb}`,a:{t:'num',v:k},st:[`k = y : x = ${k} : 1 = ${2*k} : 2 = <b>${k}</b>`]}}});
})();
