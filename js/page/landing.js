(() => {
  const clock = document.getElementById('local-time');
  const format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit'
  });
  function showTime() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = format.format(now);
  }
  showTime();
  setInterval(showTime, 15000);

  // Keep the accent behind the portrait responsive to the pointer without a render loop.
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
  const art = document.querySelector('.portrait-accent');
  function move(event) {
    if (event.pointerType !== 'mouse') return;
    const x = event.clientX / innerWidth - .5;
    const y = event.clientY / innerHeight - .5;
    art.style.transform = 'translate(' + x*12 + 'px,' + y*10 + 'px) rotate(' + x*3 + 'deg)';
  }
  const reset = () => { art.style.transform = ''; };
  function bind() {
    reset();
    if (motion.matches) document.addEventListener('pointermove', move);
    else document.removeEventListener('pointermove', move);
  }
  motion.addEventListener('change', bind);
  document.documentElement.addEventListener('pointerleave', reset);
  bind();
})();
