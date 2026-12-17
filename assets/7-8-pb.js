(window.ALT_MODES = window.ALT_MODES || {})['7-8-pb'] = 'star';
/* Пузыри растений над «Созвездием» (п.15, решение бренда 2026-12-15: пузыри оставляем; 15 новых картинок от бренда 15.12).
   18 растений. Три версии (ALT_MODES['7-8-pb']):
     tape  — А «Лента вбок»: все пузыри в ленте, сама медленно едет, стрелки/свайп; нажали — текст под лентой
     cloud — Б «Россыпь»: пузыри разного размера свободно разбросаны и плавают
     star  — В «Пузыри в созвездии»: отдельного ряда нет; пузырь всплывает на месте звезды и в карточке растения (7-8-p15.js, window.PB_STAR)
   Тексты: у растений из составов — те же, что в созвездии (P15.PL); у 5 новых — заготовки «✎ текст готовит бренд» (впишет бренд: поле text в B). */
(() => {
  const mode = (window.ALT_MODES || {})['7-8-pb'] || 'tape';
  // [ключ, название, текст или null (заготовка)] — картинка img/pb-<ключ>.webp, у старых — прежние bubbleN.webp
  const B = [
    ['zemlyanika', 'Земляника'], ['chernika', 'Черника'], ['oblepiha', 'Облепиха', , 'img/bubble2.webp'], ['kedr', 'Кедр'],
    ['brusnika', 'Брусника'], ['romashka', 'Ромашка', , 'img/bubble3.webp'], ['zhimolost', 'Жимолость', , 'img/bubble1.webp'],
    ['donnik', 'Донник'], ['kalina', 'Калина'], ['pihta', 'Пихта'], ['klyukva', 'Клюква'],
    ['yablonya', 'Яблоневый цвет', null], ['shipovnik', 'Шиповник'], ['grechiha', 'Гречиха'],
    ['zizifora', 'Зизифора', null], ['cheryomuha', 'Черёмуха', null], ['propolis', 'Прополис', null, 'img/pb-facelia.webp' /* 2026-12-16 Кирилл: фото прополиса — «Медовый шар с фацелией» */], ['facelia', 'Мёд и фацелия', null],
  ].map(([k, n, t, img]) => ({ k, n, t, img: img || `img/pb-${k}.webp` }));

  if (mode === 'star') {  // В: картинки отдаём созвездию, ряд пузырей убираем
    window.PB_STAR = Object.fromEntries(B.map(b => [b.k, b.img]));
    document.documentElement.classList.add('pb-star');
    addEventListener('DOMContentLoaded', () => {  // нажимать не нужно — меняем подсказку под заголовком
      const t = [...document.querySelectorAll('section.berries p')].find(e => /Нажмите на звезду/.test(e.textContent));
      if (t) t.textContent = 'У каждого средства — своё созвездие из растений в составе. Ниже по очереди рассказываем, что каждое растение делает для кожи, и показываем все средства с ним.';
    });
    return;
  }

  const word = n => n % 10 === 1 && n % 100 !== 11 ? 'средстве' : 'средствах';
  const textOf = b => {
    const P = window.P15, pl = P && P.PL[b.k];
    if (pl) {
      const c = P.withPlant(b.k).length;
      return `<b>${b.n}.</b> ${pl[1]}${c ? ` <a class="pb-go" href="catalog.html?ingr=${b.k}">В ${c} ${word(c)} — посмотреть →</a>` : ''}`;
    }
    return `<b>${b.n}.</b> <span class="pb-draft">✎ текст готовит бренд</span>`;
  };

  const start = () => {
    const row = document.getElementById('berryRow'), txt = document.getElementById('berryText');
    if (!row || !txt) return;
    const btn = (b, i) => `<button class="berry pb" data-k="${b.k}" style="--i:${i}"><img src="${b.img}" alt="" loading="lazy"><span>${b.n}</span></button>`;
    const pick = k => {
      row.querySelectorAll('.berry').forEach(e => e.classList.toggle('on', e.dataset.k === k));
      txt.innerHTML = textOf(B.find(b => b.k === k));
    };

    if (mode === 'cloud') {
      // Б: сетка 6×3 (телефон 3×6), у каждого пузыря свой размер и сдвиг — выглядит как россыпь, но пузыри не налезают друг на друга
      const S = [1, .72, .9, .64, .84, 1, .7, .92, .78, .66, 1, .86, .74, .95, .68, .88, .8, .7];
      const J = [[-14, 18], [22, -10], [-6, 30], [18, 8], [-20, -6], [8, 24], [-10, -18], [24, 14], [-24, 6], [12, -20], [-8, 12], [20, -4], [-18, 22], [6, -14], [16, 26], [-12, -8], [26, 4], [-4, 20]];
      row.className = 'berry-row pb-cloud';
      row.innerHTML = B.map((b, i) => btn(b, i)).join('');
      row.querySelectorAll('.berry').forEach((e, i) => {
        e.style.setProperty('--s', S[i]); e.style.setProperty('--dx', J[i][0] + 'px'); e.style.setProperty('--dy', Math.round(J[i][1] * .5) + 'px');
        e.style.setProperty('--dur', (7 + (i * 37 % 50) / 10) + 's'); e.style.setProperty('--del', (-(i * 1.7) % 9) + 's');
      });
    } else {
      // А: лента; список дважды подряд — едет по кругу без рывка
      row.className = 'berry-row pb-tape-wrap';
      row.innerHTML = `<button class="car-btn pb-arr pb-prev" aria-label="Назад">←</button><div class="pb-tape">${B.map(btn).join('')}${B.map((b, i) => btn(b, i).replace('<button', '<button aria-hidden="true" tabindex="-1"')).join('')}</div><button class="car-btn pb-arr pb-next" aria-label="Дальше">→</button>`;
      const tape = row.querySelector('.pb-tape');
      let stopped = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = false, vis = false, last = 0, acc = 0;
      const half = () => tape.scrollWidth / 2;
      const wrap = () => { const h = half(); if (tape.scrollLeft >= h) tape.scrollLeft -= h; else if (tape.scrollLeft <= 0) tape.scrollLeft += h; };
      const step = t => {
        if (!stopped && !hover && vis && last) { acc += (t - last) * 0.025; const d = Math.floor(acc); if (d) { tape.scrollLeft += d; acc -= d; wrap(); } }
        last = t; requestAnimationFrame(step);
      };
      const stop = () => { stopped = true; row.classList.add('pb-manual'); };
      const by = dir => { stop(); wrap(); tape.scrollBy({ left: dir * tape.clientWidth * 0.6, behavior: 'smooth' }); };
      row.querySelector('.pb-prev').onclick = () => by(-1);
      row.querySelector('.pb-next').onclick = () => by(1);
      tape.addEventListener('scroll', () => { if (stopped) clearTimeout(tape._w), tape._w = setTimeout(wrap, 200); }, { passive: true });
      tape.addEventListener('pointerenter', () => { hover = true; });
      tape.addEventListener('pointerleave', () => { hover = false; });
      tape.addEventListener('touchstart', stop, { passive: true });
      new IntersectionObserver(([e]) => { vis = e.isIntersecting; }, { threshold: .2 }).observe(row);
      tape.scrollLeft = 1;
      requestAnimationFrame(step);
    }
    row.onclick = e => { const b = e.target.closest('.berry'); if (b) pick(b.dataset.k); };
    pick('zhimolost');
  };
  // app.js рисует старые 5 пузырей (иногда позже нас) — если в ряду появились старые, рисуем свои заново
  const boot = () => {
    const row = document.getElementById('berryRow'); if (!row) return;
    start();
    new MutationObserver(() => { if (row.querySelector('.berry:not(.pb)')) start(); }).observe(row, { childList: true });
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => setTimeout(boot, 0)); else boot();
})();
