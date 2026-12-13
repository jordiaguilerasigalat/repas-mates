// Tipus de resposta nous (3a auditoria): vf (vertader/fals amb correcció), sel (marca totes les correctes),
// match (relaciona parelles), nl (situa nombres a la recta), bars (fes el gràfic de barres), clock (posa l'hora).
// Cada tipus porta a.ans (una resposta correcta) per als tests.
(function(){const W=window.W||{};const fmt=M.fmt;
const inp=(lab)=>`<input class="n" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="${String(lab||'Resposta').replace(/<[^>]*>/g,'').replace(/"/g,'')}">`;
const pt=(svg,e)=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};
function drag(svg,fn,end){let on=false;svg.addEventListener('pointerdown',e=>{if(svg.dataset.lock)return;on=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}fn(pt(svg,e),true);e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(on&&!svg.dataset.lock)fn(pt(svg,e),false)});const off=()=>{if(on&&end)end();on=false};svg.addEventListener('pointerup',off);svg.addEventListener('pointercancel',off)}
const strip=s=>String(s).replace(/<[^>]*>/g,'');

/* ---------- vertader o fals (si és fals, escriu el valor correcte) ---------- */
W.vf=function(h,a,p,submit){const u=a.u||p.u||'';
 h.innerHTML=`<div class="opts vf">${['Vertader','Fals'].map((x,j)=>`<button type="button" class="opt" data-o="${j}"><b>${j+1}</b><span>${x}</span></button>`).join('')}</div>`+
  (a.fix?`<div class="ans vfx" hidden><label class="vfl">Si és fals, escriu el valor correcte:</label> ${inp('Valor correcte')}${u?`<span class="u">${u}</span>`:''}</div>`:'');
 let c=null;const fx=h.querySelector('.vfx'),i=fx&&fx.querySelector('input');
 const kp=v=>h.querySelectorAll('.kp,.kptg').forEach(e=>e.style.display=v?'':'none');setTimeout(()=>kp(false),0);
 h.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(h.dataset.lock)return;c=+b.dataset.o;h.querySelectorAll('.opt').forEach(x=>x.classList.toggle('pick',x===b));
  if(c===1&&fx){fx.hidden=false;kp(true);if(!matchMedia('(pointer:coarse)').matches)i.focus()}else{if(fx)fx.hidden=true;kp(false);submit()}});
 return{get:()=>({c,v:i?i.value:''}),empty:()=>c==null||(c===1&&!!i&&!i.value.trim()),
  lock(ok){h.dataset.lock=1;h.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===a.i)b.classList.add('ok');else if(j===c)b.classList.add('ko')});if(i){i.disabled=true;fx.classList.add(ok?'ok':'ko')}}}};

/* ---------- marca totes les correctes ---------- */
W.sel=function(h,a){h.innerHTML=`<p class="note" style="margin:0 0 6px">Pot haver-hi més d'una resposta correcta. Marca-les totes.</p><div class="opts sel">${a.o.map((x,j)=>`<button type="button" class="opt" data-o="${j}" aria-pressed="false"><b class="bx">☐</b><span>${x}</span></button>`).join('')}</div>`;
 const on=new Set();h.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(h.dataset.lock)return;const j=+b.dataset.o;on.has(j)?on.delete(j):on.add(j);b.classList.toggle('pick',on.has(j));b.setAttribute('aria-pressed',on.has(j));b.querySelector('.bx').textContent=on.has(j)?'☑':'☐'});
 return{get:()=>[...on].sort((x,y)=>x-y),empty:()=>!on.size,lock(){h.dataset.lock=1;h.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;const good=a.ok.includes(j);if(good)b.classList.add('ok');else if(on.has(j))b.classList.add('ko')})}}};

