(window.ALT_MODES = window.ALT_MODES || {})['7-8-p12'] = 'b';
/* п.12 «Сайт.docx» — «Наша история»: мягкое приближение фото при прокрутке (А) и точка, идущая по тропе (Б) */
(() => {
  if (!document.body.classList.contains('h12')) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zooms = [...document.querySelectorAll('.h12-zoom')];
  const trail = document.querySelector('.h12b-trail');
  let busy = false;
  const tick = () => {
    busy = false; const vh = innerHeight;
    if (!calm) zooms.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const k = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));  // 0 — блок только показался, 1 — ушёл вверх
      img.style.transform = `scale(${1.02 + k * .1})`;
    });
    if (trail) {
      const r = trail.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * .55 - r.top) / r.height));
      trail.style.setProperty('--p', p.toFixed(4));
    }
  };
  const on = () => { if (!busy) { busy = true; requestAnimationFrame(tick); } };
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); tick();
})();
