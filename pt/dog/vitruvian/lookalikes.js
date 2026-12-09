(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfa='https://cfa.org/breed/';
  const breeds={
    ragdoll:{name:'Ragdoll',example:"Exemplo bicolor",tell:"Olhe além dos olhos azuis.",
      same:"Dog e um ragdoll podem ter olhos azuis, pelagem clara e felpuda e extremidades escuras.",
      different:"Olhe primeiro para as orelhas. As do ragdoll ficam em pé; as da Dog se dobram para a frente. O ragdoll tem cabeça larga, em forma de cunha suave. O V branco do desenho faz parte do padrão bicolor, mas não aparece em todo ragdoll.",
      ears:"Eretas e bem afastadas",eyes:"Azuis, geralmente ovais",coat:"Sedosa e semilonga; colorpoint com ou sem branco",face:"Larga, em cunha suave",source:cfa+'ragdoll/',
      alt:"Desenho de um ragdoll de olhos azuis, orelhas eretas, rosto largo e um V branco invertido sobre as extremidades escuras."},
    siamese:{name:"Siamês",example:"Exemplo moderno seal point",tell:"Mesma tinta, traços mais marcados.",
      same:"A Dog tem os mesmos olhos azuis e as extremidades escuras associadas à coloração do tipo siamês.",
      different:"O exemplo mostra o tipo moderno de exposição: pelo curto e liso, orelhas grandes e eretas e rosto longo em forma de cunha. A Dog é bem mais redondinha e veste um casaco muito mais volumoso.",
      ears:"Grandes e eretas",eyes:"Azuis e amendoados",coat:"Curta, lisa e colorpoint",face:"Longa, em cunha afilada",source:cfa+'siamese/',
      alt:"Desenho de um siamês moderno seal point, com pelo curto e claro, rosto escuro e anguloso e orelhas altas e eretas."},
    himalayan:{name:"Himalaio",example:"Exemplo de persa colorpoint",tell:"O mais parecido no pelo e na cor.",
      same:"Olhos azuis, rosto redondo, pelo longo e corpo claro com extremidades escuras. Aqui dá para entender por que Charlie faz parte da história.",
      different:"O himalaio tem orelhas pequenas e eretas e o focinho curto do persa. As orelhas da Dog se dobram para a frente. A Cat Fanciers’ Association classifica o himalaio na divisão dos persas.",
      ears:"Pequenas e eretas",eyes:"Azuis e redondos",coat:"Longa, volumosa e colorpoint",face:"Redondo, com o focinho curto do persa",source:cfa+'persian/',
      alt:"Desenho de um himalaio de olhos azuis, rosto redondo de persa, orelhas pequenas e eretas e pelo longo cor de creme com extremidades escuras."},
    fold:{name:'Scottish Fold',example:"Exemplo azul sólido de pelo curto",tell:"Desta vez são as orelhas.",
      same:"A semelhança aparece nas orelhas dobradas para a frente e na cabeça redonda. É o lado da Koala Junior na árvore genealógica da Dog.",
      different:"O gato de referência tem pelo curto cinza-azulado uniforme e olhos cor de cobre. É só um exemplo: os Scottish Fold podem ter pelo curto ou longo, inclusive com colorpoint como a Dog. No grupo mais amplo das raças escocesas também há gatos de orelhas retas.",
      ears:"Dobradas neste exemplo",eyes:"Cor de cobre neste exemplo; a cor varia",coat:"Aqui, curta e azul uniforme; a pelagem varia",face:"Redondo e largo",source:cfa+'scottish-fold/',
      alt:"Desenho de um Scottish Fold de rosto redondo, orelhas baixas dobradas para a frente, pelo curto cinza-azulado uniforme e olhos cor de cobre."}
  };
  function select(id,announce=false){
    if (!Object.hasOwn(breeds,id)) return;
    const b=breeds[id];
    for(const [key,value] of Object.entries({'breed-name':b.name.toUpperCase(),'breed-caption':b.name,'breed-table':b.name,'breed-example':b.example,'breed-tell':b.tell,'breed-share':b.same,'breed-diff':b.different,'ref-ears':b.ears,'ref-eyes':b.eyes,'ref-coat':b.coat,'ref-face':b.face}))$(key).textContent=value;
    $('comparison-bust').dataset.portrait=id;
    $('comparison-bust').setAttribute('aria-label',b.alt);
    $('breed-source').href=b.source;
    document.querySelectorAll('[data-breed]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.breed===id)));
    if(announce)$('breed-announce').textContent="Comparando Dog com a raça "+b.name+'. '+b.tell+' '+b.different;
  }
  document.querySelectorAll('[data-breed]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.breed,true)));
  select('ragdoll');
})();
