(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const biology={
    eyes:{
      label:"TYR · कलरपॉइंट से जुड़ा",
      title:"नीली आँखें",
      looks:"साफ़ नीला रंग, गहरी किनारी और पुतली के आस-पास हल्के रंग की महीन धारियाँ। नीला रंग उसका अपना है; पेंसिल बस देर से उसकी बराबरी कर पाई।",
      how:"पारंपरिक सायमीज़ कलरपॉइंट में आँख की पुतली के चारों ओर आईरिस में कम मेलेनिन होता है। कम रंग वाली आईरिस में रोशनी बिखरती है, इसलिए वह नीली दिखती है। इसमें नीला रंजक नहीं होता, और सिर्फ़ नीली आँखें जीन के किसी ख़ास रूप का सबूत नहीं हैं।",
      source:'colorpoint-restriction'
    },
    ears:{
      label:"TRPV4 · एक प्रति से कान मुड़ सकते हैं",
      title:"मुड़े हुए कान",
      looks:"डॉग के कान आगे झुके हैं, जिससे उसका सिर और गोल दिखता है।",
      how:"स्कॉटिश फ़ोल्ड वाला आनुवंशिक रूप उपास्थि बनने का तरीका बदलता है। एक प्रति से कान मुड़ सकते हैं, इसलिए इस गुण के लिए यह प्रभावी है। यही रूप हड्डियों और जोड़ों पर भी असर डाल सकता है। असर हर बिल्ली में एक-सा नहीं होता और दो प्रतियों से समस्याएँ अक्सर ज़्यादा गंभीर होती हैं।",
      source:'scottish-fold'
    },
    coat:{
      label:"FGF5 · लंबे बालों वाले रूप अप्रभावी हैं",
      title:"लंबे बाल",
      looks:"धड़ पर क्रीम रंग, किनारों पर गहरा, और कैलिपर के अनुमान से कहीं ज़्यादा फूले हुए बाल।",
      how:"बालों की लंबाई और उनका रंग अलग-अलग गुण हैं। FGF5 उस संकेत में मदद करता है जिससे बाल बढ़ना बंद करते हैं। वंशानुगत लंबे बालों के आम रूपों में बिल्ली को माँ और पिता से लंबे बालों वाले रूप की एक-एक प्रति मिलती है। ये दोनों रूप एक जैसे या अलग हो सकते हैं।",
      source:'long-hair-cat'
    },
    points:{
      label:"TYR · पूरे शरीर में रंग वाले रूप के मुक़ाबले कलरपॉइंट अप्रभावी है",
      title:"सिरों पर गहरा रंग",
      looks:"चेहरे का मुखौटा, कान, पंजे और पूँछ डॉग के क्रीम रंग वाले धड़ से गहरे हैं। इन्हीं गहरे हिस्सों को पॉइंट कहते हैं।",
      how:"टायरोसिनेज़ मेलेनिन बनाने में मदद करता है। मेलेनिन बालों को गहरा रंग देता है। पारंपरिक कलरपॉइंट बिल्लियों की ठंडी त्वचा में यह एंज़ाइम बेहतर काम करता है, इसलिए सिरों पर बाल गहरे और गर्म धड़ पर हल्के उगते हैं। यह पैटर्न बाल उगते समय बनता है; एसी वाले कमरे में जाते ही नहीं बदल जाता।",
      source:'colorpoint-restriction'
    }
  };
  const examples=[
    ["इस रूप से कान नहीं मुड़ते।","इस रूप से पारंपरिक कलरपॉइंट नहीं बनता।"],
    ["एक प्रति से कान मुड़ सकते हैं।","पूरे शरीर में रंग देने वाले आम रूप की एक प्रति कलरपॉइंट वाली प्रति का असर ढक देती है। बिल्ली में वह प्रति हो सकती है, भले पैटर्न न दिखे।"],
    ["कान मुड़ सकते हैं, और हड्डियों व जोड़ों पर गंभीर असर का ख़तरा बढ़ जाता है।","पारंपरिक कलरपॉइंट रूप की दो प्रतियों से सिरों पर गहरा रंग आ सकता है।"]
  ];
  let previous=null, active='eyes', thermal=false;
  function showThermal(state){
    thermal=state;
    $('folio').classList.toggle('thermal-on',thermal && active==='points');
    $('temperature').setAttribute('aria-pressed',String(thermal));
    $('temperature').textContent=thermal?"ठंडे हिस्से छिपाएँ":"ठंडे हिस्से दिखाएँ";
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
      folio.dataset.pose='stretch'; label.textContent="मॉडल: डॉग";
      animal.setAttribute('aria-label',"डॉग का पूरे शरीर का अध्ययन: चेहरा, मुड़े कान, लंबे क्रीम रंग के बाल और गहरे सिरे।");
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
