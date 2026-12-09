(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfa='https://cfa.org/breed/';
  const breeds={
    ragdoll:{name:'Ragdoll',example:"दो रंगों वाला उदाहरण",tell:"नीली आँखों से आगे देखिए।",
      same:"डॉग और रैगडॉल, दोनों की आँखें नीली हो सकती हैं, बाल हल्के और फूले-फूले, और सिरे गहरे।",
      different:"पहले कान देखिए। रैगडॉल के कान खड़े रहते हैं, डॉग के आगे झुके हैं। रैगडॉल का सिर चौड़ा और मुलायम-से त्रिकोण जैसा है। चित्र में सफ़ेद V दो रंगों वाले पैटर्न का हिस्सा है, हर रैगडॉल की पहचान नहीं।",
      ears:"खड़े, एक-दूसरे से दूर",eyes:"नीली, आम तौर पर अंडाकार",coat:"रेशमी, मध्यम लंबे; सिरों पर गहरे, सफ़ेद रंग हो भी सकता है और नहीं भी",face:"चौड़ा, मुलायम त्रिकोण जैसा",source:cfa+'ragdoll/',
      alt:"नीली आँखों, खड़े कानों, चौड़े चेहरे और गहरे सिरों पर सफ़ेद उलटे V वाली रैगडॉल का चित्र।"},
    siamese:{name:"सायमीज़",example:"सील-पॉइंट की आधुनिक मिसाल",tell:"स्याही वही, लकीरें ज़्यादा तीखी।",
      same:"सायमीज़ रंगत जैसी नीली आँखें और गहरे सिरे डॉग में भी हैं।",
      different:"यह आधुनिक प्रदर्शनी शैली का उदाहरण है: छोटे चिकने बाल, बड़े खड़े कान और लंबा तिकोना चेहरा। डॉग कहीं ज़्यादा गोल-मटोल दिखती है और उसकी फ़र की पोशाक भी कहीं भारी है।",
      ears:"बड़े और खड़े",eyes:"नीली, बादाम के आकार की",coat:"छोटे, चिकने और सिरों पर गहरे",face:"लंबा, नीचे की ओर सँकरा त्रिकोण",source:cfa+'siamese/',
      alt:"आधुनिक सील-पॉइंट सायमीज़ का चित्र: छोटे हल्के बाल, गहरा कोणदार चेहरा और बहुत ऊँचे खड़े कान।"},
    himalayan:{name:"हिमालयन",example:"गहरे सिरों वाली पर्शियन का उदाहरण",tell:"बालों और रंग में सबसे क़रीब।",
      same:"नीली आँखें, गोल चेहरा, लंबे बाल और हल्के शरीर पर गहरे सिरे। इस तुलना में समझ आता है कि चार्ली इस कहानी में कहाँ बैठता है।",
      different:"हिमालयन के कान छोटे और खड़े होते हैं और पर्शियन जैसी छोटी थूथन होती है। डॉग के कान आगे मुड़े हैं। कैट फ़ैंसियर्स एसोसिएशन हिमालयन को अपने पर्शियन वर्ग में रखती है।",
      ears:"छोटे और खड़े",eyes:"नीली और गोल",coat:"लंबे, घने और सिरों पर गहरे",face:"गोल, पर्शियन जैसी छोटी थूथन",source:cfa+'persian/',
      alt:"नीली आँखों वाली हिमालयन का चित्र: गोल पर्शियन चेहरा, छोटे खड़े कान और गहरे सिरों वाले लंबे क्रीम रंग के बाल।"},
    fold:{name:'Scottish Fold',example:"एकसार नीले रंग और छोटे बालों वाला उदाहरण",tell:"इस बार राज़ कानों में है।",
      same:"आगे मुड़े कान और गोल सिर की समानता साफ़ दिखती है। यह डॉग के वंशवृक्ष में कोआला जूनियर की शाखा है।",
      different:"उदाहरण वाली बिल्ली के छोटे नीले-स्लेटी बाल एक ही रंग के हैं और आँखें ताँबे जैसी हैं। यह बस एक उदाहरण है। स्कॉटिश फ़ोल्ड के बाल छोटे या लंबे हो सकते हैं, और उनमें डॉग जैसा कलरपॉइंट पैटर्न भी हो सकता है। स्कॉटिश नस्लों के बड़े समूह में सीधे कान भी मिलते हैं।",
      ears:"इस उदाहरण में मुड़े हुए",eyes:"यहाँ ताँबे जैसी; रंग अलग हो सकता है",coat:"यहाँ छोटे और एकसार नीले; बाल अलग हो सकते हैं",face:"गोल और चौड़ा",source:cfa+'scottish-fold/',
      alt:"गोल चेहरे वाली स्कॉटिश फ़ोल्ड का चित्र: नीचे की ओर झुके, आगे मुड़े कान, एकसार नीले-स्लेटी छोटे बाल और ताँबे जैसी आँखें।"}
  };
  function select(id,announce=false){
    if (!Object.hasOwn(breeds,id)) return;
    const b=breeds[id];
    for(const [key,value] of Object.entries({'breed-name':b.name.toUpperCase(),'breed-caption':b.name,'breed-table':b.name,'breed-example':b.example,'breed-tell':b.tell,'breed-share':b.same,'breed-diff':b.different,'ref-ears':b.ears,'ref-eyes':b.eyes,'ref-coat':b.coat,'ref-face':b.face}))$(key).textContent=value;
    $('comparison-bust').dataset.portrait=id;
    $('comparison-bust').setAttribute('aria-label',b.alt);
    $('breed-source').href=b.source;
    document.querySelectorAll('[data-breed]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.breed===id)));
    if(announce)$('breed-announce').textContent="डॉग की तुलना इस नस्ल से है: "+b.name+'. '+b.tell+' '+b.different;
  }
  document.querySelectorAll('[data-breed]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.breed,true)));
  select('ragdoll');
})();
