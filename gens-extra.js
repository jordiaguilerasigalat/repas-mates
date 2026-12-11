// Més varietat per a les unitats amb pocs tipus d'exercici.
(function(){const{add,fmt,F,mc}=M;const sg=M.sg;

add({id:'f_ordenar',b:'Fraccions',n:'Ordenar fraccions',
 th:['Amb el <b>mateix denominador</b>, ordena pels numeradors.','Amb el <b>mateix numerador</b>, la de denominador més gran és la més menuda.','Si no, compara-les amb la unitat o reduïx-les a denominador comú.'],
 g(R){const d=R.i(5,12),ns=R.sh([...Array(d+3).keys()].slice(1)).slice(0,4);const mn=Math.min(...ns),mx=Math.max(...ns),big=R.ch(.5),t=big?mx:mn;
  return{q:`Quina és la fracció ${big?'<b>més gran</b>':'<b>més menuda</b>'}? ${ns.map(n=>F(n,d)).join(' &nbsp; ')}`,a:mc(R,F(t,d),ns.filter(n=>n!==t).map(n=>F(n,d))),st:[`Totes tenen denominador ${d}: comparem els numeradors ${ns.join(', ')}.`,`La ${big?'més gran':'més menuda'} és <b>${F(t,d)}</b>.`]}}});

add({id:'f_lectura',b:'Fraccions',n:'Com es llig una fracció',
 th:['Denominadors: 2 mitjos, 3 terços, 4 quarts, 5 cinquens, 6 sisens, 7 setens, 8 huitens, 9 novens, 10 desens.','Des d\'11: s\'afig «-é» (onzens, dotzens…) o es diu «entre»: 3/15 = tres quinzens.'],
 g(R){const nm={2:['mig','mitjos'],3:['terç','terços'],4:['quart','quarts'],5:['cinqué','cinquens'],6:['sisé','sisens'],7:['seté','setens'],8:['huité','huitens'],9:['nové','novens'],10:['desé','desens']};
  const nn=['','un','dos','tres','quatre','cinc','sis','set','huit','nou'];const d=R.i(2,10),n=R.i(1,Math.min(6,d-1));const lec=d=>`${nn[n]} ${n===1?nm[d][0]:nm[d][1]}`;
  const ds=R.sh([2,3,4,5,6,7,8,9,10].filter(x=>x!==d&&x>n)).slice(0,3);
  return{q:`Com es llig ${F(n,d)}?`,a:mc(R,lec(d),ds.map(lec)),st:[`Numerador ${n} → «${nn[n]}». Denominador ${d} → «${n===1?nm[d][0]:nm[d][1]}».`,`<b>${lec(d)}</b>`]}}});

add({id:'m_unitat',b:'Mesura',n:'Triar la unitat adequada',
 th:['Coses llargues (distàncies entre pobles): km. Habitacions, persones: m. Objectes menuts: cm o mm.','Massa: camions i persones en kg o t; ingredients en g; medicines en mg.','Capacitat: piscines en kl o hl; ampolles en l; gots en cl o ml.'],
 g(R){const c=R.p([['la distància entre València i Alacant','km',['m','cm','mm']],['la llargària d\'una formiga','mm',['km','m','hm']],['l\'altura d\'una porta','m',['km','mm','hm']],['el pes d\'un camió','t',['g','mg','dag']],['la farina d\'un pastís','g',['t','kg','hg']],['una pastilla de medicina','mg',['kg','t','hg']],['l\'aigua d\'una piscina','kl',['ml','cl','dl']],['un got d\'aigua','cl',['kl','hl','dal']],['el pes d\'una persona','kg',['mg','g','t']],['el llapis','cm',['km','hm','dam']]]);
  return{q:`Quina unitat faries servir per a mesurar <b>${c[0]}</b>?`,a:mc(R,c[1],c[2]),st:[`Pensa en la grandària real: la unitat més adequada és <b>${c[1]}</b>.`]}}});

add({id:'m_comparar',b:'Mesura',n:'Comparar mesures',
 th:['Per a comparar dos mesures, passa-les primer a la <b>mateixa unitat</b>.','2,5 kg i 2.300 g → 2.500 g > 2.300 g.'],
 g(R){const k=R.p([['kg','g',1000],['km','m',1000],['l','ml',1000],['m','cm',100],['l','cl',100]]);const a=R.i(11,99)/10,b=Math.round(a*k[2])+R.p([-1,1])*R.p([10,50,100,200])*(k[2]/1000<1?0.1:1);
  const A=a*k[2],sym=A>b?'&gt;':A<b?'&lt;':'=',i=A>b?0:A<b?1:2;
  return{q:`Quin signe va entre <b>${fmt(a)} ${k[0]}</b> □ <b>${fmt(b)} ${k[1]}</b>?`,a:{t:'mc',o:['&gt;','&lt;','='],i},st:[`Passem a ${k[1]}: ${fmt(a)} ${k[0]} = ${fmt(A)} ${k[1]}.`,`${fmt(A)} ${sym} ${fmt(b)} → <b>${sym}</b>`]}}});

add({id:'e_possible',b:'Probabilitat',n:'Segur, possible o impossible',
 th:['<b>Segur</b>: passa sempre. <b>Impossible</b>: no pot passar mai. <b>Possible</b>: pot passar o no.','Si un succés és possible, pot ser <b>més probable</b> o <b>menys probable</b> que un altre.'],
 g(R){const c=R.p([['Traure un 7 en un dau de 6 cares','impossible'],['Traure un nombre menor que 7 en un dau de 6 cares','segur'],['Traure un 3 en un dau','possible'],['Traure una bola roja d\'una bossa amb només boles blaves','impossible'],['Traure una bola blava d\'una bossa amb només boles blaves','segur'],['Que isca cara en llançar una moneda','possible'],['Que demà siga dimecres si hui és dimarts','segur'],['Traure una carta de copes d\'una baralla espanyola','possible'],['Que un mes tinga 32 dies','impossible']]);
  const o=['segur','possible','impossible'];return{q:`Com és este succés? <i>${c[0]}</i>`,a:{t:'mc',o,i:o.indexOf(c[1])},st:[`<b>${c[1]}</b>: ${c[1]==='segur'?'passarà sempre':c[1]==='impossible'?'no pot passar mai':'pot passar, però no sempre'}.`]}}});

add({id:'pr_enters',b:'Problemes',n:'Problemes amb nombres enters',
 th:['Temperatures, altures sota el mar, plantes de garatge o deutes es representen amb enters negatius.','Pujar o guanyar → suma; baixar o perdre → resta.'],
 g(R){const k=R.i(0,2);
  if(k===0){const t=R.i(-8,6),d=R.i(3,15),up=R.ch(.5),r=up?t+d:t-d;return{q:`A les 7 del matí el termòmetre marcava <b>${fmt(t)} °C</b>. ${up?`Al migdia ha pujat <b>${d} °C</b>`:`A la nit ha baixat <b>${d} °C</b>`}. Quina temperatura marca ara?`,a:{t:'num',v:r,u:'°C'},u:'°C',st:[`${sg(t)} ${up?'+':'−'} ${d} = <b>${fmt(r)} °C</b>`]}}
  if(k===1){const p=R.i(-4,8),d=R.i(2,10),down=R.ch(.6),r=down?p-d:p+d;return{q:`Un ascensor està en la planta <b>${fmt(p)}</b> (les negatives són soterranis). ${down?'Baixa':'Puja'} <b>${d} plantes</b>. A quina planta arriba?`,a:{t:'num',v:r},st:[`${sg(p)} ${down?'−':'+'} ${d} = <b>${fmt(r)}</b>`]}}
  const a=R.i(100,800),s=R.i(20,200);return{q:`Un submarí està a <b>${s} m</b> davall del nivell del mar i un avió vola a <b>${a} m</b> d'altura. Quina distància hi ha entre els dos?`,a:{t:'num',v:a+s,u:'m'},u:'m',st:[`Submarí: −${s}. Avió: +${a}.`,`Distància: ${a} − (−${s}) = ${a} + ${s} = <b>${a+s} m</b>`]}}});

add({id:'g_trexist',b:'Geometria',n:'Es pot construir el triangle?',
 th:['Un triangle només es pot construir si <b>cada costat és menor que la suma dels altres dos</b>.','Truc: mira el costat més llarg. Si és menor que la suma dels altres dos, es pot.'],
 g(R){const a=R.i(2,12),b=R.i(2,12),ok=R.ch(.5),c=ok?R.i(Math.abs(a-b)+1,a+b-1):a+b+R.i(0,4);const s=[a,b,c].sort((x,y)=>x-y);const can=s[2]<s[0]+s[1];
  return{q:`Es pot construir un triangle amb costats de <b>${a} cm, ${b} cm i ${c} cm</b>?`,a:M.yn(R,can),st:[`El més llarg fa ${s[2]} cm. Els altres dos sumen ${s[0]} + ${s[1]} = ${s[0]+s[1]} cm.`,can?`${s[2]} < ${s[0]+s[1]} → <b>sí</b> es pot.`:`${s[2]} ≥ ${s[0]+s[1]} → <b>no</b> es pot (els dos costats curts no arriben a tocar-se).`]}}});

add({id:'g_esrect',b:'Geometria',n:'És un triangle rectangle?',
 th:['Un triangle és rectangle si el quadrat del costat més llarg és igual a la suma dels quadrats dels altres dos (Pitàgores al revés).','Si c² < a² + b² és acutangle; si c² > a² + b² és obtusangle.'],
 g(R){const t=R.p([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[4,5,6],[5,6,8],[7,8,9],[6,8,11],[2,3,4],[9,12,15]]);const[a,b,c]=t,s=a*a+b*b,o=['rectangle','acutangle','obtusangle'],i=c*c===s?0:c*c<s?1:2;
  return{q:`Un triangle té costats de <b>${a}, ${b} i ${c} cm</b>. Com és segons els angles?`,a:{t:'mc',o,i},st:[`${c}² = ${c*c}; ${a}² + ${b}² = ${a*a} + ${b*b} = ${s}`,`${c*c} ${i===0?'=':i===1?'&lt;':'&gt;'} ${s} → <b>${o[i]}</b>`]}}});

add({id:'g_regular',b:'Geometria',n:'Polígons regulars',
 th:['Un polígon regular té tots els costats i tots els angles iguals.','<b>Angle central</b> = 360° : nombre de costats.','<b>Apotema</b>: segment del centre al punt mitjà d\'un costat. <b>Radi</b>: del centre a un vèrtex.','Perímetre = nombre de costats × costat.'],
 g(R){const n=R.p([3,4,5,6,8,9,10,12]),nm={3:'triangle equilàter',4:'quadrat',5:'pentàgon regular',6:'hexàgon regular',8:'octàgon regular',9:'enneàgon regular',10:'decàgon regular',12:'dodecàgon regular'}[n];
  if(R.ch(.5))return{q:`Quant mesura l'<b>angle central</b> d'un ${nm}?`,a:{t:'num',v:360/n,u:'°'},u:'°',st:[`Angle central = 360° : ${n} = <b>${fmt(360/n)}°</b>`]};
  const c=R.i(2,15);const P=n*c;return{q:`El perímetre d'un ${nm} és <b>${P} cm</b>. Quant fa cada costat?`,a:{t:'num',v:c,u:'cm'},u:'cm',st:[`Té ${n} costats iguals.`,`${P} : ${n} = <b>${c} cm</b>`]}}});

add({id:'g_paral',b:'Geometria',n:'Propietats dels paral·lelograms',
 th:['En tot paral·lelogram: els costats oposats són paral·lels i iguals, els angles oposats són iguals, i les diagonals es tallen en el seu punt mitjà.','Quadrat i rombe: diagonals perpendiculars. Quadrat i rectangle: diagonals iguals.'],
 g(R){const c=R.p([['Quins paral·lelograms tenen les diagonals iguals?','quadrat i rectangle',['rombe i romboide','només el rombe','tots']],['Quins paral·lelograms tenen les diagonals perpendiculars?','quadrat i rombe',['rectangle i romboide','només el rectangle','cap']],['Si un angle d\'un romboide fa 70°, quant fa l\'angle oposat?','70°',['110°','20°','290°']],['Si un angle d\'un romboide fa 70°, quant fa un angle del costat (consecutiu)?','110°',['70°','20°','90°']],['Quin paral·lelogram té els 4 costats iguals però no els angles rectes?','rombe',['quadrat','rectangle','romboide']]]);
  return{q:c[0],a:mc(R,c[1],c[2]),st:[`<b>${c[1]}</b>`]}}});

add({id:'fn_quadrant',b:'Funcions',n:'Quadrants del pla',
 th:['Quadrant I: x positiva, y positiva. II: x negativa, y positiva. III: les dos negatives. IV: x positiva, y negativa.','Si x = 0, el punt està sobre l\'eix Y; si y = 0, sobre l\'eix X.'],
 g(R){const x=R.ni(-9,9),y=R.ni(-9,9),q=x>0?(y>0?'I':'IV'):(y>0?'II':'III');
  return{q:`En quin quadrant està el punt <b>(${fmt(x)}, ${fmt(y)})</b>?`,a:{t:'mc',o:['I','II','III','IV'],i:['I','II','III','IV'].indexOf(q)},st:[`x ${x>0?'positiva':'negativa'}, y ${y>0?'positiva':'negativa'} → quadrant <b>${q}</b>.`]}}});

add({id:'fn_grafica',b:'Funcions',n:'Interpretar gràfiques',
 th:['En una gràfica, l\'eix horitzontal sol ser el temps (x) i el vertical la magnitud que canvia (y).','Per a llegir un valor: busca el punt sobre l\'eix X, puja fins a la línia i mira a l\'eix Y.','<b>Creixent</b>: puja; <b>decreixent</b>: baixa; <b>constant</b>: plana.'],
 g(R){const labs=['0','1','2','3','4','5','6'],v=[0];for(let i=1;i<7;i++)v.push(Math.max(0,v[i-1]+(i===1?R.p([5,10,15]):R.p([0,5,10,10,15]))));
  const k=R.i(0,1);if(k===0){const i=R.i(1,6);return{q:`La gràfica mostra els km que recorre un ciclista cada hora. Quants km porta recorreguts al cap de <b>${i} h</b>?`,fig:M.lineG(labs,v),a:{t:'num',v:v[i],u:'km'},u:'km',st:[`Busquem ${i} en l'eix horitzontal i mirem l'altura del punt: <b>${v[i]} km</b>.`]}}
  let i=R.i(1,6);const d=v[i]-v[i-1],o=['creixent','decreixent','constant'],t=d>0?0:d<0?1:2;
  return{q:`La gràfica mostra els km d'un ciclista. Entre les hores <b>${i-1}</b> i <b>${i}</b>, com és la gràfica?`,fig:M.lineG(labs,v),a:{t:'mc',o,i:t},st:[`Passa de ${v[i-1]} a ${v[i]} km → <b>${o[t]}</b>${t===2?' (està parat)':''}.`]}}});

add({id:'e_variables',b:'Estadística',n:'Població, mostra i variables',
 th:['<b>Població</b>: tot el grup que s\'estudia. <b>Mostra</b>: una part de la població que preguntem.','<b>Variable qualitativa</b>: no és un número (color preferit). <b>Quantitativa discreta</b>: números que es compten (germans). <b>Quantitativa contínua</b>: es mesura i pot tindre decimals (altura).'],
 g(R){if(R.ch(.6)){const c=R.p([['El color preferit','qualitativa'],['El nombre de germans','quantitativa discreta'],['L\'altura','quantitativa contínua'],['L\'esport preferit','qualitativa'],['El pes','quantitativa contínua'],['El nombre de llibres llegits en un any','quantitativa discreta'],['El temps que tardes a arribar a l\'institut','quantitativa contínua'],['La marca de mòbil','qualitativa'],['El nombre de mascotes','quantitativa discreta']]);const o=['qualitativa','quantitativa discreta','quantitativa contínua'];
   return{q:`De quin tipus és la variable <i>«${c[0]}»</i>?`,a:{t:'mc',o,i:o.indexOf(c[1])},st:[`<b>${c[1]}</b>.`]}}
  const N=R.i(3,9)*100,m=R.i(2,8)*10;return{q:`Per a saber l'esport preferit dels <b>${N}</b> alumnes d'un institut, en preguntem a <b>${m}</b>. Quina és la mostra?`,a:mc(R,`els ${m} alumnes preguntats`,[`els ${N} alumnes de l'institut`,'l\'esport preferit',`els ${N-m} que no han contestat`]),st:[`Població: els ${N} alumnes. Mostra: <b>els ${m} alumnes preguntats</b>.`]}}});
})();

