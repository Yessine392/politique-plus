/* Politique+ — refonte visuelle (déc. 2026)
   Sur la page d'un débat, range la question et les boutons dans un encart « Vote du jour »
   bien distinct du titre de la page, et affiche la question lettre par lettre.
   Ne touche pas au rendu de index.html : on déplace les nœuds existants (mêmes boutons, mêmes id),
   donc les votes, résultats et partages continuent de marcher tels quels. */
(function () {
  const app = document.getElementById('app');
  if (!app) return;
  const root = document.documentElement;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const typed = new Set(); // questions déjà tapées pendant cette visite : pas de nouvelle animation au re-rendu

  /* halos : la palette par défaut (bleu, rouge, violet) devient jaune et bleu ; les couleurs des candidats restent */
  const MAP = {'#2f5bff': '#FCD227', '#ff2e4d': '#3C3CEF', '#5a2bff': '#3C3CEF'};
  const recolor = () => {
    for (const k of ['--a1', '--a2', '--a3']) {
      const v = root.style.getPropertyValue(k).trim().toLowerCase();
      if (MAP[v]) root.style.setProperty(k, MAP[v]);
    }
  };
  new MutationObserver(recolor).observe(root, {attributes: true, attributeFilter: ['style']});
  recolor();

  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const firstRound = new Date(2027, 3, 18);
  const daysTo = () => { const n = new Date(); return Math.max(0, Math.ceil((firstRound - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5)); };
  const left = () => { const n = new Date(), m = 1440 - (n.getHours() * 60 + n.getMinutes()); return Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); };
  const today = () => new Date().toLocaleDateString('fr-FR', {weekday: 'long', day: 'numeric', month: 'long'});

  function typeIn(q, text) {
    q.setAttribute('aria-label', text);
    q.innerHTML = '';
    const ghost = el('span', 'tw-ghost'); ghost.textContent = text; ghost.setAttribute('aria-hidden', 'true');
    const tw = el('span', 'tw'); tw.setAttribute('aria-hidden', 'true');
    const t = document.createTextNode(''), caret = el('i');
    tw.append(t, caret); q.append(ghost, tw);
    if (calm() || typed.has(text)) { t.data = text; return; }
    typed.add(text);
    let i = 0;
    const step = Math.max(22, Math.min(48, 2600 / text.length));
    const tm = setInterval(() => {
      if (!q.isConnected) { clearInterval(tm); return; }
      i++; t.data = text.slice(0, i);
      if (i >= text.length) clearInterval(tm);
    }, step);
  }

  function build(stage) {
    stage.dataset.vdj = '1';
    const eb = stage.querySelector(':scope > .eyebrow'), h = stage.querySelector(':scope > .q'),
      vote = stage.querySelector(':scope > .vote'), subv = stage.querySelector(':scope > .subv');
    if (!eb || !h || !vote) return;
    const isToday = !!eb.querySelector('.live'), future = stage.dataset.when === 'future';
    const when = eb.querySelector(':scope > b')?.textContent.trim() || 'Débat';
    const text = h.textContent.replace(/\s+/g, ' ').trim();

    /* titre de la page */
    const title = el('h1', 'pp-today');
    if (isToday) title.innerHTML = `Aujourd’hui <small>${today()} · J-${daysTo()} avant le 1er tour</small>`;
    else title.textContent = when;

    /* encart du vote */
    const card = el('div', 'vdj' + (isToday ? '' : future ? ' old soon' : ' old'));
    card.setAttribute('role', 'group'); card.setAttribute('aria-label', isToday ? 'Vote du jour' : 'Vote');
    const top = el('div', 'vdj-top', isToday
      ? '<b><i aria-hidden="true"></i>Vote du jour · à toi de voter</b><span data-left></span>'
      : future ? '<b>À venir · vote en avance</b><span>Le débat ouvre ce jour-là, tu peux déjà donner ton avis</span>'
      : '<b>Débat passé · vote toujours ouvert</b><span>Tu peux encore donner ton avis</span>');
    const inner = el('div', 'vdj-in');
    const q = el('h2', 'q');
    const lbl = el('p', 'vdj-lbl', 'Ton vote');
    const hint = el('p', 'vdj-hint', 'Une question par jour · un clic suffit · résultats en direct après ton vote');
    eb.before(title);
    title.after(card);
    inner.append(eb, q, lbl, vote);
    if (subv) inner.append(subv);
    inner.append(hint);
    card.append(top, inner);
    h.remove();
    typeIn(q, text);
    document.title = (text.length > 70 ? text.slice(0, 68) + '…' : text) + ' · Politique+';

    /* après le vote : un lien vers la suite du parcours (candidats, boussole, débats suivants) */
    const next = el('a', 'vdj-next', 'Et maintenant ? Compare avec les candidats <span aria-hidden="true">↓</span>');
    next.href = '#'; inner.append(next);
    next.addEventListener('click', e => { e.preventDefault(); const ns = app.querySelector('section.ns'); if (ns) { ns.scrollIntoView({behavior: calm() ? 'auto' : 'smooth', block: 'start'}); ns.querySelector('a,button')?.focus({preventScroll: true}); } });
    const sync = () => card.classList.toggle('done', !!card.querySelector('[data-vote][aria-pressed="true"]'));
    sync();
    new MutationObserver(sync).observe(card, {subtree: true, attributes: true, attributeFilter: ['aria-pressed']});
    const sl = top.querySelector('[data-left]');
    if (sl) {
      const tick = () => { if (!sl.isConnected) { clearInterval(it); return; } sl.textContent = 'Clôture à minuit · reste ' + left(); };
      const it = setInterval(tick, 30000); tick();
    }
  }

  /* chiffres posés sur la couleur d'un candidat : texte noir si la couleur est claire */
  const ink = () => app.querySelectorAll('.pz-split span[style*="background"]:not([data-ink])').forEach(sp => {
    sp.dataset.ink = '1';
    const m = getComputedStyle(sp).backgroundColor.match(/[\d.]+/g); if (!m || (m[3] != null && +m[3] < .6)) return;
    const L = ([r, g, b]) => { const f = x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
    const l = L(m.map(Number)); if ((l + .05) / .0556 > 1.05 / (l + .05)) sp.style.color = '#111';
  });
  const scan = () => { app.querySelectorAll('.stage:not([data-vdj])').forEach(build); ink(); };
  new MutationObserver(scan).observe(app, {childList: true, subtree: true});
  scan();
})();
