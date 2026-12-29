(()=>{"use strict";
const r=document.getElementById("philosophy");if(!r)return;
const q=s=>r.querySelector(s),qa=s=>[...r.querySelectorAll(s)];
function reset(lab){lab.querySelectorAll("[data-choice]").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='1']").textContent="답을 선택해 보세요. 채점하는 시험이 아닙니다.";lab.querySelector("[data-feedback-target='2']").textContent="답을 선택하고 첫 번째 답과 비교해 보세요.";lab.querySelector("[data-stage-two]").hidden=true;}
qa(".pv2-lab").forEach(lab=>{lab.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!lab.contains(b))return;if(b.hasAttribute("data-reset")){reset(lab);lab.querySelector("[data-step='1']").focus();return;}if(!b.hasAttribute("data-choice"))return;const step=b.dataset.step;if(step==="1"&&b.getAttribute("aria-pressed")==="true")return;lab.querySelectorAll("[data-step='"+step+"']").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));lab.querySelector("[data-feedback-target='"+step+"']").textContent=b.dataset.feedback;if(step==="1"){lab.querySelector("[data-stage-two]").hidden=false;lab.querySelectorAll("[data-step='2']").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='2']").textContent="새로운 상황이 열렸습니다. 답을 선택해 보세요.";}});});
qa(".pv2-reflect textarea").forEach(t=>t.value="");window.addEventListener("pagehide",()=>qa(".pv2-reflect textarea").forEach(t=>t.value=""));window.addEventListener("pageshow",e=>{if(e.persisted)qa(".pv2-reflect textarea").forEach(t=>t.value="")});qa("[data-clear-note]").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement.querySelector("textarea");t.value="";t.focus();}));
const lamp=q("#pv2-lamp");
function shadow(){let d=Number(lamp.value),h=2*(d+12)/d,x=228-d*13.5,y=h*5;
q("#pv2-lamp-distance").textContent=d+"단위";q("#pv2-light-dot").setAttribute("cx",String(x));for(const [id,end] of [["#pv2-ray-top",110-y],["#pv2-ray-bottom",110+y]]){q(id).setAttribute("x1",String(x));q(id).setAttribute("y2",String(end));}
q("#pv2-shadow-bar").setAttribute("y",String(110-y));q("#pv2-shadow-bar").setAttribute("height",String(2*y));q("#pv2-shadow-result").textContent="그림자 높이: "+(Math.round(h*100)/100)+"단위. 물체 높이는 여전히 2단위입니다.";}
if(lamp){lamp.addEventListener("input",shadow);shadow();}
const habits=qa(".pv2-habit");
function habit(){let v=habits.map(x=>x.value),n=v.filter(Boolean).length;let c=v.filter(x=>x==="considered").length,b=v.filter(x=>x==="rigid").length,u=v.filter(x=>x==="unbounded").length;q("#pv2-habit-result").textContent="사흘 중 "+n+"건 선택: 숙고한 대응 "+c+"건, 경직된 대응 "+b+"건, 한계 없는 대응 "+u+"건. 이 범주는 제시된 답을 분류하는 것이며 덕을 평가하는 점수가 아닙니다. 더 긴 기간 동안 어떤 이유가 실천을 뒷받침할까요?";}
habits.forEach(x=>x.addEventListener("change",habit));
const senses=qa(".pv2-sense");
function sense(){const n=senses.filter(x=>x.checked).length;q("#pv2-sense-result").textContent=n===0?"표시된 감각 경로가 없습니다. 단순한 상상의 전제와 일치합니다. 이븐 시나는 자기 인식이 남아 있다고 제안하지만, 이 그림이 그것을 증명하지는 않습니다.":"감각 경로 "+n+"개가 표시되어 있습니다. 이를 없애 단순화된 상상의 전제에 가까워지세요.";}
senses.forEach(x=>x.addEventListener("change",sense));
const king=qa(".pv2-king-input");
function kingdom(){const [c,p,s]=king.map(x=>Number(x.value)),delta=(c-p)*3-s*2+4;let vals=[50];for(let i=0;i<4;i++)vals.push(Math.max(0,Math.min(100,vals.at(-1)+delta)));for(const [id,v] of [["#pv2-coop-value",c],["#pv2-priv-value",p],["#pv2-pressure-value",s]])q(id).textContent=String(v);q("#pv2-king-result").textContent="라운드마다 변화량: "+delta+". "+vals.map((v,i)=>(i?i+"라운드":"시작")+": "+v).join(". ")+". 가상 모형일 뿐입니다.";qa("#pv2-king-bars li").forEach((x,i)=>{x.querySelector("meter").value=vals[i];x.querySelector("meter").textContent=String(vals[i]);x.lastElementChild.textContent=String(vals[i]);});}
king.forEach(x=>x.addEventListener("input",kingdom));if(king.length)kingdom();
const studio=qa(".pv2-studio"),prereq=["형식적 허락","문과 장비에 대한 접근","이용 가능한 시간","접근 가능한 작업 공간"];
function freedom(){const missing=studio.flatMap((x,i)=>x.checked?[]:[prereq[i]]);q("#pv2-studio-result").textContent=missing.length?"부족한 조건: "+missing.join(", ")+". 이 단순화된 상황에서는 아직 기회를 활용할 수 없습니다.":"네 가지 가상 조건이 모두 갖추어졌습니다. 예술가는 창작할 기회가 있지만 창작할 의무는 없습니다. 실제 장벽을 고려하고 관련된 사람들과 상의하세요.";}
studio.forEach(x=>x.addEventListener("change",freedom));
const gallery=q("#pv2-gallery-select"),g={record:"사진은 실제 순간을 가리킬 수 있습니다. 날짜, 출처, 편집 여부를 확인하세요. 그래도 하나의 시각일 뿐 동물의 전체 모습은 아닙니다.",portrait:"이상화되었다고 명확히 표시된 초상화는 예술 작품이지 그 자체로 특정 사건의 증거는 아닙니다. 그 인기는 기대를 형성할 수 있습니다.",icon:"그래픽 마스코트는 쉽게 알아보도록 설계된 표상입니다. 원본에 관한 인식에 영향을 미치는 데 꼭 사진일 필요는 없습니다.",event:"존재하지 않은 사건의 합성 묘사는 그 사건의 증거가 될 수 없습니다. 미디어의 출처와 기대에 관한 철학적 질문을 구분하세요."};
if(gallery)gallery.addEventListener("change",()=>q("#pv2-gallery-result").textContent=g[gallery.value]??"설명이 있는 갤러리 작품을 선택하세요.");
})();
