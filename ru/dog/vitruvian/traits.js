(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:"TYR · СВЯЗЬ С ОКРАСОМ КОЛОР-ПОЙНТ",
      title:"Голубые глаза",
      looks:"Ясно-голубые, с тёмным ободком и тонкими светлыми прожилками вокруг зрачка. Голубой цвет — её собственный. Карандаш просто наконец подобрал оттенок.",
      how:"Классический колор-пойнт сиамского типа связан с меньшим количеством меланина в радужке. В слабо пигментированной радужке свет рассеивается, и глаза выглядят голубыми. Голубого пигмента при этом нет, а по цвету глаз нельзя определить конкретный вариант гена.",
      source:'colorpoint-restriction'
    },
    ears:{
      label:"TRPV4 · УШИ МОГУТ ЗАГНУТЬСЯ ПРИ ОДНОЙ КОПИИ",
      title:"Загнутые уши",
      looks:"Уши Дог наклонены вперёд, отчего голова кажется ещё круглее.",
      how:"Вариант гена у шотландских вислоухих влияет на развитие хряща. Уши могут загнуться уже при одной копии, так что для этого признака вариант доминантный. Он также может влиять на кости и суставы: последствия бывают разными, а при двух копиях проблемы обычно серьёзнее.",
      source:'scottish-fold'
    },
    coat:{
      label:"FGF5 · ВАРИАНТЫ ДЛИННОЙ ШЕРСТИ РЕЦЕССИВНЫ",
      title:"Длинная шерсть",
      looks:"Кремовая на корпусе, темнее по краям и гораздо пушистее, чем предполагал измеритель.",
      how:"Длина и цвет шерсти — разные признаки. FGF5 помогает подать сигнал о прекращении роста волоса. При распространённых наследственных формах длинной шерсти кошка получает по одному варианту длинношёрстности от каждого родителя. Эти варианты могут совпадать или различаться.",
      source:'long-hair-cat'
    },
    points:{
      label:"TYR · КОЛОР-ПОЙНТ РЕЦЕССИВЕН ПО ОТНОШЕНИЮ К ПОЛНОЙ ПИГМЕНТАЦИИ",
      title:"Тёмные отметины",
      looks:"Маска на мордочке, уши, лапы и хвост у Дог темнее кремового корпуса. Эти тёмные участки называют пойнтами.",
      how:"Тирозиназа участвует в выработке меланина, пигмента, который окрашивает шерсть в тёмный цвет. У кошек с классическим колор-пойнтом этот фермент активнее в более холодных участках кожи, поэтому отметины темнее, а на более тёплом корпусе шерсть светлее. Рисунок формируется по мере роста шерсти, а не меняется мгновенно, когда Дог заходит в комнату с кондиционером.",
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ["Этот вариант не вызывает загиба ушей.","Этот вариант не даёт классического колор-пойнта."],
    ["При одной копии уши могут загнуться.","Обычная копия с полной пигментацией маскирует копию колор-пойнта. Кошка может быть носительницей без видимых отметин."],
    ["Уши могут загнуться, при этом повышается риск тяжёлых нарушений со стороны костей и суставов.","Две копии классического варианта колор-пойнта могут дать тёмные отметины."]
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?"Скрыть более холодные участки":"Показать более холодные участки";
    $('temperature-key').hidden=!thermal;
  }
  function select(which,announce=false){
    if(!biology[which])return;
    active=which;
    const b=biology[active];
    $('folio').dataset.trait=active;
    $('trait-gene').textContent=b.label; $('trait-title').textContent=b.title;
    $('trait-looks').textContent=b.looks; $('trait-how').textContent=b.how;
    $('trait-source').href='https://vgl.vetmed.ucdavis.edu/test/'+b.source;
    $('temperature-controls').hidden=active!=='points'; showThermal(thermal);
    document.querySelectorAll('button[data-trait]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.trait===active)));
    if(announce)$('trait-announce').textContent=b.title+'. '+b.label+'. '+b.looks+' '+b.how;
  }
  function mode(explore){
    if(explore===Boolean(previous))return;
    const folio=$('folio'), label=$('plate-label'), animal=$('animal');
    $('desk').classList.toggle('is-traits',explore);
    $('view-measure').setAttribute('aria-pressed',String(!explore));
    $('view-traits').setAttribute('aria-pressed',String(explore));
    for(const id of ['measurement-notebook','measure-caption','tail','handles'])$(id).hidden=explore;
    for(const id of ['trait-notebook','trait-caption','trait-pins'])$(id).hidden=!explore;
    if(explore){
      previous={pose:folio.dataset.pose,label:label.textContent,animal:animal.getAttribute('aria-label')};
      folio.dataset.pose='stretch'; label.textContent="МОДЕЛЬ: ДОГ";
      animal.setAttribute('aria-label',"Дог целиком: мордочка, загнутые уши, длинная кремовая шерсть и тёмные отметины.");
      select(active);
    }else{
      folio.dataset.pose=previous.pose; label.textContent=previous.label;
      animal.setAttribute('aria-label',previous.animal); previous=null;
    }
  }
  function copies(n){
    document.querySelectorAll('[data-copies]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.copies)===n)));
    $('fold-result').textContent=examples[n][0]; $('point-result').textContent=examples[n][1];
  }
  $('view-measure').addEventListener('click',()=>mode(false));
  $('view-traits').addEventListener('click',()=>mode(true));
  document.querySelectorAll('button[data-trait]').forEach(btn=>btn.addEventListener('click',()=>select(btn.dataset.trait,true)));
  document.querySelectorAll('[data-copies]').forEach(btn=>btn.addEventListener('click',()=>copies(Number(btn.dataset.copies))));
  $('temperature').addEventListener('click',()=>showThermal(!thermal));
  select('eyes'); copies(1); $('view-switch').hidden=false;
})();
