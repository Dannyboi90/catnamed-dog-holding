(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:"TYR · ASOCIADO AL PATRÓN COLORPOINT",
      title:"Ojos azules",
      looks:"Azul claro, con un borde más oscuro y vetas claritas alrededor de la pupila. El azul es suyo. Al lápiz le ha costado ponerse a la altura.",
      how:"El colorpoint clásico de tipo siamés se asocia con menos melanina en el iris. La luz se dispersa en ese iris poco pigmentado y hace que parezca azul. No hay pigmento azul, y el color de los ojos por sí solo no demuestra una variante genética concreta.",
      source:'colorpoint-restriction'
    },
    ears:{
      label:"TRPV4 · UNA COPIA PUEDE PLEGAR LAS OREJAS",
      title:"Orejas plegadas",
      looks:"Las orejas de Dog se pliegan hacia delante y hacen que la cabeza parezca aún más redonda.",
      how:"La variante de la Scottish Fold altera el desarrollo del cartílago. Una sola copia puede producir el pliegue, así que es dominante para ese rasgo. También puede afectar a huesos y articulaciones. El efecto varía, y dos copias suelen causar problemas más graves.",
      source:'scottish-fold'
    },
    coat:{
      label:"FGF5 · LAS VARIANTES DE PELO LARGO SON RECESIVAS",
      title:"Pelo largo",
      looks:"Crema en el cuerpo, más oscura en los extremos y bastante más esponjosa de lo que preveía el calibre.",
      how:"La longitud y el color del pelaje son rasgos distintos. FGF5 ayuda a indicar cuándo debe dejar de crecer el pelo. En las formas hereditarias habituales de pelo largo, el gato recibe una variante de cada progenitor. Pueden ser iguales o distintas.",
      source:'long-hair-cat'
    },
    points:{
      label:"TYR · EL COLORPOINT ES RECESIVO FRENTE AL COLOR UNIFORME",
      title:"Extremos oscuros",
      looks:"La máscara, las orejas, las patas y la cola son más oscuras que el cuerpo crema de Dog. Esas zonas oscuras son los extremos del patrón colorpoint.",
      how:"La tirosinasa contribuye a producir melanina, el pigmento que oscurece el pelo. En el colorpoint clásico funciona mejor en la piel más fría. Por eso el pelo crece más oscuro en los extremos y más claro en el tronco, donde hace más calor. El patrón se forma al crecer el pelo: no cambia al entrar en una habitación con aire acondicionado.",
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ["Esta variante no produce el pliegue.","Esta variante no produce el colorpoint clásico."],
    ["Una copia puede plegar las orejas.","La copia de color uniforme enmascara la de colorpoint. El gato puede portarla sin mostrar el patrón."],
    ["Las orejas pueden plegarse, con un mayor riesgo de efectos graves en huesos y articulaciones.","Dos copias de la variante clásica de colorpoint pueden producir los extremos oscuros."]
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?"Ocultar las zonas más frías":"Mostrar las zonas más frías";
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
      animal.setAttribute('aria-label',"Estudio de cuerpo entero de Dog: cara, orejas plegadas, pelo largo crema y extremos oscuros.");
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
