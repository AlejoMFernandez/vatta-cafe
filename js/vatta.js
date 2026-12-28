import * as S from './sellos.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], R = document.documentElement, quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, esp = t => new Promise(r => setTimeout(r, t));
const h = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mouse = matchMedia('(hover:hover)').matches;

/* ---------- menu = la tarjeta: cada seccion vista suma un sello ---------- */
const secs = [['Inicio', 'top'], ['La tarjeta', 'tarjeta'], ['La carta', 'carta'], ['La vitrina', 'vitrina'], ['El local', 'local'], ['Cómo llegar', 'llegar']], vistas = new Set([0]);
$('#menu nav').innerHTML = secs.map(([n, i]) => `<a href="#${i}"><svg aria-hidden="true" style="--sello:#F6F0E7;--grano:#4C6892"><use href="#g"/></svg>${n}</a>`).join('');
const pinta = () => { $$('#mini i').forEach((e, i) => e.classList.toggle('on', vistas.has(i))); $$('#menu a').forEach((e, i) => e.classList.toggle('on', vistas.has(i))); if (vistas.size === 6) $('#mini').classList.add('llena'); }; pinta();
$('#mini').onclick = () => $('#menu').showModal();
$$('[data-x]').forEach(b => b.onclick = () => b.closest('dialog').close());
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('#menu nav a')) d.close(); }));
const S6 = $$('[data-s]'), fin = $('.fin'); let sig = 0;
const lee = () => { sig = 0; const y = 50, m = innerHeight * .5; let cur = 0; S6.forEach((s, i) => { const t = s.getBoundingClientRect().top; if (t <= y) cur = i; if (t < m && !vistas.has(i)) { vistas.add(i); pinta(); } });
  const pie = fin.getBoundingClientRect().top <= y; R.classList.toggle('arriba', cur === 0); R.classList.toggle('fuera', cur > 0); R.classList.toggle('claro', pie || cur === 3); const w = $('#tarjeta').getBoundingClientRect(); const ca = $('#carta').getBoundingClientRect(); R.classList.toggle('encarta', ca.top < innerHeight * .75 && ca.bottom > innerHeight * .5); R.classList.toggle('enwow', w.top < innerHeight * .75 && w.bottom > innerHeight * .5); };
const pide = () => { if (!sig) sig = requestAnimationFrame(lee); }; addEventListener('scroll', pide, { passive: true }); addEventListener('resize', pide); lee();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: .12 });
const mira = () => $$('.rv:not(.visto),.sec:not(.visto)').forEach(e => io.observe(e)); mira();

/* ---------- hero: tocas una factura y la mano se la lleva ---------- */
$$('.fx').forEach(e => e.onclick = () => { if (quieto || e.oc) return; e.oc = 1; const [x, y] = e.dataset.d.split(','); e.animate([{ transform: 'none' }, { transform: `translate(${x * 1.1}%,${y * 1.1}%)`, offset: .3 }, { transform: `translate(${x * 1.1}%,${y * 1.1}%)`, offset: .6 }, { transform: 'none' }], { duration: 1700, easing: 'ease-in-out' }).onfinish = () => { e.oc = 0; }; });

