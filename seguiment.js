/* Seguiment per al pare (llengues i mates).
   - Guarda en el full de Google de Jordi: visites (aparell anònim, tipus, navegador, temps), perfil triat i sessions d'exercicis.
   - Marc i Emma entren amb PIN; el PIN es comprova al full, no a la web. «Visitant» no envia detall de res.
   - Panell «Pare»: demana la clau (també es comprova al full) i mostra visites, aparells nous i el detall per xiquet. */
(function(){try{
if(typeof window==='undefined'||typeof location==='undefined')return;
var URLS='https://script.google.com/macros/s/AKfycbx2Mx1J1Xz_gpoNf2t8CRVxCIcQJkqs8KSv1Ldg41G0ojtsgkVwsuWeM7obTnPwTRbO/exec';// URL de l'aplicació web d'Apps Script (el full de Jordi). Buida = no s'envia res i no es demana PIN.
var APP=location.pathname.indexOf('mates')>=0?'mates':'llengues';
var PROTEGITS=['Marc','Emma'];
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
function rnd(n){var c='abcdefghijkmnpqrstuvwxyz23456789',s='';for(var i=0;i<n;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var actiu=!!URLS&&location.protocol==='https:'&&location.hash!=='#prova';
var aparell=ls('seg-aparell');if(!aparell){aparell=rnd(6);ls('seg-aparell',aparell)}
var sessio=rnd(8);
function navegador(){var u=navigator.userAgent||'',t=navigator.maxTouchPoints>1;
 var b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/Firefox\/|FxiOS/.test(u)?'Firefox':/CriOS|Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':'Altre';
 var s=/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad|iPod/.test(u)?'iOS':/Mac OS X/.test(u)?(t?'iPadOS':'macOS'):/CrOS/.test(u)?'ChromeOS':/Linux/.test(u)?'Linux':'?';return b+' · '+s}
function tipus(){var u=navigator.userAgent||'';if(/iPad|Tablet/.test(u)||(/Android/.test(u)&&!/Mobile/.test(u))||(/Mac OS X/.test(u)&&navigator.maxTouchPoints>1))return'tauleta';if(/Mobi|iPhone|Android/.test(u))return'mòbil';return'ordinador'}
var quiFn=function(){return''};
/* ---------- cua d'enviament (funciona sense connexió: s'envia quan torna) ---------- */
function cua(){try{return JSON.parse(ls('seg-cua')||'[]')}catch(e){return[]}}
function posa(ev){if(!actiu)return;ev.app=APP;ev.aparell=aparell;ev.disp=tipus();ev.nav=navegador();ev.sessio=sessio;ev.hora=new Date().toISOString();ev.pare=ls('seg-pare')==='1'?1:'';
 if(ev.qui==null)ev.qui=quiFn()||'';var c=cua();c.push(ev);if(c.length>300)c=c.slice(-300);ls('seg-cua',JSON.stringify(c));programa()}
var tEnv=null;function programa(){clearTimeout(tEnv);tEnv=setTimeout(function(){envia(false)},2500)}
function envia(beacon){if(!actiu)return;var c=cua();if(!c.length)return;var n=c.length,body=JSON.stringify({accio:'escriu',evs:c});
 if(beacon&&navigator.sendBeacon){try{if(navigator.sendBeacon(URLS,new Blob([body],{type:'text/plain'})))ls('seg-cua',JSON.stringify(cua().slice(n)))}catch(e){}return}
 fetch(URLS,{method:'POST',mode:'no-cors',body:body,headers:{'Content-Type':'text/plain'}}).then(function(){ls('seg-cua',JSON.stringify(cua().slice(n)))}).catch(function(){})}
function crida(o){return fetch(URLS,{method:'POST',body:JSON.stringify(o),headers:{'Content-Type':'text/plain'}}).then(function(r){return r.json()})}
/* ---------- temps actiu ---------- */
var acc=0,t0=document.visibilityState==='visible'?Date.now():0;
function tanca(beacon){if(t0){acc+=Date.now()-t0;t0=document.visibilityState==='visible'?Date.now():0}var s=Math.round(acc/1000);if(s>=3){acc=0;posa({tipus:'temps',segons:s});if(beacon)envia(true)}}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){t0=Date.now()}else tanca(true)});
window.addEventListener('pagehide',function(){tanca(true)});
setInterval(function(){if(document.visibilityState==='visible')tanca(false)},5*60*1000);
/* ---------- estils (panell i PIN) ---------- */
var css='.seg-ov{position:fixed;inset:0;z-index:9999;background:rgba(20,22,40,.55);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:16px;font-family:Nunito,system-ui,sans-serif}'+
'.seg-box{background:#fff;color:#1d2033;border-radius:18px;max-width:980px;width:100%;padding:18px 20px;box-shadow:0 10px 40px rgba(0,0,0,.25)}.seg-pin .seg-box{max-width:340px;margin-top:12vh;text-align:center}'+
'.seg-box h2{margin:.2em 0 .5em}.seg-box h3{margin:1.2em 0 .4em;font-size:1.05em}.seg-box input{font:inherit;padding:10px;border-radius:10px;border:2px solid #d6d9e8;width:100%;box-sizing:border-box}'+
'.seg-pin input{font-size:1.6em;letter-spacing:.4em;text-align:center}.seg-b{font:inherit;font-weight:700;border:0;border-radius:10px;padding:9px 14px;background:#3b5bdb;color:#fff;cursor:pointer;margin:4px}.seg-b.alt{background:#e8ebf7;color:#1d2033}.seg-b.on{background:#1d2033;color:#fff}'+
'.seg-msg{color:#b00020;min-height:1.2em}.seg-t{width:100%;border-collapse:collapse;font-size:.92em}.seg-t th,.seg-t td{text-align:left;padding:5px 6px;border-bottom:1px solid #eceef6;vertical-align:top}.seg-t th{background:#f4f5fb}'+
'.seg-av{background:#fff4d6;border:2px solid #f0c040;border-radius:12px;padding:8px 12px;margin:6px 0}.seg-ok{background:#e6f6ea;border-color:#7cc58d}.seg-tag{display:inline-block;font-size:.78em;font-weight:800;border-radius:6px;padding:1px 6px;background:#ffe0e0;color:#a00}'+
'.seg-cards{display:flex;flex-wrap:wrap;gap:10px}.seg-card{flex:1 1 200px;border:2px solid #eceef6;border-radius:14px;padding:10px 12px}.seg-card b{font-size:1.1em}.seg-small{color:#5d6280;font-size:.85em}.seg-scroll{overflow:auto}'+
'.seg-box details{margin:2px 0}.seg-box summary{cursor:pointer}.seg-nom{width:150px!important;padding:4px 6px!important}';
function estil(){if(document.getElementById('seg-css'))return;var st=document.createElement('style');st.id='seg-css';st.textContent=css;document.head.appendChild(st)}
function finestra(cls,html){estil();var d=document.createElement('div');d.className='seg-ov '+(cls||'');d.innerHTML='<div class="seg-box" role="dialog" aria-modal="true">'+html+'</div>';document.body.appendChild(d);return d}
/* ---------- PIN de Marc i Emma ---------- */
function hash(t){if(!(window.crypto&&crypto.subtle))return Promise.resolve(t);return crypto.subtle.digest('SHA-256',new TextEncoder().encode('repas:'+t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')})}
/* només queda obert el perfil actual: canviar de xiquet sempre demana el PIN (recarregar la pàgina, no) */
function obert(nom){return ss('seg-obert')==='|'+nom}
function obri(nom){ss('seg-obert','|'+nom)}
function porta(nom,ok,cancel){
 if(!URLS||PROTEGITS.indexOf(nom)<0||obert(nom)){obri(nom);return ok()}
 var f=finestra('seg-pin','<h2>Hola, '+esc(nom)+'!</h2><p>Escriu el teu PIN</p><form><input type="password" inputmode="numeric" autocomplete="off" maxlength="12" aria-label="PIN"><p class="seg-msg"></p><button class="seg-b" type="submit">Entra</button><button class="seg-b alt" type="button" data-x>No sóc '+esc(nom)+'</button></form>');
 var inp=f.querySelector('input'),msg=f.querySelector('.seg-msg'),fails=0,ocup=false;setTimeout(function(){inp.focus()},50);
 function tanca(){f.remove()}
 f.querySelector('[data-x]').onclick=function(){tanca();if(cancel)cancel()};
 f.querySelector('form').onsubmit=function(e){e.preventDefault();var pin=inp.value.trim();if(!pin||ocup)return;ocup=true;msg.textContent='Comprovant…';
  hash(nom+':'+pin).then(function(h){
   function be(){ls('seg-pin-'+nom,h);obri(nom);tanca();ok()}
   function mal(t){ocup=false;fails++;inp.value='';msg.textContent=t||'PIN incorrecte.';if(fails>=5){inp.disabled=true;msg.textContent='Massa intents. Espera un minut.';setTimeout(function(){inp.disabled=false;fails=0;msg.textContent='';inp.focus()},60000)}}
   crida({accio:'pin',qui:nom,pin:pin}).then(function(r){if(r&&r.ok)be();else mal()}).catch(function(){
    var g=ls('seg-pin-'+nom);if(g&&g===h)be();else mal(g?'PIN incorrecte.':'Sense connexió: la primera vegada en este aparell cal internet.')})})}}
/* ---------- accions només per al pare (mateixa clau que el panell) ---------- */
function pare(fn){
 if(ss('seg-pare-ok')==='1')return fn();
 var f=finestra('seg-pin','<h2>Només per al pare</h2><p>Escriu la teua clau (la mateixa del botó «Pare»).</p><form><input type="password" autocomplete="current-password" aria-label="Clau" style="letter-spacing:normal;font-size:1.1em"><p class="seg-msg"></p><button class="seg-b" type="submit">Entra</button><button class="seg-b alt" type="button" data-x>Cancel·la</button></form>');
 var inp=f.querySelector('input'),msg=f.querySelector('.seg-msg');f.querySelector('[data-x]').onclick=function(){f.remove()};
 function prova(c){msg.textContent='Comprovant…';hash('clau:'+c).then(function(h){crida({accio:'llig',clau:c,dies:1}).then(function(r){
   if(r&&!r.error){ss('seg-pare-ok','1');ls('seg-clau-h',h);f.remove();fn()}else{msg.textContent='Clau incorrecta.';inp.value=''}
  }).catch(function(){if(ls('seg-clau-h')===h){ss('seg-pare-ok','1');f.remove();fn()}else msg.textContent='Sense connexió amb el full.'})})}
 f.querySelector('form').onsubmit=function(e){e.preventDefault();if(inp.value)prova(inp.value)};
 var rec=ls('seg-clau');if(rec){inp.value=rec;prova(rec)}else setTimeout(function(){inp.focus()},50)}
/* ---------- panell del pare ---------- */
function noms(){try{return JSON.parse(ls('seg-noms')||'{}')}catch(e){return{}}}
function dt(iso){var d=new Date(iso);return d.toLocaleDateString('ca-ES',{weekday:'short',day:'numeric',month:'numeric'})+' '+d.toLocaleTimeString('ca-ES',{hour:'2-digit',minute:'2-digit'})}
function durada(s){s=Math.round(s||0);if(s<60)return s+' s';var m=Math.round(s/60);return m<60?m+' min':Math.floor(m/60)+' h '+(m%60)+' min'}
var ESTAT={dies:7,qui:'',meus:true};
function panell(){
 var clau=ls('seg-clau');
 if(!URLS){finestra('seg-pin','<h2>Panell del pare</h2><p>Encara no està connectat al full de Google.</p><button class="seg-b" data-x>Tanca</button>').querySelector('[data-x]').onclick=function(e){e.target.closest('.seg-ov').remove()};return}
 var f=finestra('seg-pin','<h2>Panell del pare</h2><form><input type="password" autocomplete="current-password" placeholder="Clau" aria-label="Clau"><label class="seg-small" style="display:block;margin:8px 0"><input type="checkbox" style="width:auto"> Recorda-la en este aparell</label><p class="seg-msg"></p><button class="seg-b" type="submit">Entra</button><button class="seg-b alt" type="button" data-x>Tanca</button></form>');
 var inp=f.querySelector('input[type=password]'),rec=f.querySelector('input[type=checkbox]'),msg=f.querySelector('.seg-msg');
 f.querySelector('[data-x]').onclick=function(){f.remove()};
 function prova(c){msg.textContent='Carregant…';crida({accio:'llig',clau:c,dies:120}).then(function(r){
   if(!r||r.error){ls('seg-clau',null);msg.textContent=r&&r.error==='clau'?'Clau incorrecta.':'No s\'ha pogut llegir el full.';return}
   if(rec.checked||clau)ls('seg-clau',c);ss('seg-pare-ok','1');hash('clau:'+c).then(function(h){ls('seg-clau-h',h)});f.remove();mostra(r.files||[],c)}).catch(function(){msg.textContent='Sense connexió amb el full.'})}
 f.querySelector('form').onsubmit=function(e){e.preventDefault();if(inp.value)prova(inp.value)};
 if(clau){rec.checked=true;prova(clau)}else setTimeout(function(){inp.focus()},50)}
function mostra(files,clau){
 var f=finestra('',''),box=f.firstChild;
 function pinta(){
  var ara=Date.now(),des=ara-ESTAT.dies*864e5,nm=noms();
  var tots=files.filter(function(r){return ESTAT.meus||!r.pare});
  // primer dia vist de cada aparell (en tot el que s'ha llegit)
  var primer={},info={};files.forEach(function(r){var t=Date.parse(r.hora);if(!primer[r.aparell]||t<primer[r.aparell])primer[r.aparell]=t;info[r.aparell]=r});
  var rs=tots.filter(function(r){return Date.parse(r.hora)>=des});
  // visites = càrregues de pàgina (sessio)
  var vis={};rs.forEach(function(r){var v=vis[r.sessio]||(vis[r.sessio]={s:r.sessio,ap:r.aparell,app:r.app,disp:r.disp,nav:r.nav,ini:r.hora,quis:{},seg:0,pare:r.pare});if(r.hora<v.ini)v.ini=r.hora;if(r.qui)v.quis[r.qui]=1;if(r.tipus==='temps')v.seg+=+r.segons||0});
  var vl=Object.keys(vis).map(function(k){return vis[k]}).sort(function(a,b){return a.ini<b.ini?1:-1});
  vl.forEach(function(v){v.q=Object.keys(v.quis)});
  if(ESTAT.qui)vl=vl.filter(function(v){return v.q.indexOf(ESTAT.qui)>=0});
  var apNom=function(a){return nm[a]||('Aparell '+a)};
  // avisos
  var av=[],nous=Object.keys(primer).filter(function(a){return primer[a]>=ara-7*864e5&&(ESTAT.meus||!info[a].pare)&&files.some(function(r){return r.aparell===a&&Date.parse(r.hora)<ara-7*864e5})===false});
  var hiHaHist=files.some(function(r){return Date.parse(r.hora)<ara-7*864e5});
  if(hiHaHist)nous.forEach(function(a){if(!nm[a])av.push('Aparell nou: <b>'+esc(info[a].disp+' · '+info[a].nav)+'</b>, vist per primera vegada '+esc(dt(new Date(primer[a]).toISOString())))});
  var sense=vl.filter(function(v){return!v.q.length&&v.seg>=20});if(sense.length)av.push(sense.length+' visita/es sense triar perfil (algú va obrir la web i no va dir qui era).');
  var estranys={};vl.forEach(function(v){v.q.forEach(function(q){if(['Marc','Emma','Visitant'].indexOf(q)<0)estranys[q]=1})});if(Object.keys(estranys).length)av.push('Perfils que no són Marc ni Emma: <b>'+esc(Object.keys(estranys).join(', '))+'</b>');
  var vit=vl.filter(function(v){return v.q.indexOf('Visitant')>=0}).length;if(vit)av.push(vit+' visita/es com a <b>Visitant</b>.');
  // resum per persona
  var pers={};vl.forEach(function(v){(v.q.length?v.q:['(sense perfil)']).forEach(function(q){var p=pers[q]||(pers[q]={v:0,s:0,ses:0,ok:0,n:0,ult:''});p.v++;p.s+=v.seg/(v.q.length||1);if(v.ini>p.ult)p.ult=v.ini})});
  var ses=rs.filter(function(r){return r.tipus==='sessio'&&(!ESTAT.qui||r.qui===ESTAT.qui)}).sort(function(a,b){return a.hora<b.hora?1:-1});
  ses.forEach(function(r){var p=pers[r.qui]||(pers[r.qui]={v:0,s:0,ses:0,ok:0,n:0,ult:r.hora});p.ses++;p.ok+=+r.ok||0;p.n+=+r.n||0});
  var quis=['Marc','Emma'].concat(Object.keys(pers).filter(function(q){return q!=='Marc'&&q!=='Emma'}));
  var h='<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px"><h2>Panell del pare</h2><span><button class="seg-b alt" data-oblida>Oblida la clau</button><button class="seg-b" data-x>Tanca</button></span></div>';
  h+='<div>'+[1,7,30,120].map(function(d){return'<button class="seg-b alt'+(ESTAT.dies===d?' on':'')+'" data-d="'+d+'">'+(d===1?'Hui':'Últims '+d+' dies')+'</button>'}).join('')+'</div>';
  h+='<div>'+['','Marc','Emma'].map(function(q){return'<button class="seg-b alt'+(ESTAT.qui===q?' on':'')+'" data-q="'+q+'">'+(q||'Tots')+'</button>'}).join('')+'</div>';
  h+=(av.length?av.map(function(a){return'<div class="seg-av">⚠️ '+a+'</div>'}).join(''):'<div class="seg-av seg-ok">Cap aparell nou ni visita estranya en este període.</div>');
  h+='<h3>Resum</h3><div class="seg-cards">'+quis.filter(function(q){return pers[q]||q==='Marc'||q==='Emma'}).filter(function(q){return!ESTAT.qui||q===ESTAT.qui}).map(function(q){var p=pers[q]||{v:0,s:0,ses:0,ok:0,n:0,ult:''};return'<div class="seg-card"><b>'+esc(q)+'</b><br>'+p.v+' visites · '+durada(p.s)+'<br>'+p.ses+' sessions d\'exercicis'+(p.n?' · '+Math.round(100*p.ok/p.n)+'% encerts':'')+'<br><span class="seg-small">Última: '+(p.ult?esc(dt(p.ult)):'—')+'</span></div>'}).join('')+'</div>';
  h+='<h3>Exercicis</h3>'+(ses.length?'<div class="seg-scroll"><table class="seg-t"><tr><th>Quan</th><th>Qui</th><th>Web</th><th>Què</th><th>Resultat</th><th>Temps</th><th></th></tr>'+ses.slice(0,150).map(function(r){var e=Array.isArray(r.errades)?r.errades:[];return'<tr><td>'+esc(dt(r.hora))+'</td><td>'+esc(r.qui)+'</td><td>'+esc(r.app)+'</td><td>'+esc(r.tema)+(e.length?'<details><summary>'+e.length+' errada/es</summary>'+e.map(function(x){return'<div class="seg-small">• '+esc(x.p)+(x.r?'<br>&nbsp; Va respondre: <b>'+esc(x.r)+'</b>':'')+'<br>&nbsp; Correcta: <b>'+esc(x.c)+'</b></div>'}).join('')+'</details>':'')+'</td><td><b>'+esc(r.ok)+'/'+esc(r.n)+'</b></td><td>'+durada(r.segons)+'</td><td><button class="seg-b alt seg-del" data-del="'+files.indexOf(r)+'" title="Esborra este registre del full (per exemple, una prova teua)">🗑</button></td></tr>'}).join('')+'</table></div>':'<p class="seg-small">Cap sessió en este període.</p>');
  h+='<h3>Visites</h3>'+(vl.length?'<div class="seg-scroll"><table class="seg-t"><tr><th>Quan</th><th>Qui</th><th>Web</th><th>Aparell</th><th>Temps</th></tr>'+vl.slice(0,200).map(function(v){return'<tr><td>'+esc(dt(v.ini))+'</td><td>'+(v.q.length?esc(v.q.join(', ')):'<span class="seg-tag">sense perfil</span>')+'</td><td>'+esc(v.app)+'</td><td>'+esc(apNom(v.ap))+'<br><span class="seg-small">'+esc(v.disp+' · '+v.nav)+'</span>'+(v.pare?' <span class="seg-small">(tu)</span>':'')+'</td><td>'+durada(v.seg)+'</td></tr>'}).join('')+'</table></div>':'<p class="seg-small">Cap visita en este període.</p>');
  var aps=Object.keys(primer).filter(function(a){return ESTAT.meus||!info[a].pare}).sort(function(a,b){return primer[b]-primer[a]});
  h+='<h3>Aparells</h3><p class="seg-small">Posa nom als aparells que coneixes. Els que no tenen nom i són nous ixen als avisos. Este aparell és '+esc(aparell)+'.</p><div class="seg-scroll"><table class="seg-t"><tr><th>Nom</th><th>Tipus</th><th>Primera vegada</th><th>Perfils</th></tr>'+aps.map(function(a){var q={};files.forEach(function(r){if(r.aparell===a&&r.qui)q[r.qui]=1});return'<tr><td><input class="seg-nom" data-ap="'+esc(a)+'" value="'+esc(nm[a]||'')+'" placeholder="Aparell '+esc(a)+'"></td><td>'+esc(info[a].disp+' · '+info[a].nav)+'</td><td>'+esc(dt(new Date(primer[a]).toISOString()))+'</td><td>'+esc(Object.keys(q).join(', ')||'—')+'</td></tr>'}).join('')+'</table></div>';
  h+='<p class="seg-small">Les dades són al teu full de Google. Ací es mostren els últims 120 dies com a màxim.</p>';
  box.innerHTML=h}
 pinta();
 box.addEventListener('click',function(e){var t=e.target;if(t.dataset.x!=null)return f.remove();
  if(t.dataset.del!=null){var r=files[+t.dataset.del];if(!r)return;if(!t.dataset.sure){t.dataset.sure='1';t.textContent='Esborra?';t.classList.remove('alt');return}
   t.disabled=true;t.textContent='…';crida({accio:'esborra',clau:clau,files:[{hora:r.hora,sessio:r.sessio,tipus:r.tipus,qui:r.qui}]}).then(function(x){
    if(x&&x.esborrades!=null){files.splice(files.indexOf(r),1);pinta()}else{t.disabled=false;t.textContent='🗑';delete t.dataset.sure;t.classList.add('alt');alert(x&&x.error==='accio'?'Per a poder esborrar, cal posar el codi nou a l\'script del full de Google (Codi.gs) i publicar-ne una versió nova.':'No s\'ha pogut esborrar.')}}).catch(function(){t.disabled=false;t.textContent='🗑';alert('Sense connexió amb el full.')});return}if(t.dataset.oblida!=null){ls('seg-clau',null);return f.remove()}
  if(t.dataset.d){ESTAT.dies=+t.dataset.d;pinta()}else if(t.dataset.q!=null){ESTAT.qui=t.dataset.q;pinta()}else if(t.dataset.meus!=null){ESTAT.meus=t.checked;pinta()}});
 box.addEventListener('change',function(e){var a=e.target.dataset&&e.target.dataset.ap;if(!a)return;var n=noms();var v=e.target.value.trim().slice(0,40);if(v)n[a]=v;else delete n[a];ls('seg-noms',JSON.stringify(n))})}
/* ---------- API per a l'aplicació ---------- */
function curt(s,m){return String(s==null?'':s).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().slice(0,m||200)}
window.SEG={
 actiu:actiu,
 qui:function(fn){quiFn=fn},
 porta:porta,
 perfil:function(nom){posa({tipus:'perfil',qui:nom})},
 sessio:function(o){var q=quiFn();if(!q||q==='Visitant')return;posa({tipus:'sessio',qui:q,tema:curt(o.tema,150),ok:o.ok,n:o.n,segons:Math.round(o.segons||0),
  errades:(o.errades||[]).slice(0,30).map(function(x){return{p:curt(x.p),r:curt(x.r,120),c:curt(x.c,120)}})})},
 panell:panell,
 pare:pare,
 connectat:!!URLS
};
posa({tipus:'obri',qui:''});envia(false);
}catch(e){}})();
