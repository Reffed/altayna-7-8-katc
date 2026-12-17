(window.ALT_MODES = window.ALT_MODES || {})['7-8-p29'] = 'c';
/* п.29 «Сайт.docx» — тест «Найди свою тропу к красивой коже» (2026-12-16, варианты на выбор).
   Режимы ALT_MODES['7-8-p29']: a — «Тропа к вершине» (гора, точка поднимается с каждым ответом), b — «Карточки» (компактно, прогресс-вершины),
   c — «Созвездие» (каждый ответ зажигает звезду). Логика подбора — ВРЕМЕННАЯ (моя), бренд поправит: всё в P29 ниже (вопросы, баллы, подбор). */
(() => {
  if (document.body.dataset.page !== 'home') return;
  const mode = (window.ALT_MODES || {})['7-8-p29'] || 'a';

  // ---------- ВОПРОСЫ И ЛОГИКА (меняет бренд) ----------
  // sc — баллы линейкам (norm «Баланс», dry «Комфорт», lift «Упругость»), tag — пожелания, steps — сколько шагов ухода
  const Q = [
    { q: 'Какая у вас кожа?', hint: 'Если сомневаетесь — выберите «Не знаю», подскажем по следующим ответам.', opts: [
      { t: 'Нормальная', sc: { norm: 2 } }, { t: 'Комбинированная, блестит в Т-зоне', sc: { norm: 3 } },
      { t: 'Сухая', sc: { dry: 3 } }, { t: 'Чувствительная, бывают покраснения', sc: { dry: 3 }, tag: 'calm' }, { t: 'Не знаю', sc: {} }] },
    { q: 'Как кожа чувствует себя через час после умывания?', opts: [
      { t: 'Стягивает, хочется крема', sc: { dry: 2 } }, { t: 'Появляется блеск', sc: { norm: 2 } },
      { t: 'Краснеет или пощипывает', sc: { dry: 2 }, tag: 'calm' }, { t: 'Всё спокойно', sc: {} }] },
    { q: 'Что хочется изменить в первую очередь?', hint: 'Можно выбрать два пункта.', multi: 2, opts: [
      { t: 'Больше увлажнения', sc: { norm: 1, dry: 1 } }, { t: 'Упругость и чёткий овал', sc: { lift: 3 }, tag: 'lift' },
      { t: 'Успокоить раздражение', sc: { dry: 2 }, tag: 'calm' }, { t: 'Свежий взгляд, без отёков', sc: {}, tag: 'eye' },
      { t: 'Ухоженные руки и ноги', sc: {}, tag: 'body' }] },
    { q: 'Какие текстуры вам нравятся?', opts: [
      { t: 'Лёгкие, быстро впитываются', sc: { norm: 1 }, tag: 'light' }, { t: 'Плотные, питательные', sc: { dry: 1 }, tag: 'rich' }, { t: 'Не важно', sc: {} }] },
    { q: 'Сколько шагов ухода готовы делать?', opts: [
      { t: '2 шага — быстро', steps: 2 }, { t: '3 шага — полный ритуал', steps: 3 }, { t: '4 шага — ритуал и уход вокруг глаз', steps: 4, tag: 'eye' }] },
  ];
  const BODY = { light: ['ruki-light', 'nogi-uvl'], rich: ['ruki-pit', 'nogi-pit'], norm: ['ruki-light', 'nogi-uvl'], dry: ['ruki-pit', 'nogi-vos'], lift: ['ruki-uvl', 'nogi-pit'] };
  const pick = ans => {   // ans — массив выбранных вариантов (по вопросу — массив)
    const sc = { norm: 0, dry: 0, lift: 0 }, tags = new Set(); let steps = 3;
    ans.flat().forEach(o => { Object.entries(o.sc || {}).forEach(([k, v]) => sc[k] += v); if (o.tag) tags.add(o.tag); if (o.steps) steps = o.steps; });
    const line = Object.entries(sc).sort((a, b) => b[1] - a[1] || (a[0] === 'norm' ? -1 : 1))[0][0];
    const id = k => `${k}-${line}`;
    let face = steps === 2 ? [id('penka'), id('krem')] : [id('penka'), id('syv'), id('krem')];
    if (tags.has('lift') && line !== 'lift' && steps >= 3) face[1] = 'syv-lift';         // упругость — сыворотка из «Упругости»
    if (tags.has('eye') || steps >= 4) face.push('eye-lift');
    const body = tags.has('body') ? BODY[tags.has('light') ? 'light' : tags.has('rich') ? 'rich' : line] : [];
    const ok = a => a.map(byId).filter(Boolean);
    return { line, tags, face: ok(face), body: ok(body) };
  };
  window.P29 = { Q, pick };

  // ---------- общее ----------
  const N = Q.length;
  let ans = [], cur = 0, sel = [];
  const why = (p, r) => {
    const k = kindOf(p);
    if (k === 'syv' && p.line !== r.line) return 'Из линейки «Упругость» — вы выбрали упругость и чёткий овал';
    if (k === 'eye') return 'Тонкая кожа вокруг глаз — вы отметили свежий взгляд';
    if (p.line === 'body') return 'Для рук и ног — в течение дня';
    return { penka: 'Очищение', syv: 'Концентрат активов', krem: 'Завершает уход, защищает' }[k] || '';
  };
  const result = r => {
    const l = lineOf(r.line), all = [...r.face, ...r.body], sum = all.reduce((s, p) => s + p.price, 0);
    const d = typeof p26Pct === 'function' ? p26Pct(all.length) : 0;
    const li = (p, i) => `<li class="p29-it"><span class="p29-n">${i + 1}</span><a href="product.html?id=${p.id}"><img src="${p.img}" alt="" loading="lazy"></a>
      <div><small>${esc(why(p, r))}</small><a href="product.html?id=${p.id}">${esc(fullName(p, false))}</a><span>${rub(p.price)}</span></div></li>`;
    return `<div class="p29-res">
      <div class="p29-rh"><div class="eyebrow">Вершина! Ваша тропа</div><h3 style="--c:${l.color}">«${esc(l.short)}» <small>${esc(l.name)}</small></h3>
        <p>Подборка по вашим ответам. Средства из разных линеек хорошо сочетаются — все на алтайских экстрактах.</p></div>
      <div class="p29-prog"><div><b>Утро и вечер</b><ol>${r.face.map(li).join('')}</ol></div>
        ${r.body.length ? `<div><b>В течение дня</b><ol start="${r.face.length + 1}">${r.body.map((p, i) => li(p, r.face.length + i)).join('')}</ol></div>` : ''}</div>
      <div class="p29-buy"><div><span>${all.length} ${numPl(all.length, ['средство', 'средства', 'средств'])} · <b>${rub(sum)}</b></span>
        ${d ? `<small>В корзине — скидка ${d}%: ${rub(sum - all.reduce((s, p) => s + (typeof p26Line === 'function' ? p26Line(p.price, d) : p.price), 0))} выгоды</small>` : ''}</div>
        <button class="btn" data-p29="all">Добавить всё в корзину</button><button class="btn ghost" data-p29="again">Пройти заново</button></div>
      <p class="p29-note">✎ Подбор пока по нашей временной логике — бренд её уточнит.</p></div>`;
  };
  const qHtml = () => {
    const x = Q[cur];
    return `<div class="p29-q" data-k="${cur}"><div class="p29-step">Вопрос ${cur + 1} из ${N}</div><h3>${esc(x.q)}</h3>${x.hint ? `<p class="p29-hint">${esc(x.hint)}</p>` : ''}
      <div class="p29-opts" role="group" aria-label="${esc(x.q)}">${x.opts.map((o, i) => `<button type="button" class="p29-o${sel.includes(i) ? ' on' : ''}" data-o="${i}" aria-pressed="${sel.includes(i)}">${esc(o.t)}</button>`).join('')}</div>
      <div class="p29-nav">${cur ? '<button type="button" class="p29-back" data-p29="back">← Назад</button>' : '<span></span>'}
        ${x.multi ? `<button type="button" class="btn small" data-p29="next" ${sel.length ? '' : 'disabled'}>Дальше</button>` : ''}</div></div>`;
  };

  // ---------- рамки трёх вариантов ----------
  const intro = `<div class="eyebrow">Подбор ухода · 1 минута</div><h2>Найди свою тропу к красивой коже</h2>
    <p class="p29-lead">${N} вопросов — и мы соберём программу ухода из средств «Алтайны».</p>`;
  // A: гора с тропой
  const ptsA = Array.from({ length: N + 1 }, (_, i) => [Math.round(30 + 300 * i / N + (i % 2 ? 26 : -10) * (i && i < N)), Math.round(250 - 215 * i / N)]);
  const mountA = () => {
    const path = ptsA.map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y).join(' '), k = Math.min(cur, N), [hx, hy] = ptsA[k];
    const done = ptsA.slice(0, k + 1).map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y).join(' '), top = ptsA[N];
    return `<svg class="p29-mt" viewBox="0 0 360 280" aria-hidden="true">
      <path class="p29-m1" d="M0 280 L70 150 L110 190 L200 40 L240 90 L${top[0]} ${top[1] + 4} L360 130 L360 280 Z"/><path class="p29-m2" d="M0 280 L40 230 L90 250 L150 200 L230 240 L300 210 L360 250 L360 280 Z"/>
      <path class="p29-way" d="${path}"/>${k ? `<path class="p29-done" d="${done}"/>` : ''}
      ${ptsA.map(([x, y], i) => `<circle class="p29-wp${i <= k ? ' on' : ''}" cx="${x}" cy="${y}" r="${i === N ? 6 : 4}"/>`).join('')}
      <path class="p29-flag${k === N ? ' on' : ''}" d="M${top[0]} ${top[1] - 4} V${top[1] - 30} l18 6 l-18 6"/>
      <g class="p29-me" style="transform:translate(${hx}px,${hy}px)"><circle r="11" class="p29-me-h"/><circle r="5.5" class="p29-me-c"/></g>
      <text class="p29-alt" x="${k === N ? hx - 16 : Math.min(hx + 16, 300)}" y="${k === N ? hy + 24 : hy - 12}" text-anchor="${k === N ? 'end' : 'start'}">${k === N ? 'Вершина' : (1200 + k * 450).toLocaleString('ru-RU') + ' м'}</text></svg>`;
  };
  // C: созвездие
  const ptsC = [[40, 215], [100, 140], [170, 180], [230, 105], [290, 140], [345, 40]].slice(0, N + 1);   // последняя звезда — самая высокая (вершина)
  const skyC = () => `<svg class="p29-sky" viewBox="0 0 380 260" aria-hidden="true">
    ${ptsC.slice(1, Math.min(cur, N) + 1).map((p, i) => `<line class="p29-ln" x1="${ptsC[i][0]}" y1="${ptsC[i][1]}" x2="${p[0]}" y2="${p[1]}"/>`).join('')}
    ${ptsC.map(([x, y], i) => `<g class="p29-st${i <= cur ? ' on' : ''}${i === Math.min(cur, N) ? ' now' : ''}" transform="translate(${x} ${y})"><circle r="${i === N ? 14 : 10}" class="p29-glow"/><path d="M0,-7 L2,-2 L7,0 L2,2 L0,7 L-2,2 L-7,0 L-2,-2 Z"/></g>`).join('')}</svg>`;
  // B: прогресс-вершины
  const peaksB = () => `<div class="p29-peaks" aria-label="Вопрос ${Math.min(cur + 1, N)} из ${N}">${Q.map((_, i) => `<span class="${i < cur ? 'on' : i === cur ? 'now' : ''}">▲</span>`).join('')}<span class="p29-top${cur >= N ? ' on' : ''}">⚑</span></div>`;

  const draw = () => {
    const S = document.getElementById('quiz'), fin = cur >= N, body = fin ? result(pick(ans)) : qHtml();
    const card = S.querySelector('.p29-card');
    if (mode === 'a') { S.querySelector('.p29-art').innerHTML = mountA(); }
    if (mode === 'c') { S.querySelector('.p29-art').innerHTML = skyC(); }
    if (mode === 'b') { S.querySelector('.p29-art').innerHTML = peaksB(); }
    card.classList.remove('p29-in'); void card.offsetWidth; card.innerHTML = body; card.classList.add('p29-in');
    S.classList.toggle('p29-fin', fin);
    const f = card.querySelector('.p29-o, .btn'); if (S.dataset.go) f?.focus({ preventScroll: true });
  };
  const html = () => {
    const cls = { a: 'p29-a', b: 'p29-b', c: 'p29-c' }[mode];
    if (mode === 'b') return `<section class="block p29 ${cls}" id="quiz"><div class="wrap"><div class="p29-box reveal in">${intro}<div class="p29-art"></div><div class="p29-card"></div></div></div></section>`;
    return `<section class="block p29 ${cls}" id="quiz"><div class="wrap"><div class="p29-box reveal in"><div class="p29-side">${intro}<div class="p29-art"></div></div><div class="p29-card"></div></div></div></section>`;
  };

  addEventListener('DOMContentLoaded', () => {
    const at = document.getElementById('perks') || document.getElementById('lines')?.nextElementSibling;
    if (at) at.insertAdjacentHTML('beforebegin', html()); else (document.querySelector('main') || document.body).insertAdjacentHTML('beforeend', html());
    const S = document.getElementById('quiz');
    draw();
    // ссылка …/#quiz — сразу к тесту (блок появляется после загрузки, браузер сам не докрутит)
    if (location.hash === '#quiz') setTimeout(() => S.scrollIntoView({ block: 'start' }), 300);
    S.addEventListener('click', e => {
      const o = e.target.closest('[data-o]'), b = e.target.closest('[data-p29]'); S.dataset.go = '1';
      if (o) { const i = +o.dataset.o, x = Q[cur];
        if (x.multi) { sel = sel.includes(i) ? sel.filter(j => j !== i) : [...sel, i].slice(-x.multi);
          S.querySelectorAll('.p29-o').forEach(z => { const on = sel.includes(+z.dataset.o); z.classList.toggle('on', on); z.setAttribute('aria-pressed', on); });
          S.querySelector('[data-p29="next"]').disabled = !sel.length; return; }
        sel = [i]; o.classList.add('on'); ans[cur] = sel.map(j => x.opts[j]); setTimeout(() => { cur++; sel = []; draw(); }, 220); return; }
      if (!b) return;
      const a = b.dataset.p29;
      if (a === 'next') { ans[cur] = sel.map(j => Q[cur].opts[j]); cur++; sel = []; draw(); }
      if (a === 'back') { cur--; sel = (ans[cur] || []).map(o2 => Q[cur].opts.indexOf(o2)); draw(); }
      if (a === 'again') { ans = []; cur = 0; sel = []; draw(); S.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      if (a === 'all') { const r = pick(ans), all = [...r.face, ...r.body]; all.forEach(p => cart.add(p.id, 1));
        toast(`В корзине: ${all.length} ${numPl(all.length, ['средство', 'средства', 'средств'])} вашей программы`); b.textContent = 'Добавлено ✓'; }
    });
  });
})();
