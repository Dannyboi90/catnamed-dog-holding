
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"از اتاق 01 شروع کن، سپس به اتاق 02 برو و یکی از سؤال‌های تمرین را به کار ببر.","10":"اتاق‌های 01 تا 04 را بررسی کن، چهار مرحلهٔ داستان را مرتب کن و یک مثال تمرین کن.","15":"اتاق‌های 01، 06، 07، 08 و 09 را امتحان کن، صحنه‌های وب‌کم و اسلاید را مقایسه کن و جملهٔ پایانی را تمرین کن. هر وقت خواستی بقیهٔ اتاق‌ها را ببین."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='پیش از بررسی، چهار مرحله انتخاب کن.';return;}if(new Set(values).size!==4){result.textContent='یک جمله بیش از یک‌بار آمده است. هریک از چهار جمله را یک‌بار استفاده کن.';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='ترتیب خوب: موقعیت را معرفی کن، غافلگیری را نشان بده، اهمیتش را توضیح بده و راه‌حل را با آزمون بعدی پیشنهاد کن. نتیجه همچنان بررسی است، نه ادعای موفقیت.';}else{result.textContent=['با موقعیت معمولی پیش از پیدایش مشکل شروع کن.','مشکل پیش‌بینی‌نشده در مرحلهٔ بعد می‌آید؛ پیش از توضیح اهمیت، مشخص کن چه تغییر کرده است.','حالا توضیح بده چرا مشکل برای مردم اهمیت دارد.','با واکنش و آزمون بعدی تمام کن، نه وعدهٔ نتیجه‌ای که اندازه نگرفته‌ای.'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='داستان از نو شروع شد. چهار مرحله انتخاب کن.';});
const scenes={stage:{title:'تصویر صحنه با ارائه‌دهنده و اسلاید قابل مشاهده',caption:'صحنه: ارائه‌دهنده و اسلاید دیده می‌شوند. نشانه‌های گفتاری بده تا اطلاعات به دیدن حرکات دست یا صفحه وابسته نباشد.',result:'قابل دسترسی: صدا، اسلاید یا حرکت قابل مشاهده. نامعلوم: اینکه هر شخص محتوا را می‌فهمد یا نه. توضیح گفتاری دسترس‌پذیر و فرصت پرسش بده.',groups:['dsp-figure','dsp-slide']},camera:{title:'تصویر اسلاید آنلاین و کادر کوچک ارائه‌دهنده',caption:'وبینار: از زیرنویس استفاده کن، متن مهم را بلند بخوان و مشارکت بدون دوربین فراهم کن.',result:'نشانه‌های دیداری ممکن است به نوبت‌گیری کمک کنند. توجه را ثابت نمی‌کنند. راه جایگزین مشارکت فراهم کن، صدای میکروفون را واضح کن و مطمئن شو اطلاعات دیداری مهم توصیف شده است.',groups:['dsp-figure','dsp-slide']},audio:{title:'تصویر میکروفون در کادر کوچک جلسهٔ آنلاین',caption:'صدا و زیرنویس: اطلاعات دیداری در دسترس نیست مگر آن را در گفتار و متن توصیف کنی.',result:'روی صدای واضح، زیرنویس دقیق و نشانه‌های زبانی تمرکز کن. اگر اسلاید ضروری است، پیام اصلی‌اش را توضیح بده و یادداشت‌های دسترس‌پذیر به اشتراک بگذار. برای پرسش مفید دوربین لازم نیست.',groups:['dsp-audio']},chat:{title:'تصویر چت متنی بدون دوربین',caption:'دوربین خاموش: پیام چت راه جداگانه‌ای برای مشارکت است.',result:'پرسش‌های مفید را بلند بخوان یا بدون افشای جزئیات حساس، محترمانه خلاصه کن. زمان تایپ و راه جایگزین پیگیری بده. وضعیت دوربین فهم یا تلاش را تعیین نمی‌کند.',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'همهٔ عددها دقیق‌اند، اما برچسب‌های رقیب و قالب‌های تکراری ترتیب اهمیت بصری را ضعیف می‌کنند. کدام عدد پیام اصلی است؟':'طراحی متمرکز تعداد و مخرج مشترک را برجسته می‌کند؛ میله‌ها مقیاس یکسانی دارند. تغییر نسبی زمینهٔ اختیاری است، نه پیام اصلی.';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['آغاز','مثال و اهمیت','معنا','گام بعدی'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[پر نشده]')).join('\n\n'):'طرح کلی‌ات اینجا ظاهر می‌شود.';status.textContent=parts.some(Boolean)?'طرح کلی در همین صفحه جمع شد. ورودی‌ها همچنان قابل ویرایش‌اند.':'هنوز متنی وارد نشده است.';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='طرح کلی‌ات اینجا ظاهر می‌شود.';status.textContent='طرح کلی و خودسنجی پاک شدند.';}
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
   timingStatus.textContent=paced?'شبیه‌سازی مکث هدفمند دوثانیه‌ای پس از جملهٔ اول در حال اجراست.':'شبیه‌سازی بیان پیوسته، بدون مکث برنامه‌ریزی‌شده، در حال اجراست.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'شبیه‌سازی زمان‌بندی کامل شد: مکث هدفمند دو عبارت را جدا کرد.':'شبیه‌سازی زمان‌بندی کامل شد: هیچ مکث برنامه‌ریزی‌شده‌ای میان دو عبارت نبود.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='بازنشانی شد. شیوهٔ بیان را انتخاب کنید و شبیه‌سازی بصری را اجرا کنید.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'گویندهٔ فرضی در تصویر رو به لنز است.',obs:'مشاهده: گوینده رو به دوربین است. تنها از این نشانه نمی‌توان دربارهٔ احساسات یا مشارکت او نتیجه گرفت.',context:'زمینه: گوینده با مخاطبانی دور صحبت می‌کند. نگاه به لنز یک انتخاب در ارائه است، نه اثبات اعتمادبه‌نفس.'},
  screen:{label:'تصویر ساده‌شدهٔ سخنرانی خیالی که به یک طرف نگاه می‌کند.',obs:'مشاهده: نگاه سخنران به یک طرف است. نمی‌دانیم چرا.',context:'دو زمینهٔ قابل‌تصور: سخنران ممکن است پیش از پاسخ، زیرنویس را روی نمایشگر دوم بخواند، یا زمان باقی‌ماندهٔ سخنرانی را بررسی کند. نگاه به‌تنهایی نشان نمی‌دهد کدام توضیح درست است.'},
  off:{label:'دوربین خاموش است؛ شرکت‌کننده در گفت‌وگوی متنی درخواست مثال می‌کند.',obs:'مشاهده: هیچ نشانه‌ای از چهره موجود نیست، اما شرکت‌کننده پرسشی مطرح کرده است.',context:'زمینه: شرکت‌کننده گفت‌وگوی متنی را برای طرح پرسش تکمیلی مفید انتخاب کرده است. دوربینش خاموش است؛ مشارکتش همچنان می‌تواند معنادار باشد.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='در انتظار مجوز میکروفون…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='ضبط ناموفق بود. دوباره امتحان کنید یا بدون ضبط تمرین کنید.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='ضبط متوقف شد. قطعه را گوش دهید، پاک کنید یا در دستگاه ذخیره کنید.';}
       else{status.textContent='صدایی ضبط نشد. دوباره امتحان کنید یا از گزینهٔ بلندخوانی استفاده کنید.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='در حال ضبط محلی. پس از پایان توقف را انتخاب کنید؛ میکروفون پس از 60 ثانیه به‌طور خودکار آزاد می‌شود.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='میکروفون در دسترس نیست یا مجوز رد شده است. همچنان می‌توانید با استفاده از متن تمرین کنید.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='ضبط متوقف شد. آماده‌سازی بازپخش محلی…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='برای شروع بازپخش از پخش‌کنندهٔ صدا استفاده کنید.');});
 clear.addEventListener('click',()=>{erase();status.textContent='ضبط پاک شد.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='درخواست ذخیره انجام شد. محل بارگیری‌های دستگاه را بررسی کنید.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='ضبط پاک و درخواست در انتظار دسترسی به میکروفون لغو شد. برای تمرین تازه «ضبط» را انتخاب کنید.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='اینجا از ضبط محلی پشتیبانی نمی‌شود یا صفحه امن نیست. به جای آن با استفاده از متن تمرین کنید.';
 controls();
})();
