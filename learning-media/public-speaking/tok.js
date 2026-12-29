
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"o open lon tomo 01. o tawa tomo 02. o kepeken e wile sona wan pi pali sin toki.","10":"o lukin e tomo 01 tawa 04, o wan e kipisi 4 pi toki suli, o pali sin toki e sitelen ijo wan.","15":"o kepeken e tomo 01, 06, 07, 08 en 09. o lukin ante e sitelen pi ilo sitelen jan en sitelen lipu. o pali sin e toki pini. sina wile la o lukin e tomo ante lon tenpo ale."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent="o anu e kipisi 4 lon tenpo pi lukin sona ala.";return;}if(new Set(values).size!==4){result.textContent="toki wan li lon lon nasin nanpa mute. o kepeken e toki wan wan pi nasin 4 lon tenpo wan taso.";return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent="nasin pona: o pana e ijo open, o pana e ijo namako, o toki sona e ijo suli, o wile e nasin pona poka pi lukin sona kama. toki pini li awen pali sona. ona li toki pini pi pona lon ala.";}else{result.textContent=["o open kepeken ijo open pi tenpo ale, lon tenpo pi ike kama ala.","ijo ike pi jan li awen ala sona li kama lon kipisi kama. o toki e ijo ante lon open, o toki e ijo suli lon tenpo kama.","tenpo ni la o toki e ni: ike ni li suli tawa jan tan seme?","o pini kepeken toki sin e lukin sona kama. o toki ala e ijo pona kama pi sina lukin nanpa ala."][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent="toki suli li open sin. o anu e kipisi 4.";});
const scenes={stage:{title:"sitelen pi supa musi: jan toki en lipu sitelen li ken lukin",caption:"supa musi: jan toki en lipu sitelen li ken lukin. o kepeken e toki sona pi tawa nasin, tawa ni: sona li wile ala e lukin tawa luka anu supa sitelen.",result:"ijo ken: kalama uta, lipu sitelen pi ken lukin, anu tawa luka. ijo pi sona ala: jan wan li kama sona e kon anu seme. o toki kalama e toki sona pi ken kute sona, o pana e tenpo tawa wile sona.",groups:['dsp-figure','dsp-slide']},camera:{title:"sitelen pi lipu sitelen lon linja ilo en leko lili pi jan toki",caption:"kulupu toki pi linja ilo: o kepeken e sitelen pi toki kalama. o toki kalama e nimi suli. o pana e ken lon kulupu kepeken ala ilo sitelen jan.",result:"sitelen sona pi ken lukin li ken pona e tenpo jan ante li toki. ona li pana ala e sona lon pi kute jan. o pana e nasin ante pi poka kulupu. o pona e kalama suno pi ilo kute. o lukin sona e ni: ijo lukin suli li jo e toki sona.",groups:['dsp-figure','dsp-slide']},audio:{title:"sitelen pi ilo kute uta lon leko lili pi kulupu toki pi linja ilo",caption:"kalama en sitelen toki: jan li ken ala jo e sona lukin sina la sina wile toki e ona lon kalama en sitelen nimi.",result:"o pali tawa kalama suno, tawa sitelen pi toki kalama lon, tawa nimi nasin. lipu sitelen li wile lon a la o toki e sona suli ona, o pana tawa jan e sitelen sona pi ken kepeken. jan li wile ala e ilo sitelen jan tawa pana e wile sona pona.",groups:['dsp-audio']},chat:{title:"sitelen pi toki sitelen pi ilo sitelen jan ala",caption:"ilo sitelen jan pini: toki sitelen li nasin ante pi lon kulupu.",result:"o toki kalama e wile sona pona, anu o toki lili e kon ona lon pona, kepeken ala pana e sona len suli tawa jan ante. o pana e tenpo tawa sitelen en nasin ante pi toki sin tenpo kama. nasin ilo sitelen jan li sona lon ala e ken sona anu wawa pali jan.",groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?"nanpa ale li lon. taso nimi mute pi utala e lukin en nasin sama mute li pana e nasin pi sona suli lili. nanpa seme li kon suli pi toki ni?":"sitelen pi toki suli wan li pana wawa e nanpa jan pini e nanpa jan ale sama. sitelen linja li kepeken nasin nanpa sama. ante suli pi nanpa open li ken sona namako, li kon suli ala.";}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=["open toki","sitelen ijo en ijo suli pi ken kama ike","kon","pali kama"];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||"[mi pana ala e nimi]")).join('\n\n'):"lipu nasin toki sina li kama lon ni.";status.textContent=parts.some(Boolean)?"lipu nasin toki li kama wan lon lipu ni. sina awen ken ante e nimi pi sina pana.":"mi pana ala e sitelen nimi lon tenpo ni.";});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent="lipu nasin toki sina li kama lon ni.";status.textContent="lipu nasin toki en lukin sona sina taso li weka.";}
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
   timingStatus.textContent=paced?'sitelen tenpo li pali e kalama ala tan wile lon sekon tu lon pini pi toki nanpa wan.':'sitelen tenpo li pali e nasin toki awen, kalama ala tan wile li lon ala.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'sitelen tenpo li pini: kalama ala tan wile li kipisi e toki tu.':'sitelen tenpo li pini: kalama ala tan wile li kipisi ala e toki tu.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='ilo li open sin. o anu e nasin toki, o pali e sitelen tenpo.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'sitelen musi pi jan toki li lukin tawa oko ilo.',obs:'ijo lukin: jan toki li lukin tawa ilo sitelen. ni taso la sina ken ala sona e pilin ona anu pali ona lon kulupu.',context:'ijo lon poka: jan toki li toki tawa jan kute lon ma weka. lukin tawa oko ilo li nasin toki ona; ni li pana sona ala e wawa pilin ona.'},
  screen:{label:'sitelen musi pi jan toki li lukin tawa poka.',obs:'lukin: jan toki li lukin tawa poka. mi sona ala e tan.',context:'tan ken tu li lon: jan toki li lukin e sitelen toki lon ilo nanpa tu, li ken lukin e tenpo toki pi awen. lukin ona taso li pana ala e sona pi tan lon.'},
  off:{label:'oko ilo li pini; jan kulupu li wile e sitelen sona kepeken toki sitelen.',obs:'ijo lukin: sona lukin pi sinpin lawa li lon ala. taso jan kulupu li pana e toki pi wile sona.',context:'ijo lon poka: jan kulupu li anu toki sitelen tawa pana pi toki wile sona pona. oko ilo ona li pini; pali ona lon kulupu li ken pona kin.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='ilo li awen e ken kute…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='awen kalama li pakala. o alasa sin anu o pali sin kepeken awen kalama ala.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='awen kalama li pini. o kute, o weka, anu o awen e kalama ni lon ilo sina.';}
       else{status.textContent='ilo li awen ala e kalama. o alasa sin anu o toki wawa taso.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='ilo li awen e kalama lon ilo sina. sina pini la o anu e pini. ilo kute li pini lon tenpo sekon 60 kama.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='ilo kute li lon ala, anu sina pana ala e ken. sina ken pali sin kepeken toki sitelen kin.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='awen kalama li pini. kute sin lon ilo sina li kama…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='o kepeken ilo kalama tawa open e kute sin.');});
 clear.addEventListener('click',()=>{erase();status.textContent='kalama awen li weka.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='sina wile awen e kalama. o lukin e poki pi ijo kama lon ilo sina.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='kalama li weka. wile ken pi ilo kute li weka. o wile awen e kalama sin la, o open e pali sin.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='ilo ni li ken ala awen e kalama lon ona taso, anu lipu li awen pona ala. o pali sin kepeken toki sitelen taso.';
 controls();
})();
