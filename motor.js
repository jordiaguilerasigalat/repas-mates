// Motor d'exercicis de mates: utilitats, comprovació de respostes i figures.
// Cada generador (M.add) rep un generador aleatori R i el nivell, i torna:
//  {q: enunciat (html), fig: figura svg (opcional), a: resposta, st: [passos de la resolució], u: unitat (opcional)}
// Tipus de resposta (a.t): num, frac, mc, multi, txt, angle (construir), rect (dibuixar en quadrícula), line (recta numèrica), point (pla).
(function(){
// signe menys tipogràfic (−) als textos, encara que el generador escriga un guionet
const MINUS=t=>typeof t==='string'?t.replace(/(^|[\s(\[=×:+·>,;])-(?=\d)/g,'$1−'):t;
const M=window.M={G:[],add(g){const f=g.g;const own=/R\.d\b/.test(f.toString());g.g=function(R,L){const bz0=R.bz;R.bz=own?0:R.d;let p;try{p=f.call(this,R,L)}finally{R.bz=bz0}if(p){p.q=MINUS(p.q);if(p.st)p.st=p.st.map(MINUS);if(p.a&&p.a.t==='mc')p.a.o=p.a.o.map(MINUS);if(p.a&&p.a.t==='multi')p.a.f.forEach(x=>x.l=MINUS(x.l));if(p.a)ROT(p.a)}return p};M.G.push(g)}};
/* «ordena» i «relaciona»: si per atzar ja ixen en l'ordre bo (o cada parella a la mateixa altura), es giren un lloc perquè no siga tocar-los de dalt a baix */
function ROT(a){const id=w=>w.every((x,i)=>x===i);
 if(a.t==='order'&&a.items&&a.items.length>1&&id(a.want)){const n=a.items.length;a.items=a.items.slice(1).concat(a.items[0]);a.want=a.want.map(j=>(j-1+n)%n);if(a.ans)a.ans=a.want.slice()}
 if(a.t==='match'&&a.r&&a.r.length>1&&id(a.want)){const n=a.r.length;a.r=a.r.slice(1).concat(a.r[0]);a.want=a.want.map(j=>(j-1+n)%n);if(a.ans)a.ans=a.want.slice()}}

/* ---------- aleatori amb llavor (per a poder repetir l'exercici fallat) ---------- */
M.rng=function(seed){let a=seed>>>0;
 const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 // dificultat «real» per a generadors que no la tracten ells mateixos: amb R.bz=1 els rangs amplis (6 valors o més) tiren a la part baixa, amb R.bz=3 a la part alta
 const R={r,i:(x,y)=>{if(R.bz&&R.bz!==2&&y-x>=5){const w=y-x;if(R.bz===1)y=x+Math.floor(w*.55);else x=x+Math.ceil(w*.45)}return x+Math.floor(r()*(y-x+1))},p:a=>a[Math.floor(r()*a.length)],
  sh:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
  d:2,ch:p=>r()<p,ni:(x,y)=>{let v;do v=R.i(x,y);while(v===0);return v}};
 return R};

/* ---------- nombres ---------- */
const rnd=v=>Math.round(v*1e9)/1e9;M.rnd=(v,d)=>typeof d==="number"&&d>=0&&d<=9?rnd(Math.round(v*10**d)/10**d):rnd(v);
M.fmt=function(n,dec){n=rnd(n);if(dec!=null)n=Number(n.toFixed(dec));
 const neg=n<0;n=Math.abs(n);let s=dec!=null?n.toFixed(dec):String(n);
 if(s.includes('e'))s=n.toFixed(10).replace(/0+$/,'').replace(/\.$/,'');
 let [i,d]=s.split('.');if(i.length>=5)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');  // milers amb espai (mai amb punt): 1000, 40 000
 return(neg?'−':'')+i+(d?','+d:'')};
M.sg=n=>n<0?'('+M.fmt(n)+')':M.fmt(n);            // enter entre parèntesis si és negatiu
M.sgn=n=>n<0?'−'+M.fmt(-n):'+'+M.fmt(n);           // amb signe sempre
M.parse=function(s){s=String(s).trim().replace(/\s/g,'').replace(/[−–]/g,'-').replace(/'/g,'');
 if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'');
 s=s.replace(',','.');if(!/^-?(\d+\.?\d*|\.\d+)$/.test(s))return NaN;return parseFloat(s)};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
M.gcd=gcd;M.lcm=lcm;
M.divs=n=>{const r=[];for(let i=1;i<=n;i++)if(n%i===0)r.push(i);return r};
M.prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
M.factor=n=>{const f=[];for(let p=2;n>1;p++){let e=0;while(n%p===0){n/=p;e++}if(e)f.push([p,e])}return f};
M.fstr=n=>M.factor(n).map(([p,e])=>e>1?`${p}<sup>${e}</sup>`:p).join(' · ');
M.F=(n,d)=>{if(d===1)return M.fmt(n);const num=typeof n==='number'&&typeof d==='number',neg=num&&n*d<0,ab=x=>typeof x==='number'?Math.abs(x):x;return `${neg?'−':''}<span class="fr"><span>${ab(n)}</span><span>${ab(d)}</span></span>`};
M.cp=(R,a0,a1,b0,b1)=>{let a,b,k=0;do{a=R.i(a0,a1);b=R.i(b0,b1)}while(gcd(a,b)!==1&&++k<50);return[a,b]};  // fracció irreductible a l'atzar
M.simp=(n,d)=>{const g=gcd(n,d)||1;let a=n/g,b=d/g;if(b<0){a=-a;b=-b}return[a,b]};
M.romans=n=>{const t=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
 const parts=[];for(const[v,s]of t)while(n>=v){parts.push([v,s]);n-=v}return parts};

/* ---------- opcions de test ---------- */
// una opció errònia pot ser [valor, per què és un error típic]: si l'alumne la tria, la web li ho explica
M.mc=function(R,ok,wrong){const seen=new Set([String(ok)]);const w=[],wy={};
 for(const x of wrong){const v=Array.isArray(x)?x[0]:x,s=String(v);if(!seen.has(s)){seen.add(s);w.push(s);if(Array.isArray(x)&&x[1])wy[s]=x[1]}}
 const o=R.sh([String(ok),...w.slice(0,3)]);const r={t:'mc',o,i:o.indexOf(String(ok))};const why={};o.forEach((x,j)=>{if(wy[x])why[j]=wy[x]});if(Object.keys(why).length)r.why=why;return r};
M.yn=(R,ok)=>({t:'mc',o:['Sí','No'],i:ok?0:1});

/* ---------- comprovació ---------- */
const near=(a,b,t)=>Math.abs(a-b)<=(t||1e-9);
M.check=function(a,inp){
 switch(a.t){
 case 'num':{const v=M.parse(inp);return !isNaN(v)&&near(v,a.v,a.tol)}
 case 'frac':{const n=M.parse(inp.n),d=M.parse(inp.d);if(isNaN(n)||isNaN(d)||!d)return false;
  if(a.irr&&gcd(n,d)!==1)return false;return n*a.d===a.n*d}
 case 'mc':return inp===a.i;
 case 'multi':{const v=inp.map(M.parse);if(v.some(isNaN))return false;
  if(a.any){const want=a.f.map(f=>f.v).sort((x,y)=>x-y),got=v.slice().sort((x,y)=>x-y);return want.every((w,i)=>near(w,got[i],a.tol))}
  return a.f.every((f,i)=>near(v[i],f.v,f.tol||a.tol))}
 case 'txt':{const n=s=>String(s).trim().toUpperCase().replace(/\s+/g,'');return a.v.some(x=>n(x)===n(inp))}
 case 'angle':return inp!=null&&Math.abs(inp-a.v)<=(a.tol||3);
 case 'rect':{if(!inp)return false;const{w,h}=inp;
  if(a.w!=null)return(w===a.w&&h===a.h)||(w===a.h&&h===a.w);
  return(a.area==null||w*h===a.area)&&(a.per==null||2*(w+h)===a.per)}
 case 'line':return inp!=null&&near(inp,a.v,1e-6);
 case 'point':return inp!=null&&inp.x===a.x&&inp.y===a.y;
 }return false};
M.show=function(a){
 switch(a.t){
 case 'num':return M.fmt(a.v)+(a.u?' '+a.u:'');
 case 'frac':return M.F(a.n,a.d);
 case 'mc':return a.o[a.i];
 case 'multi':return a.f.map(f=>(f.l?f.l+': ':'')+M.fmt(f.v)).join(' · ');
 case 'txt':return a.v[0];
 case 'angle':return M.fmt(a.v)+'°';
 case 'rect':return a.w!=null?`${a.w} × ${a.h}`:a.sol;
 case 'line':return a.lab||M.fmt(a.v);
 case 'point':return `(${M.fmt(a.x)}, ${M.fmt(a.y)})`;
 }return ''};

/* ---------- figures (SVG) ---------- */
const C='var(--c)';
M.svg=(w,h,inner,cls)=>`<svg class="fig ${cls||''}" viewBox="0 0 ${w} ${h}" role="img">${inner}</svg>`;
M.txt=(x,y,s,o)=>`<text x="${x}" y="${y}" text-anchor="${(o&&o.a)||'middle'}" dominant-baseline="middle" font-size="${(o&&o.fs)||15}" font-weight="${(o&&o.fw)||800}" fill="${(o&&o.f)||'currentColor'}">${s}</text>`;
// fracció en pastís
M.pie=function(k,n,r){r=r||70;const cx=r+6,cy=r+6;let s='';
 for(let i=0;i<n;i++){const a0=-Math.PI/2+i*2*Math.PI/n,a1=a0+2*Math.PI/n;
  const p=(a)=>`${(cx+r*Math.cos(a)).toFixed(2)},${(cy+r*Math.sin(a)).toFixed(2)}`;
  s+=n===1?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i<k?C:'var(--paper)'}" stroke="currentColor" stroke-width="2"/>`:
  `<path d="M${cx},${cy} L${p(a0)} A${r},${r} 0 ${n<=2?0:0},1 ${p(a1)} Z" fill="${i<k?C:'var(--paper)'}" stroke="currentColor" stroke-width="2"/>`}
 return M.svg(2*r+12,2*r+12,s,'sm')};
// fracció en barra
M.barF=function(k,n){const w=Math.min(360,n*40),cw=w/n;let s='';
 for(let i=0;i<n;i++)s+=`<rect x="${4+i*cw}" y="4" width="${cw}" height="44" fill="${i<k?C:'var(--paper)'}" stroke="currentColor" stroke-width="2"/>`;
 return M.svg(w+8,52,s,'sm')};
// gràfic de barres
M.bars=function(labels,vals,o){o=o||{};const max=Math.max(...vals),step=o.step||(max>40?10:max>20?5:2),top=Math.ceil(max/step)*step;
 const W=Math.max(300,labels.length*70+60),H=230,x0=44,y0=190,h=160,bw=(W-x0-20)/labels.length;let s='';
 for(let v=0;v<=top;v+=step){const y=y0-v/top*h;s+=`<line x1="${x0}" x2="${W-10}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1.5"/>`+M.txt(x0-8,y,v,{a:'end',fs:13,fw:700})}
 labels.forEach((l,i)=>{const bh=vals[i]/top*h,x=x0+i*bw+bw*.18;
  s+=`<rect x="${x}" y="${y0-bh}" width="${bw*.64}" height="${bh}" rx="4" fill="${C}"/>`+M.txt(x+bw*.32,y0+18,l,{fs:13})});
 s+=`<line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y0-h-6}" stroke="currentColor" stroke-width="2"/><line x1="${x0}" x2="${W-10}" y1="${y0}" y2="${y0}" stroke="currentColor" stroke-width="2"/>`;
 return M.svg(W,H,s)};
// gràfic lineal
M.lineG=function(labels,vals,o){o=o||{};const max=Math.max(...vals),step=o.step||(max>40?10:5),top=Math.ceil(max/step)*step;
 const W=Math.max(320,labels.length*60+60),H=230,x0=44,y0=190,h=160,bw=(W-x0-30)/(labels.length-1);let s='';
 for(let v=0;v<=top;v+=step){const y=y0-v/top*h;s+=`<line x1="${x0}" x2="${W-10}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1.5"/>`+M.txt(x0-8,y,v,{a:'end',fs:13,fw:700})}
 const pts=vals.map((v,i)=>[x0+10+i*bw,y0-v/top*h]);
 s+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${C}" stroke-width="3"/>`;
 pts.forEach((p,i)=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${C}"/>`+M.txt(p[0],y0+18,labels[i],{fs:13})});
 s+=`<line x1="${x0}" x2="${x0}" y1="${y0}" y2="${y0-h-6}" stroke="currentColor" stroke-width="2"/><line x1="${x0}" x2="${W-10}" y1="${y0}" y2="${y0}" stroke="currentColor" stroke-width="2"/>`;
 return M.svg(W,H,s)};
// gràfic de sectors (valors en fracció del total)
M.sectors=function(labels,vals){const tot=vals.reduce((a,b)=>a+b,0),r=80,cx=90,cy=90;let a=-Math.PI/2,s='';
 const cols=['var(--c)','#f4b400','#2e8b3a','#d23b2a','#7a3fd6','#888'];
 vals.forEach((v,i)=>{const a1=a+v/tot*2*Math.PI,lg=a1-a>Math.PI?1:0;
  s+=`<path d="M${cx},${cy} L${cx+r*Math.cos(a)},${cy+r*Math.sin(a)} A${r},${r} 0 ${lg},1 ${cx+r*Math.cos(a1)},${cy+r*Math.sin(a1)} Z" fill="${cols[i]}" stroke="var(--paper)" stroke-width="2"/>`;
  s+=`<rect x="196" y="${20+i*28}" width="18" height="18" rx="4" fill="${cols[i]}"/>`+M.txt(222,29+i*28,labels[i],{a:'start',fs:14});a=a1});
 return M.svg(330,190,s)};
// polígon amb etiquetes als costats. pts en unitats; esc: px per unitat
M.poly=function(pts,labs,o){o=o||{};const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 const mnx=Math.min(...xs),mny=Math.min(...ys),sc=o.sc||Math.min(260/(Math.max(...xs)-mnx||1),170/(Math.max(...ys)-mny||1)),pad=40;
 const P=pts.map(([x,y])=>[pad+(x-mnx)*sc,pad+(y-mny)*sc]);const W=pad*2+(Math.max(...xs)-mnx)*sc,H=pad*2+(Math.max(...ys)-mny)*sc;
 const cx=P.reduce((a,p)=>a+p[0],0)/P.length,cy=P.reduce((a,p)=>a+p[1],0)/P.length;
 let s=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="${o.fill||'var(--soft)'}" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
 (labs||[]).forEach((l,i)=>{if(l==null||l==='')return;const a=P[i],b=P[(i+1)%P.length];let mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
  const dx=mx-cx,dy=my-cy,d=Math.hypot(dx,dy)||1;mx+=dx/d*18;my+=dy/d*16;s+=M.txt(mx,my,l)});
 if(o.extra)s+=o.extra(P,sc,pad,mnx,mny);
 return M.svg(W,H,s)};
// angle dibuixat (graus), amb arc
M.angleFig=function(deg,o){o=o||{};const cx=o.cx||150,cy=o.cy||150,r=120,rot=o.rot||0;const a0=-rot*Math.PI/180,a1=-(rot+deg)*Math.PI/180;
 const p=(a,rr)=>[cx+rr*Math.cos(a),cy+rr*Math.sin(a)];const [x0,y0]=p(a0,r),[x1,y1]=p(a1,r),[ax0,ay0]=p(a0,32),[ax1,ay1]=p(a1,32);
 let s=`<line x1="${cx}" y1="${cy}" x2="${x0}" y2="${y0}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${x1}" y2="${y1}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
 s+=deg===90?`<path d="M${cx+22},${cy} L${cx+22},${cy-22} L${cx},${cy-22}" fill="none" stroke="${C}" stroke-width="2.5"/>`:`<path d="M${ax0},${ay0} A32,32 0 ${deg>180?1:0},0 ${ax1},${ay1}" fill="none" stroke="${C}" stroke-width="3"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/>`;
 return M.svg(300,deg>180?300:170,s)};
})();

/* ---------- operacions en vertical (per a les explicacions) ---------- */
(function(){const css='font-family:ui-monospace,Menlo,Consolas,monospace;font-size:20px;font-weight:700;border-collapse:collapse;margin:6px 0;line-height:1.25';
 const cell=(c,st)=>`<td style="padding:0 3px;text-align:center;min-width:.9em;${st||''}">${c===' '?'':c}</td>`;
 const row=(str,n,st,pre)=>{str=String(str);const pad=' '.repeat(Math.max(0,n-str.length))+str;return`<tr>${pre?cell(pre,st):cell('',st)}${[...pad].map(c=>cell(c,st)).join('')}</tr>`};
 /* multiplicació: a × b amb els productes parcials desplaçats */
 M.vmul=(a,b)=>{const A=String(a),B=String(b),bs=B.split('').reverse(),pp=bs.map((d,i)=>String(a*+d)+' '.repeat(i));const res=String(a*b);
  const n=Math.max(A.length,B.length,res.length,...pp.map(p=>p.length));const ln='border-top:2px solid currentColor';
  let h=`<table class="vop" style="${css}">`+row(A,n)+row(B,n,'','×');
  if(bs.length>1){pp.forEach((p,i)=>{h+=row(p,n,i===0?ln:'',i===pp.length-1?'+':'')});h+=row(res,n,ln)}else h+=row(res,n,ln);
  return h+'</table>'};
 /* divisió a la manera de casa: dividend | divisor, quocient davall, residus parcials */
 M.vdiv=(D,d)=>{const s=String(D);let i=0,cur=0;while(i<s.length&&(cur=cur*10+ +s[i])<d&&i<s.length-1)i++;
  let q='';const rows=[];let end=i+1;
  while(true){const qd=Math.floor(cur/d),r=cur-qd*d;q+=qd;
   if(end<s.length){const t=String(r)+s[end];rows.push({t,end:end+1});cur=+t;end++}else{rows.push({t:String(r),end});break}}
  q=String(+q);const n=s.length,w=Math.max(String(d).length,q.length);
  const L=(t,e)=>{const c=Array(n).fill(' ');const st=e-t.length;[...t].forEach((ch,k)=>{if(st+k>=0)c[st+k]=ch});return c.map(x=>cell(x)).join('')};
  const R=(t,st)=>`<td style="padding:0 6px;text-align:left;${st}" colspan="1">${t}</td>`;
  let h=`<table class="vop" style="${css}"><tr>${L(s,n)}${R(d,'border-left:2px solid currentColor;border-bottom:2px solid currentColor')}</tr>`;
  rows.forEach((r,k)=>{h+=`<tr>${L(r.t,r.end)}${k===0?R(q,'color:var(--c,#1f5fbf)'):'<td></td>'}</tr>`});
  return h+'</table>'};
})();

/* ---------- quadrícula per a pintar (simetries, translacions, àrees) ---------- */
M.perim=cells=>{const s=new Set(cells.map(c=>c[0]+','+c[1]));let p=0;for(const[x,y]of cells)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(!s.has((x+dx)+','+(y+dy)))p++;return p};
M.gridSVG=(a,cells,col)=>{const C=a.C||30,o=8,W=a.nx*C+2*o,H=a.ny*C+2*o;let s='';
 for(const[x,y]of a.fix||[])s+=`<rect x="${o+x*C}" y="${o+y*C}" width="${C}" height="${C}" fill="#9aa6b8"/>`;
 for(const[x,y]of cells||[])s+=`<rect x="${o+x*C}" y="${o+y*C}" width="${C}" height="${C}" fill="${col||'var(--c,#1f5fbf)'}" fill-opacity=".75"/>`;
 for(let x=0;x<=a.nx;x++)s+=`<line x1="${o+x*C}" y1="${o}" x2="${o+x*C}" y2="${o+a.ny*C}" stroke="#c9d3e3" stroke-width="1.2"/>`;
 for(let y=0;y<=a.ny;y++)s+=`<line x1="${o}" y1="${o+y*C}" x2="${o+a.nx*C}" y2="${o+y*C}" stroke="#c9d3e3" stroke-width="1.2"/>`;
 if(a.ax&&a.ax.v!=null)s+=`<line x1="${o+a.ax.v*C}" y1="${o-6}" x2="${o+a.ax.v*C}" y2="${o+a.ny*C+6}" stroke="#d23b2a" stroke-width="3" stroke-dasharray="8 5"/>`;
 if(a.ax&&a.ax.h!=null)s+=`<line x1="${o-6}" y1="${o+a.ax.h*C}" x2="${o+a.nx*C+6}" y2="${o+a.ax.h*C}" stroke="#d23b2a" stroke-width="3" stroke-dasharray="8 5"/>`;
 if(a.pt)s+=`<circle cx="${o+a.pt[0]*C}" cy="${o+a.pt[1]*C}" r="6" fill="#d23b2a" stroke="#fff" stroke-width="2"/>`;
 return`<svg class="fig gsol" viewBox="0 0 ${W} ${H}" style="max-width:min(${Math.min(W,420)}px,100%)">${s}</svg>`};
(function(){const ck=M.check,sh=M.show;
 M.check=function(a,inp){if(a.t==='order')return Array.isArray(inp)&&inp.length===a.want.length&&inp.every((x,i)=>x===a.want[i]);if(a.t!=='paint')return ck(a,inp);if(!inp)return false;
  if(a.want){const k=c=>c[0]+','+c[1];const w=new Set(a.want.map(k));return inp.length===w.size&&inp.every(c=>w.has(k(c)))}
  return inp.length===a.area&&(a.per==null||M.perim(inp)===a.per)};
 M.show=function(a){if(a.t==='order')return a.want.map(i=>a.items[i]).join(' '+(a.sep||'&lt;')+' ');if(a.t!=='paint')return sh(a);return a.want?M.gridSVG(a,a.want,'#1a8a3a'):a.sol||`${a.area} quadrets`}})();
