// Respostes equivalents: què es dona per bo encara que no s'haja escrit exactament com la solució.
// Decisions de Jordi (12/12):
//  - els espais no compten mai (40 000 = 40000, «40 cm» = «40cm»);
//  - punt i coma són sempre decimals (els milers no porten punt): 3.5 = 3,5;
//  - «+40» = 40, amb l'avís que el + no cal;
//  - fracció escrita en decimal (o al revés): bé, amb l'avís de com s'havia d'expressar
//    (llevat que l'exercici siga justament passar d'una forma a l'altra);
//  - hores en qualsevol format: 10:06, 10.06, 10,06, 10h06, 10 h 6 min…;
//  - unitats: «40 cm» bé; una altra unitat, malament. A la web, si falta la unitat no es corregix: li la demana per a continuar.
//    A les fitxes (A/B i de classe) la unitat ja està impresa al costat de la casella, així que «40» compta bé.
// Funciona amb el motor de la web (motor.js) i amb els motors congelats de les fitxes (fitxes/vX/motor.js), sense tocar-los.
// classe.html només usa window.EQ.
(function(){
const EQ=window.EQ={};
const near=(x,v,t)=>Math.abs(x-v)<=(t||1e-9);
EQ.PLUS='El signe + no cal posar-lo: +40 i 40 són el mateix nombre.';
// neteja: sense espais, signes menys unificats, + de davant fora
EQ.clean=s=>String(s==null?'':s).replace(/\s+/g,'').replace(/[−–—]/g,'-').replace(/'/g,'').replace(/^\+(?=[\d.,])/,'');
EQ.plus=v=>typeof v==='string'?/^\s*\+\s*[\d.,]/.test(v):Array.isArray(v)?v.some(EQ.plus):!!v&&typeof v==='object'&&Object.values(v).some(EQ.plus);
// número: coma o punt decimal (un de sols)
EQ.num=s=>{s=EQ.clean(s);if(/[.,].*[.,]/.test(s))return NaN;s=s.replace(',','.');return/^-?(\d+\.?\d*|\.\d+)$/.test(s)?parseFloat(s):NaN};
// fracció escrita en una casella: 3/4, -3/4
EQ.frac=s=>{const m=EQ.clean(s).match(/^(-?\d+)\/(-?\d+)$/);return m&&+m[2]?{n:+m[1],d:+m[2],v:m[1]/m[2]}:null};
// unitats: forma normalitzada i sinònims
const SYN={'€':'eur','euro':'eur','euros':'eur','eur':'eur','°':'deg','º':'deg','grau':'deg','graus':'deg','%':'pct','percent':'pct','perc':'pct',
 'min':'min','minut':'min','minuts':'min','m\'':'min','h':'h','hora':'h','hores':'h','s':'s','seg':'s','segon':'s','segons':'s',
 '°c':'degc','ºc':'degc','graus°c':'degc','grausc':'degc','l':'l','litre':'l','litres':'l','ml':'ml','cl':'cl','dl':'dl','kl':'kl','hl':'hl','dal':'dal'};
EQ.unit=u=>{u=String(u||'').replace(/<[^>]*>/g,'').toLowerCase().replace(/\s+/g,'').replace(/\.$/,'').replace(/\^?2|²/g,'²').replace(/\^?3|³/g,'³');return SYN[u]||u};
EQ.sameUnit=(u,w)=>{u=EQ.unit(u);w=EQ.unit(w);return u===w||(w==='degc'&&u==='deg')};
// cal demanar la unitat? (número sense unitat quan l'exercici en té una de mesura)
EQ.needUnit=(s,unit)=>{if(!unit||!EQ.unitOf(unit)||EQ.frac(s))return false;const r=EQ.split(s);return!isNaN(r.v)&&!r.u};
// unitat esperada a partir d'una etiqueta («cm», «A (cm²)», «°»); null si l'etiqueta no és una unitat
EQ.unitOf=l=>{if(!l)return null;l=String(l).replace(/<[^>]*>/g,'').trim();const m=l.match(/\(([^)]+)\)\s*$/);if(m)l=m[1];
 return/^(°C|ºC|°|º|€|%|graus?|min|minuts|h|hores|s|segons|[kdcm]?[mgl]|[hd]a?[mgl]|[kdcmh]?m[²³]|t|L|mL|cL|dL)$/i.test(l.replace(/\s/g,''))?l:null};
// separa número i unitat: {v, u:'' | text}
EQ.split=s=>{const c=EQ.clean(s);const m=c.match(/^(-?(?:\d+[.,]?\d*|[.,]\d+))(.*)$/);if(!m)return{v:NaN,u:''};return{v:EQ.num(m[1]),u:m[2]}};
// hores → minuts del dia (null si no ho sembla)
EQ.hora=s=>{s=String(s==null?'':s).toLowerCase().replace(/\s+/g,'');
 const m=s.match(/^(\d{1,2})(?:h(?:ores?)?|[:.,'])?(?:i)?(\d{1,2})?(?:min(?:uts?)?|m|')?h?$/);if(!m)return null;
 const h=+m[1],mi=m[2]==null?0:+m[2];return h<24&&mi<60?h*60+mi:null};
EQ.isHora=s=>/^\d{1,2}:\d{2}$/.test(String(s).trim());
// fraccions i decimals que apareixen a l'enunciat (per a saber si l'exercici és passar d'una forma a l'altra)
const qFracs=q=>{q=String(q||'');const r=[];for(const m of q.matchAll(/<span class="fr"><span>(\d+)<\/span><span>(\d+)<\/span><\/span>|(\d+)\s*\/\s*(\d+)/g)){const n=+(m[1]||m[3]),d=+(m[2]||m[4]);if(d)r.push(n/d)}return r};
const qDecs=q=>[...String(q||'').replace(/<[^>]*>/g,' ').matchAll(/\d+,\d+/g)].map(m=>+m[0].replace(',','.'));
EQ.conv=(val,q,toFrac)=>(toFrac?qDecs(q):qFracs(q)).some(x=>near(x,val,1e-9));
const fmt=x=>window.M&&M.fmt?M.fmt(x):String(x).replace('.',',');

// Corregix un número escrit (casella de número). Torna {ok, notes:[]}; ok=null si no és un número.
// want: valor; tol; unit: unitat esperada (o null); q: enunciat
// L'avís del + només ix si la resposta és correcta (Jordi 15/12: mai si està malament per altre motiu)
EQ.numAns=(s,want,o)=>{o=o||{};const notes=[];const pl=()=>{if(EQ.plus(s))notes.unshift(EQ.PLUS)};
 let{v,u}=EQ.split(s);
 if(isNaN(v)||(u&&/^\//.test(u))){const f=EQ.frac(s);if(!f)return{ok:null,notes:[]};
  if(!near(f.v,want,o.tol||1e-9))return{ok:false,notes:[]};
  if(EQ.conv(want,o.q,false))return{ok:false,notes:['El valor és el mateix, però ací cal escriure-ho com a '+(Number.isInteger(want)?'nombre':'nombre decimal')+': '+fmt(want)+'.']};
  notes.push('Està bé, però cal expressar-ho com a '+(Number.isInteger(want)?'nombre':'nombre decimal')+': '+fmt(want)+'.');pl();return{ok:true,notes}}
 if(u){if(!o.unit)return{ok:null,notes:[]};
  if(!EQ.sameUnit(u,o.unit))return{ok:false,notes:near(v,want,o.tol)?['El número és correcte, però la unitat no: és '+o.unit+'.']:[]}}
 const ok=near(v,want,o.tol);if(ok)pl();
 return{ok,notes}};
// Corregix una fracció escrita en dos caselles (o en una: «3/4», o un decimal al numerador).
EQ.fracAns=(n,d,a,o)=>{const r=fracAns0(n,d,a,o);if(r.ok&&EQ.plus([n,d]))r.notes.unshift(EQ.PLUS);return r};
const fracAns0=(n,d,a,o)=>{o=o||{};const notes=[];
 const want=a.n/a.d;let N,D;
 const f=EQ.frac(n);if(f&&(!String(d).trim()||EQ.num(d)===1)){N=f.n;D=f.d}else{N=EQ.num(n);D=String(d).trim()?EQ.num(d):1}
 if(isNaN(N)||isNaN(D)||!D)return{ok:false,notes:[]};
 if(Number.isInteger(N)&&Number.isInteger(D)&&String(d).trim()){if(a.irr&&window.M&&M.gcd(N,D)!==1)return{ok:false,notes:[]};return{ok:near(N*a.d,a.n*D),notes}}
 // decimal (o enter sense denominador)
 if(!near(N/D,want))return{ok:false,notes:[]};
 const sol=a.d===1?String(a.n):a.n+'/'+a.d;
 if(EQ.conv(want,o.q,true))return{ok:false,notes:['El valor és el mateix, però ací cal escriure-ho com a fracció: '+sol+'.']};
 notes.push('Està bé, però cal expressar-ho com a fracció: '+sol+'.');return{ok:true,notes}};

// Segona oportunitat (Jordi 15/12): a tot arreu menys als exàmens. La primera vegada que està malament, el que és correcte
// queda en verd i bloquejat i el que no ho és, en roig, sense solució ni explicació. Si l'encerta a la segona, compta mig punt.
EQ.SEG='El que està en roig no és correcte. Tens una segona oportunitat: revisa-ho i torna-ho a provar.';
EQ.SEG1='No és correcte. Tens una segona oportunitat: revisa-ho i torna-ho a provar.';
// té sentit la segona oportunitat? No quan només hi ha dues opcions (vertader/fals, sí/no...): la segona seria regalada.
EQ.retryOK=h=>!(h&&h.querySelector('.opt')&&h.querySelectorAll('.opt').length<=2);
// marca el widget per al segon intent. v = el que ha contestat la primera vegada.
EQ.retry=function(h,a,v,p){
 if(a&&a.t==='multi'&&!a.any){let r=null;try{r=M.judge(a,v,p)}catch(e){}
  h.querySelectorAll('.ans input').forEach((i,j)=>{if(r&&r.each&&r.each[j]){i.disabled=true;i.classList.add('iok')}else i.classList.add('iko')})}
 else if(a&&a.t==='mc'&&v!=null&&typeof v!=='object'){const b=h.querySelector(`.opt[data-o="${v}"]`);if(b){b.classList.remove('pick');b.classList.add('ko');b.disabled=true}}
 else{const t=h.querySelector('.ans')||h.querySelector('svg.w')||h;t.classList.add('w2ko')}
 if(!h._w2){h._w2=1;const clr=e=>{const i=e.target&&e.target.closest&&e.target.closest('input');if(i)i.classList.remove('iko');
   if(!(a&&a.t==='multi'))h.querySelectorAll('.w2ko').forEach(x=>x.classList.remove('w2ko'))};
  h.addEventListener('input',clr);h.addEventListener('pointerdown',clr);h.addEventListener('keydown',clr)}};
if(typeof document!=='undefined'&&!document.getElementById('w2style')){const st=document.createElement('style');st.id='w2style';
 st.textContent='input.iok{border-color:#2e9e5b!important;background:#e6f5ec!important}input.iko{border-color:#c62828!important;background:#fdecec!important}'
  +'.w2ko input.n,.w2ko input{border-color:#c62828!important;background:#fdecec!important}svg.w2ko,.w2ko svg.w,.w2ko .odst,.w2ko .opts{outline:3px solid #c62828;outline-offset:2px;border-radius:10px}'
  +'.opt.ko[disabled]{opacity:.7}.seg2{background:#fff3e0;border:2px solid #e8a33d;color:#7a4a00;border-radius:12px;padding:8px 12px;font-weight:800;margin:8px 0 0}';
 (document.head||document.documentElement).appendChild(st)}

if(!window.M)return;
// a partir d'ací, motor de la web o de les fitxes
M.parse=s=>EQ.split(s).u?NaN:EQ.split(s).v;   // número sense unitat
M.plus=EQ.plus;M.PLUS=EQ.PLUS;
// milers sense punt també a les fitxes congelades (els seus motors encara escriuen 40.000)
{const f0=M.fmt;M.fmt=function(n,dec){return f0(n,dec).replace(/\d{1,3}(?:\.\d{3})+(?![\d])/g,x=>{x=x.replace(/\./g,'');return x.length>=5?x.replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0'):x})}}
const unitOf=(a,p)=>a.u||(p&&p.u)||null;
// etiqueta d'una casella sense el «=» final («10 % de 80 =» → «10 % de 80»)
const mlab=l=>String(l).replace(/\s*=\s*$/,'');
// solució de les caselles múltiples: «12 + (+12) = 24», no «12 + (+12) =: 24»
{const s0=M.show;M.show=function(a){if(a&&a.t==='multi')return a.f.map(f=>f.l?mlab(f.l)+(/=\s*$/.test(f.l)?' = ':': ')+M.fmt(f.v):M.fmt(f.v)).join(' · ');return s0(a)}}
// caselles múltiples (activitat flaix...): avís que només compta si totes estan bé, i cada casella en verd o roig en corregir
if(window.W&&W.multi){const m0=W.multi;W.multi=function(h,a,p,sub){const w=m0.apply(this,arguments);
  if(a.f.length>1){const t=document.createElement('p');t.className='mtip';t.style.cssText='font-size:13px;font-weight:800;color:#8a5a00;margin:6px 0 0';
   t.textContent='Compta com a bé només si totes les caselles estan bé.';h.querySelector('.ans').after(t)}
  const l0=w.lock;w.lock=function(ok){l0.apply(this,arguments);let r=null;try{r=M.judge(a,w.get(),p)}catch(e){}
   const is=h.querySelectorAll('.ans input');if(r&&r.each)is.forEach((i,j)=>i.classList.add(r.each[j]?'iok':'iko'))};
  return w};
 if(window.document&&!document.getElementById('mstyle')){const st=document.createElement('style');st.id='mstyle';
  st.textContent='.ans.mf input.iok{border-color:#2e9e5b!important;background:#e6f5ec!important}.ans.mf input.iko{border-color:#c62828!important;background:#fdecec!important}';
  (document.head||document.documentElement).appendChild(st)}}
// M.judge: {ok, notes} amb els avisos; M.check continua tornant només sí/no
M.judge=function(a,v,p){const q=p&&p.q;
 try{switch(a&&a.t){
 case'num':{const r=EQ.numAns(v,a.v,{tol:a.tol,unit:unitOf(a,p),q});return{ok:!!r.ok,notes:r.notes,bad:r.ok===null}}
 case'multi':{const rs=v.map((x,i)=>EQ.numAns(x,a.f[i].v,{tol:a.f[i].tol||a.tol,unit:a.f[i].u||null,q}));
  if(rs.some(r=>r.ok===null))return{ok:false,notes:[],bad:true};
  if(a.any){const nums=v.map(x=>{const f=EQ.frac(x);return f?f.v:EQ.split(x).v});const want=a.f.map(f=>f.v).sort((x,y)=>x-y),got=nums.slice().sort((x,y)=>x-y);
   const ok=want.every((w,i)=>near(w,got[i],a.tol));return{ok,notes:ok&&EQ.plus(v)?[EQ.PLUS]:[]}}
  const lab=i=>a.f.length>1&&a.f[i].l?'<b>'+mlab(a.f[i].l)+'</b>: ':'';
  return{ok:rs.every(r=>r.ok),each:rs.map(r=>!!r.ok),notes:rs.flatMap((r,i)=>r.notes.map(t=>lab(i)+t))}}
 case'frac':{const r=EQ.fracAns(v.n,v.d,a,{q});return r}
 case'txt':{const ok=a.v.some(x=>EQ.isHora(x)?EQ.hora(x)!=null&&EQ.hora(x)===EQ.hora(v):String(x).toUpperCase().replace(/\s+/g,'')===String(v).toUpperCase().replace(/\s+/g,''));return{ok,notes:[]}}
 }}catch(e){}
 return null};
const c0=M.check;
M.check=function(a,v,p){const r=M.judge(a,v,p);return r?r.ok:c0(a,v)};
M.notes=(a,v,p)=>{const r=M.judge(a,v,p);return r?r.notes:(EQ.plus(v)?[EQ.PLUS]:[])};
M.needUnit=(a,v,p)=>!!a&&a.t==='num'&&EQ.needUnit(v,unitOf(a,p));
M.badInput=(a,v,p)=>{const r=M.judge(a,v,p);return!!(r&&r.bad)};
})();
