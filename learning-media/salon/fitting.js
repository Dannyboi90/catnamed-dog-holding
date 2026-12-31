/* Dog's Salon · fitting controls and selfie camera, shared by all 20 editions.
   Loads after the edition's own script, which still draws the mirror. This file only moves that script's controls,
   so every wording stays in the pages. Nothing here sends, stores, or analyzes a picture: there is no face detection.
   Written by the Cartographer (C2), 31 December 2026. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),room=document.querySelector('.salon-room'),controls=room.querySelector('.controls'),W=360,H=440;
const mirror=$('preview'),pan=$('preview-pan'),rtl=document.documentElement.dir==='rtl',words=$('selfie-room').dataset;
const poke=(el,...types)=>{for(const type of types)el.dispatchEvent(new Event(type,{bubbles:true}))};
const make=(tag,props={},...kids)=>{const el=Object.assign(document.createElement(tag),props);el.append(...kids);return el};
let hasPhoto=false;

/* 1 · Layers: which sliders move what, and where the round handle sits on each */
const layers={
  photo:{x:'px',y:'py',size:'psize',grip:[110,150],on:()=>hasPhoto},
  hair:{x:'x',y:'y',size:'size',angle:'angle',grip:[100,92],on:()=>$('show-hair').checked},
  accessories:{x:'ax',y:'ay',size:'asize',grip:[92,84],on:()=>$('show-accessories').checked&&!!room.querySelector('.acc-check:checked')},
  makeup:{x:'mx',y:'my',size:'msize',grip:[72,92],on:()=>$('show-makeup').checked&&!!room.querySelector('.make-check:checked')}
};
const idsOf=layer=>[layer.x,layer.y,layer.size,layer.angle].filter(Boolean);
const sliders=Object.values(layers).flatMap(idsOf),tints=['color','cheek-color','eye-color'],defaults=Object.fromEntries(sliders.map(id=>[id,$(id).defaultValue]));
const target=()=>layers[$('edit-target').value];
function put(id,value){const el=$(id);el.value=Math.max(+el.min,Math.min(+el.max,Math.round(value)))}
const draw=()=>poke($('x'),'input');

/* 2 · Undo and redo for every choice and position. The brush keeps its own history. */
const past=[],future=[];
let present='',restoring=false;
function look(){return JSON.stringify({style:room.querySelector('#styles [aria-pressed=true]')?.dataset.style,values:Object.fromEntries([...sliders,...tints].map(id=>[id,$(id).value])),checks:Array.from(room.querySelectorAll('.acc-check:checked,.make-check:checked'),el=>el.id)})}
function wear(text){const state=JSON.parse(text);restoring=true;for(const [id,value] of Object.entries(state.values))$(id).value=value;for(const el of room.querySelectorAll('.acc-check,.make-check'))el.checked=state.checks.includes(el.id);room.querySelector(`#styles [data-style="${state.style}"]`)?.click();draw();restoring=false}
function commit(){if(restoring)return;const now=look();if(now!==present){past.push(present);if(past.length>80)past.shift();future.length=0;present=now}refresh()}
function forget(){past.length=future.length=0;present=look();refresh()}
function step(from,to){if(!from.length)return;to.push(present);present=from.pop();wear(present);refresh()}
$('fit-undo').addEventListener('click',()=>tab==='brush'?$('brush-undo').click():step(past,future));
$('fit-redo').addEventListener('click',()=>tab==='brush'?$('brush-redo').click():step(future,past));
room.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey||e.key.toLowerCase()!=='z'||e.target.matches('input[type=text]')||$('selfie-room').open)return;e.preventDefault();$(e.shiftKey?'fit-redo':'fit-undo').click()});
room.addEventListener('change',commit);
$('styles').addEventListener('click',commit);

