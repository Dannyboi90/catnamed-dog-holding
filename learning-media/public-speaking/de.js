
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Beginne mit Raum 01, dann Raum 02, und nutze eine Übungsfrage.","10":"Erkunde Raum 01 bis 04, ordne dann die vier Erzählschritte und probe ein Beispiel.","15":"Probiere Raum 01, 06, 07, 08 und 09 aus, vergleiche die Webcam- und Folienszenen und übe den Schlusssatz. Erkunde die anderen Räume, wann immer du möchtest."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent="Wähle vier Schritte, bevor du prüfst.";return;}if(new Set(values).size!==4){result.textContent="Ein Satz kommt mehrmals vor. Verwende jeden der vier Sätze genau einmal.";return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent="Gute Reihenfolge: Ausgangssituation etablieren, Überraschung zeigen, Konsequenzen erklären und eine Lösung mit dem nächsten Test vorschlagen. Der Schluss bleibt eine Untersuchung, keine Erfolgsbehauptung.";}else{result.textContent=["Beginne mit der gewöhnlichen Ausgangssituation, bevor das Problem auftritt.","Das unerwartete Problem kommt als Nächstes; zeige, was sich geändert hat, bevor du die Konsequenzen beschreibst.","Erkläre jetzt, warum das Problem für die Menschen wichtig ist.","Schließe mit der Reaktion und dem nächsten Test ab, statt ein nicht gemessenes Ergebnis zu versprechen."][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent="Geschichte zurückgesetzt. Wähle vier Schritte.";});
const scenes={stage:{title:"Illustrierte Bühne mit einem Vortragenden und einer sichtbaren Folie",caption:"Bühne: Eine vortragende Person und eine Folie sind sichtbar. Verwende verbale Orientierungssignale, damit Informationen nicht vom Sehen der Gesten oder des Bildschirms abhängen.",result:"Was zugänglich ist: Stimme, sichtbare Folien oder Gesten. Was ungewiss bleibt: ob einzelne Personen den Inhalt verstehen. Biete eine barrierearme mündliche Beschreibung und Gelegenheit für Fragen.",groups:['dsp-figure','dsp-slide']},camera:{title:"Illustration einer Online-Folie und eines kleinen Sprecherfensters",caption:"Webinar: Nutze Untertitel, lies wichtige Texte laut vor und ermögliche Teilnahme ohne Kamera.",result:"Sichtbare Signale können den Sprecherwechsel unterstützen. Sie beweisen keine Aufmerksamkeit. Biete einen alternativen Teilnahmeweg, sorge für verständlichen Mikrofonton und prüfe, ob wichtige visuelle Informationen beschrieben werden.",groups:['dsp-figure','dsp-slide']},audio:{title:"Illustration eines Mikrofons in einem kleinen Online-Besprechungsfenster",caption:"Audio und Untertitel: Visuelle Informationen sind nicht verfügbar, außer du beschreibst sie in Sprache und Text.",result:"Konzentriere dich auf klaren Ton, präzise Untertitel und verbale Orientierungssignale. Wenn eine Folie wesentlich ist, beschreibe ihre Kernaussage und teile barrierearme Notizen. Eine Kamera ist nicht nötig, um eine sinnvolle Frage zu stellen.",groups:['dsp-audio']},chat:{title:"Illustrierter Textchat ohne Kamera",caption:"Kamera aus: Eine Chatnachricht bietet einen anderen Teilnahmeweg.",result:"Lies nützliche Fragen vor oder fasse sie respektvoll zusammen, ohne sensible Details preiszugeben. Gib Zeit zum Tippen und biete eine alternative Möglichkeit für Nachfragen. Der Kamerastatus bestimmt weder Verständnis noch Einsatz.",groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?"Alle Zahlen stimmen, aber konkurrierende Beschriftungen und wiederholte Formate ergeben wenig visuelle Hierarchie. Welche Zahl ist die Kernaussage?":"Die fokussierte Gestaltung hebt die absoluten Zahlen und den gemeinsamen Nenner hervor; die Balken nutzen dieselbe Skala. Die relative Änderung ist optionaler Kontext, nicht die zentrale Botschaft.";}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=["Einstieg","Beispiel und Konsequenzen","Bedeutung","Nächster Schritt"];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||"[Nicht ausgefüllt]")).join('\n\n'):"Dein Redegerüst erscheint hier.";status.textContent=parts.some(Boolean)?"Redegerüst auf dieser Seite erstellt. Die Einträge bleiben bearbeitbar.":"Noch kein Text eingegeben.";});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent="Dein Redegerüst erscheint hier.";status.textContent="Redegerüst und Selbstprüfung gelöscht.";}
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
   timingStatus.textContent=paced?'Eine bewusste zweisekündige Pause nach dem ersten Satz wird simuliert.':'Ein durchgehender Vortrag ohne geplante Pause wird simuliert.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Timing-Simulation abgeschlossen: Eine bewusste Pause trennte die Sätze.':'Timing-Simulation abgeschlossen: Keine geplante Pause trennte die Sätze.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Zurückgesetzt. Wähle eine Sprechweise und starte die visuelle Simulation.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Stilisierter fiktiver Vortragender schaut ins Objektiv.',obs:'Beobachtung: Der Vortragende schaut zur Kamera. Allein daraus lässt sich nichts über seine Gefühle oder Beteiligung ableiten.',context:'Kontext: Der Vortragende spricht zu einem entfernten Publikum. In das Objektiv zu schauen ist eine Entscheidung für den Vortrag; es beweist kein Selbstvertrauen.'},
  screen:{label:'Eine stilisierte, fiktive sprechende Person blickt zur Seite.',obs:'Beobachtung: Die Person blickt zur Seite. Wir wissen nicht, warum.',context:'Zwei plausible Kontexte: Die sprechende Person liest vielleicht vor ihrer Antwort Untertitel auf einem zweiten Bildschirm oder prüft die verbleibende Redezeit. Der Blick allein zeigt nicht, welche Erklärung zutrifft.'},
  off:{label:'Die Kamera ist aus; die teilnehmende Person bittet im Chat um ein Beispiel.',obs:'Beobachtung: Es ist kein Gesichtssignal verfügbar, aber jemand hat eine Frage gestellt.',context:'Kontext: Die teilnehmende Person hat den Chat für eine nützliche Nachfrage gewählt. Die Kamera ist aus; die Beteiligung kann dennoch wertvoll sein.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='Warte auf Mikrofonberechtigung …';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='Die Aufnahme ist fehlgeschlagen. Versuche es erneut oder übe ohne Aufnahme.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Aufnahme beendet. Höre die Aufnahme an, lösche oder speichere sie auf deinem Gerät.';}
       else{status.textContent='Es wurde kein Ton aufgenommen. Versuche es erneut oder nutze die Vorleseoption.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Die Aufnahme läuft lokal. Wähle Stopp, wenn du fertig bist; das Mikrofon wird nach 60 Sekunden automatisch freigegeben.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Mikrofon nicht verfügbar oder Berechtigung verweigert. Du kannst weiterhin anhand des Skripts üben.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Aufnahme beendet. Lokale Wiedergabe wird vorbereitet …';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Nutze den Audioplayer, um die Wiedergabe zu starten.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Aufnahme gelöscht.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Speichern angefordert. Prüfe den Downloadordner deines Geräts.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Aufnahme gelöscht und ausstehende Mikrofonanfrage abgebrochen. Wähle Aufnehmen für eine neue Übung.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='Lokale Aufnahmen werden hier nicht unterstützt oder die Seite ist nicht sicher. Übe stattdessen anhand des Skripts.';
 controls();
})();
