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
function units(UN,who){const U=UN[who];if(!U)return[];return U.u.map(([id,n,gs])=>({id,n,gs,L:U.L,plus:false})).concat(U.plus.u.map(([id,n,gs])=>({id,n,gs,L:U.plus.L,plus:true})),((U.prev||{}).u||[]).map(([id,n,gs])=>({id,n,gs,L:U.prev.L,plus:false,prev:true})))}
const skills=u=>u.ks?u.ks.filter(k=>G[gid(k)]).filter(usable):u.gs.map(g=>g.includes('|')?g:g+'|'+u.L).filter(k=>G[gid(k)]).filter(usable);
// «1:4,3:3» → [{id:'1',n:4},{id:'3',n:3}]; «T2» → les 4 unitats del trimestre amb 3+3+2+2
// durada → nombre de preguntes (sempre 10 punts). Jordi (13/12): exàmens més curts o més llargs.
// Jordi: durada qualitativa (curta, mitjana, llarga); el temps aproximat es calcula amb els exercicis que han eixit.
const DUR=[['Curta',5],['Mitjana',8],['Llarga',10],['Molt llarga',12]];
// minuts aproximats d'un examen (models fets): segons el tipus de resposta, la llargària de l'enunciat i els problemes
function mins(qs){let t=0;for(const x of qs)for(const a of x.ap){const p=a.p,ty=p.a.t,len=String(p.q).replace(/<[^>]*>/g,'').length;
 if(x.kind==='pr')t+=x.d>=3?6:5;else t+=({mc:.6,vf:.6,sel:.9,txt:1,num:1.1,frac:1.2,multi:1.6,match:2,order:1.5,nl:2,bars:2.5,clock:1.5,paint:2.5,angle:2.5,rect:2,line:1.5,point:1.5}[ty]||1.2)+(len>120?.8:len>70?.4:0)}
 return Math.max(5,Math.round(t*1.15/5)*5)}
// estructura per a cada nombre de preguntes: h = preguntes de 0,5; q = valor de la resta (de fàcil a difícil); pr = valor de cada problema
const STR={5:{h:0,q:[2,2,2],pr:2},7:{h:0,q:[1,1.5,1.5,1.5,1.5],pr:1.5},8:{h:2,q:[1.5,1.5,1.5,1.5],pr:1.5},10:{h:2,q:[1,1,1,1,1,1],pr:1.5},12:{h:2,q:[.75,.75,.75,.75,.75,.75,.75,.75],pr:1.5}};
// reparte n preguntes entre unes unitats: almenys una a cada una (si n'hi ha prou) i la resta a l'atzar
function spread(ids,n,seed){const R=M.rng(hash('R'+seed+ids.join('.')));const c=ids.map(()=>0);const o=R.sh(ids.map((x,i)=>i));
 for(let i=0;i<n;i++)c[i<ids.length?o[i]:Math.floor(R.r()*ids.length)]++;return c}