/* 3 · Pickers: the same choices as the page's drop-down lists, all visible at once */
const pickers=[];
function picker(id,kind){
  const select=$(id),label=room.querySelector(`label[for="${id}"]`),box=make('div',{className:'fit-pick '+kind});
  label.id=id+'-label';box.setAttribute('role','radiogroup');box.setAttribute('aria-labelledby',label.id);
  const add=(option,into)=>{const input=make('input',{type:'radio',name:'pick-'+id,value:option.value}),name=make('span',{textContent:option.textContent}),chip=make('label',{},input,name);
    if(kind==='swatches'){chip.style.setProperty('--swatch',option.value);chip.title=option.textContent;name.className='fit-sr'}
    input.addEventListener('change',()=>{select.value=input.value;poke(select,'input','change')});into.append(chip)};
  for(const node of select.children){if(node.tagName==='OPTGROUP'){box.append(make('p',{className:'fit-group',textContent:node.label}));const row=make('div',{className:'fit-row'});for(const option of node.children)add(option,row);box.append(row)}else add(node,box)}
  select.hidden=true;select.after(box);pickers.push(()=>{for(const input of box.querySelectorAll('input'))input.checked=input.value===select.value});
}
picker('style-category','chips');picker('color','swatches');picker('brush-mode','chips');picker('postcard-frame','chips');
const shadeName=make('span',{className:'fit-name'});$('colorchip').after(shadeName);
/* Little portraits, cut from the pictures the mirror already uses */
const cell=(sheet,i)=>{const thumb=make('span',{className:'fit-thumb '+sheet});thumb.style.backgroundPosition=`${i%6*20}% ${Math.floor(i/6)*20}%`;return thumb};
Array.from($('styles').children).forEach((button,i)=>button.prepend(cell('hair',i)));
room.querySelectorAll('.acc-check').forEach((box,i)=>{box.after(cell('accessories',i));box.closest('.effects').classList.add('fit-cards')});

/* 4 · Sliders with minus and plus. Left always means left, also in right-to-left languages. */
const holdable=(button,act)=>{let wait=0,held=false;const stop=()=>{clearTimeout(wait);wait=0;if(held)commit()};
  button.addEventListener('pointerdown',e=>{if(e.button)return;held=false;const again=()=>{held=true;act();wait=setTimeout(again,70)};wait=setTimeout(again,380)});
  for(const type of ['pointerup','pointercancel','pointerleave','blur'])button.addEventListener(type,stop);
  button.addEventListener('contextmenu',e=>{if(wait)e.preventDefault()});
  button.addEventListener('click',()=>{if(held){held=false;return}act();commit()})};
for(const field of controls.querySelectorAll('.field')){
  const input=field.querySelector('input'),name=field.querySelector('label').textContent.trim(),row=make('div',{className:'fit-slide',dir:'ltr'});
  const button=(sign,text)=>{const b=make('button',{type:'button',textContent:sign>0?'+':'−'});b.setAttribute('aria-label',text.replace('{name}',name));holdable(b,()=>{put(input.id,+input.value+sign*(input.id==='angle'?1:2));poke(input,'input')});return b};
  input.replaceWith(row);row.append(button(-1,controls.dataset.less),input,button(1,controls.dataset.more));
}
for(const layer of Object.values(layers)){
  const last=$(layer.angle||layer.size).closest('.field'),button=make('button',{type:'button',className:'fit-recenter',textContent:controls.dataset.recenter});
  button.addEventListener('click',()=>{for(const id of idsOf(layer))$(id).value=defaults[id];draw();commit()});last.closest('fieldset').append(button);
}

