
(()=>{"use strict";
const r=document.getElementById("philosophy");if(!r)return;
const q=s=>r.querySelector(s),qa=s=>[...r.querySelectorAll(s)];
function reset(lab){lab.querySelectorAll("[data-choice]").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='1']").textContent="選擇一個答案。這不是計分的測驗。";lab.querySelector("[data-feedback-target='2']").textContent="選擇一個答案，和第一個答案比較。";lab.querySelector("[data-stage-two]").hidden=true;}
qa(".pv2-lab").forEach(lab=>{lab.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!lab.contains(b))return;if(b.hasAttribute("data-reset")){reset(lab);lab.querySelector("[data-step='1']").focus();return;}if(!b.hasAttribute("data-choice"))return;const step=b.dataset.step, alreadySelected=b.getAttribute("aria-pressed")==="true";lab.querySelectorAll("[data-step='"+step+"']").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));lab.querySelector("[data-feedback-target='"+step+"']").textContent=b.dataset.feedback;if(step==="1"&&!alreadySelected){lab.querySelector("[data-stage-two]").hidden=false;lab.querySelectorAll("[data-step='2']").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='2']").textContent="現在可以進入新情境。請選擇一個答案。";}});});
qa(".pv2-reflect textarea").forEach(t=>t.value="");window.addEventListener("pagehide",()=>qa(".pv2-reflect textarea").forEach(t=>t.value=""));window.addEventListener("pageshow",e=>{if(e.persisted)qa(".pv2-reflect textarea").forEach(t=>t.value="")});qa("[data-clear-note]").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement.querySelector("textarea");t.value="";t.focus();}));
const lamp=q("#pv2-lamp");
function shadow(){let d=Number(lamp.value),h=2*(d+12)/d,x=228-d*13.5,y=h*5;
q("#pv2-lamp-distance").textContent=d+" 單位";q("#pv2-light-dot").setAttribute("cx",String(x));for(const [id,end] of [["#pv2-ray-top",110-y],["#pv2-ray-bottom",110+y]]){q(id).setAttribute("x1",String(x));q(id).setAttribute("y2",String(end));}
q("#pv2-shadow-bar").setAttribute("y",String(110-y));q("#pv2-shadow-bar").setAttribute("height",String(2*y));q("#pv2-shadow-result").textContent="影子高度："+(Math.round(h*100)/100).toLocaleString("zh-TW")+" 單位。物體依然高 2 單位。";}
if(lamp){lamp.addEventListener("input",shadow);shadow();}
const habits=qa(".pv2-habit");
function habit(){let v=habits.map(x=>x.value),n=v.filter(Boolean).length;let c=v.filter(x=>x==="considered").length,b=v.filter(x=>x==="rigid").length,u=v.filter(x=>x==="unbounded").length;q("#pv2-habit-result").textContent="已完成 "+n+"／3 項決策：審慎 "+c+" 項、僵化 "+b+" 項、無界線 "+u+" 項。這些分類描述練習中設定的回應，而非德行分數。哪個理由能使你的實踐持續更久？";}
habits.forEach(x=>x.addEventListener("change",habit));
const senses=qa(".pv2-sense");
function sense(){const n=senses.filter(x=>x.checked).length;q("#pv2-sense-result").textContent=n===0?"目前沒有顯示感官管道。這符合簡化的想像前提。伊本・西那提出自我覺察仍然存在；圖解無法證明這點。":"目前顯示 "+n+" 個感官管道。移除剩餘標籤，以接近簡化的想像前提。";}
senses.forEach(x=>x.addEventListener("change",sense));
const king=qa(".pv2-king-input");
function kingdom(){const [c,p,s]=king.map(x=>Number(x.value)),delta=(c-p)*3-s*2+4;let vals=[50];for(let i=0;i<4;i++)vals.push(Math.max(0,Math.min(100,vals.at(-1)+delta)));for(const [id,v] of [["#pv2-coop-value",c],["#pv2-priv-value",p],["#pv2-pressure-value",s]])q(id).textContent=String(v);q("#pv2-king-result").textContent="每輪變化量："+delta+"。"+vals.map((v,i)=>(i?"第 "+i+" 輪":"起始")+"："+v).join("；")+"。僅為虛構模型。";;qa("#pv2-king-bars li").forEach((x,i)=>{x.querySelector("meter").value=vals[i];x.querySelector("meter").textContent=String(vals[i]);x.lastElementChild.textContent=String(vals[i]);});}
king.forEach(x=>x.addEventListener("input",kingdom));if(king.length)kingdom();
const studio=qa(".pv2-studio"),prereq=["形式許可","進入工作室／使用設備","可利用的時間","無障礙工作空間"];
function freedom(){const missing=studio.flatMap((x,i)=>x.checked?[]:[prereq[i]]);q("#pv2-studio-result").textContent=missing.length?"缺少："+missing.join("、")+"。在這個簡化情境中，機會仍不可利用。":"四個虛構條件現在都已具備。藝術家可以選擇創作，而沒有創作的義務。請考量實際障礙並諮詢相關的人。";}
studio.forEach(x=>x.addEventListener("change",freedom));
const gallery=q("#pv2-gallery-select"),g={record:"照片可能指涉實際瞬間；確認日期、來源和編輯方式。它仍只是一個視角，不是動物的全部。",portrait:"清楚標示的理想化肖像是藝術作品，本身不是特定事件的證據。它的流行程度可能形塑期待。",icon:"插畫吉祥物是為了易於辨識而設計的表徵。它不需要是照片，也能影響對原物的認知。",event:"不存在事件的合成影像無法成為該事件的證據。將媒體來源和關於期待的哲學問題分開。"};
if(gallery)gallery.addEventListener("change",()=>q("#pv2-gallery-result").textContent=g[gallery.value]??"選擇一個已描述的藝廊項目。");
})();
