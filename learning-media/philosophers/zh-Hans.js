
(()=>{"use strict";
const r=document.getElementById("philosophy");if(!r)return;
const q=s=>r.querySelector(s),qa=s=>[...r.querySelectorAll(s)];
function reset(lab){lab.querySelectorAll("[data-choice]").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='1']").textContent="请选择一个答案。这不是计分测试。";lab.querySelector("[data-feedback-target='2']").textContent="请选一个答案，与第一次的选择比较。";lab.querySelector("[data-stage-two]").hidden=true;}
qa(".pv2-lab").forEach(lab=>{lab.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!lab.contains(b))return;if(b.hasAttribute("data-reset")){reset(lab);lab.querySelector("[data-step='1']").focus();return;}if(!b.hasAttribute("data-choice"))return;const step=b.dataset.step;if(step==="1"&&b.getAttribute("aria-pressed")==="true")return;lab.querySelectorAll("[data-step='"+step+"']").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));lab.querySelector("[data-feedback-target='"+step+"']").textContent=b.dataset.feedback;if(step==="1"){lab.querySelector("[data-stage-two]").hidden=false;lab.querySelectorAll("[data-step='2']").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='2']").textContent="现在可以考虑新的情况。请选择一个答案。";}});});
qa(".pv2-reflect textarea").forEach(t=>t.value="");window.addEventListener("pagehide",()=>qa(".pv2-reflect textarea").forEach(t=>t.value=""));window.addEventListener("pageshow",e=>{if(e.persisted)qa(".pv2-reflect textarea").forEach(t=>t.value="")});qa("[data-clear-note]").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement.querySelector("textarea");t.value="";t.focus();}));
const lamp=q("#pv2-lamp");
function shadow(){let d=Number(lamp.value),h=2*(d+12)/d,x=228-d*13.5,y=h*5;
q("#pv2-lamp-distance").textContent=d+"个单位";q("#pv2-light-dot").setAttribute("cx",String(x));for(const [id,end] of [["#pv2-ray-top",110-y],["#pv2-ray-bottom",110+y]]){q(id).setAttribute("x1",String(x));q(id).setAttribute("y2",String(end));}
q("#pv2-shadow-bar").setAttribute("y",String(110-y));q("#pv2-shadow-bar").setAttribute("height",String(2*y));q("#pv2-shadow-result").textContent="影子高度："+(Math.round(h*100)/100).toLocaleString("zh-Hans",{maximumFractionDigits:2})+"个单位。物体仍高2个单位。";}
if(lamp){lamp.addEventListener("input",shadow);shadow();}
const habits=qa(".pv2-habit");
function habit(){let v=habits.map(x=>x.value),n=v.filter(Boolean).length;let c=v.filter(x=>x==="considered").length,b=v.filter(x=>x==="rigid").length,u=v.filter(x=>x==="unbounded").length;q("#pv2-habit-result").textContent=n+"/3项选择："+c+"项经考虑，"+b+"项僵硬，"+u+"项无界限。类别描述的是预设的回应，而非德性评分。什么理由能让你的实践维持更长时间？";}
habits.forEach(x=>x.addEventListener("change",habit));
const senses=qa(".pv2-sense");
function sense(){const n=senses.filter(x=>x.checked).length;q("#pv2-sense-result").textContent=n===0?"没有显示感官通道。这符合简化的想象前提。伊本·西那提出自我觉知依然存在；该图并未证明这一点。":n+"条感官通道"+"已显示。移除它们，以接近简化的想象前提。";}
senses.forEach(x=>x.addEventListener("change",sense));
const king=qa(".pv2-king-input");
function kingdom(){const [c,p,s]=king.map(x=>Number(x.value)),delta=(c-p)*3-s*2+4;let vals=[50];for(let i=0;i<4;i++)vals.push(Math.max(0,Math.min(100,vals.at(-1)+delta)));for(const [id,v] of [["#pv2-coop-value",c],["#pv2-priv-value",p],["#pv2-pressure-value",s]])q(id).textContent=String(v);q("#pv2-king-result").textContent="每轮变化量："+delta+"。"+vals.map((v,i)=>(i?"第"+i+"轮":"起始")+"："+v).join("。")+"。仅为虚构模型。";qa("#pv2-king-bars li").forEach((x,i)=>{x.querySelector("meter").value=vals[i];x.querySelector("meter").textContent=String(vals[i]);x.lastElementChild.textContent=String(vals[i]);});}
king.forEach(x=>x.addEventListener("input",kingdom));if(king.length)kingdom();
const studio=qa(".pv2-studio"),prereq=["正式许可","房门／设备使用权","可利用的时间","无障碍工作空间"];
function freedom(){const missing=studio.flatMap((x,i)=>x.checked?[]:[prereq[i]]);q("#pv2-studio-result").textContent=missing.length?"缺少："+missing.join("、")+"。在这个简化情境中，机会尚不可用。":"四项虚构条件现在均已具备。艺术家拥有创作的选择权，而非必须创作的义务。考虑实际障碍，并征询有关人员的意见。";}
studio.forEach(x=>x.addEventListener("change",freedom));
const gallery=q("#pv2-gallery-select"),g={record:"照片可能指向真实的一刻；请检查日期、来源以及编辑记录。它依然只是一个视角，并非动物的全部。",portrait:"有清晰标签的理想化肖像是一件艺术品，本身不是某个特定事件的证据。它的流行可能塑造期待。",icon:"图形吉祥物是一种旨在便于识别的表征。无需是照片也能影响人们对原型的看法。",event:"不存在事件的合成描绘不能成为该事件的证据。区分媒体来源与有关期待的哲学问题。"};
if(gallery)gallery.addEventListener("change",()=>q("#pv2-gallery-result").textContent=g[gallery.value]??"请选择一项画廊描述。");
})();
