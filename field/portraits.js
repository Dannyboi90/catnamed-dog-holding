(() => {
  for (const [button,id] of [['human','paw-dan'],['cat','paw-dog']]) {
    const actor=document.getElementById(id);
    const portrait=document.getElementById(button);
    const source=actor.querySelector('canvas');
    const target=portrait.querySelector('canvas');
    const ctx=target.getContext('2d');
    portrait.onclick=()=>actor.click();
    function mirror() {
      target.hidden=portrait.disabled=actor.hidden;
      if (document.hidden || actor.hidden) return;
      ctx.clearRect(0,0,target.width,target.height);
      ctx.drawImage(source,0,0);
    }
    mirror();
    document.addEventListener('paw-drawn',mirror);
    new MutationObserver(mirror).observe(actor,{attributeFilter:['hidden']});
  }
})();