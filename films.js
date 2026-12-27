/* No automatic video audio, no offscreen playback. Reduced-motion preference is respected. */
(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const videos = Array.from(document.querySelectorAll('.campaign-video'));
 // The full-bleed background has a negative stacking level. Move its control into the section.
 videos.forEach(video => {
   const media=video.parentElement, control=media.querySelector('.film-control');
   if (!control) return;
   const section=media.closest('.hero,.day-story');
   if(section) section.appendChild(control);
   video.muted=true; video.defaultMuted=true;
   const label=control.querySelector('.film-state'),icon=control.querySelector('span');
   let inView=false, userPaused=false, manuallyStarted=false;
   function paint(){const playing=!video.paused;control.setAttribute('aria-pressed',playing);control.setAttribute('aria-label',playing?'Pause film':'Play film');label.textContent=playing?'PAUSE FILM':'PLAY FILM';icon.textContent=playing?'Ⅱ':'▶';}
   const play=()=>{if(!video.src)video.src=video.dataset.src;video.play().catch(()=>paint());};
   const sync=()=>{if(inView&&!document.hidden&&!userPaused&&(!reduced.matches||manuallyStarted))play();else video.pause();};
   control.onclick=()=>{if(video.paused){userPaused=false;manuallyStarted=true;play()}else{userPaused=true;video.pause()}};
   video.addEventListener('play',paint);video.addEventListener('pause',paint);video.addEventListener('error',()=>{control.hidden=true;video.hidden=true;}); 
   const watcher=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync()},{threshold:0.18});watcher.observe(media);
   document.addEventListener('visibilitychange',sync);reduced.addEventListener?.('change',sync);
 });
})();
