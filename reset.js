/* RESET. product page: fits the giant word to the width, moves the holographic sheen and tilt with the pointer (or slowly by itself), keeps the buy button label in step with the quantity, and shows the buy bar once the hero has scrolled away. */
(() => {
  const hero = document.querySelector('.rs-hero'), word = document.querySelector('.rs-word'), tilt = document.querySelector('.rs-tilt');
  if (!hero) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // a zero-size marker on the baseline tells where the letters end
  const mark = document.createElement('span'); mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; word.append(mark);
  const buy = document.querySelector('.rs-buy');
  function fit() {
    if (!word.clientWidth) return;
    let size = 100; word.style.fontSize = size + 'px';
    const r = document.createRange(); r.selectNodeContents(word.firstChild); const w = r.getBoundingClientRect().width;
    if (!(w > 0)) return;
    size = 100 * word.clientWidth / w; word.style.fontSize = size + 'px';
    // on short screens, shrink the word until it clears the buy box (desktop layout only)
    if (innerWidth > 800) for (let i = 0; i < 14 && mark.getBoundingClientRect().top > buy.getBoundingClientRect().top - 20; i++) { size *= .96; word.style.fontSize = size + 'px'; }
  }
  fit(); addEventListener('resize', fit); addEventListener('load', fit);
  if (document.fonts && document.fonts.load) document.fonts.load('700 100px Oswald', 'RESET.').then(fit, () => {});
  window.__resetFit = fit;

  // sheen + tilt
  let px = .5, py = .5, last = 0;
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const b = hero.getBoundingClientRect(); px = (e.clientX - b.left) / b.width; py = (e.clientY - b.top) / b.height; last = performance.now();
  });
  function frame(t) {
    let x = px, y = py;
    if (t - last > 1800) { x = .5 + .42 * Math.sin(t / 2600); y = .5 + .3 * Math.cos(t / 3400); }
    tilt.style.setProperty('--sx', (100 - x * 100).toFixed(1) + '%');
    tilt.style.setProperty('--sy', (100 - y * 100).toFixed(1) + '%');
    tilt.style.setProperty('--ry', ((x - .5) * 16).toFixed(2) + 'deg');
    tilt.style.setProperty('--rx', ((.5 - y) * 10).toFixed(2) + 'deg');
    if (!calm) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // quantity -> labels
  const q = document.getElementById('standalone-refill-qty'), add = document.getElementById('add-refill');
  const label = () => { const n = Number(q.value) * 18; add.textContent = 'Add monthly plan — $' + n.toFixed(2) + '/mo'; document.querySelectorAll('[data-rs-total]').forEach(el => el.textContent = '$' + n + '/mo'); };
  q.addEventListener('change', label); label();
  document.querySelectorAll('[data-rs-add]').forEach(b => b.addEventListener('click', () => add.click()));

  // buy bar
  const bar = document.querySelector('.rs-bar');
  if (bar) new IntersectionObserver(es => bar.classList.toggle('on', !es[0].isIntersecting), { threshold: 0 }).observe(document.querySelector('.rs-buy'));
  // the bar leaves when the page ending is uncovered
  const mainEl = document.querySelector('main');
  if (bar && mainEl) { const end = () => bar.classList.toggle('end', mainEl.getBoundingClientRect().bottom < innerHeight - 4); addEventListener('scroll', end, { passive: true }); addEventListener('resize', end); end(); }
  // plan film
  const v = document.querySelector('.rs-plan-film video');
  if (v) new IntersectionObserver(es => { if (es[0].isIntersecting) { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); }, { threshold: .25 }).observe(v);
})();
