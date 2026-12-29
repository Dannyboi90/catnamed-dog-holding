
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Comece pela sala 01, depois vá à sala 02 e use uma pergunta de ensaio.","10":"Explore as salas 01 a 04, depois organize as quatro etapas da história e ensaie um exemplo.","15":"Experimente as salas 01, 06, 07, 08 e 09, compare as cenas da webcam e dos slides e ensaie a frase final. Navegue pelas demais salas quando quiser."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent="Escolha quatro etapas antes de verificar.";return;}if(new Set(values).size!==4){result.textContent="Uma frase aparece mais de uma vez. Use cada uma das quatro frases uma única vez.";return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent="Boa sequência: apresente a situação, mostre a surpresa, explique o que está em jogo e proponha uma resolução com o próximo teste. A conclusão continua sendo uma investigação, não uma afirmação de sucesso.";}else{result.textContent=["Comece pela situação comum antes de surgir o problema.","O problema inesperado vem a seguir; estabeleça o que mudou antes de descrever o que está em jogo.","Agora explique por que o problema importa para as pessoas.","Conclua com a resposta e o próximo teste, em vez de prometer um resultado que você não mediu."][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent="História reiniciada. Escolha quatro etapas.";});
const scenes={stage:{title:"Palco ilustrado com um apresentador e um slide visível",caption:"Palco: um apresentador e um slide estão visíveis. Use marcadores verbais para que a informação não dependa de ver os gestos ou a tela.",result:"O que está acessível: voz, slides visíveis ou gestos. O que é incerto: se cada pessoa compreende o conteúdo. Ofereça uma descrição verbal acessível e a oportunidade de fazer perguntas.",groups:['dsp-figure','dsp-slide']},camera:{title:"Ilustração de um slide online e uma pequena janela com o apresentador",caption:"Webinar: use legendas, leia textos importantes em voz alta e ofereça participação sem câmera.",result:"Sinais visíveis podem ajudar na troca de fala. Não podem provar atenção. Dê uma alternativa de participação, garanta que o microfone esteja claro e verifique se as informações visuais importantes foram descritas.",groups:['dsp-figure','dsp-slide']},audio:{title:"Ilustração de um microfone em uma pequena janela de reunião online",caption:"Áudio e legendas: informações visuais ficam indisponíveis a menos que sejam descritas na fala e no texto.",result:"Priorize áudio claro, legendas precisas e marcadores verbais. Se um slide for essencial, descreva a ideia principal e compartilhe anotações acessíveis. Uma câmera não é necessária para fazer uma pergunta útil.",groups:['dsp-audio']},chat:{title:"Ilustração de um chat de texto sem câmera",caption:"Câmera desligada: uma mensagem de chat oferece uma forma distinta de participar.",result:"Leia perguntas úteis em voz alta ou resuma-as com respeito, sem revelar detalhes sensíveis. Dê tempo para digitar e outra forma de acompanhamento. O estado da câmera não determina compreensão ou esforço.",groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?"Todos os números estão corretos, mas rótulos concorrentes e formatos repetidos criam pouca hierarquia visual. Qual número é a principal mensagem?":"O design focado destaca os números absolutos e o denominador comum; as barras usam a mesma escala. A mudança relativa é um contexto opcional, não a mensagem central.";}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=["Abertura","Exemplo e o que está em jogo","Significado","Próxima etapa"];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||"[Não preenchido]")).join('\n\n'):"Seu roteiro aparecerá aqui.";status.textContent=parts.some(Boolean)?"Roteiro montado nesta página. Os campos continuam editáveis.":"Nenhum texto inserido ainda.";});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent="Seu roteiro aparecerá aqui.";status.textContent="Roteiro e autoavaliação limpos.";}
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
   timingStatus.textContent=paced?'Simulando uma pausa intencional de dois segundos após a primeira frase.':'Simulando fala contínua, sem pausa planejada.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Simulação de ritmo concluída: uma pausa intencional separou as frases.':'Simulação de ritmo concluída: nenhuma pausa planejada separou as frases.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Reiniciado. Escolha uma forma de falar e inicie a simulação visual.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Apresentador fictício ilustrado está voltado para a lente.',obs:'Observação: o apresentador está voltado para a câmera. Isso, por si só, não justifica conclusão alguma sobre seus sentimentos ou engajamento.',context:'Contexto: o apresentador fala com um público à distância. Olhar para a lente é uma escolha de apresentação; não demonstra confiança.'},
  screen:{label:'Pessoa fictícia em uma ilustração estilizada olha para o lado.',obs:'Observação: a pessoa olha para o lado. Não sabemos por quê.',context:'Dois contextos plausíveis: quem está apresentando pode estar lendo uma legenda em uma segunda tela antes de responder ou verificando quanto tempo de fala resta. O olhar por si só não mostra qual explicação é verdadeira.'},
  off:{label:'A câmera está desligada; o participante pede um exemplo no chat.',obs:'Observação: não há sinal facial disponível, mas o participante fez uma pergunta.',context:'Contexto: o participante escolheu a conversa por texto para fazer uma pergunta útil de acompanhamento. A câmera está desligada; sua participação ainda pode ser significativa.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='Aguardando autorização do microfone…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='A gravação falhou. Tente novamente ou ensaie sem gravar.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Gravação interrompida. Ouça, limpe ou salve esse trecho em seu dispositivo.';}
       else{status.textContent='Nenhum áudio foi capturado. Tente novamente ou use a opção de leitura em voz alta.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Gravando localmente. Selecione Parar quando terminar; o microfone será liberado automaticamente após 60 segundos.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Microfone indisponível ou permissão negada. Você ainda pode praticar com o roteiro.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Gravação interrompida. Preparando reprodução local…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Use o reprodutor de áudio para iniciar a reprodução.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Gravação apagada.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Salvamento solicitado. Verifique a pasta de downloads do dispositivo.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Gravação apagada e solicitação de acesso ao microfone cancelada. Selecione Gravar para iniciar um novo ensaio.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='A gravação local não é compatível aqui ou a página não é segura. Ensaie usando o roteiro.';
 controls();
})();
