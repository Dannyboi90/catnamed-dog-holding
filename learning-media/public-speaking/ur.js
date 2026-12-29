
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"کمرہ 01 سے شروع کرو، پھر کمرہ 02 میں جاؤ اور مشق کا ایک سوال آزماؤ۔","10":"کمروں 01 سے 04 تک دیکھو، پھر کہانی کے چار حصے ترتیب دو اور ایک مثال کی مشق کرو۔","15":"کمرے 01، 06، 07، 08 اور 09 آزماؤ، ویب کیم اور سلائیڈ مناظر کا موازنہ کرو، پھر آخری جملے کی مشق کرو۔ باقی کمرے جب چاہو دیکھو۔"};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='جانچنے سے پہلے چار حصے چنو۔';return;}if(new Set(values).size!==4){result.textContent='ایک جملہ ایک سے زیادہ بار آیا ہے۔ چاروں جملے صرف ایک ایک بار استعمال کرو۔';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='اچھی ترتیب: صورت حال بتاؤ، حیرت دکھاؤ، اہمیت سمجھاؤ، پھر اگلی جانچ کے ساتھ حل تجویز کرو۔ اختتام اب بھی تحقیق ہے، کامیابی کا دعویٰ نہیں۔';}else{result.textContent=['مسئلے سے پہلے کی معمول کی صورت حال سے آغاز کرو۔','پھر غیر متوقع دشواری آتی ہے؛ اہمیت بتانے سے پہلے واضح کرو کیا بدلا۔','اب سمجھاؤ یہ دشواری لوگوں کے لیے کیوں اہم ہے۔','بغیر ناپے ہوئے نتیجے کا وعدہ کرنے کے بجائے ردِعمل اور اگلی جانچ سے اختتام کرو۔'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='کہانی شروع سے ہوئی۔ چار حصے چنو۔';});
const scenes={stage:{title:'تصویری اسٹیج جس میں مقرر اور سلائیڈ نظر آتے ہیں',caption:'اسٹیج: مقرر اور سلائیڈ نظر آتے ہیں۔ زبانی نشانیاں دو تاکہ معلومات اشاروں یا اسکرین کو دیکھنے پر منحصر نہ ہو۔',result:'جو دستیاب ہے: آواز، نظر آنے والی سلائیڈ یا اشارے۔ جو غیر یقینی ہے: ہر شخص مواد سمجھتا ہے یا نہیں۔ قابلِ رسائی زبانی وضاحت اور سوال کا موقع دو۔',groups:['dsp-figure','dsp-slide']},camera:{title:'آن لائن سلائیڈ اور چھوٹے مقرر کے فریم کی تصویر',caption:'ویبینار: کیپشن استعمال کرو، ضروری متن بلند آواز سے پڑھو اور کیمرے کے بغیر شرکت دو۔',result:'نظر آنے والے اشارے باری سے گفتگو میں مدد کر سکتے ہیں۔ توجہ ثابت نہیں کرتے۔ شرکت کا متبادل راستہ دو، مائیکروفون کی وضاحت یقینی بناؤ اور دیکھو اہم بصری بات بیان ہوئی ہے۔',groups:['dsp-figure','dsp-slide']},audio:{title:'آن لائن میٹنگ کے چھوٹے فریم میں مائیکروفون کی تصویر',caption:'آواز اور کیپشن: بصری معلومات تب تک دستیاب نہیں جب تک تم انہیں زبانی اور تحریری طور پر بیان نہ کرو۔',result:'واضح آواز، درست کیپشن اور زبانی نشانیاں اہم ہیں۔ ضروری سلائیڈ ہو تو مرکزی نکتہ بیان کرو اور قابلِ رسائی نوٹس شیئر کرو۔ مفید سوال کے لیے کیمرا لازم نہیں۔',groups:['dsp-audio']},chat:{title:'بغیر کیمرے کی تحریری چیٹ کی تصویر',caption:'کیمرا بند: چیٹ کا پیغام شرکت کا الگ راستہ دیتا ہے۔',result:'مفید سوال بلند آواز سے پڑھو یا حساس تفصیل ظاہر کیے بغیر احترام سے خلاصہ کرو۔ لکھنے کا وقت اور بعد میں جواب کا متبادل ذریعہ دو۔ کیمرے کی حالت سمجھ یا کوشش کا فیصلہ نہیں کرتی۔',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'تمام اعداد درست ہیں، مگر متعدد لیبل اور دہرائے گئے انداز بصری ترجیح واضح نہیں کرتے۔ بنیادی پیغام کون سا عدد دیتا ہے؟':'مرکوز ڈیزائن تعداد اور مشترک کل بنیاد نمایاں کرتا ہے؛ بارز ایک ہی پیمانہ استعمال کرتی ہیں۔ نسبتی تبدیلی اختیاری سیاق ہے، بنیادی پیغام نہیں۔';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['آغاز','مثال اور اہمیت','مطلب','اگلا قدم'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[خالی]')).join('\n\n'):'تمہارا خاکہ یہاں آئے گا۔';status.textContent=parts.some(Boolean)?'خاکہ اسی صفحے پر تیار ہوا۔ اندراجات بدلے جا سکتے ہیں۔':'ابھی کوئی متن داخل نہیں کیا گیا۔';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='تمہارا خاکہ یہاں آئے گا۔';status.textContent='خاکہ اور خود جانچ مٹا دی گئی۔';}
q('[data-dsp-clear]').addEventListener('click',clear);draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);window.addEventListener('pagehide',clear);
})();

