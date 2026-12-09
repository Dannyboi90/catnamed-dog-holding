'use strict';
const $ = id => document.getElementById(id);
const folio = $('folio'), span = $('span'), plate = $('plate-label');
const work = $('workbench'), result = $('result'), drawing = $('drawing');
const clamp = (v,min,max)=>Math.max(min,Math.min(max,v));
const steps = [
  ["ذرا ایسے ہی ٹھہرو۔","پیتل کے سروں کو پنجوں کے برابر لائیں، پھر ان کے بیچ کی دوری لکھ لیں۔ ایک ٹھیک ٹھاک پیمائش کافی ہے۔"],
  ["ابھی تو یہاں پنجہ تھا۔","ڈاگ نے مطالعے سے اپنا ایک پنجہ واپس لے لیا ہے۔ پیمائشی پرکار پھر سے برابر کرنے کی کوشش کریں۔"],
  ["یہ رہی آپ کی ہم آہنگی۔","وہ پوری کی پوری پلٹ گئی ہے۔ ڈاگ کا جو حصہ اب بھی تعاون پر آمادہ ہے، اسی کو ناپ لیں۔"]
];
const poses = [
  ['stretch',"فی الحال تعاون پر آمادہ","ڈاگ، گھنے بالوں والی گہرے چہرے کی بلی، مڑے ہوئے کانوں کے ساتھ چاروں پنجے پھیلائے ہوئے ہے۔"],
  ['tuck',"پنجہ واپس لے لیا گیا","ڈاگ نے اگلا ایک پنجہ سمیٹ کر سینے سے لگا لیا ہے۔"],
  ['roll',"اب سیدھی نہیں رہی","ڈاگ پہلو کے بل پھیلی ہے، پیٹ اوپر کی طرف ہے اور دم دائیں طرف مڑی ہوئی ہے۔"]
];
const verdicts = {
  wide:["زیرِ مطالعہ بلی محض چڑانے کی خاطر اور چوڑی ہو گئی ہے۔","مربع کا ناپ اب بھی وہی ہے۔ بلی کا اصرار ہے کہ یہ مربع کا مسئلہ ہے۔"],
  narrow:["زیرِ مطالعہ بلی نے کسی معیار میں ڈھلنے سے انکار کر دیا۔","لکھنے والے کو شک ہے کہ ایک پنجہ سرے سے پیمائش کے لیے دستیاب ہی نہ تھا۔"],
  middle:["زیرِ مطالعہ بلی تقریباً ایک عدد ڈاگ ہے۔","تین کوششوں کے بعد لکھنے والا اسی اندازے پر قائم رہنے کے لیے تیار ہے۔"],
  paw:["زیرِ مطالعہ بلی نے آلہ اپنے قبضے میں لے لیا ہے۔","باقی ماندہ اعداد کا کسی پیمائش سے ملنا محض اتفاق ہو گا۔"]
};
let attempt=0, pointer=null, gesture=null, flickTimer, recoveredTimer, blinkTimer, lastVerdict, marks=[], swats=0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function draw(value){
  const v=clamp(Math.round(Number(value)),18,88), l=50-v/2, r=50+v/2, y=52;
  span.value=v; $('span-value').value=v+" اکائیاں"; span.setAttribute('aria-valuetext',v+" تصویری اکائیاں");
  $('metal-shadow').setAttribute('d',`M${l-2} ${y}H${r+2} M${l} ${y-5}v11 M${r} ${y-5}v11`);
  $('metal-body').setAttribute('d',`M${l-2} ${y}H${r+2} M${l} ${y-5}v11 M${r} ${y-5}v11`);
  $('metal-ruler').setAttribute('d',Array.from({length:Math.floor(v/2)},(_,i)=>`M${l+1+i*2} ${y-.78}v${i%5===0?1.56:.85}`).join(' '));
  $('jawL').setAttribute('transform',`translate(${l},${y})`);
  $('jawR').setAttribute('transform',`translate(${r},${y})`);
  $('handleL').style.left=l+'%'; $('handleR').style.left=r+'%';
}
function say(text){$('announce').textContent=text;}
function paintPose(n) {
  folio.dataset.pose=poses[n][0]; plate.textContent="زیرِ مطالعہ بلی: "+poses[n][1];
  $('animal').setAttribute('aria-label',poses[n][2]);
}
function showStep(){
  $('attempt').textContent=`تین میں سے کوشش ${attempt+1}`; $('step-title').textContent=steps[attempt][0]; $('step-copy').textContent=steps[attempt][1];
}
function observation(n,v){
  if(n===0) return v<36?"درمیانی سا پھیلاؤ۔ ڈاگ نے ایک پنجہ کاغذی کارروائی سے باہر رکھا ہے۔":"پیمائش کام کی نکل آئی۔ ڈاگ نے تعاون واپس لینا شروع کر دیا ہے۔ پہلے ایک پنجہ۔";
  if(n===1) return "ہاتھ سے درج تصحیح: بلی کو گھمائیں۔ بلی نے یہ کام خود ہی نمٹا دیا ہے۔";
  return v>=67?"زیرِ مطالعہ بلی محض چڑانے کی خاطر اور چوڑی ہو گئی ہے۔":v<=36?"دو قابلِ بھروسا سرے ہوتے تو اچھا تھا۔ دونوں میں سے ایک بھی دستیاب نہ تھا۔":"تصدیق ہو گئی: کاغذ پر ایک بلی ہے۔";
}
function record(){
  if(attempt>=3) return;
  const v=Number(span.value), note=observation(attempt,v);
  marks.push(v); const li=document.createElement('li'), label=document.createElement('span');
  label.textContent=v+" اکائیاں"; li.append(label,document.createTextNode(note)); $('log').append(li);
  attempt++;
  if(attempt<3){
    paintPose(attempt); showStep();
    say(`تصویری اکائیاں درج ہوئیں: ${v}۔ ${poses[attempt][2]} ${steps[attempt][0]}`);
    return;
  }
  lastVerdict=verdicts[swats?'paw':v>=67?'wide':v<=36?'narrow':'middle'];
  $('verdict').textContent=lastVerdict[0]; $('finding').textContent=lastVerdict[1];
  $('figure-label').textContent='FIG. III / '+marks.join(' · ')+" تصویری اکائیاں";
  plate.textContent="زیرِ مطالعہ بلی: ناپنا ممکن نہیں";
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
  say("نیا صفحہ۔ تین میں سے پہلی کوشش۔");
}
function swat(){
  swats++;
  clearTimeout(flickTimer); clearTimeout(recoveredTimer);
  folio.classList.remove('flick','tossed'); void folio.offsetWidth;
  folio.classList.add('flick');
  if(attempt<3){
    const before=Number(span.value);
    draw(before>53?Math.max(18,before-18):Math.min(88,before+18));
    $('reaction').textContent=swats===1?"پرکار واپس مل گئی۔ عزت اب بھی لاپتا ہے۔":"زیرِ مطالعہ بلی چاہتی ہے کہ زیرِ مطالعہ بلی کو مزید نہ چھیڑا جائے۔";
    $('reaction').hidden=false;
    if(!reduced.matches){
      $('record').disabled=true;
      flickTimer=setTimeout(()=>folio.classList.add('tossed'),210);
      recoveredTimer=setTimeout(()=>{folio.classList.remove('flick','tossed'); $('record').disabled=false;},790);
    }else{$('record').disabled=false;}
    say("ڈاگ نے پنجہ مار کر پرکار ہٹا دی۔ "+$('reaction').textContent);
  }else{
    recoveredTimer=setTimeout(()=>folio.classList.remove('flick'),790);
    say("ڈاگ نے دم ہلائی۔ باضابطہ ریکارڈ میں کوئی تبدیلی نہیں۔");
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
    ctx.fillStyle='#243b4e';ctx.textAlign='center';ctx.font='bold 18px system-ui';ctx.fillText("CAT NAMED DOG  /  مصوری کا کمرہ",500,105);
    ctx.font='italic 68px Georgia';ctx.fillText("وٹروویئن ڈاگ",500,187);
    const s=img.naturalWidth/2;
    ctx.globalCompositeOperation='source-over';
    ctx.drawImage(img,s,0,s,img.naturalHeight,96,204,808,808);
    ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle='#3c5568';ctx.lineWidth=2;ctx.globalAlpha=.55;
    ctx.translate(500,598);ctx.rotate(-.15);
    ctx.beginPath();ctx.arc(0,0,353,0,2*Math.PI);ctx.stroke();ctx.strokeRect(-265,-265,530,530);
    ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
    ctx.fillStyle='#734832';ctx.font='bold 17px system-ui';ctx.fillText('FIG. III  /  '+measurements+" تصویری اکائیاں",500,1009);
    ctx.font='italic 36px Georgia';ctx.fillText(v[0],500,1065,870);
    const blob=await new Promise(ok=>canvas.toBlob(ok,'image/png')); if(!blob)throw Error('Could not create image');
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='dog-vitruvian-ur.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
    say("بنائی گئی تصویر ڈاؤن لوڈ کے لیے تیار ہے۔");
  }catch{say("تصویر محفوظ نہیں ہو سکی۔ دوبارہ کوشش کریں۔");}
  finally{button.disabled=false;}
}
span.addEventListener('input',()=>draw(span.value));
$('record').addEventListener('click',record);
$('reset').addEventListener('click',reset);
$('tail').addEventListener('click',swat);
$('save').addEventListener('click',save);
$('margin').addEventListener('click',()=>{const note=$('margin-note'); note.hidden=!note.hidden; $('margin').setAttribute('aria-expanded',String(!note.hidden));});
work.hidden=false; draw(46);
