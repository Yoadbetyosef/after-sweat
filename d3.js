/* Home, section 3 (computers): one line of the list is lit at a time and moves on by itself; pointing at a line lights it. Where a line is shown large, a long one is made smaller until it fits its fixed space, so the button never moves. */
(() => {
  document.querySelectorAll('.d3').forEach(sec => {
    const items = [...sec.querySelectorAll('.d3-list li')], big = sec.querySelector('.d3-big'), box = sec.querySelector('.d3-fit'), count = sec.querySelector('.d3-count'); if (!items.length) return;
    const n = items.length, two = k => String(k).padStart(2, '0');
    let i = 0, hold = false, seen = false;
    function fit() { if (!big || !box) return; big.style.fontSize = ''; if (!box.clientHeight) return; let fs = parseFloat(getComputedStyle(big).fontSize); while (big.offsetHeight > box.clientHeight + 1 && fs > 18) { fs -= 2; big.style.fontSize = fs + 'px'; } }
    function set(k) { i = (k + n) % n; items.forEach((el, j) => el.classList.toggle('on', j === i)); if (big) big.textContent = items[i].querySelector('span').textContent; if (count) count.textContent = two(i + 1) + ' / ' + two(n); fit(); }
    items.forEach((el, k) => { el.addEventListener('pointerenter', () => { hold = true; set(k); }); el.addEventListener('pointerleave', () => { hold = false; }); });
    new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) fit(); }, { threshold: .2 }).observe(sec);
    set(0); addEventListener('resize', fit);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => { if (seen && !hold) set(i + 1); }, 1700);
  });
})();
