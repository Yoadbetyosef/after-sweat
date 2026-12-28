/* Technology page: fits the technology name to its space, writes the name into the text, and plays the film while it is on screen. */
(() => {
  const h1 = document.querySelector('.tk-name'); if (!h1) return;
  const body = document.body;
  function fit() {
    const n = [...h1.querySelectorAll('.tk-n')].find(e => getComputedStyle(e).display !== 'none'); if (!n || !h1.clientWidth) return;
    h1.style.fontSize = '100px';
    const w = Math.max(...[...n.children].map(s => s.getBoundingClientRect().width));
    if (w > 0) h1.style.fontSize = Math.min(100 * h1.clientWidth / w, innerHeight * .34) + 'px';
    const name = [...n.children].map(s => s.textContent).join(' ');
    document.querySelectorAll('.tk-tn').forEach(e => { e.textContent = name; });
  }
  fit(); ['resize', 'load', 'tk:variant'].forEach(e => addEventListener(e, fit));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  const v = document.querySelector('.tk-video video');
  if (v) new IntersectionObserver(es => { if (es[0].isIntersecting) { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); }, { threshold: .3 }).observe(v);
})();
