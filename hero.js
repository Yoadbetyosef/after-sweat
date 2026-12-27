/* Home hero: picks the wide or the vertical cut of the film, keeps the wordmark exactly as wide as the hero, and starts the film (muted, looping). */
(() => {
  const film = document.querySelector('.hz-film'), word = document.querySelector('.hz-word');
  if (!film || !word) return;
  const narrow = matchMedia('(max-width: 800px)');
  function pick() {
    const tall = narrow.matches;
    const src = tall ? film.dataset.tall : film.dataset.wide;
    if (film.getAttribute('src') !== src) {
      film.poster = tall ? film.dataset.tallPoster : film.dataset.widePoster;
      film.setAttribute('src', src);
    }
    play();
  }
  function play() { film.muted = true; const p = film.play(); if (p && p.catch) p.catch(() => {}); }
  function fit() {
    if (!word.clientWidth) return;
    word.style.fontSize = '100px';
    const r = document.createRange(); r.selectNodeContents(word); const w = r.getBoundingClientRect().width;
    if (w > 0) word.style.fontSize = (100 * word.clientWidth / w) + 'px';
  }
  pick(); fit();
  if (narrow.addEventListener) narrow.addEventListener('change', () => { pick(); fit(); });
  addEventListener('resize', fit); addEventListener('load', fit);
  if (document.fonts && document.fonts.load) document.fonts.load('700 100px Oswald', 'AFTER SWEAT').then(fit, () => {});
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  // If the browser holds the film until a first touch, start it then. Pause it while the hero is off screen.
  ['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => { if (film.paused && film.dataset.out !== '1') play(); }, { passive: true }));
  new IntersectionObserver(es => { const on = es[0].isIntersecting; film.dataset.out = on ? '0' : '1'; if (on) play(); else film.pause(); }, { threshold: 0.05 }).observe(film);
})();