/* ---------- relaciona parelles ---------- */
const PC=['#1f5fbf','#c2410c','#1d8a4e','#7a3fb8','#b8860b','#0f7f86'];
W.match=function(h,a){const n=a.l.length,pair=Array(n).fill(null);let selL=null;
 h.innerHTML=`<p class="note" style="margin:0 0 6px">Toca un element de l'esquerra i després la seua parella de la dreta.</p><div class="mt"><div class="mtc">${a.l.map((x,j)=>`<button type="button" class="ochip" data-l="${j}">${x}</button>`).join('')}</div><div class="mtc">${a.r.map((x,j)=>`<button type="button" class="ochip" data-r="${j}">${x}</button>`).join('')}</div></div>`;
 const draw=()=>{h.querySelectorAll('[data-l]').forEach(b=>{const j=+b.dataset.l;b.classList.toggle('on',selL===j);b.style.boxShadow=pair[j]!=null?`inset 0 0 0 3px ${PC[j%PC.length]}`:'';b.dataset.n=pair[j]!=null?j+1:''});
  h.querySelectorAll('[data-r]').forEach(b=>{const r=+b.dataset.r,j=pair.indexOf(r);b.style.boxShadow=j>=0?`inset 0 0 0 3px ${PC[j%PC.length]}`:''})};
 h.querySelector('.mt').onclick=e=>{if(h.dataset.lock)return;const b=e.target.closest('button');if(!b)return;
  if(b.dataset.l!=null){selL=+b.dataset.l;if(pair[selL]!=null){pair[selL]=null}}else if(selL!=null){const r=+b.dataset.r;const o=pair.indexOf(r);if(o>=0)pair[o]=null;pair[selL]=r;selL=pair.indexOf(null)>=0?pair.indexOf(null):null}draw()};
 draw();
 return{get:()=>pair.slice(),empty:()=>pair.some(x=>x==null),lock(ok){h.dataset.lock=1;h.querySelectorAll('.ochip').forEach(b=>b.disabled=true);h.querySelectorAll('[data-l]').forEach(b=>{const j=+b.dataset.l;b.classList.add(pair[j]===a.want[j]?'okc':'koc')})}}};

/* ---------- situa nombres a la recta ---------- */
W.nl=function(h,a){const W0=40,W1=620,Y=80,n=Math.round((a.max-a.min)*a.div),X=k=>W0+k/n*(W1-W0);const pos=a.items.map(()=>null);let cur=0;
 let s=`<div class="opts nlc">${a.items.map((it,j)=>`<button type="button" class="opt" data-c="${j}"><span>${it.l}</span></button>`).join('')}</div><svg class="w fig" viewBox="0 0 660 130" tabindex="0" aria-label="Recta numèrica"><line x1="${W0-20}" y1="${Y}" x2="${W1+20}" y2="${Y}" stroke="currentColor" stroke-width="3"/>`;
 for(let k=0;k<=n;k++){const ent=k%a.div===0;s+=`<line x1="${X(k)}" y1="${Y-(ent?14:8)}" x2="${X(k)}" y2="${Y+(ent?14:8)}" stroke="currentColor" stroke-width="${ent?3:1.6}"/>`;if(ent)s+=`<text x="${X(k)}" y="${Y+36}" text-anchor="middle" font-size="18" font-weight="900" fill="currentColor">${fmt(a.min+k/a.div)}</text>`}
 s+=`<g id="mks"></g><g id="sol"></g></svg><p class="wtip">Tria un nombre de dalt i toca (o arrossega) on va en la recta.</p>`;h.innerHTML=s;const svg=h.querySelector('svg');
 const draw=()=>{h.querySelectorAll('[data-c]').forEach(b=>{const j=+b.dataset.c;b.classList.toggle('pick',j===cur);b.classList.toggle('placed',pos[j]!=null)});
  svg.querySelector('#mks').innerHTML=pos.map((k,j)=>k==null?'':`<g transform="translate(${X(k)},${Y})"><path d="M0,-12 L-9,-26 L9,-26 Z" fill="${PC[j%PC.length]}"/><text y="${-32-(j%2)*18}" text-anchor="middle" font-size="15" font-weight="900" fill="${PC[j%PC.length]}">${strip(a.items[j].t||a.items[j].l)}</text></g>`).join('')};
 h.querySelector('.nlc').onclick=e=>{const b=e.target.closest('[data-c]');if(!b||h.dataset.lock)return;cur=+b.dataset.c;draw()};
 drag(svg,(p)=>{if(cur==null)return;pos[cur]=Math.max(0,Math.min(n,Math.round((p.x-W0)/(W1-W0)*n)));draw()},()=>{const nx=pos.findIndex(x=>x==null);if(nx>=0)cur=nx;draw()});
 draw();
 return{get:()=>pos.map(k=>k==null?null:M.rnd(a.min+k/a.div)),empty:()=>pos.some(x=>x==null),lock(ok){svg.dataset.lock=1;h.dataset.lock=1;h.querySelectorAll('[data-c]').forEach(b=>b.disabled=true);
  if(!ok)svg.querySelector('#sol').innerHTML=a.items.map((it)=>{const k=Math.round((it.v-a.min)*a.div);return`<circle cx="${X(k)}" cy="${Y}" r="7" fill="var(--ok)"/><text x="${X(k)}" y="${Y+58}" text-anchor="middle" font-size="14" font-weight="900" fill="var(--ok)">${strip(it.t||it.l)}</text>`}).join('')}}};

