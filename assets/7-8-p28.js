(window.ALT_MODES = window.ALT_MODES || {})['7-8-p28'] = 'a';
/* п.28 «Сайт.docx» — отзывы в карточке товара. ВЫБРАНА А «Лента отзывов» (Кирилл, 2026-12-16).
   Данные: window.REVIEWS (data.js или платформа) — [{ id: 'syv-lift', name, date: 'ДД.ММ.ГГГГ', stars: 1–5, skin, text, photos: ['img/…'], verified: true, reply: 'ответ бренда' }].
   Публикуются ТОЛЬКО отзывы из REVIEWS (их добавляет бренд после модерации). Пока своих нет — показываются ПРИМЕРЫ с пометкой «Пример»
   (не выдавать за настоящие). Форма — демо: отзыв сохраняется в этом браузере со статусом «На модерации», виден только автору.
   «Подтверждённая покупка» у нового отзыва — если товар есть в заказах этого покупателя (заказ хранит items). */
(() => {
  if (document.body.dataset.page !== 'product') return;
  const SKIN = ['Нормальная', 'Комбинированная', 'Сухая', 'Чувствительная', 'Жирная'];
  const SAMPLE = [
    { name: 'Имя покупателя', date: '12.12.2026', stars: 5, skin: 'Комбинированная', verified: true, photos: [],
      text: 'Пример отзыва: так будет выглядеть отзыв покупателя — впечатления о текстуре, запахе и результате после нескольких недель ухода.',
      reply: 'Пример ответа бренда: благодарим за отзыв! Так будут выглядеть ответы «Алтайны».' },
    { name: 'Имя покупателя', date: '08.12.2026', stars: 4, skin: 'Сухая', verified: true, photos: ['PHOTO'],
      text: 'Пример отзыва с фотографией: покупатель может прикрепить до 5 фото — они открываются крупно по нажатию.' },
    { name: 'Имя покупателя', date: '01.12.2026', stars: 5, skin: 'Чувствительная', verified: false, photos: [],
      text: 'Пример короткого отзыва без отметки о покупке.' },
  ];
  const SORTS = [['new', 'Сначала новые'], ['hi', 'Сначала высокая оценка'], ['lo', 'Сначала низкая оценка']];
  const KEY = 'alt2_reviews_mine';
  const mine = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const stars = (n, cls = '') => `<span class="p28-stars ${cls}" aria-label="Оценка ${n} из 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= Math.round(n) ? 'on' : ''}">★</i>`).join('')}</span>`;
  const word = n => numPl(n, ['отзыв', 'отзыва', 'отзывов']);
  const avg = a => a.length ? a.reduce((s, r) => s + r.stars, 0) / a.length : 0;
  const fmt = x => x.toFixed(1).replace('.', ',');

  addEventListener('DOMContentLoaded', () => {
    const p = byId(new URLSearchParams(location.search).get('id')) || PRODUCTS[1];
    if (!p) return;
    const real = (window.REVIEWS || []).filter(r => r.id === p.id);
    const sample = !real.length;
    const pub = sample ? SAMPLE.map(r => ({ ...r, photos: r.photos.map(f => f === 'PHOTO' ? p.img : f), sample: true })) : real;
    const n = real.length, a = avg(real);
    // ссылка под названием
    $('#product .p21-h, #product h1')?.insertAdjacentHTML('afterend', `<a class="p28-link" href="#reviews">${n ? `${stars(a)} <b>${fmt(a)}</b> · ${n} ${word(n)}` : 'Отзывы покупателей ↓'}</a>`);

    let f = 'all', sort = 'new';
    const card = r => `<li class="p28-r${r.pending ? ' pend' : ''}">
      <div class="p28-top">${stars(r.stars)}<b>${esc(r.name || 'Покупатель')}</b>${r.skin ? `<span class="p28-skin">${esc(r.skin)} кожа</span>` : ''}<time>${esc(r.date || '')}</time>
        ${r.verified ? '<span class="p28-ver">✓ Подтверждённая покупка</span>' : ''}${r.sample ? '<span class="p28-smp">Пример</span>' : ''}${r.pending ? '<span class="p28-pend">На модерации — видно только вам</span>' : ''}</div>
      <p>${esc(r.text)}</p>
      ${r.photos?.length ? `<div class="p28-ph">${r.photos.map(s => `<button type="button" data-big="${s}"><img src="${s}" alt="Фото покупателя" loading="lazy"></button>`).join('')}</div>` : ''}
      ${r.reply ? `<div class="p28-reply"><b>Ответ «Алтайны»</b><p>${esc(r.reply)}</p></div>` : ''}</li>`;
    const list = () => {
      let a2 = [...mine().filter(r => r.id === p.id).map(r => ({ ...r, pending: true })), ...pub];
      if (f === 'photo') a2 = a2.filter(r => r.photos?.length);
      else if (f !== 'all') a2 = a2.filter(r => r.skin === f);
      const d = s => s ? s.split('.').reverse().join('') : '';
      a2.sort((x, y) => sort === 'hi' ? y.stars - x.stars : sort === 'lo' ? x.stars - y.stars : (y.pending - x.pending) || d(y.date).localeCompare(d(x.date)));
      return a2.length ? a2.map(card).join('') : '<li class="p28-empty">Таких отзывов пока нет.</li>';
    };
    const skins = [...new Set(pub.map(r => r.skin).filter(Boolean))];
    const bars = [5, 4, 3, 2, 1].map(s => { const c = pub.filter(r => r.stars === s).length, w = pub.length ? Math.round(c / pub.length * 100) : 0;
      return `<li><span>${s} ★</span><i><em style="width:${w}%"></em></i><span>${c}</span></li>`; }).join('');
    const pa = avg(pub);
    const html = `<section class="p28 reveal in" id="reviews">
      <div class="p28-hd"><div><div class="eyebrow">Отзывы</div><h2>Что говорят покупатели</h2></div><button class="btn" id="p28Write">Написать отзыв</button></div>
      ${sample ? '<p class="p28-note">✎ Отзывов об этом средстве пока нет. Ниже — примеры, как будут выглядеть настоящие отзывы. Новые отзывы публикуются после проверки.</p>' : ''}
      <div class="p28-sum"><div class="p28-big"><b>${fmt(pa)}</b>${stars(pa)}<span>${sample ? 'по примерам' : `${n} ${word(n)}`}</span></div><ul class="p28-bars">${bars}</ul></div>
      <div class="p28-tools"><div class="p28-chips"><button class="chip on" data-f="all">Все</button><button class="chip" data-f="photo">С фото</button>${skins.map(s => `<button class="chip" data-f="${esc(s)}">${esc(s)}</button>`).join('')}</div>
        <div class="p28-sort"><span id="p28SortL">Сортировка</span><div class="p28-dd" id="p28Sort">
          <button type="button" class="chip p28-dd-b" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="p28SortL p28SortV"><span id="p28SortV">${SORTS[0][1]}</span><i aria-hidden="true">▾</i></button>
          <ul class="p28-dd-m" role="listbox" tabindex="-1" hidden>${SORTS.map(([v, n], i) => `<li role="option" data-v="${v}" aria-selected="${!i}" tabindex="-1">${n}</li>`).join('')}</ul></div></div></div>
      <ul class="p28-list" id="p28List">${list()}</ul>
      <form class="p28-form panel" id="p28Form" hidden>
        <h3>Ваш отзыв о средстве «${esc(fullName(p, false))}»</h3>
        <fieldset class="p28-rate"><legend>Оценка</legend><div class="p28-st">${[5, 4, 3, 2, 1].map(s => `<input type="radio" name="st" id="st${s}" value="${s}" ${s === 5 ? 'checked' : ''}><label for="st${s}" title="${s} из 5">★</label>`).join('')}</div></fieldset>
        <label for="p28Name">Имя</label><input id="p28Name" required maxlength="60" value="${esc(user()?.name || '')}">
        <label for="p28Skin">Тип кожи</label><select id="p28Skin"><option value="">Не указывать</option>${SKIN.map(s => `<option>${s}</option>`).join('')}</select>
        <label for="p28Text">Отзыв</label><textarea id="p28Text" required minlength="10" maxlength="2000" rows="5" placeholder="Что понравилось, что нет, какой результат"></textarea>
        <label for="p28Ph">Фото (до 5)</label><input id="p28Ph" type="file" accept="image/*" multiple><div class="p28-prev" id="p28Prev"></div>
        <p class="p28-rules">Отзыв появится на сайте после проверки. Мы не меняем текст отзыва, но можем не опубликовать оскорбления и рекламу.</p>
        <div class="p28-fbtn"><button class="btn">Отправить на проверку</button><button type="button" class="btn ghost" id="p28Cancel">Отмена</button></div>
      </form></section>`;
    const after = document.querySelector('.p27-cmp') || document.querySelector('section.ritual') || $('#product');
    after.insertAdjacentHTML('afterend', html);
    const S = $('#reviews'), L = $('#p28List'), F = $('#p28Form');
    const redraw = () => { L.innerHTML = list(); };
    S.querySelector('.p28-chips').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return;
      f = b.dataset.f; S.querySelectorAll('.p28-chips .chip').forEach(x => x.classList.toggle('on', x === b)); redraw(); };
    // сортировка — своё выпадающее меню в стиле сайта (вместо системного списка)
    const dd = $('#p28Sort'), ddb = dd.querySelector('.p28-dd-b'), ddm = dd.querySelector('.p28-dd-m'), opts = [...ddm.children];
    const ddOpen = on => { ddm.hidden = !on; ddb.setAttribute('aria-expanded', on); dd.classList.toggle('open', on);
      if (on) (opts.find(o => o.getAttribute('aria-selected') === 'true') || opts[0]).focus(); };
    const setSort = v => { sort = v; opts.forEach(o => o.setAttribute('aria-selected', o.dataset.v === v)); $('#p28SortV').textContent = SORTS.find(s => s[0] === v)[1]; redraw(); };
    ddb.onclick = () => ddOpen(ddm.hidden);
    ddm.onclick = e => { const o = e.target.closest('[data-v]'); if (!o) return; setSort(o.dataset.v); ddOpen(false); ddb.focus(); };
    ddm.onkeydown = e => { const i = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); opts[(i + (e.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length].focus(); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.activeElement.click(); }
      else if (e.key === 'Escape' || e.key === 'Tab') { ddOpen(false); if (e.key === 'Escape') ddb.focus(); } };
    document.addEventListener('click', e => { if (!dd.contains(e.target)) ddOpen(false); });
    $('#p28Write').onclick = () => { F.hidden = false; F.scrollIntoView({ behavior: 'smooth', block: 'start' }); $('#p28Name').focus({ preventScroll: true }); };
    $('#p28Cancel').onclick = () => { F.hidden = true; };
    // фото: уменьшаем до 900 px, чтобы поместилось в браузере
    let pics = [];
    const shrink = file => new Promise(ok => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => {
      const k = Math.min(1, 900 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k;
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .8)); }; im.onerror = () => ok(null); im.src = r.result; }; r.readAsDataURL(file); });
    $('#p28Ph').onchange = async e => { pics = (await Promise.all([...e.target.files].slice(0, 5).map(shrink))).filter(Boolean);
      $('#p28Prev').innerHTML = pics.map(s => `<img src="${s}" alt="">`).join(''); };
    F.onsubmit = e => { e.preventDefault();
      const u = user(), bought = !!u?.orders?.some(o => (o.items || []).includes(p.id));
      const r = { id: p.id, name: $('#p28Name').value.trim(), stars: +F.querySelector('[name=st]:checked').value, skin: $('#p28Skin').value,
        text: $('#p28Text').value.trim(), photos: pics, verified: bought, date: new Date().toLocaleDateString('ru-RU') };
      const all = mine(); all.unshift(r);
      try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (err) { r.photos = []; all[0] = r; localStorage.setItem(KEY, JSON.stringify(all)); }
      F.reset(); pics = []; $('#p28Prev').innerHTML = ''; F.hidden = true; f = 'all'; setSort('new');
      S.querySelectorAll('.p28-chips .chip').forEach((x, i) => x.classList.toggle('on', !i)); redraw();
      toast('Спасибо! Отзыв отправлен на проверку'); L.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    // фото крупно
    L.onclick = e => { const b = e.target.closest('[data-big]'); if (!b) return;
      document.body.insertAdjacentHTML('beforeend', `<div class="p28-lb" role="dialog" aria-label="Фото покупателя"><img src="${b.dataset.big}" alt=""><button aria-label="Закрыть">✕</button></div>`);
      const lb = document.querySelector('.p28-lb'), close = () => { lb.remove(); removeEventListener('keydown', esc1); }, esc1 = ev => ev.key === 'Escape' && close();
      lb.onclick = ev => { if (ev.target.tagName !== 'IMG') close(); }; addEventListener('keydown', esc1); };
  });
})();
