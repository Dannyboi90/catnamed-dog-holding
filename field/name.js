(()=>{
  'use strict';
  const modal=document.querySelector('#name-photo');
  const link=document.querySelector('.name-open');
  if(link&&modal?.showModal){
    link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
      event.preventDefault();
      modal.showModal();
    });
    modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});
    modal.addEventListener('close',()=>link.focus({preventScroll:true}));
  }
  // Meet Dog has ten translated views of the same underlying English page.
  const language=new URLSearchParams(location.search).get('reading');
  const data=document.querySelector('meta[name="name-editions"]');
  if(!language||!data)return;
  const labels=JSON.parse(data.content);
  if(!Object.hasOwn(labels,language))return;
  const [title,alt]=labels[language];
  for(const item of document.querySelectorAll('.name-link')){
    item.href='/'+language.toLowerCase()+'/whats-in-a-name/';
    item.querySelector('span').textContent=title;
  }
  const image=document.querySelector('.name-portrait img');
  if(image)image.alt=alt;
})();