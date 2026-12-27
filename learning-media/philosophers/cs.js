
(()=>{"use strict";
const r=document.getElementById("philosophy");if(!r)return;
const q=s=>r.querySelector(s),qa=s=>[...r.querySelectorAll(s)];
function reset(lab){lab.querySelectorAll("[data-choice]").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='1']").textContent="Vyber odpověď. Nejde o bodovaný test.";lab.querySelector("[data-feedback-target='2']").textContent="Vyber odpověď a porovnej ji s první.";lab.querySelector("[data-stage-two]").hidden=true;}
qa(".pv2-lab").forEach(lab=>{lab.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b||!lab.contains(b))return;if(b.hasAttribute("data-reset")){reset(lab);lab.querySelector("[data-step='1']").focus();return;}if(!b.hasAttribute("data-choice"))return;const step=b.dataset.step, alreadySelected=b.getAttribute("aria-pressed")==="true";lab.querySelectorAll("[data-step='"+step+"']").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));lab.querySelector("[data-feedback-target='"+step+"']").textContent=b.dataset.feedback;if(step==="1"&&!alreadySelected){lab.querySelector("[data-stage-two]").hidden=false;lab.querySelectorAll("[data-step='2']").forEach(x=>x.setAttribute("aria-pressed","false"));lab.querySelector("[data-feedback-target='2']").textContent="Teď můžeš přejít k nové situaci. Vyber odpověď.";}});});
window.addEventListener("pagehide",()=>qa(".pv2-reflect textarea").forEach(t=>t.value=""));window.addEventListener("pageshow",e=>{if(e.persisted)qa(".pv2-reflect textarea").forEach(t=>t.value="")});qa("[data-clear-note]").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement.querySelector("textarea");t.value="";t.focus();}));
const lamp=q("#pv2-lamp");
function shadow(){let d=Number(lamp.value),h=2*(d+12)/d,x=228-d*13.5,y=h*5;
q("#pv2-lamp-distance").textContent=d+" "+(d>=2&&d<=4?"jednotky":"jednotek");q("#pv2-light-dot").setAttribute("cx",String(x));for(const [id,end] of [["#pv2-ray-top",110-y],["#pv2-ray-bottom",110+y]]){q(id).setAttribute("x1",String(x));q(id).setAttribute("y2",String(end));}
q("#pv2-shadow-bar").setAttribute("y",String(110-y));q("#pv2-shadow-bar").setAttribute("height",String(2*y));q("#pv2-shadow-result").textContent="Výška stínu (v jednotkách): "+(Math.round(h*100)/100).toLocaleString("cs-CZ")+". Předmět je stále vysoký 2 jednotky.";}
if(lamp){lamp.addEventListener("input",shadow);shadow();}
const habits=qa(".pv2-habit");
function habit(){let v=habits.map(x=>x.value),n=v.filter(Boolean).length;let c=v.filter(x=>x==="considered").length,b=v.filter(x=>x==="rigid").length,u=v.filter(x=>x==="unbounded").length;q("#pv2-habit-result").textContent="Počet rozhodnutí: "+n+" ze 3. Uváženě: "+c+"; striktně: "+b+"; bez hranic: "+u+". Tyto kategorie popisují připravené reakce, nikoli skóre ctnosti. Jaký důvod by ti pomohl v praxi dlouhodobě vytrvat?";}
habits.forEach(x=>x.addEventListener("change",habit));
const senses=qa(".pv2-sense");
function sense(){const n=senses.filter(x=>x.checked).length;q("#pv2-sense-result").textContent=n===0?"Není zobrazen žádný smyslový kanál. To odpovídá zjednodušené imaginární premise. Ibn Síná tvrdí, že sebeuvědomění zůstává; nákres to nedokazuje.":"Počet zobrazených smyslových kanálů: "+n+". Odeber zbývající označení, aby ses přiblížil zjednodušené imaginární premise.";}
senses.forEach(x=>x.addEventListener("change",sense));
const king=qa(".pv2-king-input");
function kingdom(){const [c,p,s]=king.map(x=>Number(x.value)),delta=(c-p)*3-s*2+4;let vals=[50];for(let i=0;i<4;i++)vals.push(Math.max(0,Math.min(100,vals.at(-1)+delta)));for(const [id,v] of [["#pv2-coop-value",c],["#pv2-priv-value",p],["#pv2-pressure-value",s]])q(id).textContent=String(v);q("#pv2-king-result").textContent="Změna za kolo: "+delta+". "+vals.map((v,i)=>(i?"Kolo "+i:"Začátek")+": "+v).join("; ")+". Pouze fiktivní model.";qa("#pv2-king-bars li").forEach((x,i)=>{x.querySelector("meter").value=vals[i];x.querySelector("meter").textContent=String(vals[i]);x.lastElementChild.textContent=String(vals[i]);});}
king.forEach(x=>x.addEventListener("input",kingdom));if(king.length)kingdom();
const studio=qa(".pv2-studio"),prereq=["formální svolení","přístup ke dveřím a vybavení","využitelný čas","přístupné pracoviště"];
function freedom(){const missing=studio.flatMap((x,i)=>x.checked?[]:[prereq[i]]);q("#pv2-studio-result").textContent=missing.length?"Chybí: "+missing.join(", ")+". V tomto zjednodušeném scénáři příležitost ještě nelze využít.":"Všechny čtyři fiktivní podmínky jsou nyní splněny. Umělkyně má možnost tvořit, nikoli povinnost. Zvaž skutečné bariéry a poraď se s dotčenými lidmi.";}
studio.forEach(x=>x.addEventListener("change",freedom));
const gallery=q("#pv2-gallery-select"),g={record:"Fotografie může odkazovat ke skutečnému okamžiku; ověř datum, zdroj a úpravy. Stále jde o jediný pohled, nikoli celé zvíře.",portrait:"Zřetelně označený idealizovaný portrét je umělecké dílo, sám o sobě však není důkazem určité události. Jeho obliba může utvářet očekávání.",icon:"Ilustrovaný maskot je zobrazení navržené pro snadné rozpoznání. Nemusí být fotografický, aby ovlivňoval vnímání originálu.",event:"Syntetické zobrazení neexistující události nemůže být jejím důkazem. Rozlišuj původ média od filozofické otázky očekávání."};
if(gallery)gallery.addEventListener("change",()=>q("#pv2-gallery-result").textContent=g[gallery.value]??"Vyber popsanou položku galerie.");
})();
