/* Politique+ — confort d'usage : thème clair/sombre, application installable (PWA), présentation pour un nouveau visiteur,
   accessibilité (titre de page, focus après navigation) et partage de son vote en image.
   Chargé dans <head>, juste après la feuille de style principale. Ne dépend que de window.PPX (exposé par index.html). */
(function () {
'use strict';
const root = document.documentElement, head = document.head;
const KT = 'politiqueplus.theme', KO = 'politiqueplus.onboarded';
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const add = (tag, attrs) => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); head.appendChild(e); return e; };
const has = sel => !!head.querySelector(sel);

/* ---------- métadonnées PWA ---------- */
if (!has('link[rel=manifest]')) add('link', {rel: 'manifest', href: 'manifest.webmanifest'});
if (!has('link[rel=icon]')) add('link', {rel: 'icon', type: 'image/png', href: 'icon-192.png'});
if (!has('link[rel=apple-touch-icon]')) add('link', {rel: 'apple-touch-icon', href: 'apple-touch-icon.png'});
[['mobile-web-app-capable', 'yes'], ['apple-mobile-web-app-capable', 'yes'], ['apple-mobile-web-app-status-bar-style', 'black-translucent'], ['apple-mobile-web-app-title', 'Politique+']]
  .forEach(([n, c]) => { if (!has(`meta[name="${n}"]`)) add('meta', {name: n, content: c}); });
if (!has('meta[name=description]')) add('meta', {name: 'description', content: 'Un débat politique par jour : vote, compare avec les citations sourcées des candidats à la présidentielle 2027 et avec les votes réels de l’Assemblée.'});
const themeMeta = head.querySelector('meta[name=theme-color]') || add('meta', {name: 'theme-color', content: '#121212'});

/* ---------- thème clair : dérivé automatiquement de la feuille sombre ----------
   Les couleurs neutres (blancs, gris bleutés, fonds sombres) sont inversées en luminosité vers une palette encre/papier ;
   les couleurs franches (partis, pour/contre, accents) sont conservées. :where() garde la spécificité d'origine. */
