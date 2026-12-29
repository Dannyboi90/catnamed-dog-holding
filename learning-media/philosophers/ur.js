
(()=>{"use strict";
const r=document.getElementById("philosophy");if(!r)return;
const q=s=>r.querySelector(s),qa=s=>[...r.querySelectorAll(s)];
function reset(lab){lab.querySelectorAll("[data-choice]").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='1']").textContent="جواب منتخب کرو۔ یہ نمبر دینے والا امتحان نہیں ہے۔";lab.querySelector("[data-feedback-target='2']").textContent="جواب منتخب کرو اور پہلے جواب سے اس کا موازنہ کرو۔";lab.querySelector("[data-stage-two]").hidden=true;}
qa(".pv2-lab").forEach(lab=>{lab.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!lab.contains(b))return;if(b.hasAttribute("data-reset")){reset(lab);lab.querySelector("[data-step='1']").focus();return;}if(!b.hasAttribute("data-choice"))return;const step=b.dataset.step, alreadySelected=b.getAttribute("aria-pressed")==="true";lab.querySelectorAll("[data-step='"+step+"']").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));lab.querySelector("[data-feedback-target='"+step+"']").textContent=b.dataset.feedback;if(step==="1"&&!alreadySelected){lab.querySelector("[data-stage-two]").hidden=false;lab.querySelectorAll("[data-step='2']").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='2']").textContent="نئی صورت اب سامنے ہے۔ جواب منتخب کرو۔";}});});
qa(".pv2-reflect textarea").forEach(t=>t.value="");window.addEventListener("pagehide",()=>qa(".pv2-reflect textarea").forEach(t=>t.value=""));window.addEventListener("pageshow",e=>{if(e.persisted)qa(".pv2-reflect textarea").forEach(t=>t.value="")});qa("[data-clear-note]").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement.querySelector("textarea");t.value="";t.focus();}));
const lamp=q("#pv2-lamp");
function shadow(){let d=Number(lamp.value),h=2*(d+12)/d,x=228-d*13.5,y=h*5;
q("#pv2-lamp-distance").textContent="اکائیوں میں فاصلہ: "+d;q("#pv2-light-dot").setAttribute("cx",String(x));for(const [id,end] of [["#pv2-ray-top",110-y],["#pv2-ray-bottom",110+y]]){q(id).setAttribute("x1",String(x));q(id).setAttribute("y2",String(end));}
q("#pv2-shadow-bar").setAttribute("y",String(110-y));q("#pv2-shadow-bar").setAttribute("height",String(2*y));q("#pv2-shadow-result").textContent="سائے کی بلندی (اکائیوں میں): "+(Math.round(h*100)/100).toLocaleString("ur-PK",{numberingSystem:"latn"})+"۔ شے ابھی بھی 2 اکائی بلند ہے۔";}
if(lamp){lamp.addEventListener("input",shadow);shadow();}
const habits=qa(".pv2-habit");
function habit(){let v=habits.map(x=>x.value),n=v.filter(Boolean).length;let c=v.filter(x=>x==="considered").length,b=v.filter(x=>x==="rigid").length,u=v.filter(x=>x==="unbounded").length;q("#pv2-habit-result").textContent="3 میں سے فیصلے: "+n+"۔ سوچ سمجھ کر: "+c+"؛ سختی سے: "+b+"؛ بلا حد: "+u+"۔ یہ اقسام مشق کے طے شدہ جوابات بیان کرتی ہیں، فضیلت کے نمبر نہیں۔ کون سی وجہ طویل عرصے تک عمل جاری رکھنے میں مدد دے گی؟";}
habits.forEach(x=>x.addEventListener("change",habit));
const senses=qa(".pv2-sense");
function sense(){const n=senses.filter(x=>x.checked).length;q("#pv2-sense-result").textContent=n===0?"کوئی حسی ذریعہ دکھائی نہیں دیتا۔ یہ سادہ خیالی مفروضے کے مطابق ہے۔ ابن سینا کے مطابق خود آگاہی باقی رہتی ہے؛ خاکہ اسے ثابت نہیں کرتا۔":"دکھائے گئے حسی ذرائع کی تعداد: "+n+"۔ سادہ خیالی مفروضے سے قریب ہونے کے لیے باقی اشارے ہٹاؤ۔";}
senses.forEach(x=>x.addEventListener("change",sense));
const king=qa(".pv2-king-input");
function kingdom(){const [c,p,s]=king.map(x=>Number(x.value)),delta=(c-p)*3-s*2+4;let vals=[50];for(let i=0;i<4;i++)vals.push(Math.max(0,Math.min(100,vals.at(-1)+delta)));for(const [id,v] of [["#pv2-coop-value",c],["#pv2-priv-value",p],["#pv2-pressure-value",s]])q(id).textContent=String(v);q("#pv2-king-result").textContent="ہر دور میں تبدیلی: "+delta+"۔ "+vals.map((v,i)=>(i?"دور "+i:"آغاز")+": "+v).join("؛ ")+"۔ محض خیالی ماڈل۔";qa("#pv2-king-bars li").forEach((x,i)=>{x.querySelector("meter").value=vals[i];x.querySelector("meter").textContent=String(vals[i]);x.lastElementChild.textContent=String(vals[i]);});}
king.forEach(x=>x.addEventListener("input",kingdom));if(king.length)kingdom();
const studio=qa(".pv2-studio"),prereq=["رسمی اجازت","دروازے اور آلات تک رسائی","قابلِ استعمال وقت","قابلِ رسائی کام کی جگہ"];
function freedom(){const missing=studio.flatMap((x,i)=>x.checked?[]:[prereq[i]]);q("#pv2-studio-result").textContent=missing.length?"غائب شرائط: "+missing.join("، ")+"۔ اس سادہ صورت میں موقع ابھی استعمال نہیں ہو سکتا۔":"اب چاروں خیالی شرطیں موجود ہیں۔ فنکارہ کے پاس تخلیق کا اختیار ہے، فرض نہیں۔ اصلی رکاوٹیں سوچو اور متعلقہ لوگوں سے مشورہ کرو۔";}
studio.forEach(x=>x.addEventListener("change",freedom));
const gallery=q("#pv2-gallery-select"),g={record:"فوٹو حقیقی لمحے کی طرف اشارہ کر سکتی ہے؛ تاریخ، ماخذ اور ترمیم دیکھو۔ یہ پھر بھی ایک زاویہ ہے، مکمل جانور نہیں۔",portrait:"صاف لیبل والا مثالی پورٹریٹ فن ہے، اپنی جگہ کسی خاص واقعے کا ثبوت نہیں۔ اس کی مقبولیت توقعات ڈھال سکتی ہے۔",icon:"تصویری علامتی کردار ایسی نمائندگی ہے جو پہچان کے لیے بنائی جاتی ہے۔ اصل کے تصور کو متاثر کرنے کے لیے فوٹو ہونا ضروری نہیں۔",event:"نہ ہونے والے واقعے کی مصنوعی تصویر اس واقعے کا ثبوت نہیں ہو سکتی۔ میڈیا کے ماخذ کو توقعات کے فلسفیانہ سوال سے الگ رکھو۔"};
if(gallery)gallery.addEventListener("change",()=>q("#pv2-gallery-result").textContent=g[gallery.value]??"گیلری کی بیان کردہ کوئی چیز منتخب کرو۔");
})();
