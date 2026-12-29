
(()=>{const root=document.getElementById('deep-sp-studio');if(!root)return;const q=s=>root.querySelector(s),qa=s=>Array.from(root.querySelectorAll(s));
const pressed=(selector,target)=>qa(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
const path={"5":"Önce Oda 01, sonra Oda 02 ile başlayın ve bir prova sorusu kullanın.","10":"Oda 01–04’ü keşfedin, ardından dört hikâye aşamasını sıralayın ve bir örneğin provasını yapın.","15":"Oda 01, 06, 07, 08 ve 09’u deneyin, web kamerası ve slayt sahnelerini karşılaştırın, ardından kapanış cümlesinin provasını yapın. Dilediğiniz zaman diğer odaları keşfedin."};
qa('[data-dsp-path]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-path]',b);q('#dsp-path-feedback').textContent=path[b.dataset.dspPath];}));
qa('[data-dsp-choice]').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.dsp-quiz');Array.from(group.querySelectorAll('[data-dsp-choice]')).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=b.nextElementSibling;group.querySelector('[role=status]').textContent=t.content.textContent;}));
const ordered=['situation','problem','stakes','resolution'];const beats=qa('[data-dsp-beat]');
q('[data-dsp-order]').addEventListener('click',()=>{const values=beats.map(b=>b.value),result=q('#dsp-order-result');if(values.some(v=>!v)){result.textContent="Kontrol etmeden önce dört aşamayı seçin.";return;}if(new Set(values).size!==4){result.textContent="Bir cümle birden fazla kez yer alıyor. Dört cümlenin her birini yalnızca bir kez kullanın.";return;}const wrong=values.findIndex((v,i)=>v!==ordered[i]);if(wrong<0){result.textContent="İyi sıralama: durumu ortaya koyun, sürprizi gösterin, neyin söz konusu olduğunu açıklayın ve bir sonraki testle birlikte çözüm önerin. Sonuç bir araştırma olarak kalır, başarı iddiası olmaz.";}else{result.textContent=["Sorun ortaya çıkmadan önce sıradan durumla başlayın.","Sırada beklenmedik sorun var; neyin söz konusu olduğunu açıklamadan önce neyin değiştiğini belirleyin.","Şimdi sorunun insanlar için neden önemli olduğunu açıklayın.","Ölçmediğiniz bir sonucu vaat etmek yerine, yanıt ve bir sonraki testle bitirin."][wrong];}});
q('[data-dsp-order-reset]').addEventListener('click',()=>{beats.forEach(b=>b.value='');q('#dsp-order-result').textContent="Hikâye sıfırlandı. Dört aşamayı seçin.";});
const scenes={stage:{title:"Sunucusu ve görünür slaydı olan resimli sahne",caption:"Sahne: sunucu ve slayt görünürdür. Bilgilerin jestleri veya ekranı görmeye bağlı kalmaması için sözlü yönlendirmeler kullanın.",result:"Erişilebilenler: ses, görünür slaytlar veya jestler. Belirsiz olan: herhangi bir kişinin içeriği anlayıp anlamadığı. Erişilebilir bir sözlü açıklama ve soru sorma fırsatı sunun.",groups:['dsp-figure','dsp-slide']},camera:{title:"Çevrimiçi slayt ve küçük sunucu kadrajı çizimi",caption:"Web semineri: altyazı kullanın, önemli metni sesli okuyun ve kamerasız katılım sağlayın.",result:"Görünür ipuçları söz alma sırasını destekleyebilir. Dikkati kanıtlayamazlar. Alternatif katılım yolu sunun, mikrofonun netliğini sağlayın ve önemli görsel bilgilerin açıklandığını kontrol edin.",groups:['dsp-figure','dsp-slide']},audio:{title:"Küçük bir çevrimiçi toplantı penceresinde mikrofon çizimi",caption:"Ses ve altyazı: görsel bilgi, konuşmada ve metinde tarif etmedikçe erişilemez.",result:"Net ses, doğru altyazı ve sözlü yönlendirmelere odaklanın. Slayt vazgeçilmezse ana çıkarımını açıklayın ve erişilebilir notlar paylaşın. Yararlı bir soru sormak için kamera şart değildir.",groups:['dsp-audio']},chat:{title:"Kamerasız yazılı sohbet çizimi",caption:"Kamera kapalı: sohbet mesajı ayrı bir katılım yolu sunar.",result:"Yararlı soruları sesli okuyun ya da hassas ayrıntıları açığa çıkarmadan saygıyla özetleyin. Yazmak için süre ve takip için alternatif yol verin. Kameranın durumu, anlamayı veya çabayı belirlemez.",groups:['dsp-chat']}};
qa('[data-dsp-setup]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-setup]',b);const scene=scenes[b.dataset.dspSetup];['dsp-figure','dsp-slide','dsp-audio','dsp-chat'].forEach(id=>q('#'+id).style.display=scene.groups.includes(id)?'':'none');q('#dsp-screen-title').textContent=scene.title;q('#dsp-setup-caption').textContent=scene.caption;q('#dsp-setup-result').textContent=scene.result;}));
qa('[data-dsp-slide]').forEach(b=>b.addEventListener('click',()=>{pressed('[data-dsp-slide]',b);const busy=b.dataset.dspSlide==='busy';q('[data-dsp-visual=busy]').hidden=!busy;q('[data-dsp-visual=clear]').hidden=busy;q('#dsp-slides-result').textContent=busy?"Tüm rakamlar doğru, ancak birbiriyle yarışan etiketler ve yinelenen biçimler zayıf görsel hiyerarşi oluşturuyor. Hangi sayı temel çıkarımdır?":"Odaklanmış tasarım sayıları ve ortak paydayı öne çıkarır; çubuklar ortak ölçek kullanır. Göreli değişiklik isteğe bağlı bağlamdır, ana mesaj değildir.";}));
const draft=qa('[data-dsp-script]'),outline=q('#dsp-outline'),status=q('#dsp-outline-status');
q('[data-dsp-build]').addEventListener('click',()=>{const parts=draft.map(t=>t.value.trim()),labels=["Açılış","Örnek ve neyin söz konusu olduğu","Anlam","Sonraki adım"];outline.textContent=parts.some(Boolean)?parts.map((v,i)=>labels[i]+': '+(v||"[Doldurulmadı]")).join('\n\n'):"Konuşma taslağınız burada görünecek.";status.textContent=parts.some(Boolean)?"Konuşma taslağı bu sayfada oluşturuldu. Alanlar düzenlenebilir durumda.":"Henüz metin girilmedi.";});
function clear(){draft.forEach(t=>t.value='');qa('.dsp-check input').forEach(x=>x.checked=false);outline.textContent="Konuşma taslağınız burada görünecek.";status.textContent="Konuşma taslağı ve öz kontrol temizlendi.";}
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
   timingStatus.textContent=paced?'İlk cümleden sonra amaçlı iki saniyelik duraklama simüle ediliyor.':'Planlı duraklama olmadan kesintisiz konuşma simüle ediliyor.';
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   function tick(now){const pct=Math.min(1,(now-start)/duration);progress.style.width=(pct*100)+'%';if(pct<1)frame=requestAnimationFrame(tick);}
   if(!reduce)frame=requestAnimationFrame(tick);
   timeouts.push(setTimeout(()=>{second.classList.remove('sp-pending');progress.style.width='100%';timingStatus.textContent=paced?'Zamanlama simülasyonu tamamlandı: cümleleri amaçlı duraklama ayırdı.':'Zamanlama simülasyonu tamamlandı: cümleler arasında planlı duraklama yoktu.';},duration));
 });
 q('[data-sp-reset]').addEventListener('click',()=>{stopVisual();timingStatus.textContent='Sıfırlandı. Bir konuşma biçimi seçin ve görsel simülasyonu çalıştırın.';});
 // Fictional illustrated examples; no camera access here.
 const scenes={
  lens:{label:'Çizimli kurgusal sunucu kamera merceğine dönük.',obs:'Gözlem: sunucu kameraya dönük. Yalnızca bundan kişinin duyguları veya katılımı hakkında bir sonuç çıkarılamaz.',context:'Bağlam: sunucu uzaktaki dinleyicilere konuşuyor. Merceğe bakmak bir sunum tercihidir; güvenini kanıtlamaz.'},
  screen:{label:'Stilize edilmiş hayalî bir konuşmacı yana bakıyor.',obs:'Gözlem: konuşmacının bakışı yana doğru. Nedenini bilmiyoruz.',context:'İki makul bağlam: Konuşmacı yanıt vermeden önce ikinci ekrandaki altyazıyı okuyor ya da ne kadar konuşma süresi kaldığını kontrol ediyor olabilir. Tek başına bakış hangi açıklamanın doğru olduğunu göstermez.'},
  off:{label:'Kamera kapalı; katılımcı sohbetten örnek istiyor.',obs:'Gözlem: yüzle ilgili işaret yok, fakat katılımcı soru sordu.',context:'Bağlam: katılımcı yararlı bir takip sorusu sormak için yazılı sohbeti tercih etti. Kamerası kapalı; katılımı yine de anlamlı olabilir.'}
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
   const token=++epoch;requesting=true;controls();status.textContent='Mikrofon izni bekleniyor…';
   try{
     const granted=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
     if(token!==epoch||leaving||document.hidden){stopTracks(granted);return;}
     stream=granted;erase();chunks=[];
     const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
     rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
     rec.ondataavailable=e=>{if(token===epoch&&e.data&&e.data.size)chunks.push(e.data);};
     rec.onerror=()=>{if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;chunks=[];rec=null;status.textContent='Kayıt başarısız oldu. Yeniden deneyin veya kayıt yapmadan prova yapın.';controls();};
     rec.onstop=()=>{
       if(token!==epoch)return;clearTimeout(timer);stopTracks(stream);stream=null;
       if(leaving){chunks=[];rec=null;return;}
       const type=rec&&rec.mimeType||chunks[0]&&chunks[0].type||'audio/webm';
       if(chunks.length){blob=new Blob(chunks,{type});url=URL.createObjectURL(blob);local.src=url;local.hidden=false;status.textContent='Kayıt durduruldu. Klipi dinleyin, silin veya cihazınıza kaydedin.';}
       else{status.textContent='Ses alınamadı. Tekrar deneyin veya sesli okuma seçeneğini kullanın.';}
       chunks=[];rec=null;controls();
     };
     rec.start();status.textContent='Yerel kayıt yapılıyor. Bitirdiğinizde Durdur\'u seçin; mikrofon 60 saniye sonra otomatik kapanır.';
     timer=setTimeout(end,60000);
   }catch(e){if(token===epoch){stopTracks(stream);stream=null;rec=null;status.textContent='Mikrofon kullanılamıyor veya izin reddedildi. Metinden pratik yapmaya devam edebilirsiniz.';}}
   finally{if(token===epoch){requesting=false;controls();}}
 }
 function end(){clearTimeout(timer);if(rec&&rec.state!=='inactive'){rec.stop();status.textContent='Kayıt durduruldu. Yerel oynatma hazırlanıyor…';}stopTracks(stream);stream=null;controls();}
 record.addEventListener('click',begin);stop.addEventListener('click',end);
 listen.addEventListener('click',()=>{if(blob)local.play().catch(()=>status.textContent='Oynatmak için ses oynatıcısını kullanın.');});
 clear.addEventListener('click',()=>{erase();status.textContent='Kayıt temizlendi.';controls();});
 save.addEventListener('click',()=>{if(!blob||!url)return;const a=document.createElement('a');a.href=url;const type=blob.type.toLowerCase();a.download='dog-rehearsal.'+(type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm');a.click();status.textContent='Kaydetme istendi. Cihazınızın indirme konumunu kontrol edin.';});
 function invalidateCapture(){++epoch;clearTimeout(timer);stopVisual();const old=rec;rec=null;requesting=false;if(old&&old.state!=='inactive')old.stop();stopTracks(stream);stream=null;chunks=[];erase();status.textContent='Kayıt silindi, bekleyen mikrofon erişim isteği iptal edildi. Yeni prova için Kaydet\'i seçin.';controls();}
 window.addEventListener('pagehide',()=>{leaving=true;invalidateCapture();});
 window.addEventListener('pageshow',e=>{if(e.persisted){leaving=false;invalidateCapture();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidateCapture();else controls();});
 if(!supported)status.textContent='Yerel kayıt burada desteklenmiyor veya sayfa güvenli değil. Bunun yerine metni kullanarak prova yapın.';
 controls();
})();
