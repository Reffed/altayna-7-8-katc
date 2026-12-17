(window.ALT_MODES = window.ALT_MODES || {})['7-8-p16'] = 'c';
/* п.16 «Сайт.docx» — в виде В «Лента-звёзды» цифры набегают, когда лента показалась (как счётчики п.13) */
(() => {
  const els = document.querySelectorAll('.p16-c .p16-n [data-to]');
  if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]shot/.test(location.search)) return;
  const fmt = v => Math.round(v).toLocaleString('ru-RU').replace(/\s/g, ' ');
  const run = el => {
    const to = +el.dataset.to, t0 = performance.now(), D = 1500;
    const step = t => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { threshold: .6 });
  els.forEach(el => { el.textContent = '0'; io.observe(el); });
})();
