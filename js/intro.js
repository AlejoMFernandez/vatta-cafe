/* Intro: se escribe el logo y las manos entran con las facturas. */
(async () => {
  const R = document.documentElement, $$ = s => [...document.querySelectorAll(s)], esp = t => new Promise(r => setTimeout(r, t)), E = 'cubic-bezier(.2,.8,.2,1)';
  if (!R.classList.contains('con-intro')) return;
  await Promise.race([Promise.all([document.fonts.ready, ...$$('.hero img').filter(i => i.offsetParent).map(i => i.decode().catch(() => {}))]), esp(800)]);
  $$('.esp').forEach(e => { e.style.animation = 'none'; });
  const ver = (e, k, o) => { e.classList.remove('esp'); return e.animate(k, { duration: 700, easing: E, fill: 'backwards', ...o }); };
  const sube = [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }];
  ver(document.getElementById('marca'), [{ clipPath: 'inset(0 100% 0 0)', transform: 'scale(1.12)' }, { clipPath: 'inset(0 0 0 0)', transform: 'scale(1.12)', offset: .6 }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], { duration: 950, easing: 'cubic-bezier(.6,0,.2,1)' });
  await esp(560);
  $$('.fx').filter(e => e.offsetParent).forEach((e, i) => { const [x, y] = e.dataset.d.split(','); ver(e, [{ transform: `translate(${x}%,${y}%)` }, { transform: `translate(${-x * .05}%,${-y * .05}%)`, offset: .75 }, { transform: 'none' }], { delay: i * 70, duration: 780 }); });
  $$('.hero h1,.hero .ac .esp,.mini').forEach((e, i) => ver(e, sube, { delay: 180 + i * 70, duration: 520 }));
  $$('.esp').forEach(e => e.classList.remove('esp')); R.classList.remove('con-intro');
})();
