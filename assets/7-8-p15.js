(window.ALT_MODES = window.ALT_MODES || {})['7-8-p15'] = 'a';
/* п.15 «Сайт.docx» — «Созвездия алтайских экстрактов» (так с 2026-12-16; было «Созвездие алтайских растений»).
   Слайды по СРЕДСТВАМ: у каждого средства своё созвездие из растений его состава (только экстракты растений —
   + прополис (добавлен 2026-12-16 по просьбе Кирилла); без масел и прочего; составы — со страниц средств в магазине бренда glavparfumer.ru).
   Автосмена каждые 6,5 с + стрелки; клик по звезде — свойства растения + «Посмотреть средства с …» →
   каталог с подборкой всех средств, где это растение есть (catalog.html?ingr=…). */
(() => {
  // растения: описания — те же, что в составах линеек на сайте (с лендинга бренда); черника, клюква, прополис — тексты бренда из «Тексты на коробки.docx»
  const PL = {
    brusnika: ['Брусника', 'Улучшает клеточный метаболизм, придаёт тонус, снимает раздражения.', 'брусникой'],
    grechiha: ['Гречиха', 'Содержит рутин, который замедляет старение кожи, уменьшает отёчность и укрепляет стенки сосудов.', 'гречихой'],
    kedr: ['Кедр', 'Алтайский кедр — природный «антибиотик»: укрепляет барьеры кожи и помогает регенерации.', 'кедром'],
    zemlyanika: ['Земляника', 'Богата витамином C: питает и увлажняет кожу, уменьшает покраснения.', 'земляникой'],
    oblepiha: ['Облепиха', 'Замедляет старение и защищает клетки от свободных радикалов.', 'облепихой'],
    kalina: ['Калина', 'Источник витамина K: укрепляет капилляры, помогает при сосудистой сеточке.', 'калиной'],
    romashka: ['Ромашка', 'Алтайская ромашка: выраженное успокаивающее и антисептическое действие.', 'ромашкой'],
    zhimolost: ['Жимолость', 'Глубоко увлажняет, повышает тонус и улучшает цвет лица, подтягивает.', 'жимолостью'],
    donnik: ['Донник', 'Стимулирует кровообращение, наполняя клетки кислородом.', 'донником'],
    shipovnik: ['Шиповник', 'Стимулирует обновление клеток эпидермиса, стойкий омолаживающий эффект.', 'шиповником'],
    pihta: ['Пихта', 'Укрепляет капилляры, улучшает тонус и структуру кожи.', 'пихтой'],
    chernika: ['Черника', 'Мощнейший антиоксидант: усиливает микроциркуляцию крови, придавая коже сияние изнутри; делает её более подтянутой и упругой. Снимает отёчность, избавляя от «мешков» под глазами.', 'черникой'],
    klyukva: ['Клюква', 'Замедляет процессы старения кожи, предотвращая появление морщин. Разглаживает уже появившиеся морщинки, подтягивая кожу и выравнивая её тон.', 'клюквой'],
    // прополис (2026-12-16); тексты прополиса, черники, клюквы — бренда, из «Тексты на коробки.docx» (16.12); картинка — «Медовый шар с фацелией» (7-8-pb.js)
    propolis: ['Прополис', 'Мощнейший природный антиоксидант. Помогает сохранять влагу, стимулирует выработку коллагена, предотвращает преждевременное старение.', 'прополисом'],
  };
  // растения в составе каждого средства (порядок — как в составе)
  const COMP = {
    'penka-norm': ['brusnika', 'grechiha', 'kedr', 'propolis'], 'krem-norm': ['brusnika', 'grechiha', 'kedr', 'propolis'], 'syv-norm': ['brusnika', 'grechiha', 'propolis', 'kedr'],
    'penka-dry': ['zemlyanika', 'oblepiha', 'kalina', 'romashka'], 'krem-dry': ['zemlyanika', 'oblepiha', 'kalina', 'romashka'], 'syv-dry': ['zemlyanika', 'oblepiha', 'kalina', 'romashka'],
    'penka-lift': ['zhimolost', 'pihta', 'donnik', 'shipovnik'], 'krem-lift': ['zhimolost', 'pihta', 'donnik', 'shipovnik'], 'syv-lift': ['zhimolost', 'pihta', 'donnik', 'shipovnik'],
    'eye-lift': ['chernika', 'klyukva'],
    'ruki-light': ['grechiha', 'kedr', 'propolis'], 'ruki-uvl': ['donnik', 'shipovnik', 'pihta'], 'ruki-pit': ['oblepiha', 'kalina', 'romashka'],
    'nogi-uvl': ['grechiha', 'kedr', 'propolis'], 'nogi-vos': ['oblepiha', 'kalina', 'romashka'], 'nogi-pit': ['donnik', 'shipovnik', 'pihta'],
  };
  // порядок слайдов: чередуем лицо / руки / ноги и линейки
  const ORDER = ['syv-lift', 'ruki-pit', 'krem-norm', 'nogi-pit', 'penka-dry', 'eye-lift', 'ruki-light', 'syv-dry', 'nogi-vos',
    'krem-lift', 'ruki-uvl', 'penka-norm', 'nogi-uvl', 'syv-norm', 'krem-dry', 'penka-lift'];
  // фигуры (поле 400×240) — свои для каждого вида средства, чтобы созвездия не повторялись
  const FIG = {
    2: [[[110, 150], [290, 90]], [[120, 90], [280, 160]]],
    3: [[[90, 170], [200, 70], [310, 160]], [[80, 90], [190, 170], [320, 100]], [[110, 70], [300, 80], [210, 180]]],
    4: [[[70, 160], [160, 80], [250, 150], [330, 70]], [[90, 80], [200, 130], [320, 80], [270, 190]], [[110, 180], [80, 80], [230, 60], [310, 160]]],
  };
  const LINKS = { 2: [[0, 1]], 3: [[0, 1], [1, 2]], 4: [[0, 1], [1, 2], [2, 3]] };
  // устойчивость (стресс-проверка 2026-12-16): любое число растений — 1 звезда по центру, 5+ — зигзаг по полю; связи — цепочкой
  const figOf = (n, kind) => FIG[n] ? FIG[n][kind % FIG[n].length]
    : n === 1 ? [[200, 120]] : Array.from({ length: n }, (_, j) => [Math.round(50 + 300 * j / (n - 1)), j % 2 ? 175 : 70]);
  const linksOf = n => LINKS[n] || Array.from({ length: Math.max(0, n - 1) }, (_, j) => [j, j + 1]);
  const plantsOf = p => (COMP[p.id] || []).filter(k => PL[k]);   // неизвестное растение без описания — не ломает, просто не рисуется
  const KIND = { penka: 0, krem: 1, syv: 2, eye: 0, ruki: 1, nogi: 2 };
  // связи между звёздами — тонкие золотые дуги с точками, как прежний узор у пузырей (fx.js «созвездие у ягод»); изгиб чередуется
  const curve = ([x0, y0], [x1, y1], i) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, k = (i % 2 ? -1 : 1) * Math.min(34, L * .22);
    const cx = (x0 + x1) / 2 - dy / L * k, cy = (y0 + y1) / 2 + dx / L * k;      // контрольная точка — вбок от середины
    const mx = (x0 + 2 * cx + x1) / 4, my = (y0 + 2 * cy + y1) / 4;                // середина дуги
    const qx = (x0 * 9 + 6 * cx + x1) / 16, qy = (y0 * 9 + 6 * cy + y1) / 16;     // четверть дуги
    const ox = -dy / L * (k > 0 ? 9 : -9), oy = dx / L * (k > 0 ? 9 : -9);
    return `<path class="c15-link" d="M${x0} ${y0} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1} ${y1}" pathLength="1" style="--d:${i * .25}s"/>` +
      `<circle class="c15-dot" cx="${(mx + ox).toFixed(1)}" cy="${(my + oy).toFixed(1)}" r="1.5"/><circle class="c15-dot" cx="${(qx - ox * .8).toFixed(1)}" cy="${(qy - oy * .8).toFixed(1)}" r="1"/>`;
  };
  const STAR = 'M0,-11 L3,-3 L11,0 L3,3 L0,11 L-3,3 L-11,0 L-3,-3 Z';
  const word = n => n % 10 === 1 && n % 100 !== 11 ? 'средство' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'средства' : 'средств');
  const withPlant = k => PRODUCTS.filter(p => (COMP[p.id] || []).includes(k));
  window.P15 = { PL, withPlant, COMP, plantsOf };   // для пузырей (7-8-pb.js) и таблицы «Сравните» (п.27)
  const B = window.PB_STAR || null;  // пузыри-картинки растений в созвездии (вариант пузырей В) — {ключ: картинка}
  const lineName = p => { const l = lineOf(p.line); return p.line === 'body' || !l ? '' : ` · ${l.short}`; };

  // ---------- главная ----------
  const home = box => {
    const slides = [...ORDER, ...Object.keys(COMP).filter(id => !ORDER.includes(id))].map(byId).filter(p => p && plantsOf(p).length);   // новое средство с составом — само попадёт в показ
    let cur = 0, plant = null, timer = null, stopped = matchMedia('(prefers-reduced-motion: reduce)').matches, visible = false;
    box.innerHTML = `<div class="c15-stage">
        <button class="car-btn c15-arr c15-prev" aria-label="Предыдущее созвездие">←</button>
        <div class="c15-view" id="c15view"></div>
        <button class="car-btn c15-arr c15-next" aria-label="Следующее созвездие">→</button>
      </div>
      <div class="c15-dots" role="tablist">${slides.map((p, i) => `<button data-i="${i}" aria-label="${p.name}${lineName(p)}"></button>`).join('')}</div>
      <div class="c15-info" id="c15info" aria-live="polite"></div>`;
    const view = box.querySelector('#c15view'), info = box.querySelector('#c15info');
    const showPlant = k => {
      plant = k; const [n, t, g] = PL[k], list = withPlant(k), p = slides[cur], l = lineOf(p.line) || {};
      view.querySelectorAll('.c15-star').forEach(s => s.classList.toggle('on', s.dataset.k === k));
      info.style.setProperty('--c', l.color);
      info.classList.toggle('c15-has-bub', !!(B && B[k]));
      if (B) { info.classList.remove('c15-swap'); void info.offsetWidth; info.classList.add('c15-swap'); }
      info.innerHTML = `${B && B[k] ? `<img class="c15-bub" src="${B[k]}" alt="">` : ''}<div class="c15-h"><b>${n}</b><span class="c15-chip">в ${list.length} ${list.length === 1 ? 'средстве' : 'средствах'}</span></div>
        <p>${t}</p><a class="btn c15-go" href="catalog.html?ingr=${k}">Посмотреть средства с ${g} · ${list.length} →</a>`;
    };
    const show = (i, dir = 1) => {
      cur = (i + slides.length) % slides.length;
      const p = slides[cur], l = lineOf(p.line) || {}, ks = plantsOf(p), pts = figOf(ks.length, KIND[p.id.split('-')[0]] || 0);
      const html = `<div class="c15-slide" style="--c:${l.color}">
        <a class="c15-prod" href="product.html?id=${p.id}"><img src="${p.img}" alt=""><span><small>Созвездие средства</small><b>${esc(p.name)}</b><i>${p.line === 'body' ? l.short : 'линейка «' + l.short + '»'} · ${p.vol}</i></span></a>
        <svg viewBox="0 0 400 240" role="group" aria-label="Растения в составе: ${ks.map(k => PL[k][0]).join(', ')}">
          ${linksOf(ks.length).map(([a, b], i) => curve(pts[a], pts[b], i)).join('')}
          ${ks.map((k, j) => { const [x, y] = pts[j]; return `<g class="c15-star" data-k="${k}" tabindex="0" role="button" aria-label="${PL[k][0]}" transform="translate(${x} ${y})" style="--d:${j * 0.12}s">
            <g class="c15-in"><circle class="c15-hit" r="34"/><circle class="c15-glow" r="16"/><path class="c15-shape" d="${STAR}"/>${B && B[k] ? `<image class="c15-bimg" href="${B[k]}" x="-27" y="-27" width="54" height="54"/>` : ''}<text y="${y < 120 ? (B ? -42 : -26) : (B ? 54 : 38)}">${PL[k][0]}</text></g></g>`; }).join('')}
        </svg></div>`;
      view.dataset.dir = dir > 0 ? 'f' : 'b';
      view.innerHTML = html;
      box.querySelectorAll('.c15-dots button').forEach((d, j) => d.classList.toggle('on', j === cur));
      showPlant(B ? ks[0] : (ks.includes(plant) ? plant : ks[0]));
    };
    // с пузырями (PB_STAR): внизу сами перелистываются растения созвездия (2,8 с), после последнего — следующее средство
    const next = () => { if (!B) return show(cur + 1); const ks = plantsOf(slides[cur]), j = ks.indexOf(plant); j < ks.length - 1 ? showPlant(ks[j + 1]) : show(cur + 1); };
    let hov = false, resume = null;
    const tick = () => { clearTimeout(timer); if (!stopped && visible && !hov) timer = setTimeout(() => { next(); tick(); }, B ? 2800 : 6500); };
    // ручное нажатие: без пузырей — автосмена стоп насовсем (как одобрено); с пузырями — пауза 8 с, потом листается дальше
    const stop = () => {
      stopped = true; clearTimeout(timer); box.classList.add('c15-manual');
      if (B) { clearTimeout(resume); resume = setTimeout(() => { stopped = false; box.classList.remove('c15-manual'); tick(); }, 8000); }
    };
    box.querySelector('.c15-prev').onclick = () => { stop(); show(cur - 1, -1); };
    box.querySelector('.c15-next').onclick = () => { stop(); show(cur + 1); };
    box.querySelector('.c15-dots').onclick = e => { const d = e.target.closest('[data-i]'); if (d) { stop(); show(+d.dataset.i, +d.dataset.i >= cur ? 1 : -1); } };
    view.addEventListener('click', e => { const s = e.target.closest('.c15-star'); if (s) { stop(); showPlant(s.dataset.k); } });
    view.addEventListener('keydown', e => { const s = e.target.closest('.c15-star'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); stop(); showPlant(s.dataset.k); } });
    // пауза, пока над блоком МЫШЬ (на телефоне касание не считается — иначе пауза не снималась)
    box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hov = true; clearTimeout(timer); } });
    box.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hov = false; tick(); } });
    // свайп на телефоне
    let x0 = null;
    view.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    view.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) { stop(); show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); } });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? tick() : clearTimeout(timer); }, { threshold: .35 }).observe(box);
    show(0);
  };

  // ---------- каталог: подборка по растению ----------
  const k = new URLSearchParams(location.search).get('ingr');
  if (k && PL[k]) {
    const ids = new Set(withPlant(k).map(p => p.id));
    window.p15ok = p => ids.has(p.id);   // shop7: фильтр списка (patch в build7x SUB 7-8-p15)
    const bar = () => {
      const f1 = document.getElementById('f1'); if (!f1 || document.querySelector('.c15-bar')) return;
      const [n, t, g] = PL[k], c = ids.size;
      const b = document.createElement('div'); b.className = 'c15-bar'; b.style.setProperty('--c', 'var(--gold, #C9A227)');
      b.innerHTML = `<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="${STAR}"/></svg>
        <div><b>Средства с ${g}</b><span>${c} ${word(c)} · ${t}</span></div><a class="c15-reset" href="catalog.html">Сбросить</a>`;
      f1.parentNode.insertBefore(b, f1);
      // выбрали линейку — подборка по растению снимается
      f1.addEventListener('click', e => { if (e.target.closest('[data-l]')) { window.p15ok = null; b.remove(); } }, true);
    };
    addEventListener('DOMContentLoaded', () => { bar(); setTimeout(() => { if (window.p15ok && !/ingr=/.test(location.search)) history.replaceState(null, '', 'catalog.html?ingr=' + k); }, 0); });
    // shop7 переписывает адрес при каждой перерисовке — возвращаем растение в адрес, пока подборка активна
    const rs = history.replaceState.bind(history);
    history.replaceState = (s, t, u) => rs(s, t, window.p15ok && u && /catalog\.html/.test(u) ? 'catalog.html?ingr=' + k : u);
  }

  const start = () => { const box = document.getElementById('p15'); if (box) home(box); };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();
