
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"ابدأ بالغرفة 01، ثم الغرفة 02، ثم جرّب سؤالًا واحدًا من أسئلة التدريب.","10":"استكشف الغرف 01 إلى 04، ثم رتّب مراحل القصة الأربع وتدرّب على مثال واحد.","15":"جرّب الغرف 01 و06 و07 و08 و09، وقارن مشاهد الكاميرا والشرائح، ثم تدرّب على جملة الختام. تصفّح بقية الغرف متى شئت."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='اختر المراحل الأربع قبل التحقق.';return;}if(new Set(values).size!==4){result.textContent='تكررت إحدى الجمل. استخدم كلًا من الجمل الأربع مرة واحدة.';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='ترتيب جيد: وضّح الوضع، وأظهر المفاجأة، واشرح أهمية المشكلة، ثم اقترح حلًا واختبارًا تاليًا. تظل الخاتمة بحثًا عن النتيجة، وليست ادعاءً بالنجاح.';}else{result.textContent=['ابدأ بالوضع المعتاد قبل ظهور المشكلة.','تأتي المشكلة غير المتوقعة بعد ذلك؛ وضّح ما تغيّر قبل شرح أهميته.','اشرح الآن لماذا تهمّ المشكلة الناس.','اختتم بالإجراء والاختبار التالي بدل الوعد بنتيجة لم تقسها.'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='أُعيد ضبط القصة. اختر أربع مراحل.';});
const scenes={stage:{title:'رسم لمسرح يظهر فيه متحدث وشريحة',caption:'المسرح: يظهر المتحدث والشريحة. استخدم عبارات انتقالية منطوقة كي لا تعتمد المعلومة على رؤية الإيماءات أو الشاشة.',result:'ما يمكن الوصول إليه: الصوت والشرائح أو الإيماءات المرئية. وما يبقى غير مؤكد: هل فهم كل فرد المحتوى؟ قدّم وصفًا لفظيًا ميسّرًا وفرصة للأسئلة.',groups:['dsp-figure','dsp-slide']},camera:{title:'رسم لشريحة في اجتماع إلكتروني ونافذة صغيرة للمتحدث',caption:'الندوة: استخدم النص المصاحب، واقرأ النص المهم بصوت مسموع، وأتح المشاركة دون كاميرا.',result:'قد تساعد الإشارات المرئية في تبادل أدوار الحديث، لكنها لا تثبت الانتباه. وفّر مسارًا بديلًا للمشاركة، وتأكد من وضوح الميكروفون ووصف المعلومات المرئية المهمة.',groups:['dsp-figure','dsp-slide']},audio:{title:'رسم لميكروفون داخل إطار اجتماع إلكتروني صغير',caption:'الصوت والنص المصاحب: لا تصل المعلومة المرئية ما لم تصفها بالكلام والنص.',result:'ركّز على وضوح الصوت ودقة النص المصاحب والعبارات الانتقالية. إذا كانت الشريحة أساسية، فصف خلاصتها وشارك ملاحظات ميسّرة. ولا حاجة إلى كاميرا لطرح سؤال مفيد.',groups:['dsp-audio']},chat:{title:'رسم لمحادثة نصية دون كاميرا',caption:'الكاميرا مغلقة: تتيح الرسالة النصية مسارًا مستقلًا للمشاركة.',result:'اقرأ الأسئلة المفيدة بصوت مسموع أو لخّصها باحترام دون كشف تفاصيل حساسة. امنح وقتًا للكتابة ووسيلة بديلة للمتابعة. تشغيل الكاميرا أو إغلاقها لا يحدد الفهم أو الجهد.',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'كل الأرقام دقيقة، لكن تزاحم التسميات وتكرار الصيغ لا يبرزان ترتيب أهميتها بصريًا. أي رقم يحمل الخلاصة؟':'يبرز التصميم المركّز الأعداد والمقام المشترك؛ وتستخدم الأعمدة مقياسًا موحدًا. التغير النسبي سياق اختياري وليس الرسالة الأساسية.';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['الافتتاح','المثال وأهميته','المعنى','الخطوة التالية'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[لم يُملأ]')).join('\n\n'):'سيظهر مخطط حديثك هنا.';status.textContent=parts.some(Boolean)?'جُمّع المخطط على هذه الصفحة. لا تزال المدخلات قابلة للتحرير.':'لم يُدخل نص بعد.';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='سيظهر مخطط حديثك هنا.';status.textContent='مُسح المخطط والمراجعة الذاتية.';}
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
   timingStatus.textContent=paced?'تجري محاكاة سكتة مقصودة لمدة ثانيتين بعد الجملة الأولى.':'تجري محاكاة إلقاء متواصل بلا سكتة مقصودة.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'انتهت محاكاة التوقيت: فصلت سكتة مقصودة بين العبارتين.':'انتهت محاكاة التوقيت: لم تفصل سكتة مقصودة بين العبارتين.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='تمت إعادة الضبط. اختر طريقة الإلقاء وشغّل المحاكاة المرئية.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'متحدث خيالي مرسوم يواجه العدسة.',obs:'الملاحظة: المتحدث يواجه الكاميرا. هذا وحده لا يبرر استنتاج شيء عن مشاعره أو تفاعله.',context:'السياق: المتحدث يخاطب جمهورًا عن بُعد. النظر إلى العدسة خيار في الإلقاء، وليس دليلًا على الثقة.'},
  screen:{label:'متحدث خيالي مرسوم ينظر إلى أحد الجانبين.',obs:'الملاحظة: نظر المتحدث إلى الجانب. لا نعرف السبب.',context:'هناك احتمالان معقولان: قد يقرأ المتحدث ترجمة نصية على شاشة ثانية قبل الرد، أو يتحقق من الوقت المتبقي له. النظرة وحدها لا تثبت أيّ تفسير.'},
  off:{label:'الكاميرا مغلقة والمشارك يطلب مثالًا في المحادثة النصية.',obs:'الملاحظة: لا توجد إشارة من الوجه، لكن المشارك طرح سؤالًا.',context:'السياق: اختار المشارك المحادثة النصية لطرح سؤال متابعة مفيد. كاميرته مغلقة، لكن مشاركته قد تظل ذات قيمة.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='بانتظار إذن استخدام الميكروفون…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='تعذّر التسجيل. حاول مرة أخرى أو تدرّب بلا تسجيل.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='توقف التسجيل. استمع إلى المقطع أو امسحه أو احفظه على جهازك.';}
       else{status.textContent='لم يُسجّل أي صوت. حاول مجددًا أو اختر القراءة بصوت عالٍ.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='يجري التسجيل على جهازك. اختر إيقاف عند الانتهاء. سيتوقف الميكروفون تلقائيًا بعد 60 ثانية.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='الميكروفون غير متاح أو لم يُمنح الإذن. لا يزال بإمكانك التدرّب باستخدام النص.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='توقف التسجيل. يجري تجهيز الاستماع على جهازك…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='استخدم مشغّل الصوت لبدء الاستماع.');});
 clear.addEventListener('click',()=>{erase();status.textContent='مُسح التسجيل.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='طُلب الحفظ. تحقّق من مجلد التنزيلات في جهازك.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='مُسح التسجيل وأُلغي طلب إذن الميكروفون المعلّق. اختر تسجيل لبدء تدريب جديد.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='التسجيل المحلي غير مدعوم هنا، أو أن الصفحة ليست آمنة. تدرّب باستخدام النص بدلًا من ذلك.';
 controls();
})();
