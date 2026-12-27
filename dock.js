/* Home: shrinks the big AFTER SWEAT name into the top menu as the page scrolls. */
(() => {
  const word = document.querySelector('.hz-word'), dw = document.querySelector('.dock-word'), dock = document.querySelector('.dock'), slot = document.querySelector('.dk-slot');
  if (!word || !dw || !dock) return;
  document.documentElement.classList.add('dock-js');
  let m = null;
  function measure() {
    const fs = parseFloat(getComputedStyle(word).fontSize); if (!fs) return;
    dw.style.fontSize = fs + 'px';
    const hr = word.getBoundingClientRect();
    const r = document.createRange(); r.selectNodeContents(dw); const prev = dw.style.transform; dw.style.transform = 'none';
    const w = r.getBoundingClientRect().width; dw.style.transform = prev;
    const s1 = parseFloat(getComputedStyle(dock).getPropertyValue('--dk-size')) / fs;
    slot.style.width = (w * s1) + 'px'; slot.style.height = (fs * .82 * s1) + 'px';
    const sr = slot.getBoundingClientRect();
    m = { x0: hr.left, y0: hr.top + scrollY, x1: sr.left, y1: sr.top, s1 };
    update();
  }
  function update() {
    if (!m) return;
    let p = Math.max(0, Math.min(1, scrollY / (innerHeight * .5))); p = 1 - Math.pow(1 - p, 3);
    const s = 1 + (m.s1 - 1) * p, x = m.x0 + (m.x1 - m.x0) * p, y = m.y0 + (m.y1 - m.y0) * p;
    dw.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')';
    document.documentElement.style.setProperty('--dkp', p.toFixed(3));
    document.body.classList.toggle('docked', p >= .999); document.body.classList.toggle('dk-on', p > .02);
  }
  addEventListener('scroll', update, { passive: true });
  ['resize', 'load'].forEach(e => addEventListener(e, () => setTimeout(measure, 0)));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(measure, 0));
  [0, 300, 1200].forEach(t => setTimeout(measure, t));
  // the Bag link in the menu opens the cart and shows its count (the cart itself lives in app.js)
  const count = document.getElementById('cart-count'), bags = document.querySelectorAll('[data-bag]');
  const sync = () => bags.forEach(b => b.textContent = 'Bag (' + (count ? count.textContent : 0) + ')');
  if (count) { new MutationObserver(sync).observe(count, { childList: true, characterData: true, subtree: true }); sync(); }
  const open = dock.querySelector('button[data-bag]'); if (open) open.addEventListener('click', () => { if (typeof openCart === 'function') openCart(); });
})();
