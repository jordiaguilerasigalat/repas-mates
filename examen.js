// Exàmens (web i paper). Regla de Jordi (12/12): 10 preguntes = 10 punts:
//   2 preguntes de 0,5 punts (2 apartats), 6 preguntes d'1 punt (apartats a, b, c, d) i 2 problemes d'1,5 punts.
// Un examen es definix per la llista de temes amb el nombre de preguntes de cada un (t=1:10, t=1:4,3:3,5:3, t=T1)
// i una llavor (s). Cada model (A, B, C, D) té la mateixa estructura amb nombres diferents.
(function(){
const G={};M.G.forEach(g=>G[g.id]=g);
const PROB=/^(pr_|pg_|rv_|i_)/,CURT=/^(vf_|te_|fl_|s_|m_|nl_|b_|x_|n_ordtoca|f_ordtoca|f_pinta|g_pinta|g_compta)/;
const SHORT=new Set(['num','frac','mc','multi','txt','vf','sel']),BIG=new Set(['paint','bars','nl','clock','rect','line','point','angle','match','order']);
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const gid=k=>k.split('|')[0],Lof=k=>k.split('|')[1];
const gen=(k,s,d)=>{const R=M.rng(s);R.d=d;return G[gid(k)].g(R,Lof(k))};
const okType={};const usable=k=>{if(!(k in okType)){try{okType[k]=gen(k,12345,2).a.t!=='sim'}catch(e){okType[k]=false}}return okType[k]};
// totes les unitats d'un alumne (curs i avançat)
function units(UN,who){const U=UN[who];if(!U)return[];return U.u.map(([id,n,gs])=>({id,n,gs,L:U.L,plus:false})).concat(U.plus.u.map(([id,n,gs])=>({id,n,gs,L:U.plus.L,plus:true})))}
const skills=u=>u.gs.filter(g=>G[g]).map(g=>g+'|'+u.L).filter(usable);
// «1:4,3:3» → [{id:'1',n:4},{id:'3',n:3}]; «T2» → les 4 unitats del trimestre amb 3+3+2+2
function parse(t,us,seed){t=String(t||'');const m=t.match(/^T([123])$/);
 if(m){const i=+m[1]-1;const base=us.filter(u=>!u.plus&&+u.id>=i*4+1&&+u.id<=i*4+4);const R=M.rng(hash('T'+seed));const ns=R.sh([3,3,2,2]).slice(0,base.length);
  if(base.length<4){let r=10-ns.reduce((a,b)=>a+b,0);for(let j=0;r>0;j=(j+1)%ns.length,r--)ns[j]++}
  return base.map((u,j)=>({u,n:ns[j]}))}
 return t.split(',').map(x=>{const[id,n]=x.split(':');const u=us.find(v=>v.id===id);return u&&+n>0?{u,n:Math.min(10,+n)}:null}).filter(Boolean)}
function title(t,parts){const m=String(t).match(/^T([123])$/);if(m){const i=+m[1]-1;return`${['1r','2n','3r'][i]} trimestre (unitats ${i*4+1}-${i*4+4})`}
 if(parts.length===1){const u=parts[0].u;return`${u.plus?'Avançat':'Unitat'} ${u.id}: ${u.n}`}
 return'Mesclat · '+parts.map(p=>`${p.u.plus?'avançat ':'unitat '}${p.u.id} (${p.n})`).join(', ')}
// estructura: quins tipus d'exercici van a cada pregunta i quants punts valen
function plan(parts,seed){const R=M.rng(hash('pla'+seed));const N=parts.reduce((a,p)=>a+p.n,0);
 const P=parts.map(p=>{const ks=skills(p.u);return{left:p.n,prob:R.sh(ks.filter(k=>PROB.test(k))),curt:R.sh(ks.filter(k=>!PROB.test(k)&&CURT.test(k))),core:R.sh(ks.filter(k=>!PROB.test(k)&&!CURT.test(k))),all:R.sh(ks.filter(k=>!PROB.test(k))),used:new Set(),L:p.u.L}});
 const nP=N>=3?2:0,nH=N>=10?2:0;
 const take=(p,kinds)=>{for(const f of kinds){const a=p[f].filter(k=>!p.used.has(gid(k)));if(a.length){p.used.add(gid(a[0]));return a[0]}}for(const f of kinds)if(p[f].length)return R.p(p[f]);return null};
 const byLeft=()=>P.map((p,i)=>[p,i]).filter(([p])=>p.left>0).sort((a,b)=>b[0].left-a[0].left||a[1]-b[1]).map(x=>x[0]);
 const out=[];
 // 2 problemes: de temes diferents si es pot (primer els temes amb més preguntes)
 for(let j=0;j<nP;j++){const c=byLeft();const p=c.find(p=>p.prob.length&&!(j&&p===out[0].p&&c.some(q=>q!==p&&q.prob.length)))||c[0];
  let k=take(p,['prob']);if(!k){const rv=M.G.filter(g=>g.id.startsWith('rv_')).map(g=>g.id+'|'+p.L).filter(usable);k=rv.length?R.p(rv):take(p,['core','curt','all'])}
  p.left--;out.push({k,pt:1.5,d:j?3:2,kind:'pr',p})}
 for(let j=0;j<nH;j++){const p=byLeft()[0];p.left--;out.push({k:take(p,['curt','core','all']),pt:.5,d:1,kind:'h',p})}
 const rest=[];for(const p of P)while(p.left>0){p.left--;rest.push({k:take(p,['core','curt','all']),pt:1,kind:'q',p})}
 const pq=N===10?1:Math.round((10-1.5*nP-.5*nH)/Math.max(1,rest.length)*100)/100;
 // dificultat de les preguntes d'1 punt: de fàcil a difícil (1,1,2,2,2,3 en un examen de 10)
 const D=rest.map((x,i)=>rest.length<2?2:[1,1,2,2,2,3][Math.min(5,Math.floor(i/rest.length*6))]);const rs=R.sh(rest);rs.forEach((x,i)=>{x.pt=pq;x.d=D[i]});
 return out.filter(x=>x.kind==='h').concat(rs.sort((a,b)=>a.d-b.d),out.filter(x=>x.kind==='pr')).filter(x=>x.k).map(({k,pt,d,kind})=>({k,pt,d,kind}))}
// un model: cada pregunta amb els seus apartats (4 a les d'1 punt, 2 a les de 0,5; menys si l'exercici és llarg o gràfic)
function model(pl,seed,m){return pl.map((x,qi)=>{const sd=a=>hash(`${seed}|${m}|${qi}|${a}`);const p0=gen(x.k,sd(0),x.d);const t=p0.a.t,fig=p0.fig||p0.proto!=null,llarg=String(p0.q).replace(/<[^>]*>/g,'').length>150||/<table|<svg/.test(p0.q);
 let n=x.kind==='pr'?1:BIG.has(t)?1:(SHORT.has(t)&&!fig&&!llarg)?(x.pt>=1?4:2):(x.pt>=1?2:1);
 const ap=[{s:sd(0),p:p0}];for(let a=1;a<n;a++){let s=sd(a),p=gen(x.k,s,x.d);for(let r=0;r<4&&ap.some(o=>o.p.q===p.q);r++){s=sd(a+'r'+r);p=gen(x.k,s,x.d)}ap.push({s,p})}
 return Object.assign({},x,{n,ap,pa:Math.round(x.pt/n*1000)/1000})})}
const LL='abcdefgh',ML='ABCD';
const pts=v=>{const s=String(Math.round(v*100)/100).replace('.',',');return s+(v===1?' punt':' punts')};
window.EXAM={G,PROB,CURT,units,skills,parse,title,plan,model,gen,hash,pts,LL,ML,
 // llista d'exercicis per a fer-lo en pantalla (cada apartat és una pantalla)
 list(parts,seed){const pl=plan(parts,seed);return model(pl,seed,0).flatMap((q,qi)=>q.ap.map((a,ai)=>({k:q.k,s:a.s,d:q.d,pt:q.pa,qn:qi+1,al:q.n>1?LL[ai]:'',qp:q.pt})))}};
})();
