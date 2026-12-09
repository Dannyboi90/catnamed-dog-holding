(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfa='https://cfa.org/breed/';
  const breeds={
    ragdoll:{name:'Ragdoll',example:"Ejemplo bicolor",tell:"Mira más allá de los ojos azules.",
      same:"Tanto Dog como un ragdoll pueden tener ojos azules, pelo claro y esponjoso y extremos oscuros.",
      different:"Fíjate primero en las orejas. Las del ragdoll se alzan; las de Dog se pliegan hacia delante. El ragdoll tiene la cabeza ancha, en forma de cuña suave. La V blanca del dibujo es propia del patrón bicolor, no de todos los ragdoll.",
      ears:"Erguidas y separadas",eyes:"Azules, normalmente ovalados",coat:"Sedoso y semilargo; colorpoint con o sin blanco",face:"Ancha, en cuña suave",source:cfa+'ragdoll/',
      alt:"Dibujo de un ragdoll de ojos azules, orejas erguidas, cara ancha y una V blanca invertida sobre los extremos oscuros."},
    siamese:{name:"Siamés",example:"Ejemplo moderno con extremos marrón foca",tell:"La misma tinta, líneas más afiladas.",
      same:"Dog comparte los ojos azules y los extremos oscuros de la coloración de tipo siamés.",
      different:"Este ejemplo muestra el tipo moderno de exposición: pelo corto y liso, orejas grandes y erguidas y cara alargada en cuña. Dog es mucho más redondita y tiene un abrigo bastante más aparatoso.",
      ears:"Grandes y erguidas",eyes:"Azules y almendrados",coat:"Corto y liso, de patrón colorpoint",face:"Alargada, en cuña estrecha",source:cfa+'siamese/',
      alt:"Dibujo de un siamés moderno de pelo claro y corto, máscara oscura y angulosa y orejas altas y erguidas."},
    himalayan:{name:"Himalayo",example:"Ejemplo de persa colorpoint",tell:"El más parecido en pelo y color.",
      same:"Ojos azules, cara redondeada, pelo largo y cuerpo claro con extremos oscuros. Aquí se ve por qué Charlie encaja tan bien en la historia.",
      different:"El himalayo tiene orejas pequeñas y erguidas y el hocico corto del persa. Las orejas de Dog se pliegan hacia delante. La Cat Fanciers’ Association incluye al himalayo dentro de la división persa.",
      ears:"Pequeñas y erguidas",eyes:"Azules y redondos",coat:"Largo y abundante, de patrón colorpoint",face:"Redonda, con hocico persa corto",source:cfa+'persian/',
      alt:"Dibujo de un himalayo de ojos azules, cara redonda de persa, orejas pequeñas y erguidas y pelo largo crema con extremos oscuros."},
    fold:{name:'Scottish Fold',example:"Ejemplo de pelo corto azul uniforme",tell:"Esta vez son las orejas.",
      same:"El parecido salta a la vista en las orejas plegadas hacia delante y la cabeza redondeada. Es la rama de Koala Junior en el árbol de Dog.",
      different:"El gato de referencia tiene el pelo corto, gris azulado uniforme y ojos cobrizos. Es solo un ejemplo: los Scottish Fold pueden tener pelo corto o largo, incluso colorpoint como Dog. Dentro del grupo de razas escocesas también hay gatos con orejas rectas.",
      ears:"Plegadas en este ejemplo",eyes:"Cobrizos aquí; el color varía",coat:"Aquí corto y azul uniforme; el pelo varía",face:"Redonda y ancha",source:cfa+'scottish-fold/',
      alt:"Dibujo de un Scottish Fold de cara redonda, orejas bajas y plegadas hacia delante, pelo corto gris azulado uniforme y ojos cobrizos."}
  };
  function select(id,announce=false){
    if (!Object.hasOwn(breeds,id)) return;
    const b=breeds[id];
    for(const [key,value] of Object.entries({'breed-name':b.name.toUpperCase(),'breed-caption':b.name,'breed-table':b.name,'breed-example':b.example,'breed-tell':b.tell,'breed-share':b.same,'breed-diff':b.different,'ref-ears':b.ears,'ref-eyes':b.eyes,'ref-coat':b.coat,'ref-face':b.face}))$(key).textContent=value;
    $('comparison-bust').dataset.portrait=id;
    $('comparison-bust').setAttribute('aria-label',b.alt);
    $('breed-source').href=b.source;
    document.querySelectorAll('[data-breed]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.breed===id)));
    if(announce)$('breed-announce').textContent="Comparando a Dog con "+b.name+'. '+b.tell+' '+b.different;
  }
  document.querySelectorAll('[data-breed]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.breed,true)));
  select('ragdoll');
})();
