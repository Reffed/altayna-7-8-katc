(window.ALT_MODES = window.ALT_MODES || {})['7-8-p27'] = 'v';
/* п.27 «Сайт.docx» — рекомендации в карточке товара. ВЫБРАН В (Кирилл, 2026-12-16):
   «Дополните уход» — блок ритуала линейки + средства для тела/лица с теми же экстрактами (ряд карточек);
   «Сравните» — таблица средств того же вида (сыворотки / кремы / пенки / для рук / для ног): для кого, чем отличается, экстракты, объём, цена, «В корзину».
   Задать вручную для любого средства (data.js): with: ['id', …] — «Дополните уход», compare: ['id', …] — «Сравните» (текущее добавится само). */
(() => {
  if (document.body.dataset.page !== 'product') return;
  addEventListener('DOMContentLoaded', () => {   // после того как shop7.js нарисовал карточку
    const p = byId(new URLSearchParams(location.search).get('id')) || PRODUCTS[1];
    if (!p) return;
    const P = window.P15 || { plantsOf: () => [], PL: {} };
    const pl = x => P.plantsOf(x) || [];
    // общие экстракты; у средства без пересечений (крем вокруг глаз) — по экстрактам всей его линейки
    const linePl = x => [...new Set(PRODUCTS.filter(y => y.line === x.line).flatMap(pl))];
    const share = (a, b) => pl(a).filter(k => pl(b).includes(k)).length || (isBody(a) ? 0 : linePl(a).filter(k => pl(b).includes(k)).length / 10);
    const ids = a => (a || []).map(byId).filter(Boolean);
    const isBody = x => x.line === 'body';

    // ---------- «Дополните уход» ----------
    let more = ids(p.with);
    if (!p.with) {
      const pool = PRODUCTS.filter(x => x.id !== p.id && (isBody(p) ? true : isBody(x)) && !(isBody(p) && !isBody(x) && x.line === p.line));
      more = pool.map(x => [x, share(p, x)]).filter(([x, n]) => n > 0 && (isBody(p) ? kindOf(x) !== kindOf(p) : true))
        .sort((a, b) => b[1] - a[1] || isBody(b[0]) - isBody(a[0])).slice(0, isBody(p) ? 4 : 2).map(([x]) => x);
    }
    const mini = x => `<li class="p27-c"><a href="product.html?id=${x.id}"><img src="${x.img}" alt="" loading="lazy"></a>
      <div><small>${isBody(x) ? 'Уход для тела' : esc(lineOf(x.line)?.short || '')}</small><a href="product.html?id=${x.id}">${esc(fullName(x, false))}</a><span>${rub(x.price)}</span></div>
      <button class="p27-add" data-add="${x.id}" aria-label="В корзину: ${esc(fullName(x, false))}">+</button></li>`;
    const why = isBody(p) ? 'С теми же алтайскими экстрактами' : 'И для тела — с теми же алтайскими экстрактами';
    const row = more.length ? `<div class="p27-more"><div class="p27-sub">${why}</div><ul class="p27-row">${more.map(mini).join('')}</ul></div>` : '';
    const rit = document.querySelector('section.ritual');
    if (rit) {
      const eb = rit.querySelector('.r-h .eyebrow'); if (eb) eb.textContent = 'Дополните уход · ' + eb.textContent;
      rit.insertAdjacentHTML('beforeend', row);
    } else if (row) {
      $('#product').insertAdjacentHTML('afterend', `<section class="ritual p27-solo reveal in" style="--c:${lineOf(p.line)?.color || 'var(--gold)'}">
        <div class="r-h"><div><div class="eyebrow">Дополните уход</div><h2>Что взять вместе</h2></div></div>${row}</section>`);
    }

    // ---------- «Сравните» ----------
    let cmp = p.compare ? [p, ...ids(p.compare).filter(x => x.id !== p.id)] : PRODUCTS.filter(x => kindOf(x) === kindOf(p));
    const rel = $('#relTrack'), head = rel?.closest('.wrap')?.querySelector('.head-row'), btns = $('#relBtns');
    if (cmp.length < 2) { head?.remove(); rel?.remove(); return; }
    const what = { penka: 'пенки', syv: 'сыворотки', krem: 'кремы для лица', eye: 'кремы вокруг глаз', ruki: 'кремы для рук', nogi: 'кремы для ног' }[kindOf(p)] || 'средства';
    const who = x => isBody(x) ? (x.name.replace(/^Крем для (рук|ног)\s*/, '') || '—') : esc(lineOf(x.line)?.name || '—');
    const cell = (x, h) => `<td class="${x.id === p.id ? 'cur' : ''}">${h}</td>`;
    const tr = (name, f) => `<tr><th scope="row">${name}</th>${cmp.map(x => cell(x, f(x))).join('')}</tr>`;
    const html = `<section class="p27-cmp reveal in"><div class="p27-hd"><div class="eyebrow">Сравните</div><h2>Все ${what} Алтайны</h2>
        <p>Чем они отличаются — коротко, в одной таблице.${cmp.length > 2 ? ' <span class="p27-swipe">Листайте таблицу вбок →</span>' : ''}</p></div>
      <div class="p27-scroll" tabindex="0" aria-label="Таблица сравнения"><table class="p27-t" style="--n:${cmp.length}">
        <thead><tr><td></td>${cmp.map(x => `<th scope="col" class="${x.id === p.id ? 'cur' : ''}" style="--c:${lineOf(x.line)?.color || 'var(--gold)'}">
          ${x.id === p.id ? '<span class="p27-now">Вы смотрите</span>' : ''}<a href="product.html?id=${x.id}"><img src="${x.img}" alt="" loading="lazy"><b>${esc(isBody(x) ? x.name : lineOf(x.line)?.short || x.name)}</b></a></th>`).join('')}</tr></thead>
        <tbody>
          ${tr('Для кого', who)}
          ${tr('Чем отличается', x => x.feat ? esc(x.feat) : '<i class="p27-na">✎ готовит бренд</i>')}
          ${tr('Алтайские экстракты', x => pl(x).map(k => P.PL[k][0]).join(', ') || '—')}
          ${tr('Объём', x => x.vol)}
          ${tr('Цена', x => `<b>${rub(x.price)}</b>`)}
          <tr class="p27-buy"><th scope="row"></th>${cmp.map(x => cell(x, `<button class="btn small" data-add="${x.id}">В корзину</button>`)).join('')}</tr>
        </tbody></table></div></section>`;
    if (rel) { head?.remove(); btns?.remove(); rel.insertAdjacentHTML('beforebegin', html); rel.remove(); }
    else document.querySelector('section.ritual, #product').insertAdjacentHTML('afterend', html);

    document.addEventListener('click', e => {
      const b = e.target.closest('[data-add]'); if (!b || !b.closest('.p27-cmp, .p27-more')) return;
      const x = byId(b.dataset.add); if (!x) return;
      typeof addToCart === 'function' ? addToCart(x.id, 1) : (cart.add(x.id, 1), toast(`${fullName(x, false)} в корзине`));
    });
  });
})();
