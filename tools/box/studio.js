// Paint and Build share these controls but keep their own play state.
const $=id=>document.getElementById(id)
const W=window.BOX_TEXT[13], R=window.BOX_TEXT[1]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const sounds=new Map(),playing=new Set()
let enabled=false,last=0
export function fx(name){
 if(!enabled)return
 const now=performance.now()
 if(last&&now-last<64 && name!=='paw')return
 last=now
 const key=name==='purr'?'paw':name
 let audio=sounds.get(key)
 if(!audio){
   audio=new Audio('/box/workshop/'+key+'.mp3')
   sounds.set(key,audio)
   audio.onended=()=>playing.delete(audio)
 }
 if(playing.size>=3&&!playing.has(audio)){
   const oldest=playing.values().next().value
   oldest.pause();playing.delete(oldest)
 }
 if(!audio.paused)audio.pause()
 if(audio.readyState)audio.currentTime=0
 audio.volume=({paw:.40,swish:.21,spray:.16,twirl:.21,wood:.38})[key]||.31
 audio.playbackRate=.96+Math.random()*.13
 playing.add(audio)
 audio.play().catch(()=>playing.delete(audio))
}
function toggle(){
 enabled=!enabled
 if(!enabled){playing.forEach(a=>a.pause());playing.clear()}
 else fx('dab')
 for(const el of document.querySelectorAll('#effects,.soundBtn')){
  el.setAttribute('aria-pressed',String(enabled))
  if(el.id)el.textContent=(enabled?'✓ ':'')+R[8]
  else el.title=R[8]
 }
}
$('effects').onclick=toggle
export function burst(el,x=.5,y=.5,ink='#ffc75c'){
 if(reduced.matches||!el.isConnected||!el.getClientRects().length)return
 const r=el.getBoundingClientRect()
 const layer=document.createElement('div')
 layer.className='dust';layer.setAttribute('aria-hidden','true')
 layer.style.left=(r.left+x*r.width)+'px';layer.style.top=(r.top+y*r.height)+'px'
 document.body.append(layer)
 for(let i=0;i<8;i++){
   const s=document.createElement('i')
   s.style.color=i%3===0?'#fff':i%2?ink:'#ffbd42'
   s.textContent=i%2?'✦':'•'
   const a=i*2.399,dist=26+i*5
   s.style.setProperty('--x',Math.cos(a)*dist+'px')
   s.style.setProperty('--y',Math.sin(a)*dist-19+'px')
   layer.append(s)
 }
 setTimeout(()=>layer.remove(),640)
}
export function idea(parent,kind,act,skip){
 const card=document.createElement('div')
 card.className='idea'
 card.innerHTML='<button class="try"><img alt="" src="/box/workshop/'+kind+'.webp"><span><b></b><small></small></span></button><button class="again"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h3c4 0 7 9 11 9h4m-3-3 3 3-3 3M3 17h3c4 0 7-10 11-10h4m-3-3 3 3-3 3"/></svg></button><button class="soundBtn" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="wave" d="M15 8q4 4 0 8M18 5q7 7 0 14"/><path class="silence" d="M16 10l5 5m0-5-5 5"/></svg></button>'
 parent.prepend(card)
 const [go,next,snd]=card.querySelectorAll('button')
 snd.setAttribute('aria-pressed',String(enabled));snd.title=R[8];next.title=W[1];snd.setAttribute('aria-label',R[8]);next.setAttribute('aria-label',W[1])
 go.onclick=act;next.onclick=skip;snd.onclick=toggle
 return function(title,detail,won=false){
  go.querySelector('b').textContent=title
  go.querySelector('small').textContent=detail
  card.classList.toggle('won',won)
 }
}
// Each stamp depends only on the saved stroke and its index, so a reload,
// a printed picture and a tiny in-world frame share the same mark.
function stamp(g,kind,x,y,r,n,seed,ink){
 let value=(seed+Math.imul(n+41,2654435761))|0
 const rand=()=>{value=Math.imul(value,1664525)+1013904223|0;return (value>>>0)/4294967296}
 g.save();g.translate(x,y);g.fillStyle=ink
 if(kind===1){
  const wash=g.createRadialGradient(0,0,0,0,0,r)
  wash.addColorStop(0,ink+'60');wash.addColorStop(.72,ink+'43');wash.addColorStop(.91,ink+'52');wash.addColorStop(1,ink+'00')
  g.fillStyle=wash;g.fillRect(-r,-r,r*2,r*2)
 }else if(kind===2){
  for(let k=0;k<20;k++){
    const angle=rand()*Math.PI*2,d=Math.sqrt(rand())*r
    g.globalAlpha=.33+rand()*.67
    g.beginPath();g.arc(d*Math.cos(angle),d*Math.sin(angle),.6+rand()*r*.08,0,Math.PI*2);g.fill()
  }
 }else if(kind===3){
  g.rotate((n%2?1:-1)*(.18+rand()*.21))
  g.scale(r,r)
  g.beginPath();g.moveTo(0,.68)
  g.bezierCurveTo(-.86,1,-.6,.19,-.18,.01);g.quadraticCurveTo(0,-.08,.18,.01)
  g.bezierCurveTo(.6,.19,.86,1,0,.68);g.fill()
  for(let i of [-2,-1,1,2]){
    const outer=Math.abs(i)>1
    g.beginPath();g.ellipse((outer?.65:.235)*Math.sign(i),outer?-.16:-.56,.18,.275,i*.23,0,Math.PI*2);g.fill()
  }
 }else{
  g.rotate(rand()*1.1);g.scale(r,r)
  for(let j=0;j<3;j++){
    const cx=j===0?0:j===1?.62:-.61,cy=j===0?0:j===1?-.55:.54,s=j===0?.78:.27
    g.fillStyle=j===0?ink:'#f5ad32';g.beginPath()
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,d=i%2?s*.28:s
      g.lineTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d)
    }
    g.closePath();g.fill()
  }
 }
 g.restore()
}
export function renderStroke(g,d,line,state={}){
 const {size,color,xy,kind=0}=line,r=size/2
 g.save()
 if(line.region!==-1)g.clip(d.paths[line.region])
 g.fillStyle=g.strokeStyle=color
 if(!kind||kind===5){
   if(kind===5){
     if(d){
       // Cache per drawing context so the live preview, PNG and frame agree.
       if(!d.patterns)d.patterns=new WeakMap()
       if(!d.patterns.has(g))d.patterns.set(g,g.createPattern(d.src,'no-repeat'))
       g.strokeStyle=d.patterns.get(g)
     }else{
       const sweep=g.createLinearGradient(0,0,90,35)
       ;['#483aac','#d93971','#f2b537','#3d998f'].forEach((c,i)=>sweep.addColorStop(i/3,c))
       g.strokeStyle=sweep
     }
   }
   g.lineWidth=size;g.lineJoin=g.lineCap='round'
   g.beginPath();const i=state.offset||0
   g.moveTo(xy[i],xy[i+1]);g.lineTo(xy[i]+.01,xy[i+1])
   for(let j=i+2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1])
   g.stroke()
 }else{
   const step=Math.max(2,size*[0,.2,.21,1.14,1.05][kind])
   const seed=xy[0]+xy[1]*881
   if(state.offset==null){state.left=step;state.n=0;stamp(g,kind,xy[0],xy[1],r,state.n++,seed,color)}
   for(let i=(state.offset||0)+2;i<xy.length;i+=2){
    const x=xy[i-2],y=xy[i-1],dx=xy[i]-x,dy=xy[i+1]-y,len=Math.hypot(dx,dy)
    if(!len)continue
    while(state.left<=len){
      stamp(g,kind,x+dx*state.left/len,y+dy*state.left/len,r,state.n++,seed,color)
      state.left+=step
    }
    state.left-=len
   }
 }
 state.offset=xy.length-2;g.restore()
}
export function touches(line,x,y){
 const {xy,size}=line,r=size/2+10
 for(let i=0;i<xy.length;i+=2){
  const u=xy[i],v=xy[i+1],a=i?xy[i-2]-u:0,b=i?xy[i-1]-v:0
  const t=Math.max(0,Math.min(1,((x-u)*a+(y-v)*b)/(a*a+b*b||1)))
  if(Math.hypot(x-u-a*t,y-v-b*t)<=r)return true
 }
 return false
}


