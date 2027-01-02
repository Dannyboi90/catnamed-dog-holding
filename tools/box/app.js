import {flight} from './flight.js'
import {postcard,fx,idea,burst,renderStroke as stroke,touches} from './studio.js'
import {createWorld,defaults,validWorld} from './world.js'
const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)],on=(id,fn)=>$(id).onclick=fn,show=(id,b)=>$(id).hidden=!b,txt=(id,v)=>$(id).textContent=v
const num=i=>String(i+1).padStart(2,'0'),hex=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join(''),rgb=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16))
const [L,R,G,P,H,B,V,F,,,names]=window.BOX_TEXT
const english=document.documentElement.lang==='en-US'
const languages=$('languages')
const route=(s,lang=languages.value)=>(lang==='en'?'/':'/'+lang+'/')+(s==='world'?'build-with-dog/':'paint-with-dog/')+(s==='paint'?'#paint':'')
const altReading=(new URL(location.href).searchParams.get('reading')||'').toLowerCase()
const view=()=>location.pathname.replace(/index\.html$/,'').endsWith('/build-with-dog/')?'world':location.hash==='#paint'?'paint':'home'
const original=view()
if(altReading&&altReading!==languages.value&&[...languages.options].some(o=>o.value===altReading))location.replace(route(original,altReading))
languages.onchange=()=>location.assign(route(section))
addEventListener('pageshow',()=>{languages.value=document.documentElement.dataset.locale})
function openRoute(){let dest=view();if(dest==='world')build();else if(dest==='paint')paint(state.last);else home()}
addEventListener('popstate',openRoute)
const sayings=window.BOX_TEXT[11]
const W=176,A=880,KEY='catnamed.dog:box:1',blank=i=>({fills:Array(plates[i].parts.length).fill(null),lines:[]})
let state={edition:1,books:plates.map((_,i)=>blank(i)),worlds:defaults(),last:0,world:0,hung:24}
let colorOK=v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v)
function check(v){
 if(v?.edition!==1||!Number.isInteger(v.last)||!plates[v.last]||!Number.isInteger(v.hung)||!plates[v.hung]||!Array.isArray(v.books)||v.books.length!==25||!validWorld(v))return false
 return v.books.every((b,i)=>Array.isArray(b.fills)&&b.fills.length===plates[i].parts.length&&b.fills.every(x=>x===null||x===1||colorOK(x))&&Array.isArray(b.lines)&&b.lines.every(l=>(l.kind===undefined||Number.isInteger(l.kind)&&l.kind>=0&&l.kind<=5)&&colorOK(l.color)&&Number.isInteger(l.region)&&l.region>=-1&&l.region<b.fills.length&&Number.isInteger(l.size)&&l.size>0&&l.size<=100&&Array.isArray(l.xy)&&l.xy.length>=2&&l.xy.length%2===0&&l.xy.every(p=>Number.isInteger(p)&&p>=0&&p<A)))
}
let timer
function say(s){txt('message',s);clearTimeout(timer);timer=setTimeout(()=>txt('message',''),3200)}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));txt('storage',F[3])}catch{txt('storage',F[4])}}
try{const raw=localStorage.getItem(KEY);if(raw){let v=JSON.parse(raw);if(check(v))state=v}}catch{txt('storage',F[4])}
function ask(title,body,fn,yes=F[7]){txt('dTitle',title);$('dBody').innerHTML='<p>'+body+'</p>';txt('yes',yes);show('no',!!fn);$('dialog').showModal();on('yes',()=>{$('dialog').close();fn?.()});on('no',()=>$('dialog').close())}
function save(name,blob){if(!blob)return say(R[12]);let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
on('download',()=>save('Dogs-Box.json',new Blob([JSON.stringify(state)],{type:'application/json'})))
on('upload',()=>$('import').click())
$('import').onchange=async e=>{let f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>15000000)throw 0;let n=JSON.parse(await f.text());if(!check(n))throw 0;ask(F[1],F[5],()=>{state=n;persist();history.length=0;future.length=0;world?.reload();home();say(F[1]+' ✓')},F[1])}catch{say(F[6])}}
on('help',()=>ask(F[2],(english?'<b>'+L[1]+'</b><br>Select a pot, then a matching number. Use Find a section for tiny areas. The arrow keys on the canvas move between sections. Enter fills the selected one. Free color changes a whole section. Brush adds detail. Eraser removes a fill, or a brush stroke in Brush mode.<br><br><b>'+L[2]+'</b><br>Drag the view. Tap a square to place the selected piece. Stack building blocks, then put a roof or prop on top. Move Dog and Daniel by placing them again. Start a visit to play. Turn off motion with Pause.<br><br><b>Your work</b><br>Keep a backup before changing browsers. This edition stores your work here and has no account or upload service.<br><br>Story and characters by Daniel Nader. Illustrations by OpenAI and Magnific from the catnamed.dog art direction. Sound effects by ElevenLabs via Magnific. Three.js (MIT), Fraunces and Inter (OFL). Paint with Dog features two versions of The Box That Grew a Sail. The World as Dog Sees It has its own original Suno collection. Open Music to choose a track. Each track repeats until you pause it or select No music. Your choices and volume stay in this browser. Local audio files stay in the current tab. ':['<b>'+L[1]+'</b>',H[0],H[1],H[2],H[3],H[5],H[4],'<br><b>'+L[2]+'</b>',V[0],V[2],V[3],V[11],V[1],V[6],'<br>'+F[4],R[11],'<br>Daniel Nader · OpenAI · Suno · Magnific · ElevenLabs'].join('<br>'))+'<br><br><a href="/box/NOTICES.txt" target="_blank" rel="noopener">Three.js (MIT) · Fraunces / Inter (OFL)</a>',null,R[1]))
const Wd=window.BOX_TEXT[13]
const player=$('player'),radioKey='catnamed.dog:box:radio:1',choices=all('#tunes input')
const favorites=[-1,-1]
let collection=-1,tune=-1,local=null,playRequest=0,volume=.52
const radioChoice=i=>choices.find(el=>Number(el.value)===i)
try{
 const saved=JSON.parse(localStorage.getItem(radioKey))
 if([0,1].includes(saved?.tune))favorites[0]=saved.tune
 if(Number.isInteger(saved?.build)&&saved.build>=0&&saved.build<songs.length-2)favorites[1]=saved.build
 if(typeof saved?.volume==='number'&&saved.volume>=0&&saved.volume<=1)volume=saved.volume
}catch{}
function rememberTune(){
 try{localStorage.setItem(radioKey,JSON.stringify({tune:favorites[0],build:favorites[1],volume}))}catch{}
}
function panel(v,focus=false){
 show('musicPanel',v);$('music').setAttribute('aria-expanded',String(v))
 if(focus)(v?radioChoice(tune):$('music')).focus({preventScroll:true})
 if(v&&tune>=0)radioChoice(tune).closest('label').scrollIntoView({block:'nearest'})
}
on('music',()=>panel($('musicPanel').hidden,true))
on('mute',()=>panel(false,true))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('musicPanel').hidden)panel(false,true)})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#musicPanel,#music'))panel(false)})
document.addEventListener('focusin',e=>{if(!e.target.closest('#musicPanel,#music'))panel(false)})
function label(){return tune===-1?R[13]:tune===-2?R[5]:songs[collection*2+tune].name}
function syncRadio(){
 const playing=tune!==-1&&!player.paused
 txt('music','♫ '+(playing?R[9]:R[0]))
 txt('toggleSong',playing?R[7]:R[6])
 txt('musicText',tune===-1?R[13]:(playing?R[9]:R[10])+' · '+label())
 $('music').title=$('musicText').textContent
 show('playRow',tune!==-1)
 show('volumeRow',tune!==-1)
 show('musicHelp',tune!==-1)
}
function play(){
 if(tune===-1)return
 const id=++playRequest
 if(!player.hasAttribute('src'))player.src=tune===-2?local:songs[collection*2+tune].src
 player.play().catch(()=>{if(playRequest===id){syncRadio();txt('musicText',R[12])}})
}
function selectTune(i,playNow,savePreference=true){
 if(i===-2&&!local)return
 ++playRequest
 player.pause()
 if(player.hasAttribute('src')){player.removeAttribute('src');player.load()}
 tune=i;radioChoice(i).checked=true
 if(savePreference&&i!==-2){favorites[collection]=i;rememberTune()}
 syncRadio()
 if(playNow&&tune!==-1)play()
}
function musicFor(section){
 const next=section==='world'?1:0
 if(collection===next)return
 const playing=!player.paused
 collection=next
 txt('album',collection?L[2]:'The Box That Grew a Sail')
 $('album').lang=collection?document.documentElement.lang:'en-US'
 for(let i=0;i<songs.length-2;i++){
  const row=radioChoice(i).closest('label')
  row.hidden=!collection&&i>=2
  radioChoice(i).disabled=row.hidden
  if(row.hidden)continue
  const track=songs[collection*2+i]
  row.querySelector('img').src=plates[track.cover].src
  row.querySelector('b').textContent=track.name
  row.querySelector('small').textContent=R[track.caption]
  row.lastElementChild.textContent=track.time
 }
 // A visitor's own local file follows them without being uploaded or saved.
 $('radioList').scrollTop=0
 if(tune!==-2)selectTune(favorites[collection],playing,false)
}
choices.forEach(input=>input.onchange=()=>{if(input.checked)selectTune(Number(input.value),true)})
on('toggleSong',()=>{if(player.paused)play();else{++playRequest;player.pause()}})
player.onplay=player.onpause=player.onplaying=syncRadio
player.onerror=()=>{if(player.hasAttribute('src')){syncRadio();txt('musicText',R[12])}}
function adjustVolume(){
 const amount=Math.round(volume*100)
 $('songVolume').value=amount
 txt('volumeValue',amount+'%')
 try{player.volume=volume}catch{}
}
$('songVolume').oninput=e=>{volume=Number(e.target.value)/100;adjustVolume();rememberTune()}
adjustVolume()
on('loadSong',()=>$('localSound').click())
$('localSound').onchange=e=>{
 let file=e.target.files[0];if(!file)return
 const previous=local;local=URL.createObjectURL(file)
 txt('localTitle',file.name);show('localTune',true);selectTune(-2,true)
 if(previous)URL.revokeObjectURL(previous)
 e.target.value=''
}
let world,section='home',index=state.last,mode=0,pot=0,color='#3154be',erase=false,sample=false,peek=false,nums=true,zoom=1,selected=-1,drag=null,renderToken=0,history=[],future=[]
const current=()=>state.books[index],plate=()=>plates[index],done=b=>b.fills.filter(Boolean).length
$('cover').src=plates[24].src
for(let j=0;j<68;j++){let s=document.createElement('span');s.style.cssText='left:'+((j*211.37)%99)+'%;top:'+((j*43.17)%99)+'%;font-size:'+(j%5===0?13:6)+'px;opacity:'+(.19+.1*(j%6));s.textContent=j%5?'•':'✦';$('stars').append(s)}
function gallery(){
 let f=$('filter').selectedIndex,g=$('gallery');g.replaceChildren()
 plates.forEach((p,i)=>{
 let b=state.books[i],q=done(b),n=b.fills.length
 if(f&&!(f===6?(q||b.lines.length):f===7?q===n:Math.floor(i/6)+1===f))return
 let el=document.createElement('button');el.className='plate';el.innerHTML='<img alt="" loading="lazy"><span class="num">'+num(i)+'</span><b>'+names[i]+'</b><small>'+(q===n?G[8]+' ✓':G[10]+' · '+q+' / '+n)+'</small>';el.firstChild.src=p.src;el.onclick=()=>paint(i);g.append(el)
 });if(!g.children.length)g.textContent='0 · '+G[1]+' ↑'
}
$('filter').onchange=gallery
function page(s){if(drag?.xy)endMark();drag=null;section=s;musicFor(s);if(view()!==s)window.history.pushState({},'',route(s));document.title=L[s==='world'?2:1]+' | catnamed.dog';for(let v of ['home','paint','world']){show(v,s===v);$(v+'Nav').setAttribute('aria-current',s===v?'page':'false')}if(s!=='world')world?.stop();window.scrollTo(0,0)}
function home(shelf=false){page('home');gallery();if(shelf)$('shelf').scrollIntoView()}
on('homeNav',()=>home())
on('all',()=>{$('filter').selectedIndex=0;home(true)})
on('prev',()=>paint((index+24)%25));on('next',()=>paint((index+1)%25))
for(let id of ['paintNav','openPaint','toEasel'])on(id,()=>paint(state.last))
for(let id of ['worldNav','openWorld'])on(id,()=>build())
on('newArt',()=>home(true))
on('hang',()=>{state.hung=index;state.worlds[state.world].painting=index;persist();build(true)})
function build(hang=false){page('world');flight(()=>startWorldAfterStory(hang))}
function startWorldAfterStory(hang){try{
 if(!world)world=createWorld({get:()=>state,fx,persist,save,ask,say,makeArt:async i=>{let d=await prepare(i);return draw(d,state.books[i],false,false,false)},names})
 world.start(hang)
}catch(e){console.error(e);txt('worldHint','WebGL 2 · '+R[12]);say('3D · '+R[12])}}
const makeCanvas=(w=A)=>{let c=document.createElement('canvas');c.width=c.height=w;return c}
let blend
function blendColor(){let a=rgb($('mixA').value),b=rgb($('mixB').value),f=+$('amount').value/100;blend=hex(a.map((v,i)=>Math.round(v*(1-f)+b[i]*f)));$('result').style.background=blend}
for(let k of ['mixA','mixB','amount'])$(k).oninput=blendColor
on('baseMix',()=>{$('mixA').value=color;blendColor()})
on('takeMix',()=>{color=$('mixer').value=blend;erase=sample=peek=false;refresh()});blendColor()
const canvas=$('art'),ctx=canvas.getContext('2d',{willReadFrequently:true})
let data=null
async function prepare(i){
 let p=plates[i],image=new Image();image.src=p.src;await image.decode()
 let src=makeCanvas(),g=src.getContext('2d',{willReadFrequently:true});g.drawImage(image,0,0,A,A)
 let rgba=g.getImageData(0,0,A,A).data,map=new Uint8Array(W*W),s=atob(p.runs),head=0
 for(let k=0;k<s.length;k+=2){let n=s.charCodeAt(k+1);map.fill(s.charCodeAt(k),head,head+n);head+=n}
 let paths=p.parts.map(()=>new Path2D())
 for(let y=0;y<W;y++)for(let x=0;x<W;){let r=map[x+y*W],x2=x+1;while(x2<W&&map[x2+y*W]===r)x2++;paths[r].rect(x*5,y*5,(x2-x)*5,5);x=x2}
 let luminance=new Uint8Array(A*A)
 for(let j=0;j<luminance.length;j++)luminance[j]=(rgba[j*4]*3+rgba[j*4+1]*6+rgba[j*4+2])/10
 let paper=makeCanvas(),c=paper.getContext('2d'),a=c.createImageData(A,A)
 for(let y=0;y<A;y++)for(let x=0;x<A;x++){
  let j=x+y*A,t=j*4,b=(x/5|0)+(y/5|0)*W
  let e=(x>2&&y>2?Math.abs(luminance[j]-luminance[j-3])+Math.abs(luminance[j]-luminance[j-A*3]):0)
  let border=x%5===0&&x&&map[b]!==map[b-1]||y%5===0&&y&&map[b]!==map[b-W]
  let shade=border?107:Math.min(148,Math.max(0,e-4)*.95+(255-luminance[j])*.145)
  a.data[t]=255-shade;a.data[t+1]=252-shade;a.data[t+2]=244-shade*.85;a.data[t+3]=255
 }
 c.putImageData(a,0,0);return {map,p,src,rgba,paths,paper,luminance}
}

