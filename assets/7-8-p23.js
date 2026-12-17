(window.ALT_MODES = window.ALT_MODES || {})['7-8-p23'] = 'a';
/* п.23 «Сайт.docx» — фотогалерея товара (выбор 2026-12-16: А «Стрелки + миниатюры» + увеличение «На весь экран»).
   Стрелки ‹ › на краях большого фото, свайп на телефоне, счётчик «2 / 4»; миниатюры остаются (подсказка, где ты; на них тоже можно нажать).
   Нажатие на фото (или ⤢) → на весь экран: стрелки, свайп, клавиши ← → Esc; увеличение — нажатие/двойной тап или пальцами, перетаскивание; закрыть — ✕, Esc, свайп вниз, клик по фону.
   Фото берутся из миниатюр (p.img, p.gallery, фото линейки) — бренд добавит фото в p.gallery, и они появятся сами. */
(() => {
  const SV = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
  const L = SV + '<path d="M15 5l-7 7 7 7"/></svg>', R = SV + '<path d="M9 5l7 7-7 7"/></svg>';
  const X = SV + '<path d="M6 6l12 12M18 6L6 18"/></svg>', Z = SV + '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>';
  const swipe = (el, cb) => {   // горизонтальный свайп (и вниз — для закрытия), вертикальную прокрутку страницы не трогаем
    let x0, y0, t0;
    el.addEventListener('touchstart', e => { if (e.touches.length !== 1) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); }, { passive: true });
    el.addEventListener('touchend', e => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Date.now() - t0 > 800) return;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) cb(dx < 0 ? 1 : -1);
      else if (dy > 80 && dy > Math.abs(dx) * 1.5) cb('down'); }, { passive: true });
  };
  window.p23Init = (box, p) => {
    const main = box.querySelector('.g-main'), img = main.querySelector('img'), btns = [...box.querySelectorAll('.g-thumbs button')];
    const S = btns.map(b => ({ src: b.dataset.src, alt: b.title || p.name, studio: b.dataset.fit === 'studio' })), n = S.length;
    let i = 0;
    main.classList.add('p23');
    main.insertAdjacentHTML('beforeend', (n > 1 ? `<button class="p23-arr p23-prev" aria-label="Предыдущее фото">${L}</button><button class="p23-arr p23-next" aria-label="Следующее фото">${R}</button><span class="p23-cnt"></span>` : '')
      + `<button class="p23-zoom" aria-label="Открыть фото на весь экран">${Z}</button>`);
    const cnt = main.querySelector('.p23-cnt');
    const show = k => { i = (k + n) % n; const s = S[i];
      img.classList.add('p23-fade');
      setTimeout(() => { img.src = s.src; img.alt = s.alt; main.classList.toggle('studio', s.studio); img.classList.remove('p23-fade'); }, 140);
      btns.forEach((b, j) => b.classList.toggle('on', j === i));
      btns[i].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
      if (cnt) cnt.textContent = `${i + 1} / ${n}`; };
    if (cnt) cnt.textContent = `1 / ${n}`;
    box.querySelector('.g-thumbs').onclick = e => { const b = e.target.closest('button'); if (b) show(btns.indexOf(b)); };
    main.addEventListener('click', e => { const a = e.target.closest('.p23-arr'); if (a) { e.stopPropagation(); show(i + (a.classList.contains('p23-next') ? 1 : -1)); return; } open(); });
    if (n > 1) swipe(main, d => { if (d !== 'down') show(i + d); });

    // ── на весь экран ──
    let lb, lbImg, lbCnt, z = 1, px = 0, py = 0;
    const apply = () => { lbImg.style.transform = `translate(${px}px, ${py}px) scale(${z})`; lb.classList.toggle('zoomed', z > 1); };
    const reset = () => { z = 1; px = py = 0; apply(); };
    const lbShow = k => { show(k); const s = S[i]; lbImg.src = s.src; lbImg.alt = s.alt; lb.classList.toggle('studio', s.studio); if (lbCnt) lbCnt.textContent = `${i + 1} / ${n}`; reset(); };
    const close = () => { lb.classList.remove('on'); document.documentElement.classList.remove('p23-lock'); document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight' && n > 1) lbShow(i + 1); else if (e.key === 'ArrowLeft' && n > 1) lbShow(i - 1); };
    function open() {
      if (!lb) {
        document.body.insertAdjacentHTML('beforeend', `<div class="p23-lb" role="dialog" aria-label="Фото товара"><div class="p23-stage"><img alt=""></div>
          <button class="p23-x" aria-label="Закрыть">${X}</button>${n > 1 ? `<button class="p23-arr p23-prev" aria-label="Предыдущее фото">${L}</button><button class="p23-arr p23-next" aria-label="Следующее фото">${R}</button><span class="p23-cnt"></span>` : ''}
          <span class="p23-hint">${matchMedia('(hover: hover)').matches ? 'нажмите на фото, чтобы увеличить' : 'двойной тап или пальцами — увеличить'}</span></div>`);
        lb = document.body.lastElementChild; lbImg = lb.querySelector('img'); lbCnt = lb.querySelector('.p23-cnt');
        const stage = lb.querySelector('.p23-stage');
        lb.addEventListener('click', e => {
          const a = e.target.closest('.p23-arr'); if (a) return lbShow(i + (a.classList.contains('p23-next') ? 1 : -1));
          if (e.target.closest('.p23-x') || e.target === stage || e.target === lb) return close();
          if (e.target === lbImg && matchMedia('(hover: hover)').matches) { if (z > 1) reset(); else { z = 2.2; const r = lbImg.getBoundingClientRect(); px = (r.left + r.width / 2 - e.clientX) * 1.2; py = (r.top + r.height / 2 - e.clientY) * 1.2; apply(); } }
        });
        // ПК: при увеличении фото «едет» за мышкой
        stage.addEventListener('mousemove', e => { if (z <= 1) return; const r = stage.getBoundingClientRect(), w = lbImg.offsetWidth, h = lbImg.offsetHeight;
          px = -((e.clientX - r.left) / r.width - .5) * w * (z - 1); py = -((e.clientY - r.top) / r.height - .5) * h * (z - 1); apply(); });
        // телефон: двойной тап, щипок двумя пальцами, перетаскивание; свайп — листать, вниз — закрыть
        let last = 0, pinch = null, drag = null;
        stage.addEventListener('touchstart', e => {
          if (e.touches.length === 2) { const [a, b] = e.touches; pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), z }; }
          else if (z > 1) drag = { x: e.touches[0].clientX - px, y: e.touches[0].clientY - py };
          if (e.touches.length === 1) { const t = Date.now(); if (t - last < 300) { z > 1 ? reset() : (z = 2.5, apply()); last = 0; } else last = t; }
        }, { passive: true });
        stage.addEventListener('touchmove', e => {
          if (pinch && e.touches.length === 2) { e.preventDefault(); const [a, b] = e.touches; z = Math.min(4, Math.max(1, pinch.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinch.d)); if (z === 1) px = py = 0; apply(); }
          else if (drag && z > 1) { e.preventDefault(); px = e.touches[0].clientX - drag.x; py = e.touches[0].clientY - drag.y; apply(); }
        }, { passive: false });
        stage.addEventListener('touchend', e => { if (e.touches.length < 2) pinch = null; if (!e.touches.length) drag = null; });
        swipe(stage, d => { if (z > 1) return; if (d === 'down') close(); else if (n > 1) lbShow(i + d); });
      }
      lbShow(i); lb.classList.add('on'); document.documentElement.classList.add('p23-lock'); document.addEventListener('keydown', key);
      lb.querySelector('.p23-x').focus({ preventScroll: true });
    }
  };
})();