const INK = [17, 17, 17], PAPER = [253, 244, 223]; // encre et papier de la refonte
const PROP = /^(color|background-color|background-image|border-(top|right|bottom|left)-color|box-shadow|fill|stroke|outline-color|text-shadow|caret-color|text-decoration-color|--)/;
function conv(r, g, b) {
  if (Math.max(r, g, b) - Math.min(r, g, b) > 70) return null;
  const L = (r + g + b) / 765; if (L > .3 && L < .78) return null; // tons moyens (pastilles, légendes) : inchangés
  const t = 1 - L;
  return INK.map((v, i) => Math.round(v + (PAPER[i] - v) * t));
}
const lum = c => { const f = x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
function deepen(c) { let k = 1, d = c; while (lum(d) > .16 && k > .2) { k -= .05; d = c.map(x => Math.round(x * k)); } return d; }
function convValue(v, text) {
  if (/color-mix|var\(--c\)/.test(v)) return v;
  return v.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b|rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)\s*(?:[,/]\s*([\d.]+%?))?\s*\)/gi, (m, hex, r, g, b, a) => {
    let c;
    if (hex) { const h = hex.length === 3 ? hex.replace(/./g, x => x + x) : hex; c = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); }
    else c = [+r, +g, +b];
    let n = conv(c[0], c[1], c[2]);
    if (!n) { const neutral = Math.max(...c) - Math.min(...c) <= 70; if (!text || (text === 'neutral' && !neutral) || lum(c) <= .16) return m; n = deepen(c); }
    return a != null ? `rgba(${n.join(',')},${a})` : `rgb(${n.join(',')})`;
  });
}
function splitSel(s) { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out.map(x => x.trim()).filter(Boolean); }
function prefix(sel) {
  return splitSel(sel).map(s => /^:root\b/.test(s) ? s.replace(/^:root/, 'html.light') : /^html\b/.test(s) ? s.replace(/^html/, 'html.light') : ':where(html.light) ' + s).join(',');
}
function walk(rules, out) {
  for (const r of rules) {
    if (r.selectorText && r.style) {
      if (/^html\.light|:where\(html\.light\)/.test(r.selectorText)) continue;
      let body = '';
      for (let i = 0; i < r.style.length; i++) {
        const p = r.style[i]; if (!PROP.test(p)) continue;
        const v = r.style.getPropertyValue(p); if (!v) continue;
        body += `${p}:${convValue(v, p === 'color' || p === 'caret-color' ? 'all' : p.startsWith('--') ? 'neutral' : '')}${r.style.getPropertyPriority(p) ? '!important' : ''};`;
      }
      if (body) out.push(`${prefix(r.selectorText)}{${body}}`);
    } else if (r.cssRules && r.conditionText != null && !(r instanceof CSSKeyframesRule)) {
      const sub = []; walk(r.cssRules, sub);
      if (sub.length) out.push(`${r.media ? '@media ' : '@supports '}${r.conditionText}{${sub.join('')}}`);
    }
  }
}
const EXTRA = `
html.light{color-scheme:light;--mute:#4a4a4a}
html.light .aura i{opacity:.2!important;filter:blur(110px)}
html.light .aura:after{opacity:.35}
html.light [fill="#fff"],html.light [fill="white"],html.light [fill="#f3f4ff"]{fill:#111}
html.light [stroke="#fff"]{stroke:#111}
html.light [stroke^="rgba(255,255,255"]{stroke:rgba(17,17,17,.18)}
html.light [fill^="rgba(255,255,255"]{fill:rgba(17,17,17,.1)}
html.light .seat,html.light .hemi circle{stroke:none}
html.light .av,html.light .dav{color:#fff}
html.light b[style="color:#fff"],html.light span[style="color:#fff"]{color:var(--ink)!important}
html.light [style="background:rgba(255,255,255,.04)"]{background:rgba(17,17,17,.04)!important}
`;
let lightEl = null;
function buildLight() {
  const out = [];
  for (const sh of document.styleSheets) { if (sh.ownerNode === lightEl || sh.ownerNode?.id === 'ux-base') continue; let rs; try { rs = sh.cssRules; } catch (e) { continue; } walk(rs, out); }
  if (!lightEl) { lightEl = document.createElement('style'); lightEl.id = 'ux-light'; }
  lightEl.textContent = out.join('\n') + EXTRA;
  head.appendChild(lightEl);
}
const sysLight = matchMedia('(prefers-color-scheme: light)');
const forced = (new URLSearchParams(location.search).get('theme') || '').match(/^(light|dark)$/)?.[0];
const viewer = () => root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; // thème imposé par la visionneuse Claude, s'il y en a un
let theme = forced || get(KT) || viewer();
function applyTheme(t, save) {
  theme = t;
  if (t === 'light') buildLight();
  root.classList.toggle('light', t === 'light');
  themeMeta.setAttribute('content', t === 'light' ? '#FDF4DF' : '#121212');
  if (save) set(KT, t);
  const b = document.getElementById('thm');
  if (b) { const l = t === 'light'; b.setAttribute('aria-pressed', l); b.setAttribute('aria-label', l ? 'Passer en mode sombre' : 'Passer en mode clair'); b.title = b.getAttribute('aria-label'); b.innerHTML = l ? ICON_MOON : ICON_SUN; }
}
const ICON_SUN = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
const ICON_MOON = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
if (theme === 'light') applyTheme('light');
new MutationObserver(() => { if (!forced && !get(KT) && viewer() !== theme) applyTheme(viewer()); }).observe(root, {attributes: true, attributeFilter: ['data-theme']});
sysLight.addEventListener?.('change', e => { if (!get(KT) && !forced) applyTheme(e.matches ? 'light' : 'dark'); });