/* ---------- fes el gràfic de barres ---------- */
W.bars=function(h,a){const cw=Math.min(90,520/a.cats.length),o=50,H=220,top=20,X0=o+10,sc=H/a.max,v=a.cats.map(()=>0);
 const Wd=X0+cw*a.cats.length+20;let s=`<svg class="w fig" viewBox="0 0 ${Wd} ${H+top+50}" style="max-width:min(${Wd}px,100%)" aria-label="Gràfic de barres: arrossega cada barra">`;
 for(let y=0;y<=a.max;y+=a.step){const yy=top+H-y*sc;s+=`<line x1="${o}" y1="${yy}" x2="${Wd-10}" y2="${yy}" stroke="#dfe3ee"/><text x="${o-6}" y="${yy}" text-anchor="end" dominant-baseline="middle" font-size="13" fill="currentColor">${y}</text>`}
 s+=`<line x1="${o}" y1="${top}" x2="${o}" y2="${top+H}" stroke="currentColor" stroke-width="2"/><line x1="${o}" y1="${top+H}" x2="${Wd-10}" y2="${top+H}" stroke="currentColor" stroke-width="2"/>`;
 a.cats.forEach((c,j)=>{s+=`<rect class="bar" data-j="${j}" x="${X0+j*cw+cw*.15}" width="${cw*.7}" y="${top+H}" height="0" fill="${PC[j%PC.length]}" fill-opacity=".8"/><text x="${X0+j*cw+cw/2}" y="${top+H+20}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">${c}</text><text class="bv" data-j="${j}" x="${X0+j*cw+cw/2}" y="${top+H-6}" text-anchor="middle" font-size="13" font-weight="900" fill="currentColor"></text>`});
 s+=`<g id="sol"></g></svg><p class="wtip">Arrossega amunt o avall dins de cada columna fins a l'altura correcta.</p>`;h.innerHTML=s;const svg=h.querySelector('svg');let col=null;
 const draw=()=>v.forEach((x,j)=>{const r=svg.querySelector(`rect[data-j="${j}"]`),t=svg.querySelector(`.bv[data-j="${j}"]`);r.setAttribute('y',top+H-x*sc);r.setAttribute('height',x*sc);t.setAttribute('y',top+H-x*sc-6);t.textContent=x?x:''});
 drag(svg,(p,start)=>{if(start)col=Math.floor((p.x-X0)/cw);if(col==null||col<0||col>=v.length)return;v[col]=Math.max(0,Math.min(a.max,Math.round((top+H-p.y)/sc/a.step)*a.step));draw()},()=>col=null);
 return{get:()=>v.slice(),empty:()=>v.every(x=>x===0),lock(ok){svg.dataset.lock=1;if(!ok)svg.querySelector('#sol').innerHTML=a.want.map((x,j)=>`<line x1="${X0+j*cw+cw*.1}" x2="${X0+j*cw+cw*.9}" y1="${top+H-x*sc}" y2="${top+H-x*sc}" stroke="var(--ok)" stroke-width="4"/>`).join('')}}};

/* ---------- posa l'hora en el rellotge ---------- */
function clockFace(r,cx,cy){let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#1d2033" stroke-width="4"/>`;
 for(let k=0;k<60;k++){const an=k*6*Math.PI/180,l=k%5?5:12;s+=`<line x1="${cx+Math.sin(an)*r*.94}" y1="${cy-Math.cos(an)*r*.94}" x2="${cx+Math.sin(an)*(r*.94-l)}" y2="${cy-Math.cos(an)*(r*.94-l)}" stroke="#1d2033" stroke-width="${k%5?1:3}"/>`}
 for(let k=1;k<=12;k++){const an=k*30*Math.PI/180;s+=`<text x="${cx+Math.sin(an)*r*.72}" y="${cy-Math.cos(an)*r*.72}" text-anchor="middle" dominant-baseline="central" font-size="${r*.17}" font-weight="900" fill="#1d2033">${k}</text>`}return s}
