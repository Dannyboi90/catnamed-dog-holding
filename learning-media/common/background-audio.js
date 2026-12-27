(function(){'use strict';
const bg=document.querySelector('audio[data-cnd-background]');if(!bg)return;
try{bg.volume=0.16}catch(err){}
const record=document.querySelector('[data-sp-record]'),stop=document.querySelector('[data-sp-stop]');
let requesting=false;const pause=()=>{if(!bg.paused)bg.pause()};
const recording=()=>requesting||!!(stop&&!stop.disabled);
document.addEventListener('play',event=>{const el=event.target;if(el===bg){if(document.hidden||recording()||[...document.querySelectorAll('audio')].some(a=>a!==bg&&!a.paused&&!a.ended))pause();}else if(el instanceof HTMLMediaElement)pause()},true);
if(record){
 record.addEventListener('click',()=>{requesting=true;pause()},true);
 const observe=new MutationObserver(()=>{if(!record.disabled&&(!stop||stop.disabled))requesting=false;if(recording())pause()});
 observe.observe(record,{attributes:true,attributeFilter:['disabled']});
 if(stop)observe.observe(stop,{attributes:true,attributeFilter:['disabled']});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('pagehide',pause);window.addEventListener('pageshow',e=>{if(e.persisted)pause()});
})();