/* 5 · One tool at a time */
const tabs=Array.from(controls.querySelectorAll('[role=tab]')),nameOf=el=>el.id.replace('fit-tab-','');
let tab='photo',touchBefore=null;
function aim(){
  $('edit-target').value=tab==='photo'?(hasPhoto?'photo':'hair'):tab==='save'?'hair':tab;
  if(tab==='brush'){if($('brush-mode').value==='off')$('brush-mode').value='paint'}else $('brush-mode').value='off';
}
function openTab(name,focus){
  const from=tab;tab=name;
  for(const el of tabs){const on=nameOf(el)===name;el.setAttribute('aria-selected',String(on));el.tabIndex=on?0:-1;$('fit-panel-'+nameOf(el)).hidden=!on;if(on){if(focus)el.focus({preventScroll:true});const list=el.parentElement;list.scrollLeft+=el.getBoundingClientRect().left-list.getBoundingClientRect().left-(list.clientWidth-el.offsetWidth)/2}}
  // Opening the brush on a touch screen means "let me paint", so the mirror takes the finger until the brush is put down.
  const touch=$('touch-edit');
  if(name==='brush'&&from!=='brush'&&matchMedia('(any-pointer:coarse)').matches){touchBefore=touch.checked;touch.checked=true;poke(touch,'change')}
  else if(from==='brush'&&name!=='brush'&&touchBefore!==null){touch.checked=touchBefore;touchBefore=null;poke(touch,'change')}
  if(name==='save'&&$('compare-mode').value==='original')compare(false);
  aim();
  // Start the new tool at its beginning, right under the mirror, whenever the page is already scrolled into the old one.
  const top=$('controls-title').getBoundingClientRect().bottom+8,line=stuck()?$('fit-stage').offsetHeight:0;
  if(from!==name&&(top<line-1||(fromCamera&&line)))window.scrollBy({top:top-line,behavior:'instant'});
  refresh();
}
for(const el of tabs){
  el.addEventListener('click',()=>openTab(nameOf(el)));
  el.addEventListener('keydown',e=>{const i=tabs.indexOf(el),n=tabs.length,go=e.key==='Home'?0:e.key==='End'?n-1:e.key===(rtl?'ArrowLeft':'ArrowRight')?(i+1)%n:e.key===(rtl?'ArrowRight':'ArrowLeft')?(i+n-1)%n:-1;if(go<0)return;e.preventDefault();openTab(nameOf(tabs[go]),true)});
}

