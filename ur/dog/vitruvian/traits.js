(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:"TYR · کلرپوائنٹ سے تعلق",
      title:"نیلی آنکھیں",
      looks:"صاف نیلا رنگ، کنارے پر گہرا حلقہ اور پتلی کے گرد ہلکے رنگ کی باریک لکیریں۔ نیلا تو اسی کا ہے؛ پنسل نے آخرکار اس کا ساتھ دے دیا۔",
      how:"روایتی سیامی طرز کے کلرپوائنٹ میں آنکھ کی پتلی کے گرد رنگین پردے، یعنی آئرس، میں میلانن کم ہوتا ہے۔ کم رنگ دار آئرس میں روشنی بکھرتی ہے، اس لیے وہ نیلا نظر آتا ہے۔ اس میں نیلا رنگ دار مادہ نہیں ہوتا، اور صرف نیلی آنکھیں کسی خاص جینیاتی ویریئنٹ کا ثبوت نہیں۔",
      source:'colorpoint-restriction'
    },
    ears:{
      label:"TRPV4 · ایک نقل بھی کان موڑ سکتی ہے",
      title:"مڑے ہوئے کان",
      looks:"ڈاگ کے کان آگے کی طرف جھکتے ہیں، جس سے اس کا سر اور گول دکھتا ہے۔",
      how:"اسکاٹش فولڈ والا جینیاتی ویریئنٹ غضروف کی نشوونما بدلتا ہے۔ ایک نقل سے بھی کان مڑ سکتے ہیں، اس لیے اس خدوخال کے لیے یہ غالب ہے۔ یہی ویریئنٹ ہڈیوں اور جوڑوں پر بھی اثر ڈال سکتا ہے۔ اثر مختلف ہو سکتے ہیں اور دو نقلوں کی صورت میں عموماً مسائل زیادہ شدید ہوتے ہیں۔",
      source:'scottish-fold'
    },
    coat:{
      label:"FGF5 · لمبے بالوں کے ویریئنٹ مغلوب ہیں",
      title:"لمبے بال",
      looks:"جسم پر کریم، کناروں پر گہرے، اور اتنے گھنے کہ پیمائشی پرکار کے حساب میں ہی نہیں آئے۔",
      how:"بالوں کی لمبائی اور رنگ الگ الگ خدوخال ہیں۔ FGF5 بالوں کی بڑھوتری رکنے کا اشارہ دینے میں مدد کرتا ہے۔ موروثی لمبے بالوں کی عام صورتوں میں بلی کو ایک ویریئنٹ ماں سے اور ایک باپ سے ملتا ہے۔ یہ دونوں ویریئنٹ ایک جیسے یا الگ ہو سکتے ہیں۔",
      source:'long-hair-cat'
    },
    points:{
      label:"TYR · پورے رنگ کے مقابلے میں کلرپوائنٹ مغلوب ہے",
      title:"گہرے رنگ والے حصے",
      looks:"ڈاگ کے کریم رنگ کے جسم کے مقابلے میں چہرے کا نقاب، کان، پنجے اور دم گہرے ہیں۔ ان گہرے حصوں کو پوائنٹس کہتے ہیں۔",
      how:"ٹائروسینیز میلانن بنانے میں مدد کرتا ہے، جو بالوں کو گہرا رنگ دیتا ہے۔ روایتی کلرپوائنٹ بلیوں کی نسبتاً ٹھنڈی جلد میں یہ زیادہ مؤثر ہوتا ہے۔ اس لیے ان حصوں پر گہرے بال اگتے ہیں، جبکہ دھڑ کے گرم حصے پر بال ہلکے ہوتے ہیں۔ یہ نقش بال اگنے کے ساتھ بنتا ہے؛ اے سی والے کمرے میں قدم رکھتے ہی نہیں بدل جاتا۔",
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ["اس ویریئنٹ سے کان نہیں مڑتے۔","اس ویریئنٹ سے روایتی کلرپوائنٹ ظاہر نہیں ہوتا۔"],
    ["ایک نقل سے کان مڑ سکتے ہیں۔","عام پورے رنگ والی نقل، کلرپوائنٹ والی نقل کا اثر چھپا دیتی ہے۔ بلی میں یہ نقل ہو سکتی ہے، چاہے اس کا نقش نظر نہ آئے۔"],
    ["کان مڑ سکتے ہیں اور ہڈیوں اور جوڑوں پر شدید اثر کا خطرہ بڑھ جاتا ہے۔","روایتی کلرپوائنٹ ویریئنٹ کی دو نقلوں سے گہرے رنگ والے حصے ظاہر ہو سکتے ہیں۔"]
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?"ذرا ٹھنڈے حصے چھپائیں":"ذرا ٹھنڈے حصے دکھائیں";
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
      folio.dataset.pose='stretch'; label.textContent="زیرِ مطالعہ بلی: ڈاگ";
      animal.setAttribute('aria-label',"ڈاگ کے پورے جسم کا خاکہ، جس میں چہرہ، مڑے کان، کریم رنگ کے لمبے بال اور گہرے رنگ والے حصے نظر آتے ہیں۔");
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
