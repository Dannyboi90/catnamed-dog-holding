(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:"TYR · ASSOCIÉ AU COLOURPOINT",
      title:"Yeux bleus",
      looks:"Un bleu clair, cerclé de plus foncé, avec de fines stries pâles autour de la pupille. Le bleu, c’est le sien. Le crayon a fini par être à la hauteur.",
      how:"Le colourpoint classique de type siamois est associé à une moindre quantité de mélanine dans l’iris. La lumière se diffuse dans cet iris peu pigmenté, qui paraît alors bleu. Il n’y a pas de pigment bleu, et des yeux bleus ne suffisent pas à identifier une variante génétique.",
      source:'colorpoint-restriction'
    },
    ears:{
      label:"TRPV4 · UNE COPIE PEUT SUFFIRE AU PLI",
      title:"Oreilles repliées",
      looks:"Les oreilles de Dog basculent vers l’avant, ce qui donne à sa tête un air encore plus rond.",
      how:"La variante du Scottish Fold modifie le développement du cartilage. Une copie peut suffire à faire apparaître le pli : elle est donc dominante pour ce trait. La même variante peut toucher les os et les articulations. Les effets varient, et deux copies tendent à causer des problèmes plus graves.",
      source:'scottish-fold'
    },
    coat:{
      label:"FGF5 · LES VARIANTES DU POIL LONG SONT RÉCESSIVES",
      title:"Poil long",
      looks:"Crème sur le corps, plus foncé aux extrémités et nettement plus fourni que ne l’avait prévu le compas.",
      how:"La longueur et la couleur du pelage sont deux caractéristiques distinctes. Le gène FGF5 aide à signaler l’arrêt de la pousse du poil. Dans les formes héréditaires courantes du poil long, le chat reçoit une variante du poil long de chaque parent. Les deux variantes peuvent être identiques ou différentes.",
      source:'long-hair-cat'
    },
    points:{
      label:"TYR · LE COLOURPOINT EST RÉCESSIF PAR RAPPORT À UNE COLORATION COMPLÈTE",
      title:"Extrémités foncées",
      looks:"Le masque, les oreilles, les pattes et la queue sont plus foncés que le corps crème de Dog. Ces zones sombres sont les extrémités du motif colourpoint.",
      how:"La tyrosinase contribue à fabriquer la mélanine, le pigment qui fonce le pelage. Chez les chats colourpoint classiques, elle fonctionne mieux dans les zones de peau plus fraîches : le poil pousse plus foncé aux extrémités et plus clair sur le tronc, plus chaud. Le motif se forme à mesure que le poil pousse ; il ne change pas en entrant dans une pièce climatisée.",
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ["Pas de pli dû à cette variante.","Pas de colourpoint classique dû à cette variante."],
    ["Une copie peut suffire à replier les oreilles.","Une copie ordinaire de coloration complète masque la copie colourpoint. Ce chat peut donc être porteur sans présenter le motif."],
    ["Les oreilles peuvent être repliées, avec un risque accru d’effets graves sur les os et les articulations.","Deux copies de la variante colourpoint classique peuvent produire les extrémités foncées."]
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?"Masquer les zones plus fraîches":"Afficher les zones plus fraîches";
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
      folio.dataset.pose='stretch'; label.textContent="SUJET : DOG";
      animal.setAttribute('aria-label',"Étude de Dog en pied : sa tête, ses oreilles repliées, son long pelage crème et ses extrémités foncées.");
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
