// Exàmens (12/12): 10 preguntes = 10 punts (2 de 0,5 + 6 d'1 + 2 problemes d'1,5), apartats que sumen el valor de la pregunta,
// cada model amb la mateixa estructura, i res de simuladors (no es poden imprimir).
global.window=global;const fs=require('fs'),path=require('path');const d=path.join(__dirname,'..');
const files=[...fs.readFileSync(path.join(d,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>!['widgets.js','app.js','seguiment.js','quinzet.js'].includes(f));
for(const f of files)eval(fs.readFileSync(path.join(d,f),'utf8'));
let bad=0;const fail=(...a)=>{if(bad<20)console.log('ERROR',...a);bad++};
for(const who of Object.keys(UNITATS)){const us=EXAM.units(UNITATS,who);
 const specs=us.map(u=>u.id+':10').concat(['T1','T2','T3',us.slice(0,3).map((u,i)=>u.id+':'+[4,3,3][i]).join(',')]);
 for(const t of specs)for(let s=1;s<=25;s++){const parts=EXAM.parse(t,us,s);if(!parts.length){fail('sense temes',who,t);break}
  const pl=EXAM.plan(parts,s);const tot=pl.reduce((a,x)=>a+x.pt,0);
  if(pl.length!==10||Math.abs(tot-10)>1e-9||pl.filter(x=>x.kind==='pr'&&x.pt===1.5).length!==2||pl.filter(x=>x.pt===.5).length!==2){fail('estructura',who,t,s,pl.map(x=>x.pt).join(' '));break}
  const ms=[0,1,2,3].map(m=>EXAM.model(pl,s,m));
  for(const q of ms){if(Math.abs(q.reduce((a,x)=>a+x.pa*x.n,0)-10)>.01)fail('apartats no sumen 10',who,t,s);
   for(const x of q){if(x.kind==='pr'&&x.n!==1)fail('problema amb apartats',who,t,x.k);for(const a of x.ap)if(a.p.a.t==='sim')fail('simulador en examen',x.k)}}
  if(ms[0].map(x=>x.k).join()!==ms[1].map(x=>x.k).join())fail('models amb estructura diferent',who,t)
  const L=EXAM.list(parts,s);if(Math.abs(L.reduce((a,x)=>a+x.pt,0)-10)>.01)fail('examen en pantalla no suma 10',who,t)}}
console.log(`exàmens: ${bad?bad+' errors':'tot correcte'}`);process.exit(bad?1:0);
