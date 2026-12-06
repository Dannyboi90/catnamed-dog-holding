(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfa='https://cfa.org/breed/';
  const breeds={
    ragdoll:{name:'راغدول',example:'مثال ثنائي اللون',tell:'خلّ العيون الزرق شوي على جنب.',
      same:'دوغ والراغدول ممكن يجتمع فيهن العيون الزرق والفرو الفاتح المنفوش والأطراف الغامقة.',
      different:'طالع الأذان أوّل: أذان الراغدول واقفة، وحقّات دوغ مطويّة لقدّام. راس الراغدول عريض ويضيق شويّ بنعومة. علامة الـ«٧» البيضا في الرسمة من النقشة ثنائيّة اللون، مب في كل راغدول.',
      ears:'واقفة ومتباعدة',eyes:'زرق، وغالبًا بيضاويّة',coat:'حريري ومتوسّط الطول، بأطراف غامقة مع الأبيض أو من دونه',face:'عريض ويضيق شويّ بنعومة',source:cfa+'ragdoll/',
      alt:'رسمة لراغدول بعيون زرق وأذان واقفة ووجه عريض، وعليه علامة بيضا بشكل ٧ فوق اللون الغامق.'},
    siamese:{name:'سيامي',example:'مثال سيامي حديث بأطراف بنيّة غامقة',tell:'نفس الحبر، والخطّ أحدّ.',
      same:'دوغ تشبه السيامي بعيونها الزرق وبالأطراف الغامقة المرتبطة بتلوين السيامي.',
      different:'هذي رسمة للسيامي الحديث اللي يطلع بالعروض: فرو قصير وأملس، وأذان كبار واقفة، ووجه طويل يضيق عند الخشم. دوغ أدور واجد، وفروها أكثف واجد بعد.',
      ears:'كبيرة وواقفة',eyes:'زرق ولوزيّة',coat:'قصير وأملس بأطراف غامقة',face:'طويل ويضيق عند الخشم',source:cfa+'siamese/',
      alt:'رسمة لسيامي حديث بأطراف بنيّة غامقة، وفرو فاتح قصير، ووجه غامق حادّ الزوايا، وأذان طويلة واقفة.'},
    himalayan:{name:'هيمالايا',example:'مثال فارسي بأطراف غامقة',tell:'الأقرب لها بالفرو واللون.',
      same:'عيون زرق ووجه مدوّر وفرو طويل، وجسم فاتح بأطراف غامقة. هنا يبيّن لك وجه الشبه مع تشارلي، أبو دوغ.',
      different:'أذان الهيمالايا صغيرات وواقفات، ومقدّمة وجهه قصيرة مثل الفارسي. وأذان دوغ مطويّة لقدّام. جمعية محبّي القطط تدرج الهيمالايا ضمن فئة القطط الفارسيّة.',
      ears:'صغيرة وواقفة',eyes:'زرق ومدوّرة',coat:'طويل وكثيف بأطراف غامقة',face:'مدوّر ومقدّمة وجه فارسيّة قصيرة',source:cfa+'persian/',
      alt:'رسمة لهيمالايا بعيون زرق ووجه فارسي مدوّر وأذان صغيرة واقفة وفرو كريمي طويل بأطراف غامقة.'},
    fold:{name:'سكوتش فولد',example:'مثال بفرو قصير رمادي مزرقّ موحّد',tell:'هالمرّة، الأذان هي السالفة.',
      same:'الطيّة لقدّام والراس المدوّر هنّ أوضح وجه شبه. وهذي الجهة من شجرة العايلة اللي منها كوالا جونيور، أمّ دوغ.',
      different:'البَسّة بهالرسمة فروها قصير ولونه رمادي مزرقّ موحّد، وعيونها نحاسيّة. هذا مثال واحد بس. السكوتش فولد يجي بفرو قصير أو طويل، ومن ضمنه الفرو بأطراف غامقة مثل دوغ. وعائلة السلالات السكوتشيّة الأوسع فيها قطط بأذان مستقيمة بعد.',
      ears:'مطويّة في هالمثال',eyes:'نحاسيّة في هالمثال؛ اللون يختلف',coat:'قصير ورمادي مزرقّ موحّد هنا؛ الفرو يختلف',face:'مدوّر وعريض',source:cfa+'scottish-fold/',
      alt:'رسمة لسكوتش فولد بوجه مدوّر وأذان واطية مطويّة لقدّام، وفرو قصير رمادي مزرقّ موحّد، وعيون نحاسيّة.'}
  };
  function select(id,announce=false){
    if (!Object.hasOwn(breeds,id)) return;
    const b=breeds[id];
    for(const [key,value] of Object.entries({'breed-name':b.name.toUpperCase(),'breed-caption':b.name,'breed-table':b.name,'breed-example':b.example,'breed-tell':b.tell,'breed-share':b.same,'breed-diff':b.different,'ref-ears':b.ears,'ref-eyes':b.eyes,'ref-coat':b.coat,'ref-face':b.face}))$(key).textContent=value;
    $('comparison-bust').dataset.portrait=id;
    $('comparison-bust').setAttribute('aria-label',b.alt);
    $('breed-source').href=b.source;
    document.querySelectorAll('[data-breed]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.breed===id)));
    if(announce)$('breed-announce').textContent='مقارنة دوغ مع '+b.name+'. '+b.tell+' '+b.different;
  }
  document.querySelectorAll('[data-breed]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.breed,true)));
  select('ragdoll');
})();