function draw(d,b,labels,mark,preview,target=makeCanvas()){
 const {paths,p,map,src,rgba,paper,luminance}=d,g=target.getContext('2d',{willReadFrequently:true})
 if(preview){g.drawImage(src,0,0);return target}
 g.drawImage(paper,0,0)
 const out=g.getImageData(0,0,A,A),pix=out.data,colors=b.fills.map((v,i)=>{if(!v||v===1)return v;let c=rgb(v),r=p.parts[i];return [...c,(r[3]*3+r[4]*6+r[5])/10]})
 for(let y=0,j=0;y<A;y++)for(let x=0;x<A;x++,j++){
   let id=map[(x/5|0)+(y/5|0)*W],v=colors[id],t=j*4
   if(!v)continue
   if(v===1){pix[t]=rgba[t];pix[t+1]=rgba[t+1];pix[t+2]=rgba[t+2]}
   else {let l=luminance[j]-v[3];for(let k=0;k<3;k++)pix[t+k]=v[k]+l*.83}
 }
 g.putImageData(out,0,0)
 if(mark&&!erase&&!sample&&mode===0){g.fillStyle='#e9a73442';p.parts.forEach(([n],i)=>{if(n===pot&&!b.fills[i])g.fill(paths[i])})}
 b.lines.forEach(l=>stroke(g,d,l))
 if(labels||mark){
  g.textAlign='center';g.textBaseline='middle';g.font='bold 19px Inter, sans-serif'
  p.parts.forEach(([n,x,y],i)=>{
   if(i!==selected&&(!labels||b.fills[i]))return
   let current=i===selected,lit=mark&&mode===0&&n===pot
   g.beginPath();g.arc(x*5+2,y*5+2,current?20:15,0,Math.PI*2)
   g.fillStyle=current?'#3154be':lit?'#f6c462':'#fffdf1ee';g.fill();g.lineWidth=current?4:1;g.strokeStyle=current?'#fff':'#69597370';g.stroke();g.fillStyle=current?'white':'#24142e';g.fillText(n+1,x*5+2,y*5+3)
  })
 }
 return target
}
function redraw(){if(!data)return;draw(data,current(),nums,true,peek,canvas)}
function remain(n){return plate().parts.filter(([v],i)=>v===n&&!current().fills[i]).length}
function nextPot(){let candidate=plate().palette.findIndex((_,n)=>remain(n));if(candidate>=0)pot=candidate}
function refresh(){
 let b=current(),n=done(b),total=b.fills.length
 txt('count',n+' / '+total);show('progress',mode!==2);show('count',mode!==2);$('progress').max=total;$('progress').value=n
 txt('picked',peek?G[17]:erase?P[13]:sample?P[4]:mode?color.toUpperCase():P[17]+' '+(pot+1)+' / 14')
 txt('paintHint',peek?G[17]+' · '+P[10]:erase?H[3]:sample?H[9]:n===total?G[8]+' ✓ · '+P[15]+' / '+G[13]:mode===0?H[0]+' ('+(pot+1)+' × '+remain(pot)+')':H[mode])
 $('undo').disabled=!history.length;$('redo').disabled=!future.length
 $('match').disabled=!remain(pot);show('match',mode===0);show('hint',mode!==2);show('custom',mode!==0);show('brushTools',mode===2)
 $('paper').classList.toggle('draw',mode===2&&!peek);$('erase').classList.toggle('active',erase);$('pick').classList.toggle('active',sample);$('peek').classList.toggle('active',peek);$('numbers').classList.toggle('active',nums)
 all('#modes button').forEach((b,i)=>b.classList.toggle('active',i===mode))
 all('#pots button').forEach((b,i)=>{b.setAttribute('aria-pressed',!erase&&!sample&&(mode?color===b.dataset.hex:pot===i));if(!mode)b.classList.toggle('done',!remain(i))})
 showTip();redraw()
}
function makePots(){
 let g=$('pots');g.replaceChildren();g.classList.toggle('free',mode!==0)
 const free=['#fffdf5','#ede4d2','#e0bf94','#aa7d55','#704231','#43231a','#282235','#10101a']
 for(let j=0;j<5;j++)for(let k=0;k<16;k++){
   let h=(k*22.5+350)%360,c=makeCanvas(1).getContext('2d');c.fillStyle='hsl('+h+', '+(j===4?52:73)+'%, '+[87,70,53,37,22][j]+'%)';free.push(c.fillStyle)
 }
 let list=mode?free:plate().palette.map(hex)
 list.forEach((v,i)=>{let b=document.createElement('button');b.style.background=v;b.dataset.hex=v;b.style.color=rgb(v).reduce((s,u,k)=>s+u*[.3,.6,.1][k],0)>149?'#23142f':'#fff'
 if(!mode)b.textContent=i+1;b.title=mode?v:P[17]+' '+(i+1)+' · '+v;b.setAttribute('aria-label',b.title)
 b.onclick=()=>{erase=peek=sample=false;selected=-1;if(mode)color=$('mixer').value=v;else pot=i;fx('dab');refresh()};g.append(b)})
}
function resizeArt(z=zoom){zoom=Math.max(1,Math.min(3,z));let box=$('paper');canvas.style.width=Math.round(Math.min(box.clientWidth,parseFloat(getComputedStyle(box).maxHeight))*zoom)+'px';txt('zoom',Math.round(zoom*100)+'%')}
async function paint(i){
 page('paint');index=state.last=i;persist();let ticket=++renderToken;data=null;selected=-1;drag=null;history=[];future=[];peek=sample=erase=false;mode=pot=0;nums=true;nextPot();inspire(0)
 txt('title',names[i]);txt('chapter',G[9]+' '+num(i)+' / 25');show('sail',i===0);txt('note',sayings[i]);makePots();resizeArt(1);ctx.clearRect(0,0,A,A);refresh()
 let d=await prepare(i);if(ticket!==renderToken)return;data=d;refresh()
}
window.addEventListener('resize',()=>{if(section==='paint')resizeArt()})
function record(){history.push(JSON.stringify(current()));if(history.length>40)history.shift();future=[];peek=false;selected=-1}
function changed(){if(!mode&&!remain(pot))nextPot();persist();refresh()}
function travel(from,to){if(!from.length)return;to.push(JSON.stringify(current()));state.books[index]=JSON.parse(from.pop());selected=-1;peek=false;changed()}
on('backArt',()=>$('paper').scrollIntoView({block:'center'}))
on('sail',()=>{mode=1;nums=peek=sample=erase=false;selected=plate().cloth;makePots();refresh();$('paper').scrollIntoView({block:'center'});txt('paintHint',H[4])})
on('undo',()=>travel(history,future));on('redo',()=>travel(future,history))
on('clear',()=>ask(H[6],H[8],()=>{record();state.books[index]=blank(index);pot=0;changed()},P[16]))
on('paintCard',async()=>{
 if(!data)return
 try{
  const d=await postcard(draw(data,current(),false,false,false),'paint',names[index])
  d.toBlob(b=>save('Dog-Postcard.png',b));fx('paper')
 }catch{say(R[12])}
})
on('saveArt',()=>{if(data)draw(data,current(),false,false,false).toBlob(b=>save('Dog-'+num(index)+'.png',b))})
on('match',()=>{record();fx('dab');burst(canvas);plate().parts.forEach(([v],i)=>{if(v===pot&&!current().fills[i])current().fills[i]=1});changed();if(done(current())===current().fills.length)celebrate()})
on('hint',()=>{let i=plate().parts.findIndex(([n],i)=>!current().fills[i]&&(mode||n===pot));if(i<0)return say(H[7]);selected=i;peek=erase=sample=false;refresh();let [,x,y]=plate().parts[i];$('paper').scrollTo(canvas.clientWidth*x/W-$('paper').clientWidth/2,canvas.clientHeight*y/W-$('paper').clientHeight/2);canvas.focus({preventScroll:true});txt('paintHint',G[10]+' · '+(i+1)+' · '+H[5])})
on('numbers',()=>{nums=!nums;selected=-1;refresh()});on('peek',()=>{peek=!peek;refresh()})
on('more',()=>resizeArt(zoom+.5));on('less',()=>resizeArt(zoom-.5));on('zoom',()=>resizeArt(1))
on('erase',()=>{erase=!erase;sample=peek=false;refresh()});on('pick',()=>{sample=!sample;peek=erase=false;refresh()})
$('mixer').oninput=e=>{color=e.target.value;peek=sample=erase=false;refresh()}
all('#modes button').forEach((b,i)=>b.onclick=()=>{mode=i;erase=sample=peek=false;selected=-1;nums=i===0;makePots();refresh()})
function fill(id){
 if(peek||!data)return
 let n=plate().parts[id][0]
 if(!mode&&pot!==n&&!erase){selected=id;refresh();txt('paintHint',P[17]+' '+(n+1)+' / '+P[1]);return}
 let v=erase?null:mode?color:1;if(v===current().fills[id])return;record();current().fills[id]=v;changed();fx(erase?'paper':'dab');if(!erase){const [,x,y]=plate().parts[id];burst(canvas,x/W,y/W,hex(plate().palette[n]));if(done(current())===current().fills.length)celebrate()}
}
canvas.onkeydown=e=>{if(!data)return;if(e.key.startsWith('Arrow')){e.preventDefault();selected=(selected+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+plate().parts.length)%plate().parts.length;refresh();txt('paintHint',G[10]+' '+(selected+1)+' · '+P[17]+' '+(plate().parts[selected][0]+1)+' · Enter')}else if(e.key==='Enter'&&selected>=0){if(mode===2){const [,x,y]=plate().parts[selected];const id=selected;beginMark(x*5+2,y*5+2,id);endMark();selected=-1;redraw()}else fill(selected)}}
function point(e){let r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top].map(v=>Math.min(A-1,Math.max(0,Math.floor(v*A/r.width))))}
let tip=0,offer=0,live={},completeIdea=false
const brushName=n=>Wd[n===5?17:n+2]
const suggestions=[5,3,4,1,2,0],sizes=[23,78,70,74,58,95],paints=['#904073','#408bd1','#ec6951','#3154be','#e59535','#3154be']
const promptPaint=idea(document.querySelector('#paint .frame'),'paint',()=>{
 if(completeIdea)inspire(offer+1)
 const i=suggestions[offer]
 document.querySelector('#modes [data-mode="2"]').click()
 color=$('mixer').value=paints[i];$('clip').checked=false
 changeTip(i);$('paper').scrollIntoView({block:'center'})
},()=>{inspire(offer+1);fx('paper')})
function inspire(i,won=false){
 offer=i%suggestions.length;completeIdea=won
 const name=brushName(suggestions[offer])
 promptPaint((won?'✓ ':'')+Wd[0]+' · '+name,won?Wd[1]:Wd[7]+' ↗',won)
}
function celebrate(){
 burst(canvas,.24,.38);burst(canvas,.73,.33)
 say(G[8]+' · '+V[9]);fx('paw')
}
function showTip(){
 all('#tips button').forEach((b,i)=>b.setAttribute('aria-pressed',String(tip===i)))
 show('pots',mode!==2||tip!==5);show('custom',mode!==2||tip!==5)
 const hint=mode===2&&!erase&&!sample&&!peek
 if(hint)txt('picked',brushName(tip)+(tip===5?'':' · '+String.fromCharCode(8294)+color.toUpperCase()+String.fromCharCode(8297)))
 if(hint)txt('paintHint',H[2]+' · '+$('size').value+' px')
}
function changeTip(i){
 if(i===5)$('clip').checked=false
 tip=i;$('size').value=sizes[i];erase=peek=sample=false;selected=-1;refresh()
}
$('size').oninput=showTip
for(let i=0;i<6;i++){
 const b=document.createElement('button'),mark=document.createElement('canvas')
 b.type='button';b.title=brushName(i);b.setAttribute('aria-label',b.title);mark.width=104;mark.height=80
 const curve=[16,55,36,30,55,40,86,21]
 stroke(mark.getContext('2d'),null,{region:-1,size:[14,30,34,64,66,29][i],kind:i,xy:i===3||i===4?[52,40]:curve,color:['#62265a','#245cd6','#c73725','#84432e','#b16a0d','#a585e1'][i]})
 b.append(mark);b.onclick=()=>changeTip(i);$('tips').append(b)
}
function beginMark(x,y,id){
 if(erase){
   const lines=current().lines
   for(let n=lines.length-1;n>=0;n--){
     const l=lines[n]
     if((l.region===-1||l.region===id)&&touches(l,x,y)){
       record();lines.splice(n,1);fx('paper');changed();return
     }
   }
   return
 }
 record();live={}
 drag={kind:tip,color,region:$('clip').checked?id:-1,size:+$('size').value,xy:[x,y]}
 current().lines.push(drag);stroke(ctx,data,drag,live)
 fx(['swish','swish','spray','dab','twirl','swish'][tip])
}
function endMark(){
 const l=drag;drag=null
 if(!l?.xy)return
 if(!completeIdea&&suggestions[offer]===l.kind){
   inspire(offer,true)
   burst(canvas,l.xy.at(-2)/A,l.xy.at(-1)/A,l.color)
 }
 // The live stamps use the same placement and clipping as replay.
 persist();$('undo').disabled=false;$('redo').disabled=true
}

