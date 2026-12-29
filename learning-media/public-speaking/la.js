
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Incipe a conclavi 01, deinde ad conclave 02 transi ac una quaestione ad exercitium utere.","10":"Explora conclavia 01 ad 04; deinde quattuor partes narrationis ordina et unum exemplum exerce.","15":"Tenta conclavia 01, 06, 07, 08 et 09, compara scaenas camerae et imaginum, deinde sententiam ultimam exerce. Cetera conclavia quando vis percurre."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='Quattuor partes elige ante examen.';return;}if(new Set(values).size!==4){result.textContent='Sententia plus quam semel apparet. Unaquaque ex quattuor sententiis semel utere.';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='Bonus ordo: condicionem constitue, admirationem ostende, quid intersit explica et solutionem cum proximo experimento propone. Conclusio investigatio manet, non affirmatio successus.';}else{result.textContent=['A condicione communi incipe antequam difficultas appareat.','Sequitur difficultas inopinata; quid mutatum sit indica antequam explices quid intersit.','Nunc explica cur difficultas hominibus intersit.','Conclude responsione et proximo experimento, potius quam exitum promittere quem non mensus es.'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='Narratio restituta est. Quattuor partes elige.';});
const scenes={stage:{title:'Scaena illustrata cum oratore et imagine visibili',caption:'Scaena: orator et imago visibiles sunt. Signis verbalibus utere ne informatio a gestibus aut velo conspiciendis pendeat.',result:'Quod accipi potest: vox, imagines vel gestus visibiles. Incertum: an quisque rem intellegat. Descriptionem verbalem accessibilem et occasionem quaestionum offer.',groups:['dsp-figure','dsp-slide']},camera:{title:'Illustratio imaginis interretialis et parvae imaginis oratoris',caption:'Seminarium interretiale: titulis synchronis utere, textum gravem voce alta lege et participationem sine camera praebe.',result:'Signa visibilia ordinem loquendi adiuvare possunt. Attentionem probare non possunt. Aliam viam participationis da, claritatem microphoni cura et verifica an informatio visiva gravis describatur.',groups:['dsp-figure','dsp-slide']},audio:{title:'Illustratio microphoni in parva imagine conventus interretialis',caption:'Sonus et tituli synchroni: informatio visiva non praesto est nisi eam sermone et textu describis.',result:'Sonum clarum, titulos synchronos accuratos et signa verbalia cura. Si imago necessaria est, summam eius describe et notas accessibiles communica. Camera non opus est ad quaestionem utilem rogandam.',groups:['dsp-audio']},chat:{title:'Colloquium textuale sine camera illustratum',caption:'Camera inactiva: nuntius textualis aliam viam participandi praebet.',result:'Quaestiones utiles voce alta lege aut reverenter compendio expone, rebus secretis non revelatis. Tempus scribendi da et aliam viam postea respondendi. Status camerae intellectum vel conatum non definit.',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'Omnes numeri accurati sunt, sed tituli aemulantes formaeque repetitae parum ordinis visivi praebent. Quis numerus summam exprimit?':'Ratio focalis numeros et denominatorem communem illustrat; vectes eadem scala utuntur. Mutatio relativa contextus ad libitum est, non nuntius centralis.';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['Exordium','Exemplum et quid intersit','Sensus','Gradus proximus'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[Non impletum]')).join('\n\n'):'Conspectus tuus hic apparebit.';status.textContent=parts.some(Boolean)?'Conspectus in hac pagina compositus est. Data inserta mutari adhuc possunt.':'Nullus textus adhuc insertus est.';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='Conspectus tuus hic apparebit.';status.textContent='Conspectus et examen proprium deleta sunt.';}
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
   timingStatus.textContent=paced?'Simulatur intervallum deliberatum duarum secundarum post primam sententiam.':'Simulatur oratio continua sine intervallo constituto.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Simulatio temporis perfecta: silentium deliberatum sententias separavit.':'Simulatio temporis perfecta: nullum silentium constitutum sententias separavit.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Restitutum. Elige modum dicendi et simulationem visualem age.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Orator ficticius depictus ad lentem vertitur.',obs:'Observatio: orator ad cameram spectat. Ex hoc solo nihil de affectibus aut participatione eius concludi licet.',context:'Contextus: orator ad auditores remotos loquitur. Ad lentem spectare modus praesentandi est; fiduciam non probat.'},
  screen:{label:'Orator fictus simpliciter depictus ad latus aspicit.',obs:'Observatio: aspectus oratoris ad latus dirigitur. Cur ita sit, nescimus.',context:'Duo contextus probabiles: orator titulum scriptum in altero ostensorio ante responsum legere potest, aut quantum temporis dicendi restet inspicere. Solus aspectus non ostendit quae explicatio vera sit.'},
  off:{label:'Camera exstincta est; particeps exemplum in colloquio scripto rogat.',obs:'Observatio: nullum indicium vultus praesto est, sed particeps quaestionem posuit.',context:'Contextus: particeps colloquium scriptum elegit ut quaestionem utilem additam roget. Camera eius exstincta est, sed participatio tamen utilis esse potest.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='Permissio microphoni exspectatur…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='Memoria soni defecit. Iterum experire aut sine memoria exerce.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Memoria soni sistitur. Audi, dele aut serva hunc sonum in instrumento tuo.';}
       else{status.textContent='Nullus sonus captus est. Iterum experire aut magna voce lege.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Sonus in instrumento memoratur. Siste elige cum perfeceris; microphonum post 60 secundas sponte liberabitur.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Microphonum non praesto est vel permissio negata. Etiam e textu exercere potes.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Memoria soni sistitur. Repetita auditio localis paratur…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Instrumento soni utere ut auditionem incipias.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Memoria soni deleta est.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Servatio petita est. Locum receptaculorum in instrumento inspice.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Vox impressa deleta, petitio microphoni pendens revocata est. Vocem imprimere elige ad novam exercitationem.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='Memoria soni localis hic non sustinetur aut pagina non secura est. Textu potius exerce.';
 controls();
})();
