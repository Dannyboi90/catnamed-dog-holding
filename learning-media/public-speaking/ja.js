
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"部屋01、続いて部屋02を見て、リハーサルの問いを一つ試しましょう。","10":"部屋01～04を見てから、物語の四つの展開を並べ、一つの例をリハーサルしましょう。","15":"部屋01、06、07、08、09を試し、ウェブカメラとスライドの場面を比較してから締めくくりの一文を練習しましょう。他の部屋も好きなときに見てください。"};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent="確認する前に四つの展開を選びましょう。";return;}if(new Set(values).size!==4){result.textContent="同じ文が複数回選ばれています。四つの文をそれぞれ一度ずつ使いましょう。";return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent="よい順序です。状況を示し、意外な出来事を示し、何が重要かを説明して、次の検証とともに解決策を提案する。結論は成功の主張ではなく、引き続き検証する内容です。";}else{result.textContent=["問題が起こる前の普通の状況から始めましょう。","次は予想外の問題です。何が重要かを語る前に、何が変わったかを示しましょう。","次に、その問題が人々にとってなぜ重要か説明しましょう。","測定していない結果を約束するのではなく、対応策と次の検証で締めくくりましょう。"][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent="物語をリセットしました。四つの展開を選びましょう。";});
const scenes={stage:{title:"発表者と見えるスライドがある舞台のイラスト",caption:"舞台：発表者とスライドが見えています。ジェスチャーや画面が見えることに情報が依存しないよう、言葉で話の道筋を示しましょう。",result:"アクセスできるもの：声、目に見えるスライドやジェスチャー。不確かなこと：一人一人の聴衆が内容を理解しているかどうか。理解しやすい口頭の説明と質問の機会を提供しましょう。",groups:['dsp-figure','dsp-slide']},camera:{title:"オンラインスライドと小さな発表者の枠のイラスト",caption:"ウェビナー：字幕を使用し、重要なテキストを読み上げ、カメラなしの参加を可能にしましょう。",result:"目に見える合図は発言順の調整に役立つことがありますが、注意を証明するものではありません。代替の参加方法を用意し、マイク音声を明瞭にし、重要な視覚情報が説明されているか確認しましょう。",groups:['dsp-figure','dsp-slide']},audio:{title:"小さなオンライン会議の枠内にあるマイクのイラスト",caption:"音声と字幕：言葉とテキストで説明しなければ、視覚情報は利用できません。",result:"明瞭な音声、正確な字幕、言葉の目印に集中しましょう。スライドが不可欠なら要点を説明し、アクセスしやすいノートを共有します。有益な質問をするのにカメラは必要ありません。",groups:['dsp-audio']},chat:{title:"カメラのないテキストチャットのイラスト",caption:"カメラオフ：チャットメッセージは別の参加経路です。",result:"有益な質問を読み上げるか、機微な詳細を明かさず丁寧に要約しましょう。入力の時間と、別のフォローアップ方法を用意します。カメラの状態から理解度や努力は分かりません。",groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?"数字はすべて正確ですが、ラベルの競合と繰り返される形式により、視覚的な優先順位が不明確です。どの数字が主な要点でしょうか？":"要点に絞ったデザインは人数と共通の分母を目立たせ、棒グラフは同じ目盛りを使っています。相対的な変化は補足情報であり、中心的なメッセージではありません。";}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=["導入","例と重要なこと","意味","次の行動"];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||"［未入力］")).join('\n\n'):"ここに原稿の骨組みが表示されます。";status.textContent=parts.some(Boolean)?"このページに原稿の骨組みを作成しました。入力内容は引き続き編集できます。":"まだテキストが入力されていません。";});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent="ここに原稿の骨組みが表示されます。";status.textContent="骨組みと自己確認を消去しました。";}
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
   timingStatus.textContent=paced?'最初の文の後に意識的な2秒間の間をシミュレーション中。':'意図的な間のない連続した話し方をシミュレーション中。';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'タイミングのシミュレーション完了：文の間に意識的な間が入りました。':'タイミングのシミュレーション完了：文の間に意図的な間はありませんでした。';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='リセットしました。話し方を選び、視覚的なシミュレーションを開始してください。';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'イラストで描かれた架空の発表者がレンズの方を向いています。',obs:'観察：発表者はカメラの方を向いています。それだけでは、感情や参加の度合いについて判断できません。',context:'背景：発表者は遠くにいる聴衆に話しています。レンズを向くのは発表上の選択であり、自信の証明ではありません。'},
  screen:{label:'架空の話し手を簡略化したイラストが横を見ています。',obs:'観察：話し手の視線は横に向いています。その理由は分かりません。',context:'考えられる状況は二つあります。話し手は返答する前に別の画面で字幕を読んでいるのかもしれませんし、残りの持ち時間を確認しているのかもしれません。視線だけでは、どちらの説明が正しいかは分かりません。'},
  off:{label:'カメラはオフで、参加者がチャットで例を尋ねています。',obs:'観察：顔の手がかりはありませんが、参加者は質問をしています。',context:'背景：参加者は有益な追加質問をするためにチャットを選びました。カメラはオフですが、参加には十分意味があり得ます。'}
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
   const token=++epoch;requesting=true;controls();status.textContent='マイクの許可を待っています…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='録音できませんでした。もう一度試すか、録音せずに練習してください。';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='録音を停止しました。録音の再生、消去、端末への保存ができます。';}
       else{status.textContent='音声が録音されませんでした。もう一度試すか、音読の選択肢を使ってください。';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='端末内で録音中です。終わったら「停止」を選んでください。60秒後にマイクは自動で解放されます。';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='マイクが利用できないか、許可が拒否されました。原稿を使って練習できます。';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='録音を停止しました。端末内での再生を準備しています…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='音声プレーヤーを使って再生してください。');});
 clear.addEventListener('click',()=>{erase();status.textContent='録音を消去しました。';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='保存を要求しました。端末のダウンロード先を確認してください。';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='録音を消去し、保留中のマイクアクセス要求を取り消しました。「録音」を選んで新しい練習を始めてください。';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='この環境では端末内録音に対応していないか、安全なページではありません。代わりに原稿を使って練習してください。';
 controls();
})();
