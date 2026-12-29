(()=>{"use strict";
const r=document.getElementById("philosophy");if(!r)return;
const q=s=>r.querySelector(s),qa=s=>[...r.querySelectorAll(s)];
function reset(lab){lab.querySelectorAll("[data-choice]").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='1']").textContent="答え方を選んでください。採点はありません。";lab.querySelector("[data-feedback-target='2']").textContent="答えを選び、最初の答えと比べてみましょう。";lab.querySelector("[data-stage-two]").hidden=true;}
qa(".pv2-lab").forEach(lab=>{lab.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!lab.contains(b))return;if(b.hasAttribute("data-reset")){reset(lab);lab.querySelector("[data-step='1']").focus();return;}if(!b.hasAttribute("data-choice"))return;const step=b.dataset.step;if(step==="1"&&b.getAttribute("aria-pressed")==="true")return;lab.querySelectorAll("[data-step='"+step+"']").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));lab.querySelector("[data-feedback-target='"+step+"']").textContent=b.dataset.feedback;if(step==="1"){lab.querySelector("[data-stage-two]").hidden=false;lab.querySelectorAll("[data-step='2']").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='2']").textContent="新しい状況が表示されました。答え方を選んでください。";}});});
qa(".pv2-reflect textarea").forEach(t=>t.value="");window.addEventListener("pagehide",()=>qa(".pv2-reflect textarea").forEach(t=>t.value=""));window.addEventListener("pageshow",e=>{if(e.persisted)qa(".pv2-reflect textarea").forEach(t=>t.value="")});qa("[data-clear-note]").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement.querySelector("textarea");t.value="";t.focus();}));
const lamp=q("#pv2-lamp");
function shadow(){let d=Number(lamp.value),h=2*(d+12)/d,x=228-d*13.5,y=h*5;
q("#pv2-lamp-distance").textContent=d+"単位";q("#pv2-light-dot").setAttribute("cx",String(x));for(const [id,end] of [["#pv2-ray-top",110-y],["#pv2-ray-bottom",110+y]]){q(id).setAttribute("x1",String(x));q(id).setAttribute("y2",String(end));}
q("#pv2-shadow-bar").setAttribute("y",String(110-y));q("#pv2-shadow-bar").setAttribute("height",String(2*y));q("#pv2-shadow-result").textContent="影の高さ："+(Math.round(h*100)/100)+"単位。物体の高さは2単位のままです。";}
if(lamp){lamp.addEventListener("input",shadow);shadow();}
const habits=qa(".pv2-habit");
function habit(){let v=habits.map(x=>x.value),n=v.filter(Boolean).length;let c=v.filter(x=>x==="considered").length,b=v.filter(x=>x==="rigid").length,u=v.filter(x=>x==="unbounded").length;q("#pv2-habit-result").textContent="3日間の決断のうち"+n+"件を選択：熟慮した対応 "+c+"件、硬直的な対応 "+b+"件、無制限の対応 "+u+"件。これらは用意された答えを分類するもので、徳の点数ではありません。より長い期間、実践を支える理由は何でしょうか？";}
habits.forEach(x=>x.addEventListener("change",habit));
const senses=qa(".pv2-sense");
function sense(){const n=senses.filter(x=>x.checked).length;q("#pv2-sense-result").textContent=n===0?"感覚経路は表示されていません。簡略化した想像上の前提と一致します。イブン・スィーナーは自己意識が残ると提案しましたが、この図はそれを証明しません。":"感覚経路が"+n+"個表示されています。取り除いて、簡略化された想像上の前提に近づけましょう。";}
senses.forEach(x=>x.addEventListener("change",sense));
const king=qa(".pv2-king-input");
function kingdom(){const [c,p,s]=king.map(x=>Number(x.value)),delta=(c-p)*3-s*2+4;let vals=[50];for(let i=0;i<4;i++)vals.push(Math.max(0,Math.min(100,vals.at(-1)+delta)));for(const [id,v] of [["#pv2-coop-value",c],["#pv2-priv-value",p],["#pv2-pressure-value",s]])q(id).textContent=String(v);q("#pv2-king-result").textContent="各ラウンドの変化量："+delta+"。"+vals.map((v,i)=>(i?"第"+i+"ラウンド":"開始")+"："+v).join("。")+"。架空のモデルに限られます。";qa("#pv2-king-bars li").forEach((x,i)=>{x.querySelector("meter").value=vals[i];x.querySelector("meter").textContent=String(vals[i]);x.lastElementChild.textContent=String(vals[i]);});}
king.forEach(x=>x.addEventListener("input",kingdom));if(king.length)kingdom();
const studio=qa(".pv2-studio"),prereq=["形式的な許可","扉・機材へのアクセス","利用可能な時間","アクセシブルな作業場所"];
function freedom(){const missing=studio.flatMap((x,i)=>x.checked?[]:[prereq[i]]);q("#pv2-studio-result").textContent=missing.length?"不足しているもの："+missing.join("、")+"。この簡略化した場面ではまだ機会を活用できません。":"架空の四つの条件がすべてそろいました。芸術家には創作する選択肢があり、義務があるわけではありません。実際の障壁を考え、関係者に相談しましょう。";}
studio.forEach(x=>x.addEventListener("change",freedom));
const gallery=q("#pv2-gallery-select"),g={record:"写真は実際の瞬間を指すことがあります。日付、出典、編集を確認しましょう。それでも一つの見方であり、動物そのもののすべてではありません。",portrait:"理想化されていると明記した肖像画は芸術作品であり、それだけでは特定の出来事の証拠になりません。人気が期待を形づくることはあります。",icon:"グラフィックのマスコットは、見分けやすくデザインされた表象です。原物についての認識に影響するのに、写真である必要はありません。",event:"存在しない出来事の合成画像は、その出来事の証拠になり得ません。メディアの来歴と、期待についての哲学的な問いを区別しましょう。"};
if(gallery)gallery.addEventListener("change",()=>q("#pv2-gallery-result").textContent=g[gallery.value]??"説明が付いているギャラリーの作品を選んでください。");
})();
