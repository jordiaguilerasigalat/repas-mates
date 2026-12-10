/* Comptador de visites anònim (GoatCounter, sense galetes).
   Només envia: la pàgina (sense paràmetres de l'adreça), la secció oberta, l'amplària de la pantalla
   i la web d'on ve el visitant si és una altra. Mai envia noms, perfils, respostes ni resultats.
   Les estadístiques només es veuen entrant al compte de GoatCounter.
   Per a no comptar les visites d'un aparell: obri la web amb #no-visites al final de l'adreça (#si-visites ho desfà). */
(function(){try{
 if(typeof location==='undefined'||typeof document==='undefined')return;
 var CODI='repas-estudi';var URL_='https://'+CODI+'.goatcounter.com/count';
 if(location.hash==='#no-visites')localStorage.setItem('no-visites','1');
 if(location.hash==='#si-visites')localStorage.removeItem('no-visites');
 var off=!CODI||location.protocol!=='https:'||/(^|\.)localhost$|^127\.|^\[::1\]$/.test(location.hostname)||location.hash==='#prova'||localStorage.getItem('no-visites')==='1';
 function envia(p,t,ev){if(off)return;try{var r='';if(!ev&&document.referrer){var u=new URL(document.referrer);if(u.host!==location.host)r=u.origin+'/'}
  var q='p='+encodeURIComponent(p)+'&t='+encodeURIComponent(t)+(ev?'&e=true':'')+(r?'&r='+encodeURIComponent(r):'')+'&s='+((window.screen&&screen.width)||0)+'&rnd='+Math.random().toString(36).slice(2);
  if(navigator.sendBeacon&&navigator.sendBeacon(URL_+'?'+q))return;new Image().src=URL_+'?'+q}catch(e){}}
 window.visita=function(nom){nom=String(nom).replace(/[^\w\/·.-]/g,'').slice(0,60);if(nom)envia(nom,nom,true)};
 envia(location.pathname||'/',document.title,false);
}catch(e){}})();
