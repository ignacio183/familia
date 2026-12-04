/* Música de la casa: archivo de audio en loop (musica/prueba.mp3). */
(function(){
const T={es:["Música de la casa","Pausar música"],en:["Music of the house","Pause music"],fr:["Musique de la maison","Mettre en pause"]};
const L=()=>T[document.documentElement.lang]?document.documentElement.lang:"es";
const bar=document.querySelector(".topbar .lang");if(!bar)return;
const btn=document.createElement("button");btn.type="button";btn.className="musica";btn.setAttribute("aria-pressed","false");
btn.innerHTML='<span aria-hidden="true" class="ic">♪</span><span class="l"></span>';bar.parentNode.insertBefore(btn,bar);
let on=false;
function paint(){const t=T[L()];btn.querySelector(".l").textContent=on?t[1]:t[0];btn.querySelector(".ic").textContent=on?"❚❚":"♪";}
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});paint();
const au=new Audio("musica/prueba.mp3");au.loop=true;au.preload="none";au.volume=.8;
function set(v){on=v;btn.setAttribute("aria-pressed",String(on));paint();}
au.addEventListener("pause",()=>{if(on)set(false)});
btn.addEventListener("click",()=>{if(!on){set(true);const p=au.play();if(p&&p.catch)p.catch(()=>set(false))}else{set(false);au.pause()}});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&on)btn.click()});
})();
