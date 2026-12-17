(window.ALT_MODES = window.ALT_MODES || {})['7-8-p4'] = 'b';
/* п.4 «Сайт.docx» — меню на главной всегда на виду при прокрутке.
   ALT_MODES['7-8-p4']: 'a' — закреплено как есть (подложка плотнее, когда ушли с первого экрана);
                        'b' — при прокрутке становится компактнее (ниже, уже, логотип мельче) */
(() => {
  const html = document.documentElement, mode = (window.ALT_MODES || {})['7-8-p4'] || 'a';
  html.classList.add('hdr-' + mode);
  let on = null;
  const check = () => { const s = scrollY > 40; if (s !== on) { on = s; html.classList.toggle('hdr-scrolled', s); } };
  addEventListener('scroll', check, { passive: true }); check();
})();
