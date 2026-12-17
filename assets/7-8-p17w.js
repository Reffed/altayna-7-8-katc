(window.ALT_MODES = window.ALT_MODES || {})['7-8-p17w'] = 'bar';
/* п.17 «Сайт.docx» — прокрутка полок каталога мышью.
   wheel: мышь над полкой → колёсико листает её вбок; дошли до края — страница прокручивается дальше как обычно.
   bar: колёсико как раньше (страница), под каждой полкой своя полоса прокрутки — тянуть мышью или щёлкнуть в нужное место. */
(() => {
  const mode = (window.ALT_MODES || {})['7-8-p17w'] || 'wheel';
  document.documentElement.dataset.p17w = mode;
  if (document.body.dataset.page !== 'catalog') return;
  if (mode === 'wheel') {
    document.addEventListener('wheel', e => {
      if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;  // зум, Shift и тачпад вбок — как в браузере
      const t = e.target.closest('.shelf .track'); if (!t) return;
      const max = t.scrollWidth - t.clientWidth; if (max < 2) return;
      const d = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? t.clientWidth : 1);
      if ((d < 0 && t.scrollLeft <= 1) || (d > 0 && t.scrollLeft >= max - 1)) return;  // край полки — отдаём странице
      e.preventDefault();
      t.scrollBy({ left: d * 1.3, behavior: Math.abs(d) >= 50 ? 'smooth' : 'auto' });  // мышь — плавно, тачпад — сразу
    }, { passive: false });
    return;
  }
  // bar: полосы под полками (полки перерисовываются фильтрами — следим за #grid)
  const attach = t => {
    if (t.p17) return; t.p17 = 1;
    const bar = document.createElement('div'); bar.className = 'p17-bar'; bar.innerHTML = '<i></i>';
    t.after(bar); const th = bar.firstChild;
    const draw = () => {
      const max = t.scrollWidth - t.clientWidth; bar.hidden = max < 2; if (bar.hidden) return;
      const w = Math.max(40, bar.clientWidth * t.clientWidth / t.scrollWidth);
      th.style.width = w + 'px'; th.style.left = (bar.clientWidth - w) * (t.scrollLeft / max) + 'px';
    };
    const go = (x, dx) => { const max = t.scrollWidth - t.clientWidth, w = th.offsetWidth; t.scrollLeft = Math.min(1, Math.max(0, (x - dx) / (bar.clientWidth - w))) * max; };
    t.addEventListener('scroll', draw, { passive: true }); addEventListener('resize', draw); draw(); setTimeout(draw, 600);
    bar.addEventListener('pointerdown', e => {
      const r = bar.getBoundingClientRect(), tr = th.getBoundingClientRect();
      const dx = e.target === th ? e.clientX - tr.left : th.offsetWidth / 2;  // за ползунок — тянем; мимо — прыгаем туда
      t.style.scrollSnapType = 'none'; bar.classList.add('drag'); bar.setPointerCapture(e.pointerId);
      go(e.clientX - r.left, dx);
      const mv = ev => go(ev.clientX - r.left, dx);
      const up = () => { bar.classList.remove('drag'); t.style.scrollSnapType = ''; bar.removeEventListener('pointermove', mv); };
      bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up, { once: true }); bar.addEventListener('pointercancel', up, { once: true });
    });
  };
  const scan = () => document.querySelectorAll('.shelf .track').forEach(attach);
  scan(); const g = document.getElementById('grid'); if (g) new MutationObserver(scan).observe(g, { childList: true, subtree: true });
})();
