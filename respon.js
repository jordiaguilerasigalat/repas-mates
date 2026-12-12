// Fitxes per imprimir: mode «Respon en pantalla». Munta les caselles de resposta (widgets de fitxes/vX/widgets.js)
// dins de cada .wslot, guarda les respostes a mitges i corregix cada fitxa amb nota.
(function(){
// Les fitxes usen un motor congelat (fitxes/vX/motor.js, amb hash): ací li afegim les equivalències noves sense tocar-lo.
// «+40» compta com 40 (amb un avís suau) i els romans es corregixen sense tindre en compte els espais.
if(!M.plus){const p0=M.parse,c0=M.check;
 M.plus=v=>typeof v==='string'?/^\s*\+\s*[\d.,]/.test(v):Array.isArray(v)?v.some(M.plus):!!v&&typeof v==='object'&&Object.values(v).some(M.plus);
 M.PLUS='El signe + no cal posar-lo: +40 i 40 són el mateix nombre.';
 M.parse=s=>p0(String(s).trim().replace(/^\+\s*(?=[\d.,])/,'').replace(/—/g,'−'));
 M.check=(a,v)=>a&&a.t==='txt'?a.v.some(x=>String(x).toUpperCase().replace(/\s+/g,'')===String(v).toUpperCase().replace(/\s+/g,'')):c0(a,v)}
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
  const check=n=>{const hs=slots.filter(h=>h.dataset.n===String(n)&&h._w);let ok=0;
   for(const h of hs){let r=false;try{r=!h._w.empty()&&M.check(h._p.a,h._w.get())}catch(e){r=false}if(r)ok++;
    try{h._w.lock(r)}catch(e){}const li=h.closest('li');li.classList.add(r?'rok':'rko');
    const s=li.querySelector('.rsol');s.hidden=false;s.innerHTML=`<span class="rmk"></span>${r?'Correcte'+(M.plus(h._w.get())?` <span class="rplus">💡 ${M.PLUS}</span>`:''):(h._w.empty()?'Sense resposta':'No és correcte')} · Solució: <b>${M.show(h._p.a)}</b>${!r&&h._p.st&&h._p.st.length>1?`<br>${h._p.st.slice(-2).join(' · ')}`:''}`}
   const nota=hs.length?ok/hs.length*10:0;S[n]=S[n]||{};S[n].best=Math.max(S[n].best||0,nota);S[n].fet=1;save();
   const f=root.querySelector(`.pchk[data-n="${n}"]`);f.querySelector('[data-chk]').hidden=true;f.querySelector('[data-again]').hidden=false;
   f.querySelector('.pscore').textContent=`Nota: ${fmt(nota)} (${ok} de ${hs.length} bé)${S[n].best>nota?` · millor nota: ${fmt(S[n].best)}`:''}`};
  root.querySelectorAll('.pchk').forEach(f=>{const n=f.dataset.n;
   f.querySelector('[data-chk]').onclick=()=>{const hs=slots.filter(h=>h.dataset.n===n&&h._w);const buit=hs.filter(h=>h._w.empty()).length;
    if(buit&&!confirm(`Et falten ${buit} exercicis per contestar. Vols corregir igualment?`))return;check(n)};
   f.querySelector('[data-again]').onclick=()=>{if(S[n]){delete S[n].a;delete S[n].fet}save();rerender()};
   if(S[n]&&S[n].fet)check(n)})}
};
})();