/* WOW: su Coffee Guide llena la tarjeta */
const C={c:'#4B2A1C',a:'#6E4029',l:'#C8976A',m:'#A36F49',s:'#DDB98F',e:'#FBF3E6',h:'#5B3226'};
const caf=[['Espresso','1 shot de café','4 oz',[['c',38]]],['Doppio','2 shots de café','4 oz',[['c',50]]],['Macchiato','2 shots y espuma de leche','4 oz',[['c',40],['e',14]]],['Magic','2 shots y leche, apenas cortado','4 oz',[['m',48],['e',8]]],['Americano','2 shots y agua','8 oz',[['a',84]]],['Cappuccino','1 shot y leche espumosa','8 oz',[['l',66],['e',22]]],['Flat white','2 shots y leche, cortado en jarrito','8 oz',[['m',76],['e',11]]],['Latte','1 shot y leche, el café con leche','8 oz',[['l',80],['e',8]]],['Latte macchiato','1 shot y leche, la lágrima','12 oz',[['s',62],['e',28]]],['Mocaccino','1 shot, chocolate, leche y marshmallows','8 oz',[['h',78],['e',12]]]];
let u=0;const taza=(cs,n)=>{let y=104;const id='t'+u++;return `<svg class="taza" viewBox="0 0 134 112" aria-hidden="true"><clipPath id="${id}"><path d="M8 6h84v62a30 30 0 0 1-30 30H38A30 30 0 0 1 8 68z"/></clipPath><path class="cue" d="M94 26h8a19 19 0 0 1 0 38h-8" style="fill:none"/><path class="cue" d="M6 4h88v64a32 32 0 0 1-32 32H38A32 32 0 0 1 6 68z"/><g clip-path="url(#${id})">${cs.map(([k,h])=>{const a=h*.96;y-=a;return `<rect class="cap" x="6" y="${y-5}" width="90" height="${a+.6}" fill="${C[k]}"/>`}).join('')}</g>${n?`<text class="num" x="50" y="${n>5?56:66}">${n}${n>5?'<tspan x="50" dy="24" style="font:600 17px Poppins">gratis</tspan>':''}</text>`:''}</svg>`};
const tz=$('#tz'),tj=$('#tj');let n=0,ocup=false,turno=0;
const info=(a,b)=>{$('#in').textContent=a;$('#id').textContent=b};
const vacia=()=>{n=0;ocup=false;turno++;tz.innerHTML=[1,2,3,4,5,6].map(i=>`<div class="lug">${taza([],i)}${i<6?`<svg class="sel" viewBox="0 0 60 60" style="--g:${[-14,9,-6,16,-10][i-1]}deg" aria-hidden="true"><use href="#g"/></svg>`:''}</div>`).join('');info('¿Qué tomás hoy?','Tocá un café de acá abajo.');tj.classList.remove('vuelta');$('#fr').inert=false;$('#at').inert=true};vacia();
const llena=(lug,cs)=>{const t=document.createElement('div');t.innerHTML=taza(cs);const s=t.firstChild;lug.querySelector('.taza').replaceWith(s);s.classList.add('on');s.querySelectorAll('.cap').forEach((c,i)=>{c.style.transform='none';if(!quieto)c.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:480,delay:i*380,easing:'cubic-bezier(.3,.7,.3,1)',fill:'backwards'})})};
const pasa=()=>{if(!quieto)$('#mano2').animate([{opacity:.6,transform:'none'},{opacity:.6,transform:`translate(${35+(n%3)*22}%,${n>2?26:6}%)`,offset:.45},{opacity:.6,transform:'none'}],{duration:1050,easing:'cubic-bezier(.5,0,.3,1)'})};
const suma=async c=>{if(ocup||n>5)return;ocup=true;const yo=turno,l=tz.children[n];info(c[0],`${c[1]}, ${c[2].replace(' ','\u00a0')}`);llena(l,c[3]);pasa();n++;await esp(quieto?0:470);if(yo!==turno)return;l.querySelector('.sel').classList.add('on');
 if(n===5){await esp(quieto?0:900);if(yo!==turno)return;info('¡Tarjeta llena!','El que sigue lo ponemos nosotros.');llena(tz.children[5],[['l',70],['e',20]]);n=6;await esp(quieto?500:1500);if(yo!==turno)return;tj.classList.add('vuelta');$('#fr').inert=true;$('#at').inert=false}
 else{await esp(quieto?0:180);ocup=false}};