/* ---------- styles propres à ce module ---------- */
const base = document.createElement('style'); base.id = 'ux-base';
base.textContent = `
:root{--mute:#b9bedf}
.sel>span{color:var(--ink);opacity:.9}
#thm{display:inline-grid;place-items:center}
@media(max-width:820px){.bar #thm{margin-left:auto}.bar #thm+.tsz{margin-left:8px}}
@media(max-width:820px){nav{overflow-x:auto;scrollbar-width:none;justify-content:flex-start;scroll-snap-type:x proximity}nav::-webkit-scrollbar{display:none}nav a{flex:1 0 54px;scroll-snap-align:center}}
h1[tabindex="-1"]:focus,h2[tabindex="-1"]:focus{outline:none}
.uxsh{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:99px;border:1px solid var(--edge);background:var(--glass);color:var(--ink);font:600 14px Inter,system-ui,sans-serif;text-decoration:none!important}
.uxsh[hidden],.uxfoot [hidden]{display:none}.uxsh svg{width:17px;height:17px}.uxsh:hover{border-color:currentColor}
.uxfoot{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:6px}
.uxfoot button{color:var(--mute);text-decoration:underline;text-underline-offset:3px;font-size:13px}
#onb{border:0;padding:0;background:none;color:var(--ink);max-width:min(480px,calc(100vw - 24px));width:100%;overflow:visible}
#onb::backdrop{background:rgba(3,4,16,.6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
html.light #onb::backdrop{background:rgba(17,17,17,.25)}
#onb .ob{position:relative;padding:30px 28px 22px;border-radius:30px;border:1px solid var(--edge);background:linear-gradient(160deg,color-mix(in srgb,var(--bg) 88%,#2f5bff),var(--bg) 55%,color-mix(in srgb,var(--bg) 85%,#ff2e4d));box-shadow:0 40px 120px -30px rgba(0,0,0,.6);animation:obin .45s cubic-bezier(.2,.8,.2,1)}
@keyframes obin{from{opacity:0;transform:translateY(24px) scale(.97)}}
#onb .ico{width:58px;height:58px;border-radius:18px;display:grid;place-items:center;font-size:28px;background:var(--glass);border:1px solid var(--edge);margin-bottom:16px}
#onb h2{font:800 27px/1.1 Poppins,Inter,sans-serif;letter-spacing:-.02em;margin:0 0 10px}
#onb p{margin:0;color:var(--mute);font-size:16px;line-height:1.55}
#onb .dots{display:flex;gap:6px;margin:22px 0 18px}#onb .dots i{height:6px;width:6px;border-radius:9px;background:var(--edge);transition:width .3s}#onb .dots i.on{width:22px;background:var(--ink)}
#onb .act{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
#onb .act .go{margin-left:auto;padding:12px 22px;border-radius:99px;background:var(--ink);color:var(--bg);font-weight:700}
#onb .act .skip2{color:var(--mute);padding:12px 6px}
#onb .x{position:absolute;top:14px;right:14px;width:40px;height:40px;border-radius:50%;color:var(--mute);font-size:22px;line-height:1}
#onb .inst{margin-top:14px;display:flex;gap:8px;flex-wrap:wrap}
#onb kbd{font:inherit;font-weight:700;color:var(--ink)}
@media(prefers-reduced-motion:reduce){#onb .ob{animation:none}}
`;
head.appendChild(base);

/* ---------- installation (PWA) ---------- */
let bip = null;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); bip = e; syncInstall(); });
addEventListener('appinstalled', () => { bip = null; syncInstall(); toastX('Politique+ est installée'); });
async function install() {
  if (bip) { bip.prompt(); try { await bip.userChoice; } catch (e) {} bip = null; syncInstall(); return; }
  if (isIOS) toastX('Sur iPhone : bouton Partager, puis « Sur l’écran d’accueil »');
}
function syncInstall() { document.querySelectorAll('[data-install]').forEach(b => { b.hidden = standalone() || !(bip || isIOS); }); }
let inFrame = true; try { inFrame = window.top !== window.self; } catch (e) {}
if ('serviceWorker' in navigator && location.protocol === 'https:' && !inFrame) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

