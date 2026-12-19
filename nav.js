/* Politique+ : navigation simplifiée.
   4 rubriques dans la barre (Débat, Candidats, Votes, Présidentielle) + un bouton Menu qui ouvre
   le plan complet du site et les réglages d'affichage (thème, taille du texte).
   Sous la barre, une rangée de raccourcis propre à la rubrique (Débat et Candidats ;
   Votes et Présidentielle ont déjà leurs onglets). */
(() => {
const GROUPS = [
  {k: 'debat', t: 'Débattre', d: 'Une question par jour, ton avis, ta boussole.', l: [
    ['aujourdhui', 'Le débat du jour'], ['archives', 'Tous les débats'], ['boussole', 'Ma boussole'], ['jeu', 'Jeu : qui a dit ça ?']]},
  {k: 'candidats', t: 'Les candidats', d: 'Ce qu’ils disent, ce qu’ils promettent.', l: [
    ['candidats', 'Les 7 candidats'], ['extraits', 'Citations'], ['videos', 'Vidéos'], ['promesses', 'Promesses face aux votes'], ['comparer', 'Comparer']]},
  {k: 'votes', t: 'Les votes', d: 'Ce que leurs partis votent au Parlement.', l: [
    ['votes-scrutins', 'Les scrutins'], ['votes-essentiel', 'L’essentiel en un coup d’œil'], ['votes-deputes', 'Les 574 députés'], ['votes-amendements', 'Amendements'], ['votes-temps', 'Dans le temps'], ['votes-apres', 'Et après ? Conséquences'], ['votes-themes', '11 sujets passés au crible'], ['votes-alliances', 'Qui vote avec qui'], ['votes-groupes', 'Les groupes en chiffres'], ['votes-classements', 'Classements'], ['votes-senat', 'Sénat'], ['votes-senateurs', 'Les 348 sénateurs'], ['votes-europe', 'Parlement européen']]},
  {k: 'presidentielle', t: 'Présidentielle 2027', d: 'Sondages, calendrier, parrainages.', l: [
    ['presidentielle-sondages', 'Sondages'], ['presidentielle-second', 'Second tour'], ['presidentielle-calendrier', 'Calendrier'], ['presidentielle-parrainages', 'Parrainages'], ['presidentielle-campagne', 'La campagne'], ['presidentielle-historique', 'Élections passées']]}
];
// raccourcis affichés sous la barre
const SUB = {
  debat: [['aujourdhui', 'Aujourd’hui', h => h === 'aujourdhui' || h === ''], ['archives', 'Tous les débats', h => h === 'archives' || h.startsWith('jour-')], ['boussole', 'Ma boussole', h => h.startsWith('boussole')], ['jeu', 'Qui a dit ça ?', h => h === 'jeu']],
  candidats: [['candidats', 'Les 7 candidats', h => h === 'candidats' || h.startsWith('c-')], ['extraits', 'Citations', h => h.startsWith('extraits')], ['videos', 'Vidéos', h => h.startsWith('videos')], ['promesses', 'Promesses', h => h.startsWith('promesses')], ['comparer', 'Comparer', h => h.startsWith('comparer')]]
};
const group = h => /^(c-|candidats|extraits|videos|promesses|comparer)/.test(h) ? 'candidats' : h.startsWith('votes') ? 'votes' : h.startsWith('presidentielle') ? 'presidentielle' : 'debat';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

const css = document.createElement('style'); css.id = 'nav-css';
css.textContent = `
#nav button.nmore{position:relative;z-index:0;padding:9px 15px;border-radius:99px;font:600 14px Inter,sans-serif;color:var(--mute);display:flex;align-items:center;gap:7px;white-space:nowrap;background:none;border:0;cursor:pointer;transition:color .25s}
#nav button.nmore:hover,#nav button.nmore[aria-expanded=true]{color:var(--ink)}
#nav button.nmore svg{width:18px;height:18px;display:block}
#nav button.nmore[aria-expanded=true] svg{transform:rotate(90deg)}#nav button.nmore svg{transition:transform .25s}
@media(min-width:821px){#nav a[data-grp] .nl{display:inline}#nav a[data-grp] .ns{display:none}#nav a[data-grp] svg{display:none}#nav button.nmore span{display:inline}}
.bar .acb{margin-left:12px}
.subnav{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-top:2px;padding-bottom:2px;margin-top:-4px;position:relative;z-index:2}
.subnav::-webkit-scrollbar{display:none}
.subnav:empty{display:none}
.subnav a{flex:none;text-decoration:none;font-weight:600;font-size:13.5px;color:var(--mute);padding:7px 14px;border-radius:99px;border:1px solid var(--edge);background:rgba(255,255,255,.03);transition:color .2s,background .2s}
.subnav a:hover{color:var(--ink);background:rgba(255,255,255,.07)}
.subnav a[aria-current]{color:#05071a;background:#f3f4ff;border-color:#f3f4ff}
.mega-bg{position:fixed;inset:0;z-index:44;background:rgba(3,4,16,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .25s}
.mega-bg.on{opacity:1;pointer-events:auto}
.mega{position:fixed;z-index:45;top:74px;left:50%;width:min(1000px,calc(100vw - 32px));transform:translate(-50%,-8px);opacity:0;visibility:hidden;transition:opacity .22s,transform .22s var(--ease),visibility 0s .22s;padding:22px;border-radius:26px;background:#0b0e2a;border:1px solid var(--edge);box-shadow:0 30px 80px rgba(0,0,0,.55);max-height:calc(100dvh - 96px);overflow:auto;overscroll-behavior:contain}
.mega.on{opacity:1;visibility:visible;transform:translate(-50%,0);transition:opacity .22s,transform .22s var(--ease)}
.mega .mg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 18px}
.mega h3{margin:0 0 2px;font:800 17px Poppins,sans-serif}
.mega h3 a{color:inherit;text-decoration:none}
.mega p{min-height:2.8em;margin:0 0 10px;font-size:12.5px;color:var(--mute);line-height:1.4}
.mega ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}
.mega li a{display:flex;align-items:center;min-height:38px;padding:4px 10px;margin:0 -10px;border-radius:12px;text-decoration:none;color:var(--ink);font-size:14.5px;font-weight:500}
.mega li a:hover,.mega li a:focus-visible{background:rgba(255,255,255,.07)}
.mega li a[aria-current]{background:rgba(255,255,255,.1);font-weight:700}
.mega li a[aria-current]:before{content:"";width:6px;height:6px;border-radius:50%;background:var(--red);margin-right:8px;flex:none}
.mega .mfoot{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin-top:18px;padding-top:16px;border-top:1px solid var(--edge)}
.mega .mset{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--mute)}
.mega .mset .tsz{margin:0}
.mega .mlink{background:none;border:0;color:var(--mute);font:500 14px Inter,sans-serif;text-decoration:underline;cursor:pointer;min-height:40px;padding:0}
.mega .mhead{display:none}
@media(max-width:820px){
  .bar .acb{margin-left:auto}
  #nav button.nmore{flex:1;flex-direction:column;gap:3px;font-size:10.5px;padding:8px 2px;border-radius:16px;min-width:0}
  #nav a,#nav button.nmore{flex:1 1 0!important}
  .subnav{padding-top:4px}
  .mega{top:auto;bottom:0;left:0;right:0;width:auto;transform:translateY(24px);border-radius:26px 26px 0 0;padding:16px 18px calc(96px + env(safe-area-inset-bottom));max-height:86dvh}
  .mega.on{transform:none}
  .mega .mg{grid-template-columns:1fr 1fr;gap:16px 14px}
  .mega p{min-height:0}
  .mega .mhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
  .mega .mhead b{font:800 20px Poppins,sans-serif}
  .mega .mhead button{width:44px;height:44px;border-radius:50%;font-size:22px;color:var(--mute);background:rgba(255,255,255,.06);border:0}
  .mega:before{content:"";position:absolute;top:7px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:9px;background:rgba(255,255,255,.2)}
}
@media(max-width:380px){.mega .mg{grid-template-columns:1fr}}
`;
document.head.appendChild(css);

const nav = document.getElementById('nav');
const header = document.querySelector('header');
if (!nav || !header) return;

// panneau « Menu »
const bg = document.createElement('div'); bg.className = 'mega-bg';
const mega = document.createElement('div'); mega.id = 'mega'; mega.className = 'mega';
mega.setAttribute('role', 'dialog'); mega.setAttribute('aria-label', 'Toutes les rubriques'); mega.setAttribute('aria-modal', 'false');
mega.innerHTML = `<div class="mhead"><b>Toutes les rubriques</b><button type="button" data-mclose aria-label="Fermer le menu">×</button></div>
  <div class="mg">${GROUPS.map(g => `<div><h3><a href="#${g.l[0][0]}">${esc(g.t)}</a></h3><p>${esc(g.d)}</p><ul>${g.l.map(([h, t]) => `<li><a href="#${h}">${esc(t)}</a></li>`).join('')}</ul></div>`).join('')}</div>
  <div class="mfoot"><span class="mset" id="mset-thm">Thème</span><span class="mset" id="mset-tsz">Taille du texte</span><button type="button" class="mlink" data-mhow>Comment ça marche ?</button></div>`;
document.body.appendChild(bg); document.body.appendChild(mega);

const more = document.createElement('button');
more.type = 'button'; more.className = 'nmore'; more.id = 'navmore';
more.setAttribute('aria-expanded', 'false'); more.setAttribute('aria-controls', 'mega');
more.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg><span>Menu</span>';
nav.appendChild(more);

let opener = null;
function open() {
  opener = document.activeElement;
  mega.classList.add('on'); bg.classList.add('on'); more.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => (mega.querySelector('li a[aria-current]') || mega.querySelector('li a'))?.focus({preventScroll: true}));
}
function close(back) {
  if (!mega.classList.contains('on')) return;
  mega.classList.remove('on'); bg.classList.remove('on'); more.setAttribute('aria-expanded', 'false');
  if (back && opener && opener.focus) opener.focus({preventScroll: true});
}
more.addEventListener('click', () => mega.classList.contains('on') ? close(true) : open());
bg.addEventListener('click', () => close(true));
mega.addEventListener('click', e => {
  if (e.target.closest('[data-mclose]')) return close(true);
  if (e.target.closest('[data-mhow]')) { close(); document.querySelector('[data-howto]')?.click(); return; }
  const a = e.target.closest('a[href^="#"]');
  if (a) { close(); if (a.getAttribute('href') === location.hash) { e.preventDefault(); window.dispatchEvent(new HashChangeEvent('hashchange')); } }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && mega.classList.contains('on')) close(true); });