canvas.onpointerdown=e=>{
 if(!data||peek||!e.isPrimary||e.button!==0||drag)return
 let [x,y]=point(e),id=data.map[(x/5|0)+W*(y/5|0)]
 if(nums&&!sample&&mode!==2){
 let nearest=16;plate().parts.forEach(([,u,v],i)=>{if(!current().fills[i]){let dist=Math.hypot(u*5+2-x,v*5+2-y);if(dist<nearest){id=i;nearest=dist}}})
 }
 if(selected>=0){let [,u,v]=plate().parts[selected];if(Math.hypot(u*5-x,v*5-y)<20)id=selected}
 if(sample){sample=false;color=$('mixer').value=hex([...ctx.getImageData(x,y,1,1).data.slice(0,3)]);refresh();return}
 if(mode!==2){drag={id,x,y};return}
 canvas.setPointerCapture(e.pointerId);beginMark(x,y,id)
}
canvas.onpointermove=e=>{
 if(!drag?.xy||!e.isPrimary)return
 const events=e.getCoalescedEvents?.()
 for(const a of events?.length?events:[e]){
  const [x,y]=point(a)
  if(Math.hypot(x-drag.xy.at(-2),y-drag.xy.at(-1))>=1.5)drag.xy.push(x,y)
 }
 stroke(ctx,data,drag,live)
}
canvas.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 if(drag.xy){canvas.onpointermove(e);endMark()}
 else {const d=drag;drag=null;const [x,y]=point(e);if(Math.hypot(d.x-x,d.y-y)<24)fill(d.id)}
}
canvas.onpointercancel=()=>{if(drag?.xy)endMark();else drag=null}
canvas.onlostpointercapture=()=>{if(drag?.xy)endMark()}

openRoute()
