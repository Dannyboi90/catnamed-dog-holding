
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Начните с комнаты 01, затем перейдите в комнату 02 и используйте один вопрос для репетиции.","10":"Изучите комнаты 01–04, затем расположите четыре этапа истории и отрепетируйте один пример.","15":"Попробуйте комнаты 01, 06, 07, 08 и 09, сравните сцены веб-камеры и слайды, затем отрепетируйте финальную фразу. Просматривайте другие комнаты в любое время."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent="Перед проверкой выберите четыре этапа.";return;}if(new Set(values).size!==4){result.textContent="Одно предложение встречается несколько раз. Используйте каждое из четырёх предложений ровно один раз.";return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent="Хорошая последовательность: обозначьте ситуацию, покажите неожиданность, объясните последствия и предложите решение со следующим тестом. Заключение остаётся исследованием, а не заявлением об успехе.";}else{result.textContent=["Начните с обычной ситуации, прежде чем появится проблема.","Затем идёт неожиданная проблема; определите, что изменилось, прежде чем описывать последствия.","Теперь объясните, почему проблема важна для людей.","Завершите реакцией и следующим тестом, а не обещанием неизмеренного результата."][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent="История сброшена. Выберите четыре этапа.";});
const scenes={stage:{title:"Иллюстрированная сцена с выступающим и видимым слайдом",caption:"Сцена: видны выступающий и слайд. Используйте словесные ориентиры, чтобы получение информации не зависело от возможности видеть жесты или экран.",result:"Что доступно: голос, видимые слайды или жесты. Что неопределённо: понимает ли содержание каждый отдельный человек. Предложите доступное словесное описание и возможность задать вопрос.",groups:['dsp-figure','dsp-slide']},camera:{title:"Иллюстрация онлайн-слайда и небольшого окна с выступающим",caption:"Вебинар: используйте субтитры, читайте важный текст вслух и обеспечьте участие без камеры.",result:"Видимые сигналы могут способствовать очерёдности разговора. Они не доказывают наличие внимания. Предложите альтернативный способ участия, обеспечьте ясный звук и проверьте, что важная визуальная информация описана.",groups:['dsp-figure','dsp-slide']},audio:{title:"Иллюстрация микрофона в небольшом окне онлайн-встречи",caption:"Аудио и субтитры: визуальная информация недоступна, если вы не опишете её в речи и тексте.",result:"Сосредоточьтесь на разборчивом звуке, точных субтитрах и словесных ориентирах. Если слайд необходим, опишите его главный вывод и поделитесь доступными заметками. Камера не нужна, чтобы задать полезный вопрос.",groups:['dsp-audio']},chat:{title:"Иллюстрированный текстовый чат без камеры",caption:"Камера выключена: сообщение в чате предлагает отдельный способ участия.",result:"Читайте полезные вопросы вслух или уважительно пересказывайте их, не раскрывая чувствительные подробности. Дайте время напечатать ответ и предложите альтернативный способ последующей связи. Статус камеры не определяет понимание или усилия.",groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?"Все числа точны, но конкурирующие подписи и повторяющиеся форматы создают слабую визуальную иерархию. Какое число является главным выводом?":"Сфокусированный дизайн подчёркивает абсолютные числа и общий знаменатель; столбцы используют общую шкалу. Относительное изменение — дополнительный контекст, а не центральная мысль.";}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=["Вступление","Пример и последствия","Смысл","Следующий шаг"];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||"[Не заполнено]")).join('\n\n'):"Здесь появится ваш план.";status.textContent=parts.some(Boolean)?"План собран на этой странице. Записи по-прежнему можно редактировать.":"Текст ещё не введён.";});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent="Здесь появится ваш план.";status.textContent="План и самопроверка очищены.";}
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
   timingStatus.textContent=paced?'Симуляция осознанной двухсекундной паузы после первого предложения.':'Симуляция непрерывной речи без запланированной паузы.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Симуляция завершена: фразы разделяла осознанная пауза.':'Симуляция завершена: запланированной паузы между фразами не было.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Сброшено. Выберите манеру речи и запустите визуальную симуляцию.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Стилизованный вымышленный докладчик обращён к объективу.',obs:'Наблюдение: докладчик обращён к камере. Само по себе это не позволяет заключить что-либо о его чувствах или вовлечённости.',context:'Контекст: докладчик выступает перед удалённой аудиторией. Взгляд в объектив — выбор способа подачи; он не доказывает уверенность.'},
  screen:{label:'Стилизованный вымышленный выступающий смотрит в сторону.',obs:'Наблюдение: взгляд выступающего направлен в сторону. Мы не знаем почему.',context:'Два правдоподобных контекста: выступающий мог читать субтитры на втором экране перед ответом или проверять оставшееся время. Один взгляд не показывает, какое объяснение верно.'},
  off:{label:'Камера выключена; участник просит пример в чате.',obs:'Наблюдение: нет сигнала от лица, но участник задал вопрос.',context:'Контекст: участник выбрал чат, чтобы задать полезный дополнительный вопрос. Камера выключена, но его участие всё равно может быть содержательным.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='Ожидание разрешения на использование микрофона…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='Не удалось сделать запись. Повторите попытку или репетируйте без записи.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Запись остановлена. Прослушайте, удалите или сохраните фрагмент на устройство.';}
       else{status.textContent='Звук не записан. Повторите попытку или воспользуйтесь чтением вслух.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Идёт локальная запись. Выберите «Остановить», когда закончите; микрофон автоматически отключится через 60 секунд.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Микрофон недоступен или разрешение отклонено. Можно всё равно репетировать по тексту.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Запись остановлена. Подготовка локального воспроизведения…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Для запуска воспроизведения используйте аудиоплеер.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Запись удалена.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Запрошено сохранение. Проверьте папку загрузок на устройстве.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Запись удалена, ожидающий разрешения запрос доступа к микрофону отменён. Выберите «Записать», чтобы начать новую репетицию.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='Локальная запись здесь не поддерживается или страница не защищена. Репетируйте по тексту.';
 controls();
})();
