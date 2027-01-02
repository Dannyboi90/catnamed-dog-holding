import stories from './flight.json'
let log,again,pending,done=false
export function flight(start) {
 if(done||!window.HTMLDialogElement?.prototype.showModal){start();return}
 const [title,label,a,b,c,d,enter,skip,replay]=stories[document.documentElement.dataset.locale]||stories.en
 pending=start
 if(log)return
 const sheet=document.createElement('style')
 sheet.textContent=`
 #flight-log{box-sizing:border-box;color:#301c48;background:#fff9eb;padding:0;border:1px solid #debd7a;border-radius:21px;width:min(94vw,900px);max-width:none;max-height:92vh;max-height:92dvh;overflow:auto;overscroll-behavior:contain;box-shadow:0 20px 100px #170f2d66;text-align:start}
 #flight-log::backdrop{background:#150f28e8}
 #flight-log article{display:grid;grid-template-columns:35% 1fr;align-items:stretch}
 #flight-log figure{margin:0;background:#18112d url('/field/ship.webp') 68% center/cover no-repeat}
 #flight-log section{padding:clamp(18px,3vw,36px);min-width:0}
 #flight-log h2{font:700 clamp(1.65rem,3.1vw,2.45rem)/1.17 Fraunces,Georgia,serif;color:#422660;margin:.4em 0;letter-spacing:normal;text-wrap:balance}
 #flight-title:focus{outline:none}#flight-log p{font:400 1rem/1.52 Inter,system-ui,sans-serif;color:inherit;margin:.75em 0}
 #flight-log:dir(rtl) :is(h2,p){line-height:1.68}
 #flight-log small{font:700 .82rem/1.6 Inter,system-ui,sans-serif;color:#884510}
 #flight-log button{font:700 .94rem/1.4 Inter,system-ui,sans-serif;border:0;border-radius:25px;min-height:44px;padding:.62em 1.12em;cursor:pointer;color:#fffaeb;background:#522675;white-space:normal;max-width:100%;height:auto}
 #flight-log button:first-child{float:inline-end;background:none;color:#522675;text-decoration:underline;padding:0 6px;min-height:44px}
 #flight-log button:focus-visible{outline:3px solid #007479;outline-offset:2px}
 #flight-log small{display:inline-block;padding-block:11px}
 #flight-replay{min-height:44px;white-space:normal}
 @media(max-width:710px){#flight-log article{display:block}#flight-log figure{height:clamp(85px,17vh,165px);background-position:60% 40%}#flight-log section{padding:8px 19px 22px}#flight-log p{line-height:1.45}}
 @media(prefers-color-scheme:dark){#flight-log{background:#261936;color:#fff9eb}#flight-log h2,#flight-log small,#flight-log button:first-child{color:#ffd993}#flight-log button{color:#241633;background:#ffd993}}
 `
 document.head.append(sheet)
 log=document.createElement('dialog')
 log.id='flight-log';log.setAttribute('aria-labelledby','flight-title')
 log.innerHTML='<article><figure aria-hidden="true"></figure><section><button type="button"></button><small></small><h2 tabindex="-1" id="flight-title" autofocus></h2><p></p><p></p><p></p><p></p><button type="button"></button></section></article>'
 log.querySelectorAll('button,small,h2,p').forEach((el,i)=>{el.textContent=[skip,label,title,a,b,c,d,enter][i]})
 log.querySelectorAll('button').forEach(btn=>btn.onclick=()=>log.close())
 document.body.append(log)
 again=document.createElement('button');again.type='button';again.className='quiet';again.id='flight-replay';again.textContent=replay
 document.getElementById('worldName').after(again)
 again.onclick=()=>{log.showModal();log.scrollTop=0}
 log.addEventListener('keydown',e=>e.stopPropagation())
 log.onclose=()=>{if(pending){done=true;const fn=pending;pending=null;fn();again.focus({preventScroll:true})}}
 window.addEventListener('popstate',()=>{if(log?.open){pending=null;log.close();if(!done){again.remove();log.remove();sheet.remove();log=null}}},{capture:true})
 again.onclick()
}
