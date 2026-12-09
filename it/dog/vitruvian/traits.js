(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:"TYR · ASSOCIATO AL COLORPOINT",
      title:"Occhi azzurri",
      looks:"Azzurro limpido, con un bordo più scuro e sottili venature più chiare intorno alla pupilla. L’azzurro è suo: finalmente la matita è riuscita a stargli dietro.",
      how:"Il colorpoint classico di tipo siamese è associato a una minore quantità di melanina nell’iride. Nell’iride poco pigmentata la luce si diffonde, facendola apparire azzurra. Non c’è un pigmento azzurro e il colore, da solo, non dimostra la presenza di una particolare variante genetica.",
      source:'colorpoint-restriction'
    },
    ears:{
      label:"TRPV4 · UNA COPIA PUÒ PIEGARE LE ORECCHIE",
      title:"Orecchie piegate",
      looks:"Le orecchie di Dog si piegano in avanti e le fanno sembrare la testa ancora più tonda.",
      how:"La variante dello Scottish Fold modifica lo sviluppo della cartilagine. Una copia può bastare a piegare le orecchie, quindi per questo tratto la variante è dominante. La stessa variante può interessare anche ossa e articolazioni: gli effetti variano e due copie tendono a causare problemi più gravi.",
      source:'scottish-fold'
    },
    coat:{
      label:"FGF5 · LE VARIANTI PER IL PELO LUNGO SONO RECESSIVE",
      title:"Pelo lungo",
      looks:"Corpo color crema, estremità più scure e molto più pelo di quanto ne avesse previsto il calibro.",
      how:"Lunghezza e colore del pelo sono tratti distinti. FGF5 contribuisce a segnalare quando il pelo deve smettere di crescere. Nelle forme ereditarie comuni di pelo lungo, il gatto riceve una variante per il pelo lungo da ciascun genitore. Le due varianti possono essere uguali o diverse.",
      source:'long-hair-cat'
    },
    points:{
      label:"TYR · IL COLORPOINT È RECESSIVO RISPETTO ALLA PIGMENTAZIONE PIENA",
      title:"Estremità scure",
      looks:"La maschera, le orecchie, le zampe e la coda sono più scure del corpo color crema di Dog. Queste zone si chiamano estremità, o point.",
      how:"La tirosinasi contribuisce a produrre la melanina, il pigmento che scurisce il pelo. Nei gatti con il colorpoint classico funziona meglio dove la pelle è più fresca. Il pelo cresce quindi più scuro alle estremità e più chiaro sul tronco, che è più caldo. Il disegno si forma man mano che cresce il pelo: non cambia a colpo d’occhio quando Dog entra in una stanza con l’aria condizionata.",
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ["Questa variante non piega le orecchie.","Questa variante non produce il colorpoint classico."],
    ["Una copia può piegare le orecchie.","Una copia comune per la pigmentazione piena maschera quella per il colorpoint. Il gatto può esserne portatore senza mostrare il disegno."],
    ["Le orecchie possono piegarsi, con un rischio maggiore di conseguenze gravi per ossa e articolazioni.","Due copie della variante classica del colorpoint possono produrre le estremità scure."]
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?"Nascondi le zone più fredde":"Mostra le zone più fredde";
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
      folio.dataset.pose='stretch'; label.textContent="SOGGETTO: DOG";
      animal.setAttribute('aria-label',"Studio di Dog a figura intera, con muso, orecchie piegate, pelo lungo color crema ed estremità scure.");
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