/* ---------- présentation pour un nouveau visiteur ---------- */
const STEPS = [
  {i: '🗳️', t: 'Un débat par jour', p: 'Chaque jour, une question qui divise la présidentielle 2027. Vote pour ou contre en un geste, puis découvre ce qu’en pensent les autres. Tu peux changer d’avis jusqu’à minuit.'},
  {i: '💬', t: 'Les candidats, citations à l’appui', p: 'Les principaux candidats répondent avec leurs propres mots : chaque citation est exacte et sourcée (média, date, lien). Pas de résumé déguisé.'},
  {i: '🏛️', t: 'Les actes, pas seulement les mots', p: 'L’onglet Votes montre ce que les groupes et les 574 députés ont réellement voté à l’Assemblée, d’après Datan et Leurs Votes. Tu peux aussi y retrouver ton député.'},
  {i: '🧭', t: 'Trouve ta place', p: 'La Boussole calcule tes affinités avec chaque candidat à partir de tes votes. Reviens chaque jour pour garder ta série.', last: true}
];
let ob = null, step = 0, lastFocus = null;
function obRender() {
  const s = STEPS[step];
  ob.innerHTML = `<div class="ob"><button class="x" type="button" data-ob="close" aria-label="Fermer la présentation">×</button>
    <div class="ico" aria-hidden="true">${s.i}</div>
    <h2 id="obt">${s.t}</h2><p id="obd">${s.p}</p>
    ${s.last ? `<div class="inst"><button class="uxsh" type="button" data-install data-ob="install"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Installer l’application</button></div>` : ''}
    <div class="dots" aria-hidden="true">${STEPS.map((_, i) => `<i class="${i === step ? 'on' : ''}"></i>`).join('')}</div>
    <p class="sr" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Étape ${step + 1} sur ${STEPS.length}</p>
    <div class="act">${step ? '<button type="button" class="skip2" data-ob="prev">Précédent</button>' : '<button type="button" class="skip2" data-ob="close">Passer</button>'}
      <button type="button" class="go" data-ob="${s.last ? 'close' : 'next'}">${s.last ? 'C’est parti' : 'Suivant'}</button></div></div>`;
  syncInstall();
  ob.querySelector('.go').focus();
}
function openOnboarding() {
  if (!ob) {
    ob = document.createElement('dialog'); ob.id = 'onb'; ob.setAttribute('aria-labelledby', 'obt'); ob.setAttribute('aria-describedby', 'obd');
    document.body.appendChild(ob);
    ob.addEventListener('click', e => {
      if (e.target === ob) return closeOnboarding();
      const a = e.target.closest('[data-ob]')?.dataset.ob; if (!a) return;
      if (a === 'next') { step++; obRender(); } else if (a === 'prev') { step--; obRender(); } else if (a === 'install') install(); else closeOnboarding();
    });
    ob.addEventListener('close', () => { set(KO, '1'); lastFocus?.focus?.(); });
    ob.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && step < STEPS.length - 1) { step++; obRender(); } else if (e.key === 'ArrowLeft' && step) { step--; obRender(); } });
  }
  if (!ob.showModal) return;
  lastFocus = document.activeElement; step = 0; obRender(); if (!ob.open) ob.showModal(); ob.querySelector('.go').focus();
}
function welcome() {
  if (document.getElementById('pp-hi')) return;
  const b = document.createElement('div'); b.id = 'pp-hi'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Bienvenue');
  b.innerHTML = '<p><b>Nouveau ?</b> Une question par jour : vote en un clic, puis compare avec les candidats et les députés.</p><button type="button" data-hi="how">Comment ça marche</button><button type="button" data-hi="x" aria-label="Fermer le message de bienvenue">✕</button>';
  const done = () => { set(KO, '1'); b.remove(); };
  b.addEventListener('click', e => { const a = e.target.closest('[data-hi]')?.dataset.hi; if (!a) return; done(); if (a === 'how') openOnboarding(); });
  document.body.appendChild(b);
  document.getElementById('app')?.addEventListener('click', e => { if (e.target.closest('[data-vote]')) done(); });
}
function closeOnboarding() { if (ob?.open) ob.close(); set(KO, '1'); }