/* 6 · The mirror: compare, drag, pinch, and the round handle */
const stuck=()=>getComputedStyle($('fit-stage')).position==='sticky';
function compare(on){$('compare-mode').value=on?'original':'styled';poke($('compare-mode'),'change')}
$('fit-original').addEventListener('click',()=>compare($('compare-mode').value!=='original'));
const grip=make('div',{className:'fit-grip',hidden:true}),ring=make('div',{className:'fit-ring',hidden:true});grip.setAttribute('aria-hidden','true');ring.setAttribute('aria-hidden','true');pan.append(grip,ring);
/* the drawn area inside the canvas border, in page pixels */
function glass(){const r=mirror.getBoundingClientRect(),edge=mirror.clientLeft,width=r.width-edge*2;return{left:r.left+edge,top:r.top+edge,scale:width/W}}
const centerOf=layer=>layer===layers.photo?[W/2,H/2]:[180+ +$(layer.x).value,145+ +$(layer.y).value];
function placeGrip(){
  const layer=target(),show=!!layer&&layer.on()&&$('compare-mode').value!=='original';grip.hidden=!show;if(!show)return;
  const fixed=layer===layers.photo,size=fixed?1:$(layer.size).value/100,turn=layer.angle?$(layer.angle).value*Math.PI/180:0,[cx,cy]=centerOf(layer),[gx,gy]=layer.grip;
  const x=Math.max(16,Math.min(W-16,cx+size*(gx*Math.cos(turn)-gy*Math.sin(turn)))),y=Math.max(60,Math.min(H-16,cy+size*(gx*Math.sin(turn)+gy*Math.cos(turn)))),k=(mirror.offsetWidth-mirror.clientLeft*2)/W;
  grip.style.left=mirror.offsetLeft+mirror.clientLeft+x*k+'px';grip.style.top=mirror.offsetTop+mirror.clientTop+y*k+'px';
}
const fingers=new Map();
let hold=null,frame=0;
function spread(){const p=[...fingers.values()],n=p.length,x=p.reduce((s,q)=>s+q.x,0)/n,y=p.reduce((s,q)=>s+q.y,0)/n;return{n,x,y,far:n>1?Math.hypot(p[1].x-p[0].x,p[1].y-p[0].y):0,turn:n>1?Math.atan2(p[1].y-p[0].y,p[1].x-p[0].x):0}}
const values=layer=>Object.fromEntries(idsOf(layer).map(id=>[id,+$(id).value]));
function grab(layer){hold={layer,start:values(layer),undo:hold?hold.undo:values(layer),at:spread()}}
const turned=(from,to)=>{let d=(to-from)*180/Math.PI;while(d>180)d-=360;while(d<-180)d+=360;return d};
function follow(){
  frame=0;if(!hold)return;const {layer,start,at}=hold,now=spread(),k=glass().scale,z=layer===layers.photo?start[layer.size]/100:1;
  put(layer.x,start[layer.x]+(now.x-at.x)/k/z);put(layer.y,start[layer.y]+(now.y-at.y)/k/z);
  if(now.n>1&&at.far>8){put(layer.size,start[layer.size]*now.far/at.far);if(layer.angle)put(layer.angle,start[layer.angle]+turned(at.turn,now.turn))}
  draw();
}
const soon=()=>{if(!frame)frame=requestAnimationFrame(hold&&hold.center?stretch:follow)};
/* Capture phase: the edition's own one-finger drag stays as a fallback and only handles the brush while this file runs. */
pan.addEventListener('pointerdown',e=>{
  const layer=target();if(e.target!==mirror||!layer)return;e.stopPropagation();
  if(e.button!==0||(e.pointerType==='touch'&&!$('touch-edit').checked)||fingers.size>1||hold?.center)return;
  if($('compare-mode').value==='original')compare(false);
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});mirror.setPointerCapture(e.pointerId);grab(layer);
},true);
pan.addEventListener('pointermove',e=>{if(!fingers.has(e.pointerId))return;fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});soon()},true);
function drop(back){cancelAnimationFrame(frame);frame=0;if(hold&&back){for(const [id,value] of Object.entries(hold.undo))$(id).value=value;draw()}hold=null;for(const id of fingers.keys())for(const el of [mirror,grip])if(el.hasPointerCapture(id))el.releasePointerCapture(id);fingers.clear();commit()}
function lift(e){if(!fingers.has(e.pointerId))return;if(e.type==='pointerup'){fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(hold?.center)stretch();else follow();fingers.delete(e.pointerId);if(fingers.size&&hold){grab(hold.layer);return}drop(false)}else drop(true)}
for(const type of ['pointerup','pointercancel','lostpointercapture'])pan.addEventListener(type,lift,true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hold){e.preventDefault();drop(true)}},true);
function stretch(){
  frame=0;if(!hold)return;const {layer,start,center,far,turn}=hold,p=[...fingers.values()][0],dx=p.x-center[0],dy=p.y-center[1];
  put(layer.size,start[layer.size]*Math.hypot(dx,dy)/far);if(layer.angle)put(layer.angle,start[layer.angle]+turned(turn,Math.atan2(dy,dx)));draw();
}
grip.addEventListener('pointerdown',e=>{
  const layer=target();if(e.button!==0||!layer||fingers.size)return;e.preventDefault();e.stopPropagation();
  const g=glass(),[cx,cy]=centerOf(layer),center=[g.left+cx*g.scale,g.top+cy*g.scale];
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});grip.setPointerCapture(e.pointerId);
  hold={layer,start:values(layer),undo:values(layer),center,far:Math.max(12,Math.hypot(e.clientX-center[0],e.clientY-center[1])),turn:Math.atan2(e.clientY-center[1],e.clientX-center[0])};
});
/* a ring shows how big the brush is */
pan.addEventListener('pointermove',e=>{const on=tab==='brush'&&e.target===mirror&&e.pointerType!=='touch';ring.hidden=!on;if(!on)return;const g=glass(),box=pan.getBoundingClientRect();ring.style.width=ring.style.height=$('brush-size').value*g.scale+'px';ring.style.left=e.clientX-box.left+pan.scrollLeft+'px';ring.style.top=e.clientY-box.top+pan.scrollTop+'px'});
pan.addEventListener('pointerleave',()=>{ring.hidden=true});

