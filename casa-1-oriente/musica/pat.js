/* La música de Pat: intro corta (carga rápida) y luego la pieza completa desde 0:12, en bucle.
   Sin cortes: el siguiente tramo se deja cargado y posicionado de antemano y arranca justo antes de que termine el anterior
   (dos reproductores que se turnan). Volumen: archivos normalizados (-17 LUFS, pico -0,5 dB). Uso: PatMusic.start(), .stop(), .onchange(fn). */
(function(){
if(window.PatMusic) return;
var INTRO_END=12, LEAD=0.12, PREP=8, VOL=1;
var ogg=!!document.createElement("audio").canPlayType('audio/ogg; codecs="opus"');
function mk(name){var a=document.createElement("audio");a.preload="none";a.volume=VOL;a.src="musica/"+name+(ogg?".ogg":".mp4");return a;}
var ia=mk("intro-v2"), A=mk("pat-fuerte"), B=mk("pat-fuerte"), ALL=[ia,A,B];
var playing=false, cur=null, nxt=A, nxtAt=INTRO_END-LEAD, primed=false, timer=null, fns=[];
function emit(){ fns.forEach(function(f){ try{f(playing);}catch(e){} }); }
function prime(el,t){
  primed=true; el.preload="auto";
  var park=function(){ try{el.currentTime=t;}catch(e){} };
  if(el.readyState>=1) park(); else { el.addEventListener("loadedmetadata",function f(){el.removeEventListener("loadedmetadata",f);park();}); el.load(); }
}
function handoff(){
  var el=nxt; cur=el; nxt=(el===A)?B:A; nxtAt=0; primed=false;
  var q=el.play(); if(q&&q.catch) q.catch(function(){ if(playing) stop(); });
}
function tick(){
  if(!playing) return;
  var src=cur||ia, d=src.duration;
  if(!isFinite(d)||!d) return;
  var left=d-src.currentTime;
  if(!primed && left<PREP) prime(nxt,nxtAt);
  if(left<=LEAD && !src.paused && src._done!==true){ src._done=true; handoff(); }
}
ALL.forEach(function(el){
  el.addEventListener("ended",function(){ if(playing && el._done!==true){ el._done=true; if(!primed) prime(nxt,nxtAt); handoff(); } });
  el.addEventListener("playing",function(){ el._done=false; });
});
function start(){
  if(playing) return;
  playing=true; emit(); cur=null; nxt=A; nxtAt=INTRO_END-LEAD; primed=false; ia._done=false;
  try{ia.currentTime=0;}catch(e){}
  prime(A,INTRO_END-LEAD);
  ia.preload="auto"; var p=ia.play(); if(p&&p.catch) p.catch(function(){ stop(); });
  clearInterval(timer); timer=setInterval(tick,30);
}
function stop(){ var was=playing; playing=false; clearInterval(timer); ALL.forEach(function(el){el.pause();}); if(was) emit(); }
document.addEventListener("visibilitychange",function(){ if(document.hidden&&playing) stop(); });
window.PatMusic={start:start, stop:stop, toggle:function(){ playing?stop():start(); }, playing:function(){return playing;}, onchange:function(f){fns.push(f);},
  setVolume:function(v){ ALL.forEach(function(el){el.volume=v;}); }, els:ALL};
})();
