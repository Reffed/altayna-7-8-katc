(window.ALT_MODES = window.ALT_MODES || {})['7-8-map'] = 'a';
/* Карта Алтая (2026-12-16): иллюстрированная карта бренда «Алтай — места и маршруты» вместо схемы.
   Исходники бренда: алтайна фото/Altai-logo.svg и Altai-logo-mobile.svg (по ~6 МБ, внутри растр) → img/map.webp (1600 px) и img/map-m.webp (телефон, 1000 px).
   Поверх — точки мест из PLACES (data.js) с рассказами; координаты — в XY (поле 1000×1020, как у карты бренда).
   Новое место: добавить в PLACES и сюда координаты; без координат точка просто не рисуется. Клики обрабатывает drawMap (app.js): точки — g.pin[data-id]. */
(() => {
  // карта есть на главной и в журнале — работаем везде, где есть #map (ниже)
  const XY = {
    firsovo: [282, 78, 'Фирсово'],      // производство — на карте бренда его нет, подписываем сами
    // точные центры точек из SVG бренда (circle cx/cy; Белуха — центр треугольника; Чуйский тракт — точка Акташ на тракте, есть на обеих картах)
    srostki: [481.3, 304.3], chemal: [518.8, 509], teletskoe: [728.8, 476.9], chuya: [718.8, 726.9], belukha: [592.4, 826],
  };
  addEventListener('DOMContentLoaded', () => {
    const box = document.getElementById('map'); if (!box || typeof PLACES === 'undefined') return;
    const pins = PLACES.filter(p => XY[p.id]).map(p => { const [x, y, label] = XY[p.id];
      return `<g class="pin m30-pin ${p.kind}" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}">
        <circle class="m30-hit" cx="${x}" cy="${y}" r="26"/><circle class="m30-ring" cx="${x}" cy="${y}" r="15"/><circle class="m30-dot" cx="${x}" cy="${y}" r="7"/>
        ${label ? `<text class="m30-lb" x="${x + 16}" y="${y + 6}">${esc(label)}</text>` : ''}</g>`; }).join('');
    box.classList.add('m30');
    box.innerHTML = `<picture><source media="(max-width: 700px)" srcset="img/map-m.webp"><img class="m30-img" src="img/map.webp" width="1600" height="1632"
        alt="Иллюстрированная карта Алтая: места и маршруты, Чуйский тракт" loading="lazy"></picture>
      <svg class="m30-svg" viewBox="0 0 1000 1020" aria-label="Места на карте">${pins}</svg>`;
    box.querySelector('[data-id="firsovo"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));   // как раньше: сначала — наше производство
  });
})();
