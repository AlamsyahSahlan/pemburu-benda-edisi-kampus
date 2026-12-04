'use strict';

(function () {
  const bg = document.querySelector('.bg');
  const files = Array.from({ length: 9 }, (_, i) => `/stickers/s${i + 1}.png`);

  // Pseudo-random berbasis seed supaya susunan stiker tetap sama saat ukuran layar berubah.
  function random(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function layout() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const cardWidth = Math.min(440, width - 28);
    const cardLeft = (width - cardWidth) / 2 - 24;
    const cardRight = (width + cardWidth) / 2 + 24;
    const size = Math.max(70, Math.min(116, width * 0.06));
    const cell = size * 2.6;
    const rand = random(2026);
    const items = [];
    let pick = 0;

    for (let y = 0; y < height; y += cell) {
      for (let x = 0; x < width; x += cell) {
        const jitter = (cell - size) / 2;
        const cx = x + cell / 2 + (rand() - 0.5) * jitter * 1.6;
        const cy = y + cell / 2 + (rand() - 0.5) * jitter * 1.6;
        const half = size / 2;
        if (cx + half > cardLeft && cx - half < cardRight) continue;
        if (cx - half < -half * 0.4 || cx + half > width + half * 0.4) continue;
        const img = document.createElement('img');
        img.className = 'stk';
        img.alt = '';
        img.src = files[pick++ % files.length];
        img.style.setProperty('--w', `${Math.round(size * (0.88 + rand() * 0.25))}px`);
        img.style.setProperty('--r', `${Math.round((rand() - 0.5) * 24)}deg`);
        img.style.left = `${Math.round(cx - half)}px`;
        img.style.top = `${Math.round(cy - half)}px`;
        img.style.animationDelay = `${(-rand() * 6).toFixed(1)}s`;
        items.push(img);
      }
    }
    bg.replaceChildren(...items);
  }

  let timer;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(layout, 150);
  });
  layout();
})();
