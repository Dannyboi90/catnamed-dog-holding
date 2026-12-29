
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Empieza en la sala 01, continúa con la sala 02 y prueba una de las preguntas de ensayo.","10":"Explora las salas 01 a 04, ordena los cuatro momentos de la historia y ensaya un ejemplo.","15":"Prueba las salas 01, 06, 07, 08 y 09, compara las escenas de cámara y diapositivas y practica la frase final. Explora las demás salas cuando quieras."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='Elige los cuatro momentos antes de comprobar.';return;}if(new Set(values).size!==4){result.textContent='Una frase aparece más de una vez. Utiliza cada una de las cuatro frases una sola vez.';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='Buena secuencia: establece la situación, muestra la sorpresa, explica lo que está en juego y propone una resolución con la siguiente prueba. La conclusión sigue siendo una investigación, no una afirmación de éxito.';}else{result.textContent=['Empieza con la situación normal antes de que aparezca el problema.','Después viene el problema inesperado; indica qué cambió antes de describir lo que está en juego.','Ahora explica por qué les importa el problema a las personas.','Concluye con la respuesta y la siguiente prueba, en vez de prometer un resultado que no has medido.'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='Historia reiniciada. Elige cuatro momentos.';});
const scenes={stage:{title:'Ilustración de un escenario con ponente y diapositiva visible',caption:'Escenario: se ven el ponente y una diapositiva. Usa indicaciones verbales para que la información no dependa de ver gestos o la pantalla.',result:'Información accesible: voz, diapositivas o gestos visibles. Incertidumbre: si cada persona comprende el contenido. Ofrece descripción verbal accesible y la oportunidad de preguntar.',groups:['dsp-figure','dsp-slide']},camera:{title:'Ilustración de una diapositiva en línea y una ventana pequeña del ponente',caption:'Seminario web: usa subtítulos, lee el texto importante en voz alta y permite participar sin cámara.',result:'Las señales visibles pueden ayudar a tomar la palabra. No demuestran atención. Ofrece una vía alternativa de participación, asegúrate de que el micrófono se entienda y comprueba que se describe la información visual importante.',groups:['dsp-figure','dsp-slide']},audio:{title:'Ilustración de un micrófono en una ventana pequeña de reunión en línea',caption:'Audio y subtítulos: la información visual no está disponible si no la describes oralmente y por escrito.',result:'Céntrate en un audio claro, subtítulos precisos e indicaciones verbales. Si una diapositiva es esencial, describe su conclusión y comparte notas accesibles. Para hacer una pregunta útil no es necesario usar cámara.',groups:['dsp-audio']},chat:{title:'Ilustración de chat de texto sin cámara',caption:'Cámara apagada: un mensaje de chat ofrece otra vía de participación.',result:'Lee las preguntas útiles en voz alta o resúmelas con respeto sin revelar detalles sensibles. Da tiempo para escribir y ofrece otro medio de seguimiento. Tener la cámara encendida o apagada no determina la comprensión ni el esfuerzo.',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'Todas las cifras son correctas, pero las etiquetas que compiten y los formatos repetidos ofrecen poca jerarquía visual. ¿Qué cifra transmite la conclusión principal?':'El diseño centrado destaca las cantidades y el denominador común; las barras tienen la misma escala. El cambio relativo es contexto opcional, no el mensaje principal.';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['Apertura','Ejemplo y qué está en juego','Significado','Siguiente paso'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[Sin completar]')).join('\n\n'):'Tu esquema aparecerá aquí.';status.textContent=parts.some(Boolean)?'Esquema reunido en esta página. Puedes seguir editando las aportaciones.':'Todavía no has introducido texto.';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='Tu esquema aparecerá aquí.';status.textContent='Se han borrado el esquema y la autoevaluación.';}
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
   timingStatus.textContent=paced?'Simulando una pausa deliberada de dos segundos tras la primera frase.':'Simulando una intervención continua, sin pausa prevista.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Simulación de ritmo terminada: una pausa deliberada separó las frases.':'Simulación de ritmo terminada: ninguna pausa prevista separó las frases.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Restablecido. Elige una forma de hablar e inicia la simulación visual.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Un presentador ficticio ilustrado mira al objetivo.',obs:'Observación: el presentador mira hacia la cámara. Eso por sí solo no justifica ninguna conclusión sobre sus emociones ni su implicación.',context:'Contexto: el presentador se dirige a un público a distancia. Mirar al objetivo es una decisión de presentación; no demuestra seguridad.'},
  screen:{label:'Una persona ficticia representada de forma esquemática mira hacia un lado.',obs:'Observación: la mirada de la persona se dirige hacia un lado. No sabemos por qué.',context:'Dos contextos plausibles: la persona podría estar leyendo un subtítulo en otra pantalla antes de responder o comprobando cuánto tiempo le queda para hablar. La mirada por sí sola no demuestra cuál de las explicaciones es cierta.'},
  off:{label:'La cámara está apagada; el participante pide un ejemplo en el chat.',obs:'Observación: no hay señales faciales disponibles, pero el participante ha hecho una pregunta.',context:'Contexto: el participante ha elegido el chat para hacer una pregunta de seguimiento útil. Tiene la cámara apagada; su participación puede seguir siendo valiosa.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='Esperando permiso para usar el micrófono…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='Ha fallado la grabación. Inténtalo de nuevo o ensaya sin grabar.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Grabación detenida. Escucha, borra o guarda este fragmento en tu dispositivo.';}
       else{status.textContent='No se ha captado audio. Inténtalo de nuevo o usa la opción de lectura en voz alta.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Grabando en el dispositivo. Elige Detener cuando termines; el micrófono se desactivará automáticamente tras 60 segundos.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Micrófono no disponible o permiso denegado. Puedes seguir practicando con el guion.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Grabación detenida. Preparando reproducción local…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Usa el reproductor de audio para iniciar la reproducción.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Grabación borrada.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Guardado solicitado. Comprueba la carpeta de descargas de tu dispositivo.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Se ha borrado la grabación y cancelado la solicitud de acceso al micrófono pendiente. Elige Grabar para iniciar otro ensayo.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='Aquí no se admite la grabación local o la página no es segura. Ensaya utilizando el guion.';
 controls();
})();
