(window.ALT_MODES = window.ALT_MODES || {})['7-8-p11'] = 'a';
/* п.11 «Сайт.docx» — мозаика производства: подставляет фото/видео в плитки, когда у плитки есть data-img / data-video.
   Видео — без звука, по кругу, играет только когда блок на экране (экономит батарею на телефоне). */
(() => {
  const tiles = document.querySelectorAll('.p11-t[data-img], .p11-t[data-video]');
  if (!tiles.length) return;
  const vids = [];
  tiles.forEach(t => {
    let m;
    if (t.dataset.video) {
      m = document.createElement('video');
      Object.assign(m, { muted: true, loop: true, playsInline: true, preload: 'metadata', src: t.dataset.video });
      m.setAttribute('muted', ''); m.setAttribute('playsinline', '');
      if (t.dataset.poster) m.poster = t.dataset.poster;
      vids.push(m);
    } else {
      m = document.createElement('img'); m.loading = 'lazy'; m.src = t.dataset.img; m.alt = t.querySelector('.p11-cap b')?.textContent || '';
    }
    t.prepend(m); t.classList.add('has-media');
  });
  if (!vids.length) return;
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .25 });
  vids.forEach(v => io.observe(v));
})();