/* ----- operacions amb parèntesis i claudàtors, resoltes pas a pas ----- */
(function(){const{add,fmt}=M;
const PR={'+':1,'−':1,'×':2,':':2};
const need=(c,p,side)=>c.o&&(PR[c.o]<PR[p.o]||(side==='r'&&PR[c.o]===PR[p.o]&&(p.o==='−'||p.o===':')));
// profunditat de parèntesis de cada grup (per a triar ( ) [ ] { })
function depthP(n,p,side){if(!n.o)return 0;const d=Math.max(depthP(n.l,n,'l'),depthP(n.r,n,'r'));return p&&need(n,p,side)?d+1:d}
function show(n,o,p,side,first){if(first===undefined)first=true;if(!n.o){return n.v<0&&!first?'('+fmt(n.v)+')':fmt(n.v)}
 const par=p&&need(n,p,side);const s=`${show(n.l,o,n,'l',par?true:first)} ${n.o==='×'&&o.dot?'·':n.o} ${show(n.r,o,n,'r',false)}`;
 if(par){const d=depthP(n,p,side);const br=o.br?[['(',')'],['[',']'],['{','}']][Math.min(2,d-1)]:['(',')'];return br[0]+s+br[1]}return s}
const val=n=>n.o?ap(n.o,val(n.l),val(n.r)):n.v;
const ap=(o,a,b)=>o==='+'?a+b:o==='−'?a-b:o==='×'?a*b:a/b;
function ok(n,o){if(!n.o)return true;if(!ok(n.l,o)||!ok(n.r,o))return false;const a=val(n.l),b=val(n.r);
 if(n.o===':'&&(b===0||a%b!==0))return false;const v=ap(n.o,a,b);if(!o.neg&&v<0)return false;if(Math.abs(v)>o.max)return false;if(n.o==='×'&&Math.abs(a*b)>o.maxMul)return false;return true}
function hasP(n,p,side){if(!n.o)return false;return(p&&need(n,p,side))||hasP(n.l,n,'l')||hasP(n.r,n,'r')}
// grups: arrel i cada subarbre entre parèntesis
function deepestGroup(n,p,side,d,best){if(!n.o)return best;const g=!p||need(n,p,side);const dd=g?d+1:d;if(g&&(!best||dd>best.d))best={n,d:dd};
 best=deepestGroup(n.l,n,'l',dd,best);return deepestGroup(n.r,n,'r',dd,best)}
function cands(n,p,side,root,acc){if(!n.o)return acc;if(n!==root&&p&&need(n,p,side)&&(n.l.o||n.r.o))return acc;if(!n.l.o&&!n.r.o)acc.push(n);
 cands(n.l,n,'l',root,acc);cands(n.r,n,'r',root,acc);return acc}
function stepOnce(t){const g=deepestGroup(t,null,null,0,null);const cs=cands(g.n,null,null,g.n,[]);
 const c=cs.find(x=>PR[x.o]===2)||cs[0];const v=ap(c.o,c.l.v,c.r.v);const txt=`${c.o==='×'?'multiplicació':c.o===':'?'divisió':c.o==='+'?'suma':'resta'}: ${fmt(c.l.v)} ${c.o} ${M.sg(c.r.v)} = ${fmt(v)}`;
 delete c.o;delete c.l;delete c.r;c.v=v;return txt}
function build(R,d,o){if(d===0||(d<o.depth&&R.ch(.25)))return{v:o.leaf(R)};const op=R.p(o.ops);return{o:op,l:build(R,d-1,o),r:build(R,d-1,o)}}
M.parExpr=function(R,o){for(let k=0;k<4000;k++){const t=build(R,o.depth,o);if(!t.o||!ok(t,o)||!hasP(t,null,null))continue;
  const d=depthP(t,null,null);if(d<o.minP||d>o.maxP)continue;const n=(JSON.stringify(t).match(/"v"/g)||[]).length;if(n<o.minN||n>o.maxN)continue;
  const q=show(t,o);const st=['Primer el que hi ha dins dels parèntesis'+(o.br?' (dels més interiors als exteriors)':'')+'; dins de cada un, multiplicacions i divisions abans que sumes i restes.'];
  const c=JSON.parse(JSON.stringify(t));while(c.o){const s=stepOnce(c);st.push(`${s} → <b>${show(c,o)}</b>`)}
  return{q,v:val(t),st}}return null};
const nat=R=>R.i(2,15),ent=R=>{const v=R.ni(-12,12);return Math.abs(v)===1?v*2:v};
add({id:'o_parentesis',b:'Operacions',n:'Operacions amb parèntesis',
 th:['Primer es fan les operacions de <b>dins dels parèntesis</b>.','Després, multiplicacions i divisions (d\'esquerra a dreta) i, al final, sumes i restes.','(4 + 6) × 3 = 10 × 3 = 30, però 4 + 6 × 3 = 4 + 18 = 22.','Un número davant d\'un parèntesi multiplica: 5 × (8 − 3) = 5 × 5 = 25.'],
 g(R,L){const o=L==='M'?{depth:R.d===1?2:R.d===3?3:R.p([2,3]),ops:['+','−','×','×',':'],leaf:nat,max:999,maxMul:400,minP:1,maxP:1,minN:R.d===3?4:3,maxN:R.d===1?3:5}:{depth:3,ops:['+','−','×',':'],leaf:R=>R.i(2,20),max:2000,maxMul:900,minP:R.d===3?2:1,maxP:R.d===1?1:2,minN:R.d===1?3:4,maxN:R.d===1?4:6,br:true};
  const e=M.parExpr(R,o);return{q:`Calcula: <b>${e.q}</b>`,a:{t:'num',v:e.v},st:e.st}}});
add({id:'z_claudators',b:'Nombres enters',n:'Parèntesis i claudàtors amb enters',
 th:['Es resol de dins a fora: primer els <b>parèntesis ( )</b>, després els <b>claudàtors [ ]</b>, després les <b>claus { }</b>.','Dins de cada un: multiplicacions i divisions abans que sumes i restes.','Compte amb els signes: −(−4) = +4, i la regla dels signes en multiplicar.'],
 g(R){const o={depth:3,ops:['+','−','×','×',':'],leaf:ent,max:500,maxMul:400,minP:R.d===3?2:1,maxP:R.d===1?1:3,minN:R.d===1?3:4,maxN:R.d===1?4:6,br:true,neg:true,dot:true};const e=M.parExpr(R,o);
  return{q:`Calcula: <b>${e.q}</b>`,a:{t:'num',v:e.v},st:e.st}}});
add({id:'z_llevar',b:'Nombres enters',n:'Llevar parèntesis amb signes',
 th:['Un <b>+</b> davant d\'un parèntesi el deixa igual: +(3 − 5) = 3 − 5.','Un <b>−</b> davant d\'un parèntesi canvia el signe de tot el que hi ha dins: −(3 − 5) = −3 + 5.'],
 g(R){const a=R.ni(-15,15),b=R.ni(-9,9),c=R.ni(-9,9),d=R.ni(-9,9),s1=R.p(['+','−']),s2=R.p(['+','−']);
  const inn=(x,y)=>`${fmt(x)} ${y<0?'−':'+'} ${fmt(Math.abs(y))}`;const v=a+(s1==='+'?1:-1)*(b+c)+(s2==='+'?1:-1)*d;
  const open=(s,x,y)=>s==='+'?`${x<0?'−':'+'} ${fmt(Math.abs(x))} ${y<0?'−':'+'} ${fmt(Math.abs(y))}`:`${x<0?'+':'−'} ${fmt(Math.abs(x))} ${y<0?'+':'−'} ${fmt(Math.abs(y))}`;
  return{q:`Calcula llevant parèntesis: <b>${fmt(a)} ${s1} (${inn(b,c)}) ${s2} (${fmt(d)})</b>`,a:{t:'num',v},st:[`Llevem parèntesis (el − canvia els signes de dins): ${fmt(a)} ${open(s1,b,c)} ${s2==='+'?(d<0?'−':'+'):(d<0?'+':'−')} ${fmt(Math.abs(d))}`,`Sumem positius i negatius: <b>${fmt(v)}</b>`]}}});
add({id:'d_parentesis',b:'Decimals',n:'Operacions combinades amb decimals',
 th:['Mateix ordre: parèntesis, multiplicacions i divisions, sumes i restes.','Alinea les comes per a sumar i restar; per a multiplicar, compta els decimals.'],
 g(R){const a=R.i(11,99)/10,b=R.i(11,99)/10,c=R.i(2,9),t=R.i(0,2);let q,v,st;
  if(t===0){v=M.rnd((a+b)*c);q=`(${fmt(a)} + ${fmt(b)}) × ${c}`;st=[`Parèntesi: ${fmt(a)} + ${fmt(b)} = ${fmt(M.rnd(a+b))}`,`${fmt(M.rnd(a+b))} × ${c} = <b>${fmt(v)}</b>`]}
  else if(t===1){const x=Math.max(a,b),y=Math.min(a,b);v=M.rnd(c*(x-y));q=`${c} × (${fmt(x)} − ${fmt(y)})`;st=[`Parèntesi: ${fmt(x)} − ${fmt(y)} = ${fmt(M.rnd(x-y))}`,`${c} × ${fmt(M.rnd(x-y))} = <b>${fmt(v)}</b>`]}
  else{v=M.rnd(a+b*c);q=`${fmt(a)} + ${fmt(b)} × ${c}`;st=[`Primer la multiplicació: ${fmt(b)} × ${c} = ${fmt(M.rnd(b*c))}`,`${fmt(a)} + ${fmt(M.rnd(b*c))} = <b>${fmt(v)}</b>`]}
  return{q:`Calcula: <b>${q}</b>`,a:{t:'num',v},st}}});
add({id:'f_parentesis',b:'Fraccions',n:'Fraccions amb parèntesis',
 th:['Primer el parèntesi, després multiplicacions i divisions, al final sumes i restes.','Simplifica en cada pas.'],
 g(R){const F=M.F,S=M.simp;const[a,b]=M.cp(R,1,5,2,6),[c,d]=M.cp(R,1,5,2,6),[e,f]=M.cp(R,1,5,2,6);const m=M.lcm(b,d),N=a*m/b+c*m/d;const[sn,sd]=S(N,m);const div=R.ch(.4);
  const rn=div?sn*f:sn*e,rd=div?sd*e:sd*f;const[xn,xd]=S(rn,rd);
  return{q:`Calcula: (${F(a,b)} + ${F(c,d)}) ${div?':':'·'} ${F(e,f)} (dona el resultat simplificat)`,a:{t:'frac',n:xn,d:xd,irr:true},st:[`Parèntesi: ${F(a*m/b,m)} + ${F(c*m/d,m)} = ${F(N,m)}${sn!==N?' = '+F(sn,sd):''}`,div?`Dividim (multipliquem en creu): ${F(sn,sd)} : ${F(e,f)} = ${F(rn,rd)}`:`Multipliquem: ${F(sn,sd)} · ${F(e,f)} = ${F(rn,rd)}`,...(xn!==rn?[`Simplificant: <b>${F(xn,xd)}</b>`]:[])]}}});
})();
