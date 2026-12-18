/* Politique+ · Face-à-face : 2 ou 3 candidats côte à côte.
   Aucune donnée nouvelle : tout est recalculé depuis les fichiers existants et renvoie à leurs sources.
   - Sondages : presidentielle.js (notices de la Commission des sondages, moyenne 120 jours façon France-Vote)
   - Positions : boussole.js (citation > programme > vote du groupe), debats.js / data.js (citations sourcées)
   - Assemblée : data.js (scrutins Datan, Leurs Votes, proximité Datan, stats de groupes)
   - Programmes : candidats.js (résumés éditoriaux, chacun lié à sa source)
   Route : #comparer-<id>-<id>[-<id>]. Hook dans index.html : render() + teaser dans viewCompare(). */
(() => {
const D = window.PP; if (!D || !D.candidates) return;
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const C = Object.fromEntries(D.candidates.map(c => [c.id, c]));
const IDS = D.candidates.map(c => c.id);
const lite = h => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; if (.2126 * r + .7152 * g + .0722 * b > 95) return h; const m = c => Math.round(c + (255 - c) * .38).toString(16).padStart(2, '0'); return '#' + m(r) + m(g) + m(b); };
const col = id => lite(C[id].color);
const av = (c, lg) => `<span class="av${lg ? ' lg' : ''}${c.ini.length > 2 ? ' s3' : ''}" style="--c:${c.color}">${esc(c.ini)}</span>`;
const f1 = v => (Math.round(v * 10) / 10).toLocaleString('fr-FR', {minimumFractionDigits: 1, maximumFractionDigits: 1});
const ext = (u, l) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l || 'source')} ↗</a>` : '';
const srcOf = k => (D.ficheSrc || {})[k] || (D.src || {})[k];
const LSK = 'politiqueplus.duel.v1';
let st = {sel: ['lepen', 'melenchon'], bx: 'all', sc: 'diff', scAll: false, th: null, deb: 'all'};
try { Object.assign(st, JSON.parse(localStorage.getItem(LSK) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(LSK, JSON.stringify({sel: st.sel, bx: st.bx, sc: st.sc})); } catch (e) {} };
const pairs = ids => ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
const nm = id => C[id].short;

/* ---------- sondages (même méthode que l'onglet Présidentielle) ---------- */
const P = window.PPpresData;
const INI = Object.fromEntries(D.candidates.map(c => [c.id, c.ini]));
const day = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const fsh = s => `${+s.slice(8, 10)} ${MOIS[+s.slice(5, 7) - 1]} ${s.slice(0, 4)}`;
let S1 = [], S2 = [], LAST = 0, CUR = {}, PREV = {}, LASTS = '';
if (P) {
  S1 = P.s1.map(([i, m, a, b, n, h, f, v]) => ({i, m, b, n, f, v, t: day(b)})).sort((p, q) => p.t - q.t);
  S2 = P.s2.map(([i, m, b, f, x, vx, y, vy]) => ({i, m, b, f, x, vx, y, vy, t: day(b)})).sort((p, q) => p.t - q.t);
  LAST = S1[S1.length - 1].t; LASTS = S1[S1.length - 1].b;
  const win = (end, len) => { const o = {}; S1.filter(s => s.t > end - len && s.t <= end).forEach(s => Object.entries(s.v).forEach(([k, v]) => (o[k] ||= []).push(v))); return Object.fromEntries(Object.entries(o).map(([k, l]) => [k, {m: l.reduce((a, b) => a + b, 0) / l.length, n: l.length, lo: Math.min(...l), hi: Math.max(...l)}])); };
  CUR = win(LAST, 120); PREV = win(LAST - 120, 120);
}
function duel2(a, b) {
  const A = INI[a], B = INI[b];
  const l = S2.filter(s => (s.x === A && s.y === B) || (s.x === B && s.y === A)).map(s => ({...s, va: s.x === A ? s.vx : s.vy, vb: s.x === A ? s.vy : s.vx}));
  if (!l.length) return null;
  const end = l[l.length - 1].t, rec = l.filter(s => s.t > end - 120);
  return {all: l, rec, ma: rec.reduce((x, s) => x + s.va, 0) / rec.length, mb: rec.reduce((x, s) => x + s.vb, 0) / rec.length, last: l[l.length - 1]};
}

/* ---------- groupes parlementaires ---------- */
const G = D.groups || {};
const GOF = Object.fromEntries(Object.keys(G).filter(k => G[k].cand).map(k => [G[k].cand, k]));
const GL = {P: 'Pour', C: 'Contre', A: 'Abst.', N: 'Non votant', '-': 'n.d.'};
function scAgree(ga, gb) {
  let s = 0, t = 0; const diff = [];
  (D.scrutins || []).forEach(sc => { const a = sc.g?.[ga]?.[0], b = sc.g?.[gb]?.[0]; if (!'PCA'.includes(a || 'x') || !'PCA'.includes(b || 'x')) return; t++; if (a === b) s++; else diff.push(sc); });
  return {pct: t ? Math.round(100 * s / t) : null, t, s, diff};
}

/* ---------- boussole ---------- */
const B = window.PPB;
const agree = (u, c) => 1 - Math.abs(u - c) / 4;
function bxPair(a, b) {
  if (!B) return null; let s = 0, n = 0;
  B.QS.forEach(q => { const x = B.CP[q.id][a], y = B.CP[q.id][b]; if (x?.v == null || y?.v == null) return; s += agree(x.v, y.v); n++; });
  return n ? {pct: Math.round(100 * s / n), n} : null;
}
const myBx = () => { try { return JSON.parse(localStorage.getItem('politiqueplus.boussole.v1') || '{}') || {}; } catch (e) { return {}; } };
function basis(p) {
  if (!p) return '<em class="dz-nd">Non référencée</em>';
  if (p.k === 'quote') { const s = D.src[p.qt?.s] || {}; return `<em>Citation${s.m ? ' · ' + esc(s.m) : ''}${s.d ? ' · ' + esc(s.d) : ''}</em> ${ext(s.u)}`; }
  if (p.k === 'prog') { const s = p.p && D.src[p.p.s] || {}; return `<em>Programme (résumé)</em> ${ext(s.u)}`; }
  if (p.k === 'autre') { const s = D.src[p.qt?.s] || {}; return `<em>Autre piste, non comptée</em> ${ext(s.u)}`; }
  return `<em>Déduit des votes de son groupe (${esc(p.g)})</em>`;
}
const SC5 = [[2, "D'accord"], [1, 'Plutôt d’accord'], [0, 'Partagé'], [-1, 'Plutôt contre'], [-2, 'Contre']];
const lab = v => (SC5.find(x => x[0] === Math.round(v)) || [0, '–'])[1];

/* ---------- programmes ---------- */
const PROPMAP = {'Énergie': 'Écologie & énergie', 'Travail': "Salaires & pouvoir d'achat", 'Fiscalité': 'Impôts & dette', 'Retraites': 'Retraites', 'Santé': 'Famille & social'};
function progOf(id) {
  const out = ((D.fiches || {})[id]?.prog || []).map(p => ({th: p.th, t: p.t, s: p.s}));
  (D.props || []).filter(p => p.c === id).forEach(p => { if (!out.some(o => o.t === p.t)) out.push({th: PROPMAP[p.theme] || p.theme, t: p.t, s: p.s}); });
  return out;
}

/* ---------- vue ---------- */
const sec = (id, title, sub, body) => `<section class="dz-sec" id="dz-${id}"><div class="sh"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div></div>${body}</section>`;
const colsStyle = n => `style="--n:${n}"`;

function parse(h) {
  const ids = h.split('-').slice(1).filter(x => C[x]);
  const u = [...new Set(ids)].slice(0, 3);
  if (u.length >= 2) return u;
  const s = (st.sel || []).filter(x => C[x]);
  return s.length >= 2 ? s.slice(0, 3) : ['lepen', 'melenchon'];
}

function picker(sel) {
  return `<div class="dz-pick glass"><div class="dz-pt"><b>Choisissez 2 ou 3 candidats</b><small>${sel.length} / 3 sélectionnés</small></div>
    <div class="dz-pc" role="group" aria-label="Candidats à comparer">${D.candidates.map(c => { const on = sel.includes(c.id), dis = !on && sel.length >= 3; return `<button data-dz="tog" data-c="${c.id}" aria-pressed="${on}"${dis ? ' aria-disabled="true"' : ''} style="--c:${col(c.id)}">${av(c)}<span>${esc(c.short)}</span></button>`; }).join('')}</div>
    <div class="dz-pa"><button class="btn" data-dz="share">Partager ce face-à-face</button><a class="btn" href="#comparer">Carte par thème</a></div></div>`;
}

function heads(sel) {
  return `<div class="dz-heads" ${colsStyle(sel.length)}>${sel.map(id => { const c = C[id]; return `<a class="dz-hd" href="#c-${id}" style="--c:${col(id)}">${av(c)}<b>${esc(c.short)}</b></a>`; }).join('')}</div>`;
}

function age(b) { const d = new Date(b), n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; }

function cards(sel) {
  const max = Math.max(...sel.map(id => CUR[INI[id]]?.m || 0), 1);
  return `<div class="dz-cols dz-x" ${colsStyle(sel.length)}>${sel.map(id => {
    const c = C[id], f = (D.fiches || {})[id], k = INI[id], cu = CUR[k], pv = PREV[k], g = GOF[id], gs = g && (D.gstats || {})[g];
    const dlt = cu && pv ? cu.m - pv.m : null;
    return `<div class="glass dz-card" style="--c:${col(id)}">
      <div class="dz-who">${av(c, 1)}<div><b>${esc(c.name)}</b><small>${esc(c.party)}</small></div></div>
      ${cu ? `<div class="dz-poll"><span class="dz-big">${f1(cu.m)}<small> %</small></span>${dlt != null ? `<span class="dz-dl ${dlt >= 0 ? 'up' : 'dn'}">${dlt >= 0 ? '▲' : '▼'} ${f1(Math.abs(dlt))} pt</span>` : ''}
        <div class="dz-bar"><i style="width:${100 * cu.m / max}%"></i></div>
        <small>Moyenne de ${cu.n} sondages sur 120 jours (de ${f1(cu.lo)} à ${f1(cu.hi)} %)${dlt != null ? ', écart avec les 120 jours précédents' : ''}</small></div>` : '<div class="dz-poll"><small>Pas de sondage récent</small></div>'}
      <dl class="dz-facts">
        ${f ? `<div><dt>Âge</dt><dd>${age(f.born)} ans</dd></div>` : ''}
        <div><dt>Fonction</dt><dd>${esc(c.role || '–')}</dd></div>
        <div><dt>À l'Assemblée</dt><dd>${g ? `${esc(G[g].name)}${gs ? ` · ${gs.n} députés` : ''}` : 'Pas de groupe'}</dd></div>
        ${f && f.runs ? `<div><dt>Présidentielles</dt><dd>${esc(Array.isArray(f.runs) ? f.runs.map(r => typeof r === 'string' ? r : (r.y || r.d || '') + (r.r ? ' : ' + r.r : '')).join(', ') : f.runs)}</dd></div>` : ''}
      </dl>
      <a class="dz-more" href="#c-${id}">Fiche complète →</a></div>`;
  }).join('')}</div>
  <p class="src" style="margin-top:10px">Sondages du 1er tour d'après les notices de la Commission des sondages (données <a href="https://github.com/MieuxVoter/presidentielle2027" target="_blank" rel="noopener">Mieux Voter</a>), dernier terrain le ${LASTS ? fsh(LASTS) : '–'}. Un sondage n'est pas une prévision. <a href="#presidentielle">Tous les sondages →</a></p>`;
}

function second(sel) {
  const ps = pairs(sel).map(([a, b]) => ({a, b, d: duel2(a, b)}));
  return `<div class="dz-duels">${ps.map(({a, b, d}) => {
    if (!d) return `<div class="glass dz-duel"><div class="dz-dh"><b style="color:${col(a)}">${esc(nm(a))}</b> contre <b style="color:${col(b)}">${esc(nm(b))}</b></div><p class="src">Aucun sondage publié n'a testé ce second tour.</p></div>`;
    const w = d.ma >= d.mb ? a : b;
    return `<div class="glass dz-duel"><div class="dz-dh"><b style="color:${col(a)}">${esc(nm(a))}</b> contre <b style="color:${col(b)}">${esc(nm(b))}</b></div>
      <div class="dz-split" role="img" aria-label="${esc(nm(a))} ${f1(d.ma)} %, ${esc(nm(b))} ${f1(d.mb)} %"><i style="width:${d.ma}%;background:${col(a)}">${f1(d.ma)} %</i><i style="width:${d.mb}%;background:${col(b)}">${f1(d.mb)} %</i><em></em></div>
      <p class="src">Moyenne de ${d.rec.length} hypothèse${d.rec.length > 1 ? 's' : ''} testée${d.rec.length > 1 ? 's' : ''} sur les 120 jours allant jusqu'au ${fsh(d.last.b)} (${d.all.length} au total depuis 2024). ${esc(nm(w))} en tête.</p>
      <ul class="dz-pl">${d.rec.slice(-4).reverse().map(s => `<li><span>${esc(s.i)} · ${fsh(s.b)}</span><span><b style="color:${col(a)}">${f1(s.va)}</b> – <b style="color:${col(b)}">${f1(s.vb)}</b></span></li>`).join('')}</ul></div>`;
  }).join('')}</div>`;
}

function compass(sel) {
  if (!B) return '<p class="src">Boussole indisponible.</p>';
  const me = myBx().a || {}, hasMe = Object.keys(me).length > 0;
  const ps = pairs(sel).map(([a, b]) => ({a, b, r: bxPair(a, b)}));
  const pos = v => `${(2 - v) / 4 * 100}%`;
  const rows = B.QS.map(q => {
    const vs = sel.map(id => B.CP[q.id][id]), nums = vs.filter(p => p?.v != null).map(p => p.v);
    const gap = nums.length >= 2 ? Math.max(...nums) - Math.min(...nums) : null;
    return {q, vs, gap};
  });
  const f = st.bx, shown = rows.filter(r => f === 'all' || (f === 'diff' ? r.gap != null && r.gap >= 2 : f === 'same' ? r.gap != null && r.gap < 1 : true));
  const myRes = hasMe ? B.results(me, myBx().w || {}) : null;
  return `<div class="dz-agree">${ps.map(({a, b, r}) => `<div class="glass"><div class="dz-ring" style="--p:${r ? r.pct : 0};--ca:${col(a)};--cb:${col(b)}"><b>${r ? r.pct + ' %' : '–'}</b></div><div><b>${esc(nm(a))} et ${esc(nm(b))}</b><small>${r ? `d'accord en moyenne sur ${r.n} des ${B.QS.length} questions de la boussole où les deux ont une position` : 'Pas assez de positions communes'}</small></div></div>`).join('')}
    ${myRes ? `<div class="glass dz-me"><b>Et vous ?</b>${sel.map(id => { const x = myRes.cands.find(r => r.c.id === id); return `<span style="--c:${col(id)}"><i></i>${esc(nm(id))} <b>${x?.pct != null ? x.pct + ' %' : '–'}</b></span>`; }).join('')}<small>Accord avec vos réponses à la <a href="#boussole">boussole</a>.</small></div>` : `<div class="glass dz-me"><b>Et vous ?</b><small>Répondez à la <a href="#boussole">boussole</a> pour vous placer sur chaque ligne ci-dessous.</small></div>`}
  </div>
  <div class="chips dz-f" role="group" aria-label="Filtrer les questions">${[['all', 'Toutes'], ['diff', 'Où ils s’opposent'], ['same', 'Où ils s’accordent']].map(([k, l]) => `<button data-dz="bx" data-v="${k}" aria-pressed="${f === k}">${l} (${rows.filter(r => k === 'all' || (k === 'diff' ? r.gap != null && r.gap >= 2 : r.gap != null && r.gap < 1)).length})</button>`).join('')}</div>
  <div class="dz-qs">${shown.map(({q, vs}) => `<details class="glass dz-q"><summary><div class="dz-qt"><small>${esc(q.th)}</small><span>${esc(q.t)}</span></div>
      <div class="dz-scale" aria-hidden="true"><span class="dz-ax"></span>${vs.map((p, i) => p?.v != null ? `<span class="dz-dot" style="left:${pos(p.v)};--c:${col(sel[i])};--o:${i};--h:${(sel.length - 1) / 2}">${esc(C[sel[i]].ini)}</span>` : '').join('')}${me[q.id] != null ? `<span class="dz-you" style="left:${pos(me[q.id])}">Vous</span>` : ''}<span class="dz-l">D'accord</span><span class="dz-r">Contre</span></div>
      <span class="sr">${sel.map((id, i) => `${nm(id)} : ${vs[i]?.v != null ? lab(vs[i].v) : 'non référencé'}`).join(' ; ')}</span></summary>
      <div class="dz-qb" ${colsStyle(sel.length)}>${sel.map((id, i) => { const p = vs[i]; const qt = p?.qt; return `<div style="--c:${col(id)}"><b>${esc(nm(id))}</b> <span class="dz-tag">${p?.v != null ? (p.k === 'grp' ? '≈ ' : '') + lab(p.v) : p?.k === 'autre' ? 'Autre piste' : '–'}</span>${qt ? `<q>${esc(qt.t.length > 240 ? qt.t.slice(0, 237) + '…' : qt.t)}</q>` : p?.k === 'prog' && p.p ? `<p>${esc(p.p.t)}</p>` : ''}<div class="src">${basis(p)}</div></div>`; }).join('')}</div></details>`).join('') || '<p class="src">Aucune question dans ce filtre.</p>'}</div>
  <p class="src" style="margin-top:10px">Position retenue : citation tranchée, sinon programme, sinon vote de son groupe à l'Assemblée (marqué ≈). Méthode détaillée dans la <a href="#boussole">boussole</a>. Le pourcentage d'accord compare deux positions sur une échelle de 5 crans.</p>`;
}

function assembly(sel) {
  const withG = sel.filter(id => GOF[id]), noG = sel.filter(id => !GOF[id]);
  if (withG.length < 2) return `<p class="src">${noG.map(id => esc(nm(id))).join(' et ')} ${noG.length > 1 ? "n'ont" : "n'a"} pas de groupe à l'Assemblée nationale : pas de comparaison de votes possible.</p>`;
  const ps = pairs(withG).map(([a, b]) => ({a, b, r: scAgree(GOF[a], GOF[b]), px: (D.prox || {})[GOF[a]]?.[GOF[b]]}));
  const diffIds = new Set(ps.flatMap(p => p.r.diff.map(sc => sc.id)));
  const list = (D.scrutins || []).filter(sc => st.sc === 'all' || (st.sc === 'diff' ? diffIds.has(sc.id) : !diffIds.has(sc.id) && withG.every(id => 'PCA'.includes(sc.g?.[GOF[id]]?.[0] || 'x'))));
  const lim = st.scAll ? list : list.slice(0, 10);
  const LV = D.lv || [];
  return `${noG.length ? `<p class="src" style="margin:0 0 12px">${noG.map(id => esc(nm(id))).join(', ')} : pas de groupe à l'Assemblée, non comparé ici.</p>` : ''}
  <div class="dz-agree">${ps.map(({a, b, r, px}) => `<div class="glass"><div class="dz-ring" style="--p:${r.pct ?? 0};--ca:${col(a)};--cb:${col(b)}"><b>${r.pct != null ? r.pct + ' %' : '–'}</b></div><div><b>${esc(GOF[a])} et ${esc(GOF[b])}</b><small>même position majoritaire sur ${r.s} des ${r.t} scrutins suivis${px != null ? ` · proximité Datan sur tous les votes : ${px} %` : ''}</small></div></div>`).join('')}</div>
  <div class="chips dz-f" role="group" aria-label="Filtrer les scrutins">${[['diff', 'Où leurs groupes divergent'], ['same', 'Où ils votent pareil'], ['all', 'Tous']].map(([k, l]) => `<button data-dz="sc" data-v="${k}" aria-pressed="${st.sc === k}">${l}</button>`).join('')}</div>
  <div class="glass dz-tbl"><table><thead><tr><th>Scrutin</th>${withG.map(id => `<th style="--c:${col(id)}">${esc(nm(id))}<small>${esc(GOF[id])}</small></th>`).join('')}</tr></thead>
    <tbody>${lim.map(sc => `<tr><td><a href="#votes-${esc(sc.id)}">${esc(sc.title)}</a><small>${esc(sc.date)} · ${esc(sc.theme)} · <span class="${sc.res === 'Adopté' ? 'ok' : 'ko'}">${esc(sc.res)}</span></small></td>${withG.map(id => { const x = sc.g?.[GOF[id]]; const p = x?.[0] || '-'; return `<td><span class="dz-v ${p}">${GL[p] || p}</span>${x && x[1] + x[2] + x[3] ? `<small>${x[1]}·${x[2]}·${x[3]}</small>` : ''}</td>`; }).join('')}</tr>`).join('') || `<tr><td colspan="${withG.length + 1}" class="src">Aucun scrutin dans ce filtre.</td></tr>`}</tbody></table></div>
  ${list.length > 10 ? `<button class="btn dz-all" data-dz="scall">${st.scAll ? 'Réduire' : `Voir les ${list.length} scrutins`}</button>` : ''}
  <p class="src" style="margin-top:10px">Position majoritaire de chaque groupe et décompte pour · abstention · contre, d'après <a href="https://datan.fr/votes/decryptes" target="_blank" rel="noopener">Datan</a>. Touchez un scrutin pour le détail et l'hémicycle.</p>
  ${LV.length ? `<h3 class="dz-h3">Sur les grands sujets (Leurs Votes)</h3><div class="dz-lv">${LV.map(l => `<div class="glass"><a href="${esc(l.u)}" target="_blank" rel="noopener"><b>${esc(l.t)}</b></a><small>${esc(l.sub || '')} · ${l.n} votes</small>${withG.map(id => { const x = l.v?.[GOF[id]]; return x ? `<div class="dz-lvr" style="--c:${col(id)}"><span>${esc(nm(id))}</span><span class="dz-bar"><i style="width:${x[0]}%"></i></span><b>${x[0]} %</b></div>` : ''; }).join('')}</div>`).join('')}</div>
  <p class="src" style="margin-top:10px">Part des votes favorables du groupe sur l'ensemble des scrutins du sujet, d'après <a href="https://www.leurs-votes.fr/" target="_blank" rel="noopener">Leurs Votes</a>.</p>` : ''}`;
}

function debates(sel) {
  const QT = Object.fromEntries((D.quotes || []).map(q => [q.id, q]));
  const items = (D.debates || []).map(d => {
    const by = sel.map(id => d.voices.filter(v => v[0] === id));
    const n = by.filter(x => x.length).length;
    const stc = by.map(x => (x.find(v => v[2] !== 'autre') || x[0] || [])[2]);
    const ts = stc.filter(s => s === 'pour' || s === 'contre');
    return {d, by, n, opp: new Set(ts).size > 1, same: ts.length >= 2 && new Set(ts).size === 1};
  }).filter(x => x.n >= 2).sort((a, b) => (b.opp - a.opp) || (b.n - a.n));
  const f = st.deb, shown = items.filter(x => f === 'all' || (f === 'opp' ? x.opp : x.same));
  if (!items.length) return '<p class="src">Ces candidats ne se sont pas exprimés sur les mêmes débats du jour pour l’instant.</p>';
  return `<div class="chips dz-f" role="group" aria-label="Filtrer les débats">${[['all', 'Tous', items.length], ['opp', 'Ils s’opposent', items.filter(x => x.opp).length], ['same', 'Même camp', items.filter(x => x.same).length]].map(([k, l, n]) => `<button data-dz="deb" data-v="${k}" aria-pressed="${f === k}">${l} (${n})</button>`).join('')}</div>
  <div class="dz-debs">${shown.map(({d, by}) => `<article class="glass dz-deb"><header><small>${esc(d.theme)}</small><b>${esc(d.q)}</b></header>
    <div class="dz-cols" ${colsStyle(sel.length)}>${sel.map((id, i) => { const vs = by[i]; if (!vs.length) return `<div class="dz-vc" style="--c:${col(id)}"><b>${esc(nm(id))}</b><p class="dz-nd">Pas de citation référencée sur ce débat.</p></div>`; const v = vs.find(x => x[2] !== 'autre') || vs[0], q = QT[v[1]], s = q && D.src[q.s] || {}; return `<div class="dz-vc" style="--c:${col(id)}"><div class="dz-vh"><b>${esc(nm(id))}</b><span class="tag ${v[2]}">${{pour: 'Pour', contre: 'Contre', autre: 'Autre piste'}[v[2]] || ''}</span></div>${q ? `<blockquote>${esc(q.t.length > 320 ? q.t.slice(0, 317) + '…' : q.t)}</blockquote><div class="src"><span>${esc(s.m || '')}${s.d ? ' · ' + esc(s.d) : ''}</span>${ext(s.u, 'Source')}${s.v ? ext(s.v, '▶ Vidéo') : ''}</div>` : ''}</div>`; }).join('')}</div></article>`).join('') || '<p class="src">Aucun débat dans ce filtre.</p>'}</div>
  <p class="src" style="margin-top:10px">Citations reproduites telles que publiées par la source. « Pour » et « contre » résument la position exprimée, c'est un choix de la rédaction.</p>`;
}

function programmes(sel) {
  const pr = Object.fromEntries(sel.map(id => [id, progOf(id)]));
  const ths = [...new Set(sel.flatMap(id => pr[id].map(p => p.th)))];
  if (!ths.length) return '<p class="src">Pas de mesures relevées.</p>';
  if (!ths.includes(st.th)) st.th = ths[0];
  const li = p => { const s = srcOf(p.s); return `<li>${esc(p.t)}${s ? `<div class="src">${ext(s.u, (s.m || 'source') + (s.d ? ' · ' + s.d : ''))}</div>` : ''}</li>`; };
  return `<div class="chips dz-f" role="group" aria-label="Choisir un thème">${ths.map(t => `<button data-dz="th" data-v="${esc(t)}" aria-pressed="${st.th === t}">${esc(t)}</button>`).join('')}</div>
  <div class="dz-cols" ${colsStyle(sel.length)}>${sel.map(id => { const l = pr[id].filter(p => p.th === st.th); return `<div class="glass dz-prog" style="--c:${col(id)}"><b>${esc(nm(id))}</b>${l.length ? `<ul>${l.map(li).join('')}</ul>` : `<p class="dz-nd">Pas de mesure relevée sur ce thème.</p>`}</div>`; }).join('')}</div>
  <p class="src" style="margin-top:10px">Résumés de la rédaction, pas des citations. Chaque mesure renvoie au programme officiel ou à l'article qui la rapporte.</p>`;
}

function view(h) {
  const sel = parse(h || ''); st.sel = sel; save();
  const nav = [['bref', 'En bref'], ['t2', '2nd tour'], ['bx', 'Positions'], ['an', 'Assemblée'], ['deb', 'Débats'], ['prog', 'Programmes']];
  return `<div class="view dz">
    <section><div class="sh"><div><h2>Face-à-face</h2><p>${sel.map(id => `<b style="color:${col(id)}">${esc(C[id].name)}</b>`).join(sel.length === 3 ? ', ' : ' et ').replace(/, ([^,]*)$/, ' et $1')}, côte à côte : sondages, positions, votes de leur camp, citations et programmes. Tout est sourcé.</p></div></div>
    ${picker(sel)}</section>
    <nav class="dz-nav" aria-label="Sections du face-à-face">${nav.map(([k, l]) => `<a href="#dz-${k}" data-dz="go" data-v="${k}">${l}</a>`).join('')}</nav>
    ${heads(sel)}
    ${sec('bref', 'En bref', '', cards(sel))}
    ${sec('t2', 'Si c’était le second tour', 'Les sondages qui ont testé ces duels.', second(sel))}
    ${sec('bx', 'Accords et désaccords', 'Leurs positions sur les questions de la boussole. Touchez une question pour voir d’où vient chaque position.', compass(sel))}
    ${sec('an', 'Ce que leurs groupes votent', 'Les votes de leurs partis à l’Assemblée nationale.', assembly(sel))}
    ${sec('deb', 'Sur les débats du jour', 'Ce qu’ils ont dit sur les mêmes questions.', debates(sel))}
    ${sec('prog', 'Programmes, thème par thème', '', programmes(sel))}
  </div>`;
}

function rerender(keep) {
  const app = document.getElementById('app'); if (!app) return;
  const y = scrollY; app.innerHTML = view(location.hash.slice(1));
  if (keep) scrollTo(0, y);
}

document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-dz]'); if (!b || !b.closest('.dz')) return;
  const k = b.dataset.dz, v = b.dataset.v;
  if (k === 'go') { ev.preventDefault(); document.getElementById('dz-' + v)?.scrollIntoView({behavior: 'smooth', block: 'start'}); return; }
  if (k === 'tog') {
    const id = b.dataset.c, sel = parse(location.hash.slice(1));
    let nx = sel.includes(id) ? sel.filter(x => x !== id) : sel.length < 3 ? [...sel, id] : null;
    if (!nx) { (window.toast || (() => {}))('Trois candidats maximum'); return; }
    if (nx.length < 2) { nx = [...nx, IDS.find(x => !nx.includes(x) && x !== id)]; }
    nx.sort((x, y) => IDS.indexOf(x) - IDS.indexOf(y));
    st.sel = nx; save(); history.replaceState(null, '', '#comparer-' + nx.join('-')); rerender(true);
    document.title = 'Face-à-face · ' + nx.map(nm).join(' / ') + ' · Politique+';
    return;
  }
  if (k === 'bx') { st.bx = v; save(); return rerender(true); }
  if (k === 'sc') { st.sc = v; st.scAll = false; save(); return rerender(true); }
  if (k === 'scall') { st.scAll = !st.scAll; return rerender(true); }
  if (k === 'deb') { st.deb = v; return rerender(true); }
  if (k === 'th') { st.th = v; return rerender(true); }
  if (k === 'share') {
    const sel = parse(location.hash.slice(1)), url = location.href.split('#')[0] + '#comparer-' + sel.join('-');
    const txt = `Face-à-face ${sel.map(nm).join(' / ')} sur Politique+ : sondages, positions, votes et citations sourcées.`;
    if (navigator.share && matchMedia('(pointer:coarse)').matches) return navigator.share({title: 'Politique+ · Face-à-face', text: txt, url}).catch(() => {});
    navigator.clipboard?.writeText(txt + ' ' + url).then(() => (window.toast || (() => {}))('Lien copié'), () => {});
    const o = b.textContent; b.textContent = 'Lien copié ✓'; setTimeout(() => { b.textContent = o; }, 1800);
  }
});