$('#otra').onclick=vacia;
const ba=$('#ba');ba.firstChild.innerHTML=caf.map(c=>`<button>${taza(c[3])}<em>${c[0]}</em></button>`).join('');
let ax=null,as=0,mov=0;[...ba.firstChild.children].forEach((b,i)=>b.onclick=()=>{if(mov<8){if(n>5)vacia();suma(caf[i])}});
ba.addEventListener('pointerdown',e=>{mov=0;if(e.pointerType==='mouse'){ax=e.clientX;as=ba.scrollLeft}});
addEventListener('pointermove',e=>{if(ax===null)return;mov=Math.max(mov,Math.abs(e.clientX-ax));if(mov>7){ba.classList.add('arr');ba.scrollLeft=as-(e.clientX-ax)}});addEventListener('pointerup',()=>{ax=null;ba.classList.remove('arr')});


/* ---------- arrastre con el mouse, desde cualquier lado ---------- */
function arrastra(el) { let x = null, s = 0, v = 0, px = 0, m = 0;
  el.addEventListener('dragstart', e => e.preventDefault());
  el.addEventListener('pointerdown', e => { m = 0; if (e.pointerType === 'mouse' && e.button === 0) { x = px = e.clientX; s = el.scrollLeft; v = 0; } });
  addEventListener('pointermove', e => { if (x === null) return; m = Math.max(m, Math.abs(e.clientX - x)); if (m > 6) { el.classList.add('arr'); el.scrollLeft = s - (e.clientX - x); v = e.clientX - px; px = e.clientX; } });
  addEventListener('pointerup', () => { if (x === null) return; x = null; const f = () => { v *= .93; el.scrollLeft -= v; if (Math.abs(v) > .6) requestAnimationFrame(f); else el.classList.remove('arr'); }; f(); });
  el.addEventListener('click', e => { if (m > 6) { e.stopPropagation(); e.preventDefault(); } }, true); }

/* ---------- vitrina ---------- */
const V = [['cheesecake', 'Cheesecake', 'tortas'], ['keylime', 'Key lime pie', 'key-lime'], ['canela', 'Roll de canela', 'roll-canela'], ['tostado', 'Tostado de chipá', 'tostado-chipa'], ['nuez', 'Torta de nuez', 'tortas'], ['avocado', 'Avocado toast', 'avocado'], ['medialuna', 'Medialuna, para mojar', 'medialuna'], ['yogurt', 'Yogurt con granola', 'yogurt']];
const fila = $('#fila');
fila.innerHTML = V.map(([f, n, id], i) => `<article class="fv" data-id="${id}"><button class="ft" type="button" aria-label="Ver ${n}" data-v="${i}"><img src="img/v/${f}-s.webp" srcset="img/v/${f}-s.webp 480w, img/v/${f}.webp 900w" sizes="(min-width:768px) 29vw, 70vw" width="900" height="1160" alt="${n}" loading="lazy" draggable="false"><span class="mano"><img src="img/mano.webp" width="1550" height="1150" alt="" loading="lazy" data-kit-ph="no" draggable="false"></span></button><div class="dt"><div><strong>${n}</strong><span class="pr"></span></div>${id === 'tortas' ? '<span></span>' : `<div data-kit-qty="${id}"></div>`}</div></article>`).join('');
arrastra(fila);
const paso = () => fila.children[1].offsetLeft - fila.children[0].offsetLeft;
$$('.fle button').forEach((b, i) => b.onclick = () => fila.scrollBy({ left: (i ? 1 : -1) * paso(), behavior: quieto ? 'auto' : 'smooth' }));
const fvs = [...fila.children];
if (mouse) fvs.forEach(f => { f.onpointerenter = () => f.classList.add('act'); f.onpointerleave = () => f.classList.remove('act'); });
else { let t; const c = () => { const r = fila.getBoundingClientRect(), v = r.top < innerHeight * .6 && r.bottom > innerHeight * .3, k = fvs.reduce((a, b) => Math.abs(b.getBoundingClientRect().left - 24) < Math.abs(a.getBoundingClientRect().left - 24) ? b : a); fvs.forEach(f => f.classList.toggle('act', v && f === k)); }; const d = () => { clearTimeout(t); t = setTimeout(c, 160); }; fila.addEventListener('scroll', d, { passive: true }); addEventListener('scroll', d, { passive: true }); }

