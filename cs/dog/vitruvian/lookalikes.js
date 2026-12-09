(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfa='https://cfa.org/breed/';
  const breeds={
    ragdoll:{name:'Ragdoll',example:"Příklad dvoubarevné varianty",tell:"Nenechte se zmást modrýma očima.",
      same:"Dog i ragdoll mohou mít modré oči, světlou huňatou srst a tmavé odznaky.",
      different:"Nejdřív se podívejte na uši. Ragdoll je má vztyčené, Dog sklopené dopředu. Hlava ragdolla má tvar širokého, zaobleného klínu. Bílá kresba ve tvaru písmene V na obrázku patří k dvoubarevné variantě, ne ke všem ragdollům.",
      ears:"Vztyčené, široce posazené",eyes:"Modré, obvykle oválné",coat:"Hedvábná, polodlouhá; s odznaky, s bílou nebo bez ní",face:"Široká, ve tvaru zaobleného klínu",source:cfa+'ragdoll/',
      alt:"Kresba modrookého ragdolla se vztyčenýma ušima, širokou tváří a bílým obráceným V na tmavých odznacích."},
    siamese:{name:"Siamská kočka",example:"Moderní typ s tmavohnědými odznaky",tell:"Stejný inkoust, ostřejší obrysy.",
      same:"Dog má stejně modré oči a tmavé odznaky, jaké se pojí se siamským typem zbarvení.",
      different:"Ukázka představuje moderní výstavní typ: krátká hladká srst, velké vztyčené uši a dlouhá klínovitá tvář. Dog působí mnohem kulatěji a nosí podstatně bohatší kožich.",
      ears:"Velké a vztyčené",eyes:"Modré, mandlového tvaru",coat:"Krátká, hladká, s odznaky",face:"Dlouhá, zužuje se do klínu",source:cfa+'siamese/',
      alt:"Kresba moderní siamské kočky s krátkou světlou srstí, tmavohnědými odznaky, tmavou hranatou tváří a výrazně vysokýma vztyčenýma ušima."},
    himalayan:{name:"Himálajská kočka",example:"Příklad perské kočky s odznaky",tell:"Nejblíž srstí i zbarvením.",
      same:"Modré oči, kulatá tvář, dlouhá srst a světlé tělo s tmavými odznaky. Zrovna tady je vidět, jak do příběhu zapadá Charlie.",
      different:"Himálajská kočka má malé vztyčené uši a krátký čenich jako perská. Dog má uši sklopené dopředu. Cat Fanciers’ Association řadí himálajskou kočku mezi perské.",
      ears:"Malé a vztyčené",eyes:"Modré a kulaté",coat:"Dlouhá, hustá, s odznaky",face:"Kulatá, s krátkým perským čenichem",source:cfa+'persian/',
      alt:"Kresba modrooké himálajské kočky s kulatou perskou tváří, malýma vztyčenýma ušima a dlouhou krémovou srstí s tmavými odznaky."},
    fold:{name:'Scottish Fold',example:"Příklad krátkosrsté jednobarevné modré varianty",tell:"Tentokrát rozhodují uši.",
      same:"Podobnost je na první pohled vidět na sklopených uších i kulaté hlavě. To je větev Koaly Junior v rodokmenu Dog.",
      different:"Kočka na obrázku je krátkosrstá, jednobarevná modrošedá, s měděnýma očima. To je jen jeden příklad. Skotské klapouché kočky mohou mít krátkou i dlouhou srst, včetně zbarvení colorpoint jako Dog. Do širší skupiny skotských plemen patří i kočky s rovnýma ušima.",
      ears:"V tomto příkladu sklopené",eyes:"Tady měděné; barva se liší",coat:"Tady krátká jednobarevná modrá; srst se liší",face:"Kulatá a široká",source:cfa+'scottish-fold/',
      alt:"Kresba skotské klapouché kočky s kulatou tváří, nízko sklopenýma ušima, krátkou jednobarevnou modrošedou srstí a měděnýma očima."}
  };
  function select(id,announce=false){
    if (!Object.hasOwn(breeds,id)) return;
    const b=breeds[id];
    for(const [key,value] of Object.entries({'breed-name':b.name.toUpperCase(),'breed-caption':b.name,'breed-table':b.name,'breed-example':b.example,'breed-tell':b.tell,'breed-share':b.same,'breed-diff':b.different,'ref-ears':b.ears,'ref-eyes':b.eyes,'ref-coat':b.coat,'ref-face':b.face}))$(key).textContent=value;
    $('comparison-bust').dataset.portrait=id;
    $('comparison-bust').setAttribute('aria-label',b.alt);
    $('breed-source').href=b.source;
    document.querySelectorAll('[data-breed]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.breed===id)));
    if(announce)$('breed-announce').textContent="Srovnání s Dog: "+b.name+'. '+b.tell+' '+b.different;
  }
  document.querySelectorAll('[data-breed]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.breed,true)));
  select('ragdoll');
})();
