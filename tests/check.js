// Comprova tots els generadors: no peten, no tenen "undefined"/NaN, la resposta correcta es dona per bona,
// les opcions de test no es repeteixen, i totes les habilitats de unitats.js existeixen.
global.window=global;const fs=require('fs'),path=require('path');const d=path.join(__dirname,'..');
const files=[...fs.readFileSync(path.join(d,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>!['widgets.js','app.js'].includes(f));
for(const f of files)eval(fs.readFileSync(path.join(d,f),'utf8'));
for(const f of['widgets.js','app.js']){try{new Function(fs.readFileSync(path.join(d,f),'utf8'))}catch(e){console.log('ERROR sintaxi '+f+': '+e.message);process.exit(1)}}
const N=+process.env.N||300;let bad=0;const fail=(...a)=>{console.log('ERROR',...a);bad++};
function correct(a){switch(a.t){case'num':return M.fmt(a.v);case'frac':return{n:String(a.n),d:String(a.d)};case'mc':return a.i;case'multi':return a.f.map(f=>M.fmt(f.v));case'txt':return a.v[0];case'angle':return a.v;
 case'rect':{for(let w=1;w<=12;w++)for(let h=1;h<=8;h++)if(a.w!=null?(w===a.w&&h===a.h):((a.area==null||w*h===a.area)&&(a.per==null||2*(w+h)===a.per)))return{w,h};return null}
 case'line':return a.v;case'vf':case'sim':case'sel':case'match':case'nl':case'bars':case'clock':return a.ans;case'point':return{x:a.x,y:a.y};case'order':return a.want.slice();
 case'paint':{if(a.want){const fx=new Set((a.fix||[]).map(c=>c+''));if(a.want.some(c=>fx.has(c+'')||c[0]<0||c[1]<0||c[0]>=a.nx||c[1]>=a.ny))return null;return a.want}
  for(let w=1;w<=a.nx;w++)for(let h=1;h<=a.ny;h++)if(w*h===a.area&&(a.per==null||2*(w+h)===a.per)){const r=[];for(let x=0;x<w;x++)for(let y=0;y<h;y++)r.push([x,y]);return r}
  if(a.per==null&&a.area<=a.nx*a.ny){const r=[];for(let i=0;i<a.area;i++)r.push([i%a.nx,Math.floor(i/a.nx)]);return r}return null}}}
const ids=new Set();
for(const g of M.G){if(ids.has(g.id))fail('id repetit',g.id);ids.add(g.id);
 for(const L of['M','P','E','F','G','H'])for(let s=1;s<=N;s++){let p;try{const R=M.rng(s*7919+L.charCodeAt(0));R.d=1+s%3;p=g.g(R,L)}catch(e){fail(g.id,L,s,e.message);break}
  const str=JSON.stringify(p);if(/undefined|NaN|Infinity|\[object/.test(str)){fail(g.id,L,s,'text estrany',str.slice(0,200));break}
  if(!p.st||!p.st.length){fail(g.id,L,s,'sense passos');break}
  if(p.a.t==='mc'&&(p.a.i<0||new Set(p.a.o).size!==p.a.o.length||p.a.o.length<2)){fail(g.id,L,s,'opcions',p.a.o);break}
  if(p.a.t==='sel'&&(!p.a.ok.length||p.a.ok.length===p.a.o.length)){fail(g.id,L,s,'«marca totes» sense cap correcta (no es pot contestar) o amb totes correctes');break}
  const c=correct(p.a);if(c==null||!M.check(p.a,c)){fail(g.id,L,s,'la resposta correcta no passa',JSON.stringify(p.a));break}}}
for(const L in CURSOS)for(const u of CURSOS[L].u)for(const g0 of u[2]){const g=g0.split("|")[0];if(!ids.has(g))fail("unitats.js:",L,u[0],"no existeix",g)}
for(const w in UNITATS)for(const L of NIVELLS){const U=unitatsDe(L);if(!U.u.length||(L!==NIVELLS[NIVELLS.length-1]&&!U.plus.u.length)||(L!==NIVELLS[0]&&!U.prev.u.length))fail("unitatsDe",w,L)}
// les fitxes congelades (fitxes/v1 = sèrie A, fitxes/v2 = sèrie B) no poden canviar
for(const V of['v1','v2','6e','2eso','3eso','4eso']){const crypto=require('crypto');for(const l of fs.readFileSync(path.join(d,'fitxes',V+'.sha256'),'utf8').trim().split('\n')){const[h,f]=l.split(/\s+/);const got=crypto.createHash('sha256').update(fs.readFileSync(path.join(d,'fitxes',V,f))).digest('hex');if(got!==h){console.log('ERROR fitxes/'+V+'/'+f+' ha canviat: les fitxes impreses ja no eixirien iguals');bad++}}}
// Quinzet: es recalcula cada operació a partir del text; enteres o amb 1-2 decimals; sense negatius ni decimals si no s'activen
{const ev=q=>{const e=q.replace(/(\d+)% de (\d+)/,'($1/100*$2)').replace(/√(\d+)/,'Math.sqrt($1)').replace(/(\d+)²/,'($1**2)').replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/(\d),(\d)/g,'$1.$2');return eval(e)};
 for(const set of Object.keys(QZ.SETS))for(const O of[{},{neg:1,dec:1}])for(const o of['s','r','m','d'])for(let i=0;i<3000;i++){const R=M.rng(i*31+o.charCodeAt(0)+set.length*7).r;const x=QZ.op(o,set,R,O);
  let v;try{v=ev(x.q)}catch(e){fail('quinzet no es pot llegir',set,x.q);break}
  if(Math.abs(v-x.res)>1e-9||x.ans!==QZ.fmt(x.res)||/undefined|NaN/.test(x.q)){fail('quinzet resultat',set,o,x.q,x.res,x.ans);break}
  if(Math.abs(x.res*100-Math.round(x.res*100))>1e-6||Math.abs(x.res)>10000){fail('quinzet massa difícil',set,x.q,x.res);break}
  if(!O.neg&&(x.res<0||/\(−|^−/.test(x.q))){fail('quinzet negatius sense activar',set,x.q);break}
  if(!O.dec&&(!Number.isInteger(x.res)||/\d,\d/.test(x.q))){fail('quinzet decimals sense activar',set,x.q);break}
  if(/(^|[ (−])[01] [×÷]|[×÷] \(?−?[01]\)?$/.test(x.q)){fail('quinzet × o ÷ per 0 o 1',set,x.q);break}
  if(set==='Q'&&(o==='s'&&x.res>20||o==='r'&&+x.q.split(' ')[0]>20||(o==='m'||o==='d')&&x.res>(o==='m'?120:12))){fail('quinzet clàssic massa gran',x.q);break}}
 if(QZ.NIVS.length!==6)fail('quinzet: han de ser 6 nivells')}
// equivalències de resposta (decisions de Jordi 12/12): vegeu equiv.js
{const T=[[{t:'num',v:40},'+40',true],[{t:'num',v:40},'+ 40',true],[{t:'num',v:-40},'+40',false],[{t:'num',v:-40},'−40',true],[{t:'num',v:-40},'—40',true],
 [{t:'num',v:1},'1.000',true],[{t:'num',v:1000},'1.000',false],[{t:'num',v:1000},'+1 000',true],[{t:'num',v:40000},'40\u00a0000',true],[{t:'num',v:3.5},'3.5',true],[{t:'num',v:3.5},'+3,5',true],
 [{t:'num',v:40},'+-40',false],[{t:'num',v:40},'4+0',false],[{t:'num',v:1234.5},'1.234,5',false],
 [{t:'num',v:40,u:'cm'},'40 cm',true],[{t:'num',v:40,u:'cm'},'40cm',true],[{t:'num',v:40,u:'cm'},'40',true],[{t:'num',v:40,u:'cm'},'40 m',false],[{t:'num',v:40,u:'m²'},'40m2',true],[{t:'num',v:40,u:'€'},'40 euros',true],[{t:'num',v:40},'40 cm',false],
 [{t:'num',v:0.75},'3/4',true],[{t:'num',v:0.75},'3 / 4',true],[{t:'num',v:0.7},'3/4',false],
 [{t:'frac',n:3,d:4},{n:'+3',d:'4'},true],[{t:'frac',n:3,d:4},{n:'0,75',d:''},true],[{t:'frac',n:3,d:4},{n:'0.75',d:'1'},true],[{t:'frac',n:3,d:4},{n:'3/4',d:''},true],[{t:'frac',n:3,d:4,irr:1},{n:'6',d:'8'},false],[{t:'frac',n:3,d:4},{n:'0,7',d:''},false],
 [{t:'multi',f:[{v:2},{v:-3}]},['+2','-3'],true],[{t:'multi',f:[{v:2},{v:-3}]},['2','+3'],false],[{t:'txt',v:['XL']},'x l',true],
 [{t:'txt',v:['10:06']},'10.06',true],[{t:'txt',v:['10:06']},'10h06',true],[{t:'txt',v:['10:06']},'10 h 6 min',true],[{t:'txt',v:['10:06']},'10,06',true],[{t:'txt',v:['9:00']},'9h',true],[{t:'txt',v:['10:06']},'10:07',false]];
 for(const[a,v,w]of T)if(M.check(a,v)!==w)fail('equivalència',JSON.stringify(a),JSON.stringify(v),'hauria de ser',w);
 const nt=(a,v,q)=>M.notes(a,v,{q}).join(' ');
 if(!/signe \+/.test(nt({t:'num',v:40},'+40'))||nt({t:'num',v:40},'40'))fail('avís del +');
 if(!M.needUnit({t:'num',v:40,u:'cm'},'40')||M.needUnit({t:'num',v:40,u:'cm'},'40cm')||M.needUnit({t:'num',v:4,u:'anys'},'4')||M.needUnit({t:'num',v:40},'40'))fail('cal demanar la unitat');
 if(!M.check({t:'num',v:20,u:'°C'},'20 graus')||!M.check({t:'num',v:20,u:'°C'},'20°C')||!M.check({t:'num',v:20,u:'%'},'20%'))fail('unitats especials');
 if(!/fracció/.test(nt({t:'frac',n:3,d:4},{n:'0,75',d:''})))fail('avís de fracció');
 // si l'exercici és justament passar de fracció a decimal, copiar la fracció no val
 if(M.check({t:'num',v:0.75},'3/4',{q:'Escriu en decimal: <span class="fr"><span>3</span><span>4</span></span>'}))fail('conversió fracció→decimal copiada');
 if(M.check({t:'frac',n:3,d:4},{n:'0,75',d:''},{q:'Escriu 0,75 en forma de fracció'}))fail('conversió decimal→fracció copiada');
 if(EQ.unitOf('A (cm²)')!=='cm²'||EQ.unitOf('base')!==null||EQ.unitOf('°')!=='°')fail('EQ.unitOf')}
// caselles múltiples (Jordi 15/12): cada casella per separat, avís del + només a la casella bona, solució sense «=:»
{const a={t:'multi',f:[{l:'12 + (+12) =',v:24},{l:'10 % de 80 =',v:8},{l:'(−6)<sup>2</sup> =',v:36}]};
 const r=M.judge(a,['24','102,5','+36']);if(r.ok||r.each.join()!=='true,false,true'||r.notes.length!==1||!/\(−6\)/.test(r.notes[0]))fail('multi per casella',JSON.stringify(r));
 if(M.judge(a,['24','8','+35']).notes.length)fail('avís del + en una resposta errònia');
 if(EQ.numAns('+41',40).notes.length||EQ.fracAns('+3','5',{n:2,d:5}).notes.length)fail('avís del + en una resposta errònia (num/frac)');
 if(/=:/.test(M.show(a)))fail('solució amb «=:»',M.show(a))}
console.log(`${M.G.length} generadors, ${N} casos per nivell: ${bad?bad+' errors':'tot correcte'}`);process.exit(bad?1:0);
