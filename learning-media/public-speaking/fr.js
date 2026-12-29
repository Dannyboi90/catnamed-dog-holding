
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Commencez par la salle 01, puis la salle 02, et essayez une question de répétition.","10":"Explorez les salles 01 à 04, puis ordonnez les quatre temps du récit et répétez un exemple.","15":"Essayez les salles 01, 06, 07, 08 et 09, comparez les scènes de webcam et de diapositives, puis répétez la phrase de conclusion. Parcourez les autres salles quand vous le souhaitez."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent="Choisissez quatre temps avant de vérifier.";return;}if(new Set(values).size!==4){result.textContent="Une phrase apparaît plusieurs fois. Utilisez chacune des quatre phrases une seule fois.";return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent="Bonne séquence : installez la situation, montrez la surprise, expliquez l’enjeu et proposez une résolution avec le prochain test. La conclusion reste une investigation, pas une affirmation de succès.";}else{result.textContent=["Commencez par la situation ordinaire avant l’apparition du problème.","Le problème inattendu vient ensuite ; établissez ce qui a changé avant de décrire les enjeux.","Expliquez maintenant pourquoi le problème importe aux personnes concernées.","Terminez par la réponse et le prochain test, au lieu de promettre un résultat non mesuré."][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent="Récit réinitialisé. Choisissez quatre temps.";});
const scenes={stage:{title:"Illustration d’une scène avec un orateur et une diapositive visible",caption:"Scène : un orateur et une diapositive sont visibles. Utilisez des repères oraux pour que l’information ne dépende pas de la perception des gestes ou de l’écran.",result:"Ce qui est accessible : la voix, les diapositives visibles ou les gestes. Ce qui reste incertain : la compréhension de chaque personne. Proposez une description orale accessible et un moment pour les questions.",groups:['dsp-figure','dsp-slide']},camera:{title:"Illustration d’une diapositive en ligne et d’un petit cadre montrant l’orateur",caption:"Webinaire : utilisez les sous-titres, lisez à voix haute les textes importants et proposez de participer sans caméra.",result:"Les indices visibles peuvent faciliter les tours de parole. Ils ne prouvent pas l’attention. Proposez un autre mode de participation, vérifiez la clarté du microphone et assurez-vous que l’information visuelle importante est décrite.",groups:['dsp-figure','dsp-slide']},audio:{title:"Illustration d’un microphone dans une petite fenêtre de réunion en ligne",caption:"Audio et sous-titres : les informations visuelles sont indisponibles à moins de les décrire à l’oral et à l’écrit.",result:"Privilégiez un son clair, des sous-titres exacts et des repères verbaux. Si une diapositive est essentielle, décrivez son message à retenir et partagez des notes accessibles. Une caméra n’est pas nécessaire pour poser une question utile.",groups:['dsp-audio']},chat:{title:"Illustration d’un chat écrit sans caméra",caption:"Caméra désactivée : un message de chat offre une autre façon de participer.",result:"Lisez à voix haute les questions utiles ou résumez-les avec respect, sans dévoiler de détails sensibles. Laissez du temps pour écrire et proposez un autre moyen de suivi. L’état de la caméra ne détermine ni la compréhension ni l’effort.",groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?"Tous les chiffres sont exacts, mais les libellés concurrents et les formats répétés laissent peu de hiérarchie visuelle. Quel nombre constitue le message principal ?":"La présentation ciblée met en valeur les effectifs et leur dénominateur commun ; les barres utilisent une échelle commune. La variation relative est un contexte facultatif, pas le message central.";}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=["Ouverture","Exemple et enjeux","Signification","Prochaine étape"];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||"[Non renseigné]")).join('\n\n'):"Votre plan apparaîtra ici.";status.textContent=parts.some(Boolean)?"Plan assemblé sur cette page. Les entrées restent modifiables.":"Aucun texte saisi pour le moment.";});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent="Votre plan apparaîtra ici.";status.textContent="Plan et vérification personnelle effacés.";}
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
   timingStatus.textContent=paced?'Simulation d’une pause volontaire de deux secondes après la première phrase.':'Simulation d’une diction continue, sans pause prévue.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Simulation terminée : une pause volontaire séparait les phrases.':'Simulation terminée : aucune pause prévue ne séparait les phrases.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Réinitialisé. Choisissez une manière de parler et lancez la simulation visuelle.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Un présentateur fictif illustré fait face à l’objectif.',obs:'Observation : le présentateur fait face à la caméra. Cela seul ne justifie aucune conclusion sur ses sentiments ou son implication.',context:'Contexte : le présentateur s’adresse à un public distant. Regarder l’objectif est un choix de présentation ; cela ne prouve pas son assurance.'},
  screen:{label:'Personne fictive dessinée qui regarde sur le côté.',obs:'Observation : la personne regarde sur le côté. Nous ne savons pas pourquoi.',context:'Deux contextes plausibles : la personne lit peut-être un sous-titre sur un deuxième écran avant de répondre, ou vérifie le temps de parole restant. Le regard seul ne permet pas de déterminer quelle explication est vraie.'},
  off:{label:'La caméra est éteinte ; le participant demande un exemple dans le chat.',obs:'Observation : aucun indice facial n’est disponible, mais le participant a posé une question.',context:'Contexte : le participant utilise le chat pour poser une question de suivi utile. Sa caméra est éteinte ; sa participation peut néanmoins être pertinente.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='En attente de l’autorisation du microphone…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='L’enregistrement a échoué. Réessayez ou entraînez-vous sans enregistrer.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Enregistrement arrêté. Écoutez, effacez ou sauvegardez cet extrait sur votre appareil.';}
       else{status.textContent='Aucun son n’a été capté. Réessayez ou utilisez l’option de lecture à voix haute.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Enregistrement local en cours. Choisissez Arrêter quand vous avez terminé ; le microphone sera automatiquement libéré après 60 secondes.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Microphone indisponible ou autorisation refusée. Vous pouvez encore vous entraîner à partir du texte.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Enregistrement arrêté. Préparation de la réécoute locale…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Utilisez le lecteur audio pour lancer la lecture.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Enregistrement effacé.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Sauvegarde demandée. Vérifiez le dossier de téléchargement de votre appareil.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='L\'enregistrement et la demande d\'accès au microphone en attente ont été effacés. Sélectionnez Enregistrer pour une nouvelle répétition.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='L’enregistrement local n’est pas pris en charge ici ou la page n’est pas sécurisée. Entraînez-vous plutôt avec le texte.';
 controls();
})();
