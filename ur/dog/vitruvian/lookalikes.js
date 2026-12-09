(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfa='https://cfa.org/breed/';
  const breeds={
    ragdoll:{name:'Ragdoll',example:"دو رنگوں والی مثال",tell:"نیلی آنکھوں سے آگے بھی ذرا دیکھیں۔",
      same:"ڈاگ اور ریگ ڈول دونوں میں نیلی آنکھیں، ہلکے گھنے بال اور گہرے رنگ والے حصے ہو سکتے ہیں۔",
      different:"پہلے کان دیکھیں۔ ریگ ڈول کے کان کھڑے ہوتے ہیں، جبکہ ڈاگ کے آگے مڑے ہیں۔ ریگ ڈول کا سر چوڑی، نرم سی پچر کی شکل کا ہوتا ہے۔ تصویر میں سفید الٹا V دو رنگوں والے نقش کی علامت ہے، ہر ریگ ڈول کی نہیں۔",
      ears:"کھڑے، ایک دوسرے سے فاصلے پر",eyes:"نیلی، عموماً بیضوی",coat:"ریشمی، درمیانے سے لمبے؛ سفید رنگ کے ساتھ یا اس کے بغیر کلرپوائنٹ",face:"چوڑا، ہلکی سی پچر کی شکل کا",source:cfa+'ragdoll/',
      alt:"نیلی آنکھوں والی ریگ ڈول کا خاکہ: کھڑے کان، چوڑا چہرہ اور گہرے حصوں کے اوپر سفید الٹا V۔"},
    siamese:{name:"سیامی",example:"جدید سیل پوائنٹ کی مثال",tell:"سیاہی وہی، لکیریں ذرا تیز۔",
      same:"ڈاگ کی نیلی آنکھیں اور گہرے رنگ والے حصے سیامی طرز کی رنگت سے ملتے ہیں۔",
      different:"یہ جدید نمائشی طرز کی مثال ہے: چھوٹے چکنے بال، بڑے کھڑے کان اور پچر کی شکل کا لمبا چہرہ۔ ڈاگ زیادہ گول دکھتی ہے، اور اس کا بالوں والا کوٹ کہیں زیادہ بھاری ہے۔",
      ears:"بڑے اور کھڑے",eyes:"نیلی، بادام کی شکل کی",coat:"چھوٹے، چکنے، کلرپوائنٹ نقش کے ساتھ",face:"لمبی پچر کی طرح، آخر میں پتلا",source:cfa+'siamese/',
      alt:"جدید سیل پوائنٹ سیامی کا خاکہ: ہلکے چھوٹے بال، گہرا زاویہ دار چہرہ اور لمبے کھڑے کان۔"},
    himalayan:{name:"ہمالیائی",example:"کلرپوائنٹ فارسی نسل کی مثال",tell:"بالوں اور رنگ میں سب سے قریبی مماثلت۔",
      same:"نیلی آنکھیں، گول سا چہرہ، لمبے بال اور ہلکے جسم پر گہرے رنگ والے حصے۔ موازنے کی اس طرف دیکھیں تو سمجھ آتا ہے کہ چارلی اس کہانی میں کیوں ہے۔",
      different:"ہمالیائی بلی کے کان چھوٹے اور کھڑے ہوتے ہیں، اور فارسی بلی کی طرح تھوتھنی چھوٹی ہوتی ہے۔ ڈاگ کے کان آگے مڑے ہیں۔ کیٹ فینسیئرز ایسوسی ایشن ہمالیائی کو فارسی نسل کے تحت درج کرتی ہے۔",
      ears:"چھوٹے اور کھڑے",eyes:"نیلی اور گول",coat:"لمبے، گھنے، کلرپوائنٹ نقش کے ساتھ",face:"گول، فارسی نسل کی چھوٹی تھوتھنی",source:cfa+'persian/',
      alt:"نیلی آنکھوں والی ہمالیائی بلی کا خاکہ: گول فارسی چہرہ، چھوٹے کھڑے کان اور کریم رنگ کے لمبے بالوں میں گہرے حصے۔"},
    fold:{name:'Scottish Fold',example:"یکساں نیلگوں رنگ اور چھوٹے بالوں کی مثال",tell:"اس بار کان اصل بات ہیں۔",
      same:"آگے کو مڑے کان اور گول سر واضح مماثلت ہیں۔ ڈاگ کے شجرے میں یہ کوآلا جونیئر والی شاخ ہے۔",
      different:"مثال والی بلی کے بال چھوٹے اور یکساں نیلگوں سرمئی ہیں، اور آنکھیں تانبے کے رنگ کی ہیں۔ یہ صرف ایک مثال ہے۔ اسکاٹش فولڈ کے بال چھوٹے یا لمبے ہو سکتے ہیں، اور ان میں ڈاگ جیسا کلرپوائنٹ نقش بھی ہو سکتا ہے۔ اسکاٹش نسلوں کے بڑے گروہ میں سیدھے کان والے جانور بھی شامل ہیں۔",
      ears:"اس مثال میں مڑے ہوئے",eyes:"اس مثال میں تانبے کے رنگ کی؛ رنگ مختلف ہو سکتے ہیں",coat:"اس مثال میں یکساں نیلگوں اور چھوٹے؛ بال مختلف ہو سکتے ہیں",face:"گول اور چوڑا",source:cfa+'scottish-fold/',
      alt:"گول چہرے والی اسکاٹش فولڈ کا خاکہ: نیچے کو آگے مڑے کان، یکساں نیلگوں سرمئی چھوٹے بال اور تانبے کے رنگ کی آنکھیں۔"}
  };
  function select(id,announce=false){
    if (!Object.hasOwn(breeds,id)) return;
    const b=breeds[id];
    for(const [key,value] of Object.entries({'breed-name':b.name.toUpperCase(),'breed-caption':b.name,'breed-table':b.name,'breed-example':b.example,'breed-tell':b.tell,'breed-share':b.same,'breed-diff':b.different,'ref-ears':b.ears,'ref-eyes':b.eyes,'ref-coat':b.coat,'ref-face':b.face}))$(key).textContent=value;
    $('comparison-bust').dataset.portrait=id;
    $('comparison-bust').setAttribute('aria-label',b.alt);
    $('breed-source').href=b.source;
    document.querySelectorAll('[data-breed]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.breed===id)));
    if(announce)$('breed-announce').textContent="ڈاگ کا موازنہ اس نسل سے: "+b.name+'. '+b.tell+' '+b.different;
  }
  document.querySelectorAll('[data-breed]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.breed,true)));
  select('ragdoll');
})();
