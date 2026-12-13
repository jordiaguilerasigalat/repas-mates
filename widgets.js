// Respostes interactives: cada funció munta l'entrada dins de host i torna {get(), lock(), reveal()}.
(function(){const W=window.W={};const NS='http://www.w3.org/2000/svg';const fmt=M.fmt;
const inp=(cls,lab)=>`<input class="n ${cls||''}" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="${String(lab||'Resposta').replace(/<[^>]*>/g,'').replace(/"/g,'')}">`;
const pt=(svg,e)=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};
function drag(svg,fn){let on=false;svg.addEventListener('pointerdown',e=>{if(svg.dataset.lock)return;on=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}fn(pt(svg,e));e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(on&&!svg.dataset.lock)fn(pt(svg,e))});const off=()=>on=false;svg.addEventListener('pointerup',off);svg.addEventListener('pointercancel',off)}

W.num=function(h,a,p){const un=p.u||a.u,ask=un&&window.EQ&&EQ.unitOf(un);  // unitat de mesura: l'ha d'escriure l'alumne
 h.innerHTML=`<div class="ans">${ask?inp().replace('inputmode="decimal"','inputmode="text" autocapitalize="off"'):inp()}${un&&!ask?`<span class="u">${un}</span>`:''}</div><p class="wtip">${ask?'Escriu el número i la unitat (pots posar m2 per a m², graus per a ° i euros per a €). ':''}Usa la coma per als decimals (3,5). Per a negatius, posa el signe menys davant.</p>`;
 const i=h.querySelector('input');return{get:()=>i.value,empty:()=>!i.value.trim(),lock(ok){i.disabled=true;h.querySelector('.ans').classList.add(ok?'ok':'ko')}}};
W.txt=function(h,a){h.innerHTML=`<div class="ans"><input class="n" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Resposta"></div>`;
 const i=h.querySelector('input');return{get:()=>i.value,empty:()=>!i.value.trim(),lock(ok){i.disabled=true;h.querySelector('.ans').classList.add(ok?'ok':'ko')}}};
W.frac=function(h,a){h.innerHTML=`<div class="ans"><span class="fin">${inp('','Numerador')}<hr>${inp('','Denominador')}</span>${a.irr?'<span class="note">(irreductible)</span>':''}</div>`;
 const[n,d]=h.querySelectorAll('input');return{get:()=>({n:n.value,d:d.value}),empty:()=>!n.value.trim()||(!d.value.trim()&&!/[.,\/]/.test(n.value)),lock(ok){n.disabled=d.disabled=true;h.querySelector('.ans').classList.add(ok?'ok':'ko')}}};
W.multi=function(h,a){h.innerHTML=`<div class="ans mf">${a.f.map(f=>`<label><span class="ml">${f.l||''}</span>${inp('',f.l)}</label>`).join('')}</div>`;
 const is=[...h.querySelectorAll('input')];return{get:()=>is.map(i=>i.value),empty:()=>is.some(i=>!i.value.trim()),lock(ok){is.forEach(i=>i.disabled=true);h.querySelector('.ans').classList.add(ok?'ok':'ko')}}};
W.mc=function(h,a,p,submit){h.innerHTML=`<div class="opts">${a.o.map((x,j)=>`<button class="opt" data-o="${j}"><b>${j+1}</b><span>${x}</span></button>`).join('')}</div>`;let v=null;
 h.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{v=+b.dataset.o;submit()});
 return{get:()=>v,empty:()=>v==null,auto:true,lock(){h.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===a.i)b.classList.add('ok');else if(j===v)b.classList.add('ko')})}}};

