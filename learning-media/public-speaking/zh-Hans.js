
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"先探索房间01，再探索房间02，然后尝试一个彩排问题。","10":"探索房间01到04，然后排列故事的四个情节，并彩排一个例子。","15":"尝试房间01、06、07、08和09，对比摄像头与幻灯片场景，然后彩排结尾句。也可以随时浏览其他房间。"};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent="检查之前，请选择四个情节。";return;}if(new Set(values).size!==4){result.textContent="同一个句子出现了不止一次。四个句子各使用一次。";return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent="正确顺序：建立情境，展示意外，说明影响，并提出解决办法和下一次测试。结尾仍然是一项待验证的探索，而不是成功宣称。";}else{result.textContent=["先从问题出现前的一般情境开始。","接下来是意外的问题；先说明什么发生了变化，再描述影响。","现在说明这个问题为什么与人们有关。","以回应和下一次测试作结，而不是承诺一个尚未测量的结果。"][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent="故事已重置。请选择四个情节。";});
const scenes={stage:{title:"舞台插图，有演讲者和可见的幻灯片",caption:"舞台：演讲者和幻灯片可见。使用语言提示，让信息不依赖于观众看见手势或屏幕。",result:"可以获取的内容：声音、可见的幻灯片或手势。不确定的部分：个别听众是否理解内容。提供易于理解的口头描述，并给予提问机会。",groups:['dsp-figure','dsp-slide']},camera:{title:"线上幻灯片与小型演讲者画框的插图",caption:"网络研讨会：使用字幕，读出重要的文字，并提供无需摄像头的参与方式。",result:"可见的线索可以支持轮流发言，却不能证明注意力。提供替代参与方式，确保麦克风清晰，并检查重要的视觉信息是否得到描述。",groups:['dsp-figure','dsp-slide']},audio:{title:"小型线上会议画面中的麦克风插图",caption:"音频与字幕：除非你在语言和文字中描述视觉信息，否则它无法被获取。",result:"关注清晰的音频、准确的字幕和语言提示。如果某张幻灯片必不可少，就描述它的核心结论并分享易于获取的笔记。提出有意义的问题不需要摄像头。",groups:['dsp-audio']},chat:{title:"没有摄像头的文字聊天插图",caption:"摄像头关闭：聊天消息提供了另一种参与途径。",result:"朗读有帮助的问题，或者在不透露敏感细节的前提下尊重地概括。留出打字时间，提供另一种后续沟通方式。摄像头状态不决定理解程度或努力程度。",groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?"所有数字都是准确的，但争夺注意力的标签和重复的形式削弱了视觉层次。哪一个数字才是核心结论？":"聚焦重点的设计突出人数和共同分母，条形图采用相同刻度。相对变化是可选的补充信息，不是核心信息。";}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=["开场","例子及其影响","含义","下一步"];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||"［未填写］")).join('\n\n'):"你的提纲将在这里显示。";status.textContent=parts.some(Boolean)?"提纲已在此页面生成。输入内容仍然可以编辑。":"尚未输入文字。";});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent="你的提纲将在这里显示。";status.textContent="提纲和自查项目已清除。";}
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
   timingStatus.textContent=paced?'正在模拟第一句之后刻意停顿两秒。':'正在模拟连续表达，不设定停顿。';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'节奏模拟完成：刻意的停顿分隔了两个句子。':'节奏模拟完成：两个句子之间没有设定停顿。';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='已重置。选择表达方式并运行视觉模拟。';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'绘制的虚构演讲者面向镜头。',obs:'观察：演讲者面向摄像头。仅凭这一点不能对其情绪或参与程度下结论。',context:'背景：演讲者正在向远方听众讲话。面向镜头是一种表达选择，并不能证明自信。'},
  screen:{label:'以简化插画呈现的虚构演讲者看向一侧。',obs:'观察：演讲者看向一侧。我们不知道原因。',context:'两种合理的情境：演讲者可能在回答之前阅读第二块屏幕上的字幕，也可能在查看剩余发言时间。仅凭视线无法确定哪种解释正确。'},
  off:{label:'摄像头已关闭；参与者在聊天中请求举例。',obs:'观察：没有面部信号，但参与者提出了问题。',context:'背景：参与者选择在聊天中提出有帮助的后续问题。其摄像头关闭，但参与仍然可能很有意义。'}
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
   const token=++epoch;requesting=true;controls();status.textContent='正在等待麦克风权限……';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='录音失败。请重试，或在不录音的情况下排练。';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='录音已停止。聆听、清除或保存此片段到设备。';}
       else{status.textContent='没有捕获音频。请重试，或使用大声朗读选项。';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='正在本地录音。完成后请选择停止；麦克风将在 60 秒后自动关闭。';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='麦克风不可用或权限被拒绝。你仍可以根据讲稿练习。';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='录音已停止。正在准备本地回放……';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='使用音频播放器开始回放。');});
 clear.addEventListener('click',()=>{erase();status.textContent='录音已清除。';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='已请求保存。请检查设备的下载位置。';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='录音已清除，等待中的麦克风访问请求已取消。选择“录音”开始新的排练。';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='此处不支持本地录音，或页面不安全。请改用讲稿排练。';
 controls();
})();
