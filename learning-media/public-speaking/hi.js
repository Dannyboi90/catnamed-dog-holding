
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"कमरा 01 से शुरू करो, फिर कमरा 02 में जाओ और अभ्यास का एक सवाल आज़माओ।","10":"कमरे 01 से 04 तक देखो, कहानी के चार हिस्से क्रम में रखो और एक उदाहरण का अभ्यास करो।","15":"कमरे 01, 06, 07, 08 और 09 आज़माओ, वेबकैम और स्लाइड के दृश्य तुलना करो, फिर अंतिम वाक्य का अभ्यास करो। बाकी कमरे जब चाहो देखो।"};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='जाँच से पहले चार हिस्से चुनो।';return;}if(new Set(values).size!==4){result.textContent='एक वाक्य एक से अधिक बार आया है। चारों वाक्यों को एक-एक बार इस्तेमाल करो।';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='अच्छा क्रम: स्थिति बताओ, आश्चर्य दिखाओ, महत्व समझाओ और अगली जाँच के साथ समाधान सुझाओ। निष्कर्ष अब भी एक जाँच है, सफलता का दावा नहीं।';}else{result.textContent=['समस्या आने से पहले की सामान्य स्थिति से शुरू करो।','अप्रत्याशित समस्या इसके बाद आती है; महत्व बताने से पहले साफ़ करो क्या बदला।','अब समझाओ कि ये समस्या लोगों के लिए क्यों महत्वपूर्ण है।','ऐसे परिणाम का वादा करने के बजाय प्रतिक्रिया और अगली जाँच से अंत करो जिसे तुमने मापा नहीं है।'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='कहानी रीसेट हो गई। चार हिस्से चुनो।';});
const scenes={stage:{title:'चित्रित मंच जिसमें वक्ता और स्लाइड दिखाई देते हैं',caption:'मंच: वक्ता और स्लाइड दिखते हैं। शब्दों से बदलावों का संकेत दो ताकि जानकारी इशारों या स्क्रीन देखने पर निर्भर न रहे।',result:'क्या सुलभ है: आवाज़, दिखाई देने वाली स्लाइड या इशारे। क्या अनिश्चित है: हर व्यक्ति सामग्री समझता है या नहीं। सुलभ मौखिक वर्णन और सवाल का मौका दो।',groups:['dsp-figure','dsp-slide']},camera:{title:'ऑनलाइन स्लाइड और वक्ता के छोटे फ़्रेम का चित्र',caption:'वेबिनार: कैप्शन इस्तेमाल करो, महत्वपूर्ण पाठ ज़ोर से पढ़ो और कैमरे के बिना भागीदारी दो।',result:'दिखने वाले संकेत बातचीत की बारी में मदद कर सकते हैं। वे ध्यान साबित नहीं करते। भागीदारी का वैकल्पिक रास्ता दो, माइक्रोफ़ोन का स्पष्ट होना सुनिश्चित करो और जाँचो कि महत्वपूर्ण दृश्य जानकारी बताई गई है।',groups:['dsp-figure','dsp-slide']},audio:{title:'ऑनलाइन बैठक के छोटे फ़्रेम में माइक्रोफ़ोन का चित्र',caption:'ऑडियो और कैप्शन: दृश्य जानकारी तब तक उपलब्ध नहीं है जब तक तुम उसे बोलकर और पाठ में न बताओ।',result:'स्पष्ट आवाज़, सही कैप्शन और बदलाव के मौखिक संकेतों पर ध्यान दो। अगर स्लाइड ज़रूरी है तो उसका मुख्य संदेश बताओ और सुलभ नोट्स साझा करो। उपयोगी सवाल के लिए कैमरा ज़रूरी नहीं है।',groups:['dsp-audio']},chat:{title:'कैमरा बंद वाली चित्रित टेक्स्ट चैट',caption:'कैमरा बंद: चैट संदेश भागीदारी का अलग रास्ता देता है।',result:'उपयोगी सवाल ज़ोर से पढ़ो या संवेदनशील विवरण बताए बिना सम्मानपूर्वक उनका सार दो। टाइप करने का समय और बाद में जवाब देने का वैकल्पिक ज़रिया दो। कैमरे की स्थिति समझ या प्रयास तय नहीं करती।',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'सभी आँकड़े सही हैं, पर लेबल और बार-बार वही जानकारी दिखाने से दृश्य प्राथमिकता साफ़ नहीं है। मुख्य संदेश देने वाली संख्या कौन-सी है?':'केंद्रित डिज़ाइन संख्या और समान कुल आधार को साफ़ दिखाता है; बार समान पैमाने पर हैं। सापेक्ष बदलाव वैकल्पिक संदर्भ है, मुख्य संदेश नहीं।';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['शुरुआत','उदाहरण और महत्व','अर्थ','अगला कदम'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[भरा नहीं गया]')).join('\n\n'):'तुम्हारी रूपरेखा यहाँ दिखाई देगी।';status.textContent=parts.some(Boolean)?'रूपरेखा इसी पृष्ठ पर तैयार हुई। प्रविष्टियाँ बदली जा सकती हैं।':'अभी कोई पाठ दर्ज नहीं किया गया।';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='तुम्हारी रूपरेखा यहाँ दिखाई देगी।';status.textContent='रूपरेखा और स्व-जाँच मिटा दी गईं.';}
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
   timingStatus.textContent=paced?'पहले वाक्य के बाद दो सेकंड के उद्देश्यपूर्ण ठहराव का अनुकरण हो रहा है।':'बिना तय ठहराव के लगातार प्रस्तुति का अनुकरण हो रहा है।';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'समय अनुकरण पूरा: वाक्यांशों को उद्देश्यपूर्ण ठहराव ने अलग किया।':'समय अनुकरण पूरा: वाक्यांशों के बीच कोई तय ठहराव नहीं था।';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='रीसेट हो गया। प्रस्तुति का तरीका चुनें और दृश्य अनुकरण चलाएँ।';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'चित्रित काल्पनिक प्रस्तुतकर्ता लेंस की ओर मुँह किए हुए है।',obs:'अवलोकन: प्रस्तुतकर्ता कैमरे की ओर है। केवल इसके आधार पर उसकी भावनाओं या सहभागिता के बारे में निष्कर्ष नहीं निकाला जा सकता।',context:'संदर्भ: प्रस्तुतकर्ता दूर बैठे श्रोताओं से बात कर रहा है। लेंस की ओर देखना प्रस्तुति की एक पसंद है; यह आत्मविश्वास का प्रमाण नहीं है।'},
  screen:{label:'एक काल्पनिक वक्ता का शैलीबद्ध चित्र किनारे देखता है।',obs:'अवलोकन: वक्ता की नज़र किनारे की ओर है। हमें वजह नहीं पता।',context:'दो संभव संदर्भ: वक्ता जवाब देने से पहले दूसरी स्क्रीन पर कैप्शन पढ़ रहा हो सकता है, या बोलने के लिए बचा समय देख रहा हो सकता है। सिर्फ़ नज़र से यह साबित नहीं होता कि कौन-सी व्याख्या सही है।'},
  off:{label:'कैमरा बंद है; सहभागी चैट में उदाहरण माँगता है।',obs:'अवलोकन: चेहरे का कोई संकेत उपलब्ध नहीं है, लेकिन सहभागी ने सवाल पूछा है।',context:'संदर्भ: सहभागी ने एक उपयोगी अतिरिक्त सवाल पूछने के लिए चैट चुनी है। कैमरा बंद है; फिर भी उसकी सहभागिता सार्थक हो सकती है।'}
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
   const token=++epoch;requesting=true;controls();status.textContent='माइक्रोफ़ोन की अनुमति की प्रतीक्षा…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='रिकॉर्डिंग असफल रही। फिर कोशिश करें या बिना रिकॉर्डिंग अभ्यास करें।';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='रिकॉर्डिंग रुकी। क्लिप सुनें, मिटाएँ या अपने उपकरण में सहेजें।';}
       else{status.textContent='कोई ऑडियो कैप्चर नहीं हुआ। फिर कोशिश करें, या ज़ोर से पढ़ने का विकल्प उपयोग करें।';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='स्थानीय रिकॉर्डिंग हो रही है। समाप्त होने पर रोकें चुनें; माइक्रोफ़ोन 60 सेकंड बाद अपने आप बंद हो जाएगा।';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='माइक्रोफ़ोन उपलब्ध नहीं या अनुमति नहीं मिली। आप फिर भी पाठ से अभ्यास कर सकते हैं।';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='रिकॉर्डिंग रुकी। स्थानीय प्लेबैक तैयार हो रहा है…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='ऑडियो प्लेयर से प्लेबैक शुरू करें।');});
 clear.addEventListener('click',()=>{erase();status.textContent='रिकॉर्डिंग मिटा दी गई।';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='सहेजने का अनुरोध हुआ। अपने उपकरण की डाउनलोड जगह जाँचें।';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='रिकॉर्डिंग मिटा दी गई और माइक्रोफ़ोन की लंबित अनुमति रद्द कर दी गई। नई रिहर्सल के लिए रिकॉर्ड करें चुनिए।';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='यहाँ स्थानीय रिकॉर्डिंग समर्थित नहीं है या पृष्ठ सुरक्षित नहीं है। इसके बजाय पाठ से अभ्यास करें।';
 controls();
})();
