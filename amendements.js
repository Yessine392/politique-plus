/* Politique+ · « Amendements » : qui amende quoi, et ce que deviennent les amendements.
   Données : amendements-data.js (chargé à la demande) =
   - tous les amendements déposés à l'Assemblée (17e législature), agrégés par 577deputes.fr depuis l'open data AN ;
   - les amendements mis aux voix par scrutin public, avec le vote de chaque groupe, via le projet libre « Je vote qui ? ».
   Expose window.PPA = {view(), dep(nom), load(), ready}. Hooks index.html : onglet 'amendements' de la vue Votes
   et bloc « Ses amendements » dans la fiche député (depDetail). */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const norm = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, ' ').trim();
  const nf = n => n == null ? '–' : Number(n).toLocaleString('fr-FR');
  const pc = (a, b, d = 0) => b ? (100 * a / b).toFixed(d).replace('.', ',') + ' %' : '–';
  const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const fmtD = s => { const [y, m, d] = s.split('-'); return `${+d} ${MOIS[m - 1]} ${y}`; };
  const FALLBACK = {GDR: '#a3122e', LFI: '#d0312d', ECOS: '#2fa84f', SOC: '#e0457b', LIOT: '#8e7cc3', DEM: '#f08a24', EPR: '#e0a400', HOR: '#1d93c0', DR: '#2463d6', UDR: '#5b6aa8', RN: '#2d3e9c', NI: '#8d949a', GOUV: '#c9ccdf', AUTRE: '#6d7299', X: '#6d7299'};
  const SHORT = {GDR: 'GDR (communistes)', LFI: 'LFI', ECOS: 'Écologistes', SOC: 'Socialistes', LIOT: 'LIOT', DEM: 'MoDem', EPR: 'Renaissance (EPR)', HOR: 'Horizons', DR: 'Droite républicaine (LR)', UDR: 'UDR (Ciotti)', RN: 'RN', NI: 'Non-inscrits', GOUV: 'Gouvernement', AUTRE: 'Commission / autres', X: 'Sans groupe'};
  const TINY = {GDR: 'GDR', LFI: 'LFI', ECOS: 'Écolo', SOC: 'PS', LIOT: 'LIOT', DEM: 'MoDem', EPR: 'EPR', HOR: 'Hor.', DR: 'LR', UDR: 'UDR', RN: 'RN'};
  const PPg = () => (window.PP && window.PP.groups) || {};
  const col = g => (PPg()[g] || {}).color || FALLBACK[g] || '#6d7299';
  const cand = g => { const x = PPg()[g]; if (!x || !x.cand || !window.PP.candidates) return null; return window.PP.candidates.find(c => c.id === x.cand) || null; };
  const dot = g => `<i class="ppa-dot" style="background:${col(g)}" aria-hidden="true"></i>`;
  const POS = {P: ['Pour', 'P'], C: ['Contre', 'C'], A: ['Abstention', 'A'], '=': ['Divisé', 'E'], '-': ['Pas de vote', 'E']};
  const SORTS = {
    'Adopté': ['ok', 'Voté par la commission ou l’hémicycle : il modifie le texte.'],
    'Rejeté': ['ko', 'Mis aux voix et repoussé.'],
    'Irrecevable': ['ir', 'Écarté avant tout débat : il crée une dépense publique ou réduit une recette (article 40 de la Constitution), ou n’a pas de lien avec le texte (« cavalier », article 45).'],
    'En traitement': ['wa', 'Pas encore examiné : le texte est toujours en cours de navette.'],
    'Retiré': ['nt', 'Retiré par son auteur, souvent après une explication ou un engagement du rapporteur ou du gouvernement.'],
    'Tombé': ['nt', 'Devenu sans objet : un autre amendement adopté ou la suppression de l’article l’a rendu caduc.'],
    'Discuté': ['nt', 'Examiné sans qu’un sort final soit enregistré dans les données (examen interrompu, texte adopté par 49.3…).'],
    'Non soutenu': ['nt', 'Aucun de ses signataires n’était présent pour le défendre.'],
    'Effacé': ['nt', 'Supprimé de la liste.'],
  };

  let D = null, loading = null;
  const st = {gs: 'dep', t: 0, q: '', g: 'all', ds: 'dep', n: 25, sup: 'au', list: 'wins', ln: 8};
  try { const s = JSON.parse(localStorage.getItem('politiqueplus.amdt.v1') || 'null'); if (s) Object.assign(st, s, {n: 25, ln: 8, q: ''}); } catch (e) {}
  const save = () => { try { localStorage.setItem('politiqueplus.amdt.v1', JSON.stringify(st)); } catch (e) {} };

  function load() {
    if (D) return Promise.resolve();
    return loading ||= new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = 'amendements-data.js';
      s.onload = () => {
        D = window.PPA_DATA; prep(); res();
        const el = document.getElementById('ppa'); if (el) draw(el);
        document.querySelectorAll('.ppa-depbox[data-n]').forEach(b => { b.outerHTML = dep(b.dataset.n); });
      };
      s.onerror = () => { loading = null; const el = document.getElementById('ppa'); if (el) el.innerHTML = '<p role="alert" style="padding:40px 0;color:var(--mute)">Impossible de charger les données. Vérifiez votre connexion puis rouvrez cet onglet.</p>'; rej(); };
      document.head.appendChild(s);
    });
  }
  let byName = null, gAvg = null;
  function prep() {
    byName = new Map(); gAvg = {};
    D.dep.forEach((r, i) => {
      byName.set(norm(r[0]), i);
      const a = gAvg[r[1]] ||= {n: 0, dep: 0, ado: 0}; a.n++; a.dep += r[2]; a.ado += r[3];
    });
    D.sumDep = D.sorts.reduce((s, x) => s + x[1], 0);
    D.sumAdo = (D.sorts.find(x => x[0] === 'Adopté') || [0, 0])[1];
  }
  const depIdx = n => { if (!byName) return -1; const k = norm(n); if (byName.has(k)) return byName.get(k); const parts = k.split(' '); for (const [kk, i] of byName) { if (kk.split(' ').slice(-1)[0] === parts.slice(-1)[0] && kk[0] === k[0]) return i; } return -1; };
  let dpMap = null, dpSrc = null;
  const dpIdx = name => { const deps = window.PP && window.PP.datan && window.PP.datan.deps; if (!deps) return null; if (dpSrc !== deps || dpMap.size !== deps.length) { dpSrc = deps; dpMap = new Map(deps.map((r, i) => [norm(r[0]), i])); } const i = dpMap.get(norm(name)); return i == null ? null : i; };

  /* ---------- petits composants ---------- */
  const sec = (id, title, sub, body) => `<section class="ppa-sec" aria-labelledby="${id}"><h3 id="${id}">${title}</h3>${sub ? `<p class="ppa-sub">${sub}</p>` : ''}${body}</section>`;
  const chips = (k, opts, cur, label) => `<div class="chips" role="group" aria-label="${esc(label)}">${opts.map(([v, l]) => `<button data-ppa="${k}" data-val="${esc(v)}" aria-pressed="${String(cur) === String(v)}">${l}</button>`).join('')}</div>`;
  const posPills = pos => `<div class="ppa-pds">${D.fams.map((g, k) => { const p = pos[k] || '-'; const [lab, cls] = POS[p] || POS['-']; return `<span class="ppa-pd ppa-${cls}"><i style="background:${col(g)}"></i>${TINY[g] || g} <em>${lab}</em></span>`; }).join('')}</div>`;
  const an = (n) => `https://www.assemblee-nationale.fr/dyn/17/scrutins/${n}`;
  function card(it) {
    const [date, sn, num, aut, fam, ad, tot, pos, ex, uid, title, art, , vot] = it;
    const t = D.texts[it[12]];
    return `<li class="glass ppa-card">
      <div class="ppa-kh"><time datetime="${date}">${fmtD(date)}</time>${fam ? `<span class="ppa-auth">${dot(fam)}${esc(aut || SHORT[fam] || fam)}${fam && aut && fam !== 'GOUV' ? ` · ${esc(TINY[fam] || SHORT[fam] || fam)}` : ''}</span>` : ''}<span class="ppa-res ${ad ? 'ok' : 'ko'}">${ad ? 'Adopté' : 'Rejeté'}</span><span class="ppa-score">${tot[0]} pour · ${tot[1]} contre${tot[2] ? ` · ${tot[2]} abst.` : ''}</span></div>
      <p class="ppa-t">${esc(title.replace(/^l'/, 'L’').replace(/^L'/, 'L’'))}${t ? ` <small>(${esc(t)})</small>` : ''}</p>
      ${ex ? `<details class="ppa-ex"><summary>Ce que proposait l’amendement</summary><p>${esc(ex)}</p><p class="ppa-note">Extrait de l’exposé sommaire rédigé par ses auteurs.</p></details>` : ''}
      ${posPills(pos)}
      <div class="ppa-links"><a href="${an(sn)}" target="_blank" rel="noopener">Scrutin n° ${sn} ↗</a>${uid ? `<a href="https://www.assemblee-nationale.fr/dyn/17/amendements/${esc(uid)}" target="_blank" rel="noopener">Texte de l’amendement${num ? ' n° ' + esc(num) : ''} ↗</a>` : ''}</div>
    </li>`;
  }
  const barRow = (g, label, val, max, txt, extra = '') => `<div class="ppa-br"><span class="ppa-bl">${dot(g)}${label}</span><span class="ppa-bt"><i style="width:${max ? Math.max(1, 100 * val / max) : 0}%;background:${col(g)}"></i></span><b>${txt}</b>${extra}</div>`;

  /* ---------- sections ---------- */
  function head() {
    return `<div class="ppa-head">
      <p class="ppa-sub">Un amendement, c’est une proposition de modification d’un texte de loi, déposée par un député, une commission ou le gouvernement. Voici combien chaque groupe en dépose, combien passent, ce qu’ils deviennent, et qui vote les amendements de qui.</p>
      <div class="stats ppa-stats"><div class="glass"><b>${nf(D.sumDep)}</b><small>amendements déposés depuis juillet 2024</small></div><div class="glass"><b>${pc(D.sumAdo, D.sumDep)}</b><small>sont adoptés (${nf(D.sumAdo)}, en commission ou en séance)</small></div><div class="glass"><b>${nf(D.nVoted)}</b><small>soumis à un scrutin public, dont ${nf(D.nAdopted)} adoptés</small></div></div>
    </div>`;
  }
  function parcours() {
    const tot = D.sumDep;
    const L = D.sorts.filter(s => s[1] > 50);
    return sec('ppa-sort', 'Que deviennent les amendements ?', `Sur 100 amendements déposés à l’Assemblée depuis juillet 2024, seuls ${Math.round(100 * D.sumAdo / tot)} sont adoptés. La plupart ne sont même jamais votés : irrecevables, retirés, tombés ou non défendus.`,
      `<div class="ppa-stack" role="img" aria-label="${esc(L.map(s => `${s[0]} ${pc(s[1], tot)}`).join(', '))}">${L.map(s => `<i class="ppa-s-${SORTS[s[0]]?.[0] || 'nt'}" style="flex:${s[1]}" title="${esc(s[0])} : ${nf(s[1])}"></i>`).join('')}</div>
      <ul class="ppa-sorts">${L.map(s => `<li><span class="ppa-sw ppa-s-${SORTS[s[0]]?.[0] || 'nt'}" aria-hidden="true"></span><b>${esc(s[0])}</b><em>${pc(s[1], tot)}</em><small>${nf(s[1])}</small><p>${esc(SORTS[s[0]]?.[1] || '')}</p></li>`).join('')}</ul>
      <details class="how"><summary>Le chemin d’un amendement, étape par étape</summary><ol class="ppa-steps">
        <li><b>Dépôt.</b> Tout député peut déposer des amendements, seul ou avec d’autres (les cosignataires). Le gouvernement et la commission saisie du texte aussi.</li>
        <li><b>Recevabilité.</b> Le président de la commission des finances écarte ceux qui créent une charge publique (article 40) ; ceux sans lien avec le texte sont déclarés « cavaliers » (article 45).</li>
        <li><b>Commission.</b> Le texte est d’abord réécrit en commission : beaucoup d’amendements y sont adoptés, rejetés ou retirés.</li>
        <li><b>Séance publique.</b> Dans l’hémicycle, le rapporteur et le gouvernement donnent leur « avis » (favorable, défavorable ou sagesse), puis l’Assemblée vote, le plus souvent à main levée.</li>
        <li><b>Scrutin public.</b> Un groupe ou le gouvernement peut demander un vote nominatif : c’est le seul cas où l’on sait qui a voté quoi. C’est arrivé pour ${nf(D.nVoted)} amendements depuis 2024.</li>
        <li><b>Navette.</b> Un amendement adopté peut encore disparaître au Sénat, en commission mixte paritaire ou via un 49.3, où le gouvernement choisit les amendements qu’il garde.</li>
      </ol></details>`);
  }
  function groupes() {
    const G = Object.entries(D.grp).filter(([g]) => g !== 'X').map(([g, [dep, ado]]) => ({g, dep, ado, r: ado / dep, f: D.fam[g], m: gAvg[g]}));
    const k = st.gs; G.sort((a, b) => k === 'r' ? b.r - a.r : k === 'ado' ? b.ado - a.ado : b.dep - a.dep);
    const max = Math.max(...G.map(x => k === 'r' ? x.r : k === 'ado' ? x.ado : x.dep));
    const best = [...G].filter(x => x.g !== 'NI').sort((a, b) => b.r - a.r), worst = best[best.length - 1];
    return sec('ppa-grp', 'Qui dépose, qui réussit ?', `Les oppositions déposent beaucoup, mais ce sont les groupes du « socle commun » et les socialistes qui font le plus passer leurs amendements. ${esc(SHORT[best[0].g])} : ${pc(best[0].ado, best[0].dep, 1)} adoptés ; ${esc(SHORT[worst.g])} : ${pc(worst.ado, worst.dep, 1)}.`,
      `${chips('gs', [['dep', 'Déposés'], ['ado', 'Adoptés'], ['r', 'Taux d’adoption']], st.gs, 'Classer les groupes par')}
      <div class="ppa-bars">${G.map(x => { const c = cand(x.g); const v = k === 'r' ? x.r : k === 'ado' ? x.ado : x.dep; const txt = k === 'r' ? pc(x.ado, x.dep, 1) : nf(v);
        return barRow(x.g, `${esc(SHORT[x.g] || x.g)}${c ? ` <small>${esc(c.short || c.name)}</small>` : ''}`, v, max, txt, `<small class="ppa-bx">${k === 'r' ? `${nf(x.ado)} / ${nf(x.dep)}` : k === 'ado' ? pc(x.ado, x.dep, 1) : `${nf(x.ado)} adoptés`}${x.m && x.m.n > 2 ? ` · ${nf(Math.round(x.dep / x.m.n))} par député` : ''}</small>`); }).join('')}</div>
      <div class="ppa-tw"><table class="ppa-tab"><caption class="sr">Amendements par groupe</caption><thead><tr><th scope="col">Groupe</th><th scope="col">Déposés</th><th scope="col">Adoptés</th><th scope="col">Taux</th><th scope="col">Votés au scrutin public</th><th scope="col">dont adoptés</th></tr></thead><tbody>
      ${G.map(x => `<tr><th scope="row">${dot(x.g)}${esc(SHORT[x.g] || x.g)}</th><td>${nf(x.dep)}</td><td>${nf(x.ado)}</td><td>${pc(x.ado, x.dep, 1)}</td><td>${x.f ? nf(x.f[0]) : '–'}</td><td>${x.f ? pc(x.f[1], x.f[0]) : '–'}</td></tr>`).join('')}
      ${D.fam.GOUV ? `<tr><th scope="row">${dot('GOUV')}Gouvernement</th><td colspan="3" class="ppa-mute">non ventilé</td><td>${nf(D.fam.GOUV[0])}</td><td>${pc(D.fam.GOUV[1], D.fam.GOUV[0])}</td></tr>` : ''}
      </tbody></table></div>
      <p class="ppa-note">Groupe = celui de l’auteur au moment du dépôt (premier signataire). « Par député » divise par le nombre de membres recensés, anciens membres compris. Un taux d’adoption bas ne veut pas dire inefficacité : un groupe d’opposition dépose aussi des amendements « d’appel » pour ouvrir un débat, ou en grand nombre pour ralentir un texte.</p>`);
  }
  function soutiens() {
    const A = D.fams.filter(g => D.sup[g]).concat(D.sup.GOUV ? ['GOUV'] : []);
    const cell = v => v == null ? '<td class="ppa-na">–</td>' : `<td style="background:${v >= 50 ? `rgba(52,211,120,${0.1 + v / 130})` : `rgba(255,46,77,${0.1 + (100 - v) / 160})`}">${v}</td>`;
    // insights
    const pairs = [];
    D.fams.forEach(a => { if (!D.sup[a]) return; D.fams.forEach((v, j) => { if (v !== a && D.sup[a][j] != null) pairs.push({a, v, p: D.sup[a][j]}); }); });
    pairs.sort((x, y) => y.p - x.p);
    const rnLeft = ['LFI', 'SOC', 'ECOS', 'GDR'].map(v => D.sup.RN?.[D.fams.indexOf(v)]).filter(x => x != null);
    const leftRn = ['LFI', 'SOC', 'ECOS', 'GDR'].map(a => D.sup[a]?.[D.fams.indexOf('RN')]).filter(x => x != null);
    const avg = a => Math.round(a.reduce((s, x) => s + x, 0) / (a.length || 1));
    return sec('ppa-sup', 'Qui vote les amendements de qui ?', 'Pour chaque amendement soumis à un scrutin public, on regarde la position majoritaire de chaque groupe. Lecture : ligne = groupe auteur, colonne = groupe qui vote, case = part des fois où ce groupe a voté pour.',
      `<ul class="ppa-ins">
        <li class="glass"><b>${pairs[0] ? `${esc(TINY[pairs[0].v] || pairs[0].v)} → ${esc(TINY[pairs[0].a] || pairs[0].a)}` : ''}</b><span>Le soutien le plus fidèle : ${pairs[0] ? `${esc(SHORT[pairs[0].v])} vote pour ${pairs[0].p} % des amendements ${esc(SHORT[pairs[0].a])} mis aux voix` : ''}.</span></li>
        <li class="glass"><b>${avg(rnLeft)} %</b><span>Les groupes de gauche votent en moyenne pour ${avg(rnLeft)} % des amendements du RN soumis au vote, et le RN pour ${avg(leftRn)} % des leurs.</span></li>
        <li class="glass"><b>${D.sup.GOUV ? D.sup.GOUV[D.fams.indexOf('RN')] + ' %' : '–'}</b><span>Part des amendements du gouvernement soutenus par le RN${D.sup.GOUV ? ` (LFI : ${D.sup.GOUV[D.fams.indexOf('LFI')]} %, LR : ${D.sup.GOUV[D.fams.indexOf('DR')]} %)` : ''}.</span></li>
      </ul>
      <div class="ppa-tw"><table class="ppa-heat"><caption class="sr">Part des votes pour, par groupe auteur (lignes) et groupe votant (colonnes)</caption>
        <thead><tr><th scope="col"><span class="sr">Auteur</span>Auteur ↓ · votant →</th>${D.fams.map(g => `<th scope="col"><span class="ppa-vh">${dot(g)}${TINY[g] || g}</span></th>`).join('')}<th scope="col">Amdts</th></tr></thead>
        <tbody>${A.map(a => `<tr><th scope="row">${dot(a)}${esc(TINY[a] || SHORT[a] || a)}</th>${D.sup[a].map((v, j) => D.fams[j] === a ? '<td class="ppa-self">●</td>' : cell(v)).join('')}<td class="ppa-mute">${nf(D.fam[a]?.[0])}</td></tr>`).join('')}</tbody></table></div>
      <p class="ppa-note">Seuls les amendements votés au scrutin public sont comptés (${nf(D.nVoted)} depuis octobre 2024, données au ${fmtD(D.jvq)}). Ce ne sont pas des amendements pris au hasard : les groupes demandent un scrutin public surtout quand le vote est disputé ou symbolique.</p>`);
  }
  function rythme() {
    const M = D.month; const max = Math.max(...M.map(m => m[1]));
    const W = 720, H = 150, bw = W / M.length;
    const bars = M.map((m, i) => { const h = (m[1] / max) * (H - 24), ha = (m[2] / max) * (H - 24); const [y, mo] = m[0].split('-'); return `<g><title>${MOIS[mo - 1]} ${y} : ${m[1]} amendements votés au scrutin public, ${m[2]} adoptés</title><rect x="${i * bw + 1}" y="${H - 18 - h}" width="${bw - 2}" height="${h}" rx="2" class="ppa-mb"/><rect x="${i * bw + 1}" y="${H - 18 - ha}" width="${bw - 2}" height="${ha}" rx="2" class="ppa-ma"/>${mo === '01' || i === 0 ? `<text x="${i * bw + 1}" y="${H - 4}" class="ppa-ax">${MOIS[mo - 1]} ${y}</text>` : ''}</g>`; }).join('');
    const top = [...M].sort((a, b) => b[1] - a[1])[0];
    const th = Object.entries(D.theme).filter(([, v]) => v[0] >= 40).sort((a, b) => b[1][0] - a[1][0]);
    const tmax = th[0]?.[1][0] || 1;
    return sec('ppa-ry', 'Quand et sur quoi vote-t-on des amendements ?', `Les scrutins publics sur amendements suivent le calendrier : les budgets de l’automne et les grands textes de société. Record : ${MOIS[top[0].split('-')[1] - 1]} ${top[0].split('-')[0]}, avec ${nf(top[1])} amendements mis aux voix nominativement.`,
      `<div class="ppa-ch"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Nombre d’amendements votés au scrutin public chaque mois, et nombre adoptés">${bars}</svg><p class="ppa-leg"><span><i class="ppa-mb"></i>Votés au scrutin public</span><span><i class="ppa-ma"></i>Adoptés</span></p></div>
      <h4 class="ppa-h4">Par thème</h4>
      <div class="ppa-bars">${th.map(([k, [n, a]]) => `<div class="ppa-br"><span class="ppa-bl">${esc(D.themes[k] || k)}</span><span class="ppa-bt"><i style="width:${100 * n / tmax}%;background:var(--blue)"></i><i class="ppa-ad" style="width:${100 * a / tmax}%"></i></span><b>${nf(n)}</b><small class="ppa-bx">${pc(a, n)} adoptés</small></div>`).join('')}</div>`);
  }
  function textes() {
    const K = D.key, t = K[Math.min(st.t, K.length - 1)];
    const tx = D.txt.slice(0, 12), tmax = tx[0][3];
    return sec('ppa-tx', 'Les textes les plus amendés et leurs amendements clés', 'Choisissez un texte : on vous montre les amendements les plus suivis (le plus de députés présents) parmi ceux qui ont été adoptés et ceux qui ont été rejetés, avec le vote de chaque groupe.',
      `<div class="ppa-tsel">${K.map((k, i) => `<button data-ppa="t" data-val="${i}" aria-pressed="${i === st.t}">${esc(k.t.replace(/^Projet de loi (de |d’|d')?/, 'PJL ').replace(/^Proposition de loi /, 'PPL '))}<small>${nf(k.n)} votés</small></button>`).join('')}</div>
      <div class="glass ppa-tbox"><h4>${esc(t.t)}</h4>
        <div class="ppa-kv">${t.dep ? `<span><b>${nf(t.dep)}</b>amendements déposés</span><span><b>${nf(t.ado)}</b>adoptés (${pc(t.ado, t.dep, 1)})</span>` : ''}<span><b>${nf(t.n)}</b>soumis à un scrutin public</span><span><b>${nf(t.a)}</b>adoptés au scrutin public</span><span><b>${fmtD(t.first)}</b>→ ${fmtD(t.last)}</span></div>
        <p class="ppa-links"><a href="https://www.assemblee-nationale.fr/dyn/17/dossiers/${esc(t.dos)}" target="_blank" rel="noopener">Dossier législatif sur le site de l’Assemblée ↗</a></p></div>
      <ul class="ppa-kl">${t.it.map(card).join('')}</ul>
      <h4 class="ppa-h4">Les 12 textes qui ont reçu le plus d’amendements</h4>
      <div class="ppa-bars">${tx.map(x => `<div class="ppa-br"><span class="ppa-bl ppa-bl2">${esc(x[0])}</span><span class="ppa-bt"><i style="width:${100 * x[3] / tmax}%;background:#6d7299"></i><i class="ppa-ad" style="width:${100 * x[4] / tmax}%"></i></span><b>${nf(x[3])}</b><small class="ppa-bx">${nf(x[4])} adoptés · ${pc(x[4], x[3])}</small></div>`).join('')}</div>`);
  }
  function listes() {
    const L = {wins: D.wins, tight: D.tight, gouv: D.gouvRej}[st.list] || D.wins;
    const subs = {
      wins: `${nf(D.nWins)} amendements ont été adoptés au scrutin public alors que le groupe Renaissance (EPR), pilier des gouvernements depuis 2024, votait contre. Voici ceux qui ont mobilisé le plus de députés.`,
      tight: 'Les amendements tranchés à quelques voix près (plus de 150 votants) : chaque présence a compté.',
      gouv: `Le gouvernement aussi dépose des amendements : ${nf(D.gouv[0])} ont été soumis à un scrutin public, ${nf(D.gouv[0] - D.gouv[1])} ont été rejetés. Les plus marquants :`,
    };
    return sec('ppa-li', 'Moments forts', subs[st.list],
      `${chips('list', [['wins', 'Adoptés contre le camp présidentiel'], ['tight', 'Les plus serrés'], ['gouv', 'Le gouvernement battu']], st.list, 'Choisir une liste')}
      <ul class="ppa-kl">${L.slice(0, st.ln).map(card).join('')}</ul>
      ${L.length > st.ln ? `<div class="row" style="justify-content:center"><button class="btn" data-ppa="ln" data-val="1">Voir plus</button></div>` : ''}`);
  }
  function deputes() {
    return sec('ppa-dp', 'Chaque député et ses amendements', 'Amendements dont le député est le premier signataire (commission et séance), et combien ont été adoptés. La liste inclut les anciens députés de la législature, classés dans leur dernier groupe. Touchez un nom pour ouvrir sa fiche.',
      `<div class="ppa-dctl"><label class="sr" for="ppa-q">Rechercher un député</label><input id="ppa-q" type="search" class="ppa-in" placeholder="Rechercher un député…" value="${esc(st.q)}" autocomplete="off">
        <label class="sr" for="ppa-g">Groupe</label><select id="ppa-g" class="ppa-in" data-ppa-sel="g"><option value="all">Tous les groupes</option>${Object.keys(D.grp).filter(g => g !== 'X').map(g => `<option value="${g}"${st.g === g ? ' selected' : ''}>${esc(SHORT[g] || g)}</option>`).join('')}</select>
        <label class="sr" for="ppa-s">Trier par</label><select id="ppa-s" class="ppa-in" data-ppa-sel="ds">${[['dep', 'Les plus de dépôts'], ['ado', 'Les plus d’adoptés'], ['r', 'Meilleur taux (20 dépôts min.)'], ['rl', 'Plus faible taux (50 dépôts min.)'], ['sp', 'Le plus de scrutins publics']].map(([v, l]) => `<option value="${v}"${st.ds === v ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
      <div id="ppa-dt">${depTable()}</div>`);
  }
  function depTable() {
    const q = norm(st.q);
    let L = D.dep.map((r, i) => ({i, n: r[0], g: r[1], dep: r[2], ado: r[3], sp: r[5], spa: r[6]})).filter(x => (st.g === 'all' || x.g === st.g) && (!q || norm(x.n).includes(q)));
    const k = st.ds;
    if (k === 'r') L = L.filter(x => x.dep >= 20).sort((a, b) => b.ado / b.dep - a.ado / a.dep);
    else if (k === 'rl') L = L.filter(x => x.dep >= 50).sort((a, b) => a.ado / a.dep - b.ado / b.dep);
    else if (k === 'ado') L.sort((a, b) => b.ado - a.ado);
    else if (k === 'sp') L.sort((a, b) => b.sp - a.sp);
    else L.sort((a, b) => b.dep - a.dep);
    const max = Math.max(1, ...L.map(x => x.dep));
    return `<p class="ppa-note" role="status">${L.length} député${L.length > 1 ? 's' : ''}</p>
    <ol class="ppa-dl">${L.slice(0, st.n).map((x, r) => { const di = dpIdx(x.n); const nm = di != null ? `<button class="ppa-dn" data-dep="${di}">${esc(x.n)}</button>` : `<span class="ppa-dn">${esc(x.n)}</span>`;
      return `<li><i>${r + 1}</i>${dot(x.g)}<span class="ppa-dw">${nm}<small>${esc(TINY[x.g] || x.g)}${x.sp ? ` · ${x.sp} au scrutin public (${x.spa} adoptés)` : ''}</small></span><span class="ppa-bt ppa-bt2" aria-hidden="true"><i style="width:${100 * x.dep / max}%;background:${col(x.g)};opacity:.45"></i><i style="width:${100 * x.ado / max}%;background:${col(x.g)}"></i></span><b>${nf(x.dep)}<small>${nf(x.ado)} adoptés · ${pc(x.ado, x.dep)}</small></b></li>`; }).join('')}</ol>
    ${L.length > st.n ? `<div class="row" style="justify-content:center"><button class="btn" data-ppa="n" data-val="1">Afficher 25 de plus</button></div>` : ''}`;
  }
  function how() {
    return `<details class="how ppa-how"><summary>Méthode et sources</summary>
      <p>Tous les chiffres viennent des <a href="https://data.assemblee-nationale.fr/" target="_blank" rel="noopener">données ouvertes de l’Assemblée nationale</a> (Licence Ouverte), 17e législature.</p>
      <p><b>Amendements déposés et adoptés</b> (${nf(D.sumDep)} amendements, commission et séance) : agrégats publiés par <a href="https://577deputes.fr/stats/amendements" target="_blank" rel="noopener">577deputes.fr</a>, relevé du ${esc(D.upd)}. Groupe = groupe de l’auteur au dépôt ; pour les députés, seul le premier signataire est compté (pas les cosignataires).</p>
      <p><b>Votes sur amendements</b> : les ${nf(D.nVoted)} amendements mis aux voix par scrutin public entre octobre 2024 et le ${fmtD(D.jvq)}, avec la position majoritaire de chaque groupe, tels que préparés par le projet libre <a href="https://github.com/Fasterious/jevotequi" target="_blank" rel="noopener">« Je vote qui ? »</a>. Les votes à main levée, de loin les plus nombreux, ne laissent pas de trace nominative.</p>
      <p>Les « amendements clés » d’un texte sont choisis sans jugement éditorial : les 4 adoptés et les 4 rejetés qui ont réuni le plus de votants. Les exposés sommaires sont ceux des auteurs, raccourcis.</p></details>`;
  }
  function inner() { return head() + parcours() + groupes() + soutiens() + textes() + listes() + rythme() + deputes() + how(); }
  function draw(el) { el.innerHTML = inner(); el.removeAttribute('aria-busy'); }
  function view() {
    css();
    if (!D) { load(); return '<div id="ppa" class="ppa" aria-busy="true"><p role="status" style="padding:60px 0;color:var(--mute)">Chargement de 156 000 amendements…</p></div>'; }
    return `<div id="ppa" class="ppa">${inner()}</div>`;
  }

  /* ---------- fiche député ---------- */
  function dep(name) {
    css();
    if (!D) { load(); return `<div class="ppa-depbox" data-n="${esc(name)}"></div>`; }
    const i = depIdx(name); if (i < 0) return '';
    const [n, g, dp, ad, , sp, spa] = D.dep[i];
    const a = gAvg[g], same = D.dep.filter(r => r[1] === g).sort((x, y) => y[2] - x[2]), rk = same.findIndex(r => r === D.dep[i]) + 1;
    const avgD = a ? Math.round(a.dep / a.n) : 0, max = Math.max(dp, avgD, 1);
    return `<div class="ppa-depbox ppa"><h4 style="margin-top:18px">Ses amendements</h4>
      <div class="ppa-br"><span class="ppa-bl">Déposés</span><span class="ppa-bt"><i style="width:${100 * dp / max}%;background:${col(g)}"></i><em class="ppa-avg" style="left:${100 * avgD / max}%" title="Moyenne du groupe : ${avgD}"></em></span><b>${nf(dp)}</b></div>
      <div class="ppa-br"><span class="ppa-bl">Adoptés</span><span class="ppa-bt"><i style="width:${100 * ad / max}%;background:${col(g)}"></i></span><b>${nf(ad)}</b></div>
      <p class="src" style="margin:6px 0 0">Taux d’adoption ${pc(ad, dp, 1)} (groupe : ${a ? pc(a.ado, a.dep, 1) : '–'}). ${rk ? `${rk === 1 ? "1er" : rk + "e"} sur ${same.length} de son groupe en nombre de dépôts.` : ''}${sp ? ` ${sp} de ses amendements ont été soumis à un scrutin public, ${spa} adoptés.` : ''} Le trait blanc marque la moyenne de son groupe (${nf(avgD)}). Premier signataire uniquement. <a href="#votes-amendements">Tous les amendements ↗</a></p></div>`;
  }

  /* ---------- interactions ---------- */
  const redraw = (focusSel) => { const el = document.getElementById('ppa'); if (!el) return; const y = scrollY; draw(el); scrollTo(0, y); if (focusSel) { const n = el.querySelector(focusSel); if (n) n.focus({preventScroll: true}); } };
  document.addEventListener('click', ev => {
    const b = ev.target.closest && ev.target.closest('[data-ppa]'); if (!b || !D) return;
    const k = b.dataset.ppa, v = b.dataset.val;
    if (k === 'n') { st.n += 25; const el = document.getElementById('ppa-dt'); if (el) el.innerHTML = depTable(); return; }
    if (k === 'ln') st.ln += 8;
    else if (k === 't') st.t = +v;
    else if (k === 'list') { st.list = v; st.ln = 8; }
    else st[k] = v;
    save(); redraw(k === 'ln' ? null : `[data-ppa="${k}"][data-val="${CSS.escape(v)}"]`);
  });
  document.addEventListener('change', ev => {
    const t = ev.target.closest && ev.target.closest('[data-ppa-sel]'); if (!t || !D) return;
    st[t.dataset.ppaSel] = t.value; st.n = 25; save();
    const el = document.getElementById('ppa-dt'); if (el) el.innerHTML = depTable();
  });
  document.addEventListener('input', ev => {
    if (!ev.target || ev.target.id !== 'ppa-q' || !D) return;
    st.q = ev.target.value; st.n = 25;
    const el = document.getElementById('ppa-dt'); if (el) el.innerHTML = depTable();
  });

  /* ---------- styles ---------- */
  function css() {
    if (document.getElementById('ppa-css')) return;
    const s = document.createElement('style'); s.id = 'ppa-css';
    s.textContent = `
.ppa{padding-bottom:30px;position:relative}
.ppa .ppa-sub{color:var(--mute);font-size:14.5px;margin:6px 0 12px;max-width:820px}
.ppa .ppa-note{color:var(--mute);font-size:13px;margin:10px 0 0;max-width:820px}
.ppa-sec{padding:28px 0 6px;border-top:1px solid var(--edge);margin-top:22px;max-width:100%;overflow-x:clip}
.ppa-sec h3{font-size:clamp(22px,3vw,30px)}
.ppa .ppa-h4{font:800 17px/1.2 Archivo,Inter,sans-serif;margin:24px 0 8px}
.ppa .chips{flex-wrap:wrap;margin:6px 0 12px}.ppa .chips button{min-height:34px;font-size:13.5px}
.ppa-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;flex:none;box-shadow:0 0 0 1px rgba(255,255,255,.25);vertical-align:middle}
.ppa-stack{display:flex;height:22px;border-radius:99px;overflow:hidden;gap:2px;margin:14px 0}
.ppa-s-ok{background:#34d378}.ppa-s-ko{background:#ff5a72}.ppa-s-ir{background:#b07cff}.ppa-s-wa{background:#5f6690}.ppa-s-nt{background:#a3a8cc}
.ppa-stack .ppa-s-nt:nth-child(odd){opacity:.75}
.ppa-sorts{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 18px}
.ppa-sorts li{display:grid;grid-template-columns:14px 1fr auto auto;gap:2px 8px;align-items:center;font-size:14px}
.ppa-sorts .ppa-sw{width:12px;height:12px;border-radius:4px}.ppa-sorts em{font-style:normal;font-weight:800;font-variant-numeric:tabular-nums}.ppa-sorts small{color:var(--mute);font-variant-numeric:tabular-nums}
.ppa-sorts p{grid-column:2/-1;margin:0;color:var(--mute);font-size:13px;line-height:1.4}
.ppa-steps{margin:10px 0 0;padding-left:20px;display:grid;gap:8px;font-size:14px;line-height:1.5}
.ppa-bars{display:grid;gap:7px;margin-top:6px}
.ppa-br{display:grid;grid-template-columns:minmax(120px,220px) 1fr 70px;align-items:center;gap:4px 12px;font-size:14px}
.ppa-br>b{text-align:right;font-variant-numeric:tabular-nums}
.ppa-bl{display:flex;align-items:center;gap:2px;min-width:0;flex-wrap:wrap}.ppa-bl small{color:var(--mute);font-size:12px;margin-left:4px}
.ppa-bl2{font-size:13px;line-height:1.25}
.ppa-bt{position:relative;height:12px;border-radius:99px;background:rgba(255,255,255,.06);overflow:visible;display:block}
.ppa-bt i{position:absolute;left:0;top:0;bottom:0;border-radius:99px}
.ppa-bt i.ppa-ad{background:#34d378}
.ppa-bx{grid-column:2/-1;color:var(--mute);font-size:12px;margin-top:-3px}
.ppa-avg{position:absolute;top:-4px;bottom:-4px;width:2px;background:#fff;border-radius:2px;margin-left:-1px}
.ppa-tw{overflow-x:auto;margin-top:14px;position:relative}
.ppa table{border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
.ppa-tab th,.ppa-tab td{padding:6px 10px;border-bottom:1px solid var(--edge);text-align:right;white-space:nowrap}.ppa-tab th[scope=row],.ppa-tab thead th:first-child{text-align:left}
.ppa-mute{color:var(--mute)}
.ppa-heat th,.ppa-heat td{padding:6px 7px;text-align:center;border:1px solid var(--bg);white-space:nowrap}
.ppa-heat th[scope=row]{text-align:left;font-weight:600;padding-right:10px;position:sticky;left:0;z-index:1;background:var(--bg)}
.ppa-heat thead th{font-size:11.5px;font-weight:600;vertical-align:bottom}.ppa-vh{display:inline-flex;flex-direction:column;align-items:center;gap:3px}.ppa-vh .ppa-dot{margin:0}
.ppa-heat td{min-width:38px;font-weight:700}.ppa-heat td.ppa-self{color:var(--mute);font-weight:400}.ppa-heat td.ppa-na{color:var(--mute)}
.ppa-ins{list-style:none;padding:0;margin:14px 0 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.ppa-ins li{padding:14px 16px;border-radius:20px;display:grid;gap:4px;font-size:14px}.ppa-ins b{font:800 22px/1.1 Archivo,Inter,sans-serif}.ppa-ins span{color:var(--mute)}
.ppa-ch svg{display:block;width:100%;height:auto;margin-top:8px}
.ppa-ch .ppa-mb{fill:rgba(47,91,255,.55)}.ppa-ch .ppa-ma{fill:#34d378}.ppa-ax{fill:var(--mute);font-size:10px}
.ppa-leg{display:flex;gap:16px;font-size:12.5px;color:var(--mute);margin:6px 0 0}.ppa-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:middle}
.ppa-leg i.ppa-mb{background:rgba(47,91,255,.55)}.ppa-leg i.ppa-ma{background:#34d378}
.ppa-tsel{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;scroll-snap-type:x proximity}
.ppa-tsel button{flex:none;max-width:230px;text-align:left;padding:9px 12px;border-radius:16px;border:1px solid var(--edge);background:var(--glass);font-size:13px;font-weight:600;line-height:1.25;scroll-snap-align:start;color:var(--ink)}
.ppa-tsel button small{display:block;color:var(--mute);font-weight:500;font-size:11.5px;margin-top:3px}
.ppa-tsel button[aria-pressed=true]{border-color:var(--blue);background:rgba(47,91,255,.18)}
.ppa-tbox{padding:16px 18px;border-radius:20px;margin-top:4px}.ppa-tbox h4{font:800 19px/1.2 Archivo,Inter,sans-serif;margin:0 0 10px}
.ppa-kv{display:flex;flex-wrap:wrap;gap:8px 22px;font-size:13px;color:var(--mute)}.ppa-kv b{display:block;color:var(--ink);font-size:18px;font-variant-numeric:tabular-nums}
.ppa-kl{list-style:none;padding:0;margin:14px 0;display:grid;gap:10px}
.ppa-card{padding:14px 16px;border-radius:18px}
.ppa-kh{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;font-size:13px}.ppa-kh time{font-weight:700}.ppa-auth{display:inline-flex;align-items:center}.ppa-score{color:var(--mute);font-variant-numeric:tabular-nums}
.ppa-res{font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px}.ppa-res.ok{background:rgba(52,211,120,.16);color:#34d378}.ppa-res.ko{background:rgba(255,46,77,.16);color:#ff5a72}
.ppa-t{margin:8px 0;font-weight:600;line-height:1.4}.ppa-t small{color:var(--mute);font-weight:500}
.ppa-ex{margin:0 0 8px;font-size:13.5px}.ppa-ex summary{cursor:pointer;color:var(--mute);width:max-content;max-width:100%}.ppa-ex p{margin:6px 0 0;line-height:1.5}
.ppa-pds{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.ppa-pd{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:3px 8px;border-radius:99px;border:1px solid var(--edge)}
.ppa-pd i{width:8px;height:8px;border-radius:50%}
.ppa-pd.ppa-P{background:rgba(52,211,120,.14)}.ppa-pd.ppa-C{background:rgba(255,46,77,.14)}.ppa-pd.ppa-A{background:rgba(255,190,60,.14)}.ppa-pd.ppa-E{background:var(--glass)}
.ppa-pd em{font-style:normal;font-weight:500}.ppa-P em{color:#34d378}.ppa-C em{color:#ff5a72}.ppa-A em{color:#e6a92a}.ppa-E em{color:var(--mute)}
.ppa-links{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;margin:0}.ppa-links a{color:var(--mute)}
.ppa-dctl{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px}
.ppa-in{font:inherit;font-size:15px;color:var(--ink);background:var(--glass);border:1px solid var(--edge);border-radius:12px;padding:8px 12px;min-height:42px;max-width:100%}.ppa-in[type=search]{flex:1 1 220px}.ppa-in option{color:#141633;background:#fff}
.ppa-dl{list-style:none;padding:0;margin:10px 0;display:grid;gap:4px}
.ppa-dl li{display:grid;grid-template-columns:30px auto minmax(0,1.3fr) minmax(60px,1fr) 140px;align-items:center;gap:8px;padding:7px 4px;border-bottom:1px solid var(--edge);font-size:14px}
.ppa-dl li>i{font-style:normal;color:var(--mute);font-size:12px;text-align:right;font-variant-numeric:tabular-nums}
.ppa-dw{min-width:0;display:grid}.ppa-dw small{color:var(--mute);font-size:12px}
.ppa-dn{font-weight:700;text-align:left;color:var(--ink);background:none;border:0;padding:0;font-size:14px;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}button.ppa-dn:hover{text-decoration:underline}
.ppa-dl li>b{text-align:right;font-variant-numeric:tabular-nums;display:grid}.ppa-dl li>b small{color:var(--mute);font-weight:500;font-size:11.5px}
.ppa-bt2{height:10px}
.ppa .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.ppa-how{margin-top:26px}
.ppa-depbox{padding:0}
:where(html.light) .ppa-bt{background:rgba(0,0,0,.07)}
:where(html.light) .ppa-avg{background:#141633}
:where(html.light) .ppa-dot{box-shadow:0 0 0 1px rgba(0,0,0,.2)}
@media(max-width:820px){.ppa-ins{grid-template-columns:1fr}.ppa-sorts{grid-template-columns:1fr}}
@media(max-width:560px){.ppa-br{grid-template-columns:1fr 64px}.ppa-br .ppa-bt{grid-column:1/-1;grid-row:2}.ppa-bx{grid-column:1/-1;margin-top:0}
  .ppa-dl li{grid-template-columns:24px auto minmax(0,1fr) auto}.ppa-dl .ppa-bt2{display:none}}
`;
    document.head.appendChild(s);
  }

  window.PPA = {view, dep, load, get ready() { return !!D; }};
})();