;

(()=> {
 const host=document.getElementById('speaking');
 if(!host)return;
 const q=s=>host.querySelector(s),qa=s=>[...host.querySelectorAll(s)];
 // Visual timing simulation. Full equivalent text remains visible independently.
 let timeouts=[], frame=0;
 const timingStatus=q('[data-sp-timing-status]'), second=q('[data-sp-second]'), progress=q('[data-sp-progress]');
 function stopVisual(){timeouts.forEach(clearTimeout);timeouts=[];cancelAnimationFrame(frame);second.classList.remove('sp-pending');progress.style.width='0%';}
 q('[data-sp-play]').addEventListener('click',()=>{
   stopVisual();
   const paced=q('input[name="dog-pause-mode"]:checked').value==='paced';
   const duration=paced?3400:1400,start=performance.now();
   second.classList.add('sp-pending');
   timingStatus.textContent=paced?'پہلے جملے کے بعد دو سیکنڈ کے بامقصد وقفے کی نقل ہو رہی ہے۔':'بغیر طے شدہ وقفے کے مسلسل انداز کی نقل ہو رہی ہے۔';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'وقت بندی کی مشق مکمل: بامقصد وقفے نے فقروں کو الگ کیا۔':'وقت بندی کی مشق مکمل: فقروں کے درمیان کوئی طے شدہ وقفہ نہیں تھا۔';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='دوبارہ ترتیب دی گئی۔ اندازِ بیان منتخب کرکے بصری مشق چلائیں۔';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'فرضی مصورانہ پیش کنندہ لینس کی طرف ہے۔',obs:'مشاہدہ: پیش کنندہ کیمرے کی طرف ہے۔ صرف اس بنیاد پر اس کے جذبات یا شرکت کا نتیجہ نہیں نکالا جا سکتا۔',context:'سیاق: پیش کنندہ دور کے سامعین سے بات کر رہا ہے۔ لینس کی طرف دیکھنا پیشکش کا انتخاب ہے، اعتماد کا ثبوت نہیں۔'},
  screen:{label:'ایک فرضی مقرر کا سادہ خاکہ ایک طرف دیکھتا ہے۔',obs:'مشاہدہ: مقرر کی نظر ایک طرف ہے۔ ہمیں معلوم نہیں کیوں۔',context:'دو ممکنہ حالات: مقرر جواب دینے سے پہلے دوسری اسکرین پر تحریری کیپشن پڑھ رہا ہو سکتا ہے، یا باقی وقت دیکھ رہا ہو سکتا ہے۔ صرف نظر سے معلوم نہیں ہوتا کہ کون سی وضاحت درست ہے۔'},
  off:{label:'کیمرہ بند ہے؛ شریک چیٹ میں مثال مانگتا ہے۔',obs:'مشاہدہ: چہرے کا کوئی اشارہ موجود نہیں، لیکن شریک نے سوال پوچھا ہے۔',context:'سیاق: شریک نے ایک مفید اضافی سوال پوچھنے کے لیے چیٹ منتخب کی ہے۔ کیمرہ بند ہے؛ اس کی شرکت پھر بھی بامعنی ہو سکتی ہے۔'}
 };
 let current='lens';
 qa('[data-sp-scene]').forEach(btn=>btn.addEventListener('click',()=>{
  current=btn.dataset.spScene;
  qa('[data-sp-scene]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  q('[data-sp-avatar]').style.display=current==='off'?'none':'';
  q('[data-sp-chat]').style.display=current==='off'?'':'none';
  q('[data-sp-eyes]').setAttribute('transform',current==='screen'?'translate(6 0)':'translate(0 0)');
  q('#sp-scene-desc').textContent=scenes[current].label;
  q('[data-sp-observation]').textContent=scenes[current].obs;
  q('#sp-context').hidden=true;q('[data-sp-reveal]').setAttribute('aria-expanded','false');
 }));
 q('[data-sp-reveal]').addEventListener('click',()=>{
   const panel=q('#sp-context'),expanded=panel.hidden;
   q('[data-sp-context]').textContent=scenes[current].context;
   panel.hidden=!expanded;q('[data-sp-reveal]').setAttribute('aria-expanded',String(expanded));
 });
 // Local-only rehearsal. No fetch, upload, account, cloud speech service, or camera.
 const record=q('[data-sp-record]'),stop=q('[data-sp-stop]'),listen=q('[data-sp-listen]'),clear=q('[data-sp-clear]'),save=q('[data-sp-save]'),local=q('[data-sp-local]'),status=q('[data-sp-record-status]');
 let stream=null,rec=null,chunks=[],blob=null,url=null,timer=0,requesting=false,leaving=false,epoch=0;
 const supported=window.isSecureContext&&navigator.mediaDevices&&typeof navigator.mediaDevices.getUserMedia==='function'&&typeof MediaRecorder==='function';
 function stopTracks(s){if(s)s.getTracks().forEach(t=>t.stop());}
 function erase(){local.pause();local.removeAttribute('src');local.load();local.hidden=true;if(url)URL.revokeObjectURL(url);url=null;blob=null;}
 function controls(){const active=rec&&rec.state!=='inactive';record.disabled=!supported||requesting||!!rec||leaving||document.hidden;stop.disabled=!active;listen.disabled=clear.disabled=save.disabled=!blob||requesting||active;}
 async function begin(){
   if(!supported||requesting||rec||leaving||document.hidden)return;
   const token=++epoch;requesting=true;controls();status.textContent='مائیکروفون کی اجازت کا انتظار…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='ریکارڈنگ ناکام۔ دوبارہ کوشش کریں یا بغیر ریکارڈنگ مشق کریں۔';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='ریکارڈنگ رک گئی۔ کلپ سنیں، مٹائیں یا آلے پر محفوظ کریں۔';}
       else{status.textContent='کوئی آڈیو ریکارڈ نہیں ہوا۔ دوبارہ کوشش کریں یا بلند آواز میں پڑھیں۔';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='مقامی ریکارڈنگ جاری ہے۔ مکمل ہونے پر روکیں منتخب کریں؛ مائیکروفون 60 سیکنڈ بعد خود بخود بند ہو جائے گا۔';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='مائیکروفون دستیاب نہیں یا اجازت مسترد ہوئی۔ پھر بھی متن سے مشق کر سکتے ہیں۔';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='ریکارڈنگ رک گئی۔ مقامی پلے بیک تیار ہو رہا ہے…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='پلے بیک شروع کرنے کے لیے آڈیو پلیئر استعمال کریں۔');});
 clear.addEventListener('click',()=>{erase();status.textContent='ریکارڈنگ مٹا دی گئی۔';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='محفوظ کرنے کی درخواست ہوئی۔ اپنے آلے کا ڈاؤن لوڈ فولڈر دیکھیں۔';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='ریکارڈنگ مٹا دی گئی اور مائیکروفون کی زیرِ التوا اجازت کی درخواست منسوخ کر دی گئی۔ نئی مشق کے لیے ریکارڈ کریں منتخب کریں۔';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='یہاں مقامی ریکارڈنگ کی سہولت نہیں یا صفحہ محفوظ نہیں ہے۔ اس کے بجائے متن سے مشق کریں۔';
 controls();
})();
