(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:'TYR · CONNECTED TO COLORPOINT',
      title:'Blue eyes',
      looks:'Clear blue, with a darker rim and tiny streaks of lighter color around the pupil. The blue is hers; the pencil just finally caught up.',
      how:'Classic Siamese-type colorpoint goes with less melanin in the iris. Light scatters in the lightly pigmented iris, so it looks blue. There’s no blue pigment involved, and blue eyes alone don’t prove a particular gene variant.',
      source:'colorpoint-restriction'
    },
    ears:{
      label:'TRPV4 · ONE COPY CAN SHOW THE FOLD',
      title:'Folded ears',
      looks:'Dog’s ears tip forward, which makes her head look even rounder.',
      how:'The Scottish Fold variant changes how cartilage develops. One copy can produce the fold, so it’s dominant for that trait. The same variant can also affect bones and joints; effects vary, and two copies tend to cause more severe problems.',
      source:'scottish-fold'
    },
    coat:{
      label:'FGF5 · LONG-HAIR VARIANTS ARE RECESSIVE',
      title:'Long coat',
      looks:'Cream through the body, darker at the edges, and considerably fluffier than the calipers accounted for.',
      how:'Coat length and coat color are separate traits. FGF5 helps signal when hair should stop growing. In the common inherited forms of long hair, a cat gets a long-hair variant from each parent. The two variants may be the same or different.',
      source:'long-hair-cat'
    },
    points:{
      label:'TYR · COLORPOINT IS RECESSIVE TO FULL COLOR',
      title:'Dark points',
      looks:'The mask, ears, paws, and tail are darker than Dog’s cream body. Those darker areas are called points.',
      how:'Tyrosinase helps make melanin, the pigment that darkens fur. In classic colorpoint cats it works better in cooler skin, so hair grows in darker at the points and lighter over the warmer torso. That pattern develops as the hair grows; it doesn’t flip when she walks into an air-conditioned room.',
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ['No fold from this variant.','No classic colorpoint from this variant.'],
    ['One copy can fold the ears.','An ordinary full-color copy masks the colorpoint copy. This cat can carry it without showing the pattern.'],
    ['The ears can fold, with a higher risk of severe effects on bones and joints.','Two copies of the classic colorpoint variant can produce the dark points.']
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?'Hide cooler areas':'Show cooler areas';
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
      folio.dataset.pose='stretch'; label.textContent='SUBJECT: DOG';
      animal.setAttribute('aria-label','Full-body study of Dog showing her face, folded ears, long cream coat, and dark points.');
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
