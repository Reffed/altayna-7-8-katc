(window.ALT_MODES = window.ALT_MODES || {})['7-8-p13'] = 'a';
/* п.13 «Сайт.docx» — счётчики фактов (0 → число, когда блок показался) + заготовка статьи для рубрики «Как мы создаём» */
window.p13draft = items => '<div class="p13-draft"><span class="tag">✎ текст готовит бренд</span><p>О чём рассказать:</p><ul>'
  + items.map(i => `<li>${i}</li>`).join('') + '</ul></div>';
(() => {
  const els = document.querySelectorAll('.p13-n [data-to]');
  if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]shot/.test(location.search)) return;
  const fmt = (v, dec) => v.toFixed(dec).replace('.', ',');
  const run = el => {
    const to = parseFloat(el.dataset.to.replace(',', '.')), dec = (el.dataset.to.split(',')[1] || '').length, t0 = performance.now(), D = 1700;
    const step = t => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(to * e, dec); if (k < 1) requestAnimationFrame(step); else el.textContent = el.dataset.to; };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { threshold: .6 });
  els.forEach(el => { el.textContent = fmt(0, (el.dataset.to.split(',')[1] || '').length); io.observe(el); });
})();
