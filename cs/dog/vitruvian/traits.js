(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:"TYR · SOUVISÍ SE ZBARVENÍM COLORPOINT",
      title:"Modré oči",
      looks:"Jasně modré, s tmavším okrajem a drobnými světlejšími paprsky kolem zornice. Ta modrá je její, pastelka s ní konečně srovnala krok.",
      how:"Klasické zbarvení colorpoint siamského typu souvisí s menším množstvím melaninu v duhovce. Světlo se v málo pigmentované duhovce rozptyluje, takže vypadá modře. Modrý pigment v tom nehraje roli a samotné modré oči nedokazují konkrétní variantu genu.",
      source:'colorpoint-restriction'
    },
    ears:{
      label:"TRPV4 · K PROJEVU SKLOPENÝCH UŠÍ MŮŽE STAČIT JEDNA KOPIE",
      title:"Sklopené uši",
      looks:"Uši Dog se klopí dopředu, a hlava tak vypadá ještě kulatější.",
      how:"Varianta u skotských klapouchých koček mění vývoj chrupavky. Ke sklopení uší může stačit jedna kopie, takže je tento znak dominantní. Tatáž varianta může mít vliv i na kosti a klouby. Účinky se liší a dvě kopie obvykle vedou k závažnějším potížím.",
      source:'scottish-fold'
    },
    coat:{
      label:"FGF5 · VARIANTY PRO DLOUHOU SRST JSOU RECESIVNÍ",
      title:"Dlouhá srst",
      looks:"Krémová na trupu, tmavší na okrajích a mnohem huňatější, než s čím naše měřidlo počítalo.",
      how:"Délka a barva srsti jsou dva samostatné znaky. Gen FGF5 pomáhá signalizovat, kdy má srst přestat růst. U běžných dědičných forem dlouhé srsti získá kočka po jedné variantě pro dlouhou srst od každého rodiče. Varianty mohou být stejné nebo různé.",
      source:'long-hair-cat'
    },
    points:{
      label:"TYR · COLORPOINT JE VŮČI PLNÉMU ZBARVENÍ RECESIVNÍ",
      title:"Tmavé odznaky",
      looks:"Maska, uši, tlapky i ocas jsou tmavší než krémový trup Dog. Těmto tmavším místům se říká odznaky.",
      how:"Tyrozináza pomáhá vytvářet melanin, pigment, který ztmavuje srst. U klasických koček se zbarvením colorpoint je enzym aktivnější v chladnější kůži. Proto srst v oblasti odznaků roste tmavší, zatímco na teplejším trupu je světlejší. Vzor vzniká během růstu srsti, nepřepne se jen proto, že Dog vejde do místnosti s klimatizací.",
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ["Od této varianty se uši nesklopí.","Od této varianty nevznikne klasické zbarvení colorpoint."],
    ["Jedna kopie může stačit ke sklopení uší.","Běžná kopie pro plné zbarvení překryje projev kopie pro colorpoint. Kočka tak může být přenašečem, aniž by tento vzor měla."],
    ["Uši mohou být sklopené a riziko vážných potíží s kostmi a klouby je vyšší.","Dvě kopie klasické varianty pro colorpoint mohou vést k tmavým odznakům."]
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?"Skrýt chladnější místa":"Zobrazit chladnější místa";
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
      folio.dataset.pose='stretch'; label.textContent="OBJEKT: DOG";
      animal.setAttribute('aria-label',"Studie celé Dog: tmavá tvář, sklopené uši, dlouhá krémová srst a tmavé odznaky.");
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
