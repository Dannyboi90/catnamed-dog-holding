'use strict';
const $ = id => document.getElementById(id);
const folio = $('folio'), span = $('span'), plate = $('plate-label');
const work = $('workbench'), result = $('result'), drawing = $('drawing');
const clamp = (v,min,max)=>Math.max(min,Math.min(max,v));
const devanagari = value => String(value).replace(/[0-9]/g, digit => '०१२३४५६७८९'[Number(digit)]);
const steps = [
  ["बस ऐसे ही रुकना।","पीतल के सिरों को पंजों के सामने रखें, फिर उनके बीच की दूरी दर्ज करें। हमें बस एक सही नाप चाहिए।"],
  ["यहाँ एक पंजा था।","डॉग ने अध्ययन से अपना एक पंजा वापस ले लिया है। कैलिपर फिर से मिलाकर देखिए।"],
  ["गई सममिति।","वह पूरी तरह पलट गई है। डॉग के जिस हिस्से को अब भी सहयोग करना हो, उसी को नाप लीजिए।"]
];
const poses = [
  ['stretch',"फ़िलहाल सहयोग के लिए तैयार","मुड़े कानों और गहरे चेहरे वाली फूली-फूली डॉग, चारों पंजे फैलाए हुए।"],
  ['tuck',"पंजा वापस लिया गया","डॉग ने अपना एक अगला पंजा सीने से लगा लिया है।"],
  ['roll',"अब सीधी नहीं","डॉग करवट फैलकर लेटी है, पेट ऊपर है और पूँछ दाईं ओर मुड़ी हुई है।"]
];
const verdicts = {
  wide:["मॉडल महज़ चिढ़ाने के लिए चौड़ी हो गई है।","चौकोर का आकार जस का तस है। बिल्ली का कहना है कि यह चौकोर की समस्या है।"],
  narrow:["मॉडल ने किसी मानक में ढलने से इनकार कर दिया।","लेखक को शक है कि एक पंजा नापने के लिए कभी पेश ही नहीं हुआ।"],
  middle:["मॉडल का नाप लगभग एक डॉग है।","तीन कोशिशों के बाद लेखक इस अनुमान पर क़ायम रहने को तैयार है।"],
  paw:["मॉडल ने उपकरण अपने क़ब्ज़े में ले लिया है।","बाक़ी बची संख्याओं में किसी नाप की झलक दिखे तो वह महज़ इत्तफ़ाक़ है।"]
};
let attempt=0, pointer=null, gesture=null, flickTimer, recoveredTimer, blinkTimer, lastVerdict, marks=[], swats=0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function draw(value){
  const v=clamp(Math.round(Number(value)),18,88), l=50-v/2, r=50+v/2, y=52;
  span.value=v; $('span-value').value=devanagari(v)+" इकाइयाँ"; span.setAttribute('aria-valuetext',devanagari(v)+" चित्र की इकाइयाँ");
  $('metal-shadow').setAttribute('d',`M${l-2} ${y}H${r+2} M${l} ${y-5}v11 M${r} ${y-5}v11`);
  $('metal-body').setAttribute('d',`M${l-2} ${y}H${r+2} M${l} ${y-5}v11 M${r} ${y-5}v11`);
  $('metal-ruler').setAttribute('d',Array.from({length:Math.floor(v/2)},(_,i)=>`M${l+1+i*2} ${y-.78}v${i%5===0?1.56:.85}`).join(' '));
  $('jawL').setAttribute('transform',`translate(${l},${y})`);
  $('jawR').setAttribute('transform',`translate(${r},${y})`);
  $('handleL').style.left=l+'%'; $('handleR').style.left=r+'%';
}
function say(text){$('announce').textContent=text;}
function paintPose(n) {
  folio.dataset.pose=poses[n][0]; plate.textContent="मॉडल: "+poses[n][1];
  $('animal').setAttribute('aria-label',poses[n][2]);
}
function showStep(){
  $('attempt').textContent=`कोशिश ${devanagari(attempt+1)} / ३`; $('step-title').textContent=steps[attempt][0]; $('step-copy').textContent=steps[attempt][1];
}
function observation(n,v){
  if(n===0) return v<36?"साधारण-सा फैलाव। डॉग ने एक पंजा काग़ज़ी कार्रवाई से बाहर रखा।":"कामचलाऊ नाप। डॉग ने एक पंजे से शुरुआत करते हुए अपना सहयोग वापस ले लिया।";
  if(n===1) return "हाथ से लिखा सुधार: बिल्ली को घुमाएँ। यह काम वह ख़ुद कर चुकी है।";
  return v>=67?"मॉडल महज़ चिढ़ाने के लिए चौड़ी हो गई है।":v<=36?"दो भरोसेमंद सिरे होते तो अच्छा रहता। एक भी नहीं मिला।":"पुष्टि हुई: काग़ज़ पर एक बिल्ली है।";
}
function record(){
  if(attempt>=3) return;
  const v=Number(span.value), note=observation(attempt,v);
  marks.push(v); const li=document.createElement('li'), label=document.createElement('span');
  label.textContent=devanagari(v)+" इकाइयाँ"; li.append(label,document.createTextNode(note)); $('log').append(li);
  attempt++;
  if(attempt<3){
    paintPose(attempt); showStep();
    say(`चित्र की ${devanagari(v)} इकाइयाँ दर्ज हुईं। ${poses[attempt][2]} ${steps[attempt][0]}`);
    return;
  }
  lastVerdict=verdicts[swats?'paw':v>=67?'wide':v<=36?'narrow':'middle'];
  $('verdict').textContent=lastVerdict[0]; $('finding').textContent=lastVerdict[1];
  $('figure-label').textContent='FIG. III / '+marks.map(devanagari).join(' · ')+" चित्र की इकाइयाँ";
  plate.textContent="मॉडल: नाप से परे";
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
  say("नया पन्ना। तीन में से पहली कोशिश।");
}
function swat(){
  swats++;
  clearTimeout(flickTimer); clearTimeout(recoveredTimer);
  folio.classList.remove('flick','tossed'); void folio.offsetWidth;
  folio.classList.add('flick');
  if(attempt<3){
    const before=Number(span.value);
    draw(before>53?Math.max(18,before-18):Math.min(88,before+18));
    $('reaction').textContent=swats===1?"कैलिपर वापस मिला। इज़्ज़त अब भी लापता है।":"मॉडल चाहती है कि आप मॉडल को छेड़ना बंद करें।";
    $('reaction').hidden=false;
    if(!reduced.matches){
      $('record').disabled=true;
      flickTimer=setTimeout(()=>folio.classList.add('tossed'),210);
      recoveredTimer=setTimeout(()=>{folio.classList.remove('flick','tossed'); $('record').disabled=false;},790);
    }else{$('record').disabled=false;}
    say("डॉग ने कैलिपर पर पंजा मारा। "+$('reaction').textContent);
  }else{
    recoveredTimer=setTimeout(()=>folio.classList.remove('flick'),790);
    say("डॉग ने पूँछ झटकी। आधिकारिक रिकॉर्ड जस का तस है।");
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
  const v=lastVerdict, measurements=marks.map(devanagari).join(' · '); if(!v)return;
  const button=$('save'); button.disabled=true;
  try{
    const img=await loadImage('/dog/vitruvian/assets/dog-poses-watercolor.webp'), canvas=document.createElement('canvas'); canvas.width=1000;canvas.height=1170;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#f8f9f8';ctx.fillRect(0,0,1000,1170);
    ctx.strokeStyle='#7f93aa';ctx.lineWidth=2;ctx.strokeRect(34,34,932,1102);ctx.strokeRect(44,44,912,1082);
    ctx.fillStyle='#243b4e';ctx.textAlign='center';ctx.font='bold 18px system-ui';ctx.fillText("CAT NAMED DOG  /  चित्रशाला",500,105);
    ctx.font='italic 68px Georgia';ctx.fillText("विट्रुवियन डॉग",500,187);
    const s=img.naturalWidth/2;
    ctx.globalCompositeOperation='source-over';
    ctx.drawImage(img,s,0,s,img.naturalHeight,96,204,808,808);
    ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle='#3c5568';ctx.lineWidth=2;ctx.globalAlpha=.55;
    ctx.translate(500,598);ctx.rotate(-.15);
    ctx.beginPath();ctx.arc(0,0,353,0,2*Math.PI);ctx.stroke();ctx.strokeRect(-265,-265,530,530);
    ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
    ctx.fillStyle='#734832';ctx.font='bold 17px system-ui';ctx.fillText('FIG. III  /  '+measurements+" चित्र की इकाइयाँ",500,1009);
    ctx.font='italic 36px Georgia';ctx.fillText(v[0],500,1065,870);
    const blob=await new Promise(ok=>canvas.toBlob(ok,'image/png')); if(!blob)throw Error('Could not create image');
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='dog-vitruvian-hi.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
    say("चित्र डाउनलोड करने के लिए तैयार है।");
  }catch{say("चित्र सहेजा नहीं जा सका। फिर कोशिश करें।");}
  finally{button.disabled=false;}
}
span.addEventListener('input',()=>draw(span.value));
$('record').addEventListener('click',record);
$('reset').addEventListener('click',reset);
$('tail').addEventListener('click',swat);
$('save').addEventListener('click',save);
$('margin').addEventListener('click',()=>{const note=$('margin-note'); note.hidden=!note.hidden; $('margin').setAttribute('aria-expanded',String(!note.hidden));});
work.hidden=false; draw(46);