// A locally rendered souvenir. The picture is composited on paper, never uploaded.
export async function postcard(source,kind,title){
 const d=document.createElement('canvas'),g=d.getContext('2d')
 d.width=1600;d.height=1120
 const stamp=new Image();stamp.src='/box/workshop/'+kind+'.webp';await stamp.decode()
 const [L,,,,,,V]=window.BOX_TEXT,rtl=document.documentElement.dir==='rtl'
 const ink='#261835',gold='#c68a3d',purple='#523371'
 const label=kind==='paint'?L[1]:L[2],cx=1302
 const rect=(x,y,w,h,r,color,stroke=0)=>{
  g.beginPath();g.roundRect(x,y,w,h,r)
  if(stroke){g.strokeStyle=color;g.lineWidth=stroke;g.stroke()}else{g.fillStyle=color;g.fill()}
 }
 const type=(val,x,y,size,width,serif=false,c=ink)=>{
   g.fillStyle=c;g.font='700 '+size+'px '+(serif?'Fraunces,Georgia,serif':'Inter,Arial,sans-serif')
   while(g.measureText(val).width>width&&size>23){size--;g.font='700 '+size+'px '+(serif?'Fraunces,Georgia,serif':'Inter,Arial,sans-serif')}
   g.fillText(val,x,y,width)
 }
 g.direction=rtl?'rtl':'ltr';g.textAlign='center'
 g.fillStyle='#fff7e5';g.fillRect(0,0,d.width,d.height)
 rect(24,24,1552,1072,24,gold,4);rect(35,35,1530,1050,19,gold,1.5)
 const w=930,h=924,scale=Math.min(w/source.width,h/source.height),dw=source.width*scale,dh=source.height*scale
 g.save();g.translate(543,551);g.rotate(-.024)
 g.shadowColor='#361b4436';g.shadowBlur=24;g.shadowOffsetY=12
 rect(-dw/2-18,-dh/2-18,dw+36,dh+36,6,'white')
 g.shadowColor='transparent'
 g.drawImage(source,-dw/2,-dh/2,dw,dh)
 g.rotate(.11);rect(-85,-dh/2-28,170,51,1,'#efbd61cd');g.restore()
 g.save();g.translate(cx,303);g.rotate(.09)
 g.shadowColor='#4d332645';g.shadowBlur=10;g.shadowOffsetY=5
 rect(-186,-186,372,372,5,'#fffdf8')
 g.shadowColor='transparent';g.fillStyle='#fff7e5'
 for(let i=0;i<4;i++){
  for(let x=-170;x<186;x+=26){g.beginPath();g.arc(x,-186,7,0,2*Math.PI);g.fill()}
  g.rotate(Math.PI/2)
 }
 g.drawImage(stamp,-164,-164,328,328)
 rect(-168,-168,336,336,1,gold,3)
 g.restore()
 g.save();g.translate(cx+129,457);g.rotate(-.24);g.globalAlpha=.91
 g.strokeStyle=purple;g.lineWidth=5
 for(let r of [65,75]){g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.stroke()}
 for(let y of [-20,0,20]){g.beginPath();g.moveTo(-210,y);g.bezierCurveTo(-156,y-25,-130,y+20,-82,y);g.stroke()}
 stampPaw(g);g.restore()
 type('✦',cx,581,40,420,true,gold)
 type(label,cx,650,37,420,false,purple)
 const words=Array.from(title)
 if(words.length<16)type(title,cx,766,64,428,true)
 else{
   let i=Math.ceil(words.length/2)
   const breaks=words.map((t,j)=>t===' '?j:-1).filter(t=>t>0).sort((a,b)=>Math.abs(a-i)-Math.abs(b-i))
   if(breaks.length)i=breaks[0]
   type(words.slice(0,i).join('').trim(),cx,739,55,428,true)
   type(words.slice(i).join('').trim(),cx,804,55,428,true)
 }
 rect(cx-74,858,148,3,1,gold)
 type(V[9],cx,925,31,411,false,purple)
 g.direction='ltr';type('✦ catnamed.dog',cx,1016,43,427,true)
 return d
 function stampPaw(ctx){
  ctx.fillStyle=purple
  for(const [x,y,r] of [[-33,-6,9],[-13,-25,10],[11,-25,10],[33,-6,9],[0,15,23]]){
   ctx.beginPath();ctx.ellipse(x,y,r,r===23?19:r*1.29,x*.013,0,Math.PI*2);ctx.fill()
  }
 }
}