/* ---------- partage du vote en image ---------- */
function toastX(m) { const t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(toastX.t); toastX.t = setTimeout(() => t.classList.remove('on'), 2600); }
const SHARE_ICON = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
function wrapLines(x, text, maxW) { const out = []; let cur = ''; for (const w of text.split(/\s+/)) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
async function voteImage() {
  const P = window.PPX; if (!P) return;
  const d = P.debateFor(P.today), v = P.mine[d.id]; if (!v) return toastX('Vote d’abord, puis partage ton choix');
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  try { await document.fonts.ready; } catch (e) {}
  x.fillStyle = '#05071a'; x.fillRect(0, 0, W, H);
  const blob = (cx, cy, r, col) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col + 'bb'); g.addColorStop(1, col + '00'); x.fillStyle = g; x.fillRect(0, 0, W, H); };
  blob(120, 100, 720, '#2f5bff'); blob(W, H - 80, 700, '#ff2e4d'); blob(W * .3, H, 520, '#5a2bff');
  x.fillStyle = '#fff'; x.font = '900 46px Poppins, sans-serif'; x.fillText('Politique', 80, 112); const pw = x.measureText('Politique').width; x.fillStyle = '#ff2e4d'; x.fillText('+', 82 + pw, 112);
  x.fillStyle = 'rgba(255,255,255,.75)'; x.font = '600 26px Inter, sans-serif'; x.textAlign = 'right';
  x.fillText('Débat du ' + P.dateOf(P.today).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long'}), W - 80, 106); x.textAlign = 'left';
  x.fillStyle = 'rgba(255,255,255,.6)'; x.font = '700 24px Inter, sans-serif'; x.fillText((d.theme || '').toUpperCase(), 80, 250);
  let fs = 76, lines; const q = d.q;
  do { x.font = `800 ${fs}px Poppins, sans-serif`; lines = wrapLines(x, q, W - 160); fs -= 3; } while (lines.length * fs * 1.15 > 430 && fs > 38);
  fs += 3; x.fillStyle = '#fff'; lines.forEach((l, i) => x.fillText(l, 80, 330 + i * fs * 1.12));
  const y0 = 330 + lines.length * fs * 1.12 + 70;
  const col = v === 'pour' ? '#34d378' : v === 'contre' ? '#ff2e4d' : '#a3a8cc';
  x.fillStyle = 'rgba(255,255,255,.7)'; x.font = '600 30px Inter, sans-serif'; x.fillText('Mon vote', 80, y0);
  x.font = '900 120px Poppins, sans-serif'; x.fillStyle = col; x.fillText(P.VL[v].toUpperCase(), 76, y0 + 120);
  const t = P.shared && P.shared[d.id];
  if (t) {
    const n = t.pour + t.contre + t.neutre || 1, pp = Math.round(100 * t.pour / n), pc = Math.round(100 * t.contre / n), by = y0 + 200, bw = W - 160;
    x.fillStyle = 'rgba(255,255,255,.1)'; x.beginPath(); x.roundRect ? x.roundRect(80, by, bw, 26, 13) : x.rect(80, by, bw, 26); x.fill();
    x.fillStyle = '#34d378'; x.beginPath(); x.roundRect ? x.roundRect(80, by, bw * pp / 100, 26, 13) : x.rect(80, by, bw * pp / 100, 26); x.fill();
    x.fillStyle = '#ff2e4d'; x.beginPath(); x.roundRect ? x.roundRect(80 + bw * (1 - pc / 100), by, bw * pc / 100, 26, 13) : x.rect(80 + bw * (1 - pc / 100), by, bw * pc / 100, 26); x.fill();
    x.font = '700 30px Inter, sans-serif'; x.fillStyle = '#fff'; x.fillText(`Pour ${pp} %`, 80, by + 72); x.textAlign = 'right'; x.fillText(`Contre ${pc} %`, W - 80, by + 72); x.textAlign = 'left';
    x.fillStyle = 'rgba(255,255,255,.6)'; x.font = '500 24px Inter, sans-serif'; x.fillText(`${n} participant${n > 1 ? 's' : ''} sur Politique+`, 80, by + 112);
  }
  x.fillStyle = '#fff'; x.font = '800 44px Poppins, sans-serif'; x.fillText('Et toi, tu votes quoi ?', 80, H - 120);
  const host = /claude|localhost|^$/.test(location.hostname) ? '' : location.hostname;
  x.fillStyle = 'rgba(255,255,255,.65)'; x.font = '500 26px Inter, sans-serif'; x.fillText(host ? host : 'Un débat par jour, des citations sourcées', 80, H - 70);
  const data = await new Promise(r => cv.toBlob(r, 'image/png'));
  await shareOrSave(data, 'politique-plus-mon-vote-' + d.id + '.png', `${d.q} J’ai voté « ${P.VL[v]} » sur Politique+. Et toi ?`);
}
async function shareOrSave(data, filename, text) {
  const file = new File([data], filename, {type: 'image/png'});
  const coarse = matchMedia('(pointer: coarse)').matches;
  if (coarse && navigator.canShare?.({files: [file]})) {
    try { await navigator.share({files: [file], text, title: 'Politique+'}); return; } catch (e) { if (e?.name === 'AbortError') return; }
  }
  const dl = window.PPX?.dl?.();
  try {
    if (dl) { await dl.save({filename, data}); toastX('Image enregistrée'); return; }
    const u = URL.createObjectURL(data), a = document.createElement('a'); a.href = u; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toastX('Image téléchargée');
  } catch (e) { if (e?.code !== 'declined') toastX('Téléchargement impossible ici'); }
}
window.PPShare = shareOrSave;
function syncShare(app) {
  const P = window.PPX, sv = app.querySelector('.subv'), vb = app.querySelector('.vb');
  if (!P || !sv || !vb) return;
  let b = sv.querySelector('#uxvote');
  if (!b) { b = document.createElement('button'); b.id = 'uxvote'; b.type = 'button'; b.className = 'uxsh'; b.style.textDecoration = 'none'; b.innerHTML = SHARE_ICON + 'Partager mon vote'; b.addEventListener('click', voteImage); sv.appendChild(b); }
  const id = vb.dataset.id; b.hidden = !(P.mine[id] && P.debateFor(P.today).id === id);
}

