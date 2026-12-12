'use strict';

const nodes = [...document.querySelectorAll('button[data-key]')];
const panels = [...document.querySelectorAll('.panel')];

function select(key) {
  for (const node of nodes) {
    node.setAttribute('aria-pressed', String(node.dataset.key === key));
  }
  for (const panel of panels) {
    panel.hidden = panel.id !== key;
  }
}

select('dog');

const parentPhoto = document.getElementById('parent-photo');

function revealParentPhoto() {
  parentPhoto.open = true;
}

for (const link of document.querySelectorAll('.parent-photo-link')) {
  link.addEventListener('click', () => {
    revealParentPhoto();
    parentPhoto.querySelector('summary').focus({ preventScroll: true });
  });
}

function revealParentPhotoFromHash() {
  if (location.hash !== '#parent-photo') return;
  revealParentPhoto();
  parentPhoto.scrollIntoView({ block: 'start' });
}

window.addEventListener('hashchange', revealParentPhotoFromHash);
revealParentPhotoFromHash();

for (const node of nodes) {
  node.addEventListener('click', () => {
    select(node.dataset.key);
    const target = document.getElementById(node.dataset.key).querySelector('h2');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  });
}
