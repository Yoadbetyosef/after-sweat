/* Home, section 3 (phones): shows the lines of the list one at a time, large, moving on by itself. A long line is made smaller until it fits its fixed space, so the button below never moves. */
(() => {
  const sec = document.querySelector('.s3'); if (!sec) return;
  const lines = [...sec.querySelectorAll('.s3-list span')].map(s => s.textContent), big = sec.querySelector('.s3-big'), box = sec.querySelector('.s3-fit'), count = sec.querySelector('.s3-count');
  if (!lines.length || !big || !box) return;
  const two = n => String(n).padStart(2, '0');
  let i = 0, seen = false;
  function fit() { big.style.fontSize = ''; if (!box.clientHeight) return; let fs = parseFloat(getComputedStyle(big).fontSize); while (big.offsetHeight > box.clientHeight + 1 && fs > 16) { fs -= 1; big.style.fontSize = fs + 'px'; } }
  function set(n) { i = (n + lines.length) % lines.length; big.textContent = lines[i]; if (count) count.textContent = two(i + 1) + ' / ' + two(lines.length); fit(); }
  new IntersectionObserver(es => { seen = es[0].isIntersecting; }, { threshold: .2 }).observe(sec);
  set(0); addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => { if (seen) set(i + 1); }, 1700);
})();
