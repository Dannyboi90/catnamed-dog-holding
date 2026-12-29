
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Start with Room 01, then Room 02, then use one rehearsal question.","10":"Explore Rooms 01 to 04, then arrange the four story beats and rehearse one example.","15":"Try Rooms 01, 06, 07, 08 and 09, compare the webcam and slide scenes, then rehearse the closing line. Browse the other rooms whenever you like."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='Choose four beats before checking.';return;}if(new Set(values).size!==4){result.textContent='A sentence appears more than once. Use each of the four sentences once.';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='Good sequence: establish the situation, show the surprise, explain the stakes, and propose a resolution with the next test. The conclusion remains an investigation, not a claim of success.';}else{result.textContent=['Start with the ordinary situation before the problem appears.','The unexpected problem comes next; establish what changed before describing the stakes.','Now explain why the problem matters to people.','Conclude with the response and the next test, instead of promising a result you have not measured.'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='Story reset. Choose four beats.';});
const scenes={stage:{title:'Illustrated stage with a presenter and visible slide',caption:'Stage: a presenter and a slide are visible. Use spoken signposts so information does not depend on seeing gestures or the screen.',result:'What can be accessed: voice, visible slides or gestures. What is uncertain: whether any individual understands the content. Offer an accessible verbal description and a question opportunity.',groups:['dsp-figure','dsp-slide']},camera:{title:'Illustration of an online slide and small presenter frame',caption:'Webinar: use captions, read important text aloud, and provide camera-free participation.',result:'Visible cues may support turn-taking. They cannot prove attention. Give an alternative participation route, ensure microphone clarity, and check that important visual information is described.',groups:['dsp-figure','dsp-slide']},audio:{title:'Illustration of a microphone in a small online meeting frame',caption:'Audio and captions: visual information is unavailable unless you describe it in speech and text.',result:'Focus on clear audio, accurate captions, and verbal signposts. If a slide is essential, describe its takeaway and share accessible notes. A camera is not necessary to ask a useful question.',groups:['dsp-audio']},chat:{title:'Illustrated text chat without a camera',caption:'Camera off: a chat message offers a separate participation route.',result:'Read useful questions aloud or summarize them respectfully without revealing sensitive details. Give time for typing and an alternative means of follow-up. Camera status does not determine comprehension or effort.',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'All figures are accurate, but competing labels and repeated formats give little visual hierarchy. Which number is the main takeaway?':'The focused design makes the counts and shared denominator prominent; the bars use a common scale. The relative change is optional context, not the central message.';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['Opening','Example and stakes','Meaning','Next step'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[Not filled in]')).join('\n\n'):'Your outline will appear here.';status.textContent=parts.some(Boolean)?'Outline assembled on this page. The entries remain editable.':'No text entered yet.';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='Your outline will appear here.';status.textContent='Outline and self-check cleared.';}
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
   timingStatus.textContent=paced?'Simulating a deliberate two-second pause after the first sentence.':'Simulating a continuous delivery, without a planned pause.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Timing simulation complete: a deliberate pause separated the phrases.':'Timing simulation complete: no planned pause separated the phrases.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Reset. Choose a delivery and run the visual simulation.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Stylized fictional presenter faces the lens.',obs:'Observation: the presenter is facing the camera. No conclusion about their feelings or engagement is justified from that alone.',context:'Context: the presenter is speaking to a distant audience. Facing the lens is a presentation choice; it does not prove confidence.'},
  screen:{label:'Stylized fictional presenter glances to one side.',obs:'Observation: the presenter’s gaze is directed to the side. We cannot know why.',context:'Two plausible contexts: the presenter may be reading a caption on a second screen before responding, or checking how much speaking time remains. The glance alone does not show which explanation is true.'},
  off:{label:'Camera is off; the participant asks for an example in chat.',obs:'Observation: no facial signal is available, but the participant has asked a question.',context:'Context: the participant has chosen chat to ask a useful follow-up. Their camera is off; their participation can still be meaningful.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='Waiting for microphone permission…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='The recording failed. Please try again or rehearse without recording.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Recording stopped. Listen, clear, or save this clip to your device.';}
       else{status.textContent='No audio was captured. Try again, or use the read-aloud option.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Recording locally. Select Stop when you finish; the microphone will be released automatically after 60 seconds.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Microphone unavailable or permission denied. You can still practice from the script.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Recording stopped. Preparing local playback…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Use the audio player to start playback.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Recording cleared.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Save requested. Check your device’s download location.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Recording and pending microphone access cleared. Select Record for a new rehearsal.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='Local recording is not supported here or this is not a secure page. Rehearse using the script instead.';
 controls();
})();
