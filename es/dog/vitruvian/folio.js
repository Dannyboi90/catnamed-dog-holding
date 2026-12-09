'use strict';
const $ = id => document.getElementById(id);
const folio = $('folio'), span = $('span'), plate = $('plate-label');
const work = $('workbench'), result = $('result'), drawing = $('drawing');
const clamp = (v,min,max)=>Math.max(min,Math.min(max,v));
const steps = [
  ["No te muevas.","Alinea las puntas de latón con las patas y anota la distancia. Con una sola medida buena nos apañamos."],
  ["Aquí había una pata.","Dog ha retirado una pata del estudio. Intenta alinear el calibre otra vez."],
  ["Hasta aquí llegó la simetría.","Se ha dado la vuelta del todo. Mide la parte de Dog que aún esté dispuesta a colaborar."]
];
const poses = [
  ['stretch',"COLABORADORA, DE MOMENTO","Dog, una gata esponjosa de cara oscura y orejas plegadas, estirando las cuatro patas."],
  ['tuck',"PATA RETIRADA","Dog ha recogido una pata delantera contra el pecho."],
  ['roll',"LA VERTICALIDAD HA TERMINADO","Dog está tumbada de lado, panza arriba y con la cola enroscada a la derecha."]
];
const verdicts = {
  wide:["La modelo se ha ensanchado por puro despecho.","El cuadrado sigue midiendo exactamente lo mismo. La gata insiste en que eso es problema del cuadrado."],
  narrow:["La modelo no ha querido ajustarse a la norma.","El autor sospecha que una de las patas nunca estuvo disponible para la medición."],
  middle:["La modelo mide aproximadamente una Dog.","Tras tres intentos, el autor se atreve a defender esa estimación."],
  paw:["La modelo se ha incautado del instrumental.","Cualquier parecido entre las cifras restantes y una medición es pura coincidencia."]
};
let attempt=0, pointer=null, gesture=null, flickTimer, recoveredTimer, blinkTimer, lastVerdict, marks=[], swats=0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function draw(value){
  const v=clamp(Math.round(Number(value)),18,88), l=50-v/2, r=50+v/2, y=52;
  span.value=v; $('span-value').value=v+" unidades"; span.setAttribute('aria-valuetext',v+" unidades de dibujo");
  $('metal-shadow').setAttribute('d',`M${l-2} ${y}H${r+2} M${l} ${y-5}v11 M${r} ${y-5}v11`);
  $('metal-body').setAttribute('d',`M${l-2} ${y}H${r+2} M${l} ${y-5}v11 M${r} ${y-5}v11`);
  $('metal-ruler').setAttribute('d',Array.from({length:Math.floor(v/2)},(_,i)=>`M${l+1+i*2} ${y-.78}v${i%5===0?1.56:.85}`).join(' '));
  $('jawL').setAttribute('transform',`translate(${l},${y})`);
  $('jawR').setAttribute('transform',`translate(${r},${y})`);
  $('handleL').style.left=l+'%'; $('handleR').style.left=r+'%';
}
function say(text){$('announce').textContent=text;}
function paintPose(n) {
  folio.dataset.pose=poses[n][0]; plate.textContent="MODELO: "+poses[n][1];
  $('animal').setAttribute('aria-label',poses[n][2]);
}
function showStep(){
  $('attempt').textContent=`INTENTO ${attempt+1} DE 3`; $('step-title').textContent=steps[attempt][0]; $('step-copy').textContent=steps[attempt][1];
}
function observation(n,v){
  if(n===0) return v<36?"Una medida modesta. Dog deja una pata fuera del acta.":"Una medida aprovechable. Dog retira su colaboración, empezando por una pata.";
  if(n===1) return "Corrección manuscrita: girar a la gata. La gata ya se ha encargado.";
  return v>=67?"La modelo se ha ensanchado por puro despecho.":v<=36?"Vendrían bien dos extremos fiables. No hubo ninguno.":"Confirmado: hay una gata encima del papel.";
}
function record(){
  if(attempt>=3) return;
  const v=Number(span.value), note=observation(attempt,v);
  marks.push(v); const li=document.createElement('li'), label=document.createElement('span');
  label.textContent=v+" unidades"; li.append(label,document.createTextNode(note)); $('log').append(li);
  attempt++;
  if(attempt<3){
    paintPose(attempt); showStep();
    say(`Anotadas ${v} unidades de dibujo. ${poses[attempt][2]} ${steps[attempt][0]}`);
    return;
  }
  lastVerdict=verdicts[swats?'paw':v>=67?'wide':v<=36?'narrow':'middle'];
  $('verdict').textContent=lastVerdict[0]; $('finding').textContent=lastVerdict[1];
  $('figure-label').textContent='FIG. III / '+marks.join(' · ')+" UNIDADES DE DIBUJO";
  plate.textContent="MODELO: IMPOSIBLE DE MEDIR";
  folio.classList.add('finished');
  // Keep the notes in view below the plate; only the measuring controls retire.
  work.classList.add('retired'); $('reaction').hidden=true;
  result.hidden=false; work.after(result); work.before(result);
  $('result-title').focus({preventScroll:true}); $('result-title').scrollIntoView({block:'nearest'});
  say(lastVerdict[0]);
}
function reset(){
  attempt=0; marks=[]; swats=0; pointer=null; gesture=null; lastVerdict=null;
  clearTimeout(flickTimer); clearTimeout(recoveredTimer); clearTimeout(blinkTimer);
  folio.classList.remove('finished','tossed','flick','dragging');
  result.hidden=true; work.classList.remove('retired');
  $('log').replaceChildren(); $('reaction').hidden=true;
  $('margin-note').hidden=true; $('margin').setAttribute('aria-expanded','false'); $('record').disabled=false;
  paintPose(0); draw(46); showStep(); span.focus({preventScroll:true});
  say("Página nueva. Primer intento de tres.");
}
function swat(){
  swats++;
  clearTimeout(flickTimer); clearTimeout(recoveredTimer);
  folio.classList.remove('flick','tossed'); void folio.offsetWidth;
  folio.classList.add('flick');
  if(attempt<3){
    const before=Number(span.value);
    draw(before>53?Math.max(18,before-18):Math.min(88,before+18));
    $('reaction').textContent=swats===1?"Calibre recuperado. La dignidad sigue sin aparecer.":"La modelo solicita que dejes de tocar a la modelo.";
    $('reaction').hidden=false;
    if(!reduced.matches){
      $('record').disabled=true;
      flickTimer=setTimeout(()=>folio.classList.add('tossed'),210);
      recoveredTimer=setTimeout(()=>{folio.classList.remove('flick','tossed'); $('record').disabled=false;},790);
    }else{$('record').disabled=false;}
    say("Dog ha soltado un zarpazo al calibre. "+$('reaction').textContent);
  }else{
    recoveredTimer=setTimeout(()=>folio.classList.remove('flick'),790);
    say("Dog mueve la cola. El acta oficial queda como estaba.");
  }
}
function begin(e,side){
  if(attempt>=3||pointer!==null||e.button!==0)return;
  e.preventDefault(); pointer=e.pointerId;
  gesture={x:e.clientX,v:Number(span.value),width:drawing.getBoundingClientRect().width,side};
  e.currentTarget.setPointerCapture(pointer); folio.classList.add('dragging');
}
function move(e){
  if(pointer!==e.pointerId||!gesture)return;
  draw(gesture.v+200*gesture.side*(e.clientX-gesture.x)/gesture.width);
}
function end(e){
  if(pointer!==e.pointerId)return;
  pointer=null; gesture=null; folio.classList.remove('dragging');
}
for(const [id,side] of [['handleL',-1],['handleR',1]]){
  const handle=$(id); handle.addEventListener('pointerdown',e=>begin(e,side));
  handle.addEventListener('pointermove',move);
  for(const event of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(event,end);
}
function loadImage(src){return new Promise((ok,fail)=>{const image=new Image();image.onload=()=>ok(image);image.onerror=fail;image.src=src;});}
async function save(){
  const v=lastVerdict, measurements=marks.join(' · '); if(!v)return;
  const button=$('save'); button.disabled=true;
  try{
    const img=await loadImage('/dog/vitruvian/assets/dog-poses-watercolor.webp'), canvas=document.createElement('canvas'); canvas.width=1000;canvas.height=1170;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#f8f9f8';ctx.fillRect(0,0,1000,1170);
    ctx.strokeStyle='#7f93aa';ctx.lineWidth=2;ctx.strokeRect(34,34,932,1102);ctx.strokeRect(44,44,912,1082);
    ctx.fillStyle='#243b4e';ctx.textAlign='center';ctx.font='bold 18px system-ui';ctx.fillText("CAT NAMED DOG  /  ESTUDIO DE DIBUJO",500,105);
    ctx.font='italic 68px Georgia';ctx.fillText("Dog de Vitruvio",500,187);
    const s=img.naturalWidth/2;
    ctx.globalCompositeOperation='source-over';
    ctx.drawImage(img,s,0,s,img.naturalHeight,96,204,808,808);
    ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle='#3c5568';ctx.lineWidth=2;ctx.globalAlpha=.55;
    ctx.translate(500,598);ctx.rotate(-.15);
    ctx.beginPath();ctx.arc(0,0,353,0,2*Math.PI);ctx.stroke();ctx.strokeRect(-265,-265,530,530);
    ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
    ctx.fillStyle='#734832';ctx.font='bold 17px system-ui';ctx.fillText('FIG. III  /  '+measurements+" UNIDADES DE DIBUJO",500,1009);
    ctx.font='italic 36px Georgia';ctx.fillText(v[0],500,1065,870);
    const blob=await new Promise(ok=>canvas.toBlob(ok,'image/png')); if(!blob)throw Error('Could not create image');
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='dog-de-vitruvio-lamina.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
    say("La lámina ilustrada está lista para descargar.");
  }catch{say("No se ha podido guardar la lámina. Vuelve a intentarlo.");}
  finally{button.disabled=false;}
}
span.addEventListener('input',()=>draw(span.value));
$('record').addEventListener('click',record);
$('reset').addEventListener('click',reset);
$('tail').addEventListener('click',swat);
$('save').addEventListener('click',save);
$('margin').addEventListener('click',()=>{const note=$('margin-note'); note.hidden=!note.hidden; $('margin').setAttribute('aria-expanded',String(!note.hidden));});
work.hidden=false; draw(46);