function teaser() {
  const sel = (st.sel || []).filter(x => C[x]).slice(0, 3); const s = sel.length >= 2 ? sel : ['lepen', 'melenchon'];
  const sugg = [['lepen', 'melenchon'], ['lepen', 'lisnard'], ['philippe', 'glucksmann'], ['attal', 'philippe', 'retailleau']];
  return `<a class="glass dz-teaser" href="#comparer-${s.join('-')}"><span class="dz-tav">${s.map(id => av(C[id])).join('')}</span><span><b>Face-à-face</b><small>Choisissez 2 ou 3 candidats et comparez tout, côte à côte : sondages, accords, votes, citations, programmes.</small></span><span class="dz-go">Comparer →</span></a>
  <div class="dz-sugg">${sugg.map(p => `<a href="#comparer-${p.join('-')}">${p.map(nm).join(' / ')}</a>`).join('')}</div>`;
}

const css = `
.dz .sh p b{font-weight:700}
.dz-pick{padding:16px 18px;border-radius:22px;display:grid;gap:12px}
.dz-pt{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.dz-pt small{color:var(--mute);font-size:13px}
.dz-pc{display:flex;flex-wrap:wrap;gap:8px}
.dz-pc button{display:flex;align-items:center;gap:8px;min-height:44px;padding:4px 14px 4px 5px;border-radius:99px;background:var(--glass);border:1px solid var(--edge);font-weight:600;font-size:14px;color:var(--mute);transition:background .2s,border-color .2s,opacity .2s}
.dz-pc button .av{width:32px;height:32px;font-size:11px}
.dz-pc button[aria-pressed=true]{color:#fff;border-color:var(--c);background:color-mix(in srgb,var(--c) 22%,transparent)}
.dz-pc button[aria-disabled=true]{opacity:.45}
.dz-pa{display:flex;gap:8px;flex-wrap:wrap}.dz-pa .btn{min-height:40px;font-size:14px}
.dz-nav{position:sticky;top:64px;z-index:5;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:8px 0;margin:8px 0 0;background:linear-gradient(var(--bg,#05071a) 70%,transparent)}
.dz-nav a{flex:none;padding:6px 12px;border-radius:99px;border:1px solid var(--edge);font-size:13px;font-weight:600;color:var(--mute);text-decoration:none;background:var(--glass)}
.dz-nav a:hover{color:#fff}
.dz-heads{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:12px;margin:10px 0 4px}
.dz-hd{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:16px;border-bottom:3px solid var(--c);text-decoration:none;color:inherit;background:rgba(255,255,255,.03)}
.dz-sec{scroll-margin-top:120px}
.dz-cols{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:12px}
.dz-card{padding:18px;border-radius:22px;display:flex;flex-direction:column;gap:14px;border-top:3px solid var(--c)}
.dz-who{display:flex;gap:12px;align-items:center}.dz-who b{display:block;font:800 19px/1.15 Archivo,sans-serif}.dz-who small{color:var(--mute);font-size:13px}
.dz-poll{display:grid;gap:6px}.dz-poll small{color:var(--mute);font-size:12.5px}
.dz-big{font:800 38px/1 Archivo,sans-serif;color:var(--c)}.dz-big small{font-size:18px;color:var(--c)}
.dz-dl{font-size:12.5px;font-weight:700;margin-left:8px}.dz-dl.up{color:#6ff0a6}.dz-dl.dn{color:#ff8a9b}
.dz-bar{display:block;height:8px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden}.dz-bar i{display:block;height:100%;border-radius:9px;background:var(--c)}
.dz-facts{margin:0;display:grid;gap:8px}.dz-facts div{display:grid;gap:1px}.dz-facts dt{font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--mute)}.dz-facts dd{margin:0;font-size:14px}
.dz-more{margin-top:auto;font-size:14px;font-weight:600;color:var(--c);text-decoration:none}
.dz-duels{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}
.dz-duel{padding:18px;border-radius:22px;display:grid;gap:12px}.dz-dh{font-size:16px}
.dz-split{position:relative;display:flex;height:34px;border-radius:12px;overflow:hidden;gap:2px}
.dz-split i{display:flex;align-items:center;padding:0 10px;font:700 14px Inter,sans-serif;font-style:normal;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.6);min-width:0;white-space:nowrap}
.dz-split i+i{justify-content:flex-end}
.dz-split em{position:absolute;left:50%;top:-3px;bottom:-3px;border-left:2px dashed rgba(255,255,255,.7)}
.dz-pl{list-style:none;margin:0;padding:0;display:grid;gap:4px;font-size:13px}.dz-pl li{display:flex;justify-content:space-between;gap:10px;color:var(--mute)}
.dz-agree{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-bottom:14px}
.dz-agree>.glass{display:flex;gap:14px;align-items:center;padding:14px 16px;border-radius:20px}
.dz-agree small{display:block;color:var(--mute);font-size:12.5px;margin-top:2px}
.dz-ring{flex:none;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--ca) 0 calc(var(--p)*1%/2),var(--cb) 0 calc(var(--p)*1%),rgba(255,255,255,.08) 0)}
.dz-ring b{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:var(--bg,#0a0d24);font:800 14px Archivo,sans-serif}
.dz-me{flex-wrap:wrap;gap:8px 14px!important}.dz-me>b{width:100%}.dz-me span{display:inline-flex;align-items:center;gap:6px;font-size:14px}.dz-me span i{width:10px;height:10px;border-radius:50%;background:var(--c)}.dz-me small{width:100%}
.dz-f{margin:0 0 12px}
.dz-qs{display:grid;gap:8px}
.dz-q{border-radius:18px;padding:0}
.dz-q summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(170px,1fr);gap:16px;align-items:center;padding:12px 16px}
.dz-q summary::-webkit-details-marker{display:none}
.dz-qt small{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--mute)}.dz-qt span{font-size:14.5px;line-height:1.35}
.dz-scale{position:relative;height:60px;margin:0 62px 0 66px}
.dz-ax{position:absolute;left:0;right:0;top:28px;height:4px;border-radius:4px;background:linear-gradient(90deg,#34d378,#a3a8cc 50%,#ff4d6a);opacity:.55}
.dz-dot{position:absolute;top:30px;transform:translate(-50%,-50%) translateY(calc((var(--o) - var(--h)) * 19px));width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font:800 8.5px Archivo,sans-serif;color:#fff;background:var(--c);border:2px solid rgba(5,7,26,.85);box-shadow:0 0 10px color-mix(in srgb,var(--c) 60%,transparent)}
.dz-you{position:absolute;top:0;transform:translateX(-50%);font-size:10px;font-weight:800;color:#05071a;background:#f3f4ff;border-radius:6px;padding:0 5px;line-height:15px}
.dz-l,.dz-r{position:absolute;top:22px;font-size:11px;color:var(--mute)}.dz-l{right:calc(100% + 16px)}.dz-r{left:calc(100% + 16px)}
.dz-qb{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:14px;padding:4px 16px 16px;border-top:1px solid var(--edge);padding-top:12px}
.dz-qb>div{display:grid;gap:6px;align-content:start;font-size:13.5px;border-left:3px solid var(--c);padding-left:10px}
.dz-qb q{font-style:italic;color:#d9dcf5}.dz-qb p{margin:0}
.dz-tag{font-size:12px;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.08)}
.dz-nd{color:var(--mute);font-style:italic;font-size:13px;margin:0}
.dz-tbl{border-radius:20px;overflow-x:auto}
.dz-tbl table{width:100%;border-collapse:collapse;font-size:14px}
.dz-tbl th{text-align:left;font-size:12px;color:var(--mute);font-weight:700;padding:12px 14px;border-bottom:1px solid var(--edge)}
.dz-tbl th[style]{text-align:center;color:var(--c);width:110px}.dz-tbl th small{display:block;color:var(--mute);font-weight:600}
.dz-tbl td{padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.05);vertical-align:middle}
.dz-tbl td:not(:first-child){text-align:center}
.dz-tbl td a{color:inherit;text-decoration:none;font-weight:600}.dz-tbl td a:hover{text-decoration:underline}
.dz-tbl td small{display:block;color:var(--mute);font-size:12px;margin-top:2px}
.dz-tbl .ok{color:#6ff0a6}.dz-tbl .ko{color:#ff8a9b}
.dz-v{display:inline-block;min-width:58px;padding:3px 8px;border-radius:99px;font-size:12px;font-weight:700;background:rgba(255,255,255,.08);color:var(--mute)}
.dz-v.P{background:rgba(52,211,120,.18);color:#6ff0a6}.dz-v.C{background:rgba(255,46,77,.2);color:#ff8a9b}.dz-v.A{background:rgba(163,168,204,.18);color:#c9cdef}
.dz-all{margin-top:10px;min-height:40px;font-size:14px}
.dz-h3{font:800 20px Archivo,sans-serif;margin:26px 0 12px}
.dz-lv{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.dz-lv>.glass{padding:14px 16px;border-radius:18px;display:grid;gap:6px}
.dz-lv a{color:inherit;text-decoration:none}.dz-lv small{color:var(--mute);font-size:12px}
.dz-lvr{display:grid;grid-template-columns:70px 1fr 42px;gap:8px;align-items:center;font-size:13px}.dz-lvr b{text-align:right}
.dz-debs{display:grid;gap:12px}
.dz-deb{padding:18px;border-radius:22px;display:grid;gap:14px}
.dz-deb header small{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--mute)}.dz-deb header b{font:800 18px/1.3 Archivo,sans-serif}
.dz-vc{display:flex;flex-direction:column;gap:8px;border-left:3px solid var(--c);padding-left:12px}
.dz-vh{display:flex;align-items:center;gap:8px}.dz-vc .tag{margin-left:0}
.dz-vc blockquote{margin:0;font-size:14px;line-height:1.5;color:#e6e8ff}
.dz-prog{padding:16px 18px;border-radius:20px;border-top:3px solid var(--c)}.dz-prog>b{color:var(--c)}
.dz-prog ul{margin:10px 0 0;padding-left:18px;display:grid;gap:10px;font-size:14px}.dz-prog .src{font-size:12px;margin-top:3px}
.dz .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.dz-teaser{display:flex;align-items:center;gap:16px;padding:16px 20px;border-radius:22px;text-decoration:none;color:inherit;margin-bottom:10px;transition:transform .2s}
.dz-teaser:hover{transform:translateY(-2px)}
.dz-teaser b{display:block;font:800 19px Archivo,sans-serif}.dz-teaser small{color:var(--mute);font-size:13.5px}
.dz-tav{display:flex;flex:none}.dz-tav .av+.av{margin-left:-12px}
.dz-go{margin-left:auto;flex:none;font-weight:700;white-space:nowrap}
.dz-sugg{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 24px}.dz-sugg a{font-size:13px;padding:5px 12px;border-radius:99px;border:1px solid var(--edge);color:var(--mute);text-decoration:none}.dz-sugg a:hover{color:#fff}
@media(max-width:720px){
 .dz-cols,.dz-qb{grid-template-columns:1fr}
 .dz-cols.dz-x{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -16px;padding:0 16px 4px}.dz-x>.glass{flex:none;width:min(78vw,300px);scroll-snap-align:start}
 .dz-pc button{min-height:40px;font-size:13px}.dz-pc button .av{width:28px;height:28px}
 .dz-q summary{grid-template-columns:1fr;gap:8px}
 .dz-heads{gap:6px}.dz-hd{padding:6px;gap:6px;font-size:13px}.dz-hd .av{width:28px;height:28px;font-size:9.5px}
 .dz-tbl th[style]{width:74px;padding:10px 6px}.dz-tbl td{padding:9px 8px}.dz-v{min-width:0}
 .dz-go{display:none}
}`;
const stl = document.createElement('style'); stl.id = 'dz-css'; stl.textContent = css; document.head.appendChild(stl);

window.PPduel = {view, teaser, duel2, bxPair, scAgree};
})();
