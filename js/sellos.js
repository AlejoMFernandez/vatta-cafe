// Tarjeta de sellos (demo): vive en este navegador. En producción pasa a Supabase, como la de Sadhana.
export const META = 5;
const K = 'vatta:sellos', MIA = 'vatta:mia';
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const guarda = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} document.dispatchEvent(new Event('sellos')); };
const EJ = [['VT-2041', 'Sofi (ejemplo)', 3, 1], ['VT-2067', 'Nico (ejemplo)', 5, 0], ['VT-2093', 'Caro (ejemplo)', 1, 2]].map(([codigo, nombre, sellos, gratis]) => ({ codigo, nombre, sellos, gratis }));
export const todas = () => lee(K, EJ);
export const una = (c) => todas().find(t => t.codigo === c);
export const mia = () => { const c = lee(MIA, null); return c && una(c); };
export function crear(nombre) {
  const l = todas(); let codigo; do codigo = 'VT-' + (1000 + Math.floor(Math.random() * 9000)); while (l.some(t => t.codigo === codigo));
  guarda(K, [{ codigo, nombre, sellos: 0, gratis: 0 }, ...l]); guarda(MIA, codigo); return una(codigo);
}
const cambia = (c, f) => guarda(K, todas().map(t => t.codigo === c ? { ...t, ...f(t) } : t));
export const sumar = (c) => cambia(c, t => ({ sellos: Math.min(META, t.sellos + 1) }));
export const restar = (c) => cambia(c, t => ({ sellos: Math.max(0, t.sellos - 1) }));
export const canjear = (c) => cambia(c, t => t.sellos >= META ? { sellos: 0, gratis: t.gratis + 1 } : {});
export const alCambiar = (f) => { document.addEventListener('sellos', f); addEventListener('storage', e => { if (e.key === K || e.key === MIA) f(); }); };
export const puntos = (n) => [1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}">${i <= n ? '<svg viewBox="0 0 60 60" aria-hidden="true"><use href="#g"/></svg>' : i}</i>`).join('') + `<i class="${n >= META ? 'on premio' : 'premio'}">gratis</i>`;
