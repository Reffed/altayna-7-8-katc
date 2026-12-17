(window.ALT_MODES = window.ALT_MODES || {})['7-8-p19'] = 'c';
/* п.19 «Сайт.docx» — смена фото на карточке товара (В «Шторка вбок», выбор 2026-12-15).
   Второе фото: p.hover (если задано), иначе 2-й снимок из p.gallery (1-й обычно повторяет главное фото), иначе фото линейки.
   Пришлёт бренд снимки — добавить товару gallery (или hover: 'img/…'), подхватится само.
   Компьютер: наводим курсор — второе фото выезжает слева направо, уводим — уезжает обратно.
   Телефон (нет наведения): фото листаются пальцем, под ними 2 точки; нажатие открывает товар. */
(() => {
  if (typeof card !== 'function' || typeof lineOf !== 'function') return;
  const second = p => {
    if (p.hover) return { src: p.hover, studio: true };
    const gl = p.gallery || [], g = gl[1] || gl[0];
    if (g) return { src: g[0], studio: true };
    const l = lineOf(p.line);
    return l && l.photo && l.photo !== p.img ? { src: l.photo, studio: false } : null;
  };
  const orig = card;
  card = function (p) {
    const html = orig(p), s = second(p);
    if (!s) return html;
    return html.replace(/<a class="pic"([^>]*)>(<img[^>]*>)<\/a>/, (m, attrs, img) =>
      `<a class="pic p19"${attrs}><span class="p19-strip">${img}<img class="p19-2${s.studio ? ' studio' : ''}" src="${s.src}" alt="" loading="lazy"></span><span class="p19-dots" aria-hidden="true"><i class="on"></i><i></i></span></a>`);
  };
  // телефон: точки следят за листанием (карточки дорисовываются фильтрами — слушаем на документе)
  document.addEventListener('scroll', e => {
    const s = e.target; if (!s.classList || !s.classList.contains('p19-strip')) return;
    const i = Math.round(s.scrollLeft / Math.max(1, s.clientWidth));
    s.nextElementSibling.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k === i));
  }, { capture: true, passive: true });
})();
