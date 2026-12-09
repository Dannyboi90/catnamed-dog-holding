(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfa='https://cfa.org/breed/';
  const breeds={
    ragdoll:{name:'Ragdoll',example:"Exemple bicolore",tell:"Ne vous arrêtez pas à ses yeux bleus.",
      same:"Dog et le ragdoll peuvent tous deux avoir les yeux bleus, un pelage clair et fourni, et des extrémités foncées.",
      different:"Regardez d’abord les oreilles. Celles du ragdoll sont dressées, celles de Dog se replient vers l’avant. La tête du ragdoll est large, en triangle aux contours doux. Le V blanc du dessin est propre à la robe bicolore, pas à tous les ragdolls.",
      ears:"Dressées, bien espacées",eyes:"Bleus, généralement ovales",coat:"Soyeux, mi-long ; colourpoint avec ou sans blanc",face:"Large, en triangle aux contours doux",source:cfa+'ragdoll/',
      alt:"Dessin d’un ragdoll aux yeux bleus, aux oreilles dressées, au visage large et au V blanc inversé sur les extrémités foncées."},
    siamese:{name:"Siamois",example:"Exemple moderne à extrémités brun foncé (seal point)",tell:"Même encre, lignes plus nettes.",
      same:"Dog a les yeux bleus et les extrémités foncées typiques d’une coloration de type siamois.",
      different:"L’exemple représente le type moderne d’exposition : poil court et lisse, grandes oreilles dressées et tête triangulaire allongée. Dog est beaucoup plus ronde et porte un manteau autrement plus fourni.",
      ears:"Grandes et dressées",eyes:"Bleus, en amande",coat:"Court, lisse et colourpoint",face:"Allongée, en triangle effilé",source:cfa+'siamese/',
      alt:"Dessin d’un siamois moderne seal point, au poil court et clair, au masque foncé et anguleux et aux très grandes oreilles dressées."},
    himalayan:{name:"Himalayen",example:"Exemple de persan colourpoint",tell:"Le plus proche par le poil et la couleur.",
      same:"Yeux bleus, tête ronde, poil long et corps clair aux extrémités foncées. C’est ici qu’on comprend pourquoi Charlie a sa place dans l’histoire.",
      different:"L’himalayen a de petites oreilles dressées et le museau court des persans. Les oreilles de Dog se replient vers l’avant. La Cat Fanciers’ Association classe l’himalayen dans sa division des persans.",
      ears:"Petites et dressées",eyes:"Bleus et ronds",coat:"Long, fourni et colourpoint",face:"Ronde, avec un museau court de persan",source:cfa+'persian/',
      alt:"Dessin d’un himalayen aux yeux bleus, à la tête ronde de persan, aux petites oreilles dressées et au poil long crème à extrémités foncées."},
    fold:{name:'Scottish Fold',example:"Exemple bleu uni à poil court",tell:"Cette fois, ce sont les oreilles.",
      same:"Le pli des oreilles vers l’avant et la tête ronde sautent aux yeux. Dans l’arbre généalogique de Dog, c’est la branche de Koala Junior.",
      different:"Le chat de référence a le poil court gris bleuté uni et les yeux cuivre. Ce n’est qu’un exemple. Les Scottish Folds peuvent avoir le poil court ou long, y compris une robe colourpoint comme Dog. Le groupe plus large des races écossaises inclut aussi des chats aux oreilles droites.",
      ears:"Repliées dans cet exemple",eyes:"Cuivre ici ; la couleur varie",coat:"Bleu uni et court ici ; le pelage varie",face:"Ronde et large",source:cfa+'scottish-fold/',
      alt:"Dessin d’un Scottish Fold à la tête ronde, aux oreilles basses repliées vers l’avant, au poil court gris bleuté uni et aux yeux cuivre."}
  };
  function select(id,announce=false){
    if (!Object.hasOwn(breeds,id)) return;
    const b=breeds[id];
    for(const [key,value] of Object.entries({'breed-name':b.name.toUpperCase(),'breed-caption':b.name,'breed-table':b.name,'breed-example':b.example,'breed-tell':b.tell,'breed-share':b.same,'breed-diff':b.different,'ref-ears':b.ears,'ref-eyes':b.eyes,'ref-coat':b.coat,'ref-face':b.face}))$(key).textContent=value;
    $('comparison-bust').dataset.portrait=id;
    $('comparison-bust').setAttribute('aria-label',b.alt);
    $('breed-source').href=b.source;
    document.querySelectorAll('[data-breed]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.breed===id)));
    if(announce)$('breed-announce').textContent="Comparaison de Dog avec "+b.name+'. '+b.tell+' '+b.different;
  }
  document.querySelectorAll('[data-breed]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.breed,true)));
  select('ragdoll');
})();
