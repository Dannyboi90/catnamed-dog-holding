
(()=>{"use strict";
const r=document.getElementById("philosophy");if(!r)return;
const q=s=>r.querySelector(s),qa=s=>[...r.querySelectorAll(s)];
function reset(lab){lab.querySelectorAll("[data-choice]").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='1']").textContent="اختر ردًا. هذه مو مسابقة بدرجات.";lab.querySelector("[data-feedback-target='2']").textContent="اختر ردًا وقارنه بإجابتك الأولى.";lab.querySelector("[data-stage-two]").hidden=true;}
qa(".pv2-lab").forEach(lab=>{lab.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!lab.contains(b))return;if(b.hasAttribute("data-reset")){reset(lab);lab.querySelector("[data-step='1']").focus();return;}if(!b.hasAttribute("data-choice"))return;const step=b.dataset.step, alreadySelected=b.getAttribute("aria-pressed")==="true";lab.querySelectorAll("[data-step='"+step+"']").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));lab.querySelector("[data-feedback-target='"+step+"']").textContent=b.dataset.feedback;if(step==="1"&&!alreadySelected){lab.querySelector("[data-stage-two]").hidden=false;lab.querySelectorAll("[data-step='2']").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='2']").textContent="صار الموقف الجديد متاحًا. اختر ردًا.";}});});
qa(".pv2-reflect textarea").forEach(t=>t.value="");window.addEventListener("pagehide",()=>qa(".pv2-reflect textarea").forEach(t=>t.value=""));window.addEventListener("pageshow",e=>{if(e.persisted)qa(".pv2-reflect textarea").forEach(t=>t.value="")});qa("[data-clear-note]").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement.querySelector("textarea");t.value="";t.focus();}));
const lamp=q("#pv2-lamp");
function shadow(){let d=Number(lamp.value),h=2*(d+12)/d,x=228-d*13.5,y=h*5;
q("#pv2-lamp-distance").textContent="المسافة بالوحدات: "+d;q("#pv2-light-dot").setAttribute("cx",String(x));for(const [id,end] of [["#pv2-ray-top",110-y],["#pv2-ray-bottom",110+y]]){q(id).setAttribute("x1",String(x));q(id).setAttribute("y2",String(end));}
q("#pv2-shadow-bar").setAttribute("y",String(110-y));q("#pv2-shadow-bar").setAttribute("height",String(2*y));q("#pv2-shadow-result").textContent="ارتفاع الظل بالوحدات: "+(Math.round(h*100)/100)+". ما زال ارتفاع الجسم وحدتين.";}
if(lamp){lamp.addEventListener("input",shadow);shadow();}
const habits=qa(".pv2-habit");
function habit(){let v=habits.map(x=>x.value),n=v.filter(Boolean).length;let c=v.filter(x=>x==="considered").length,b=v.filter(x=>x==="rigid").length,u=v.filter(x=>x==="unbounded").length;q("#pv2-habit-result").textContent="عدد القرارات: "+n+" من 3. المدروسة: "+c+"؛ الجامدة: "+b+"؛ بلا حدود: "+u+". تصف هذه الفئات الردود المعدّة للتمرين، ولا تعطيك درجة في الفضيلة. أي مبرر يساعدك على مواصلة ممارستك مدة أطول؟";}
habits.forEach(x=>x.addEventListener("change",habit));
const senses=qa(".pv2-sense");
function sense(){const n=senses.filter(x=>x.checked).length;q("#pv2-sense-result").textContent=n===0?"لا تظهر أي قناة حسية. يوافق هذا الفرضية الخيالية المبسطة. يفترض ابن سينا أن إدراك الذات يبقى؛ والرسم لا يثبت ذلك.":"عدد القنوات الحسية الظاهرة: "+n+". أزلها للاقتراب من الفرضية الخيالية المبسطة.";}
senses.forEach(x=>x.addEventListener("change",sense));
const king=qa(".pv2-king-input");
function kingdom(){const [c,p,s]=king.map(x=>Number(x.value)),delta=(c-p)*3-s*2+4;let vals=[50];for(let i=0;i<4;i++)vals.push(Math.max(0,Math.min(100,vals.at(-1)+delta)));for(const [id,v] of [["#pv2-coop-value",c],["#pv2-priv-value",p],["#pv2-pressure-value",s]])q(id).textContent=String(v);q("#pv2-king-result").textContent="التغير في كل جولة: "+delta+". "+vals.map((v,i)=>(i?"الجولة "+i:"البداية")+": "+v).join("؛ ")+". نموذج خيالي فقط.";qa("#pv2-king-bars li").forEach((x,i)=>{x.querySelector("meter").value=vals[i];x.querySelector("meter").textContent=String(vals[i]);x.lastElementChild.textContent=String(vals[i]);});}
king.forEach(x=>x.addEventListener("input",kingdom));if(king.length)kingdom();
const studio=qa(".pv2-studio"),prereq=["الإذن الرسمي","الوصول إلى المرسم والمعدات","وقت متاح للاستخدام","مساحة عمل ميسرة"];
function freedom(){const missing=studio.flatMap((x,i)=>x.checked?[]:[prereq[i]]);q("#pv2-studio-result").textContent=missing.length?"الشروط الناقصة: "+missing.join("، ")+". الفرصة ليست قابلة للاستفادة بعد في هذا الموقف المبسط.":"توفرت الشروط الخيالية الأربعة. لدى الفنانة خيار الإبداع، وليس واجبًا عليها. فكّر في الحواجز الحقيقية واستشر المعنيين.";}
studio.forEach(x=>x.addEventListener("change",freedom));
const gallery=q("#pv2-gallery-select"),g={record:"قد تشير الصورة إلى لحظة فعلية؛ تحقّق من التاريخ والمصدر والتعديلات. تظل وجهة نظر واحدة، وليست الحيوان بكامل حقيقته.",portrait:"الصورة المثالية التي وُضّح منشؤها عمل فني، وليست في ذاتها دليلًا على حدث معين. وقد تشكّل شعبيتها التوقعات.",icon:"الشخصية الرمزية المرسومة تمثيل مصمم ليسهل التعرف عليه. ولا يلزم أن تكون صورة فوتوغرافية لتؤثر في تصورنا للأصل.",event:"لا تصلح الصورة الاصطناعية لحدث لم يقع دليلًا على وقوعه. ميّز بين منشأ الوسائط والسؤال الفلسفي حول التوقعات."};
if(gallery)gallery.addEventListener("change",()=>q("#pv2-gallery-result").textContent=g[gallery.value]??"اختر عنصرًا من أوصاف المعرض.");
})();