/* 7 · Keep every control showing the truth */
let queued=0;
function refresh(){if(!queued)queued=requestAnimationFrame(()=>{queued=0;
  for(const sync of pickers)sync();shadeName.textContent=$('color').selectedOptions[0].textContent;
  $('fit-undo').setAttribute('aria-disabled',String(tab!=='brush'&&!past.length));$('fit-redo').setAttribute('aria-disabled',String(tab!=='brush'&&!future.length));
  $('fit-original').setAttribute('aria-pressed',String($('compare-mode').value==='original'));
  $('fit-photo').hidden=!hasPhoto;$('clear').hidden=!hasPhoto;placeGrip()})}
room.addEventListener('input',refresh);
$('reset').addEventListener('click',()=>{touchBefore=null;aim();commit()});
const tabRow=controls.querySelector('.fit-tabs'),sized=new ResizeObserver(()=>{const root=document.documentElement.style;root.setProperty('--fit-stage',(stuck()?$('fit-stage').offsetHeight:0)+'px');root.setProperty('--fit-tabs',tabRow.offsetHeight+'px');placeGrip()});
sized.observe($('fit-stage'));sized.observe(tabRow);
$('sample').hidden=true; /* it did exactly what Clear photo does */

/* 8 · A new photo keeps the look and resets the placement. A refused file changes nothing but the photo. */
let kept='',fromCamera=false;
document.addEventListener('change',e=>{if(e.target===$('photo'))kept=look()},true);
document.addEventListener('salon:photo',({detail})=>{
  hasPhoto=detail==='ready';
  if(kept&&detail!=='cleared'){const state=JSON.parse(kept);if(detail==='ready')Object.assign(state.values,defaults);else Object.assign(state.values,{psize:defaults.psize,px:defaults.px,py:defaults.py});wear(JSON.stringify(state))}
  kept='';touchBefore=null;
  if(detail==='ready'&&fromCamera)openTab('hair',true);else aim();
  fromCamera=false;forget();
});

