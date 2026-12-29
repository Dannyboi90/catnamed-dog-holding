
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"01번 방에서 시작해 02번 방으로 이동한 뒤 연습 질문 하나를 사용하세요.","10":"01번부터 04번 방까지 살펴본 뒤 이야기의 네 단계를 배열하고 예시 하나를 연습하세요.","15":"01, 06, 07, 08, 09번 방을 살펴보고 웹캠과 슬라이드 장면을 비교한 뒤 마지막 문장을 연습하세요. 다른 방은 언제든 둘러볼 수 있습니다."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='확인하기 전에 네 단계를 선택하세요.';return;}if(new Set(values).size!==4){result.textContent='한 문장이 여러 번 나타납니다. 네 문장을 각각 한 번씩 사용하세요.';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='좋은 순서입니다. 상황을 정하고 놀라움을 보여 주고 중요성을 설명한 후 다음 검증과 함께 해결책을 제안합니다. 결론은 여전히 조사할 내용이지 성공을 주장하는 것이 아닙니다.';}else{result.textContent=['문제가 발생하기 전의 평범한 상황에서 시작하세요.','다음은 예상치 못한 문제입니다. 중요성을 서술하기 전에 무엇이 달라졌는지 확인하세요.','이제 그 문제가 사람들에게 왜 중요한지 설명하세요.','측정하지 않은 결과를 약속하지 말고 대응 방식과 다음 검증으로 마무리하세요.'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='이야기를 초기화했습니다. 네 단계를 선택하세요.';});
const scenes={stage:{title:'발표자와 보이는 슬라이드가 있는 무대 그림',caption:'무대: 발표자와 슬라이드가 보입니다. 정보가 몸짓이나 화면을 보는 데 의존하지 않도록 말로 전환 신호를 주세요.',result:'접근할 수 있는 정보: 목소리, 보이는 슬라이드나 몸짓. 여전히 불확실한 것: 각 개인이 내용을 이해하는지 여부. 접근 가능한 말 설명과 질문할 기회를 제공하세요.',groups:['dsp-figure','dsp-slide']},camera:{title:'온라인 슬라이드와 작은 발표자 화면 그림',caption:'웨비나: 자막을 사용하고 중요한 텍스트를 소리 내 읽으며 카메라 없이도 참여할 수 있게 하세요.',result:'시각적 신호는 발언 순서에 도움이 될 수 있습니다. 주의 집중을 입증하지는 않습니다. 대체 참여 경로를 제공하고 마이크 음성이 명료한지, 중요한 시각 정보가 설명되었는지 확인하세요.',groups:['dsp-figure','dsp-slide']},audio:{title:'작은 온라인 회의 화면의 마이크 그림',caption:'음성 및 자막: 시각 정보를 말이나 글로 설명하지 않으면 그 정보를 이용할 수 없습니다.',result:'명료한 음성, 정확한 자막, 말로 하는 전환 신호에 집중하세요. 슬라이드가 필수라면 핵심을 설명하고 접근 가능한 메모를 공유하세요. 유용한 질문을 하는 데 카메라가 필요하지 않습니다.',groups:['dsp-audio']},chat:{title:'카메라 없이 텍스트로 소통하는 채팅 그림',caption:'카메라 끄기: 채팅 메시지는 별도의 참여 경로를 제공합니다.',result:'유용한 질문은 소리 내 읽거나 민감한 정보를 공개하지 않으면서 존중하는 태도로 요약하세요. 입력할 시간과 후속 참여를 위한 대체 수단을 제공하세요. 카메라 상태로 이해도나 노력을 판단할 수 없습니다.',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'모든 수치는 정확하지만 여러 레이블과 반복 형식으로 시각적 우선순위가 분명하지 않습니다. 어느 숫자가 핵심 메시지인가요?':'집중된 디자인은 건수와 공통 분모를 두드러지게 전달하고, 막대는 공통 척도를 사용합니다. 상대적 변화는 선택적 부가 정보이지 핵심 메시지가 아닙니다.';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['도입부','예시 및 중요성','의미','다음 단계'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[입력되지 않음]')).join('\n\n'):'여기에 개요가 표시됩니다.';status.textContent=parts.some(Boolean)?'이 페이지에서 개요를 구성했습니다. 입력한 내용은 계속 편집할 수 있습니다.':'아직 입력한 텍스트가 없습니다.';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='여기에 개요가 표시됩니다.';status.textContent='개요와 자기 점검을 지웠습니다.';}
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
   timingStatus.textContent=paced?'첫 번째 문장 뒤 의도적으로 2초 멈추는 것을 시뮬레이션하고 있습니다.':'계획된 멈춤 없이 이어서 말하는 것을 시뮬레이션하고 있습니다.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'타이밍 시뮬레이션 완료: 문장 사이에 의도적인 멈춤이 있었습니다.':'타이밍 시뮬레이션 완료: 문장 사이에 계획된 멈춤이 없었습니다.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='초기화됨. 말하기 방식을 선택하고 시각적 시뮬레이션을 실행하세요.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'그림으로 표현된 가상의 발표자가 렌즈를 바라봅니다.',obs:'관찰: 발표자가 카메라를 바라봅니다. 그것만으로는 감정이나 참여도를 판단할 수 없습니다.',context:'맥락: 발표자가 멀리 있는 청중에게 이야기하고 있습니다. 렌즈를 보는 것은 발표 방식의 선택일 뿐, 자신감의 증거는 아닙니다.'},
  screen:{label:'단순한 그림으로 표현한 가상의 발표자가 옆을 바라봅니다.',obs:'관찰: 발표자의 시선이 옆을 향합니다. 이유는 알 수 없습니다.',context:'가능한 상황은 두 가지입니다. 발표자가 답변 전에 두 번째 화면에서 자막을 읽고 있거나 남은 발표 시간을 확인하고 있을 수 있습니다. 시선만으로는 어느 쪽이 맞는지 알 수 없습니다.'},
  off:{label:'카메라가 꺼져 있고, 참가자가 채팅으로 예를 요청합니다.',obs:'관찰: 얼굴을 통한 단서는 없지만 참가자가 질문을 했습니다.',context:'맥락: 참가자는 유용한 후속 질문을 위해 채팅을 선택했습니다. 카메라는 꺼져 있지만 참여는 여전히 의미 있을 수 있습니다.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='마이크 사용 권한을 기다리는 중…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='녹음에 실패했습니다. 다시 시도하거나 녹음 없이 연습하세요.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='녹음을 중지했습니다. 파일을 듣거나 지우거나 기기에 저장하세요.';}
       else{status.textContent='녹음된 오디오가 없습니다. 다시 시도하거나 소리 내어 읽기를 이용하세요.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='기기에서 녹음 중입니다. 마치면 중지를 선택하세요. 60초 후 마이크가 자동으로 해제됩니다.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='마이크를 사용할 수 없거나 권한이 거부되었습니다. 대본을 사용해 연습할 수 있습니다.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='녹음을 중지했습니다. 기기에서 재생을 준비하는 중…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='오디오 플레이어에서 재생을 시작하세요.');});
 clear.addEventListener('click',()=>{erase();status.textContent='녹음을 지웠습니다.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='저장을 요청했습니다. 기기의 다운로드 위치를 확인하세요.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='녹음과 대기 중인 마이크 접근 요청이 삭제되었습니다. 새 연습을 시작하려면 녹음을 선택하세요.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='이 환경에서는 로컬 녹음이 지원되지 않거나 페이지가 보안 연결이 아닙니다. 대신 대본으로 연습하세요.';
 controls();
})();
