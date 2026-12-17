(window.ALT_MODES = window.ALT_MODES || {})['7-8-kat'] = 'c';
/* Каталог по категориям (переписка Игоря, 2026-12-17).
   «Всё» — полный каталог без деления на линейки; категории — лицо, тело, гидролаты, соль, свечи…
   Новая категория = одна строка в CATS, новый товар = строка в PRODUCTS с cat/kind (пустая категория не показывается).
   Режимы window.ALT_MODES['7-8-kat']: a «Вкладки категорий», b «Фильтры сбоку», c «Один каталог с разделами».
   Подключается ПОСЛЕДНИМ (SUB last=True в build7x): P15 и fullName уже есть. */
(() => {
  const MODE = (window.ALT_MODES || {})['7-8-kat'] || 'a';
  const PAGE = 12;

  // ---------- заглушки фото (бренд пришлёт свои — заменить img у товара) ----------
  const PH = (draw, bg) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="${bg}"/>${draw}<text x="200" y="372" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" fill="#8a7d6b">фото готовит бренд</text></svg>`);
  const IMG_CANDLE = PH(`<ellipse cx="200" cy="318" rx="92" ry="12" fill="#e6d6bf"/><rect x="122" y="168" width="156" height="150" rx="14" fill="#f3e6d3" stroke="#c9a77c" stroke-width="4"/><rect x="122" y="214" width="156" height="58" fill="#d9b88f"/><text x="200" y="250" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#5c4630">Алтайна</text><line x1="200" y1="168" x2="200" y2="140" stroke="#5c4630" stroke-width="4"/><path d="M200 82c18 22 20 40 0 58-20-18-18-36 0-58z" fill="#f2a541"/><path d="M200 104c8 10 9 20 0 30-9-10-8-20 0-30z" fill="#ffe08a"/>`, '#fbf5ec');
  const IMG_SALT = PH(`<ellipse cx="200" cy="320" rx="100" ry="12" fill="#dfe5ef"/><path d="M128 150h144l-8 160a12 12 0 0 1-12 11H148a12 12 0 0 1-12-11z" fill="#ffffff" stroke="#9fb0cc" stroke-width="4"/><rect x="120" y="126" width="160" height="30" rx="8" fill="#b9c7de"/><g fill="#d5def0"><rect x="150" y="250" width="22" height="22" transform="rotate(20 161 261)"/><rect x="186" y="262" width="26" height="26" transform="rotate(-15 199 275)"/><rect x="224" y="246" width="20" height="20" transform="rotate(35 234 256)"/><rect x="166" y="284" width="18" height="18" transform="rotate(-30 175 293)"/><rect x="214" y="284" width="24" height="24" transform="rotate(10 226 296)"/></g><circle cx="190" cy="226" r="6" fill="#e8b4c8"/><circle cx="214" cy="232" r="5" fill="#f3d27a"/><circle cx="200" cy="214" r="4" fill="#b7d3a8"/>`, '#f3f6fb');

  // ---------- «линейки» новых категорий: только для цвета/подписи карточки и страницы товара; в LINES не входят ----------
  window.XLINES = [
    { id: 'hydro', short: 'Гидролаты', name: 'цветочные и хвойные воды для лица и волос', color: '#3F8F80', tint: '#E2F3EF', photo: 'img/pb-zizifora.webp', bare: true,
      about: 'Гидролаты из алтайских цветов и хвои: освежают и тонизируют кожу лица, ухаживают за волосами.', ingr: [] },
    { id: 'salt', short: 'Соль для ванны', name: 'соль лечебного озера', color: '#6E84AA', tint: '#E8EDF5', photo: IMG_SALT, bare: true,
      about: 'Соль лечебного озера — с лечебной грязью, экстрактами, сухоцветами и молоком. Новая упаковка — скоро.', ingr: [] },
    { id: 'candle', short: 'Свечи', name: 'ароматические свечи для дома', color: '#A8743F', tint: '#F6ECE2', photo: IMG_CANDLE, bare: true,
      about: 'Ароматы алтайских мест: Катунь, Уймонская долина, Чарышский лес, гора Бабырган.', ingr: [] },
  ];

  // ---------- категории (порядок = порядок показа; пустые скрыты) ----------
  const CATS = window.CATS = [
    { id: 'face', name: 'Уход за лицом', photo: 'img/norm-skin.webp', about: 'Пенки, сыворотки и кремы трёх линеек — подберите уход под свой тип кожи.' },
    { id: 'body', name: 'Уход за телом', photo: 'img/telo.webp', about: 'Кремы для рук и ног с маслами ши, кокоса и виноградной косточки и экстрактами алтайских растений.' },
    { id: 'hydro', name: 'Гидролаты', photo: 'img/pb-zizifora.webp', about: 'Цветочные и хвойные воды алтайских растений — для лица и волос.' },
    { id: 'salt', name: 'Соль для ванны', photo: IMG_SALT, about: 'Соль лечебного озера в новых форматах — скоро в продаже.' },
    { id: 'candle', name: 'Ароматические свечи', photo: IMG_CANDLE, about: 'Свечи с ароматами алтайских мест.' },
    { id: 'hair', name: 'Уход за волосами', about: 'Шампуни и бальзамы.' },       // появятся товары с cat:'hair' — раздел покажется сам
    { id: 'shower', name: 'Душ и мыло', about: 'Гели для душа, твёрдое и жидкое мыло.' },
  ];
  const KINDS = { penka: 'Пенки для умывания', syv: 'Сыворотки', krem: 'Кремы для лица', eye: 'Для кожи вокруг глаз', ruki: 'Кремы для рук', nogi: 'Кремы для ног',
    hydro: 'Гидролаты', salt: 'Соль для ванны', candle: 'Свечи' };

  // ---------- новые товары (названия — с витрины glavparfumer.ru; цены условные, объёмы и тексты ждём от бренда) ----------
  const NEW = [
    { id: 'hydro-yablonya', cat: 'hydro', kind: 'hydro', line: 'hydro', name: 'Гидролат из цветов дикой алтайской яблони', price: 590, img: 'img/pb-yablonya.webp', plants: ['yablonya'] },
    { id: 'hydro-zizifora', cat: 'hydro', kind: 'hydro', line: 'hydro', name: 'Гидролат из цветов алтайской зизифоры', price: 590, img: 'img/pb-zizifora.webp', plants: ['zizifora'] },
    { id: 'hydro-cheryomuha', cat: 'hydro', kind: 'hydro', line: 'hydro', name: 'Гидролат из цветов алтайской черёмухи', price: 590, img: 'img/pb-cheryomuha.webp', plants: ['cheryomuha'] },
    { id: 'hydro-pihta', cat: 'hydro', kind: 'hydro', line: 'hydro', name: 'Гидролат из хвои алтайской пихты', price: 590, img: 'img/pb-pihta.webp', plants: ['pihta'] },
    { id: 'svecha-katun', cat: 'candle', kind: 'candle', line: 'candle', name: 'Свеча ароматическая «Дым над Катунью»', price: 1290, img: IMG_CANDLE },
    { id: 'svecha-uymon', cat: 'candle', kind: 'candle', line: 'candle', name: 'Свеча ароматическая «Цветущий Уймон»', price: 1290, img: IMG_CANDLE },
    { id: 'svecha-charysh', cat: 'candle', kind: 'candle', line: 'candle', name: 'Свеча ароматическая «Чарышский лес»', price: 1290, img: IMG_CANDLE },
    { id: 'svecha-babyrgan', cat: 'candle', kind: 'candle', line: 'candle', name: 'Свеча ароматическая «Осенний Бабырган»', price: 1290, img: IMG_CANDLE },
    { id: 'sol-gryaz', cat: 'salt', kind: 'salt', line: 'salt', name: 'Соль для ванны с лечебной грязью', price: null, soon: true, img: IMG_SALT },
    { id: 'sol-gryaz-ekstr', cat: 'salt', kind: 'salt', line: 'salt', name: 'Соль для ванны с лечебной грязью и экстрактами', price: null, soon: true, img: IMG_SALT },
    { id: 'sol-suhocvety', cat: 'salt', kind: 'salt', line: 'salt', name: 'Соль озёрная с сухоцветами', price: null, soon: true, img: IMG_SALT },
    { id: 'sol-moloko', cat: 'salt', kind: 'salt', line: 'salt', name: 'Молочное SPA: соль, сухое молоко и экстракты', price: null, soon: true, img: IMG_SALT },
  ];
  NEW.forEach(p => { if (!byId(p.id)) PRODUCTS.push({ type: 'other', vol: '', new: true, ...p }); });

  // растения гидролатов — в словарь созвездий (поиск и фильтр по растению)
  if (window.P15) {
    const D = '✎ Описание растения готовит бренд.';
    Object.assign(P15.PL, { yablonya: ['Дикая яблоня', D, 'цветами дикой яблони'], zizifora: ['Зизифора', D, 'зизифорой'], cheryomuha: ['Черёмуха', D, 'черёмухой'] }, P15.PL);
    NEW.forEach(p => { if (p.plants && !P15.COMP[p.id]) P15.COMP[p.id] = p.plants; });
  }
  // полное название: у новых категорий без «линейки» в кавычках и без пустого объёма
  const fn0 = window.fullName;
  window.fullName = (p, vol = true) => (lineOf(p.line) || {}).bare || !p.vol ? p.name + (vol && p.vol ? ', ' + p.vol : '') : fn0 ? fn0(p, vol) : p.name;
  // «скоро в продаже» — в корзину не кладём
  const add0 = window.addToCart;
  window.addToCart = function (id) { if (byId(id)?.soon) { toast('Скоро в продаже — бренд меняет упаковку'); return; } return add0.apply(this, arguments); };

  // ---------- общие помощники ----------
  const FACE_KINDS = ['penka', 'syv', 'krem', 'eye'];
  const catOf = p => p.cat || (p.line === 'body' ? 'body' : LINES.some(l => l.id === p.line) ? 'face' : 'other');
  const kindX = p => p.kind || (FACE_KINDS.includes(p.id.split('-')[0]) ? p.id.split('-')[0] : p.type === 'hands' ? 'ruki' : p.type === 'feet' ? 'nogi' : 'other');
  const plantsX = p => window.P15 ? P15.plantsOf(p) : [];
  const plantName = k => (window.P15 && P15.PL[k] || [k])[0];
  const catName = id => (CATS.find(c => c.id === id) || { name: 'Другое' }).name;
  const faceLines = () => LINES.filter(l => l.id !== 'body' && PRODUCTS.some(p => p.line === l.id));
  const cats = () => CATS.filter(c => PRODUCTS.some(p => catOf(p) === c.id));
  const nw = n => n + ' ' + numPl(n, ['средство', 'средства', 'средств']);
  const norm = s => String(s).toLowerCase().replace(/ё/g, 'е');
  const hay = p => norm([p.name, (lineOf(p.line) || {}).short, (lineOf(p.line) || {}).name, KINDS[kindX(p)], catName(catOf(p)), ...plantsX(p).map(plantName)].join(' '));
  const matchQ = (p, q) => !q || norm(q).split(/\s+/).filter(Boolean).every(w => hay(p).includes(w.length > 4 ? w.slice(0, -2) : w));
  const ORDER = id => { const i = CATS.findIndex(c => c.id === id); return i < 0 ? 99 : i; };
  const SORTS = { pop: 'Сначала хиты', new: 'Сначала новинки', cheap: 'Сначала дешевле', exp: 'Сначала дороже' };
  const sortList = (r, sort) => {
    const base = (a, b) => ORDER(catOf(a)) - ORDER(catOf(b)) || PRODUCTS.indexOf(a) - PRODUCTS.indexOf(b);
    const pr = p => p.price == null ? Infinity : p.price;
    const f = { pop: (a, b) => (b.hit ? 1 : 0) - (a.hit ? 1 : 0) || (a.soon ? 1 : 0) - (b.soon ? 1 : 0) || base(a, b),
      new: (a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0) || (a.soon ? 1 : 0) - (b.soon ? 1 : 0) || base(a, b),
      cheap: (a, b) => pr(a) - pr(b) || base(a, b), exp: (a, b) => (b.price ?? -1) - (a.price ?? -1) || base(a, b) }[sort] || base;
    return r.slice().sort(f);
  };
  // карточка: метки «Новинка» / «Скоро», у «скоро» вместо цены — надпись
  const cardX = p => {
    let h = card(p);
    if (p.soon) h = h.replace(/<div class="row">[\s\S]*?<\/div>/, '<div class="row kat-soon-row"><span>Скоро · новая упаковка</span></div>');
    const tag = p.soon ? '<span class="tag kat-tag-soon">Скоро</span>' : p.new && !p.hit ? '<span class="tag kat-tag-new">Новинка</span>' : '';
    return tag ? h.replace(/^(\s*<article[^>]*>)/, '$1' + tag) : h;
  };
  const SEARCH_ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>';
  const sortSel = sort => `<label class="sort"><span>Порядок</span><select class="kat-sort">${Object.entries(SORTS).map(([k, t]) => `<option value="${k}" ${k === sort ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const searchBox = q => `<label class="kat-search">${SEARCH_ICO}<input type="search" placeholder="Найти: крем, пихта, гидролат…" value="${esc(q)}" aria-label="Поиск по каталогу"></label>`;
  const empty = () => `<div class="kat-empty"><b>Ничего не нашлось</b><span>Попробуйте другое слово или сбросьте фильтры.</span><button class="btn small kat-reset" type="button">Сбросить всё</button></div>`;

  // ---------- состояние из адреса (старые ссылки ?line= и ?ingr= работают) ----------
  const st = { cat: 'all', line: 'all', kind: 'all', q: qs.get('q') || '', sort: 'pop', ingr: '', shown: PAGE,
    f: { cat: new Set(), kind: new Set(), line: new Set(), plant: new Set(), price: new Set() } };
  {
    const c = qs.get('cat'), l = qs.get('line'), t = qs.get('type'), k = qs.get('kind'), g = qs.get('ingr');
    if (c && CATS.some(x => x.id === c)) st.cat = c;
    if (l === 'body') st.cat = 'body';
    else if (l && LINES.some(x => x.id === l)) { st.cat = 'face'; st.line = l; }
    if (t === 'hands') { st.cat = 'body'; st.kind = 'ruki'; } else if (t === 'feet') { st.cat = 'body'; st.kind = 'nogi'; } else if (t === 'face' && st.cat === 'all') st.cat = 'face';
    if (k && KINDS[k]) st.kind = k;
    if (g && (!window.P15 || P15.PL[g])) st.ingr = g;
    window.p15ok = null;   // подборку по растению ведёт этот модуль
    if (st.cat !== 'all') st.f.cat.add(st.cat);
    if (st.line !== 'all') st.f.line.add(st.line);
    if (st.kind !== 'all') st.f.kind.add(st.kind);
    if (st.ingr) st.f.plant.add(st.ingr);
  }
  const saveUrl = () => {
    const q = new URLSearchParams();
    if (MODE === 'b') {
      if (st.f.cat.size === 1) q.set('cat', [...st.f.cat][0]);
      if (st.f.line.size === 1) q.set('line', [...st.f.line][0]);
      if (st.f.plant.size === 1) q.set('ingr', [...st.f.plant][0]);
    } else {
      if (st.cat !== 'all') q.set('cat', st.cat);
      if (st.line !== 'all') q.set('line', st.line);
      if (st.kind !== 'all') q.set('kind', st.kind);
      if (st.ingr) q.set('ingr', st.ingr);
    }
    if (st.q) q.set('q', st.q);
    history.replaceState(null, '', 'catalog.html' + (q.toString() ? '?' + q : ''));
  };

  // фильтр для режимов А и В
  const listAC = () => sortList(PRODUCTS.filter(p => (st.cat === 'all' || catOf(p) === st.cat) && (st.line === 'all' || p.line === st.line)
    && (st.kind === 'all' || kindX(p) === st.kind) && (!st.ingr || plantsX(p).includes(st.ingr)) && matchQ(p, st.q)), st.sort);

  const plantBar = () => st.ingr ? `<div class="kat-plant"><span>Средства с <b>${esc((window.P15 && P15.PL[st.ingr] || ['', '', plantName(st.ingr)])[2])}</b></span><button type="button" class="kat-x" data-x="ingr" aria-label="Убрать растение">✕</button></div>` : '';

  // ---------- страница каталога ----------
  pages.catalog = function () {
    const f1 = $('#f1'), f2 = $('#f2'), g0 = $('#grid'), about = $('#lineAbout');
    const box = document.createElement('div'); box.className = 'kat kat-' + MODE; box.id = 'kat';
    f1.replaceWith(box); f2.remove(); g0.remove();
    const setAbout = () => {
      const c = CATS.find(x => x.id === st.cat), l = st.line !== 'all' && lineOf(st.line);
      about.textContent = l ? l.about : c ? c.about : `Вся косметика «Алтайны» в одном каталоге: ${nw(PRODUCTS.length)} в ${cats().length} ${numPl(cats().length, ['разделе', 'разделах', 'разделах'])}.`;
    };
    ({ a: modeA, b: modeB, c: modeC }[MODE] || modeA)(box, setAbout);
  };

  // ===== А «Вкладки категорий»: вкладки разделов → уточнение (линейка/вид) → поиск и порядок → общая сетка, «Показать ещё» =====
  function modeA(box, setAbout) {
    const drawControls = () => {
      const cs = cats(), inCat = PRODUCTS.filter(p => st.cat === 'all' || catOf(p) === st.cat);
      const kinds = [...new Set(inCat.filter(p => st.line === 'all' || p.line === st.line).map(kindX))].filter(k => KINDS[k]);
      const lines = st.cat === 'face' ? faceLines() : [];
      box.innerHTML = `
        <nav class="kat-cats" aria-label="Разделы каталога">${[{ id: 'all', name: 'Все средства' }, ...cs].map(c => `<button type="button" class="kat-cat ${c.id === st.cat ? 'on' : ''}" data-cat="${c.id}">${esc(c.name)}<span class="kat-n">${c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => catOf(p) === c.id).length}</span></button>`).join('')}</nav>
        ${lines.length || kinds.length > 1 ? `<div class="kat-sub">
          ${lines.length ? `<div class="kat-group"><span class="kat-gl">Линейка</span><div class="chips-row">${[{ id: 'all', short: 'Все' }, ...lines].map(l => `<button type="button" class="chip ${l.id === st.line ? 'on' : ''}" data-line="${l.id}" ${l.color ? `style="--c:${l.color}"` : ''}>${l.color ? '<i class="kat-dot"></i>' : ''}${esc(l.short)}</button>`).join('')}</div></div>` : ''}
          ${kinds.length > 1 ? `<div class="kat-group"><span class="kat-gl">Средство</span><div class="chips-row">${[['all', 'Все'], ...kinds.map(k => [k, KINDS[k]])].map(([k, t]) => `<button type="button" class="chip ${k === st.kind ? 'on' : ''}" data-kind="${k}">${esc(t)}</button>`).join('')}</div></div>` : ''}
        </div>` : ''}
        <div class="kat-tools">${searchBox(st.q)}<span class="cnt" id="katCnt"></span>${sortSel(st.sort)}</div>
        ${plantBar()}
        <div class="grid g7" id="grid"></div><div class="kat-more" id="katMore"></div>`;
      bindTools(box, drawGrid);
      skyFx($('#grid'));
      setAbout(); drawGrid();
    };
    const drawGrid = () => {
      const r = listAC();
      $('#katCnt').textContent = nw(r.length);
      $('#grid').innerHTML = r.slice(0, st.shown).map(cardX).join('') || empty();
      moreBtn($('#katMore'), r.length);
      saveUrl();
    };
    box.addEventListener('click', e => {
      const c = e.target.closest('[data-cat]'), l = e.target.closest('[data-line]'), k = e.target.closest('[data-kind]');
      if (c) { st.cat = c.dataset.cat; st.line = 'all'; st.kind = 'all'; }
      else if (l) { st.line = l.dataset.line; if (st.kind !== 'all' && !PRODUCTS.some(p => p.line === st.line && kindX(p) === st.kind)) st.kind = 'all'; }
      else if (k) st.kind = k.dataset.kind;
      else return commonClick(e, drawControls, drawGrid);
      st.shown = PAGE; drawControls();
    });
    drawControls();
  }

  // ===== Б «Фильтры сбоку»: плитки разделов + фильтры с галочками (на телефоне — шторка снизу) =====
  function modeB(box, setAbout) {
    const PRICES = [['lo', 'до 500 ₽', p => p.price != null && p.price < 500], ['mid', '500–1 000 ₽', p => p.price != null && p.price >= 500 && p.price <= 1000], ['hi', 'от 1 000 ₽', p => p.price != null && p.price > 1000], ['soon', 'Скоро в продаже', p => p.soon]];
    const test = {
      cat: (p, s) => s.has(catOf(p)), kind: (p, s) => s.has(kindX(p)), line: (p, s) => s.has(p.line),
      plant: (p, s) => plantsX(p).some(k => s.has(k)), price: (p, s) => PRICES.some(([k, , f]) => s.has(k) && f(p)),
    };
    const pass = (p, skip) => Object.keys(test).every(g => g === skip || !st.f[g].size || test[g](p, st.f[g])) && matchQ(p, st.q);
    const list = () => sortList(PRODUCTS.filter(p => pass(p)), st.sort);
    const opts = () => ({
      cat: cats().map(c => [c.id, c.name]),
      kind: [...new Set(PRODUCTS.map(kindX))].filter(k => KINDS[k]).sort((a, b) => ORDER(catOf(PRODUCTS.find(p => kindX(p) === a))) - ORDER(catOf(PRODUCTS.find(p => kindX(p) === b)))).map(k => [k, KINDS[k]]),
      line: faceLines().map(l => [l.id, l.short + ' · ' + l.name, l.color]),
      plant: window.P15 ? [...new Set(PRODUCTS.flatMap(plantsX))].sort((a, b) => plantName(a).localeCompare(plantName(b), 'ru')).map(k => [k, plantName(k)]) : [],
      price: PRICES.filter(([, , f]) => PRODUCTS.some(f)).map(([k, t]) => [k, t]),
    });
    const TITLES = { cat: 'Раздел', kind: 'Средство', line: 'Линейка для лица', plant: 'Растение в составе', price: 'Цена' };
    const nActive = () => Object.values(st.f).reduce((s, x) => s + x.size, 0);
    box.innerHTML = `
      <div class="kat-tiles">${[{ id: 'all', name: 'Все средства' }, ...cats()].map(c => `<button type="button" class="kat-tile" data-tile="${c.id}">
        ${c.photo ? `<img src="${c.photo}" alt="" loading="lazy">` : '<span class="kat-tile-all">✦</span>'}<span><b>${esc(c.name)}</b><small>${nw(c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => catOf(p) === c.id).length)}</small></span></button>`).join('')}</div>
      <div class="kat-tools">${searchBox(st.q)}<button type="button" class="btn small kat-fbtn" id="katF">Фильтры<span id="katFn"></span></button><span class="cnt" id="katCnt"></span>${sortSel(st.sort)}</div>
      <div class="kat-active" id="katAct"></div>
      <div class="kat-body"><aside class="kat-side" id="katSide" aria-label="Фильтры"></aside><div class="kat-main"><div class="grid g7" id="grid"></div><div class="kat-more" id="katMore"></div></div></div>`;
    const side = $('#katSide');
    const drawSide = () => {
      const o = opts();
      side.innerHTML = `<div class="kat-side-h"><b>Фильтры</b><button type="button" class="kat-close" id="katClose" aria-label="Закрыть">✕</button></div>
        ${Object.keys(TITLES).filter(g => o[g].length > 1 || st.f[g].size).map(g => `<fieldset class="kat-fs"><legend>${TITLES[g]}</legend>${o[g].map(([k, t, c]) => {
          const n = PRODUCTS.filter(p => pass(p, g) && test[g](p, new Set([k]))).length, on = st.f[g].has(k);
          return `<label class="kat-ck ${!n && !on ? 'off' : ''}"><input type="checkbox" data-g="${g}" value="${k}" ${on ? 'checked' : ''}><span class="kat-box"></span>${c ? `<i class="kat-dot" style="--c:${c}"></i>` : ''}<span class="kat-ckt">${esc(t)}</span><em>${n}</em></label>`;
        }).join('')}</fieldset>`).join('')}
        <div class="kat-side-f"><button type="button" class="btn small kat-reset">Сбросить</button><button type="button" class="btn small kat-show" id="katShow"></button></div>`;
    };
    const drawGrid = () => {
      const r = list(), na = nActive();
      $('#katCnt').textContent = nw(r.length);
      $('#katFn').textContent = na ? ' · ' + na : '';
      if ($('#katShow')) $('#katShow').textContent = 'Показать ' + nw(r.length);
      $('#katAct').innerHTML = na || st.q ? [...Object.entries(st.f).flatMap(([g, s]) => [...s].map(k => {
        const t = (opts()[g].find(o => o[0] === k) || [k, k])[1];
        return `<button type="button" class="kat-chipx" data-g="${g}" data-k="${k}">${esc(t)} <span aria-hidden="true">✕</span></button>`;
      })), st.q ? `<button type="button" class="kat-chipx" data-x="q">«${esc(st.q)}» <span aria-hidden="true">✕</span></button>` : '', '<button type="button" class="kat-clear kat-reset">Сбросить всё</button>'].join('') : '';
      box.querySelectorAll('[data-tile]').forEach(t => t.classList.toggle('on', t.dataset.tile === 'all' ? !st.f.cat.size : st.f.cat.size === 1 && st.f.cat.has(t.dataset.tile)));
      $('#grid').innerHTML = r.slice(0, st.shown).map(cardX).join('') || empty();
      moreBtn($('#katMore'), r.length);
      st.cat = st.f.cat.size === 1 ? [...st.f.cat][0] : 'all'; st.line = st.f.line.size === 1 ? [...st.f.line][0] : 'all'; setAbout();
      saveUrl();
    };
    // края прокрутки: плавное затухание сверху/снизу, только если там ещё есть пункты
    const edge = () => { const m = side.scrollHeight - side.clientHeight; side.classList.toggle('kat-up', side.scrollTop > 4); side.classList.toggle('kat-down', m > 4 && side.scrollTop < m - 4); };
    side.addEventListener('scroll', edge, { passive: true }); addEventListener('resize', edge);
    new MutationObserver(edge).observe(side, { childList: true });
    const redraw = () => { drawSide(); drawGrid(); edge(); };
    side.addEventListener('change', e => { const i = e.target.closest('input[data-g]'); if (!i) return; st.f[i.dataset.g][i.checked ? 'add' : 'delete'](i.value); st.shown = PAGE; redraw(); });
    const open = v => { document.body.classList.toggle('kat-open', v); if (v) setTimeout(edge, 320); };
    box.addEventListener('click', e => {
      const t = e.target.closest('[data-tile]'), x = e.target.closest('.kat-chipx[data-g]');
      if (t) { st.f.cat.clear(); if (t.dataset.tile !== 'all') st.f.cat.add(t.dataset.tile); st.f.kind.clear(); st.f.line.clear(); st.shown = PAGE; redraw(); return; }
      if (x) { st.f[x.dataset.g].delete(x.dataset.k); st.shown = PAGE; redraw(); return; }
      if (e.target.closest('#katF')) return open(true);
      if (e.target.closest('#katClose, #katShow')) return open(false);
      if (e.target.closest('.kat-reset')) { Object.values(st.f).forEach(s => s.clear()); st.q = ''; const i = box.querySelector('.kat-search input'); if (i) i.value = ''; st.shown = PAGE; redraw(); return; }
      commonClick(e, redraw, drawGrid);
    });
    bindTools(box, () => { drawSide(); drawGrid(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
    redraw();
  }

  // ===== В «Один каталог с разделами»: все средства на одной странице, разделы друг под другом, липкое меню разделов =====
  function modeC(box, setAbout) {
    const SEC = 8;   // в разделе сразу видно 8, дальше — «Ещё N»
    const openSec = new Set();
    box.innerHTML = `<div class="kat-tools">${searchBox(st.q)}<span class="cnt" id="katCnt"></span>${sortSel(st.sort)}</div><div class="kat-stick" id="katStick"><nav class="kat-anch" id="katAnch" aria-label="Разделы"></nav></div>
      ${plantBar()}<div id="katSecs"></div>`;
    const draw = () => {
      const all = sortList(PRODUCTS.filter(p => (!st.ingr || plantsX(p).includes(st.ingr)) && matchQ(p, st.q)), st.sort);
      const cs = cats().map(c => [c, all.filter(p => catOf(p) === c.id)]).filter(([, r]) => r.length);
      $('#katCnt').textContent = nw(all.length);
      $('#katAnch').innerHTML = cs.map(([c, r]) => `<a href="#kat-${c.id}" class="kat-an" data-a="${c.id}">${esc(c.name)}<span class="kat-n">${r.length}</span></a>`).join('');
      $('#katSecs').innerHTML = cs.map(([c, r]) => {
        const open = openSec.has(c.id) || st.q || st.ingr, vis = open ? r : r.slice(0, SEC);
        // в «Уходе за лицом» — короткая подсказка-ссылка на линейки
        const lines = c.id === 'face' ? `<div class="chips-row kat-sec-lines">${faceLines().map(l => `<a class="chip" href="catalog.html?line=${l.id}" style="--c:${l.color}"><i class="kat-dot"></i>${esc(l.short)}</a>`).join('')}</div>` : '';
        return `<section class="kat-sec" id="kat-${c.id}" data-sec="${c.id}">
          <header class="kat-sec-h">${c.photo ? `<img src="${c.photo}" alt="" loading="lazy">` : ''}<div><h2>${esc(c.name)} <span class="kat-n">${r.length}</span></h2><p>${esc(c.about || '')}</p>${lines}</div></header>
          <div class="grid g7">${vis.map(cardX).join('')}</div>
          ${r.length > vis.length ? `<button type="button" class="btn small kat-more-btn" data-open="${c.id}">Ещё ${nw(r.length - vis.length)} в разделе «${esc(c.name)}»</button>` : ''}
        </section>`;
      }).join('') || empty();
      setAbout(); saveUrl(); spy();
    };
    // липкое меню: отступ под шапкой + подсветка раздела при прокрутке
    const top = () => { const h = document.querySelector('.header'); box.style.setProperty('--kat-top', (h && getComputedStyle(h).position !== 'static' ? h.offsetHeight : 0) + 'px'); };
    let io;
    const spy = () => {
      io?.disconnect();
      io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) box.querySelectorAll('.kat-an').forEach(a => a.classList.toggle('on', a.dataset.a === en.target.dataset.sec)); }), { rootMargin: '-35% 0px -60% 0px' });
      box.querySelectorAll('.kat-sec').forEach(s => io.observe(s));
    };
    box.addEventListener('click', e => {
      const a = e.target.closest('.kat-an'), m = e.target.closest('[data-open]');
      if (a) { e.preventDefault(); const s = $('#kat-' + a.dataset.a); if (s) scrollTo({ top: s.getBoundingClientRect().top + scrollY - ($('#katStick').offsetHeight + parseInt(getComputedStyle(box).getPropertyValue('--kat-top')) + 12), behavior: 'smooth' }); return; }
      if (m) { openSec.add(m.dataset.open); draw(); return; }
      commonClick(e, draw, draw);
    });
    bindTools(box, draw);
    top(); addEventListener('resize', top);
    draw();
    if (st.cat !== 'all') setTimeout(() => box.querySelector(`.kat-an[data-a="${st.cat}"]`)?.click(), 300);
  }

  // ===== эффект за карточкой (вариант А): ночью — звездопад как «желание» на главной, днём — падающие лучи и блики =====
  function skyFx(grid) {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]shot/.test(location.search)) return;
    // слой эффекта — ВНУТРИ карточки, под её содержимым (z-index:-1 в isolation): звёзды и лучи идут по фону карточки за названием и ценой, фото — поверх
    let cur = null, fx = null, timer = 0;
    const R = (a, b) => a + Math.random() * (b - a);
    const geo = () => { const body = cur.querySelector('.body'); return { w: cur.clientWidth, h: cur.clientHeight, top: body ? body.offsetTop : cur.clientHeight * .55 }; };
    const put = (cls, x, y) => { if (!fx || fx.childElementCount > 30) return null; const e = document.createElement('i'); e.className = cls; e.style.left = x + 'px'; e.style.top = y + 'px'; fx.appendChild(e); return e; };
    const dust = (x, y) => { const d = put('kat-dust', x + R(-6, 6), y + R(-4, 4)); if (!d) return;
      d.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${R(-14, 14)}px), calc(-50% + ${R(10, 30)}px)) scale(.2)`, opacity: 0 }], { duration: R(700, 1200), easing: 'ease-out' }).onfinish = () => d.remove(); };
    const star = () => {   // падающая звезда, как «желание» на главной: голова + след + золотая пыль
      const g = geo(), ang = R(14, 30), x = R(-.3, .45) * g.w, y = g.top + R(-6, (g.h - g.top) * .45), len = g.w * R(.8, 1.2), dur = R(1100, 1500);
      const s = put('kat-star', x, y); if (!s) return;
      s.style.width = Math.round(g.w * R(.35, .5)) + 'px';
      s.animate([{ transform: `rotate(${ang}deg) translateX(-20px) scaleX(.15)`, opacity: 0 }, { opacity: 1, offset: .2 },
        { transform: `rotate(${ang}deg) translateX(${len}px) scaleX(1)`, opacity: 0 }], { duration: dur, easing: 'cubic-bezier(.2,.6,.3,1)' }).onfinish = () => s.remove();
      const rad = ang * Math.PI / 180;
      for (let i = 0; i < 4; i++) setTimeout(() => dust(x + Math.cos(rad) * len * (.35 + i * .15), y + Math.sin(rad) * len * (.35 + i * .15)), dur * (.3 + i * .13));
    };
    const twinkle = () => { const g = geo(), d = put('kat-tw', R(.05, .95) * g.w, g.top + R(.08, .92) * (g.h - g.top)); if (!d) return;
      d.animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(.3)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .5 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(.3)' }], { duration: R(1200, 2000), easing: 'ease-in-out' }).onfinish = () => d.remove(); };
    const ray = () => {   // луч солнца: мягкая полоса скользит наискосок сверху вниз
      const g = geo(), r = put('kat-ray', R(-.1, .9) * g.w, g.top - 40); if (!r) return;
      r.style.width = R(28, 60) + 'px'; r.style.height = (g.h - g.top) * 1.6 + 'px';
      r.animate([{ transform: 'rotate(22deg) translateY(-25%)', opacity: 0 }, { opacity: R(.7, 1), offset: .4 }, { transform: 'rotate(22deg) translateY(12%)', opacity: 0 }], { duration: R(1700, 2400), easing: 'ease-in-out' }).onfinish = () => r.remove();
    };
    const glint = () => {   // блик-искра
      const g = geo(), e = put('kat-glint', R(.06, .94) * g.w, g.top + R(.1, .9) * (g.h - g.top)); if (!e) return; const sc = R(.7, 1.3);
      e.animate([{ transform: 'translate(-50%,-50%) scale(0) rotate(0deg)', opacity: 0 }, { transform: `translate(-50%,-50%) scale(${sc}) rotate(45deg)`, opacity: 1, offset: .45 }, { transform: 'translate(-50%,-50%) scale(0) rotate(90deg)', opacity: 0 }], { duration: R(900, 1400), easing: 'ease-in-out' }).onfinish = () => e.remove();
    };
    const burst = () => {
      if (!cur || !cur.isConnected) return stop();
      if (document.documentElement.classList.contains('day')) { ray(); if (Math.random() < .5) setTimeout(() => cur && ray(), 400); for (let i = 0; i < 2; i++) setTimeout(() => cur && glint(), 150 + i * 300); }
      else { star(); if (Math.random() < .45) setTimeout(() => cur && star(), R(300, 550)); twinkle(); twinkle(); }
    };
    const stop = () => { clearInterval(timer); timer = 0; if (cur) cur.classList.remove('kat-lit'); const f = fx; if (f) setTimeout(() => f.remove(), 1600); cur = fx = null; };
    grid.addEventListener('pointerover', e => {
      const c = e.target.closest('.card'); if (!c || c === cur) return;
      stop(); cur = c; c.classList.add('kat-lit');
      fx = document.createElement('span'); fx.className = 'kat-fx'; fx.setAttribute('aria-hidden', 'true'); c.prepend(fx);
      burst(); timer = setInterval(burst, 800);
    });
    grid.addEventListener('pointerout', e => { if (cur && !cur.contains(e.relatedTarget) && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.card'))) stop(); });
  }

  // ---------- общее для режимов ----------
  function moreBtn(el, total) {
    const left = total - st.shown;
    el.innerHTML = left > 0 ? `<button type="button" class="btn kat-more-btn" data-more>Показать ещё ${Math.min(left, PAGE)}</button><span class="kat-left">Показано ${st.shown} из ${total}</span>` : '';
  }
  function bindTools(box, onChange) {
    const i = box.querySelector('.kat-search input'), s = box.querySelector('.kat-sort');
    let t; if (i) i.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { st.q = i.value.trim(); st.shown = PAGE; onChange(); }, 180); });
    if (s) s.addEventListener('change', () => { st.sort = s.value; st.shown = PAGE; onChange(); });
  }
  function commonClick(e, full, grid) {
    if (e.target.closest('[data-more]')) { st.shown += PAGE; grid(); return; }
    const x = e.target.closest('[data-x]');
    if (x && x.dataset.x === 'ingr') { st.ingr = ''; st.f.plant.clear(); st.shown = PAGE; x.closest('.kat-plant')?.remove(); full(); return; }
    if (x && x.dataset.x === 'q') { st.q = ''; const i = document.querySelector('.kat-search input'); if (i) i.value = ''; full(); return; }
    if (e.target.closest('.kat-reset')) {
      st.q = ''; st.ingr = ''; st.cat = 'all'; st.line = 'all'; st.kind = 'all'; Object.values(st.f).forEach(s => s.clear()); st.shown = PAGE;
      const i = document.querySelector('.kat-search input'); if (i) i.value = ''; document.querySelector('.kat-plant')?.remove(); full();
    }
  }

  // ---------- шапка: «Магазин» раскрывает разделы; подвал — разделы вместо линеек ----------
  addEventListener('DOMContentLoaded', () => {
    const shop = document.querySelector('#nav a[href="catalog.html"]');
    if (shop) {
      const w = document.createElement('span'); w.className = 'kat-nav'; shop.replaceWith(w); w.appendChild(shop);
      shop.insertAdjacentHTML('beforeend', '<svg class="kat-caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
      w.insertAdjacentHTML('beforeend', `<div class="kat-mm"><div class="kat-mm-in">
        <a class="kat-mm-all" href="catalog.html">Все средства <b>${PRODUCTS.length}</b></a>
        ${cats().map(c => `<div class="kat-mm-c"><a href="catalog.html?cat=${c.id}">${esc(c.name)} <b>${PRODUCTS.filter(p => catOf(p) === c.id).length}</b></a>
          ${c.id === 'face' ? `<div class="kat-mm-l">${faceLines().map(l => `<a href="catalog.html?line=${l.id}" style="--c:${l.color}"><i class="kat-dot"></i>${esc(l.short)}</a>`).join('')}</div>` : ''}</div>`).join('')}
      </div></div>`);
    }
    const fh = [...document.querySelectorAll('.footer h4')].find(h => h.textContent.trim() === 'Магазин');
    if (fh) { const col = fh.parentNode; col.innerHTML = '<h4>Магазин</h4><a href="catalog.html">Все средства</a>' + cats().map(c => `<a href="catalog.html?cat=${c.id}">${esc(c.name)}</a>`).join(''); }
    // страница товара «скоро»: вместо покупки — пояснение
    if (document.body.dataset.page === 'product') {
      const p = byId(qs.get('id'));
      if (p && p.soon) {
        document.body.classList.add('kat-soonp');
        const b = $('#pBuy'); if (b) b.innerHTML = '<p class="kat-soon-note"><b>Скоро в продаже</b>Бренд меняет упаковку и формат — средство появится в магазине совсем скоро.</p>';
      }
      if (p && (lineOf(p.line) || {}).bare) document.body.classList.add('kat-xline');
      if (p && !p.vol) document.querySelectorAll('.p21-vol').forEach(e => e.remove());   // нет объёма — без висящей запятой
    }
  });
})();
