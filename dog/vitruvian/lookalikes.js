(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfa='https://cfa.org/breed/';
  const breeds={
    ragdoll:{name:'Ragdoll',example:'Bicolor example',tell:'Look past the blue eyes.',
      same:'Dog and a Ragdoll can both have blue eyes, pale fluffy coats and dark points.',
      different:'Look at the ears first. A Ragdoll’s stand up, while Dog’s fold forward. A Ragdoll’s head is a broad, soft wedge. The white V in this drawing belongs to the bicolor pattern, not to every Ragdoll.',
      ears:'Upright, set wide',eyes:'Blue, usually oval',coat:'Silky, moderately long; pointed with or without white',face:'Broad, softly wedged',source:cfa+'ragdoll/',
      alt:'Drawing of a blue-eyed Ragdoll with upright ears, a broad face and a white inverted V over its dark points.'},
    siamese:{name:'Siamese',example:'Modern seal-point example',tell:'Same ink, sharper lines.',
      same:'Dog shares the blue eyes and dark points associated with Siamese-type coloring.',
      different:'This example uses the modern show type: short, sleek fur, large upright ears, and a long wedge-shaped face. Dog looks much rounder and wears a much bigger coat.',
      ears:'Large and upright',eyes:'Blue, almond-shaped',coat:'Short, sleek and pointed',face:'Long, tapering wedge',source:cfa+'siamese/',
      alt:'Drawing of a modern seal-point Siamese with a short pale coat, a dark angular face, and very tall upright ears.'},
    himalayan:{name:'Himalayan',example:'Pointed Persian example',tell:'Closest in coat and color.',
      same:'Blue eyes, a rounded face, long fur, and a pale body with dark points. This is the side of the comparison where you can see why Charlie fits into the story.',
      different:'The Himalayan has small upright ears and a short Persian muzzle. Dog’s ears fold forward. The Cat Fanciers’ Association lists the Himalayan under its Persian division.',
      ears:'Small and upright',eyes:'Blue and round',coat:'Long, full and pointed',face:'Round, short Persian muzzle',source:cfa+'persian/',
      alt:'Drawing of a blue-eyed Himalayan with a round Persian face, small upright ears, and a long cream coat with dark points.'},
    fold:{name:'Scottish Fold',example:'Solid blue shorthair example',tell:'It’s the ears this time.',
      same:'The forward-folded ears and rounded head are the obvious resemblance. That’s the side of Dog’s family tree with Koala Junior.',
      different:'The reference cat is short-haired and solid blue-gray, with copper eyes. That’s just one example. Scottish Folds can have short or long fur, including colorpoint coats like Dog’s. The broader Scottish breed group also includes straight ears.',
      ears:'Folded in this example',eyes:'Copper here; color varies',coat:'Solid blue shorthair here; coat varies',face:'Round and broad',source:cfa+'scottish-fold/',
      alt:'Drawing of a round-faced Scottish Fold with low forward-folded ears, solid blue-gray short fur and copper eyes.'}
  };
  function select(id,announce=false){
    if (!Object.hasOwn(breeds,id)) return;
    const b=breeds[id];
    for(const [key,value] of Object.entries({'breed-name':b.name.toUpperCase(),'breed-caption':b.name,'breed-table':b.name,'breed-example':b.example,'breed-tell':b.tell,'breed-share':b.same,'breed-diff':b.different,'ref-ears':b.ears,'ref-eyes':b.eyes,'ref-coat':b.coat,'ref-face':b.face}))$(key).textContent=value;
    $('comparison-bust').dataset.portrait=id;
    $('comparison-bust').setAttribute('aria-label',b.alt);
    $('breed-source').href=b.source;
    document.querySelectorAll('[data-breed]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.breed===id)));
    if(announce)$('breed-announce').textContent='Comparing Dog with '+b.name+'. '+b.tell+' '+b.different;
  }
  document.querySelectorAll('[data-breed]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.breed,true)));
  select('ragdoll');
})();
