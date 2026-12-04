'use strict';

// Memperkecil kotak game bila lebih tinggi dari layar, supaya tidak perlu scroll.
(function () {
  const app = document.querySelector('.app');
  const MARGIN = 24;
  const MIN_ZOOM = 0.5;
  let queued = false;

  function fit() {
    queued = false;
    const cards = app.querySelectorAll('.card');
    cards.forEach((card) => { card.style.zoom = ''; });
    const card = [...cards].find((item) => !item.hidden);
    if (!card) return;
    const height = card.offsetHeight;
    const available = window.innerHeight - MARGIN;
    if (height <= available) return;
    const zoom = Math.max(MIN_ZOOM, Math.floor((available / height) * 100) / 100);
    card.style.zoom = String(zoom);
  }

  function queueFit() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(fit);
  }

  new MutationObserver(queueFit).observe(app, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['hidden', 'src', 'class']
  });
  document.addEventListener('load', queueFit, true);
  window.addEventListener('resize', queueFit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueFit);
  queueFit();
})();
