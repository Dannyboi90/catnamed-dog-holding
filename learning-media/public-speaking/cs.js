
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Začni v místnosti 01, pokračuj do místnosti 02 a pak použij jednu otázku pro nácvik.","10":"Prozkoumej místnosti 01 až 04, seřaď čtyři části příběhu a nacvič jeden příklad.","15":"Vyzkoušej místnosti 01, 06, 07, 08 a 09, porovnej scény s kamerou a snímky a nacvič závěrečnou větu. Další místnosti si prohlédni, kdykoli chceš."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent='Před kontrolou vyber čtyři části.';return;}if(new Set(values).size!==4){result.textContent='Jedna věta se opakuje. Každou ze čtyř vět použij jen jednou.';return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent='Dobré pořadí: představ situaci, ukaž překvapení, vysvětli důležitost a navrhni řešení s další zkouškou. Závěr je stále zkoumáním, nikoli tvrzením o úspěchu.';}else{result.textContent=['Začni běžnou situací před vznikem problému.','Následuje nečekaný problém; nejprve objasni, co se změnilo, a pak vysvětli důležitost.','Nyní vysvětli, proč lidem na problému záleží.','Uzavři příběh reakcí a další zkouškou místo slibování výsledku, který jsi nezměřil.'][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent='Příběh byl resetován. Vyber čtyři části.';});
const scenes={stage:{title:'Ilustrované jeviště s přednášejícím a viditelným snímkem',caption:'Jeviště: řečník a snímek jsou viditelní. Používej slovní orientační body, aby informace nezávisela na vidění gest nebo obrazovky.',result:'Co je dostupné: hlas, viditelné snímky či gesta. Nejisté zůstává, zda jednotliví lidé obsahu rozumějí. Nabídni přístupný slovní popis a prostor pro otázky.',groups:['dsp-figure','dsp-slide']},camera:{title:'Ilustrace online snímku a malého okna přednášejícího',caption:'Webinář: používej titulky, důležitý text čti nahlas a umožni účast bez kamery.',result:'Viditelné signály mohou usnadnit střídání mluvčích. Neprokazují pozornost. Nabídni alternativní způsob účasti, zajisti srozumitelný zvuk mikrofonu a ověř, že důležité vizuální informace jsou popsány.',groups:['dsp-figure','dsp-slide']},audio:{title:'Ilustrace mikrofonu v malém okně online schůzky',caption:'Zvuk a titulky: vizuální informace není dostupná, pokud ji nepopíšeš řečí a textem.',result:'Zaměř se na srozumitelný zvuk, přesné titulky a slovní orientační body. Je-li snímek zásadní, popiš jeho sdělení a sdílej přístupné poznámky. K položení užitečné otázky není kamera zapotřebí.',groups:['dsp-audio']},chat:{title:'Ilustrace textového chatu bez kamery',caption:'Vypnutá kamera: chatová zpráva nabízí samostatný způsob účasti.',result:'Užitečné otázky čti nahlas nebo je citlivě shrň bez prozrazování citlivých údajů. Dej čas na psaní a nabídni jiný způsob následné reakce. Stav kamery neurčuje porozumění ani úsilí.',groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?'Všechna čísla jsou správná, ale soupeřící popisky a opakované formáty nedávají jasnou vizuální hierarchii. Které číslo je hlavním sdělením?':'Zaměřený návrh zvýrazňuje počty a společný jmenovatel; sloupce používají stejnou stupnici. Relativní změna je volitelný kontext, nikoli hlavní sdělení.';}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=['Úvod','Příklad a důležitost','Význam','Další krok'];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||'[Nevyplněno]')).join('\n\n'):'Tvá osnova se zobrazí zde.';status.textContent=parts.some(Boolean)?'Osnova sestavena na této stránce. Jednotlivé údaje lze dál upravovat.':'Zatím nebyl zadán text.';});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent='Tvá osnova se zobrazí zde.';status.textContent='Osnova a sebekontrola byly vymazány.';}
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
   timingStatus.textContent=paced?'Simulace záměrné dvousekundové pauzy po první větě.':'Simulace plynulého přednesu bez plánované pauzy.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Simulace dokončena: mezi větami byla záměrná pauza.':'Simulace dokončena: mezi větami nebyla plánovaná pauza.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Obnoveno. Vyber způsob přednesu a spusť vizuální simulaci.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Stylizovaný fiktivní prezentující hledí do objektivu.',obs:'Pozorování: prezentující hledí do kamery. Samo o sobě to neumožňuje žádný závěr o jeho pocitech či zapojení.',context:'Kontext: prezentující hovoří k publiku na dálku. Pohled do objektivu je volba způsobu prezentace; neprokazuje sebejistotu.'},
  screen:{label:'Stylizovaný fiktivní řečník se dívá stranou.',obs:'Pozorování: řečník se dívá stranou. Nevíme proč.',context:'Dva možné kontexty: řečník možná čte titulek na druhé obrazovce, než odpoví, nebo kontroluje zbývající čas na vystoupení. Samotný pohled neukazuje, které vysvětlení je pravdivé.'},
  off:{label:'Kamera je vypnutá, účastník žádá v chatu o příklad.',obs:'Pozorování: nemáme k dispozici signál z tváře, ale účastník položil otázku.',context:'Kontext: účastník zvolil chat, aby položil užitečnou doplňující otázku. Kamera je vypnutá; jeho účast může být i tak smysluplná.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='Čeká se na povolení mikrofonu…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='Nahrávání se nezdařilo. Zkus to znovu nebo nacvičuj bez nahrávání.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Nahrávání zastaveno. Poslechni si nahrávku, smaž ji nebo ulož do zařízení.';}
       else{status.textContent='Nebyl zachycen žádný zvuk. Zkus to znovu nebo využij čtení nahlas.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Probíhá místní nahrávání. Po dokončení zvol Zastavit; mikrofon se automaticky uvolní po 60 sekundách.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Mikrofon je nedostupný nebo bylo povolení odmítnuto. Stále můžeš nacvičovat podle textu.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Nahrávání zastaveno. Připravuje se místní přehrávání…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Spusť přehrávání pomocí přehrávače zvuku.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Nahrávka smazána.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Vyžádáno uložení. Zkontroluj složku stažených souborů v zařízení.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Nahrávka byla vymazána a čekající žádost o přístup k mikrofonu zrušena. Vyber Nahrát a začni novou zkoušku.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='Místní nahrávání zde není podporováno nebo stránka není zabezpečená. Nacvičuj podle textu.';
 controls();
})();
