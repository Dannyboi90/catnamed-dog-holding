(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:'⁦TYR⁩ · له علاقة بتلوّن الأطراف',
      title:'عيون زرق',
      looks:'زرقة صافية، حولها طوق أغمق وخيوط فاتحة حول البؤبؤ. الزرقة زُرقتها، والقلم توّه لحق عليها.',
      how:'تلوّن الأطراف السيامي الكلاسيكي يجي معه ميلانين أقلّ في القزحيّة. الضوء يتشتّت في القزحيّة قليلة الصبغة، وعشان كذا تبان زرقا. ما فيها صبغة زرقا، والعيون الزرق لحالها ما تثبت متغيّر جيني معيّن.',
      source:'colorpoint-restriction'
    },
    ears:{
      label:'⁦TRPV4⁩ · نسخة وحدة ممكن تطوي الأذن',
      title:'أذان مطويّة',
      looks:'أذان دوغ تميل لقدّام، وهذا اللي يخلّي راسها يبان أدوَر.',
      how:'متغيّر السكوتش فولد يغيّر طريقة نموّ الغضروف. نسخة وحدة ممكن تطوي الأذن، وعشان كذا هالمتغيّر سائد لهالصفة. وهو نفسه ممكن يأثّر على العظام والمفاصل؛ التأثير يفرق من بَسّة للثانية، ونسختين غالبًا تسبّبن مشاكل أشدّ.',
      source:'scottish-fold'
    },
    coat:{
      label:'⁦FGF5⁩ · متغيّرات الفرو الطويل متنحّية',
      title:'فرو طويل',
      looks:'لون كريمي على الجسم، وغمقة عند الأطراف، ونفشة واجد ما حسب المقياس حسابها.',
      how:'طول الفرو ولونه صفتين مختلفتين. جين ⁦FGF5⁩ يساعد في إرسال الإشارة اللي توقف نموّ الشعرة. في الحالات الوراثيّة الشائعة للفرو الطويل، تاخذ البَسّة متغيّر للفرو الطويل من كل واحد من أهلها. ممكن النسختين تكونن مثل بعض أو مختلفات.',
      source:'long-hair-cat'
    },
    points:{
      label:'⁦TYR⁩ · تلوّن الأطراف متنحّي قدّام اللون الكامل',
      title:'أطراف غامقة',
      looks:'قناع الوجه والأذان والكفوف والذيل أغمق من جسم دوغ الكريمي. هالمناطق الغامقة هي اللي نسمّيها الأطراف.',
      how:'إنزيم التيروزيناز يساعد في صنع الميلانين، الصبغة اللي تغمّق الفرو. في البسس اللي عندهن تلوّن الأطراف الكلاسيكي، يشتغل الإنزيم أحسن في الجلد الأبرد. عشان كذا يطلع الفرو أغمق عند الأطراف وأفتح على الجذع الأدفى. هالنقشة تتكوّن مع نموّ الشعر، مب أول ما تدخل دوغ غرفة مكيّفة.',
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ['هالمتغيّر ما يسبّب طيّة إذا ما فيه ولا نسخة منه.','ما يطلع تلوّن الأطراف الكلاسيكي من هالمتغيّر إذا ما فيه ولا نسخة منه.'],
    ['نسخة وحدة ممكن تطوي الأذان.','نسخة اللون الكامل تغطّي أثر نسخة تلوّن الأطراف. يعني البَسّة ممكن تحمل المتغيّر من دون ما تبان عليها النقشة.'],
    ['ممكن الأذان تنطوي، ويزيد احتمال الآثار الشديدة على العظام والمفاصل.','نسختين من متغيّر تلوّن الأطراف الكلاسيكي ممكن يطلّعن الأطراف الغامقة.']
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?'أخفِ المناطق الأبرد':'أظهر المناطق الأبرد';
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
      folio.dataset.pose='stretch'; label.textContent='موضوع الدراسة: دوغ';
      animal.setAttribute('aria-label','رسمة لكامل جسم دوغ تبيّن وجهها وأذانيها المطويّة وفروها الكريمي الطويل وأطرافها الغامقة.');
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