const hand=(cx,cy,deg,L,w,col,id)=>{const an=deg*Math.PI/180;return`<line ${id?`id="${id}"`:''} x1="${cx}" y1="${cy}" x2="${cx+Math.sin(an)*L}" y2="${cy-Math.cos(an)*L}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`};
M.clockSVG=(h,m,sz=200)=>{const r=sz/2-6,c=sz/2;return`<svg class="fig" viewBox="0 0 ${sz} ${sz}" style="max-width:min(${sz}px,100%)" role="img" aria-label="Rellotge">${clockFace(r,c,c)}${hand(c,c,(h%12)*30+m/2,r*.5,7,'#1d2033')}${hand(c,c,m*6,r*.8,4,'#1f5fbf')}<circle cx="${c}" cy="${c}" r="6" fill="#1d2033"/></svg>`};
W.clock=function(h,a){const S=240,r=S/2-8,c=S/2;let hh=0,mm=0,which='m',touched=false;
 h.innerHTML=`<div class="row" style="gap:6px;margin-bottom:6px"><button type="button" class="btn alt sm" data-hand="h">Agulla curta (hores)</button><button type="button" class="btn alt sm" data-hand="m">Agulla llarga (minuts)</button></div><svg class="w fig" viewBox="0 0 ${S} ${S}" style="max-width:min(${S}px,100%)" aria-label="Rellotge: mou les agulles">${clockFace(r,c,c)}<g id="hd"></g><circle cx="${c}" cy="${c}" r="7" fill="#1d2033"/></svg><p class="wtip">Tria una agulla i toca o arrossega sobre el rellotge.</p>`;
 const svg=h.querySelector('svg');const draw=()=>{svg.querySelector('#hd').innerHTML=hand(c,c,hh*30+mm/2,r*.5,8,which==='h'?'#c2410c':'#1d2033')+hand(c,c,mm*6,r*.8,5,which==='m'?'#c2410c':'#1f5fbf');h.querySelectorAll('[data-hand]').forEach(b=>b.classList.toggle('on',b.dataset.hand===which))};
 h.querySelector('.row').onclick=e=>{const b=e.target.closest("[data-hand]");if(b&&!svg.dataset.lock){which=b.dataset.hand;draw()}};
 drag(svg,p=>{touched=true;let deg=Math.atan2(p.x-c,-(p.y-c))*180/Math.PI;if(deg<0)deg+=360;if(which==='m')mm=Math.round(deg/30)*5%60;else hh=Math.round((deg-mm/2)/30+12)%12;draw()});draw();
 return{get:()=>({h:hh,m:mm}),empty:()=>!touched,lock(){svg.dataset.lock=1}}};

/* ---------- comprovació, solució i resposta donada ---------- */
const ck=M.check,sh=M.show;const near=(x,v,t)=>Math.abs(x-v)<=(t||1e-9);
M.check=function(a,v){switch(a.t){
 case'vf':if(!v||v.c!==a.i)return false;if(a.i===1&&a.fix){if(window.EQ){const r=EQ.numAns(v.v,a.fix.v,{tol:a.fix.tol,unit:a.u||null});if(r.ok!=null)return r.ok}const x=M.parse(v.v);return!isNaN(x)&&near(x,a.fix.v,a.fix.tol)}return true;
 case'sel':return Array.isArray(v)&&v.length===a.ok.length&&a.ok.slice().sort((x,y)=>x-y).every((x,i)=>x===v[i]);
 case'match':return Array.isArray(v)&&v.every((x,i)=>x===a.want[i]);
 case'nl':return Array.isArray(v)&&v.every((x,i)=>x!=null&&near(x,a.items[i].v,1e-6));
 case'bars':return Array.isArray(v)&&v.every((x,i)=>x===a.want[i]);
 case'clock':return!!v&&v.m===a.m&&v.h===a.h%12;
 default:return ck(a,v)}};
const two=n=>String(n).padStart(2,'0');
M.show=function(a){switch(a.t){
 case'vf':return a.i===0?'Vertader':'Fals'+(a.fix?` (el valor correcte és ${fmt(a.fix.v)}${a.u?' '+a.u:''})`:'');
 case'sel':return a.ok.map(i=>a.o[i]).join(' · ');
 case'match':return a.l.map((x,i)=>`${x} ↔ ${a.r[a.want[i]]}`).join('; ');
 case'nl':return a.items.map(it=>`${it.l} → ${fmt(it.v)}`).join('; ');
 case'bars':return a.cats.map((c,i)=>`${c}: ${a.want[i]}`).join(' · ');
 case'clock':return`${a.h%12||12}:${two(a.m)}`;
 default:return sh(a)}};
M.given=function(a,v){try{switch(a.t){
 case'vf':return v.c===0?'Vertader':'Fals'+(v.v?' → '+v.v:'');
 case'sel':return v.map(i=>strip(a.o[i])).join(' · ');
 case'match':return a.l.map((x,i)=>`${strip(x)} ↔ ${v[i]==null?'?':strip(a.r[v[i]])}`).join('; ');
 case'nl':return v.map((x,i)=>`${strip(a.items[i].l)} → ${x==null?'?':fmt(x)}`).join('; ');
 case'bars':return v.join(' · ');
 case'clock':return`${v.h||12}:${two(v.m)}`}}catch(e){}return null};
})();
