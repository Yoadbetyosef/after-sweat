/* Home ending: keeps the big AFTER SWEAT name exactly as wide as its space; Back to top. */
(() => {
  const w = document.querySelector('.ft-word'); if (!w) return;
  function fit() { if (!w.clientWidth) return; w.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(w); const x = r.getBoundingClientRect().width; if (x > 0) w.style.fontSize = (100 * w.clientWidth / x) + 'px'; }
  fit(); ['resize', 'load'].forEach(e => addEventListener(e, fit));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  const top = document.querySelector('.ft [data-top]'); if (top) top.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });
})();
