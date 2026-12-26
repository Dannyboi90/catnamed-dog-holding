'use strict';
// Shows each painting once its file exists; until then the slot keeps its label.
(() => {
  const base = document.currentScript ? document.currentScript.src : location.href;
  document.querySelectorAll('.art-slot[data-art]').forEach(slot => {
    const url = new URL(slot.dataset.art, base).href;
    const img = new Image();
    img.onload = () => {
      slot.style.backgroundImage = 'url("' + url + '")';
      slot.classList.add('has-art');
    };
    img.src = url;
  });
})();