/* ---------- branchement une fois le DOM prêt ---------- */
function ready() {
  const app = document.getElementById('app');
  // bouton de thème
  const tsz = document.getElementById('tsz');
  if (tsz && !document.getElementById('thm')) {
    const b = document.createElement('button'); b.id = 'thm'; b.type = 'button'; b.className = 'tsz';
    tsz.parentNode.insertBefore(b, tsz);
    b.addEventListener('click', () => applyTheme(theme === 'light' ? 'dark' : 'light', true));
  }
  applyTheme(theme);
  // pied de page : installer + revoir la présentation
  const fw = document.querySelector('footer .wrap');
  if (fw && !fw.querySelector('.uxfoot')) {
    const f = document.createElement('div'); f.className = 'uxfoot';
    f.innerHTML = '<button type="button" data-howto>Comment ça marche ?</button><button type="button" data-install hidden>Installer l’application</button>';
    f.addEventListener('click', e => { if (e.target.closest('[data-howto]')) openOnboarding(); else if (e.target.closest('[data-install]')) install(); });
    fw.appendChild(f); syncInstall();
  }
  if (app) {
    // titre de page + focus sur le titre après chaque changement de vue (lecteurs d'écran, clavier)
    let nav = false;
    addEventListener('hashchange', () => { nav = true; });
    new MutationObserver(() => {
      syncShare(app);
      // chaque vue a un titre de niveau 1 (lecteurs d'écran) : à défaut de <h1>, le premier <h2> en tient lieu
      if (!app.querySelector('h1, [aria-level="1"]')) { const h2 = app.querySelector('h2'); if (h2) { h2.setAttribute('role', 'heading'); h2.setAttribute('aria-level', '1'); } }
      const h = app.querySelector('h1, h2');
      const label = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
      const pz = location.hash.startsWith('#presidentielle') ? app.querySelector('[data-pz-tab][aria-pressed="true"],[data-pz-tab][aria-selected="true"]')?.textContent.trim() : '';
      if (pz) { document.title = pz + ' · Présidentielle 2027 · Politique+'; } else
      document.title = label ? (label.length > 70 ? label.slice(0, 68) + '…' : label) + ' · Politique+' : 'Politique+';
      if (nav && h) { nav = false; if (!app.contains(document.activeElement) || document.activeElement === app) { h.setAttribute('tabindex', '-1'); h.focus({preventScroll: true}); } }
    }).observe(app, {childList: true});
    app.addEventListener('click', e => { if (e.target.closest('[data-vote]')) setTimeout(() => syncShare(app), 0); });
    syncShare(app);
  }
  if (!get(KO) && !forced) {
    let voted = false; try { voted = Object.keys(JSON.parse(localStorage.getItem('politiqueplus.votes.v1') || '{}')).length > 0; } catch (e) {}
    // plus de fenêtre qui bloque le vote : un bandeau d'une ligne, seulement sur l'accueil (pas sur un lien partagé)
    if (voted) set(KO, '1'); else if (/^#?(aujourdhui)?$/.test(location.hash)) setTimeout(welcome, 600);
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
addEventListener('load', () => { if (theme === 'light') buildLight(); });
// feuilles de style ajoutées plus tard par d'autres modules : on régénère le thème clair
let rb; new MutationObserver(ms => { if (ms.some(m => [...m.addedNodes].some(n => (n.tagName === 'STYLE' || n.tagName === 'LINK') && n !== lightEl && n.id !== 'ux-base'))) { clearTimeout(rb); rb = setTimeout(() => { if (theme === 'light') buildLight(); }, 50); } }).observe(head, {childList: true});
// barre de navigation mobile défilable : garder l'onglet actif visible
addEventListener('hashchange', () => setTimeout(() => document.querySelector('#nav a[aria-current]')?.scrollIntoView({inline: 'center', block: 'nearest'}), 30));
})();