/* la escena: la sombra sigue al mouse, respira sola y se escapa si tocan la torta */
if (!quieto) { const mano = $('#mano'); let huye = 0, tx = 0, ty = 0, x = -500, y = 60, on = false, id;
  new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) requestAnimationFrame(f); }, { rootMargin: '-15% 0px' }).observe($('#esc'));
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = (e.clientX / innerWidth - .35) * 110; ty = (e.clientY / innerHeight - .5) * 70; } }, { passive: true });
  const f = t => { if (!on) return; const s = Math.sin(t / 1500); x += (tx + s * 14 - huye - x) * (huye ? .16 : .05); y += (ty + Math.cos(t / 1900) * 8 - y) * .05; mano.firstElementChild.style.transform = `translate(${x}px,${y}px) rotate(${s * 1.2 - huye * .012}deg)`; requestAnimationFrame(f); };
  $('#torta').onclick = () => { huye = innerWidth * .8; clearTimeout(id); id = setTimeout(() => { huye = 0; }, 1100); $('#torta img').animate([{ rotate: '0deg' }, { rotate: '-3deg' }, { rotate: '2deg' }, { rotate: '0deg' }], { duration: 420 }); }; }

/* ---------- visor: la foto entera, siempre ---------- */
const visor = $('#visor'), vi = visor.querySelector('.cj img'); let VL = [], vn = 0;
const va = (n) => { vn = (n + VL.length) % VL.length; const [src, alt] = VL[vn]; vi.style.opacity = 0; const im = new Image(); im.onload = () => { if (VL[vn][0] !== src) return; vi.src = src; vi.alt = alt; vi.style.opacity = 1; }; im.src = src; visor.querySelector('.nv span').textContent = `${vn + 1} / ${VL.length}`; visor.querySelector('.nv').style.visibility = VL.length > 1 ? '' : 'hidden'; };
const abre = (l, n = 0) => { VL = l; va(n); visor.showModal(); };
visor.querySelectorAll('.nv button').forEach((b, i) => b.onclick = () => va(vn + (i ? 1 : -1)));
visor.addEventListener('keydown', e => { if (e.key === 'ArrowRight') va(vn + 1); if (e.key === 'ArrowLeft') va(vn - 1); });
{ let x0 = null; const c = visor.querySelector('.cj'); c.addEventListener('pointerdown', e => { x0 = e.clientX; }); c.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) va(vn + (d < 0 ? 1 : -1)); else if (e.target === c) visor.close(); }); c.addEventListener('dragstart', e => e.preventDefault()); }
fila.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) abre(V.map(([f, n]) => [`img/v/${f}.webp`, n]), +b.dataset.v); });

/* ---------- el local ---------- */
const L = [['vidriera', 'Un latte contra la vidriera de Vatta'], ['salon', 'El salón, con mesas de madera y lámparas de mimbre'], ['lamparas', 'Lámparas de mimbre encendidas'], ['vereda', 'La vereda de Céspedes 2619 con el cartel de Vatta'], ['oso', 'Un latte con un osito dibujado y un alfajor'], ['barra', 'La barra, con la máquina y dos cafés'], ['mesa', 'Mesa con croissants, torta y café al sol'], ['brunch', 'Avocado toast, yogurt y café'], ['pasteleria', 'Rolls, croissants y cookies'], ['focaccia', 'Sándwich de focaccia con tomates y un latte']];
$('#mos').innerHTML = L.slice(0, 5).map(([f, a], i) => `<button type="button" data-l="${i}" aria-label="Ampliar: ${a}"><img src="img/l/${f}-s.webp" srcset="img/l/${f}-s.webp 640w, img/l/${f}.webp 1200w" sizes="(min-width:768px) ${i ? 25 : 50}vw, 74vw" width="640" height="800" alt="${a}" loading="lazy" draggable="false">${i === 4 ? '<span class="mas">Ver las 10 fotos</span>' : ''}</button>`).join('');
arrastra($('#mos'));
$('#mos').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) abre(L.map(([f, a]) => [`img/l/${f}.webp`, a]), +b.dataset.l); });

