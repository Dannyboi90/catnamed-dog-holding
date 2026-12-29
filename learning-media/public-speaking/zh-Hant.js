
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"從第 01 室開始，再到第 02 室，然後使用一道演練問題。","10":"探索第 01 至 04 室，再排列故事的四個階段，並演練一個範例。","15":"試試第 01、06、07、08 及 09 室，比較網路攝影機和投影片場景，然後演練結尾句。其他房間可以隨時探索。"};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='檢查前請先選擇四個階段。';return;}if(new Set(values).size!==4){result.textContent='有一句話重複出現。四個句子請各使用一次。';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='很好的順序：建立情境、展示意外、說明利害關係，最後提出解決方法及下一項測試。結論仍是一項調查，不是宣稱成功。';}else{result.textContent=['從問題發生之前的普通情境開始。','接著是意料之外的問題。先說明發生了什麼改變，再闡述利害關係。','接下來說明為什麼這個問題對人們很重要。','以回應及下一項測試來結尾，而不是承諾尚未測量的結果。'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='故事已重設。選擇四個階段。';});
const scenes={stage:{title:'有講者及可見投影片的舞台示意圖',caption:'舞台：講者和投影片皆可見。使用口語轉折提示，避免資訊依賴能否看到手勢或螢幕。',result:'可取得的資訊：聲音、可見投影片或手勢。仍不確定的事情：各人是否理解內容。提供無障礙的口語描述及提問機會。',groups:['dsp-figure','dsp-slide']},camera:{title:'線上投影片及小講者方框的示意圖',caption:'網路研討會：使用字幕，朗讀重要文字，並提供無需開啟攝影機的參與方式。',result:'可見線索可能有助於輪流發言，但不能證明專注程度。提供替代的參與途徑，確保麥克風音訊清楚，並確認重要視覺資訊已有描述。',groups:['dsp-figure','dsp-slide']},audio:{title:'線上會議小方框內的麥克風示意圖',caption:'音訊與字幕：必須用口語和文字描述視覺資訊，才能讓人取得這些資訊。',result:'重點是清楚的音訊、準確的字幕及口語轉折提示。若投影片必不可少，描述其核心結論並分享無障礙筆記。不需要攝影機也能提出有用的問題。',groups:['dsp-audio']},chat:{title:'不使用攝影機的文字聊天示意圖',caption:'攝影機關閉：聊天訊息提供另一種參與方式。',result:'朗讀有用的提問，或者在不透露敏感細節的前提下，尊重地加以概述。預留打字時間，並提供其他後續管道。攝影機的狀態不能決定理解程度或投入程度。',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'所有數字都正確，但互相競爭的標籤和重複的格式使視覺層次不明確。哪個數字才是核心訊息？':'重點明確的設計突顯計數和共同分母。長條圖使用相同的比例尺。相對變化只是可選的背景資訊，並非核心訊息。';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['開場','範例與重要性','涵義','下一步'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[未填寫]')).join('\n\n'):'你的大綱會在這裡顯示。';status.textContent=parts.some(Boolean)?'大綱已在此頁面組合完成，輸入內容仍可編輯。':'尚未輸入任何文字。';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='你的大綱會在這裡顯示。';status.textContent='大綱與自我檢視已清除。';}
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
   timingStatus.textContent=paced?'正在模擬第一句之後刻意停頓兩秒。':'正在模擬連續表達，不設定停頓。';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'節奏模擬完成：刻意的停頓分隔了兩個句子。':'節奏模擬完成：兩個句子之間沒有設定停頓。';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='已重設。選擇表達方式並執行視覺模擬。';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'繪製的虛構演講者面向鏡頭。',obs:'觀察：演講者面向攝影機。僅憑這一點不能對其情緒或參與程度下結論。',context:'背景：演講者正在向遠方聽眾說話。面向鏡頭是一種表達選擇，並不能證明自信。'},
  screen:{label:'以簡化插畫呈現的虛構演講者看向一側。',obs:'觀察：演講者看向一側。我們不知道原因。',context:'兩種合理的情境：演講者可能在回答前閱讀第二個螢幕上的字幕，也可能在查看剩餘發言時間。光憑視線無法確定哪一種解釋正確。'},
  off:{label:'攝影機已關閉；參與者在聊天室中請求舉例。',obs:'觀察：沒有臉部訊號，但參與者提出了問題。',context:'背景：參與者選擇在聊天室中提出有幫助的後續問題。其攝影機關閉，但參與仍然可能很有意義。'}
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
   const token=++epoch;requesting=true;controls();status.textContent='正在等待麥克風權限……';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='錄音失敗。請重試，或在不錄音的情況下排演。';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='錄音已停止。聆聽、清除或儲存此片段到裝置。';}
       else{status.textContent='沒有擷取音訊。請重試，或使用大聲朗讀選項。';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='正在本機錄音。完成後請選擇停止；麥克風將在 60 秒後自動關閉。';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='麥克風無法使用或權限被拒絕。你仍可以根據講稿練習。';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='錄音已停止。正在準備本機播放……';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='使用音訊播放器開始播放。');});
 clear.addEventListener('click',()=>{erase();status.textContent='錄音已清除。';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='已要求儲存。請檢查裝置的下載位置。';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='錄音已清除，等待中的麥克風存取要求已取消。選擇「錄音」開始新的練習。';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='此處不支援本機錄音，或頁面不安全。請改用講稿排演。';
 controls();
})();
