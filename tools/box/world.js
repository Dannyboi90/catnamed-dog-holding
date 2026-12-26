import * as T from 'three'
import {catalog,ground,heights,items,model,group,box,ball} from './models.js'
const $=id=>document.getElementById(id),txt=(id,t)=>$(id).textContent=t,on=(id,f)=>$(id).onclick=f,show=(id,v)=>$(id).hidden=!v
const [L,R,G,P,H,B,V,F,titles,pieces]=window.BOX_TEXT
const english=document.documentElement.lang==='en-US'
const piece=k=>pieces[items.indexOf(k)]
const groups=[F[15],F[16],G[3],F[17],F[18],F[19],F[20]]
const color=v=>v===null||typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v),unique=['Dog','Daniel'],copy=v=>JSON.parse(JSON.stringify(v))
export function defaults(){
 return titles.map((name,i)=>{
  let cells=Array.from({length:49},(_,n)=>{
   let x=n%7,z=Math.floor(n/7),tile=[z>=4||x===0&&z>=2?'Water':z===3?'Timber':'Sand',x===0||x===6||z===0||z===6?'Timber':(x+z)%2?'Mosaic':'Rose',z===0||z===6||x===0||x===6?'Night':'Stone',x===3&&z>=3||x===4&&z===4?'Water':(x+z)%3?'Grass':'Sand','Timber'][i]
   return [[tile,null,0]]
  })
  let put=(x,z,...ks)=>ks.forEach(k=>cells[z*7+x].push([k,null,0]))
  if(i===0){
   put(0,0,'Palm');put(1,0,'House');put(2,0,'Half step','House');put(3,0,'Arch');put(4,0,'House');put(5,1,'Beacon');put(6,0,'Pebbles')
   put(0,1,'Hedge');put(1,1,'Blossom');put(3,1,'Fountain');put(4,1,'Lantern');put(6,2,'Palm')
   put(1,2,'Frame');put(2,2,'Daniel');put(4,3,'Dog');put(5,3,'Box');put(1,3,'Lantern')
   put(2,4,'Jetty');put(3,4,'Jetty');put(2,5,'Sailboat');put(5,5,'Turtle');put(0,4,'Fish');put(6,6,'Shell')
  }else if(i===1){
   for(let x=0;x<7;x++)put(x,0,x===3?'Arch':x%2?'Window':'Wall')
   for(let z=1;z<5;z++)put(0,z,'Wall')
   put(1,1,'Palm');put(2,1,'Frame');put(4,1,'Lantern');put(5,1,'Books','Bear')
   for(let x=2;x<=4;x++)put(x,2,'Sofa')
   put(5,2,'Daniel');put(3,4,'Rug','Table','Tea');put(2,4,'Cushion','Dog');put(4,4,'Cushion');put(6,3,'Blossom');put(1,5,'Lantern');put(5,5,'Yarn')
  }else if(i===2){
   put(0,1,'Balloon');put(2,0,'Cloud','Moon');put(3,1,'Block','Observatory');put(5,0,'Planet');put(6,2,'Rocket');put(1,2,'Frame');put(4,2,'Books');put(3,3,'Dog');put(4,3,'Daniel')
   put(1,4,'Cloud','Star');put(6,4,'Cloud');put(2,6,'Cloud');put(4,5,'Cloud','Whale')
  }else if(i===3){
   put(0,0,'Pine');put(2,0,'Palm');put(3,0,'Arch');put(5,0,'House');put(6,1,'Blossom');put(1,1,'Frame');put(4,1,'Cactus');put(3,2,'Fountain');put(2,2,'Daniel')
   put(1,3,'Palm');put(3,4,'Bridge','Dog');put(5,3,'Sunflower');put(6,4,'Hedge');put(0,5,'Mushroom');put(1,5,'Pebbles');put(2,5,'Crab');put(5,5,'Turtle');put(3,6,'Lily')
  }
  return {cells,painting:24,light:[1,2,2,0,0][i]}
 })
}
export function validWorld(s){
 return Number.isInteger(s.world)&&s.world>=0&&s.world<5&&Array.isArray(s.worlds)&&s.worlds.length===5&&s.worlds.every(w=>(w.name===undefined||typeof w.name==='string'&&w.name.length<=40)&&(w.painting===undefined||Number.isInteger(w.painting)&&w.painting>=0&&w.painting<25)&&Number.isInteger(w.light)&&w.light>=0&&w.light<3&&Array.isArray(w.cells)&&w.cells.length===49&&w.cells.every(cell=>Array.isArray(cell)&&cell.length>=1&&cell.length<=7&&cell.every((piece,i)=>Array.isArray(piece)&&piece.length===3&&items.includes(piece[0])&&ground.includes(piece[0])===(i===0)&&color(piece[1])&&Number.isInteger(piece[2])&&piece[2]>=0&&piece[2]<4)))
}
export function createWorld({get,fx,persist,save,ask,say,makeArt,names}){
 let holder=$('viewport'),renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
 renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 let canvas=renderer.domElement;holder.prepend(canvas);canvas.tabIndex=0;canvas.setAttribute('aria-label',L[2]+' · '+H[5])
 let scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,5,-5,.1,100),light=new T.DirectionalLight('#ffebc1',2.3),ambient=new T.HemisphereLight('#fffcfa','#efd1be',1.67)
 light.position.set(-4,9,6);light.castShadow=true;light.shadow.mapSize.set(1024,1024)
 Object.assign(light.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:28});light.shadow.normalBias=.021;light.shadow.bias=-.00028
 scene.add(light,ambient);let rim=new T.DirectionalLight('#9cbdfd',1.16);rim.position.set(2,3,-6);scene.add(rim)
 let base=group(scene),pieces=group(scene),sky=group(scene)
 box(base,'#91593d',0,-.418,0,7.31,.51,7.31);box(base,'#d8a16d',0,-.24,0,7.35,.135,7.35);box(base,'#ffce7b',0,-.56,0,7.33,.042,7.33)
 for(let j=0;j<4;j++){let side=group(base);side.rotation.y=j*Math.PI/2;box(side,'#b47850',0,-.092,3.563,7.19,.222,.133)
 for(let v of [-1,1]){box(side,'#edc280',v*3.216,-.321,3.657,.374,.523,.064);ball(side,'#75452e',v*3.216,-.335,3.705,.09,.09,.028)}
 box(side,'#ebb45c',0,-.35,3.684,.786,.284,.05);box(side,'#744b42',0,-.359,3.72,.42,.074,.04)}
 const dust=[]
 for(let j=0;j<165;j++){let t=j*2.3999,r=5.5+j%17*.415;dust.push(Math.sin(t)*r,-3+(j*1.72)%10,Math.cos(t)*r)}
 let points=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(dust,3)),new T.PointsMaterial({color:'#ffde95',size:.046,transparent:true,opacity:.86}));sky.add(points)
 let look=new T.Vector3(0,.54,0),target=look.clone(),goalMag=1
 const art={},w=()=>get().worlds[get().world],cells=()=>w().cells,ray=new T.Raycaster(),pointer=new T.Vector2()
 let angle=.56,elevation=.62,mag=1,visible=false,visiting=false,tour=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,action='add',choice='Dog',tint=null,rot=0,from=-1,hover=-1,held=null,anim=[],past=[],future=[],tick=0,t0=0,frame=0,dirty=true,dialogTime=0,visitTime=0,step=-1,gesture='',startGesture=0,stamp=0,focus=24
 const marker=new T.Mesh(new T.BoxGeometry(.985,.046,.985),new T.MeshBasicMaterial({color:'#ffdf61',transparent:true,opacity:.58,depthWrite:false}));marker.visible=false;scene.add(marker)
 const thrown=model(scene,'Star');thrown.scale.setScalar(.44);thrown.visible=false
 const skies=[['#e4f6fc','#91b8da',2.18,2.03],['#f6bd91','#8a75b6',2.46,1.55],['#735782','#231c47',1.92,1.35]]
 function lighting(){
   let i=w().light,[a,b,p,q]=skies[i]
   holder.style.background='radial-gradient(ellipse at 45% 84%,'+a+','+b+' 90%)';light.intensity=p;ambient.intensity=q
   light.color.set(['#fff4da','#ffdaad','#ffdeb9'][i]);ambient.color.set(['#fffeec','#f1e4ff','#b6c2ff'][i]);txt('day',B[4+i]);dirty=true
 }
 function camera(){
  let x=holder.clientWidth,y=holder.clientHeight;if(!x||!y)return
  let ratio=x/y,span=Math.max(7.65,10.9/ratio,9.65*Math.sin(elevation)+2.35*Math.cos(elevation))/mag
  cam.left=-span*ratio/2;cam.right=span*ratio/2;cam.top=span*.5;cam.bottom=-span*.5
  cam.position.set(13*Math.sin(angle)*Math.cos(elevation),13*Math.sin(elevation),13*Math.cos(angle)*Math.cos(elevation)).add(look);cam.lookAt(look);cam.updateProjectionMatrix();cam.updateMatrixWorld();dirty=true
 }
 function resize(){if(!visible)return;renderer.setSize(holder.clientWidth,holder.clientHeight,false);camera()}
 new ResizeObserver(resize).observe(holder)
 function rebuild(){
   pieces.clear();anim=[];let count=0
   cells().forEach((stack,id)=>{
    let y=0
    for(let [kind,col,r] of stack){
     let obj=model(pieces,kind,col,art);obj.position.set(id%7-3,y,Math.floor(id/7)-3);obj.rotation.y=r*Math.PI/2;obj.traverse(n=>n.userData.slot=id)
     anim.push({kind,obj,id,y,rot:obj.rotation.y,head:obj.getObjectByName('head'),tail:obj.getObjectByName('tail'),arm:obj.getObjectByName('arm'),beam:obj.getObjectByName('beam')})
     if(!ground.includes(kind))count++
     y+=heights[kind]||0
    }
   })
   txt('objCount',B[16]+' · '+count+' / 49 '+B[25]+' · '+F[20]);txt('worldName',w().name||titles[get().world]);get().worlds.forEach((v,i)=>$('places').options[i].text=v.name||titles[i]);$('places').value=get().world
   $('wUndo').disabled=!past.length;$('wRedo').disabled=!future.length
   marker.visible=false;lighting();dirty=true
 }
 function speak(t,duration=4){txt('line',t);dialogTime=tick+duration}
 function enter(){
   visiting=!visiting;tour=false;held=null;from=-1;hover=-1;marker.visible=false
   show('editor',!visiting);show('guest',visiting);txt('visit',visiting?B[2]:B[1])
   txt('vlabel',visiting?L[0]:F[19]);txt('line','');gesture='';thrown.visible=false;visitTime=tick;step=-1
   if(visiting){
    let has=kind=>anim.some(a=>a.kind===kind)
    txt('report',!english?(has('Dog')?V[8]:V[4]):has('Dog')?has('Box')?'Dog found the box before she noticed the house. Typical.':has('Cushion')?'Dog has approved the cushions. All of them.':'Dog is inspecting the neighborhood.':'You can invite Dog from Friends in the building tray.')
    txt('tour',B[21]);speak(!english?(has("Dog")?V[7]:L[2]):has('Dog')?'Dog: “You built all this for me?”':'A little world of your own.');if(!paused){gesture='hello';startGesture=tick}
   }else {center();rebuild()}
   hint()
 }
 function interact(k){if(k==='Dog')fx('purr');
  let hasDog=anim.some(a=>a.kind==='Dog')
  const dialog=window.BOX_TEXT[12]
  const i=['Dog','Daniel','Sailboat','Beacon','Box','Sofa','Bear','Tea','Yarn','Star','Water','Moon'].indexOf(k)
  speak(k==='Dog'&&!hasDog?V[4]:k==='Frame'?pieces[15]+' · '+names[w().painting??get().hung]:i>=0?dialog[i]:piece(k)+' · '+V[9])
  gesture=k==='Star'?'fetch':k==='Daniel'?'hello':'pat';startGesture=tick;dirty=true
 }
 function motion(){
   if(look.distanceTo(target)>.002||Math.abs(mag-goalMag)>.002){look.lerp(target,.096);mag+=(goalMag-mag)*.096;camera()}
   let age=tick-startGesture,dancing=visiting&&gesture==='dance'&&age<4.4,active=age<1.8,cat=anim.find(a=>a.kind==='Dog')
   thrown.visible=!!(visiting&&active&&gesture==='fetch'&&cat)
   if(thrown.visible){let q=age/1.8;thrown.position.set(cat.obj.position.x-2.2*(1-q),cat.y+.7+2.3*Math.sin(q*Math.PI),cat.obj.position.z+.43);thrown.rotation.y=tick*4}
   for(let a of anim){
    let {obj,kind,y,id,head,tail,arm,beam}=a,t=tick*1.7+id
    if(head){
     let jump=visiting&&active&&gesture==='fetch'?Math.max(0,Math.sin((age-1)*4.3))*(age>1?.37:0):0
     obj.rotation.y=a.rot+(dancing?.34*Math.sin(age*7.5):0);obj.rotation.z=dancing?.17*Math.sin(age*7.5):0;obj.position.y=y+jump+(dancing?.22*Math.abs(Math.sin(age*7.5)):0);head.rotation.y=visiting?.32*Math.sin(t*.65):0;head.rotation.z=visiting&&active?.205*Math.sin(age*6):.052*Math.sin(t)
     head.position.y=.762+.012*Math.cos(t*1.64);tail.rotation.x=.33*Math.cos(t*1.8);tail.rotation.z=.28*Math.sin(t)
    }else if(arm){obj.position.y=y+(dancing?.16*Math.abs(Math.sin(age*7.5)):0);obj.rotation.z=dancing?.12*Math.sin(age*7.5):0;arm.rotation.z=visiting&&(active||dancing)?2.21+.38*Math.sin(t*4):.18;obj.rotation.y=a.rot+(visiting?.13*Math.cos(t):0)}
    else if(beam)beam.rotation.y=tick*1.3
    else if(['Turtle','Fish','Sailboat','Whale','Balloon','Moon','Star','Planet','Rocket'].includes(kind)){
      obj.position.y=y+.034+.033*Math.cos(t*1.37);obj.rotation.z=.061*Math.sin(t)
      if(visiting&&kind==='Sailboat'){obj.position.x=id%7-3+.138*Math.sin(t*.52);obj.rotation.y=a.rot+.24*Math.sin(t*.72)}
    }
   }
   sky.rotation.y=tick*.008
   if(tour){angle+=.0035;camera()}
   if(dialogTime&&tick>dialogTime){txt('line','');dialogTime=0}
   if(visiting){
     let k=Math.floor((tick-visitTime)/6)
     if(k!==step){
      step=k
      if(step&&!dialogTime){let props=anim.filter(a=>!ground.includes(a.kind)&&!['Dog','Daniel'].includes(a.kind));if(props.length)interact(props[(step*7+1)%props.length].kind)}
     }
   }
 }
 function loop(t){
   if(!visible)return
   frame=requestAnimationFrame(loop)
   if(!dirty&&(paused||t-t0<32))return
   if(!paused){tick+=Math.min(.06,(t-t0)/1000);motion()}
   t0=t;renderer.render(scene,cam);dirty=false
 }
 function hint(){
 txt('worldHint',visiting?V[1]:from>=0?piece(cells()[from].at(-1)[0])+' · '+V[2]:action==='add'?piece(choice)+' · '+V[0]:({turn:B[10],move:V[2],remove:B[11],dye:B[13]})[action])
 }
 function setAction(a){from=-1;action=a;document.querySelectorAll('#actions button').forEach(b=>b.classList.toggle('active',b.dataset.act===a));$('recolor').classList.toggle('active',a==='dye');hint()}
 function record(){fx('tap');past.push(copy(w()));if(past.length>55)past.shift();future=[]}
 function apply(){from=-1;persist();rebuild();hint()}
 function timeTravel(a,b){if(!a.length)return;b.push(copy(w()));get().worlds[get().world]=a.pop();apply();textures()}
 function validSpot(cell){return cell.length<7&&(cell.length===1||!!heights[cell.at(-1)[0]])}
 function clickSlot(id){
  let stack=cells()[id],top=stack.at(-1),k=top[0]
  if(visiting){if(k==='Dog')findDog();interact(k);return}
  if(action==='add'){
   if(ground.includes(choice)){record();stack[0]=[choice,tint,rot]}
   else{
    if(!validSpot(stack))return say(V[3])
    record()
    if(unique.includes(choice))for(let s of cells())if(s.at(-1)[0]===choice)s.pop()
    stack.push([choice,tint,rot])
   }
  }else if(action==='move'){
   if(from===id){from=-1;hint();return}
   if(from<0){if(stack.length<=1)return say(V[2]);from=id;hint();return}
   if(!validSpot(stack))return say(V[3])
   record();stack.push(cells()[from].pop())
  }else if(action==='turn'){record();top[2]=(top[2]+1)%4}
  else if(action==='dye'){record();top[1]=tint}
  else if(action==='remove'){if(stack.length===1)return say(F[20]);record();stack.pop()}
  apply()
 }
 function hit(e){
  let r=canvas.getBoundingClientRect()
  pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(pointer,cam)
  return ray.intersectObjects(pieces.children,true)[0]?.object.userData.slot??-1
 }
 function mark(id){
  hover=id;marker.visible=id>=0&&!visiting
  if(marker.visible){let h=cells()[id].reduce((s,[k])=>s+(heights[k]||0),0);marker.position.set(id%7-3,h+.03,Math.floor(id/7)-3)}
  dirty=true
 }
 canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);held={x:e.clientX,y:e.clientY,angle,elevation,moved:false};tour=false;txt('tour',B[21])}
 canvas.onpointermove=e=>{
  if(!e.isPrimary)return
  if(!held){if(!visiting)mark(hit(e));return}
  let x=e.clientX-held.x,y=e.clientY-held.y
  if(Math.hypot(x,y)>5)held.moved=true
  if(held.moved){mark(-1);angle=held.angle-x*.009;elevation=T.MathUtils.clamp(held.elevation+y*.007,.22,1.43);camera()}
 }
 canvas.onpointerleave=()=>mark(-1)
 canvas.onpointercancel=()=>held=null
 canvas.onpointerup=e=>{if(!e.isPrimary||!held)return;let click=!held.moved;held=null;if(click){let id=hit(e);if(id>=0){focus=id;clickSlot(id)}}}
 canvas.onkeydown=e=>{
  let d={ArrowRight:1,ArrowLeft:-1,ArrowUp:-7,ArrowDown:7}[e.key]
  if(d){e.preventDefault();focus=(focus+49+d)%49;mark(focus);txt('worldHint',B[25]+' '+(focus+1)+' · '+piece(cells()[focus].at(-1)[0])+' · Enter')}
  if(e.key==='Enter')clickSlot(focus)
 }
 function center(){angle=.56;elevation=.62;mag=goalMag=1;look.set(0,.54,0);target.copy(look);tour=false;txt('tour',B[21]);camera()}
 on('center',center);on('left',()=>{angle-=Math.PI/4;camera()});on('right',()=>{angle+=Math.PI/4;camera()})
 on('near',()=>{mag=goalMag=Math.min(3.5,mag+.18);camera()});on('far',()=>{mag=goalMag=Math.max(.61,mag-.18);camera()})
 on('snap',()=>{let old=scene.background;scene.background=new T.Color(skies[w().light][1]);renderer.render(scene,cam);canvas.toBlob(b=>save('Dogs-World-'+(1+get().world)+'.png',b));scene.background=old;dirty=true})
 on('day',()=>{record();w().light=(w().light+1)%3;apply()})
 function findDog(){
    let item=anim.find(a=>a.kind==='Dog')
    if(!item)return say(V[4])
    tour=false;txt('tour',B[21]);angle=.3+item.rot;elevation=.35
    target.copy(item.obj.position);target.y+=.57;goalMag=2.9
    if(paused){look.copy(target);mag=goalMag}camera()
   }
   on('closeDog',findDog)
   on('dance',()=>{if(paused)return say('▶ '+R[6]);gesture='dance';startGesture=tick;speak(V[10],4.5)})
   on('visit',enter);on('pet',()=>interact('Dog'));on('fetch',()=>interact('Star'))
 on('tour',()=>{if(paused){paused=false;txt('pause',R[7])}tour=!tour;txt('tour',tour?B[22]:B[21])})
 on('pause',()=>{paused=!paused;txt('pause',paused?R[6]:R[7]);if(paused){tour=false;txt('tour',B[21])}});txt('pause',paused?R[6]:R[7])
 on('rename',()=>{
   let inp=$('myName');inp.hidden=false;inp.value=w().name||titles[get().world];$('dialog').addEventListener('close',()=>inp.hidden=true,{once:true})
   ask(B[0],V[5],()=>{record();w().name=inp.value.trim().slice(0,40)||undefined;apply()},F[9])
   inp.select()
 })
 on('reset',()=>ask(B[15]+' · '+titles[get().world]+'?',H[8],()=>{record();get().worlds[get().world]=defaults()[get().world];apply();textures()},F[1]))
 on('wUndo',()=>timeTravel(past,future));on('wRedo',()=>timeTravel(future,past))
 document.querySelectorAll('#actions button').forEach(b=>b.onclick=()=>setAction(b.dataset.act))
 const ico={},studio=new T.Scene(),ic=new T.OrthographicCamera(-1,1,1,-1,.01,24)
 studio.add(new T.HemisphereLight('#fffef0','#ecc8c1',1.85));let sun=new T.DirectionalLight('#ffe6c2',2.1);sun.position.set(-4,6,4);studio.add(sun)
 const thumb=document.createElement('canvas');thumb.width=thumb.height=110
 const stampRenderer=new T.WebGLRenderer({canvas:thumb,alpha:true,antialias:true,preserveDrawingBuffer:true});stampRenderer.setSize(110,110,false)
 function icon(k){
   if(k==='Dog')return plates[7].src;if(ico[k])return ico[k]
   let m=model(studio,k,null),bounds=new T.Box3().setFromObject(m),mid=bounds.getCenter(new T.Vector3()),dim=bounds.getSize(new T.Vector3())
   let radius=Math.max(dim.x,dim.y,dim.z)*.78
   ic.left=ic.bottom=-radius;ic.right=ic.top=radius;ic.updateProjectionMatrix()
   ic.position.copy(mid).add(new T.Vector3(2,ground.includes(k)?7:2.15,5));ic.lookAt(mid);stampRenderer.render(studio,ic);studio.remove(m);return ico[k]=thumb.toDataURL()
 }
 function select(k){
   choice=k;setAction('add');document.querySelectorAll('#pieces button').forEach(b=>b.classList.toggle('active',b.dataset.key===k));txt('chosen',piece(k)+(rot?' · '+rot*90+'°':''))
 }
 function menu(choose=true){
   let list=catalog[$('category').value],box=$('pieces');box.replaceChildren()
   for(let k of list){let b=document.createElement('button');b.dataset.key=k;b.title=piece(k);b.innerHTML='<img alt="">'+piece(k);b.firstChild.src=icon(k);b.onclick=()=>select(k);box.append(b)}
   if(choose)select(list[0]);box.scrollTop=0
 }
 for(let k in catalog)$('category').add(new Option(groups[Object.keys(catalog).indexOf(k)],k))
 $('category').onchange=()=>menu()
 on('rotate',()=>{rot=(rot+1)%4;select(choice)})
 function dye(c){tint=c;if(c)$('dye').value=c;document.querySelectorAll('#dyes button').forEach(b=>b.setAttribute('aria-pressed',b.title===c));$('normal').style.fontWeight=c?'400':'700';if(action!=='dye')setAction('add')}
 for(let c of ['#e78060','#f7bb4d','#77ad71','#3fa29d','#365aac','#9d79cd','#ed92b0','#fff2d4']){
  let b=document.createElement('button');b.title=c;b.setAttribute('aria-label',B[12]+' '+c);b.className='pigment';b.style.background=c;b.onclick=()=>dye(c);$('dyes').append(b)
 }
 $('dye').oninput=()=>dye($('dye').value);on('normal',()=>dye(null));on('recolor',()=>setAction('dye'))
 titles.forEach((v,i)=>$('places').add(new Option(v,i)))
 function reload(){past=[];future=[];if(visiting)enter();from=-1;center();setAction('add');rebuild()}
 $('places').onchange=()=>{get().world=+$('places').value;persist();reload();textures()}
 function material(key,can){
  if(art[key]){art[key].map.dispose();art[key].dispose()}
  let map=new T.CanvasTexture(can);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  art[key]=new T.MeshBasicMaterial({map,side:T.DoubleSide})
 }
 async function textures(){
  let t=++stamp,s=get(),i=w().painting??s.hung
  const pic=async n=>{let b=s.books[n];if(!b.fills.some(Boolean)&&!b.lines.length){let img=new Image();img.src=plates[n].src;await img.decode();return img}return makeArt(n)}
  let [img,sail]=await Promise.all([pic(i),s.books[0].fills[plates[0].cloth]||s.books[0].lines.length?pic(0):picOriginal()]);async function picOriginal(){let img=new Image();img.src=plates[0].src;await img.decode();return img};if(t!==stamp)return
  material('picture',img);material('sail',sail);rebuild()
 }
 function start(hang){
   if(visiting)enter();visible=true;resize();rebuild();setAction('add')
   if(hang){
    if(!cells().some(c=>c.some(([k])=>k==='Frame'))){
     let s=cells().find(c=>c.length===1)
     if(s){record();s.push(['Frame',null,0]);apply()}else say(G[3]+' · '+pieces[15]+' · '+V[3])
    }
    if(cells().some(c=>c.some(([k])=>k==='Frame')))speak(pieces[15]+' · '+names[get().hung]+'.')
   }
   textures().catch(e=>{console.error(e);say(pieces[15]+' · '+R[12])})
   cancelAnimationFrame(frame);t0=performance.now();frame=requestAnimationFrame(loop)
 }
 function stop(){visible=false;cancelAnimationFrame(frame)}
 menu();return {start,stop,reload}
}