/* ---------- carta ---------- */
const nombres = ['Café', 'Salado', 'Dulce', 'Fríos y té', 'Combos'], cols = [...$$('.lam .col'), $('#combos')], tabs = $$('#tabs button'), [ant, prox] = $$('#pasos button');
const parte = (n, foco) => { tabs.forEach((b, i) => { b.classList.toggle('on', i === n); b.setAttribute('aria-selected', i === n); }); cols.forEach((c, i) => c.classList.toggle('on', i === n));
  const t = tabs[n]; $('#tabs').scrollTo({ left: t.offsetLeft - innerWidth / 2 + t.offsetWidth / 2, behavior: quieto ? 'auto' : 'smooth' }); ant.textContent = n ? '← ' + nombres[n - 1] : ''; prox.textContent = n < 4 ? nombres[n + 1] + ' →' : ''; ant.style.visibility = n ? '' : 'hidden'; prox.style.visibility = n < 4 ? '' : 'hidden'; ant.onclick = () => parte(n - 1, 1); prox.onclick = () => parte(n + 1, 1);
  if (foco !== undefined && !quieto) cols[n].animate([{ opacity: 0, transform: 'translateX(26px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
  if (foco) $('#tabs').scrollIntoView({ block: 'start', behavior: quieto ? 'auto' : 'smooth' }); };
tabs.forEach((b, i) => b.onclick = () => parte(i, 0)); parte(0);
const precio = (p, c) => { const v = p.variantes; return v?.length ? `<span class="pr"><s>${c.money(v[0].precio)}</s>${c.money(v[1]?.precio)}</span>` : `<span class="pr">${p.precio == null ? '<em>Consultar</em>' : c.money(p.precio)}</span>`; };
const fila1 = (p, c) => { const t = `<span><b>${h(p.nombre)}</b>${p.descripcion ? `<small>${h(p.descripcion)}</small>` : ''}</span>`; return (p.foto ? `<button class="nom f" type="button" data-foto="${h(c.asset(p.foto))}" data-n="${h(p.nombre)}"><img src="${h(c.asset(p.foto))}" width="46" height="46" alt="" loading="lazy">${t}</button>` : `<div class="nom">${t}</div>`) + precio(p, c); };
const cartas = Object.fromEntries(['cafe', 'frios', 'te', 'bebidas'].map(k => ['c-' + k, { template: fila1, pedir: false }]));
for (const k of ['salado', 'dulce']) cartas['c-' + k] = { itemClass: 'con', template: (p, c) => fila1(p, c) + (p.precio == null || p.disponible === false ? '<span></span>' : `<div data-kit-qty="${p.id}"></div>`) };
cartas.combos = { pedir: false, template: (p, c) => `<div style="display:flex;gap:22px;align-items:center;min-width:0;flex:1">${p.foto ? `<img src="${h(c.asset(p.foto))}" width="112" height="112" alt="" loading="lazy">` : ''}<div><strong>${h(p.nombre)}</strong><p>${h(p.descripcion || '')}</p></div></div>${precio(p, c)}` };
const flota = $('#flota'), fi = flota.firstElementChild;
if (mouse) { $('#lam').addEventListener('pointerover', e => { const b = e.target.closest('[data-foto]'); if (b) { if (fi.getAttribute('src') !== b.dataset.foto) { flota.classList.remove('on'); fi.onload = () => flota.classList.add('on'); fi.src = b.dataset.foto; } else flota.classList.add('on'); } else flota.classList.remove('on'); }); $('#lam').addEventListener('pointerleave', () => flota.classList.remove('on'));
  $('#lam').addEventListener('pointermove', e => { const x = e.clientX + 260 > innerWidth ? e.clientX - 256 : e.clientX + 26, y = Math.min(innerHeight - 240, Math.max(8, e.clientY - 115)); flota.style.transform = `translate(${x}px,${y}px)`; }, { passive: true }); }
$('#lam').addEventListener('click', e => { const b = e.target.closest('[data-foto]'); if (b) abre([[b.dataset.foto, b.dataset.n]]); });

/* los precios de la vitrina salen de la carta del panel */
document.addEventListener('kit:carta', e => e.detail.productos.forEach(p => $$(`.fv[data-id="${p.id}"] .pr`).forEach(x => { x.textContent = p.precio == null ? 'Consultá el precio' : '$ ' + p.precio.toLocaleString('es-AR'); })));
document.addEventListener('kit:carrito', e => { const n = (e.detail?.lineas || []).reduce((a, l) => a + (l.cant || 0), 0), b = $('#lleva'); b.hidden = !n; b.querySelector('b').textContent = n; });

/* ---------- mi tarjeta ---------- */
const pc = $('#pc'), sello = '<i><svg aria-hidden="true"><use href="#g"/></svg></i>';
const dibuja = async () => { const t = S.mia();
  if (!t) { pc.innerHTML = `<h2>Tu tarjeta, en el celu</h2><p style="margin-top:10px">Cinco cafés y el sexto va por nuestra cuenta. Sin papelito que perder.</p><form><label for="nom">¿Cómo te llamás?</label><input id="nom" autocomplete="given-name" maxlength="24" required><button class="bt az">Crear mi tarjeta${sello}</button></form>`;
    pc.querySelector('form').onsubmit = e => { e.preventDefault(); const v = $('#nom').value.trim(); if (v) S.crear(v); }; return; }
  const { crearQR, qrSVG } = await import('../kit/core/qr.js');
  const url = new URL('mostrador/?c=' + t.codigo, location.href).href, f = S.META - t.sellos;
  pc.innerHTML = `<h2>${f ? `Hola, ${h(t.nombre)}` : '¡Este es gratis!'}</h2><div class="dig"><b>${t.sellos} de ${S.META} sellos</b><span>${f ? (f === 1 ? 'Te falta un café' : `Te faltan ${f} cafés`) : 'Pedilo en el mostrador'}</span><div class="f">${S.puntos(t.sellos)}</div></div><div class="qr"><span>${qrSVG(crearQR(url), { color: '#16233F', margen: 1 })}</span><div><b>${t.codigo}</b>Mostralo con cada café.</div></div><p class="demo">Es una demo: la tarjeta queda en este navegador. <a href="mostrador/?c=${t.codigo}" target="_blank" rel="noopener">Abrí el mostrador</a>, sumale un sello y volvé acá.</p>`; };
S.alCambiar(() => { if ($('#pop').open) dibuja(); });
$$('[data-tarjeta]').forEach(b => b.onclick = () => { dibuja(); $('#pop').showModal(); });

/* ---------- kit ---------- */
/* el kit se baja recién cuando la primera pantalla ya está lista */
await Promise.race([new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r)), esp(2500), new Promise(r => addEventListener('scroll', r, { once: true, passive: true }))]);
const { initKit } = await import('../kit/kit.js?v=1');
const kit = await initKit({ config: 'cliente.json', cartas, carrito: { fab: false }, imagenes: { lqip: 'img/lqip.json' } });
{ const H = kit.config.horarios, D = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'], lindo = t => t.replace(/^0/, '');
  const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()), v = t => p.find(x => x.type === t).value, d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(v('weekday')), a = `${v('hour')}:${v('minute')}`, hoy = H[D[d]]?.[0], man = H[D[(d + 1) % 7]]?.[0];
  $('#estado').textContent = hoy && a >= hoy[0] && a < hoy[1] ? `Abierto hasta las ${lindo(hoy[1])} hs` : hoy && a < hoy[0] ? `Hoy abrimos a las ${lindo(hoy[0])} hs` : man ? `Mañana abrimos a las ${lindo(man[0])} hs` : 'Hoy cerrado';
  $$('#horas [data-d]').forEach(e => { const [x, y = x] = e.dataset.d.split('-').map(Number); e.classList.toggle('hoy', d >= x && d <= y); }); }
mira();
