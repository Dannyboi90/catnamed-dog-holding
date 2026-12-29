
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Comincia dalla sala 01, poi passa alla sala 02 e usa una domanda di prova.","10":"Esplora le sale da 01 a 04, ordina i quattro momenti della storia e prova un esempio.","15":"Prova le sale 01, 06, 07, 08 e 09, confronta le scene con webcam e diapositive, poi esercitati con la frase di chiusura. Esplora le altre sale quando vuoi."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='Scegli quattro momenti prima di verificare.';return;}if(new Set(values).size!==4){result.textContent='Una frase compare più di una volta. Usa ciascuna delle quattro frasi una sola volta.';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='Buona sequenza: definisci la situazione, mostra la sorpresa, spiega cosa è in gioco e proponi una soluzione con la prossima verifica. La conclusione resta un\'indagine, non un\'affermazione di successo.';}else{result.textContent=['Comincia dalla situazione normale, prima che compaia il problema.','Poi arriva il problema inatteso; stabilisci cosa è cambiato prima di spiegare cosa è in gioco.','Ora spiega perché il problema è importante per le persone.','Concludi con la risposta e la prossima verifica invece di promettere un risultato che non hai misurato.'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='Storia reimpostata. Scegli quattro momenti.';});
const scenes={stage:{title:'Palco illustrato con un oratore e una diapositiva visibile',caption:'Palco: l\'oratore e la diapositiva sono visibili. Usa indicazioni verbali perché l\'informazione non dipenda dalla visione di gesti o schermo.',result:'Ciò a cui si può accedere: voce, diapositive o gesti visibili. Ciò che resta incerto: se ogni persona comprenda il contenuto. Offri una descrizione verbale accessibile e uno spazio per le domande.',groups:['dsp-figure','dsp-slide']},camera:{title:'Illustrazione di una diapositiva online e un piccolo riquadro dell\'oratore',caption:'Webinar: usa sottotitoli, leggi ad alta voce i testi importanti e consenti la partecipazione senza webcam.',result:'I segnali visibili possono facilitare i turni di parola. Non dimostrano l\'attenzione. Offri una modalità alternativa di partecipazione, assicurati che il microfono sia chiaro e controlla che le informazioni visive importanti vengano descritte.',groups:['dsp-figure','dsp-slide']},audio:{title:'Illustrazione di un microfono in un piccolo riquadro di una riunione online',caption:'Audio e sottotitoli: l\'informazione visiva non è disponibile se non la descrivi a voce e per iscritto.',result:'Concentrati su audio chiaro, sottotitoli accurati e indicazioni verbali. Se una diapositiva è essenziale, descrivine la conclusione e condividi appunti accessibili. Per fare una domanda utile non è necessaria la videocamera.',groups:['dsp-audio']},chat:{title:'Illustrazione di una chat testuale senza webcam',caption:'Webcam spenta: un messaggio in chat offre un\'altra modalità di partecipazione.',result:'Leggi ad alta voce le domande utili o riassumile con rispetto senza rivelare dettagli sensibili. Lascia tempo per scrivere e offri un\'altra modalità per intervenire in seguito. La webcam accesa o spenta non determina comprensione o impegno.',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'Tutte le cifre sono corrette, ma le etichette in concorrenza e i formati ripetuti creano poca gerarchia visiva. Quale numero rappresenta il messaggio principale?':'Il progetto focalizzato mette in risalto i conteggi e il denominatore comune; le barre usano la stessa scala. La variazione relativa è un contesto facoltativo, non il messaggio centrale.';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['Apertura','Esempio e importanza','Significato','Passaggio successivo'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[Non compilato]')).join('\n\n'):'La tua scaletta apparirà qui.';status.textContent=parts.some(Boolean)?'Scaletta assemblata su questa pagina. Le voci rimangono modificabili.':'Non hai ancora inserito testo.';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='La tua scaletta apparirà qui.';status.textContent='Scaletta e autovalutazione cancellate.';}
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
   timingStatus.textContent=paced?'Simulazione di una pausa intenzionale di due secondi dopo la prima frase.':'Simulazione di un’esecuzione continua, senza pause previste.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Simulazione completata: una pausa intenzionale separava le frasi.':'Simulazione completata: nessuna pausa prevista separava le frasi.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Reimpostato. Scegli come parlare e avvia la simulazione visiva.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Un presentatore immaginario illustrato è rivolto verso l’obiettivo.',obs:'Osservazione: il presentatore è rivolto verso la videocamera. Questo, da solo, non giustifica alcuna conclusione sui suoi sentimenti o sulla sua partecipazione.',context:'Contesto: il presentatore parla a un pubblico a distanza. Guardare l’obiettivo è una scelta espositiva; non dimostra sicurezza.'},
  screen:{label:'Una figura stilizzata di una persona immaginaria guarda di lato.',obs:'Osservazione: la persona guarda di lato. Non sappiamo perché.',context:'Due contesti plausibili: chi parla potrebbe leggere un sottotitolo su un secondo schermo prima di rispondere, oppure controllare il tempo di parola rimasto. Lo sguardo da solo non dimostra quale spiegazione sia vera.'},
  off:{label:'La videocamera è spenta; il partecipante chiede un esempio in chat.',obs:'Osservazione: non ci sono segnali facciali, ma il partecipante ha posto una domanda.',context:'Contesto: il partecipante ha scelto la chat per porre un’utile domanda di approfondimento. La videocamera è spenta; la partecipazione può comunque essere significativa.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='In attesa dell’autorizzazione al microfono…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='Registrazione non riuscita. Riprova o esercitati senza registrare.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Registrazione interrotta. Ascolta, cancella o salva il file sul dispositivo.';}
       else{status.textContent='Non è stato acquisito alcun audio. Riprova o scegli la lettura ad alta voce.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Registrazione locale in corso. Seleziona Interrompi quando hai finito; il microfono si disattiverà automaticamente dopo 60 secondi.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Microfono non disponibile o autorizzazione negata. Puoi comunque esercitarti con il testo.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Registrazione interrotta. Preparazione del riproduttore locale…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Usa il lettore audio per avviare la riproduzione.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Registrazione cancellata.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Salvataggio richiesto. Controlla la cartella dei download del dispositivo.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Registrazione eliminata e richiesta di accesso al microfono annullata. Seleziona Registra per una nuova prova.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='La registrazione locale non è supportata qui o la pagina non è sicura. Esercitati usando il testo.';
 controls();
})();
