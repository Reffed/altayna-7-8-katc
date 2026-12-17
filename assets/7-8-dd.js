(window.ALT_MODES = window.ALT_MODES || {})['7-8-dd'] = 'a';
/* 2026-12-16 (Кирилл): все выпадающие списки — в стиле сайта, без системного списка.
   Любой <select> на любой странице (и добавленный позже — каталог и корзина перерисовываются) сам заменяется на кнопку + панель.
   Сам <select> остаётся в форме (скрыт): значение, required и обработчики onchange работают как раньше.
   Вид: в формах (.panel/form) — как поле ввода во всю ширину; в остальных местах — как чип. Не трогать: <select data-native>. */
(() => {
  let uid = 0;
  const close = except => document.querySelectorAll('.dd.open').forEach(d => d !== except && d._open(false));
  const enhance = sel => {
    if (sel.dataset.dd || sel.dataset.native || sel.multiple) return;
    sel.dataset.dd = '1';
    const id = 'dd' + (++uid), field = !!sel.closest('form, .panel');
    const w = document.createElement('div');
    w.className = 'dd ' + (field ? 'dd-field' : 'dd-chip');
    const lab = sel.id && document.querySelector(`label[for="${sel.id}"]`);
    w.innerHTML = `<button type="button" class="dd-b" aria-haspopup="listbox" aria-expanded="false" ${lab ? `aria-label="${lab.textContent.trim()}"` : ''}><span class="dd-v"></span><i aria-hidden="true">▾</i></button>
      <ul class="dd-m" role="listbox" id="${id}" tabindex="-1" hidden></ul>`;
    sel.after(w); w.prepend(sel); sel.classList.add('dd-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    const b = w.querySelector('.dd-b'), m = w.querySelector('.dd-m'), v = w.querySelector('.dd-v');
    const opts = () => [...m.children];
    const sync = () => {
      m.innerHTML = [...sel.options].map((o, i) => `<li role="option" data-i="${i}" tabindex="-1" aria-selected="${o.selected}"${o.disabled ? ' aria-disabled="true"' : ''}>${o.textContent}</li>`).join('');
      v.textContent = sel.options[sel.selectedIndex]?.textContent || '';
    };
    w._open = on => { m.hidden = !on; b.setAttribute('aria-expanded', on); w.classList.toggle('open', on);
      if (on) { m.classList.remove('dd-r');   // не помещается вправо — открываем влево от правого края кнопки
        if (m.getBoundingClientRect().right > document.documentElement.clientWidth - 8) m.classList.add('dd-r'); }
      if (on) { close(w); (opts().find(o => o.getAttribute('aria-selected') === 'true') || opts()[0])?.focus(); } };
    const pick = i => { if (sel.options[i]?.disabled) return; sel.selectedIndex = i; sync();
      sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); };
    b.onclick = () => w._open(m.hidden);
    m.onclick = e => { const o = e.target.closest('[data-i]'); if (!o) return; pick(+o.dataset.i); w._open(false); b.focus(); };
    m.onkeydown = e => { const a = opts().filter(o => !o.hasAttribute('aria-disabled')), i = a.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); a[(i + (e.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length]?.focus(); }
      else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); a[e.key === 'Home' ? 0 : a.length - 1]?.focus(); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.activeElement.click(); }
      else if (e.key === 'Escape' || e.key === 'Tab') { w._open(false); if (e.key === 'Escape') b.focus(); } };
    b.onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); w._open(true); } };
    sel.addEventListener('change', sync);                 // значение сменили кодом / сбросом формы
    sel.form?.addEventListener('reset', () => setTimeout(sync));
    sel.addEventListener('invalid', () => { w.classList.add('bad'); b.focus(); });
    sync();
  };
  const scan = root => (root.querySelectorAll ? root : document).querySelectorAll('select').forEach(enhance);
  addEventListener('DOMContentLoaded', () => {
    scan(document);
    new MutationObserver(ms => ms.forEach(mu => mu.addedNodes.forEach(n => n.nodeType === 1 && (n.tagName === 'SELECT' ? enhance(n) : scan(n)))))
      .observe(document.body, { childList: true, subtree: true });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.dd')) close(); });
})();