/* transportador */
function protractor(cx,cy,R){let s=`<path d="M${cx-R},${cy} A${R},${R} 0 0,1 ${cx+R},${cy} Z" fill="var(--soft)" stroke="currentColor" stroke-width="1.5" opacity=".95"/>`;
 for(let d=0;d<=180;d++){const a=d*Math.PI/180,l=d%10===0?14:d%5===0?9:5,c=Math.cos(a),si=Math.sin(a);
  s+=`<line x1="${cx+R*c}" y1="${cy-R*si}" x2="${cx+(R-l)*c}" y2="${cy-(R-l)*si}" stroke="currentColor" stroke-width="${d%10?1:1.6}"/>`;
  if(d%10===0)s+=`<text x="${cx+(R-28)*c}" y="${cy-(R-28)*si}" font-size="12" font-weight="800" text-anchor="middle" dominant-baseline="middle" fill="currentColor">${d}</text>`}
 return s+`<circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/>`}
const ray=(cx,cy,d,L,col,id)=>{const a=d*Math.PI/180;return`<line ${id?`id="${id}"`:''} x1="${cx}" y1="${cy}" x2="${cx+L*Math.cos(a)}" y2="${cy-L*Math.sin(a)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`};
W.proto=function(v){return`<svg class="fig" viewBox="0 0 400 220" role="img" aria-label="Angle sobre un transportador">${protractor(200,200,170)}${ray(200,200,0,190,'currentColor')}${ray(200,200,v,190,'#d23b2a')}</svg>`};
W.angle=function(h,a){h.innerHTML=`<svg class="w fig" viewBox="0 0 400 220" tabindex="0" aria-label="Transportador: mou el costat amb el ratolí, el dit o les fletxes">${protractor(200,200,170)}${ray(200,200,0,190,'currentColor')}<g id="mv">${ray(200,200,30,190,'#d23b2a')}<circle id="hd" r="11" fill="#d23b2a" opacity=".85"/></g><g id="sol"></g></svg><p class="wtip">Arrossega el punt roig (o usa les fletxes del teclat).</p>`;
 const svg=h.querySelector('svg');let v=null,shown=30;
 const set=d=>{d=Math.max(0,Math.min(180,Math.round(d)));v=shown=d;const r=d*Math.PI/180;const l=svg.querySelector('#mv line');l.setAttribute('x2',200+190*Math.cos(r));l.setAttribute('y2',200-190*Math.sin(r));const c=svg.querySelector('#hd');c.setAttribute('cx',200+190*Math.cos(r));c.setAttribute('cy',200-190*Math.sin(r))};
 set(30);v=null;drag(svg,p=>set(Math.atan2(200-p.y,p.x-200)*180/Math.PI<-90?180:Math.max(0,Math.atan2(200-p.y,p.x-200)*180/Math.PI)));
 svg.addEventListener('keydown',e=>{if(svg.dataset.lock)return;if(e.key==='ArrowLeft'||e.key==='ArrowUp'){set(shown+1);e.preventDefault()}if(e.key==='ArrowRight'||e.key==='ArrowDown'){set(shown-1);e.preventDefault()}});
 return{get:()=>v,empty:()=>v==null,lock(ok){svg.dataset.lock=1;svg.querySelector('#sol').innerHTML=ok?'':ray(200,200,a.v,190,'var(--ok)');h.querySelector('.wtip').textContent=`El teu angle: ${v}°. ${ok?'':'Correcte: '+a.v+'° (en verd).'}`}}};

