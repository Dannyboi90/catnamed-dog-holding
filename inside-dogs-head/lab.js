"use strict";
const data=window.DOG_CORPUS;
const ui=Object.fromEntries(["scene","locale","tokens","scene-note","cards","token-note","en-var","ar-var","atlas-cards"].map(id=>[id,document.getElementById(id)]));
const entries=Object.entries(data.langs);
const words=window.DOG_UI;
const t=(key,params={})=>words[key].replace(/\{(count|scene|language)\}/g,(_m,k)=>params[k]??"");
const url=new URLSearchParams(globalThis.location?.search||"");
const uiLanguage=document.documentElement?.lang||"en";
const localLanguage=code=>typeof Intl.DisplayNames==="function"?new Intl.DisplayNames([uiLanguage],{type:"language"}).of(code):data.langs[code][0];
const variant=(key,options,defaultValue)=>options.some(([id])=>id===url.get(key))?url.get(key):defaultValue;
function fill(select, list, value){
  for(const [id,name] of list) select.add(new Option(name,id));
  select.value=value;
}
const sceneTitle=s=>s.extra?words.extras[s.id].name:t("scene_"+s.id);
const sceneNote=s=>s.extra?words.extras[s.id].note:t("sceneNote_"+s.id);
const sceneOptions=data.scenes.map(s=>[s.id,sceneTitle(s)]);
const compareOptions=entries.slice(2).map(([id,[label]])=>[id,label]);
const enOptions=data.enRegions.map(([id])=>[id,t("enName_"+id)]);
const arOptions=data.arRegions.map(([id])=>[id,t("arName_"+id)]);
fill(ui.scene,sceneOptions,variant("scene",sceneOptions,"chair"));
fill(ui.locale,compareOptions,variant("compare",compareOptions,"es-ES"));
fill(ui["en-var"],enOptions,variant("en",enOptions,"south"));
fill(ui["ar-var"],arOptions,variant("ar",arOptions,"qasim"));
ui.tokens.checked=url.get("tokens")==="1";
function node(tag, cls, text){
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(text!==undefined)el.textContent=text;
  return el;
}
const evidence=window.DOG_EVIDENCE;
const atlasArabic={
 najd:["wish","madar"],qasim:["qassim","wish"],hijaz:["madar"],east:["map"],south:["jaz"],north:["map"],
 kuwait:[],iraq:["madar"],cairo:["possess","madar"],levant:["madar"],tunis:["possess","madar"],morocco:["dyal","madar"],msa:["madar"]
};
const atlasEnglish={us:[],south:["yall"],uk:["british"],ire:["irish"],aus:["accent"],sg:["sg"],sound:["accent"]};
const adaptation={chair:{"es-ES":["spanish"],"hi-IN":["hindi"],"ur-PK":["urdu"]},dinner:{"hi-IN":["wordorder"],"ur-PK":["wordorder"]},outfit:{"fr-FR":["french"],"cs-CZ":["czech"],"hi-IN":["hindi"],"ur-PK":["urdu"]}};
function sources(wrap, keys, flag, fallback=t("fallback")){
 const box=node("div","evidence");
 const menu=node("details");
 menu.append(node("summary",null,t("why")));
 menu.append(node("p","flag",flag));
 for(const k of keys){
  const [,url]=evidence[k];
  const a=node("a",null,t("refName_"+k));
  a.href=url;
  const para=node("p",null);
  para.append(a,document.createTextNode(" "+t("refNote_"+k)));
  menu.append(para);
 }
 if(!keys.length)menu.append(node("p",null,fallback));
 box.append(menu);wrap.append(box);
}
function card(title,tag,text,description,tokens){
  const [_,dir]=data.langs[tag];
  const wrap=node("article","card");
  wrap.append(node("h3","card-label",title));
  const quote=node("p","quote",text);quote.lang=tag;quote.dir=dir;wrap.append(quote);
  if(description)wrap.append(node("p","description",description));
  if(ui.tokens.checked){
    const block=node("div","token-block");
    block.append(node("p","token-title",t("tokenCount",{count:new Intl.NumberFormat(uiLanguage).format(tokens.length)})));
    const list=node("ol","token-list");
    list.setAttribute("aria-label",t("tokenAria"));list.dir="ltr";
    for(const [id,bytes] of tokens){
      const chip=node("li","token");
      const piece=node("bdi","piece",bytes.replaceAll(" ","·"));piece.lang=tag;
      chip.append(piece,node("span","id",String(id)));list.append(chip);
    }
    block.append(list);wrap.append(block);
  }
  return wrap;
}
function render(){
  const s=data.scenes.find(x=>x.id===ui.scene.value);
  const codes=["en-US","ar-SA",ui.locale.value];
  ui["scene-note"].textContent=sceneNote(s);
  ui.cards.replaceChildren(...codes.map(code=>{
    const idx=entries.findIndex(([id])=>id===code);
    const [line,,pieces]=s.lines[idx];
    const label=code==="ar-SA"?t("arabic"):code==="en-US"?t("english"):data.langs[code][0];
    const result=card(label,code,line,s.extra?null:t("line_"+s.id+"_"+idx),pieces);
    if(idx>1){const l=result.querySelector(".card-label");l.lang=code;l.dir=data.langs[code][1];}
    sources(result,adaptation[s.id]?.[code]||[],t("original"));
    return result;
  }));
  const [,enName,enText,enDesc,enTokens]=data.enRegions.find(x=>x[0]===ui["en-var"].value);
  const [,arName,arLabel,arText,arDesc,arTokens]=data.arRegions.find(x=>x[0]===ui["ar-var"].value);
  const arId=ui["ar-var"].value;
  const enId=ui["en-var"].value;
  const broadAr=["qasim","hijaz","east","south","north","kuwait","iraq","levant"];
  const broadEn=["us","aus","sound"];
  const arCard=card(t("arName_"+arId),"ar-SA",arText,t("arNote_"+arId),arTokens);
  sources(arCard,atlasArabic[arId],broadAr.includes(arId)?t("broadAr"):t("feature"),t("arFallback"));
  arCard.querySelector(".quote").lang=({"kuwait":"ar-KW","iraq":"ar-IQ","cairo":"ar-EG","levant":"ar","tunis":"ar-TN","morocco":"ar-MA","msa":"ar"})[ui["ar-var"].value]||"ar-SA";
  const region=node("p","region",arLabel);region.dir="rtl";region.lang=arCard.querySelector(".quote").lang;arCard.prepend(region);
  const enCard=card(t("enName_"+enId),"en-US",enText,t("enNote_"+enId),enTokens);
  enCard.querySelector(".quote").lang=({uk:"en-GB",ire:"en-IE",aus:"en-AU",sg:"en-SG"})[ui["en-var"].value]||"en-US";
  sources(enCard,atlasEnglish[enId],broadEn.includes(enId)?t("broadEn"):t("feature"));
  ui["atlas-cards"].replaceChildren(enCard,arCard);
  ui["token-note"].hidden=!ui.tokens.checked;
  document.getElementById("update").textContent=t(ui.tokens.checked?"statusTokens":"status",{scene:sceneTitle(s),language:localLanguage(ui.locale.value)});
  updateLinks();
}
function updateLinks(){
 if(!globalThis.location)return;
 const state=new URLSearchParams();
 for(const [key,el,initial] of [["scene",ui.scene,"chair"],["compare",ui.locale,"es-ES"],["en",ui["en-var"],"south"],["ar",ui["ar-var"],"qasim"]]){
    if(el.value!==initial)state.set(key,el.value);
 }
 if(ui.tokens.checked)state.set("tokens","1");
 const chosen=document.querySelector("input[name=context]:checked");
 if(chosen?.value==="chair")state.set("context","chair");
 for(const link of document.querySelectorAll("[data-page-lang]")){
    if(!link.dataset.pageHref)link.dataset.pageHref=link.getAttribute("href");
    const dest=new URL(link.dataset.pageHref,location.href);
    dest.search=state.toString();
    dest.hash=location.hash;
    link.href=dest.href;
 }
}
const readings={rescue:t("rescue"),chair:t("chairContext")};
const radios=document.querySelectorAll("input[name=context]");
const context=url.get("context")==="chair"?"chair":"rescue";
for(const radio of radios){
 radio.checked=radio.value===context;
 radio.addEventListener("change",()=>{document.getElementById("context-read").textContent=readings[radio.value];updateLinks();});
}
document.getElementById("context-read").textContent=readings[context];
for(const el of [ui.scene,ui.locale,ui.tokens,ui["en-var"],ui["ar-var"]]) el.addEventListener("change",render);
globalThis.addEventListener?.("hashchange",updateLinks);
render();