// canvia el nombre total de preguntes mantenint la proporció entre unitats
function scale(cs,n){const tot=cs.reduce((a,b)=>a+b,0)||1;const ex=cs.map(c=>c*n/tot);const r=ex.map(Math.floor);let left=n-r.reduce((a,b)=>a+b,0);
 ex.map((x,i)=>[x-r[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([f,i])=>{if(left>0){r[i]++;left--}});return r}
function parse(t,us,seed,n){t=String(t||'');n=+n||0;
 const rr=t.match(/^R:(.+)$/);if(rr){const base=rr[1].split('.').map(id=>us.find(u=>u.id===id)).filter(Boolean);if(!base.length)return[];const c=spread(base.map(u=>u.id),n||10,seed);return base.map((u,i)=>({u,n:c[i]})).filter(x=>x.n>0)}
 if(n&&!/^T[123]$/.test(t)){const ps=parse(t,us,seed);if(!ps.length)return ps;const c=scale(ps.map(p=>p.n),n);return ps.map((p,i)=>({u:p.u,n:c[i]})).filter(x=>x.n>0)}
 const m=t.match(/^T([123])$/);
 if(m){const i=+m[1]-1;const base=us.filter(u=>!u.plus&&+u.id>=i*4+1&&+u.id<=i*4+4);const R=M.rng(hash('T'+seed));const ns=R.sh([3,3,2,2]).slice(0,base.length);
  if(base.length<4){let r=10-ns.reduce((a,b)=>a+b,0);for(let j=0;r>0;j=(j+1)%ns.length,r--)ns[j]++}
  return base.map((u,j)=>({u,n:ns[j]}))}
 return t.split(',').map(x=>{const[id,n]=x.split(':');const u=us.find(v=>v.id===id);return u&&+n>0?{u,n:Math.min(10,+n)}:null}).filter(Boolean)}
function title(t,parts){if(String(t)==='E'){const u=parts[0]&&parts[0].u;return u&&u.eu?`Errades de la unitat ${u.eu}`:'Les meues errades'}
 const m=String(t).match(/^T([123])$/);if(m){const i=+m[1]-1;return`${['1r','2n','3r'][i]} trimestre (unitats ${i*4+1}-${i*4+4})`}
 if(/^R:/.test(t))return'Mesclat a l\'atzar · '+parts.map(p=>`${p.u.plus?'avançat '+p.u.id.slice(1):p.u.prev?'repàs '+p.u.id.slice(1):'unitat '+p.u.id} (${p.n})`).join(', ');
 if(parts.length===1){const u=parts[0].u;return`${u.plus?'Avançat '+u.id.slice(1):u.prev?'Repàs '+u.id.slice(1):'Unitat '+u.id}: ${u.n}`}
 return'Mesclat · '+parts.map(p=>`${p.u.plus?'avançat '+p.u.id.slice(1):p.u.prev?'repàs '+p.u.id.slice(1):'unitat '+p.u.id} (${p.n})`).join(', ')}
// estructura: quins tipus d'exercici van a cada pregunta i quants punts valen
function plan(parts,seed){const R=M.rng(hash('pla'+seed));const N=parts.reduce((a,p)=>a+p.n,0);
 const P=parts.map(p=>{const ks=skills(p.u);return{only:!!p.u.only,left:p.n,prob:R.sh(ks.filter(k=>PROB.test(k))),curt:R.sh(ks.filter(k=>!PROB.test(k)&&CURT.test(k))),core:R.sh(ks.filter(k=>!PROB.test(k)&&!CURT.test(k))),all:R.sh(ks.filter(k=>!PROB.test(k))),used:new Set(),L:p.u.L}});
 const st=STR[N];const nP=N>=3&&!(P.every(p=>p.only)&&!P.some(p=>p.prob.length))?2:0,nH=st?st.h:N>=10?2:0;
 const take=(p,kinds)=>{for(const f of kinds){const a=p[f].filter(k=>!p.used.has(gid(k)));if(a.length){p.used.add(gid(a[0]));return a[0]}}for(const f of kinds)if(p[f].length)return R.p(p[f]);return null};
 const byLeft=()=>P.map((p,i)=>[p,i]).filter(([p])=>p.left>0).sort((a,b)=>b[0].left-a[0].left||a[1]-b[1]).map(x=>x[0]);
 const out=[];
 // 2 problemes: de temes diferents si es pot (primer els temes amb més preguntes)
 for(let j=0;j<nP;j++){const c=byLeft();const p=c.find(p=>p.prob.length&&!(j&&p===out[0].p&&c.some(q=>q!==p&&q.prob.length)))||c[0];
  let k=take(p,['prob']);if(!k&&p.only)k=take(p,['core','curt','all']);if(!k){const rv=M.G.filter(g=>g.id.startsWith('rv_')).map(g=>g.id+'|'+p.L).filter(usable);k=rv.length?R.p(rv):take(p,['core','curt','all'])}
  p.left--;out.push({k,pt:1.5,d:j?3:2,kind:'pr',p})}
 for(let j=0;j<nH;j++){const p=byLeft()[0];p.left--;out.push({k:take(p,['curt','core','all']),pt:.5,d:1,kind:'h',p})}
 const rest=[];for(const p of P)while(p.left>0){p.left--;rest.push({k:take(p,['core','curt','all']),pt:1,kind:'q',p})}
 const pq=N===10?1:Math.round((10-1.5*nP-.5*nH)/Math.max(1,rest.length)*100)/100;
 // dificultat de les preguntes d'1 punt: de fàcil a difícil (1,1,2,2,2,3 en un examen de 10)
 const D=rest.map((x,i)=>rest.length<2?2:[1,1,2,2,2,3][Math.min(5,Math.floor(i/rest.length*6))]);const rs=R.sh(rest);rs.forEach((x,i)=>{x.pt=pq;x.d=D[i]});
 // exàmens més curts o més llargs: valors fixos que sumen 10
 const qv=st&&(nP?st.q:st.q.concat([st.pr,st.pr]));
 if(st&&nH===st.h&&qv.length===rest.length){out.forEach(x=>{if(x.kind==='pr')x.pt=st.pr});if(!nP)rs.slice(-2).forEach(x=>x.d=3);rs.slice().sort((a,b)=>a.d-b.d).forEach((x,i)=>x.pt=qv[i])}
 return out.filter(x=>x.kind==='h').concat(rs.sort((a,b)=>a.d-b.d),out.filter(x=>x.kind==='pr')).filter(x=>x.k).map(({k,pt,d,kind})=>({k,pt,d,kind}))}
// un model: cada pregunta amb els seus apartats (4 a les d'1 punt, 2 a les de 0,5; menys si l'exercici és llarg o gràfic)
function model(pl,seed,m){return pl.map((x,qi)=>{const sd=a=>hash(`${seed}|${m}|${qi}|${a}`);const p0=gen(x.k,sd(0),x.d);const t=p0.a.t,fig=p0.fig||p0.proto!=null,llarg=String(p0.q).replace(/<[^>]*>/g,'').length>150||/<table|<svg/.test(p0.q);
 let n=x.kind==='pr'?1:BIG.has(t)?1:(SHORT.has(t)&&!fig&&!llarg)?({2:4,1.5:3,1:4,.75:3,.5:2}[x.pt]||(x.pt>=1?4:2)):(x.pt>=1?2:1);
 const ap=[{s:sd(0),p:p0}];for(let a=1;a<n;a++){let s=sd(a),p=gen(x.k,s,x.d);for(let r=0;r<4&&ap.some(o=>o.p.q===p.q);r++){s=sd(a+'r'+r);p=gen(x.k,s,x.d)}ap.push({s,p})}
 return Object.assign({},x,{n,ap,pa:Math.round(x.pt/n*1000)/1000})})}
const LL='abcdefgh',ML='ABCD';
const pts=v=>{const s=String(Math.round(v*100)/100).replace('.',',');return s+(v===1?' punt':' punts')};
// examen de les errades: tipus d'exercici fallats (errades pendents i fallades recents), els més fallats primer
function errKeys(p,only){const c=new Map();const add=(k,w)=>{if(!k||!G[gid(k)]||(only&&!only.has(k)))return;c.set(k,(c.get(k)||0)+w)};
 for(const e of (p&&p.err)||[])add(e.k,2);for(const e of ((p&&p.hx)||[]).slice(-60))add(e.k,1);
 return[...c.entries()].sort((a,b)=>b[1]-a[1]).map(x=>x[0]).filter(usable)}
function errParts(keys,eu,n){keys=(keys||[]).filter(k=>G[gid(k)]).filter(usable);if(!keys.length)return[];
 return[{u:{id:'E',n:'Les meues errades',ks:keys.slice(0,12),L:Lof(keys[0]),only:true,plus:false,eu:eu||''},n:+n||10}]}
window.EXAM={mins,DUR,STR,spread,scale,errKeys,errParts,G,PROB,CURT,units,skills,parse,title,plan,model,gen,hash,pts,LL,ML,
 // llista d'exercicis per a fer-lo en pantalla (cada apartat és una pantalla)
 list(parts,seed){const pl=plan(parts,seed);return model(pl,seed,0).flatMap((q,qi)=>q.ap.map((a,ai)=>({k:q.k,s:a.s,d:q.d,pt:q.pa,qn:qi+1,al:q.n>1?LL[ai]:'',qp:q.pt})))}};
})();