// le focus quitte le menu (Tab après le dernier lien) : on le referme
mega.addEventListener('focusout', e => { if (e.relatedTarget && !mega.contains(e.relatedTarget) && e.relatedTarget !== more) close(); });
// le compte s'ouvre par-dessus : on ferme le menu
document.addEventListener('click', e => { if (e.target.closest('.acb')) close(); }, true);

// rangée de raccourcis sous la barre
const sub = document.createElement('div'); sub.id = 'subnav'; sub.className = 'wrap subnav';
sub.setAttribute('aria-label', 'Dans cette rubrique'); sub.setAttribute('role', 'navigation');
header.after(sub);

function sync(h) {
  h = h ?? location.hash.slice(1);
  const g = group(h || 'aujourdhui');
  nav.querySelectorAll('a[data-grp]').forEach(a => a.toggleAttribute('aria-current', a.dataset.grp === g));
  const s = SUB[g];
  const html = s ? s.map(([k, t, m]) => `<a href="#${k}"${m(h) ? ' aria-current="page"' : ''}>${esc(t)}</a>`).join('') : '';
  if (sub.dataset.g !== g || sub.dataset.h !== h) { sub.innerHTML = html; sub.dataset.g = g; sub.dataset.h = h; sub.querySelector('[aria-current]')?.scrollIntoView({inline: 'nearest', block: 'nearest'}); }
  // lien courant dans le menu
  const vt = h.startsWith('votes') ? 'votes-' + (h.split('-')[1] && !/^v\d/.test(h.split('-')[1]) ? h.split('-')[1] : 'scrutins') : null;
  mega.querySelectorAll('li a').forEach(a => { const k = a.getAttribute('href').slice(1); a.toggleAttribute('aria-current', vt ? k === vt : (k === h || (k === 'presidentielle-sondages' && h === 'presidentielle') || (k === 'aujourdhui' && !h) || (k === 'candidats' && h.startsWith('c-')) || (k === 'archives' && h.startsWith('jour-')) || (h.startsWith(k + '-') && !k.includes('-')))); });
}
addEventListener('hashchange', () => { close(); sync(); });
window.PPnav = {sync, group, close};

// réglages (créés par ux.js) déplacés dans le menu ; on attend que ux.js ait ajouté le bouton de thème
function moveSettings() {
  const thm = document.getElementById('thm'), tsz = document.getElementById('tsz');
  if (thm) document.getElementById('mset-thm').appendChild(thm);
  if (tsz) document.getElementById('mset-tsz').appendChild(tsz);
}
const init = () => { moveSettings(); sync(); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(init, 0)); else init();
sync();
})();
