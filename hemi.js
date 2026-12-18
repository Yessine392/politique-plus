/* Politique+ : hémicycles plus fiables (Assemblée, Sénat, Parlement européen, fiches).
   - les sièges font quelques pixels sur mobile : on prend le siège le plus proche du doigt ou de la souris ;
   - une bulle affiche le nom (au survol sur ordinateur, au premier toucher sur mobile) ;
     au toucher, un 2e appui (ou le bouton de la bulle) ouvre la fiche ;
   - pas de rejeu des animations à chaque clic, texte central lisible en thème clair. */
(() => {
const css = document.createElement('style'); css.id = 'hemi-css';
css.textContent = `
.hemi{touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.hemi .seat{animation-name:seatfade}
@keyframes seatfade{from{opacity:0}to{opacity:1}}
.still .seat,.still .hemi .seat{animation:none}
.hemi .seat.hl{stroke:#fff;stroke-width:1.6;paint-order:stroke}
.hc1{fill:var(--ink,#fff)}
html.light .hemi .seat[fill="#c9cbe3"]{fill:#8f95bd}html.light .hleg2 i[style*="#c9cbe3"]{background:#8f95bd!important}
.htip{position:fixed;z-index:70;max-width:min(280px,calc(100vw - 24px));padding:9px 12px;border-radius:14px;background:#0b0e2a;color:#f3f4ff;border:1px solid rgba(255,255,255,.18);box-shadow:0 12px 30px rgba(0,0,0,.45);font:500 13px/1.35 Inter,system-ui,sans-serif;pointer-events:none;opacity:0;transform:translateY(4px);transition:opacity .12s,transform .12s}
.htip.on{opacity:1;transform:none}
.htip.tap{pointer-events:auto}
.htip button{display:block;margin-top:7px;min-height:36px;padding:0 14px;border-radius:99px;border:0;background:#f3f4ff;color:#05071a;font:700 13px Inter,sans-serif;cursor:pointer}
@media(max-width:820px){.hw{position:sticky;left:0;width:min(100%,calc(100vw - 64px))}body.txl .hw{width:min(100%,calc((100vw - 64px) / 1.15))}}
`;
document.head.appendChild(css);

const ACT = /^data-(seat|snp|eup|sfk)$/;
const cache = new WeakMap();
const tip = document.createElement('div'); tip.className = 'htip'; tip.setAttribute('role', 'status');
document.body.appendChild(tip);
let armed = null, lastType = 'mouse', passing = false, raf = 0;

function seats(svg) {
  let L = cache.get(svg);
  if (L && L.length && L[0][2].isConnected) return L;
  L = [...svg.querySelectorAll('circle.seat')].map(c => {
    const t = c.querySelector('title'); if (t) { c.dataset.t = t.textContent; t.remove(); } // pas de double bulle (titre natif)
    return [+c.getAttribute('cx'), +c.getAttribute('cy'), c];
  });
  cache.set(svg, L);
  return L;
}
function nearest(svg, x, y) {
  const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
  if (!r.width || !vb || !vb.width) return null;
  const s = Math.min(r.width / vb.width, r.height / vb.height);
  const ox = r.left + (r.width - vb.width * s) / 2, oy = r.top + (r.height - vb.height * s) / 2;
  const px = (x - ox) / s + vb.x, py = (y - oy) / s + vb.y;
  let best = null, bd = 13 * 13; // tolérance ≈ 2 sièges
  for (const [cx, cy, c] of seats(svg)) { if (c.classList.contains('vac')) continue; const d = (cx - px) ** 2 + (cy - py) ** 2; if (d < bd) { bd = d; best = c; } }
  return best;
}
const actionable = c => [...c.attributes].some(a => ACT.test(a.name));
function show(c, tap) {
  if (armed && armed !== c) armed.classList.remove('hl');
  armed = c; c.classList.add('hl');
  const act = actionable(c);
  tip.innerHTML = '';
  const t = document.createElement('div'); t.textContent = c.dataset.t || c.querySelector('title')?.textContent || ''; tip.appendChild(t);
  if (tap && act) { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Voir la fiche →'; b.addEventListener('click', ev => { ev.stopPropagation(); fire(c); }); tip.appendChild(b); }
  tip.classList.toggle('tap', !!tap); tip.classList.add('on');
  const r = c.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  let left = r.left + r.width / 2 - w / 2, top = r.top - h - 10;
  if (top < 70) top = r.bottom + 10;
  left = Math.max(12, Math.min(innerWidth - w - 12, left));
  tip.style.left = left + 'px'; tip.style.top = top + 'px';
}
function hide() { tip.classList.remove('on', 'tap'); if (armed) armed.classList.remove('hl'); armed = null; }
function fire(c) {
  hide();
  passing = true;
  try { c.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, view: window})); } finally { passing = false; }
}

document.addEventListener('pointerdown', e => { lastType = e.pointerType || 'mouse'; }, true);
document.addEventListener('click', e => {
  if (passing) return;
  const svg = e.target.closest?.('svg.hemi');
  if (!svg) { if (!e.target.closest?.('.htip')) hide(); return; }
  const c = nearest(svg, e.clientX, e.clientY);
  if (!c) { hide(); return; }
  if (lastType === 'mouse') { // souris : clic direct sur le siège le plus proche
    if (actionable(c)) { e.stopPropagation(); e.preventDefault(); fire(c); }
    return;
  }
  // toucher : 1er appui = bulle, 2e appui sur le même siège = fiche
  e.stopPropagation(); e.preventDefault();
  if (armed === c && actionable(c)) fire(c); else show(c, true);
}, true);
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const svg = e.target.closest?.('svg.hemi');
  if (!svg) { if (armed && !tip.classList.contains('tap')) hide(); return; }
  cancelAnimationFrame(raf);
  const x = e.clientX, y = e.clientY;
  raf = requestAnimationFrame(() => { const c = nearest(svg, x, y); if (c) { if (c !== armed) show(c, false); svg.style.cursor = actionable(c) ? 'pointer' : 'default'; } else hide(); });
}, {passive: true});
addEventListener('scroll', () => { if (armed) hide(); }, {passive: true});
addEventListener('hashchange', hide);
// la vue est redessinée : la bulle ne doit pas pointer dans le vide
const app = document.getElementById('app');
if (app) new MutationObserver(() => { if (armed && !armed.isConnected) hide(); }).observe(app, {childList: true});
})();
