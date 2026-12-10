"use strict";
(function(){
  const limit=64;
  function budget({history,memo,saved,load}){
    const lines={rules:16,request:12,history:history?10:0,memo:memo?18:0,savedNote:saved&&load?8:0,reply:12};
    const total=Object.values(lines).reduce((a,b)=>a+b,0);
    return {lines,total,over:total>limit};
  }
  if(typeof module!=="undefined")module.exports={budget,limit};
  if(typeof document==="undefined")return;
  const by=id=>document.getElementById("desk-"+id);
  const history=by("history"),memo=by("memo"),save=by("save"),load=by("load"),fresh=by("fresh");
  if(!history)return;
  const drawer=by("drawer"),status=by("status"),meter=by("meter"),ledger=by("ledger"),words=window.DOG_UI.desk;
  const formatter=new Intl.NumberFormat(document.documentElement.lang);
  const number=n=>formatter.format(n);
  function render(){
    load.disabled=!save.checked;
    if(load.disabled)load.checked=false;
    const {lines,total,over}=budget({history:history.checked,memo:memo.checked,saved:save.checked,load:load.checked});
    const memory=words[!save.checked?"empty":load.checked?"used":"filed"];
    if(drawer.textContent!==memory)drawer.textContent=memory;
    status.textContent=words[over?"tooMuch":"fits"].replace("{total}",number(total));
    status.dataset.over=String(over);
    meter.value=Math.min(total,limit);
    const rows=Object.entries(lines).map(([k,n])=>{
      const row=document.createElement("div"),term=document.createElement("dt"),value=document.createElement("dd");
      term.textContent=words[k];value.textContent=number(n);row.append(term,value);return row;
    });
    ledger.replaceChildren(...rows);
  }
  for(const el of [history,memo,save,load])el.addEventListener("change",render);
  fresh.addEventListener("click",()=>{history.checked=false;memo.checked=false;load.checked=false;render();});
  render();
})();