/* rectangle en quadrícula */
W.rect=function(h,a){const C=34,NX=12,NY=8,o=10;let s=`<svg class="w fig" viewBox="0 0 ${NX*C+2*o} ${NY*C+2*o}" tabindex="0" aria-label="Quadrícula: arrossega la cantonada del rectangle">`;
 for(let x=0;x<=NX;x++)s+=`<line x1="${o+x*C}" y1="${o}" x2="${o+x*C}" y2="${o+NY*C}" stroke="var(--line)" stroke-width="1.5"/>`;
 for(let y=0;y<=NY;y++)s+=`<line x1="${o}" y1="${o+y*C}" x2="${o+NX*C}" y2="${o+y*C}" stroke="var(--line)" stroke-width="1.5"/>`;
 s+=`<rect id="rc" x="${o}" y="${o}" width="${C}" height="${C}" fill="var(--c)" fill-opacity=".3" stroke="var(--c)" stroke-width="3"/><circle id="hd" r="11" fill="var(--c)"/></svg><p class="wtip">Arrossega el punt de la cantonada (o usa les fletxes).</p>`;
 h.innerHTML=s;const svg=h.querySelector('svg');let w=1,hh=1,touched=false;
 const set=(W2,H2)=>{w=Math.max(1,Math.min(NX,W2));hh=Math.max(1,Math.min(NY,H2));const r=svg.querySelector('#rc');r.setAttribute('width',w*C);r.setAttribute('height',hh*C);const c=svg.querySelector('#hd');c.setAttribute('cx',o+w*C);c.setAttribute('cy',o+hh*C)};
 set(1,1);drag(svg,p=>{touched=true;set(Math.round((p.x-o)/C),Math.round((p.y-o)/C))});
 svg.addEventListener('keydown',e=>{if(svg.dataset.lock)return;const k={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(k){touched=true;set(w+k[0],hh+k[1]);e.preventDefault()}});
 return{get:()=>({w,h:hh}),empty:()=>!touched,lock(ok){svg.dataset.lock=1;h.querySelector('.wtip').textContent=`El teu rectangle: ${w} × ${hh} = ${w*hh} quadrets d'àrea, perímetre ${2*(w+hh)}.`}}};

/* recta numèrica */
W.line=function(h,a){const W0=40,W1=620,Y=70,n=(a.max-a.min)*a.div,X=v=>W0+(v-a.min)/(a.max-a.min)*(W1-W0);let s=`<svg class="w fig" viewBox="0 0 660 120" tabindex="0" aria-label="Recta numèrica: col·loca el punt">`;
 s+=`<line x1="${W0-20}" y1="${Y}" x2="${W1+20}" y2="${Y}" stroke="currentColor" stroke-width="3"/>`;
 for(let k=0;k<=n;k++){const v=a.min+k/a.div,ent=k%a.div===0;s+=`<line x1="${X(v)}" y1="${Y-(ent?14:8)}" x2="${X(v)}" y2="${Y+(ent?14:8)}" stroke="currentColor" stroke-width="${ent?3:1.6}"/>`;if(ent)s+=`<text x="${X(v)}" y="${Y+34}" text-anchor="middle" font-size="18" font-weight="900" fill="currentColor">${fmt(v)}</text>`}
 s+=`<g id="sol"></g><g id="mk" style="display:none"><path d="M0,-16 L-10,-32 L10,-32 Z" fill="#d23b2a"/><circle r="7" fill="#d23b2a"/></g></svg><p class="wtip">Fes clic o arrossega sobre la recta (o usa les fletxes).</p>`;
 h.innerHTML=s;const svg=h.querySelector('svg');let k=null;
 const set=kk=>{k=Math.max(0,Math.min(n,kk));const m=svg.querySelector('#mk');m.style.display='';m.setAttribute('transform',`translate(${X(a.min+k/a.div)},${Y})`)};
 drag(svg,p=>set(Math.round((p.x-W0)/(W1-W0)*n)));
 svg.addEventListener('keydown',e=>{if(svg.dataset.lock)return;if(e.key==='ArrowRight'){set(k==null?0:k+1);e.preventDefault()}if(e.key==='ArrowLeft'){set(k==null?0:k-1);e.preventDefault()}});
 return{get:()=>k==null?null:M.rnd(a.min+k/a.div),empty:()=>k==null,lock(ok){svg.dataset.lock=1;if(!ok)svg.querySelector('#sol').innerHTML=`<circle cx="${X(a.v)}" cy="${Y}" r="9" fill="var(--ok)"/><text x="${X(a.v)}" y="${Y-22}" text-anchor="middle" font-size="16" font-weight="900" fill="var(--ok)">✓</text>`}}};

/* pla de coordenades */
W.point=function(h,a){const lo=a.min,hi=a.max,n=hi-lo,C=Math.min(40,400/n),o=34,S=n*C+2*o,X=x=>o+(x-lo)*C,Y=y=>o+(hi-y)*C;
 let s=`<svg class="w fig" viewBox="0 0 ${S} ${S}" tabindex="0" aria-label="Quadrícula de coordenades: marca el punt" style="max-height:440px">`;
 for(let i=0;i<=n;i++){s+=`<line x1="${X(lo+i)}" y1="${Y(lo)}" x2="${X(lo+i)}" y2="${Y(hi)}" stroke="var(--line)" stroke-width="1.5"/><line x1="${X(lo)}" y1="${Y(lo+i)}" x2="${X(hi)}" y2="${Y(lo+i)}" stroke="var(--line)" stroke-width="1.5"/>`}
 if(!a.quad||lo===0){const ax=Math.max(lo,Math.min(hi,0));s+=`<line x1="${X(lo)}" y1="${Y(ax)}" x2="${X(hi)}" y2="${Y(ax)}" stroke="currentColor" stroke-width="2.5"/><line x1="${X(ax)}" y1="${Y(lo)}" x2="${X(ax)}" y2="${Y(hi)}" stroke="currentColor" stroke-width="2.5"/>`;
  for(let i=lo;i<=hi;i++){if(i===0&&lo<0)continue;s+=`<text x="${X(i)}" y="${Y(ax)+16}" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">${fmt(i)}</text>`;if(i!==0)s+=`<text x="${X(ax)-8}" y="${Y(i)+4}" text-anchor="end" font-size="12" font-weight="800" fill="currentColor">${fmt(i)}</text>`}}
 if(a.axis){if(a.axis.x!=null)s+=`<line x1="${X(a.axis.x)}" y1="${Y(lo)-10}" x2="${X(a.axis.x)}" y2="${Y(hi)+10}" stroke="var(--c)" stroke-width="4" stroke-dasharray="10 6"/>`;else s+=`<line x1="${X(lo)-10}" y1="${Y(a.axis.y)}" x2="${X(hi)+10}" y2="${Y(a.axis.y)}" stroke="var(--c)" stroke-width="4" stroke-dasharray="10 6"/>`}
 (a.show||[]).forEach(([x,y,l])=>{s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="8" fill="currentColor"/><text x="${X(x)+10}" y="${Y(y)-10}" font-size="18" font-weight="900" fill="currentColor">${l}</text>`});
 s+=`<g id="sol"></g><circle id="mk" r="9" fill="#d23b2a" style="display:none"/></svg><p class="wtip">Fes clic en un encreuament de la quadrícula (o usa les fletxes).</p>`;
 h.innerHTML=s;const svg=h.querySelector('svg');let P=null;
 const set=(x,y)=>{x=Math.max(lo,Math.min(hi,x));y=Math.max(lo,Math.min(hi,y));P={x,y};const m=svg.querySelector('#mk');m.style.display='';m.setAttribute('cx',X(x));m.setAttribute('cy',Y(y))};
 drag(svg,p=>set(Math.round((p.x-o)/C)+lo,hi-Math.round((p.y-o)/C)));
 svg.addEventListener('keydown',e=>{if(svg.dataset.lock)return;const k={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key];if(k){const b=P||{x:Math.max(lo,0),y:Math.max(lo,0)};set(b.x+k[0],b.y+k[1]);e.preventDefault()}});
 return{get:()=>P,empty:()=>!P,lock(ok){svg.dataset.lock=1;if(!ok)svg.querySelector('#sol').innerHTML=`<circle cx="${X(a.x)}" cy="${Y(a.y)}" r="11" fill="none" stroke="var(--ok)" stroke-width="4"/>`;h.querySelector('.wtip').textContent=P?`Has marcat (${fmt(P.x)}, ${fmt(P.y)}).${ok?'':' El correcte és el cercle verd.'}`:''}}};
})();

/* quadrícula per a pintar quadrets: toca (o arrossega) per a pintar o esborrar */
W.paint=function(h,a){const C=a.C||30,o=8;const fx=new Set((a.fix||[]).map(c=>c[0]+','+c[1]));const on=new Set();
 h.innerHTML=`<div class="ans">${M.gridSVG(a,[])}</div><p class="wtip">Toca els quadrets per a pintar-los (torna a tocar per a esborrar). <span class="pcnt"></span></p>`;
 const svg=h.querySelector('svg');svg.classList.add('w');svg.style.touchAction='none';svg.style.cursor='pointer';svg.style.maxWidth='min(520px,100%)';svg.style.width='100%';
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');svg.insertBefore(g,svg.querySelector('line'));
 const draw=()=>{g.innerHTML=[...on].map(k=>{const[x,y]=k.split(',').map(Number);return`<rect x="${o+x*C}" y="${o+y*C}" width="${C}" height="${C}" fill="var(--c)" fill-opacity=".7"/>`}).join('');h.querySelector('.pcnt').textContent=on.size?`Has pintat ${on.size} quadret${on.size>1?'s':''}.`:''};
 const cellAt=e=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;const x=Math.floor(((e.clientX-r.left)/r.width*vb.width-o)/C),y=Math.floor(((e.clientY-r.top)/r.height*vb.height-o)/C);return x>=0&&y>=0&&x<a.nx&&y<a.ny?x+','+y:null};
 let mode=null;svg.addEventListener('pointerdown',e=>{if(svg.dataset.lock)return;const k=cellAt(e);if(!k||fx.has(k))return;mode=on.has(k)?'off':'on';mode==='on'?on.add(k):on.delete(k);draw();try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(!mode||svg.dataset.lock)return;const k=cellAt(e);if(!k||fx.has(k))return;mode==='on'?on.add(k):on.delete(k);draw()});
 const up=()=>mode=null;svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 const row=document.createElement('div');row.className='row';row.innerHTML='<button type="button" class="btn alt sm">Esborra-ho tot</button>';row.firstChild.onclick=()=>{if(!svg.dataset.lock){on.clear();draw()}};h.appendChild(row);
 return{get:()=>[...on].map(k=>k.split(',').map(Number)),empty:()=>!on.size,lock(ok){svg.dataset.lock=1;row.remove();h.querySelector('.ans').classList.add(ok?'ok':'ko')}}};

/* ordenar tocant: toca els elements en l'ordre que demana l'enunciat */
W.order=function(h,a){const pick=[];
 const draw=()=>{h.querySelector('.osrc').innerHTML=a.items.map((t,i)=>`<button type="button" class="ochip" data-i="${i}" ${pick.includes(i)?'disabled':''}>${t}</button>`).join('');
  h.querySelector('.odst').innerHTML=pick.length?pick.map((i,k)=>`<button type="button" class="ochip on" data-k="${k}">${a.items[i]}</button>`).join(`<span class="olt">${a.sep||'&lt;'}</span>`):'<span class="note">Toca’ls en ordre…</span>'};
 h.innerHTML=`<div class="ans ord"><div class="osrc"></div><div class="odst"></div></div><p class="wtip">Toca'ls en ordre. Si t'equivoques, toca un dels de baix per a llevar-lo.</p>`;draw();
 h.querySelector('.osrc').onclick=e=>{const b=e.target.closest('[data-i]');if(!b||h.dataset.lock)return;pick.push(+b.dataset.i);draw()};
 h.querySelector('.odst').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||h.dataset.lock)return;pick.splice(+b.dataset.k,1);draw()};
 return{get:()=>pick.slice(),empty:()=>pick.length<a.items.length,lock(ok){h.dataset.lock=1;h.querySelectorAll('.ochip').forEach(b=>b.disabled=true);h.querySelector('.ans').classList.add(ok?'ok':'ko')}}};
