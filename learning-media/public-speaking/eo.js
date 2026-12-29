
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Komencu per Ĉambro 01, poste Ĉambro 02, kaj uzu unu provludan demandon.","10":"Esploru Ĉambrojn 01 ĝis 04, poste aranĝu la kvar rakontopaŝojn kaj provludu unu ekzemplon.","15":"Provu Ĉambrojn 01, 06, 07, 08 kaj 09, komparu la retkameraajn kaj lumbildajn scenojn, poste provludu la finan frazon. Foliumu la aliajn ĉambrojn kiam ajn vi ŝatas."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent="Elektu kvar paŝojn antaŭ kontrolo.";return;}if(new Set(values).size!==4){result.textContent="Frazo aperas pli ol unufoje. Uzu ĉiun el la kvar frazoj nur unufoje.";return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent="Bona sinsekvo: starigu la situacion, montru la surprizon, klarigu kio estas en risko, kaj proponu solvon kun la sekva testo. La konkludo restas esploro, ne aserto de sukceso.";}else{result.textContent=["Komencu per la ordinara situacio antaŭ ol aperas la problemo.","Poste venas la neatendita problemo; konstatu kio ŝanĝiĝis antaŭ ol priskribi kio estas en risko.","Nun klarigu kial la problemo gravas al homoj.","Finu per la respondo kaj la sekva testo, anstataŭ promesi rezulton, kiun vi ne mezuris."][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent="Rakonto restarigita. Elektu kvar paŝojn.";});
const scenes={stage:{title:"Ilustrita scenejo kun prezentanto kaj videbla lumbildo",caption:"Scenejo: prezentanto kaj lumbildo estas videblaj. Uzu parolajn orientilojn, por ke informoj ne dependu de vidado de gestoj aŭ la ekrano.",result:"Kio estas alirebla: voĉo, videblaj lumbildoj aŭ gestoj. Kio estas necerta: ĉu iu individue komprenas la enhavon. Ofertu alireblan parolan priskribon kaj okazon por demandoj.",groups:['dsp-figure','dsp-slide']},camera:{title:"Ilustraĵo de reta lumbildo kaj malgranda prezentantokadro",caption:"Retseminario: uzu subtitolojn, laŭtlegu gravan tekston kaj disponigu senkameraan partoprenon.",result:"Videblaj signoj povas subteni laŭvican paroladon. Ili ne povas pruvi atenton. Donu alternativan partoprenvojon, certigu klaran mikrofonan sonon kaj kontrolu, ke gravaj vidaj informoj estas priskribitaj.",groups:['dsp-figure','dsp-slide']},audio:{title:"Ilustraĵo de mikrofono en malgranda retkunvena kadro",caption:"Sono kaj subtitoloj: vidaj informoj ne estas disponeblaj krom se vi priskribas ilin en parolo kaj teksto.",result:"Koncentriĝu pri klara sono, precizaj subtitoloj kaj parolaj orientiloj. Se lumbildo estas esenca, priskribu ĝian ĉefmesaĝon kaj dividu alireblajn notojn. Kamerao ne necesas por fari utilan demandon.",groups:['dsp-audio']},chat:{title:"Ilustrita teksta babilejo sen kamerao",caption:"Kamerao malŝaltita: babileja mesaĝo ofertas apartan partoprenvojon.",result:"Laŭtlegu utilajn demandojn aŭ resumu ilin respekteme sen malkaŝi sentemajn detalojn. Donu tempon por tajpado kaj alternativan rimedon por posta komunikado. Kameraa stato ne determinas komprenon aŭ penadon.",groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?"Ĉiuj ciferoj estas precizaj, sed konkurantaj etikedoj kaj ripetitaj formatoj malfortigas la vidan hierarkion. Kiu nombro estas la ĉefmesaĝo?":"La fokusita dezajno elstarigas la nombrojn kaj komunan denominatoron; la stangoj uzas komunan skalon. La relativa ŝanĝo estas nedeviga kunteksto, ne la ĉefa mesaĝo.";}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=["Komenco","Ekzemplo kaj kio estas en risko","Signifo","Sekva paŝo"];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||"[Ne plenigita]")).join('\n\n'):"Via skizo aperos ĉi tie.";status.textContent=parts.some(Boolean)?"Skizo kunmetita sur ĉi tiu paĝo. La enigaĵoj restas redakteblaj.":"Ankoraŭ neniu teksto enigita.";});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent="Via skizo aperos ĉi tie.";status.textContent="Skizo kaj memkontrolo forigitaj.";}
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
   timingStatus.textContent=paced?'Simulado de intenca dusekunda paŭzo post la unua frazo.':'Simulado de kontinua prezentado, sen planita paŭzo.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Tempiga simulado finiĝis: intenca paŭzo apartigis la frazojn.':'Tempiga simulado finiĝis: neniu planita paŭzo apartigis la frazojn.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Restarigite. Elektu parolmanieron kaj rulu la vidan simuladon.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Stiligita fikcia prezentanto frontas la lenson.',obs:'Observo: la prezentanto frontas la kameraon. Nur el tio ne eblas konkludi ion pri liaj sentoj aŭ partopreno.',context:'Kunteksto: la prezentanto parolas al malproksima aŭskultantaro. Fronti la lenson estas prezenta elekto; tio ne pruvas memfidon.'},
  screen:{label:'Stiligita fikcia parolanto rigardas flanken.',obs:'Observado: la parolanto rigardas flanken. Ni ne scias kial.',context:'Du eblaj kuntekstoj: la parolanto eble legas subtitolon sur dua ekrano antaŭ ol respondi, aŭ kontrolas la restantan paroltempon. La rigardo sola ne montras, kiu klarigo estas vera.'},
  off:{label:'La kamerao estas malŝaltita; la partoprenanto petas ekzemplon en la babilejo.',obs:'Observo: neniu vizaĝa signalo disponeblas, sed la partoprenanto faris demandon.',context:'Kunteksto: la partoprenanto elektis la babilejon por fari utilan aldonan demandon. La kamerao estas malŝaltita; la partopreno tamen povas esti signifoplena.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='Atendante mikrofonpermeson…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='La registrado malsukcesis. Provu denove aŭ ekzercu sen registri.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Registrado haltis. Aŭskultu, forviŝu aŭ konservu ĉi tiun fragmenton en via aparato.';}
       else{status.textContent='Neniu sono estis kaptita. Provu denove aŭ uzu la laŭtlegan eblon.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Registrado okazas loke. Elektu Halti kiam vi finas; la mikrofono aŭtomate malŝaltiĝos post 60 sekundoj.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Mikrofono ne disponeblas aŭ permeso estis rifuzita. Vi ankoraŭ povas ekzerci per la teksto.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Registrado haltis. Preparado de loka reludado…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Uzu la sonludilon por komenci reludadon.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Registraĵo forviŝita.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Konservado petita. Kontrolu la elŝutan lokon de via aparato.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Registraĵo forviŝita kaj atendanta mikrofonpeto nuligita. Elektu Registri por nova provo.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='Loka registrado ne estas subtenata ĉi tie aŭ la paĝo ne estas sekura. Anstataŭe ekzercu per la teksto.';
 controls();
})();
