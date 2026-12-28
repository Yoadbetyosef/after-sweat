/* Scroll effects for the home page (see fx.css). Reads the mode from body[data-s2]: a stack, b curtain, c motion, d stack + motion, h stack for the opening section only. */
(() => {
  const body = document.body, main = document.querySelector('main'); if (!main) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MOTION = [['.s2 h2', 'in'], ['.s2-media', 'zoom'], ['.s2-tiles li', 'in'], ['.s2-bar', 'in'], ['.d3-her', 'in'], ['.d3-main > *', 'in'], ['.s3 > *', 'in'], ['.b4-name', 'zoom'], ['.b4-media', 'zoom'], ['.b4-views', 'in'], ['.b4-sw', 'in'], ['.b4-buy', 'in']];
  let secs = [], mode = '', io = null, ticking = false;
  const visible = () => [...main.querySelectorAll(':scope > section')].filter(s => getComputedStyle(s).display !== 'none');
  function clear() {
    body.classList.remove('fx-stack', 'fx-curtain');
    main.querySelectorAll(':scope > section').forEach(s => { s.classList.remove('fx-sec'); ['position', 'top', 'bottom', 'zIndex', 'transform', 'filter'].forEach(k => s.style[k] = ''); });
    if (io) { io.disconnect(); io = null; }
    main.querySelectorAll('.fx-in,.fx-wipe,.fx-zoom').forEach(e => { e.classList.remove('fx-in', 'fx-wipe', 'fx-zoom', 'fx-on'); e.style.removeProperty('--fd'); });
  }
  function layout() {
    const vh = innerHeight;
    secs.forEach((s, i) => {
      const h = s.offsetHeight;
      // a section keeps rising a third of a screen past its end before it stops, so what sits at its bottom (the buy bar) is not covered straight away
      if (mode === 'a' || mode === 'd') { s.style.position = 'sticky'; s.style.top = Math.min(0, vh - h - Math.round(vh * .32)) + 'px'; s.style.zIndex = String(i + 1); }
      // h: only the opening section is climbed over; the rest scroll normally
      if (mode === 'h') { if (i === 0) { s.style.position = 'sticky'; s.style.top = Math.min(0, vh - h - Math.round(vh * .32)) + 'px'; s.style.zIndex = '1'; } else { if (getComputedStyle(s).position === 'static') s.style.position = 'relative'; s.style.zIndex = '2'; } }
      if (mode === 'b') { s.style.position = 'sticky'; s.style.bottom = Math.min(0, vh - h) + 'px'; s.style.zIndex = String(secs.length - i); }
    });
  }
  function motion() {
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('fx-on'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    MOTION.forEach(([sel, kind]) => main.querySelectorAll(sel).forEach((el, k) => { if (getComputedStyle(el).display === 'none') return; el.classList.add('fx-' + kind); el.style.setProperty('--fd', (Math.min(k, 6) * .09) + 's'); io.observe(el); }));
  }
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false; if (reduce || !(mode === 'a' || mode === 'd' || mode === 'h')) return;
      const vh = innerHeight;
      secs.forEach((s, i) => { const n = secs[i + 1]; if (!n || (mode === 'h' && i > 0)) return; const p = Math.max(0, Math.min(1, 1 - n.getBoundingClientRect().top / vh)); s.style.transform = p > 0 ? 'scale(' + (1 - .06 * p).toFixed(4) + ')' : ''; s.style.filter = p > 0 ? 'brightness(' + (1 - .45 * p).toFixed(3) + ')' : ''; });
    });
  }
  function apply() {
    clear(); mode = body.dataset.s2 || body.dataset.fx || 'a'; secs = visible();
    if (mode === 'a' || mode === 'd' || mode === 'b') { secs.forEach(s => s.classList.add('fx-sec')); body.classList.add(mode === 'b' ? 'fx-curtain' : 'fx-stack'); }
    if (mode === 'h') { secs.slice(0, 2).forEach(s => s.classList.add('fx-sec')); body.classList.add('fx-stack'); }
    layout(); if ((mode === 'c' || mode === 'd') && !reduce) motion(); onScroll();
    if (window.__dockMeasure) window.__dockMeasure();
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { layout(); onScroll(); });
  addEventListener('load', () => { layout(); onScroll(); });
  new MutationObserver(apply).observe(body, { attributes: true, attributeFilter: ['data-s2'] });
  apply(); setTimeout(layout, 600); setTimeout(layout, 2000);
})();
