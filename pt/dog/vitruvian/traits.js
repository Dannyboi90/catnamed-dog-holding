(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:"TYR · ASSOCIADO AO COLORPOINT",
      title:"Olhos azuis",
      looks:"Azul claro, com uma borda mais escura e pequenos veios mais claros ao redor da pupila. O azul é dela. O lápis é que finalmente conseguiu acompanhar.",
      how:"O colorpoint clássico do tipo siamês está associado a menos melanina na íris. A luz se espalha na íris pouco pigmentada, que por isso parece azul. Não existe pigmento azul ali, e a cor dos olhos sozinha não comprova nenhuma variante genética específica.",
      source:'colorpoint-restriction'
    },
    ears:{
      label:"TRPV4 · UMA CÓPIA PODE DOBRAR AS ORELHAS",
      title:"Orelhas dobradas",
      looks:"As orelhas da Dog se dobram para a frente e deixam a cabeça dela com jeito ainda mais redondo.",
      how:"A variante do Scottish Fold altera o desenvolvimento da cartilagem. Uma cópia pode produzir a dobra, por isso a variante é dominante para essa característica. A mesma variante também pode afetar ossos e articulações. Os efeitos variam, e duas cópias tendem a causar problemas mais graves.",
      source:'scottish-fold'
    },
    coat:{
      label:"FGF5 · AS VARIANTES DE PELO LONGO SÃO RECESSIVAS",
      title:"Pelo longo",
      looks:"Cor de creme no corpo, mais escuro nas extremidades e com muito mais pelo do que o paquímetro levou em conta.",
      how:"O comprimento e a cor do pelo são características diferentes. FGF5 ajuda a sinalizar quando o pelo deve parar de crescer. Nas formas hereditárias mais comuns de pelo longo, o gato recebe uma variante de cada um dos pais. As duas variantes podem ser iguais ou diferentes.",
      source:'long-hair-cat'
    },
    points:{
      label:"TYR · O COLORPOINT É RECESSIVO EM RELAÇÃO À COR PLENA",
      title:"Extremidades escuras",
      looks:"A máscara, as orelhas, as patas e o rabo são mais escuros que o corpo cor de creme da Dog. Essas áreas escuras são as extremidades do padrão colorpoint.",
      how:"A tirosinase ajuda a produzir melanina, o pigmento que escurece o pelo. Nos gatos com colorpoint clássico, ela funciona melhor nas regiões da pele mais frias. Por isso o pelo cresce mais escuro nas extremidades e mais claro no tronco, que é mais quente. O padrão se forma à medida que o pelo cresce: não muda quando ela entra num cômodo com ar-condicionado.",
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ["Essa variante não dobra as orelhas.","Essa variante não produz o colorpoint clássico."],
    ["Uma cópia pode dobrar as orelhas.","Uma cópia comum de cor plena mascara a cópia de colorpoint. O gato pode carregar a variante sem mostrar o padrão."],
    ["As orelhas podem dobrar, com maior risco de efeitos graves nos ossos e nas articulações.","Duas cópias da variante clássica do colorpoint podem produzir as extremidades escuras."]
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?"Ocultar as áreas mais frias":"Mostrar as áreas mais frias";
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
      folio.dataset.pose='stretch'; label.textContent="MODELO: DOG";
      animal.setAttribute('aria-label',"Estudo de corpo inteiro da Dog, mostrando o rosto, as orelhas dobradas, o pelo longo cor de creme e as extremidades escuras.");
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
