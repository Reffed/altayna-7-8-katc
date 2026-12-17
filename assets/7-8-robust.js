(window.ALT_MODES = window.ALT_MODES || {})['7-8-robust'] = 'a';
/* Устойчивость к контенту (стресс-проверка 2026-12-16): фото, файла которого нет, заменяется заглушкой с логотипом-горами — страница не выглядит сломанной */
(() => {
  const PH = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#F3EEE6"/><path d="M70 290 L160 170 L210 230 L250 180 L330 290 Z" fill="none" stroke="#C9B99A" stroke-width="6" stroke-linejoin="round"/><circle cx="270" cy="130" r="18" fill="none" stroke="#C9B99A" stroke-width="6"/><text x="200" y="340" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#A8977A">фото готовится</text></svg>');
  const fix = img => { if (img.dataset.fb) return; img.dataset.fb = 1; img.classList.add('img-missing'); img.removeAttribute('srcset'); img.src = PH; };
  document.addEventListener('error', e => { if (e.target.tagName === 'IMG') fix(e.target); }, true);
  const sweep = () => document.querySelectorAll('img').forEach(i => { if (i.complete && !i.naturalWidth && i.getAttribute('src')) fix(i); });
  sweep(); addEventListener('load', sweep);

  // заголовок на главной «Четыре тропы к своей коже» — число троп = число линеек
  const h = [...document.querySelectorAll('h2')].find(e => /^Четыре тропы/.test(e.textContent.trim()));
  if (h && typeof LINES !== 'undefined' && LINES.length !== 4 && window.plural) { const n = LINES.length;
    h.textContent = h.textContent.replace('Четыре тропы', (window.numWord(n) === 'Одна' ? 'Одна' : window.numWord(n)) + ' ' + window.plural(n, ['тропа', 'тропы', 'троп'])); }
})();
