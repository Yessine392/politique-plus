/* Politique+ — question du jour à la façon de Pol (pol-app.fr).
   Les questions datées (jour-data.js, généré par scripts/jour.py depuis jour/*.json) remplacent la rotation du catalogue :
   question de Pol saisie à la main (.pol.json) > question rédigée > question automatique tirée du dernier vote marquant de l'Assemblée.
   Ce module ajoute : l'origine de la question, le vote de l'Assemblée révélé après votre vote (avec les groupes des candidats),
   le résultat d'hier (comme Pol le lendemain) et la page #question-pol pour saisir la question de Pol en 30 secondes. */
(function () {
  const P = window.PP; if (!P) return;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const REPO = 'Yessine392/politique-plus';
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const VL = {pour: 'Pour', contre: 'Contre', neutre: 'Sans avis'};
  const POS = {P: ['Pour', 'p'], C: ['Contre', 'c'], A: ['Abstention', 'a'], '-': ['Pas de position', 'n']};

  const css = document.createElement('style');
  css.textContent = `
.pj-orig{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;font-size:13px;border:1px solid var(--edge);background:var(--glass);color:inherit;text-decoration:none}
.pj-orig i{width:8px;height:8px;border-radius:50%;background:#7c5cff;font-style:normal}
.pj-orig.an i{background:#34d378}
.pj-an{margin-top:22px;max-width:820px;padding:20px 22px}
.pj-an h3{margin:0 0 4px;font-size:18px}
.pj-an .sub{margin:0 0 14px;color:var(--mute);font-size:14px}
.pj-lock{display:flex;align-items:center;gap:10px;color:var(--mute);font-size:15px}
.pj-lock b{color:inherit}
.pj-sc{padding:12px 0;border-top:1px solid var(--edge)}
.pj-sc:first-of-type{border-top:0}
.pj-sc .t{font-weight:600}
.pj-sc .m{font-size:13px;color:var(--mute);margin:2px 0 10px}
.pj-sc .m .ok{color:#34d378;font-weight:700}.pj-sc .m .ko{color:#ff6b81;font-weight:700}
.pj-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.pj-g div{display:flex;flex-direction:column;gap:2px;padding:9px 12px;border-radius:14px;background:var(--glass);border:1px solid var(--edge);border-left:4px solid var(--c);font-size:13px}
.pj-g b{font-size:14px}
.pj-g .p{color:#34d378}.pj-g .c{color:#ff6b81}.pj-g .a{color:#c9b458}.pj-g .n{color:var(--mute)}
.pj-g .me{outline:2px solid currentColor}
.pj-me{margin-top:12px;font-size:15px}
.pj-hier{margin-top:22px;max-width:820px;padding:18px 22px;display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;text-decoration:none;color:inherit}
.pj-hier .pj-k{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);font-weight:700}
.pj-hier .pj-hq{flex:1 1 320px;font-weight:600}
.pj-hier .pj-bar{display:flex;height:10px;border-radius:99px;overflow:hidden;background:rgba(255,255,255,.08);flex:1 1 220px}
.pj-hier .pj-bar i{display:block}
.pj-hier small{color:var(--mute)}
.pj-avr{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:baseline;padding:12px 0;border-top:1px solid var(--edge);text-decoration:none;color:inherit}
.pj-avr .pj-k{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);font-weight:700;min-width:96px}
.pj-avr .pj-hq{flex:1 1 300px;font-weight:600}
.pj-avr .pj-go{color:var(--mute);font-size:14px}
.pj-avr:hover .pj-hq{text-decoration:underline}
.pj-form{max-width:720px;display:grid;gap:14px;padding:22px}
.pj-form label{display:grid;gap:6px;font-weight:600;font-size:14px}
.pj-form input,.pj-form textarea,.pj-form select{font:inherit;font-weight:400;padding:11px 14px;border-radius:14px;border:1px solid var(--edge);background:rgba(0,0,0,.25);color:inherit}
.pj-form textarea{min-height:96px;resize:vertical}
.pj-form .hint{font-weight:400;color:var(--mute);font-size:13px}
.pj-form pre{white-space:pre-wrap;word-break:break-word;font-size:12px;max-height:220px;overflow:auto;padding:12px;border-radius:14px;background:rgba(0,0,0,.3);margin:0}
`;
  document.head.appendChild(css);

  const scr = id => (P.scrutins || []).find(s => s.id === id) || (P.live?.scrutins || []).find(s => s.id === id);
  const candOf = g => (P.groups?.[g] || {}).cand;
  const C = id => (P.candidates || []).find(c => c.id === id);

  /* Origine de la question (affichée dans l'en-tête du débat) */
  function badge(d) {
    if (!d || !d.jour) return '';
    if (d.origin === 'pol') return `<a class="pj-orig" href="${esc(d.polUrl || 'https://www.pol-app.fr/')}" target="_blank" rel="noopener" title="Question du jour posée le même jour sur l'application Pol"><i></i>Même question que Pol ↗</a>`;
    if (d.origin === 'agenda') { const dt = new Date(d.jour + 'T12:00'); return `<span class="pj-orig an" title="Question préparée à l'avance d'après l'ordre du jour officiel de l'Assemblée nationale"><i></i>${(d.an || []).length ? 'Voté à l’Assemblée' : 'Vote à l’Assemblée le ' + esc(dt.toLocaleDateString('fr-FR', {day: 'numeric', month: 'long'}))}</span>`; }
    if (d.origin === 'auto') return `<span class="pj-orig an" title="Question générée automatiquement à partir du dernier vote marquant de l'Assemblée nationale (open data)"><i></i>D'après un vote de l'Assemblée</span>`;
    return `<span class="pj-orig an"><i></i>Question d'actu</span>`;
  }

  /* Le vote de l'Assemblée, révélé après votre vote (comme Pol le lendemain) */
  function anRows(d, v) {
    const ids = d.an || []; const rows = [];
    ids.forEach(id => {
      const s = scr(id); if (!s) return;
      const tot = s.tot || [];
      const cens = /censure/i.test(s.title || '');
      const gs = Object.keys(P.groups || {}).filter(g => candOf(g) && s.g?.[g]).map(g => {
        const x = s.g[g], k = cens ? (x[1] > 0 ? 'P' : '-') : (x[0] || '-'), c = C(candOf(g));
        const [lab, cl] = cens ? (k === 'P' ? ['A voté la censure', 'p'] : ['Ne l’a pas votée', 'n']) : POS[k] || POS['-'];
        const agree = v && v !== 'neutre' && ((v === 'pour' && k === 'P') || (v === 'contre' && (k === 'C' || (cens && k === '-'))));
        return {g, c, k, html: `<div style="--c:${esc(P.groups[g].color)}"${agree ? ' class="me" title="Même position que vous"' : ''}><b>${esc(c ? c.short || c.name : g)}</b><span>${esc(g)} · <span class="${cl}">${lab}</span></span></div>`, agree};
      });
      rows.push({s, gs, html: `<div class="pj-sc"><div class="t">${esc(s.title)}</div>
        <div class="m">${esc(s.date)} · <span class="${/adopt/i.test(s.res) ? 'ok' : 'ko'}">${esc(s.res)}</span>${tot.length ? ` · ${tot[0]} pour${cens ? '' : `, ${tot[1]} contre, ${tot[2]} abstentions`}` : ''} · <a href="#votes-${esc(s.id)}">détail et hémicycle</a> · <a href="${esc(s.u || 'https://www.assemblee-nationale.fr')}" target="_blank" rel="noopener">source ↗</a></div>
        <div class="pj-g">${gs.map(x => x.html).join('')}</div></div>`});
    });
    return rows;
  }
  function anInner(d, v) {
    const rows = anRows(d, v); if (!rows.length) return '';
    if (!v) return `<div class="pj-lock" aria-live="polite"><span aria-hidden="true">🔒</span><span><b>Votez d'abord</b> : le vote des députés et des partis des candidats s'affiche ensuite, pour ne pas influencer votre choix.</span></div>`;
    const ag = [...new Set(rows.flatMap(r => r.gs.filter(x => x.agree).map(x => x.c ? x.c.short || x.c.name : x.g)))];
    return rows.map(r => r.html).join('') + (v === 'neutre' ? '' : `<p class="pj-me">${ag.length ? `Sur ce vote, vous êtes sur la même ligne que le groupe de <b>${esc(ag.join(', '))}</b>.` : `Aucun groupe de candidat n'a voté comme vous.`}</p>`);
  }
  function block(d, v) {
    if (d && d.pend && !(d.an || []).length) {
      const pe = d.pend, dt = new Date(pe.iso + 'T12:00');
      return `<section class="glass pj-an"><h3>Et à l'Assemblée ?</h3><p class="sub">${pe.k === 'censure' ? 'Vote sur la censure' : pe.k === 'vote' ? 'Vote des députés' : 'Examen du texte'} prévu le ${esc(dt.toLocaleDateString('fr-FR', {weekday: 'long', day: 'numeric', month: 'long'}))}${pe.h ? ' à partir de ' + esc(pe.h.replace(':', ' h ').replace(' h 00', ' h')) : ''}, d'après l'ordre du jour officiel.</p><div class="pj-lock"><span aria-hidden="true">⏳</span><span>Vous votez <b>avant les députés</b> : leur vote et celui des groupes des candidats s'afficheront ici dès qu'ils seront connus.</span></div></section>`;
    }
    if (!d || !(d.an || []).length || !anRows(d, v).length) return '';
    const cens = (d.an || []).every(id => /censure/i.test(scr(id)?.title || ''));
    return `<section class="glass pj-an" data-pj-an="${esc(d.id)}"><h3>Et à l'Assemblée ?</h3><p class="sub">${cens ? 'Les motions de censure liées à cette question, et ce qu’en ont fait les groupes des candidats.' : 'Le vote des députés sur ce texte, et la position des groupes des candidats.'} Source : Assemblée nationale.</p><div data-pj-in>${anInner(d, v)}</div></section>`;
  }
  function refresh(d, v) {
    const el = document.querySelector(`[data-pj-an="${CSS.escape(d.id)}"] [data-pj-in]`); if (el) el.innerHTML = anInner(d, v);
  }

  /* Le résultat d'hier, comme Pol le lendemain */
  function hier(X) {
    if (!X) return '';
    const n = X.today - 1; if (n < 0) return '';
    const d = X.debateFor(n), t = X.shared?.[d.id], mv = X.mine[d.id];
    const tot = t ? t.pour + t.contre + t.neutre : 0;
    const pc = k => tot ? Math.round(100 * t[k] / tot) : 0;
    const bar = tot ? `<span class="pj-bar" role="img" aria-label="${pc('pour')} % pour, ${pc('contre')} % contre"><i style="width:${100 * t.pour / tot}%;background:#34d378"></i><i style="width:${100 * t.neutre / tot}%;background:#9aa0c8"></i><i style="width:${100 * t.contre / tot}%;background:#ff2e4d"></i></span><small>${pc('pour')} % pour · ${pc('contre')} % contre · ${tot} votant${tot > 1 ? 's' : ''}</small>` : '<small>Les résultats de la communauté s’affichent avec un compte ou dans l’app Claude.</small>';
    return `<a class="glass pj-hier" href="#jour-${n}"><span class="pj-k">Résultat d'hier</span><span class="pj-hq">${esc(d.q)}</span>${bar}<small>${mv ? 'Vous : <b>' + VL[mv] + '</b>' : 'Vous n’avez pas voté · rattraper →'}</small></a>`;
  }

  /* Les prochains votes annoncés : questions déjà prêtes, à voter en avance */
  function avenir(X) {
    if (!X) return '';
    const t0 = X.dateOf(X.today), list = Object.keys(P.jour || {}).filter(k => k > iso(t0)).sort().slice(0, 5)
      .map(k => ({k, d: P.jour[k], n: X.today + Math.round((new Date(k + 'T12:00') - new Date(iso(t0) + 'T12:00')) / 864e5)}));
    if (!list.length) return '';
    return `<section class="glass pj-an pj-av"><h3>Les prochains débats</h3><p class="sub">Préparés d'après l'ordre du jour de l'Assemblée : votez en avance, avant les députés.</p>
      ${list.map(({k, d, n}) => `<a class="pj-avr" href="#jour-${n}"><span class="pj-k">${esc(new Date(k + 'T12:00').toLocaleDateString('fr-FR', {weekday: 'short', day: 'numeric', month: 'short'}))}</span><span class="pj-hq">${esc(d.q)}</span><span class="pj-go">${X.mine[d.id] ? '✓ ' + VL[X.mine[d.id]] : 'Voter →'}</span></a>`).join('')}</section>`;
  }

  /* Saisie de la question de Pol (pour la personne qui tient le dépôt) */
  function saisie() {
    const X = window.PPX, td = iso(new Date());
    const th = [...new Set([...(P.debates || []).map(d => d.theme), 'Institutions', 'Assemblée'])].sort((a, b) => a.localeCompare(b, 'fr'));
    const sc = (P.live?.scrutins || []).slice(0, 25);
    return `<div class="view"><section class="stage" style="padding-bottom:10px"><div class="eyebrow"><b>Question de Pol</b><span>· saisie</span></div>
      <h1 class="q" style="font-size:clamp(28px,4.4vw,46px)">Reprendre la question du jour de Pol</h1>
      <p style="max-width:680px;color:var(--mute)">Pol ne publie sa question que dans son application. Recopiez-la ici chaque matin : un fichier daté est créé dans le dépôt GitHub, et le site affiche cette question à tout le monde dans la minute (sinon, la question automatique tirée du dernier vote de l'Assemblée reste en place). Écrivez le contexte avec vos mots : celui de Pol est leur travail éditorial.</p></section>
      <form class="glass pj-form" id="pjf" autocomplete="off">
        <label>Date<input type="date" name="date" value="${td}" required></label>
        <label>Question de Pol<input name="q" required maxlength="220" placeholder="Faut-il, selon vous, … ?"></label>
        <label>Thème<select name="theme">${th.map(t => `<option${t === 'Assemblée' ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
        <label>Vote de l'Assemblée lié <span class="hint">(facultatif : il s'affichera après le vote)</span><select name="an"><option value="">Aucun</option>${sc.map(s => `<option value="${esc(s.id)}">${esc(s.date)} · ${esc(s.title.slice(0, 90))}</option>`).join('')}</select></label>
        <label>Contexte en 2-3 phrases, avec vos mots<textarea name="ctx" maxlength="900" placeholder="Ce qui se passe, ce qui est en jeu, ce qu'en disent les deux camps."></textarea></label>
        <label>Argument pour <span class="hint">(facultatif)</span><input name="pour" maxlength="260"></label>
        <label>Argument contre <span class="hint">(facultatif)</span><input name="contre" maxlength="260"></label>
        <pre id="pjj" aria-live="polite"></pre>
        <div class="row" style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn solid" id="pjgo" href="#" target="_blank" rel="noopener">Publier sur GitHub ↗</a><button class="btn" type="button" id="pjcp">Copier le fichier</button></div>
        <p class="hint" style="margin:0">Sur GitHub, cliquez sur « Commit changes » : le site se met à jour automatiquement. Une question déjà publiée pour cette date est remplacée ; les votes déjà exprimés sur l'ancienne question restent dans l'historique.</p>
      </form></div>`;
  }
  function saisieBuild() {
    const f = document.getElementById('pjf'); if (!f) return;
    const v = Object.fromEntries(new FormData(f).entries());
    const o = {origin: 'pol', polUrl: 'https://www.pol-app.fr/', theme: v.theme, q: (v.q || '').trim()};
    if (v.ctx.trim()) o.ctx = v.ctx.trim(); else if (v.an) { const s = scr(v.an); if (s) o.ctx = `Question posée le même jour par l'application Pol. À l'Assemblée : « ${s.title} » (${s.date}, ${String(s.res).toLowerCase()}).`; }
    if (!o.ctx) o.ctx = 'Question posée le même jour par l’application Pol.';
    if (v.pour.trim()) o.pour = v.pour.trim(); if (v.contre.trim()) o.contre = v.contre.trim();
    if (v.an) o.an = [v.an];
    o.voices = [];
    const txt = JSON.stringify(o, null, 1) + '\n';
    document.getElementById('pjj').textContent = txt;
    const go = document.getElementById('pjgo');
    go.href = `https://github.com/${REPO}/new/main?filename=${encodeURIComponent('jour/' + v.date + '.pol.json')}&value=${encodeURIComponent(txt)}&message=${encodeURIComponent('Question Pol du ' + v.date)}`;
    go.toggleAttribute('aria-disabled', !o.q); go.style.opacity = o.q ? '' : '.5';
    return txt;
  }
  document.addEventListener('input', e => { if (e.target.closest('#pjf')) saisieBuild(); });
  document.addEventListener('change', e => { if (e.target.closest('#pjf')) saisieBuild(); });
  document.addEventListener('click', e => {
    if (e.target.closest('#pjgo') && !document.querySelector('#pjf [name=q]').value.trim()) { e.preventDefault(); document.querySelector('#pjf [name=q]').focus(); }
    if (e.target.closest('#pjcp')) { const t = saisieBuild(); navigator.clipboard?.writeText(t); e.target.textContent = 'Copié'; }
  });
  new MutationObserver(() => { if (document.getElementById('pjf') && !document.getElementById('pjj').textContent) saisieBuild(); }).observe(document.documentElement, {childList: true, subtree: true});

  window.PPjour = {iso, get: dt => (P.jour || {})[iso(dt)], badge, block, refresh, hier, avenir, saisie};
})();
