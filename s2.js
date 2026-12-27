/* Home, section 2: plays the explainer film only while it is on screen, and adds the patch, the bag or both to the cart in app.js. */
(() => {
  document.querySelectorAll('.s2-film video').forEach(v => {
    const play = () => { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    new IntersectionObserver(es => { if (es[0].isIntersecting) play(); else v.pause(); }, { threshold: .3 }).observe(v);
  });
  const add = el => {
    const what = el.dataset.s2Add;
    if (what !== 'bag') cart.refills = clean(cart.refills + 1);
    if (what !== 'patch') cart.bags.silver = clean(cart.bags.silver + 1);
    if (el.classList.contains('s2-row')) { el.classList.add('done'); const e = el.querySelector('em'); if (e) e.textContent = 'Added'; }
    render(); openCart();
  };
  document.querySelectorAll('[data-s2-add]').forEach(el => {
    el.addEventListener('click', () => add(el));
    if (el.tagName !== 'BUTTON') el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); add(el); } });
  });
})();
