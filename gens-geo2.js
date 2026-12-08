// Geometria interactiva: completar simetries, traslladar figures, pintar àrees,
// comptar quadrets, mesurar amb el regle i eixos de simetria.
(function(){const{add,fmt,F}=M;
/* ajuda visual: la quadrícula amb anotacions */
const HG=(a,cells,extra)=>{const C=a.C||30,o=8;let s=M.gridSVG(a,cells||[],'#7fb07f');return s.replace('</svg>',extra(C,o)+'</svg>')};
const TX=(x,y,t,c)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="900" fill="${c||'#fff'}">${t}</text>`;
/* figura de n quadrets connectats dins d'una zona */
const poly=(R,n,x0,x1,y0,y1)=>{const k=(x,y)=>x+','+y;const s=new Map();let x=R.i(x0,x1),y=R.i(y0,y1);s.set(k(x,y),[x,y]);let t=0;
 while(s.size<n&&t++<500){const c=R.p([...s.values()]);const[dx,dy]=R.p([[1,0],[-1,0],[0,1],[0,-1]]);const nx=c[0]+dx,ny=c[1]+dy;if(nx>=x0&&nx<=x1&&ny>=y0&&ny<=y1)s.set(k(nx,ny),[nx,ny])}
 return[...s.values()]};

add({id:'g_simcompleta',b:'Geometria',n:'Completa la figura simètrica',
 th:['L\'eix de simetria és com un espill: cada quadret té la seua parella a la mateixa distància de l\'eix, a l\'altre costat.','Compta quants quadrets hi ha fins a l\'eix i pinta la parella a la mateixa distància.'],
 g(R,L){const hor=R.d===3&&R.ch(.5);const n=R.d===1?R.i(3,5):R.d===2?R.i(5,8):R.i(7,10);
  if(!hor){const nx=12,ny=8,ax=6;const fix=poly(R,n,ax-4+(R.d===1?2:0),ax-1,1,6);const want=fix.map(([x,y])=>[2*ax-1-x,y]);
   const aa={nx,ny,fix,ax:{v:ax}};const c0=fix[0];const hf=HG(aa,[],(C,o)=>fix.map(([x,y])=>TX(o+x*C+C/2,o+y*C+C/2,ax-x)).join('')+`<line x1="${o+(c0[0]+1)*C}" y1="${o+c0[1]*C+C/2}" x2="${o+(2*ax-1-c0[0])*C}" y2="${o+c0[1]*C+C/2}" stroke="#1d8a4e" stroke-width="3" stroke-dasharray="5 4"/><rect x="${o+(2*ax-1-c0[0])*C+3}" y="${o+c0[1]*C+3}" width="${C-6}" height="${C-6}" fill="none" stroke="#1d8a4e" stroke-width="3"/>`);
   return{hf,q:'La línia roja és un <b>eix de simetria</b>. Pinta els quadrets que falten perquè la figura siga simètrica.',a:{t:'paint',nx,ny,fix,ax:{v:ax},want},st:['Per a cada quadret gris, compta a quants quadrets està de l\'eix.','Pinta el seu simètric a la mateixa distància, a l\'altre costat de l\'eix.',`Has de pintar ${want.length} quadrets.`]}}
  const nx=10,ny=8,ax=4;const fix=poly(R,n,1,8,0,ax-1);const want=fix.map(([x,y])=>[x,2*ax-1-y]);
  const aa={nx,ny,fix,ax:{h:ax}};const hf=HG(aa,[],(C,o)=>fix.map(([x,y])=>TX(o+x*C+C/2,o+y*C+C/2,ax-y)).join(''));
  return{hf,q:'La línia roja és un <b>eix de simetria horitzontal</b>. Pinta la part que falta de la figura.',a:{t:'paint',nx,ny,fix,ax:{h:ax},want},st:['Cada quadret té el seu simètric just a l\'altre costat de l\'eix, a la mateixa distància.',`Has de pintar ${want.length} quadrets.`]}}});

add({id:'g_traslada',b:'Geometria',n:'Trasllada la figura',
 th:['Traslladar és moure la figura sense girar-la ni canviar-la de grandària.','Mou <b>cada quadret</b> el mateix nombre de quadrets a la dreta/esquerra i amunt/avall.'],
 g(R,L){const nx=12,ny=9,n=R.d===1?R.i(3,4):R.i(4,7);const fix=poly(R,n,0,3,0,3);let dx=R.i(4,7),dy=R.d===1?0:R.i(R.d===3?-0:1,4);
  if(R.d===3&&R.ch(.5)){/* comença baix i puja */for(const c of fix)c[1]+=5;dy=-R.i(2,4)}
  const want=fix.map(([x,y])=>[x+dx,y+dy]);const dir=`<b>${dx} quadrets a la dreta</b>${dy?` i <b>${Math.abs(dy)} ${dy>0?'avall':'amunt'}</b>`:''}`;
  const c0=fix[0];const hf=HG({nx,ny,fix},[[c0[0]+dx,c0[1]+dy]],(C,o)=>{const x0=o+c0[0]*C+C/2,y0=o+c0[1]*C+C/2,x1=o+(c0[0]+dx)*C+C/2,y1=o+(c0[1]+dy)*C+C/2;return`<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#cc0000"/></marker></defs><path d="M${x0},${y0} H${x1} V${y1}" fill="none" stroke="#cc0000" stroke-width="3" marker-end="url(#ah)"/>`+TX(x0,y0,'●','#cc0000')});
  return{hf,q:`Trasllada la figura grisa ${dir}. Pinta on queda.`,a:{t:'paint',nx,ny,fix,want},st:['Agafa un quadret de la figura i mou-lo: compta '+dx+' cap a la dreta'+(dy?` i ${Math.abs(dy)} ${dy>0?'avall':'amunt'}`:'')+'.','Fes el mateix amb tots: la figura ha de quedar igual, sense girar.',`Són ${want.length} quadrets.`]}}});

