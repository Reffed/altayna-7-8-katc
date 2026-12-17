(window.ALT_MODES = window.ALT_MODES || {})['7-8-p18'] = 'a';
/* п.18 «Сайт.docx» — фильтр по типу средства вместо «Лицо / Руки / Ноги» (А, выбор 2026-12-15).
   Тип берётся из id товара (penka-…, syv-…, krem-…, eye-…, ruki-…, nogi-…). Новый тип (маски, тоники…) — добавить строку в T
   и давать товарам id с этим началом (или явно p.type). Порядок в T = порядок фильтров. */
(() => {
  if (typeof TYPES === 'undefined' || typeof PRODUCTS === 'undefined') return;
  const T = [
    ['penka', 'Пенки', 'Пенки для умывания'],
    ['syv', 'Сыворотки', 'Сыворотки для лица'],
    ['krem', 'Кремы для лица', 'Кремы для лица'],
    ['eye', 'Вокруг глаз', 'Кремы для кожи вокруг глаз'],
    ['ruki', 'Кремы для рук', 'Кремы для рук'],
    ['nogi', 'Кремы для ног', 'Кремы для ног'],
  ];
  const known = new Set(T.map(t => t[0]));
  PRODUCTS.forEach(p => { const k = p.id.split('-')[0]; if (known.has(k)) p.type = k; });
  Object.keys(TYPES).forEach(k => delete TYPES[k]);
  T.forEach(([k, short]) => { TYPES[k] = short; });
  window.P18_FULL = Object.fromEntries(T.map(([k, , full]) => [k, full]));
})();
