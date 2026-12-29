
(()=>{"use strict";
const r=document.getElementById("philosophy");if(!r)return;
const q=s=>r.querySelector(s),qa=s=>[...r.querySelectorAll(s)];
function reset(lab){lab.querySelectorAll("[data-choice]").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='1']").textContent="एक जवाब चुनें। यह अंक वाला परीक्षण नहीं है।";lab.querySelector("[data-feedback-target='2']").textContent="जवाब चुनें और अपने पहले जवाब से तुलना करें।";lab.querySelector("[data-stage-two]").hidden=true;}
qa(".pv2-lab").forEach(lab=>{lab.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!lab.contains(b))return;if(b.hasAttribute("data-reset")){reset(lab);lab.querySelector("[data-step='1']").focus();return;}if(!b.hasAttribute("data-choice"))return;const step=b.dataset.step;if(step==="1"&&b.getAttribute("aria-pressed")==="true")return;lab.querySelectorAll("[data-step='"+step+"']").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));lab.querySelector("[data-feedback-target='"+step+"']").textContent=b.dataset.feedback;if(step==="1"){lab.querySelector("[data-stage-two]").hidden=false;lab.querySelectorAll("[data-step='2']").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='2']").textContent="नई परिस्थिति अब सामने है। एक जवाब चुनें।";}});});
qa(".pv2-reflect textarea").forEach(t=>t.value="");window.addEventListener("pagehide",()=>qa(".pv2-reflect textarea").forEach(t=>t.value=""));window.addEventListener("pageshow",e=>{if(e.persisted)qa(".pv2-reflect textarea").forEach(t=>t.value="")});qa("[data-clear-note]").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement.querySelector("textarea");t.value="";t.focus();}));
const lamp=q("#pv2-lamp");
function shadow(){let d=Number(lamp.value),h=2*(d+12)/d,x=228-d*13.5,y=h*5;
q("#pv2-lamp-distance").textContent=d+" इकाई";q("#pv2-light-dot").setAttribute("cx",String(x));for(const [id,end] of [["#pv2-ray-top",110-y],["#pv2-ray-bottom",110+y]]){q(id).setAttribute("x1",String(x));q(id).setAttribute("y2",String(end));}
q("#pv2-shadow-bar").setAttribute("y",String(110-y));q("#pv2-shadow-bar").setAttribute("height",String(2*y));q("#pv2-shadow-result").textContent="परछाईं की ऊँचाई: "+(Math.round(h*100)/100).toLocaleString("hi-IN",{maximumFractionDigits:2})+" इकाई। वस्तु अभी भी 2 इकाई ऊँची है।";}
if(lamp){lamp.addEventListener("input",shadow);shadow();}
const habits=qa(".pv2-habit");
function habit(){let v=habits.map(x=>x.value),n=v.filter(Boolean).length;let c=v.filter(x=>x==="considered").length,b=v.filter(x=>x==="rigid").length,u=v.filter(x=>x==="unbounded").length;q("#pv2-habit-result").textContent=n+"/3 फ़ैसले: "+c+" सोच-समझकर, "+b+" कठोर, "+u+" बिना सीमा के। ये श्रेणियाँ तय किए गए जवाबों का वर्णन करती हैं, सद्गुण के अंक नहीं देतीं। कौन-सा कारण लंबे समय तक आपके अभ्यास को टिकाएगा?";}
habits.forEach(x=>x.addEventListener("change",habit));
const senses=qa(".pv2-sense");
function sense(){const n=senses.filter(x=>x.checked).length;q("#pv2-sense-result").textContent=n===0?"कोई इंद्रिय माध्यम नहीं दिखाया गया। यह सरल कल्पित आधार से मेल खाता है। इब्न सीना कहते हैं कि आत्म-जागरूकता बनी रहेगी; चित्र यह साबित नहीं करता।":n+" इंद्रिय माध्यम"+(n===1?" दिखाया गया है।":" दिखाए गए हैं।")+" सरल कल्पित आधार के क़रीब जाने के लिए "+(n===1?"इसे हटाएँ।":"इन्हें हटाएँ।");}
senses.forEach(x=>x.addEventListener("change",sense));
const king=qa(".pv2-king-input");
function kingdom(){const [c,p,s]=king.map(x=>Number(x.value)),delta=(c-p)*3-s*2+4;let vals=[50];for(let i=0;i<4;i++)vals.push(Math.max(0,Math.min(100,vals.at(-1)+delta)));for(const [id,v] of [["#pv2-coop-value",c],["#pv2-priv-value",p],["#pv2-pressure-value",s]])q(id).textContent=String(v);q("#pv2-king-result").textContent="प्रति दौर बदलाव: "+delta+". "+vals.map((v,i)=>(i?"दौर "+i:"शुरुआत")+": "+v).join(". ")+"। यह केवल काल्पनिक मॉडल है।";qa("#pv2-king-bars li").forEach((x,i)=>{x.querySelector("meter").value=vals[i];x.querySelector("meter").textContent=String(vals[i]);x.lastElementChild.textContent=String(vals[i]);});}
king.forEach(x=>x.addEventListener("input",kingdom));if(king.length)kingdom();
const studio=qa(".pv2-studio"),prereq=["औपचारिक अनुमति","दरवाज़े और उपकरण तक पहुँच","इस्तेमाल योग्य समय","सुलभ कार्यस्थल"];
function freedom(){const missing=studio.flatMap((x,i)=>x.checked?[]:[prereq[i]]);q("#pv2-studio-result").textContent=missing.length?"कमी: "+missing.join(", ")+"। इस सरल परिस्थिति में अवसर अभी इस्तेमाल योग्य नहीं है।":"चारों काल्पनिक शर्तें अब मौजूद हैं। कलाकार के पास बनाने का विकल्प है, कर्तव्य नहीं। असली बाधाओं पर विचार करें और संबंधित लोगों से सलाह लें।";}
studio.forEach(x=>x.addEventListener("change",freedom));
const gallery=q("#pv2-gallery-select"),g={record:"तस्वीर असली पल से जुड़ी हो सकती है; तारीख़, स्रोत और संपादन जाँचें। फिर भी यह केवल एक नज़रिया है, पूरा जानवर नहीं।",portrait:"स्पष्ट लेबल वाला आदर्श चित्र कलाकृति है, अपने-आप में किसी विशेष घटना का प्रमाण नहीं। उसकी लोकप्रियता अपेक्षाओं को आकार दे सकती है।",icon:"ग्राफ़िक शुभंकर पहचान के लिए बनाया गया निरूपण है। मूल की धारणा को प्रभावित करने के लिए उसका फ़ोटोग्राफ़ होना ज़रूरी नहीं।",event:"न हुई घटना का कृत्रिम चित्रण उस घटना का प्रमाण नहीं हो सकता। मीडिया की उत्पत्ति को अपेक्षाओं के दार्शनिक सवाल से अलग करें।"};
if(gallery)gallery.addEventListener("change",()=>q("#pv2-gallery-result").textContent=g[gallery.value]??"वर्णित गैलरी आइटम चुनें।");
})();
