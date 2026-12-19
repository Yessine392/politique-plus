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
  
  const css = document.createElement('style');
  css.textContent = `
.pj-orig{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;font-size:13px;border:1px solid var(--edge);background:var(--glass);color:inherit;text-decoration:none}
.pj-orig i{width:8px;height:8px;border-radius:50%;background:#7c5cff;font-style:normal}
.pj-orig.an i{background:#34d378}
.pj-an{margin-top:22px;max-width:820px;padding:22px 24px}
.pj-an h3{margin:2px 0 6px;font:700 clamp(19px,2.4vw,23px)/1.25 Poppins,Inter,sans-serif}
.pj-an .sub{margin:0 0 16px;color:var(--mute);font-size:15px;max-width:640px}
.pj-an .pj-k{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);font-weight:700}
.pj-lock{display:flex;gap:14px;align-items:flex-start;padding:16px 18px;border-radius:18px;border:1px dashed var(--edge);background:rgba(127,127,127,.06)}
.pj-lock .pj-li{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--glass);border:1px solid var(--edge);font-size:18px}
.pj-lock b{display:block;font-size:16px;margin-bottom:2px}
.pj-lock span{color:var(--mute);font-size:14.5px}
.pj-lock .btn{margin-top:10px;min-height:40px;font-size:14px;padding:0 16px}
.pj-mos{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-bottom:18px}
.pj-mo{padding:14px 16px;border-radius:18px;border:1px solid var(--edge);background:rgba(127,127,127,.06)}
.pj-res{display:inline-flex;align-items:center;gap:7px;font-weight:700;font-size:15px}
.pj-res i,.pj-st i{flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font:800 12px/1 Inter,sans-serif;font-style:normal;color:#fff}
.pj-res.ok i,.pj-st.y i{background:#1f9d55}.pj-res.ko i,.pj-st.n i{background:#d63b4f}.pj-st.h i{background:#b08a1e}.pj-st.a i{background:#6b7280}
.pj-mo .pj-by{display:block;margin:4px 0 12px;font-size:13.5px;color:var(--mute)}
.pj-meter{position:relative;height:12px;border-radius:99px;background:rgba(127,127,127,.22);overflow:visible;display:flex}
.pj-meter i{display:block;height:100%}
.pj-meter i:first-child{border-radius:99px 0 0 99px}
.pj-meter .pj-maj{position:absolute;top:-5px;bottom:-5px;width:2px;background:currentColor;border-radius:2px}
.pj-mo .pj-n{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:8px;font-size:13.5px;color:var(--mute)}
.pj-mo .pj-n b{color:var(--ink);font-size:15px}
.pj-mo .pj-ln{margin-top:8px;font-size:13.5px}
.pj-mo .pj-ln a{color:inherit}
.pj-tw{overflow-x:auto;margin:0 -4px}
.pj-tb{width:100%;border-collapse:separate;border-spacing:0;font-size:14.5px}
.pj-tb caption{text-align:left;font-weight:700;font-size:16px;padding:0 4px 10px}
.pj-tb th,.pj-tb td{padding:10px 8px;border-top:1px solid var(--edge);text-align:left;vertical-align:middle}
.pj-tb thead th{border-top:0;font-size:12.5px;color:var(--mute);font-weight:600;padding-top:0}
.pj-tb thead th small{display:block;font-weight:400}
.pj-tb tbody th{font-weight:600}
.pj-who{display:flex;align-items:center;gap:10px}
.pj-who .av{width:32px;height:32px;font-size:10.5px}
.pj-who small{display:block;font-weight:400;color:var(--mute);font-size:12.5px}
.pj-st{display:inline-flex;align-items:center;gap:7px;font-weight:600;white-space:nowrap}
.pj-st small{display:block;font-weight:400;color:var(--mute);font-size:12px}
.pj-tb tr.me th:first-child{box-shadow:inset 3px 0 0 currentColor}
.pj-tag{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;border:1px solid currentColor;font-size:11.5px;font-weight:700;vertical-align:middle}
.pj-me{margin:16px 0 0;padding:12px 16px;border-radius:16px;background:rgba(127,127,127,.08);font-size:15px}
.pj-fn{margin:10px 0 0;font-size:12.5px;color:var(--mute)}
@media (max-width:600px){.pj-an{padding:18px 16px}.pj-tb,.pj-tb tbody,.pj-tb tr,.pj-tb th,.pj-tb td{display:block}
.pj-tb thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.pj-tb tr{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;padding:12px 4px;border-top:1px solid var(--edge)}
.pj-tb tr>*{border:0;padding:0}.pj-tb tbody th{grid-column:1/-1}
.pj-tb tr.me th:first-child{box-shadow:none}.pj-tb tr.me{box-shadow:inset 3px 0 0 currentColor;padding-left:12px}
.pj-tb td::before{content:attr(data-l);display:block;font-size:11.5px;color:var(--mute);margin-bottom:3px}
.pj-tb tr:has(td:only-of-type){grid-template-columns:1fr}
.pj-st{white-space:normal}.pj-tb caption{display:block;padding-bottom:4px}}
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

  /* Le vote de l'Assemblée, révélé après ton vote (comme Pol le lendemain).
     Une carte par scrutin (résultat + jauge jusqu'à la majorité), puis un tableau : chaque candidat, ce qu'a fait son groupe. */
  const ICON = {y: '✓', n: '✕', h: '~', a: '–'};
  const nb = n => Number(n).toLocaleString('fr-FR');
  const isCens = s => /censure/i.test(s?.title || '');
  const signers = t => { const m = /\bpar (.+)$/i.exec(t || ''); return m ? m[1].replace(/\b(Mme|M\.)\s+/g, '') : ''; };
  function status(s, g, cens) {
    const x = s.g?.[g]; if (!x) return null;
    const n = P.gstats?.[g]?.n, sur = (c, w) => `${nb(c)} député${c > 1 ? 's' : ''}${n && n >= c ? ' sur ' + nb(n) : ''}${w ? ' ' + w : ''}`;
    if (cens) {
      const c = +x[1] || 0;
      if (!c) return {k: 'n', lab: 'Ne l’a pas votée', sm: 'aucun député du groupe', side: 'contre'};
      if (!n || c >= n / 2) return {k: 'y', lab: 'L’a votée', sm: sur(c), side: 'pour'};
      return {k: 'h', lab: 'En partie', sm: sur(c, 'l’ont votée'), side: null};
    }
    const k = x[0];
    if (k === 'P') return {k: 'y', lab: 'Pour', sm: 'majorité du groupe', side: 'pour'};
    if (k === 'C') return {k: 'n', lab: 'Contre', sm: 'majorité du groupe', side: 'contre'};
    if (k === 'A') return {k: 'a', lab: 'Abstention', sm: 'majorité du groupe', side: null};
    return {k: 'a', lab: 'Pas de position', sm: '', side: null};
  }
  function moCard(s, i, many, maj) {
    const cens = isCens(s), tot = s.tot || [], ok = /adopt/i.test(s.res || '');
    const res = `<span class="pj-res ${ok ? 'ok' : 'ko'}"><i aria-hidden="true">${ok ? '✓' : '✕'}</i>${esc(cens ? (ok ? 'Adoptée : le gouvernement tombe' : 'Rejetée') : (ok ? 'Texte adopté' : 'Texte rejeté'))}</span>`;
    const by = cens && signers(s.title) ? `Déposée par ${esc(signers(s.title))}` : esc(s.title);
    let meter = '', nums = '';
    if (cens && tot.length) {
      const w = Math.min(100, 100 * tot[0] / 577), m = 100 * maj / 577;
      meter = `<div class="pj-meter" role="img" aria-label="${tot[0]} voix pour la censure sur 577 députés ; il en fallait ${maj}"><i style="width:${w}%;background:#d63b4f"></i><b class="pj-maj" style="left:${m}%" aria-hidden="true"></b></div>`;
      nums = `<div class="pj-n"><span><b>${nb(tot[0])}</b> voix pour la censure</span><span>il en fallait <b>${nb(maj)}</b></span></div>`;
    } else if (tot.length) {
      const all = (tot[0] + tot[1] + tot[2]) || 1, pc = k => 100 * tot[k] / all;
      meter = `<div class="pj-meter" role="img" aria-label="${tot[0]} pour, ${tot[1]} contre, ${tot[2]} abstentions"><i style="width:${pc(0)}%;background:#1f9d55"></i><i style="width:${pc(1)}%;background:#d63b4f"></i><i style="width:${pc(2)}%;background:#6b7280"></i></div>`;
      nums = `<div class="pj-n"><span><b>${nb(tot[0])}</b> pour</span><span><b>${nb(tot[1])}</b> contre</span><span><b>${nb(tot[2])}</b> abst.</span></div>`;
    }
    return `<div class="pj-mo">${many ? `<span class="pj-k">${cens ? 'Motion' : 'Vote'} ${i + 1} · ${esc(s.date)}</span><br>` : `<span class="pj-k">${esc(s.date)}</span><br>`}${res}<span class="pj-by">${by}</span>${meter}${nums}
      <div class="pj-ln"><a href="#votes-${esc(s.id)}">Voir l’hémicycle</a> · <a href="${esc(s.u || 'https://www.assemblee-nationale.fr')}" target="_blank" rel="noopener">Source officielle ↗</a></div></div>`;
  }
  function anData(d) {
    const ss = (d.an || []).map(scr).filter(Boolean);
    const cens = ss.length && ss.every(isCens);
    const groups = Object.keys(P.groups || {}).filter(g => candOf(g) && ss.some(s => s.g?.[g]));
    return {ss, cens, groups};
  }
  function anInner(d, v) {
    const {ss, cens, groups} = anData(d); if (!ss.length) return '';
    const n = ss.length, nc = groups.length;
    if (!v) return `<div class="pj-lock" aria-live="polite"><span class="pj-li" aria-hidden="true">🔒</span><div><b>Vote d’abord, découvre ensuite</b><span>Pour ne pas influencer ton choix, le résultat ${n > 1 ? 'des ' + n + (cens ? ' motions' : ' votes') : cens ? 'de la motion' : 'du vote'} et ce qu’ont fait les groupes de ${nc} candidats s’affichent juste après ton vote.</span><br><button class="btn" type="button" data-pj-up>Voter maintenant ↑</button></div></div>`;
    const maj = d.maj || 289, many = n > 1;
    const rows = groups.map(g => {
      const c = C(candOf(g)), st = ss.map(s => status(s, g, cens));
      const me = v !== 'neutre' && st.every(x => !x || x.side === v);
      return {g, c, st, me};
    }).sort((a, b) => (b.st.filter(x => x?.k === 'y').length - a.st.filter(x => x?.k === 'y').length) || (P.candidates.indexOf(a.c) - P.candidates.indexOf(b.c)));
    const cell = x => x ? `<span class="pj-st ${x.k}"><i aria-hidden="true">${ICON[x.k]}</i><span>${esc(x.lab)}${x.sm ? `<small>${esc(x.sm)}</small>` : ''}</span></span>` : '<span class="pj-st a"><i aria-hidden="true">–</i>Absent</span>';
    const table = `<div class="pj-tw"><table class="pj-tb"><caption>${cens ? 'Qui a voté la censure ?' : 'Et les groupes des candidats ?'}</caption>
      <thead><tr><th scope="col">Candidat et son groupe</th>${ss.map((s, i) => `<th scope="col">${many ? (cens ? 'Motion ' : 'Vote ') + (i + 1) : (cens ? 'Censure' : 'Vote')}<small>${esc(s.date)}</small></th>`).join('')}</tr></thead>
      <tbody>${rows.map(r => `<tr${r.me ? ' class="me"' : ''}><th scope="row"><span class="pj-who">${r.c ? `<span class="av${r.c.ini.length > 2 ? ' s3' : ''}" style="--c:${esc(r.c.color)}" aria-hidden="true">${esc(r.c.ini)}</span>` : ''}<span>${esc(r.c ? r.c.name : r.g)}${r.me ? '<span class="pj-tag">comme toi</span>' : ''}<small>Groupe ${esc(P.groups[r.g].name || r.g)}</small></span></span></th>${r.st.map((x, i) => `<td data-l="${many ? (cens ? 'Motion ' : 'Vote ') + (i + 1) + (new Set(ss.map(z => z.date)).size > 1 ? ' · ' + esc(ss[i].date) : '') : esc(ss[i].date)}">${cell(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const ag = rows.filter(r => r.me).map(r => r.c ? r.c.short || r.c.name : r.g);
    const without = (P.candidates || []).filter(c => !groups.some(g => candOf(g) === c.id)).map(c => c.short || c.name);
    const mine = v === 'neutre' ? '' : `<p class="pj-me" aria-live="polite">Tu as répondu « <b>${esc(VL[v])}</b> ». ${ag.length ? `Sur ${many ? 'ces votes' : 'ce vote'}, le groupe ${ag.length > 1 ? 'de ' + esc(ag.slice(0, -1).join(', ')) + ' et de ' + esc(ag[ag.length - 1]) + ' a' : 'de ' + esc(ag[0]) + ' a'} fait le même choix que toi.` : 'Aucun groupe de candidat n’a fait le même choix que toi.'}</p>`;
    return `<div class="pj-mos">${ss.map((s, i) => moCard(s, i, many, maj)).join('')}</div>${table}${mine}${without.length ? `<p class="pj-fn">${esc(without.join(', '))} n’${without.length > 1 ? 'ont' : 'a'} pas de groupe à l’Assemblée.${cens ? ' Une motion de censure ne compte que les voix « pour » : ne pas la voter revient à laisser le gouvernement en place.' : ''}</p>` : ''}`;
  }
  function block(d, v) {
    if (d && d.pend && !(d.an || []).length) {
      const pe = d.pend, dt = new Date(pe.iso + 'T12:00');
      return `<section class="glass pj-an" aria-labelledby="pjh"><span class="pj-k">Et à l’Assemblée ?</span><h3 id="pjh">${pe.k === 'censure' ? 'Les députés votent sur la censure' : pe.k === 'vote' ? 'Les députés votent bientôt' : 'Le texte arrive à l’Assemblée'}</h3><p class="sub">Prévu le ${esc(dt.toLocaleDateString('fr-FR', {weekday: 'long', day: 'numeric', month: 'long'}))}${pe.h ? ' à partir de ' + esc(pe.h.replace(':', ' h ').replace(' h 00', ' h')) : ''}, d’après l’ordre du jour officiel.</p><div class="pj-lock"><span class="pj-li" aria-hidden="true">⏳</span><div><b>Tu votes avant les députés</b><span>Leur vote et celui des groupes des candidats s’afficheront ici dès qu’ils seront connus.</span></div></div></section>`;
    }
    if (!d) return '';
    const {ss, cens} = anData(d); if (!ss.length) return '';
    const dates = [...new Set(ss.map(s => s.date))];
    const title = cens ? 'Les députés ont-ils voulu faire tomber le gouvernement ?' : 'Qu’ont voté les députés ?';
    const sub = cens ? `${ss.length > 1 ? ss.length + ' motions de censure votées' : 'Une motion de censure votée'} le ${esc(dates.join(' et le '))}. Pour renverser le gouvernement, il fallait ${nb(d.maj || 289)} voix.` : `Le vote des députés sur ce texte${dates.length ? ', le ' + esc(dates.join(' et le ')) : ''}.`;
    return `<section class="glass pj-an" data-pj-an="${esc(d.id)}" aria-labelledby="pjh"><span class="pj-k">Et à l’Assemblée ?</span><h3 id="pjh">${title}</h3><p class="sub">${sub} Source : Assemblée nationale.</p><div data-pj-in>${anInner(d, v)}</div></section>`;
  }
  function refresh(d, v) {
    const el = document.querySelector(`[data-pj-an="${CSS.escape(d.id)}"] [data-pj-in]`); if (el) el.innerHTML = anInner(d, v);
  }
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-pj-up]')) return;
    const b = document.querySelector('.vote .vb'); if (!b) return;
    b.closest('.vote').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center'}); b.focus({preventScroll: true});
  });

  /* Le résultat d'hier, comme Pol le lendemain */
  function hier(X) {
    if (!X) return '';
    const n = X.today - 1; if (n < 0) return '';
    const d = X.debateFor(n), t = X.shared?.[d.id], mv = X.mine[d.id];
    const tot = t ? t.pour + t.contre + t.neutre : 0;
    const pc = k => tot ? Math.round(100 * t[k] / tot) : 0;
    const bar = tot ? `<span class="pj-bar" role="img" aria-label="${pc('pour')} % pour, ${pc('contre')} % contre"><i style="width:${100 * t.pour / tot}%;background:#3C3CEF"></i><i style="width:${100 * t.neutre / tot}%;background:#9aa0c8"></i><i style="width:${100 * t.contre / tot}%;background:#E0281E"></i></span><small>${pc('pour')} % pour · ${pc('contre')} % contre · ${tot} votant${tot > 1 ? 's' : ''}</small>` : '<small>Les résultats de tous les votants s’affichent quand tu es connecté.</small>';
    return `<a class="glass pj-hier" href="#jour-${n}"><span class="pj-k">Résultat d'hier</span><span class="pj-hq">${esc(d.q)}</span>${bar}<small>${mv ? 'Toi : <b>' + VL[mv] + '</b>' : 'Tu n’as pas voté · rattraper →'}</small></a>`;
  }

  /* Les prochains votes annoncés : questions déjà prêtes, à voter en avance */
  function avenir(X) {
    if (!X) return '';
    const t0 = X.dateOf(X.today), list = Object.keys(P.jour || {}).filter(k => k > iso(t0)).sort().slice(0, 5)
      .map(k => ({k, d: P.jour[k], n: X.today + Math.round((new Date(k + 'T12:00') - new Date(iso(t0) + 'T12:00')) / 864e5)}));
    if (!list.length) return '';
    return `<section class="glass pj-an pj-av"><h3>Les prochains débats</h3><p class="sub">Préparés d'après l'ordre du jour de l'Assemblée : vote en avance, avant les députés.</p>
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
