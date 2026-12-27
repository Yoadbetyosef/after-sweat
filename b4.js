/* Home, bag section: the bag turns through front / back / inside by itself; the colour buttons change the colour; the button adds that colour to the cart in app.js. */
(() => {
  const views = ['front', 'back', 'inside'];
  document.querySelectorAll('.b4').forEach(sec => {
    let color = 'silver', v = 0, hold = false, seen = false;
    const imgs = [...sec.querySelectorAll('.b4-media img')], name = sec.querySelector('.b4-name');
    const multi = sec.classList.contains('b4-b');
    function fitName() { if (!name || !sec.clientWidth) return; name.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(name); const w = r.getBoundingClientRect().width, room = sec.clientWidth * .9; if (w > 0) name.style.fontSize = Math.min(100 * room / w, sec.clientWidth * .24) + 'px'; }
    function paint() {
      imgs.forEach(im => im.classList.toggle('on', im.dataset.v === views[v] && (multi || im.dataset.c === color)));
      sec.querySelectorAll('.b4-views span').forEach(s => s.classList.toggle('on', s.dataset.v === views[v]));
      sec.querySelectorAll('[data-color]').forEach(b => b.classList.toggle('on', b.dataset.color === color));
      const on = sec.querySelector('[data-color].on'); if (name && on) { name.textContent = on.dataset.name; fitName(); }
      const add = sec.querySelector('[data-b4-add]'); if (add && on) add.textContent = 'Add ' + on.dataset.name + ' · $69';
    }
    sec.querySelectorAll('[data-color]').forEach(b => b.addEventListener('click', () => { color = b.dataset.color; paint(); }));
    sec.querySelectorAll('.b4-media').forEach(m => { m.addEventListener('pointerenter', () => { hold = true; }); m.addEventListener('pointerleave', () => { hold = false; }); });
    const add = sec.querySelector('[data-b4-add]'); if (add) add.addEventListener('click', () => { cart.bags[color] = clean(cart.bags[color] + 1); render(); openCart(); });
    new IntersectionObserver(es => { seen = es[0].isIntersecting; }, { threshold: .2 }).observe(sec);
    paint(); addEventListener('resize', fitName); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => { if (seen && !hold) { v = (v + 1) % views.length; paint(); } }, 1900);
  });
})();
