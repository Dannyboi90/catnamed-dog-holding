(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfa='https://cfa.org/breed/';
  const breeds={
    ragdoll:{name:'Ragdoll',example:"Esempio bicolore",tell:"Non fermarti agli occhi azzurri.",
      same:"Dog e un Ragdoll possono avere entrambi occhi azzurri, pelo chiaro e soffice ed estremità scure.",
      different:"Guarda prima le orecchie. Quelle del Ragdoll stanno dritte; quelle di Dog si piegano in avanti. Il Ragdoll ha una testa larga, a cuneo smussato. La V bianca dell’illustrazione è tipica del disegno bicolore, non di tutti i Ragdoll.",
      ears:"Dritte e ben distanziate",eyes:"Azzurri, di solito ovali",coat:"Setoso e semilungo; colorpoint con o senza bianco",face:"Largo, a cuneo smussato",source:cfa+'ragdoll/',
      alt:"Disegno di un Ragdoll dagli occhi azzurri, con orecchie dritte, muso largo e una V bianca rovesciata sulle estremità scure."},
    siamese:{name:"Siamese",example:"Esempio moderno seal point",tell:"Stesso inchiostro, tratti più affilati.",
      same:"Dog ha in comune con il siamese gli occhi azzurri e le estremità scure tipiche di quella colorazione.",
      different:"Qui è raffigurato il tipo moderno da esposizione: pelo corto e liscio, grandi orecchie dritte e muso lungo a cuneo. Dog ha un aspetto molto più tondo e decisamente più pelo.",
      ears:"Grandi e dritte",eyes:"Azzurri, a mandorla",coat:"Corto, liscio e colorpoint",face:"Lungo, a cuneo affusolato",source:cfa+'siamese/',
      alt:"Disegno di un siamese moderno seal point con pelo corto e chiaro, muso scuro e spigoloso e orecchie molto alte e dritte."},
    himalayan:{name:"Himalayano",example:"Esempio di persiano colorpoint",tell:"Il più simile per pelo e colore.",
      same:"Occhi azzurri, muso tondo, pelo lungo e corpo chiaro con estremità scure. Qui si capisce bene come mai Charlie faccia parte della storia.",
      different:"L’himalayano ha orecchie piccole e dritte e il muso corto del persiano. Quelle di Dog si piegano in avanti. La Cat Fanciers’ Association classifica l’himalayano nella divisione dei persiani.",
      ears:"Piccole e dritte",eyes:"Azzurri e tondi",coat:"Lungo, folto e colorpoint",face:"Tondo, con il muso corto del persiano",source:cfa+'persian/',
      alt:"Disegno di un himalayano dagli occhi azzurri, con il muso tondo del persiano, orecchie piccole e dritte e pelo lungo color crema con estremità scure."},
    fold:{name:'Scottish Fold',example:"Esempio a pelo corto blu uniforme",tell:"Stavolta parlano le orecchie.",
      same:"Le orecchie piegate in avanti e la testa tonda sono la somiglianza più evidente. È il ramo di Koala Junior nell’albero di famiglia di Dog.",
      different:"Il gatto di riferimento ha il pelo corto grigio-azzurro uniforme e gli occhi ramati. È solo un esempio. Gli Scottish Fold possono avere il pelo corto o lungo, anche colorpoint come Dog. Nel gruppo più ampio delle razze scozzesi ci sono anche gatti con orecchie dritte.",
      ears:"Piegate in questo esempio",eyes:"Ramati qui; il colore può variare",coat:"Qui corto e blu uniforme; il pelo può variare",face:"Tondo e largo",source:cfa+'scottish-fold/',
      alt:"Disegno di uno Scottish Fold dal muso tondo, con orecchie basse piegate in avanti, pelo corto grigio-azzurro uniforme e occhi ramati."}
  };
  function select(id,announce=false){
    if (!Object.hasOwn(breeds,id)) return;
    const b=breeds[id];
    for(const [key,value] of Object.entries({'breed-name':b.name.toUpperCase(),'breed-caption':b.name,'breed-table':b.name,'breed-example':b.example,'breed-tell':b.tell,'breed-share':b.same,'breed-diff':b.different,'ref-ears':b.ears,'ref-eyes':b.eyes,'ref-coat':b.coat,'ref-face':b.face}))$(key).textContent=value;
    $('comparison-bust').dataset.portrait=id;
    $('comparison-bust').setAttribute('aria-label',b.alt);
    $('breed-source').href=b.source;
    document.querySelectorAll('[data-breed]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.breed===id)));
    if(announce)$('breed-announce').textContent="Confronto tra Dog e "+b.name+'. '+b.tell+' '+b.different;
  }
  document.querySelectorAll('[data-breed]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.breed,true)));
  select('ragdoll');
})();
