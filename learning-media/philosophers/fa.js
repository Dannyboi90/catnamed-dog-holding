
(()=>{"use strict";
const r=document.getElementById("philosophy");if(!r)return;
const q=s=>r.querySelector(s),qa=s=>[...r.querySelectorAll(s)];
function reset(lab){lab.querySelectorAll("[data-choice]").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='1']").textContent="پاسخی انتخاب کن. این آزمون نمره‌دار نیست.";lab.querySelector("[data-feedback-target='2']").textContent="پاسخی انتخاب کن و با پاسخ نخست مقایسه‌اش کن.";lab.querySelector("[data-stage-two]").hidden=true;}
qa(".pv2-lab").forEach(lab=>{lab.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!lab.contains(b))return;if(b.hasAttribute("data-reset")){reset(lab);lab.querySelector("[data-step='1']").focus();return;}if(!b.hasAttribute("data-choice"))return;const step=b.dataset.step, alreadySelected=b.getAttribute("aria-pressed")==="true";lab.querySelectorAll("[data-step='"+step+"']").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));lab.querySelector("[data-feedback-target='"+step+"']").textContent=b.dataset.feedback;if(step==="1"&&!alreadySelected){lab.querySelector("[data-stage-two]").hidden=false;lab.querySelectorAll("[data-step='2']").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='2']").textContent="حالا موقعیت تازه در دسترس است. پاسخی انتخاب کن.";}});});
qa(".pv2-reflect textarea").forEach(t=>t.value="");window.addEventListener("pagehide",()=>qa(".pv2-reflect textarea").forEach(t=>t.value=""));window.addEventListener("pageshow",e=>{if(e.persisted)qa(".pv2-reflect textarea").forEach(t=>t.value="")});qa("[data-clear-note]").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement.querySelector("textarea");t.value="";t.focus();}));
const lamp=q("#pv2-lamp");
function shadow(){let d=Number(lamp.value),h=2*(d+12)/d,x=228-d*13.5,y=h*5;
q("#pv2-lamp-distance").textContent="فاصله (واحد): "+d;q("#pv2-light-dot").setAttribute("cx",String(x));for(const [id,end] of [["#pv2-ray-top",110-y],["#pv2-ray-bottom",110+y]]){q(id).setAttribute("x1",String(x));q(id).setAttribute("y2",String(end));}
q("#pv2-shadow-bar").setAttribute("y",String(110-y));q("#pv2-shadow-bar").setAttribute("height",String(2*y));q("#pv2-shadow-result").textContent="ارتفاع سایه (واحد): "+(Math.round(h*100)/100).toLocaleString("fa-IR",{numberingSystem:"latn"})+". ارتفاع شیء هنوز 2 واحد است.";}
if(lamp){lamp.addEventListener("input",shadow);shadow();}
const habits=qa(".pv2-habit");
function habit(){let v=habits.map(x=>x.value),n=v.filter(Boolean).length;let c=v.filter(x=>x==="considered").length,b=v.filter(x=>x==="rigid").length,u=v.filter(x=>x==="unbounded").length;q("#pv2-habit-result").textContent="تعداد تصمیم‌ها: "+n+" از 3. سنجیده: "+c+"؛ سختگیرانه: "+b+"؛ بدون حد: "+u+". این دسته‌ها پاسخ‌های طراحی‌شده را توصیف می‌کنند، نه امتیاز فضیلت. چه دلیلی کمکت می‌کند تمرین را در مدت طولانی‌تری ادامه دهی؟";}
habits.forEach(x=>x.addEventListener("change",habit));
const senses=qa(".pv2-sense");
function sense(){const n=senses.filter(x=>x.checked).length;q("#pv2-sense-result").textContent=n===0?"هیچ کانال حسی نشان داده نشده است. این با فرض ساده‌شدهٔ خیالی سازگار است. ابن‌سینا پیشنهاد می‌کند خودآگاهی باقی می‌ماند؛ نمودار آن را ثابت نمی‌کند.":"تعداد کانال‌های حسی نشان‌داده‌شده: "+n+". برای نزدیک شدن به فرض خیالی ساده‌شده، نشانه‌های باقی‌مانده را بردار.";}
senses.forEach(x=>x.addEventListener("change",sense));
const king=qa(".pv2-king-input");
function kingdom(){const [c,p,s]=king.map(x=>Number(x.value)),delta=(c-p)*3-s*2+4;let vals=[50];for(let i=0;i<4;i++)vals.push(Math.max(0,Math.min(100,vals.at(-1)+delta)));for(const [id,v] of [["#pv2-coop-value",c],["#pv2-priv-value",p],["#pv2-pressure-value",s]])q(id).textContent=String(v);q("#pv2-king-result").textContent="تغییر در هر دور: "+delta+". "+vals.map((v,i)=>(i?"دور "+i:"آغاز")+": "+v).join("؛ ")+". فقط مدل خیالی.";;qa("#pv2-king-bars li").forEach((x,i)=>{x.querySelector("meter").value=vals[i];x.querySelector("meter").textContent=String(vals[i]);x.lastElementChild.textContent=String(vals[i]);});}
king.forEach(x=>x.addEventListener("input",kingdom));if(king.length)kingdom();
const studio=qa(".pv2-studio"),prereq=["مجوز رسمی","دسترسی به در و تجهیزات","زمان قابل استفاده","فضای کار دسترس‌پذیر"];
function freedom(){const missing=studio.flatMap((x,i)=>x.checked?[]:[prereq[i]]);q("#pv2-studio-result").textContent=missing.length?"شرایط غایب: "+missing.join("، ")+". در این موقعیت ساده‌شده هنوز فرصت قابل استفاده نیست.":"حالا هر چهار شرط خیالی فراهم‌اند. هنرمند گزینهٔ خلق کردن دارد، نه وظیفهٔ انجامش. به موانع واقعی توجه و با افراد درگیر مشورت کن.";}
studio.forEach(x=>x.addEventListener("change",freedom));
const gallery=q("#pv2-gallery-select"),g={record:"عکس ممکن است به لحظه‌ای واقعی اشاره کند؛ تاریخ، منبع و ویرایش‌ها را بررسی کن. هنوز یک نماست، نه تمام حیوان.",portrait:"پرترهٔ آرمانی با برچسب روشن اثری هنری است، نه به‌خودی‌خود شاهد رویدادی معین. محبوبیتش ممکن است انتظارها را شکل دهد.",icon:"نماد تصویری بازنمایی طراحی‌شده برای شناخت سریع است. برای اثر گذاشتن بر برداشت از اصل لازم نیست عکاسی باشد.",event:"تصویر مصنوعی رویدادی رخ‌نداده نمی‌تواند شاهد آن رویداد باشد. منشأ رسانه را از پرسش فلسفی دربارهٔ انتظارها جدا کن."};
if(gallery)gallery.addEventListener("change",()=>q("#pv2-gallery-result").textContent=g[gallery.value]??"یکی از موارد توصیف‌شدهٔ نگارخانه را انتخاب کن.");
})();
