// Proves de contingut (auditoria 11/12):
//  1) els «vertader o fals» de càlcul diuen la veritat (es recalculen a part);
//  2) no apareixen formes no valencianes ni errades d'apostrofació conegudes, ni a la web ni a les fitxes de classe;
//  3) les respostes numèriques no tenen decimals infinits (p. ex. 25,581395349).
global.window=global;const fs=require('fs'),path=require('path');const d=path.join(__dirname,'..');
const files=[...fs.readFileSync(path.join(d,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>!['widgets.js','app.js','seguiment.js','visites.js'].includes(f));
for(const f of files)eval(fs.readFileSync(path.join(d,f),'utf8'));
const N=+process.env.N||150;let bad=0;const seen={};const fail=(...a)=>{const k=a.slice(0,3).join(' ');seen[k]=(seen[k]||0)+1;if(seen[k]<=2)console.log('ERROR',...a);bad++};
const txt=s=>String(s||'').replace(/<span class="fr"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g,'($1/$2)').replace(/<sup>(\d+)<\/sup>/g,'**$1').replace(/<\/?[a-zA-Z][^>]*>/g,'').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&nbsp;/g,' ');
const js=e=>e.replace(/(\d)[\u00a0 ](?=\d{3}\b)/g,"$1").replace(/(\d)\.(?=\d{3}\b)/g,'$1').replace(/−/g,'-').replace(/[×·]/g,'*').replace(/(\d) ?: ?(?=[\d(−-])/g,'$1/').replace(/(\d),(\d)/g,'$1.$2').replace(/\[/g,'(').replace(/\]/g,')');
const NOVAL=[/\b(avui|aquests?|aquesta|aquelles?|vuit|divuit|dinou|disset|nois?|noies?|petit[ae]?s?|sortir)\b/i,/\b[Dd]ivideix|\b[Rr]eparteix|\b[Rr]edueix|\b[Ss]erveix|\b[Pp]refereix|\b[Dd]óna\b/,
 /\bde (agost|abril|octubre|octàgon|enneàgon|hexàgon|heptàgon|iogurts?|ous)\b/,/\b[Ee]l (incentre|ortocentre)\b/,/\ba les 1\b/,/\bles milers\b/,/\b1 (boles|blaves|roges|verdes|trossos|zeros|llocs)\b/,/\b(?:[Ee]n|d'en) (?:Pau|Marc|Jaume|Biel|Joan|Hugo|Lluís)\b/,/milers? d'euros/];
const lang=(t,where)=>{for(const r of NOVAL){const m=t.match(r);if(m){fail('llengua',where,JSON.stringify(m[0]),t.slice(0,90));return}}};
for(const g of M.G)for(const L of['M','P','E','F','G','H'])for(let s=1;s<=N;s++){const R=M.rng(s*104729+L.charCodeAt(0));R.d=1+s%3;let p;try{p=g.g(R,L)}catch(e){continue}
 const all=[p.q,...(p.st||[]),...((p.a&&p.a.o)||[]),...((p.a&&p.a.f)||[]).map(f=>f.l)].map(txt).join(' | ');lang(all,g.id);
 if(p.a&&p.a.t==='num'&&Math.abs(p.a.v*1e6-Math.round(p.a.v*1e6))>1e-4)fail('decimals infinits',g.id,L,p.a.v);
 if(p.a&&p.a.t==='vf'){const q=txt(p.q).replace(/^Vertader o fals\??/,'').trim().replace(/\.$/,'');const m=q.match(/^([−\d\s.,+×·:()\[\]\-*]+?)\s*(=|>|<)\s*([−\d\s.,+×·:()\[\]\-*]+)$/);
  if(m&&!/[a-z]/i.test(q)){let l,r;try{l=eval(js(m[1]));r=eval(js(m[3]))}catch(e){continue}if(typeof l!=='number'||typeof r!=='number')continue;
   const tru=m[2]==='='?Math.abs(l-r)<1e-9:m[2]==='>'?l>r:l<r;const said=p.a.ans.c===0;if(tru!==said)fail('V/F incorrecte',g.id,L,q,'diu',said?'vertader':'fals')}}}
// fitxes de classe
const fc=path.join(d,'fitxes-classe');if(fs.existsSync(fc))for(const dir of fs.readdirSync(fc)){const f=path.join(fc,dir,'data.js');if(!fs.existsSync(f))continue;global.window={};eval(fs.readFileSync(f,'utf8'));const D=window.FCDATA;
 for(const fx of D.fitxes)for(const p of fx.parts)for(const s of p.secs){lang(txt(s.t+' '+(s.r||'')),dir+' '+fx.id);for(const it of s.items)lang(txt(it.q+' | '+it.s),dir+' '+fx.id)}}
// 4) .map(fmt) passa l'índex com a nombre de decimals (error de t_terme i e_pictograma)
for(const f of fs.readdirSync(d).filter(f=>/^(gens-.*|ext|app|motor)\.js$/.test(f)))if(/\.map\((?:M\.)?fmt\)/.test(fs.readFileSync(path.join(d,f),'utf8')))fail('map(fmt)',f,'usa .map(x=>fmt(x))');
console.log(`proves de contingut: ${bad?bad+' errors':'tot correcte'}`);process.exit(bad?1:0);