/* 9 · The selfie camera. It opens only from the button, records no sound, and is off whenever its window is closed. */
const box=$('selfie-room'),live=$('selfie-live'),still=$('selfie-still'),say=text=>{$('selfie-status').textContent=text},digits=new Intl.NumberFormat(document.documentElement.lang);
const mobile=matchMedia('(pointer:coarse)').matches;
let stream=null,visit=0,counting=0,facing='user',taken=false,mirrored=true;
const show=(...ids)=>{for(const id of ['selfie-shoot','selfie-use','selfie-again','selfie-retake','selfie-flip','selfie-app','selfie-timer-row'])$(id).hidden=!ids.includes(id)};
function off(){++visit;clearInterval(counting);counting=0;$('selfie-count').hidden=true;if(stream)for(const track of stream.getTracks())track.stop();stream=null;live.srcObject=null}
function wipe(){taken=false;still.hidden=true;still.width=still.height=1}
function trouble(why){off();say(words[why]);show(...(why==='unsupported'||why==='none'?[]:['selfie-again']),...(mobile?['selfie-app']:[]))}
async function on(){
  off();wipe();const mine=visit;show();
  if(!navigator.mediaDevices?.getUserMedia){trouble('unsupported');return}
  say(words.waiting);
  let next;
  try{next=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:facing,width:{ideal:1280},height:{ideal:960}}})}
  catch(error){if(mine===visit)trouble({NotAllowedError:'denied',SecurityError:'denied',NotFoundError:'none',OverconstrainedError:'none'}[error.name]||'busy');return}
  // The window may have closed while the browser was asking.
  if(mine!==visit||!box.open){for(const track of next.getTracks())track.stop();return}
  stream=next;const track=stream.getVideoTracks()[0];mirrored=(track.getSettings?.().facingMode||facing)!=='environment';
  track.addEventListener('ended',()=>{if(mine===visit&&!taken)trouble('busy')});
  live.classList.toggle('mirrored',mirrored);live.srcObject=stream;
  // The shutter appears once there is a picture to take. If the browser refuses to start the view, ask it once more.
  live.play().catch(()=>{});
  for(let tries=0;live.readyState<2&&tries<80;tries++){await new Promise(resolve=>setTimeout(resolve,100));if(mine!==visit)return;if(tries===10&&live.paused)live.play().catch(()=>{})}
  if(live.readyState<2){trouble('busy');return}
  let many=false;try{many=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput').length>1}catch{/* one camera is enough */}
  if(mine!==visit)return;
  say(words.live);ready.many=many&&mobile;ready();
}
function ready(){show('selfie-shoot','selfie-timer-row',...(ready.many?['selfie-flip']:[]))}
function shoot(){
  const vw=live.videoWidth,vh=live.videoHeight;if(!stream||!vw)return;
  const cut=Math.min(vw/W,vh/H),sw=W*cut,sh=H*cut,out=Math.min(1,1320/sh);
  still.width=Math.round(sw*out);still.height=Math.round(sh*out);const c=still.getContext('2d');
  if(mirrored){c.translate(still.width,0);c.scale(-1,1)}
  c.drawImage(live,(vw-sw)/2,(vh-sh)/2,sw,sh,0,0,still.width,still.height);
  taken=true;still.hidden=false;say(words.taken);show('selfie-use','selfie-retake');$('selfie-use').focus();
}
$('selfie').addEventListener('click',()=>{if(box.open)return;box.showModal();on()});
$('selfie-shoot').addEventListener('click',()=>{
  if(counting){clearInterval(counting);counting=0;$('selfie-count').hidden=true;say(words.live);return}
  if(!$('selfie-timer').checked){shoot();return}
  let left=3;const tick=()=>{if(!left){clearInterval(counting);counting=0;$('selfie-count').hidden=true;shoot();return}$('selfie-count').textContent=digits.format(left);$('selfie-count').hidden=false;say(digits.format(left));left--};
  counting=setInterval(tick,1000);tick();
});
$('selfie-retake').addEventListener('click',()=>{if(!stream){on();return}wipe();say(words.live);ready();$('selfie-shoot').focus()});
$('selfie-again').addEventListener('click',()=>{on();$('selfie-title').focus()});
$('selfie-flip').addEventListener('click',()=>{facing=facing==='user'?'environment':'user';on();$('selfie-title').focus()});
/* The browser reports a closed window a moment later, so the camera is switched off first. */
const shut=()=>{off();wipe();if(box.open)box.close()};
$('selfie-close').addEventListener('click',shut);
box.addEventListener('cancel',()=>{off()});
box.addEventListener('close',()=>{off();wipe();say('')});
/* Both ways in end at the page's own photo check, the same as a chosen file. */
function hand(file){const list=new DataTransfer();list.items.add(file);$('photo').files=list.files;poke($('photo'),'change')}
$('selfie-use').addEventListener('click',()=>{const mine=visit;still.toBlob(blob=>{if(mine!==visit)return;if(!blob){trouble('busy');return}fromCamera=true;shut();hand(new File([blob],'selfie.jpg',{type:'image/jpeg'}))},'image/jpeg',.93)});
$('selfie-app').addEventListener('click',()=>$('selfie-file').click());
$('selfie-file').addEventListener('change',()=>{const file=$('selfie-file').files[0];if(!file)return;shut();hand(file);$('selfie-file').value=''});
window.addEventListener('pagehide',shut);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&stream){off();if(taken)return;say('');show('selfie-again')}});

addEventListener('pageshow',e=>{if(e.persisted){aim();forget()}});
aim();forget();
})();