add({id:'g_pintaarea',b:'Àrees',n:'Dibuixa figures amb una àrea donada',
 th:['L\'<b>àrea</b> és el nombre de quadrets que ocupa la figura.','El <b>perímetre</b> és el nombre de costats de quadret que hi ha a la vora.','Figures diferents poden tindre la mateixa àrea però diferent perímetre.'],
 g(R,L){const nx=12,ny=8;const T=R.d===1?0:R.d===2?R.i(0,1):1;
  if(T===0){const ar=R.i(6,16);return{q:`Pinta una figura (de la forma que vulgues) que tinga una àrea de <b>${ar} quadrets</b>.`,a:{t:'paint',nx,ny,area:ar,sol:`qualsevol figura de ${ar} quadrets`},st:['Compta els quadrets mentre pintes.',`Quan en tingues ${ar}, ja està.`]}}
  const w=R.i(2,5),h=R.i(2,4),ar=w*h,pe=2*(w+h);return{q:`Pinta una figura amb <b>àrea ${ar} quadrets</b> i <b>perímetre ${pe}</b>.`,a:{t:'paint',nx,ny,area:ar,per:pe,sol:`per exemple, un rectangle de ${w} × ${h}`},st:[`Prova amb un rectangle: àrea = base × altura i perímetre = 2 × (base + altura).`,`Per exemple ${w} × ${h}: àrea ${ar} i perímetre 2 × (${w} + ${h}) = ${pe}.`]}}});

add({id:'g_comptaarea',b:'Àrees',n:'Compta l\'àrea en quadrets',
 th:['Compta els quadrets sencers.','Dos mitjos quadrets (triangles) fan un quadret sencer.','Si cada quadret fa 1 cm², l\'àrea es dona en cm².'],
 g(R,L){const C=30,o=8,nx=10,ny=7;const full=poly(R,R.d===1?R.i(5,8):R.i(7,12),1,8,1,5);const k=c=>c[0]+','+c[1];const fs=new Set(full.map(k));
  const halves=[];if(R.d>1){for(const[x,y]of R.sh(full))for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=[x+dx,y+dy];if(c[0]>=0&&c[1]>=0&&c[0]<nx&&c[1]<ny&&!fs.has(k(c))&&!halves.some(h=>k(h)===k(c))&&halves.length<(R.d===3?4:2))halves.push([...c,dx,dy])}}
  let s='';for(const[x,y]of full)s+=`<rect x="${o+x*C}" y="${o+y*C}" width="${C}" height="${C}" fill="var(--c,#1f5fbf)" fill-opacity=".6"/>`;
  for(const[x,y,dx,dy]of halves){const X=o+x*C,Y=o+y*C;const pts=dx===1?`${X},${Y} ${X},${Y+C} ${X+C},${Y+C}`:dx===-1?`${X+C},${Y} ${X+C},${Y+C} ${X},${Y+C}`:dy===1?`${X},${Y} ${X+C},${Y} ${X},${Y+C}`:`${X},${Y+C} ${X+C},${Y+C} ${X+C},${Y}`;s+=`<polygon points="${pts}" fill="var(--c,#1f5fbf)" fill-opacity=".6"/>`}
  for(let x=0;x<=nx;x++)s+=`<line x1="${o+x*C}" y1="${o}" x2="${o+x*C}" y2="${o+ny*C}" stroke="#c9d3e3"/>`;for(let y=0;y<=ny;y++)s+=`<line x1="${o}" y1="${o+y*C}" x2="${o+nx*C}" y2="${o+y*C}" stroke="#c9d3e3"/>`;
  const v=full.length+halves.length/2;
  const hs=s+full.map(([x,y],i)=>`<text x="${o+x*C+C/2}" y="${o+y*C+C/2}" text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="900" fill="#fff">${i+1}</text>`).join('')+halves.map(([x,y])=>`<text x="${o+x*C+C/2}" y="${o+y*C+C/2}" text-anchor="middle" dominant-baseline="central" font-size="12" font-weight="900" fill="#cc0000">½</text>`).join('');
  return{hf:M.svg(nx*C+2*o,ny*C+2*o,hs),q:`Cada quadret fa <b>1 cm²</b>. Quina és l'àrea de la figura pintada?`,fig:M.svg(nx*C+2*o,ny*C+2*o,s),a:{t:'num',v,u:'cm²'},u:'cm²',st:[`Quadrets sencers: ${full.length}.`,...(halves.length?[`Mitjos quadrets: ${halves.length} → ${fmt(halves.length/2)} quadrets.`]:[]),`Àrea: <b>${fmt(v)} cm²</b>`]}}});

