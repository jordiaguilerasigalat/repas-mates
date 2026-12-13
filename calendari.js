// Calendari d'exàmens de l'escola (Jordi, 13/12): data i tema; els dies d'abans la web fa repassar eixe tema.
// El mateix fitxer a les dues webs. Dades: S.cal[qui] = [{id, d:'2026-12-18', u:['3','4'], l:'val' (només llengües), t:'nota lliure', nota, amaga}]
(function(){
const DIES=['diumenge','dilluns','dimarts','dimecres','dijous','divendres','dissabte'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dn=iso=>{const m=String(iso||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?Math.round(Date.UTC(+m[1],+m[2]-1,+m[3])/864e5):NaN};
const isoOf=n=>new Date(n*864e5).toISOString().slice(0,10);
const today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const fmt=iso=>{const n=dn(iso);const d=new Date(n*864e5);return`${DIES[d.getUTCDay()]} ${d.getUTCDate()}/${d.getUTCMonth()+1}`};
const quan=n=>n===0?'hui':n===1?'demà':n===2?'demà passat':`d'ací ${n} dies`;
const C={dn,isoOf,today,fmt,quan,
 list(S,who){S.cal=S.cal||{};return S.cal[who]=S.cal[who]||[]},
 // exàmens que encara han de vindre, el més pròxim primer
 upcoming(S,who,filt){const t=today();return C.list(S,who).filter(e=>dn(e.d)>=t&&(!filt||filt(e))).sort((a,b)=>dn(a.d)-dn(b.d))},
 // el més pròxim si és d'ací a 7 dies o menys (els dies de repàs)
 soon(S,who,filt){const e=C.upcoming(S,who,filt)[0];return e&&dn(e.d)-today()<=7?e:null},
 left:e=>dn(e.d)-today(),
 // exàmens ja fets (d'una setmana ençà) que encara no tenen nota
 pending(S,who){const t=today();return C.list(S,who).filter(e=>dn(e.d)<t&&dn(e.d)>=t-7&&e.nota==null&&!e.amaga)},
 add(S,who,e){const L=C.list(S,who);e.id=e.id||Date.now();L.push(e);L.sort((a,b)=>dn(a.d)-dn(b.d));
  // es guarden els de l'últim any com a molt
  const t=today();S.cal[who]=L.filter(x=>dn(x.d)>=t-365).slice(-60)},
 del(S,who,id){S.cal[who]=C.list(S,who).filter(e=>String(e.id)!==String(id))},
 find(S,who,id){return C.list(S,who).find(e=>String(e.id)===String(id))},
 // formulari: units = [[id, nom]]; langs = [[codi, nom]] (només a llengües)
 form(units,langs,lang){return`<h2>📅 Afig un examen de l'escola</h2>
  <p class="note">Posa el dia i què entra. Els set dies d'abans, la sessió d'hui traurà més exercicis d'eixe tema i la web et proposarà un examen de prova.</p>
  <label class="calf">Dia de l'examen <input type="date" id="calD" min="${isoOf(today())}" value="${isoOf(today()+7)}"></label>
  ${langs?`<label class="calf">Assignatura <select id="calL">${langs.map(([c,n])=>`<option value="${c}" ${c===lang?'selected':''}>${esc(n)}</option>`).join('')}</select></label>`:''}
  <p style="font-weight:800;margin:10px 0 4px">Què entra? (pots marcar-ne més d'una)</p>
  <div class="calu" id="calU">${C.unitsHTML(units)}</div>
  <label class="calf">Nota (opcional) <input id="calT" maxlength="60" placeholder="Per exemple: examen de les unitats 3 i 4, porta calculadora…"></label>
  <p class="note" id="calMsg" style="color:var(--bad,#c62828);font-weight:800"></p>
  <div class="row"><button class="btn" id="calSave">Guarda</button><button class="btn alt" id="calClose">Tanca</button></div>`},
 unitsHTML:units=>units.map(([id,n])=>`<label><input type="checkbox" value="${esc(id)}"> ${esc(n)}</label>`).join(''),
 read(){const d=document.getElementById('calD').value,us=[...document.querySelectorAll('#calU input:checked')].map(i=>i.value),t=document.getElementById('calT').value.trim(),l=document.getElementById('calL');
  if(isNaN(dn(d)))return{err:'Tria el dia de l\'examen.'};if(dn(d)<today())return{err:'El dia ja ha passat.'};if(!us.length)return{err:'Marca almenys un tema.'};
  return{e:{d,u:us,t,l:l?l.value:undefined}}},
 css:`.calf{display:flex;flex-direction:column;gap:4px;font-weight:800;margin:8px 0}.calf input,.calf select{font:inherit;padding:8px 10px;border:2px solid var(--line);border-radius:10px;min-height:44px}
.calu{display:grid;gap:4px;max-height:40vh;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:6px}.calu label{display:flex;gap:8px;align-items:center;font-weight:700;padding:4px 6px;border-radius:8px;cursor:pointer}.calu input{width:20px;height:20px}
.calban{border:2px solid var(--c);border-radius:16px;padding:12px 14px;margin:0 0 14px;background:var(--paper,#fff)}.calban h3{margin:0 0 4px}.calban p{margin:0 0 8px;font-weight:700}
.calban.dia{background:#fff6d6;border-color:#f4b400}.calcount{display:inline-block;background:var(--c);color:#fff;border-radius:99px;padding:2px 10px;font-weight:900;margin-left:6px;font-size:.9em}
.call{list-style:none;padding:0;margin:6px 0;display:grid;gap:6px}.call li{display:flex;gap:8px;align-items:center;justify-content:space-between;background:var(--soft,#f2f5fb);border-radius:10px;padding:6px 10px;font-weight:700}
.call li small{color:var(--mute);display:block;font-weight:700}.calnota{width:80px;font:inherit;padding:6px 8px;border:2px solid var(--line);border-radius:10px;min-height:40px}`};
window.CAL=C;
try{const st=document.createElement('style');st.textContent=C.css;document.head.appendChild(st)}catch(e){}
})();
