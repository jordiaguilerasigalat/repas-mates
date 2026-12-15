// Fitxes per imprimir: mode «Respon en pantalla». Munta les caselles de resposta (widgets de fitxes/vX/widgets.js)
// dins de cada .wslot, guarda les respostes a mitges i corregix cada fitxa amb nota.
(function(){
const css=`.wslot{margin-top:6px}
.wslot .opts{display:flex;flex-wrap:wrap;gap:8px}
.wslot .opt{display:flex;gap:8px;align-items:center;text-align:left;border:2px solid var(--line);background:#fff;border-radius:12px;padding:6px 12px;min-height:44px;font:800 16px Nunito,system-ui,sans-serif;color:var(--ink);cursor:pointer}
.wslot .opt b{flex:none;width:24px;height:24px;border-radius:7px;background:var(--soft);display:grid;place-items:center;font-size:13px;color:var(--mute)}
.wslot .opt.pick{border-color:var(--c);box-shadow:inset 0 0 0 2px var(--c)}
.wslot .opt.ok{border-color:var(--ok);background:#e6f5ec}.wslot .opt.ko{border-color:#c62828;background:#fdecec}
.wslot .ans{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.wslot input.n{font:800 18px Nunito,system-ui,sans-serif;padding:6px 10px;border:2px solid var(--line);border-radius:10px;background:#fff;min-height:44px;width:min(200px,100%);text-align:center;color:var(--ink)}
.wslot input.n:focus{border-color:var(--c);outline:0}
.wslot .u{font-size:17px;font-weight:800;color:var(--mute)}
.wslot .ans.ok input.n{border-color:var(--ok);background:#e6f5ec}.wslot .ans.ko input.n{border-color:#c62828;background:#fdecec}
.wslot .fin{display:inline-flex;flex-direction:column;align-items:center;gap:4px}.wslot .fin input.n{width:90px}.wslot .fin hr{width:100px;border:0;border-top:3px solid currentColor;margin:0}
.wslot .mf{display:flex;flex-wrap:wrap;gap:10px}.wslot .mf label{display:flex;flex-direction:column;gap:2px;font-weight:800;color:var(--mute);font-size:13px}.wslot .mf input.n{width:130px}.wslot .mf .ml{font-size:14px;color:var(--ink)}
.wslot .wtip{font-size:12px;color:var(--mute);font-weight:700;margin:4px 0 0}
.wslot svg.w.fig{width:460px;max-width:100%;max-height:340px;height:auto}
.wslot .ord .osrc,.wslot .ord .odst{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:48px;padding:6px;border-radius:10px}.wslot .ord .odst{background:var(--soft);margin-top:6px}
.wslot .ochip{min-width:50px;min-height:44px;padding:4px 10px;border-radius:10px;border:2px solid var(--line);background:#fff;color:var(--ink);font:800 17px Nunito,system-ui,sans-serif;cursor:pointer}.wslot .ochip.on{border-color:var(--c);color:var(--c)}.wslot .ochip[disabled]{opacity:.35}
.wslot .btn.alt{background:var(--soft);color:var(--ink);border:2px solid var(--line)}.wslot .note,.wslot .olt{font-size:13px;color:var(--mute);font-weight:800}
ol.ex>li.rok{background:#eef8f1}ol.ex>li.rko{background:#fdf1f1}
.rplus{color:#8a5a00}.rsol{margin-top:6px;font-size:14px;font-weight:700;color:var(--mute)}.rsol b{color:var(--ink)}
li.rok .rmk::before{content:"✔ ";color:var(--ok);font-weight:900}li.rko .rmk::before{content:"✘ ";color:#c62828;font-weight:900}
.pchk{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px;padding-top:10px;border-top:2px solid var(--line)}
.pchk .btn{background:var(--c);color:#fff}.pchk .btn.alt{background:var(--soft);color:var(--ink);border:2px solid var(--line)}
.pscore{font-weight:900;font-size:18px;color:var(--c)}
@media print{.pchk{display:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const KEY='repas-mates-fitxes-resp';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const store=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const fmt=x=>String(Math.round(x*10)/10).replace('.',',');

window.RESP={
 // HTML de la casella de resposta d'un exercici i del peu de cada fitxa
 slot:(n,i)=>`<div class="wslot" data-n="${n}" data-i="${i}"></div><div class="rsol" hidden></div>`,
 foot:n=>`<div class="pchk" data-n="${n}"><button class="btn" data-chk="${n}">Corregeix la fitxa ${n}</button><button class="btn alt" data-again="${n}" hidden>Torna a fer-la</button><span class="pscore"></span></div>`,
 best:(key,n)=>{const s=(load()[key]||{})[n];return s&&s.best!=null?s.best:null},
 mount(root,FX,key,rerender){
  const all=load();const S=all[key]=all[key]||{};
  const save=()=>store(Object.assign(load(),{[key]:S}));
  const slots=[...root.querySelectorAll('.wslot')];
  const read=h=>h._p.a.t==='mc'?h._w.get():[...h.querySelectorAll('input')].map(i=>i.value);
  const keep=h=>{const n=h.dataset.n,i=h.dataset.i;S[n]=S[n]||{};S[n].a=S[n].a||{};const v=read(h);S[n].a[i]=v;save()};
  for(const h of slots){const n=h.dataset.n,i=+h.dataset.i,p=FX[n].ex[i].p;h._p=p;
   try{h._w=(W[p.a.t]||W.num)(h,p.a,p,()=>{h.querySelectorAll('.opt').forEach(b=>b.classList.toggle('pick',+b.dataset.o===h._w.get()));keep(h)})}catch(e){h.innerHTML='';continue}
   const sv=((S[n]||{}).a||{})[i];
   if(sv!=null){if(p.a.t==='mc'){const b=h.querySelector(`.opt[data-o="${sv}"]`);if(b)b.click()}else if(Array.isArray(sv)){const ins=h.querySelectorAll('input');sv.forEach((v,j)=>{if(ins[j])ins[j].value=v})}}
   h.addEventListener('input',()=>keep(h))}
  // correcció en dos passos (Jordi 15/12): 1r, el que està bé queda en verd i bloquejat i el que no, en roig, sense solució;
  // 2n, la nota: 1 punt si estava bé a la primera i mig punt si està bé a la segona. S[n].t1 = {ok:[índexs bé a la primera], v:{índex: resposta}}
  const judge=h=>{try{return!h._w.empty()&&M.check(h._p.a,h._w.get(),h._p)}catch(e){return false}};
  const foot=n=>root.querySelector(`.pchk[data-n="${n}"]`);
  const solHTML=(h,r,half)=>`<span class="rmk"></span>${r?(half?'Correcte a la segona (mig punt)':'Correcte'):(h._w.empty()?'Sense resposta':'No és correcte')} · Solució: <b>${M.show(h._p.a)}</b>${h._w.empty()?'':M.notes(h._p.a,h._w.get(),h._p).map(t=>`<br><span class="rplus">💡 ${t}</span>`).join('')}${!r&&h._p.st&&h._p.st.length>1?`<br>${h._p.st.slice(-2).join(' · ')}`:''}`;
  const first=(n,t1)=>{const hs=slots.filter(h=>h.dataset.n===String(n)&&h._w);const ok1=new Set(t1.ok);let left=0;
   for(const h of hs){const i=+h.dataset.i,li=h.closest('li'),s=li.querySelector('.rsol');
    if(ok1.has(i)){try{h._w.lock(true)}catch(e){}li.classList.add('rok');s.hidden=false;s.innerHTML='<span class="rmk"></span>Correcte';continue}
    li.classList.add('rko');s.hidden=false;
    if(!EQ.retryOK(h)){try{h._w.lock(false)}catch(e){}s.innerHTML=solHTML(h,false);continue}   // vertader/fals: sense segona oportunitat
    left++;try{EQ.retry(h,h._p.a,t1.v[i],h._p)}catch(e){}s.innerHTML=`<span class="rmk"></span><span class="seg2" style="display:inline-block;margin:0">🔁 ${t1.v[i]==null?'Sense resposta. ':''}${EQ.SEG1}</span>`}
   const f=foot(n);f.querySelector('[data-chk]').textContent=`Corregeix la fitxa ${n} (2n intent)`;
   f.querySelector('.pscore').textContent=`${t1.ok.length} de ${hs.length} bé a la primera. Arregla les que estan en roig.`;return left};
  const check=n=>{const hs=slots.filter(h=>h.dataset.n===String(n)&&h._w);S[n]=S[n]||{};let t1=S[n].t1;
   if(!t1&&!S[n].fet){t1=S[n].t1={ok:[],v:{}};
    for(const h of hs){const i=+h.dataset.i;if(judge(h))t1.ok.push(i);else t1.v[i]=h._w.empty()?null:h._w.get()}save();
    if(first(n,t1)>0)return}
   t1=t1||{ok:hs.filter(judge).map(h=>+h.dataset.i),v:{}};const ok1=new Set(t1.ok);let pts=0,ok=0,mig=0;
   for(const h of hs){const i=+h.dataset.i,li=h.closest('li');let r,half=false;
    if(ok1.has(i))r=true;else{r=EQ.retryOK(h)&&judge(h);half=r}
    if(r){ok++;pts+=half?.5:1;if(half)mig++}
    h.querySelectorAll('.w2ko').forEach(x=>x.classList.remove('w2ko'));try{h._w.lock(r)}catch(e){}
    li.classList.remove('rok','rko');li.classList.add(r?'rok':'rko');
    const s=li.querySelector('.rsol');s.hidden=false;s.innerHTML=ok1.has(i)?solHTML(h,true):solHTML(h,r,half)}
   const nota=hs.length?pts/hs.length*10:0;S[n].best=Math.max(S[n].best||0,nota);S[n].fet=1;save();
   const f=foot(n);f.querySelector('[data-chk]').hidden=true;f.querySelector('[data-again]').hidden=false;
   f.querySelector('.pscore').textContent=`Nota: ${fmt(nota)} (${ok} de ${hs.length} bé${mig?`, ${mig} a la segona amb mig punt`:''})${S[n].best>nota?` · millor nota: ${fmt(S[n].best)}`:''}`};
  root.querySelectorAll('.pchk').forEach(f=>{const n=f.dataset.n;
   f.querySelector('[data-chk]').onclick=()=>{const hs=slots.filter(h=>h.dataset.n===n&&h._w);const buit=hs.filter(h=>h._w.empty()).length;
    if(buit&&!confirm(`Et falten ${buit} exercicis per contestar. Vols corregir igualment?`))return;check(n)};
   f.querySelector('[data-again]').onclick=()=>{if(S[n]){delete S[n].a;delete S[n].fet;delete S[n].t1}save();rerender()};
   if(S[n]&&S[n].fet)check(n);else if(S[n]&&S[n].t1)first(n,S[n].t1)})}
};
})();