add({id:'g_regle',b:'Mesura',n:'Mesura amb el regle',
 th:['Col·loca el 0 del regle a l\'inici del segment.','Cada cm té 10 mm: les ratlletes menudes són mil·límetres.','Si el segment no comença al 0, resta: final − inici.'],
 g(R,L){const S=48,o=20;const st=R.d===3?R.i(1,3):0;const len=R.d===1?R.i(2,9)*10:R.i(15,85);const end=st*10+len;
  let s=`<rect x="${o-6}" y="60" width="${10*S+12}" height="56" rx="6" fill="#f6e7b8" stroke="#b89b4a"/>`;
  for(let mm=0;mm<=100;mm++){const X=o+mm*S/10,hh=mm%10===0?24:mm%5===0?16:10;s+=`<line x1="${X}" y1="60" x2="${X}" y2="${60+hh}" stroke="#333" stroke-width="${mm%10?1:1.8}"/>`;if(mm%10===0)s+=`<text x="${X}" y="104" text-anchor="middle" font-size="16" font-weight="700" fill="#333">${mm/10}</text>`}
  s+=`<line x1="${o+st*S}" y1="40" x2="${o+end*S/10}" y2="40" stroke="var(--c,#1f5fbf)" stroke-width="6" stroke-linecap="butt"/><line x1="${o+st*S}" y1="30" x2="${o+st*S}" y2="60" stroke="var(--c,#1f5fbf)" stroke-width="2" stroke-dasharray="3 3"/><line x1="${o+end*S/10}" y1="30" x2="${o+end*S/10}" y2="60" stroke="var(--c,#1f5fbf)" stroke-width="2" stroke-dasharray="3 3"/>`;
  const v=len/10;return{q:`Quant mesura el segment blau? Respon en <b>centímetres</b>${R.d>1?' (amb decimals si cal)':''}.`,fig:M.svg(10*S+2*o,124,s),a:{t:'num',v,u:'cm'},u:'cm',st:[st?`El segment comença al ${st} i acaba al ${fmt(end/10)}.`:`El segment comença al 0 i acaba al ${fmt(end/10)}.`,...(st?[`${fmt(end/10)} − ${st} = ${fmt(v)}`]:[]),`Mesura <b>${fmt(v)} cm</b> (${len} mm).`]}}});

add({id:'g_eixos',b:'Geometria',n:'Eixos de simetria de les figures',
 th:['Un eix de simetria divideix la figura en dues parts que coincideixen si la doblegues.','Un polígon regular de n costats té n eixos de simetria.','El rectangle en té 2; el quadrat, 4; el triangle isòsceles, 1; el cercle, infinits.'],
 g(R,L){const T=R.p([['quadrat',4],['rectangle (no quadrat)',2],['triangle equilàter',3],['triangle isòsceles',1],['triangle escalé',0],['rombe (no quadrat)',2],['pentàgon regular',5],['hexàgon regular',6],['trapezi isòsceles',1],['romboide',0],['octàgon regular',8]]);
  const P={'quadrat':[[0,0],[1,0],[1,1],[0,1]],'rectangle (no quadrat)':[[0,0],[1.7,0],[1.7,1],[0,1]],'rombe (no quadrat)':[[.8,0],[1.6,.55],[.8,1.1],[0,.55]],'triangle isòsceles':[[.5,0],[1,1.4],[0,1.4]],'triangle escalé':[[.2,0],[1.6,1.1],[0,1.1]],'trapezi isòsceles':[[.4,0],[1.2,0],[1.6,1],[0,1]],'romboide':[[.5,0],[1.8,0],[1.3,1],[0,1]]};
  const reg=n=>Array.from({length:n},(_,i)=>[Math.cos(2*Math.PI*i/n-Math.PI/2)*.7+.7,Math.sin(2*Math.PI*i/n-Math.PI/2)*.7+.7]);
  const pts=P[T[0]]||reg(T[0]==='triangle equilàter'?3:T[0].startsWith('pent')?5:T[0].startsWith('hex')?6:8);
  const sc=110,svgp=pts.map(([x,y])=>`${20+x*sc},${20+y*sc}`).join(' ');
  return{q:`Quants <b>eixos de simetria</b> té este ${T[0].replace(/ \(.*\)/,'')}?`,fig:M.svg(240,200,`<polygon points="${svgp}" fill="var(--c,#1f5fbf)" fill-opacity=".25" stroke="var(--c,#1f5fbf)" stroke-width="3"/>`,'sm'),a:{t:'num',v:T[1]},st:[`Imagina que doblegues la figura per una línia: les dues parts han de coincidir.`,`El ${T[0]} té <b>${T[1]}</b> eix${T[1]===1?'':'os'} de simetria.`]}}});
})();
