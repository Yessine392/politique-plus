/* Politique+ · « Dans le temps » : évolution des votes de l'Assemblée nationale depuis 2022.
   Cohésion, participation, côté gagnant, alliances, thèmes, attitude face aux gouvernements, moments clés.
   Données : evolution-data.js (chargé à la demande), tous les scrutins publics des 16e et 17e législatures,
   issus des données ouvertes de l'Assemblée nationale via le projet libre « Je vote qui ? ».
   Expose window.PPE = {view(), ready}. Hook index.html : onglet 'temps' de la vue Votes. */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const FAM = ['GDR', 'LFI', 'ECO', 'SOC', 'LIOT', 'DEM', 'REN', 'HOR', 'LR', 'UDR', 'RN'];
  const CODE = {ECO: 'ECOS', REN: 'EPR', LR: 'DR'};
  const SHORT = {GDR: 'GDR', LFI: 'LFI', ECO: 'Écolos', SOC: 'PS', LIOT: 'LIOT', DEM: 'MoDem', REN: 'EPR', HOR: 'Horizons', LR: 'LR', UDR: 'UDR', RN: 'RN'};
  const NAME = {GDR: 'Gauche démocrate et républicaine (communistes)', LFI: 'La France insoumise', ECO: 'Écologistes', SOC: 'Socialistes', LIOT: 'LIOT', DEM: 'MoDem (Les Démocrates)', REN: 'Renaissance / Ensemble pour la République', HOR: 'Horizons', LR: 'Les Républicains / Droite républicaine', UDR: 'UDR (Ciotti)', RN: 'Rassemblement national'};
  const FALLBACK = {GDR: '#a3122e', LFI: '#d0312d', ECO: '#2fa84f', SOC: '#e0457b', LIOT: '#8e7cc3', DEM: '#f08a24', REN: '#e0a400', HOR: '#1d93c0', LR: '#2463d6', UDR: '#5b6aa8', RN: '#2d3e9c'};
  const PPg = () => (window.PP && window.PP.groups) || {};
  const col = f => (PPg()[CODE[f] || f] || {}).color || FALLBACK[f];
  const candOf = f => { const g = PPg()[CODE[f] || f]; if (!g || !g.cand || !window.PP.candidates) return null; return window.PP.candidates.find(c => c.id === g.cand) || null; };
  const CANDF = ['RN', 'LFI', 'SOC', 'REN', 'HOR', 'LR'];
  const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const MOISL = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const AL = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_.';
  const IMPK = new Set(['ensemble', 'censure', 'confiance', 'declaration', 'partie']);
  const fmtD = s => { const [y, m, d] = s.split('-'); return `${+d} ${MOIS[m - 1]} ${y}`; };
  const pct = v => v == null || isNaN(v) ? '–' : Math.round(v) + ' %';
  const signed = v => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(Math.round(v));

  let D = null, X = null, loading = null;
  const st = {per: 'all', g: 'q', v: 0, sel: new Set(CANDF), ref: 'RN', th: 'budget', thm: 'pour', kv: 'all', kvN: 12};
  try { const s = JSON.parse(localStorage.getItem('politiqueplus.temps.v1') || 'null'); if (s) { Object.assign(st, s, {sel: new Set(s.sel || CANDF), kvN: 12}); } } catch (e) {}
  const save = () => { try { localStorage.setItem('politiqueplus.temps.v1', JSON.stringify({...st, sel: [...st.sel]})); } catch (e) {} };

  /* ---------- chargement et décodage ---------- */
  function load() {
    if (D) return Promise.resolve();
    return loading ||= new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = 'evolution-data.js';
      s.onload = () => { D = window.PPE_DATA; prep(); res(); const el = document.getElementById('ppe'); if (el) draw(el); };
      s.onerror = () => { loading = null; const el = document.getElementById('ppe'); if (el) el.innerHTML = '<p role="alert" style="padding:40px 0;color:var(--mute)">Impossible de charger les données. Vérifiez votre connexion puis rouvrez cet onglet.</p>'; rej(); };
      document.head.appendChild(s);
    });
  }
  function prep() {
    const [y0, m0] = D.months[0].split('-').map(Number), [y1, m1] = D.months[D.months.length - 1].split('-').map(Number);
    const cal = []; for (let y = y0, m = m0; y < y1 || (y === y1 && m <= m1); m === 12 ? (y++, m = 1) : m++) cal.push(y + '-' + String(m).padStart(2, '0'));
    const ci = Object.fromEntries(cal.map((c, i) => [c, i])), dm = D.months.map(m => ci[m]);
    const n = D.S.length / 17, K = D.kinds.map(k => k[0]);
    const mo = new Int16Array(n), th = new Int8Array(n), kd = new Int8Array(n), ad = new Int8Array(n), au = new Int8Array(n), so = new Int8Array(n), imp = new Int8Array(n), pos = new Array(n);
    for (let i = 0; i < n; i++) {
      const r = D.S.substr(i * 17, 17);
      mo[i] = dm[AL.indexOf(r[0])]; th[i] = AL.indexOf(r[1]); kd[i] = AL.indexOf(r[2]); ad[i] = +r[3]; au[i] = AL.indexOf(r[4]); so[i] = +r[5]; pos[i] = r.slice(6);
      imp[i] = so[i] || IMPK.has(K[kd[i]]) ? 1 : 0;
    }
    const aggCal = D.agg.map(v => { const a = cal.map(() => null); v.forEach((row, j) => { a[dm[j]] = row; }); return a; });
    const legStart = ci['2024-07'] ?? cal.findIndex(c => c >= '2024-07');
    const gov = []; D.gov.forEach(([l, f, t]) => { const name = l.replace(/ I+$/, '').split(' ').slice(-1)[0]; const last = gov[gov.length - 1]; if (last && last.name === name) { last.to = t; last.labels.push(l); } else gov.push({name, from: f, to: t, labels: [l]}); });
    X = {cal, n, mo, th, kd, ad, au, so, imp, pos, aggCal, legStart, K, gov, GOUV: D.authors.indexOf('GOUV'), CEN: K.indexOf('censure')};
  }

  /* ---------- seaux de temps ---------- */
  function buckets() {
    const {cal, legStart} = X; let a = 0, b = cal.length - 1;
    if (st.per === 'l16') b = legStart - 1; else if (st.per === 'l17') a = legStart; else if (st.per === '12m') a = Math.max(0, b - 11);
    const B = [], of = new Int16Array(cal.length).fill(-1);
    for (let i = a; i <= b; i++) {
      const [y, m] = cal[i].split('-').map(Number);
      const key = st.g === 'm' ? cal[i] : y + 'T' + Math.ceil(m / 3);
      if (!B.length || B[B.length - 1].key !== key) B.push({key, from: i, to: i, y, m, lab: st.g === 'm' ? `${MOIS[m - 1]} ${String(y).slice(2)}` : `T${Math.ceil(m / 3)} ${y}`, long: st.g === 'm' ? `${MOISL[m - 1]} ${y}` : `${Math.ceil(m / 3) === 1 ? '1er' : Math.ceil(m / 3) + 'e'} trimestre ${y}`});
      else B[B.length - 1].to = i;
      of[i] = B.length - 1;
    }
    return {B, of, a, b};
  }
  const keep = i => !st.v || X.imp[i];

  /* ---------- calculs ---------- */
  function seriesAgg(T, idx) { /* idx 1 participation, 3 cohésion */
    const A = X.aggCal[st.v];
    return FAM.map((f, fi) => T.B.map(bk => { let s = 0, n = 0; for (let i = bk.from; i <= bk.to; i++) { const r = A[i] && A[i][fi]; if (r) { s += r[idx]; n += r[idx - 1]; } } return n >= (st.v ? 1 : 5) ? s / n : null; }));
  }
  function seriesWin(T) {
    const W = FAM.map(() => T.B.map(() => [0, 0]));
    for (let i = 0; i < X.n; i++) { const b = T.of[X.mo[i]]; if (b < 0 || !keep(i)) continue; const p = X.pos[i], a = X.ad[i]; for (let f = 0; f < 11; f++) { const c = p[f]; if (c === 'P' || c === 'C' || c === 'A') { const w = W[f][b]; w[1]++; if ((c === 'P') === (a === 1)) w[0]++; } } }
    return W.map(r => r.map(([a, n]) => n >= (st.v ? 1 : 5) ? a / n * 100 : null));
  }
  function agreeSeries(T, f1, f2, filt, minN) {
    const R = T.B.map(() => [0, 0]);
    for (let i = 0; i < X.n; i++) { const b = T.of[X.mo[i]]; if (b < 0 || !keep(i) || (filt && !filt(i))) continue; const p = X.pos[i], x = p[f1], y = p[f2]; if ((x === 'P' || x === 'C' || x === 'A') && (y === 'P' || y === 'C' || y === 'A')) { R[b][1]++; if (x === y) R[b][0]++; } }
    return R.map(([a, n]) => n >= minN ? a / n * 100 : null).map((v, k) => ({v, n: R[k][1]}));
  }
  function agreeRange(f1, f2, a, b, onlyImp) {
    let s = 0, n = 0;
    for (let i = 0; i < X.n; i++) { const m = X.mo[i]; if (m < a || m > b || (onlyImp && !X.imp[i])) continue; const x = X.pos[i][f1], y = X.pos[i][f2]; if ('PCA'.includes(x) && x !== '' && 'PCA'.includes(y) && y !== '') { n++; if (x === y) s++; } }
    return {v: n ? s / n * 100 : null, n};
  }
  function themeSeries(T, ti) {
    const R = FAM.map(() => T.B.map(() => [0, 0])), cnt = T.B.map(() => 0);
    for (let i = 0; i < X.n; i++) { if (X.th[i] !== ti) continue; const b = T.of[X.mo[i]]; if (b < 0 || !keep(i)) continue; cnt[b]++; const p = X.pos[i]; for (let f = 0; f < 11; f++) { const c = p[f]; if (c === 'P' || c === 'C' || c === 'A') { R[f][b][1]++; if (c === 'P') R[f][b][0]++; } } }
    return {cnt, pour: R.map(r => r.map(([a, n]) => n >= 3 ? a / n * 100 : null))};
  }

  /* ---------- graphiques ---------- */
  const CH = {}; let chN = 0;
  function bands(T, W, x) {
    const {cal} = X, out = [];
    X.gov.forEach((g, k) => {
      const f = cal.findIndex(c => c >= g.from.slice(0, 7)), t = g.to ? cal.findIndex(c => c >= g.to.slice(0, 7)) : cal.length - 1;
      const bf = T.of[Math.max(f, T.a)], bt = T.of[Math.min(t < 0 ? cal.length - 1 : t, T.b)];
      if (f > T.b || (t >= 0 && t < T.a) || bf < 0 || bt < 0) return;
      out.push({name: g.name, x0: x(bf - .5), x1: x(bt + .5), k});
    });
    return out.map((b, j) => `<rect x="${b.x0.toFixed(1)}" y="0" width="${Math.max(0, b.x1 - b.x0).toFixed(1)}" height="100%" class="ppe-band${b.k % 2 ? ' odd' : ''}"/>` + (b.x1 - b.x0 > (innerWidth < 700 ? 52 : 40) ? `<text x="${((b.x0 + b.x1) / 2).toFixed(1)}" y="12" class="ppe-bl">${esc(b.name)}</text>` : '')).join('');
  }
  function lineChart(T, series, o = {}) {
    const id = 'ppe' + (++chN), sm = innerWidth < 700, W = sm ? 420 : 900, H = sm ? 260 : 300, L = 34, R = sm ? 58 : 76, Tp = 20, Bt = 26;
    const vals = series.flatMap(s => s.vals).filter(v => v != null);
    if (!vals.length) return '<p class="ppe-note">Pas assez de scrutins avec ces réglages pour tracer une courbe : élargissez la période, passez à « Tous les scrutins publics » ou choisissez d’autres groupes.</p>';
    let lo = o.lo ?? Math.max(0, Math.floor((Math.min(...vals, 100) - 3) / 10) * 10), hi = o.hi ?? Math.min(100, Math.ceil((Math.max(...vals, 0) + 3) / 10) * 10);
    if (!vals.length) { lo = 0; hi = 100; } if (hi - lo < 10) hi = lo + 10;
    const nb = T.B.length, x = i => L + (nb === 1 ? (W - L - R) / 2 : i / (nb - 1) * (W - L - R)), y = v => Tp + (1 - (v - lo) / (hi - lo)) * (H - Tp - Bt);
    const step = (hi - lo) / 5 >= 10 ? 20 : (hi - lo) > 20 ? 10 : 5;
    let g = ''; for (let v = lo; v <= hi; v += step) g += `<line x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="ppe-grid"/><text x="${L - 6}" y="${(y(v) + 3.5).toFixed(1)}" class="ppe-ax" text-anchor="end">${v}</text>`;
    const every = Math.max(1, Math.ceil(nb / (sm ? 5 : 9)));
    let xl = ''; T.B.forEach((b, i) => { if (i % every === 0 || i === nb - 1 && nb < 4) xl += `<text x="${x(i).toFixed(1)}" y="${H - 8}" class="ppe-ax" text-anchor="middle">${esc(b.lab)}</text>`; });
    const lines = series.map(s => { let d = '', pen = false; s.vals.forEach((v, i) => { if (v == null) { pen = false; return; } d += (pen ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); pen = true; }); const dots = nb <= 30 ? s.vals.map((v, i) => v == null ? '' : `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${sm ? 2.2 : 2.6}" fill="${s.color}"/>`).join('') : ''; return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.bold ? 3.2 : 2.2}" stroke-linejoin="round" stroke-linecap="round"/>${dots}`; }).join('');
    const ends = series.map(s => { let i = s.vals.length - 1; while (i >= 0 && s.vals[i] == null) i--; return i < 0 ? null : {s, i, yy: y(s.vals[i])}; }).filter(Boolean).sort((a, b) => a.yy - b.yy);
    for (let k = 1; k < ends.length; k++) if (ends[k].yy - ends[k - 1].yy < 12) ends[k].yy = ends[k - 1].yy + 12;
    const lab = ends.map(e => `<text x="${(x(e.i) + 6).toFixed(1)}" y="${(e.yy + 4).toFixed(1)}" class="ppe-end" fill="${e.s.color}">${esc(e.s.label)}</text>`).join('');
    const hit = T.B.map((b, i) => `<rect x="${(x(i) - (W - L - R) / Math.max(1, nb - 1) / 2).toFixed(1)}" y="${Tp}" width="${((W - L - R) / Math.max(1, nb - 1)).toFixed(1)}" height="${H - Tp - Bt}" fill="transparent" data-b="${i}"/>`).join('');
    CH[id] = {T, series, unit: o.unit || '%', ns: o.ns};
    const table = `<details class="ppe-data"><summary>Voir les données du graphique</summary><div class="ppe-tw"><table><thead><tr><th scope="col">Période</th>${series.map(s => `<th scope="col">${esc(s.label)}</th>`).join('')}</tr></thead><tbody>${T.B.map((b, i) => `<tr><th scope="row">${esc(b.long)}</th>${series.map(s => `<td>${pct(s.vals[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
    return `<div class="ppe-ch" data-ch="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria || 'Graphique')}">${bands(T, W, x)}${g}<line x1="0" x2="0" y1="${Tp}" y2="${H - Bt}" class="ppe-guide"/>${lines}${lab}<g class="ppe-hit">${hit}</g></svg><div class="ppe-tip" hidden></div></div>${table}`;
  }
  function barChart(T, vals, o = {}) {
    const sm = innerWidth < 700, W = sm ? 420 : 900, H = sm ? 150 : 170, L = 34, R = sm ? 58 : 76, Tp = 18, Bt = 24, nb = T.B.length;
    const mx = Math.max(1, ...vals), bw = (W - L - R) / nb, x = i => L + i * bw, y = v => Tp + (1 - v / mx) * (H - Tp - Bt);
    const every = Math.max(1, Math.ceil(nb / (sm ? 5 : 9)));
    const xa = i => L + (nb === 1 ? (W - L - R) / 2 : i / (nb - 1) * (W - L - R));
    const bars = vals.map((v, i) => `<rect x="${(x(i) + bw * .12).toFixed(1)}" y="${y(v).toFixed(1)}" width="${(bw * .76).toFixed(1)}" height="${(H - Bt - y(v)).toFixed(1)}" rx="2" fill="${o.color || 'var(--blue)'}"><title>${esc(T.B[i].long)} : ${v} ${o.unit || 'scrutins'}</title></rect>`).join('');
    const xl = T.B.map((b, i) => i % every === 0 ? `<text x="${(x(i) + bw / 2).toFixed(1)}" y="${H - 7}" class="ppe-ax" text-anchor="middle">${esc(b.lab)}</text>` : '').join('');
    return `<div class="ppe-ch"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria || '')}">${bands(T, W, i => x(i) + bw / 2)}<line x1="${L}" x2="${W - R}" y1="${H - Bt}" y2="${H - Bt}" class="ppe-grid"/><text x="${L - 6}" y="${Tp + 4}" class="ppe-ax" text-anchor="end">${mx}</text>${bars}${xl}</svg></div>`;
  }
  const heatC = v => v == null ? 'transparent' : `color-mix(in srgb,#2f5bff ${Math.round(Math.max(0, Math.min(100, v)) * .9)}%,transparent)`;

  /* ---------- blocs ---------- */
  const chip = (k, v, label, on, extra = '') => `<button data-ppe="${k}" data-val="${esc(v)}" aria-pressed="${on}"${extra}>${label}</button>`;
  const dot = f => `<i class="ppe-dot" style="background:${col(f)}"></i>`;
  function controls() {
    const per = [['all', 'Depuis 2022'], ['l16', '16e législature (2022-2024)'], ['l17', '17e législature (depuis 2024)'], ['12m', '12 derniers mois']];
    return `<div class="ppe-ctl glass" role="group" aria-label="Réglages des graphiques">
      <div><span>Période</span><div class="chips">${per.map(([k, l]) => chip('per', k, l, st.per === k)).join('')}</div></div>
      <div><span>Pas</span><div class="chips">${chip('g', 'm', 'Par mois', st.g === 'm')}${chip('g', 'q', 'Par trimestre', st.g === 'q')}</div></div>
      <div><span>Scrutins</span><div class="chips">${chip('v', '0', 'Tous les scrutins publics', !st.v)}${chip('v', '1', 'Votes importants seulement', !!st.v, ' title="Votes solennels, votes sur l’ensemble d’un texte, censures, confiance, déclarations du Gouvernement"')}</div></div>
      <div><span>Groupes</span><div class="chips">${FAM.filter(f => st.per !== 'l16' || f !== 'UDR').map(f => chip('sel', f, dot(f) + esc(SHORT[f]), st.sel.has(f), ` title="${esc(NAME[f])}"`)).join('')}${chip('cands', '1', 'Les 6 camps des candidats', CANDF.every(f => st.sel.has(f)) && st.sel.size === 6)}</div></div>
    </div>`;
  }
  const sec = (id, h, sub, body) => `<section class="ppe-sec" id="${id}"><h3>${h}</h3>${sub ? `<p class="ppe-sub">${sub}</p>` : ''}${body}</section>`;
  const selSeries = (arr, bold) => FAM.map((f, fi) => ({f, color: col(f), label: SHORT[f], vals: arr[fi], bold: bold === f})).filter(s => st.sel.has(s.f) && s.vals.some(v => v != null));

  function insights() {
    const {cal, legStart} = X, last = cal.length - 1, a0 = legStart, a1 = Math.min(last, a0 + 14), b0 = Math.max(a1 + 1, last - 11);
    const per1 = `${MOIS[+cal[a0].slice(5) - 1]} ${cal[a0].slice(0, 4)} – ${MOIS[+cal[a1].slice(5) - 1]} ${cal[a1].slice(0, 4)}`, per2 = `${MOIS[+cal[b0].slice(5) - 1]} ${cal[b0].slice(0, 4)} – ${MOIS[+cal[last].slice(5) - 1]} ${cal[last].slice(0, 4)}`;
    const ch = [];
    for (let i = 0; i < 11; i++) for (let j = i + 1; j < 11; j++) { const p = agreeRange(i, j, a0, a1), q = agreeRange(i, j, b0, last); if (p.n >= 80 && q.n >= 80) ch.push({i, j, p: p.v, q: q.v, d: q.v - p.v}); }
    ch.sort((u, w) => w.d - u.d);
    const up = ch.slice(0, 3).filter(c => c.d >= 3), dn = ch.slice(-3).reverse().filter(c => c.d <= -3);
    const li = c => `<li><span class="ppe-pair">${dot(FAM[c.i])}${esc(SHORT[FAM[c.i]])} <small>&amp;</small> ${dot(FAM[c.j])}${esc(SHORT[FAM[c.j]])}</span><b>${pct(c.p)} → ${pct(c.q)}</b><em class="${c.d > 0 ? 'up' : 'dn'}">${signed(c.d)} pts</em></li>`;
    const leg = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { const f1 = FAM.indexOf(CANDF[i]), f2 = FAM.indexOf(CANDF[j]); const p = agreeRange(f1, f2, 0, legStart - 1), q = agreeRange(f1, f2, legStart, last); if (p.n > 50 && q.n > 50) leg.push({i: f1, j: f2, p: p.v, q: q.v, d: q.v - p.v}); }
    leg.sort((u, w) => Math.abs(w.d) - Math.abs(u.d));
    return `<div class="ppe-ins">
      <div class="glass"><h4>Ils se sont rapprochés</h4><p class="ppe-sub">Taux d'accord entre groupes, ${esc(per1)} puis ${esc(per2)}.</p><ul>${up.map(li).join('') || '<li>Aucun rapprochement net.</li>'}</ul></div>
      <div class="glass"><h4>Ils se sont éloignés</h4><p class="ppe-sub">Mêmes périodes, tous scrutins publics.</p><ul>${dn.map(li).join('') || '<li>Aucun éloignement net.</li>'}</ul></div>
      <div class="glass"><h4>D'une législature à l'autre</h4><p class="ppe-sub">Camps des candidats : 2022-2024 puis depuis 2024.</p><ul>${leg.slice(0, 3).map(li).join('')}</ul></div>
    </div>`;
  }
  function activity(T) {
    const cnt = T.B.map(() => 0), imp = T.B.map(() => 0);
    for (let i = 0; i < X.n; i++) { const b = T.of[X.mo[i]]; if (b < 0) continue; cnt[b]++; if (X.imp[i]) imp[b]++; }
    const v = st.v ? imp : cnt, tot = v.reduce((a, b) => a + b, 0);
    let mx = 0; v.forEach((c, i) => { if (c > v[mx]) mx = i; });
    return sec('ppe-act', 'Le rythme de l’Assemblée', `${tot.toLocaleString('fr-FR')} ${st.v ? 'votes importants' : 'scrutins publics'} sur la période. Pic : ${esc(T.B[mx].long)} (${v[mx].toLocaleString('fr-FR')}). Les bandes de fond indiquent le Premier ministre en fonction ; les trous correspondent aux vacances parlementaires et à la dissolution de juin 2024.`, barChart(T, v, {aria: 'Nombre de scrutins par période'}));
  }
  function stripes(T) {
    const pairs = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) pairs.push([FAM.indexOf(CANDF[i]), FAM.indexOf(CANDF[j])]);
    const rows = pairs.map(([a, b]) => { const s = agreeSeries(T, a, b, null, st.v ? 1 : 10); const all = s.filter(x => x.v != null); const avg = all.reduce((u, x) => u + x.v * x.n, 0) / (all.reduce((u, x) => u + x.n, 0) || 1); return {a, b, s, avg}; }).sort((p, q) => q.avg - p.avg);
    const ca = f => { const c = candOf(FAM[f]); return c ? esc(c.short) : esc(SHORT[FAM[f]]); };
    return `<div class="ppe-tw"><table class="ppe-stripe"><caption class="ppe-sub">Chaque case : part des scrutins où les deux groupes ont voté pareil (pour, contre ou abstention). Plus c'est bleu, plus ils votent ensemble.</caption><thead><tr><th scope="col">Camps</th><th scope="col">Moy.</th>${T.B.map((b, i) => `<th scope="col" class="ppe-tl">${i % Math.max(1, Math.ceil(T.B.length / (innerWidth < 700 ? 3 : 8))) === 0 ? esc(b.lab) : ''}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row"><span class="ppe-pair">${dot(FAM[r.a])}${ca(r.a)} <small>&amp;</small> ${dot(FAM[r.b])}${ca(r.b)}</span></th><td class="ppe-avg">${pct(r.avg)}</td>${r.s.map((x, i) => `<td style="background:${heatC(x.v)}" title="${esc(T.B[i].long)} : ${x.v == null ? 'pas assez de scrutins' : pct(x.v) + ' sur ' + x.n + ' scrutins'}"><span class="sr">${esc(T.B[i].long)} ${pct(x.v)}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function alliances(T) {
    const ri = FAM.indexOf(st.ref), others = FAM.filter(f => f !== st.ref && st.sel.has(f));
    const ser = others.map(f => ({f, color: col(f), label: SHORT[f], vals: agreeSeries(T, ri, FAM.indexOf(f), null, st.v ? 1 : 10).map(x => x.v)})).filter(s => s.vals.some(v => v != null));
    const refChips = FAM.map(f => chip('ref', f, dot(f) + esc(SHORT[f]), st.ref === f)).join('');
    return sec('ppe-all', 'Qui vote avec qui, au fil du temps', 'Taux d’accord : sur les scrutins où les deux groupes ont pris position, part des fois où leur position majoritaire est la même.',
      `<div class="ppe-row"><span>Référence</span><div class="chips">${refChips}</div></div>
      ${ser.length ? lineChart(T, ser, {lo: 0, hi: 100, aria: 'Taux d’accord avec ' + NAME[st.ref]}) : '<p class="ppe-sub">Sélectionnez au moins un autre groupe dans les réglages.</p>'}
      <h4 class="ppe-h4">Les camps des six candidats représentés à l'Assemblée</h4>${stripes(T)}
      <p class="ppe-note">Lisnard (Nouvelle Énergie) n'a pas de groupe à l'Assemblée. Philippe : Horizons ; Attal : EPR ; Retailleau : LR / Droite républicaine ; Glucksmann : Socialistes ; Mélenchon : LFI ; Le Pen : RN.</p>`);
  }
  function themes(T) {
    const ti = D.themes.findIndex(t => t[0] === st.th), {cnt, pour} = themeSeries(T, ti), total = cnt.reduce((a, b) => a + b, 0);
    const tchips = `<label class="ppe-row"><span>Thème</span><select data-ppe-sel="th" class="ppe-select">${D.themes.filter(t => t[0] !== 'autre').map(([k, l]) => `<option value="${k}"${st.th === k ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
    let body;
    if (st.thm === 'pour') body = lineChart(T, selSeries(pour), {lo: 0, hi: 100, aria: 'Part de votes pour par groupe, thème ' + D.themes[ti][1]});
    else { const ri = FAM.indexOf(st.ref); body = lineChart(T, FAM.filter(f => f !== st.ref && st.sel.has(f)).map(f => ({f, color: col(f), label: SHORT[f], vals: agreeSeries(T, ri, FAM.indexOf(f), i => X.th[i] === ti, 3).map(x => x.v)})).filter(s => s.vals.some(v => v != null)), {lo: 0, hi: 100, aria: 'Accord avec ' + NAME[st.ref] + ' sur le thème ' + D.themes[ti][1]}); }
    return sec('ppe-th', 'Thème par thème', `${total.toLocaleString('fr-FR')} scrutins classés « ${esc(D.themes[ti][1])} » sur la période. Le classement thématique est automatique (mots du texte et commission saisie) : il peut se tromper sur un scrutin isolé, pas sur la tendance.`,
      `${tchips}
       <div class="ppe-row"><span>Mesure</span><div class="chips">${chip('thm', 'pour', 'Part de positions « pour »', st.thm === 'pour')}${chip('thm', 'acc', 'Accord avec ' + esc(SHORT[st.ref]), st.thm === 'acc')}</div></div>
       ${barChart(T, cnt, {aria: 'Nombre de scrutins du thème', color: '#5a2bff'})}${body}
       <p class="ppe-note">Une période n'apparaît que si le groupe a pris position sur au moins 3 scrutins du thème. Attention : sur les amendements, voter « pour » dépend de qui dépose l'amendement ; la tendance compte plus que le niveau.</p>`);
  }
  function govTable() {
    const G = X.gov, legOf = g => g.from < '2024-07' ? 16 : 17;
    const vis = G.filter(g => st.per === 'all' || (st.per === 'l16' ? legOf(g) === 16 : legOf(g) === 17 || (st.per === '12m' && (g.to == null || g.to >= X.cal[Math.max(0, X.cal.length - 12)]))));
    const inG = (i, g) => { const m = X.cal[X.mo[i]]; return m >= g.from.slice(0, 7) && (!g.to || m <= g.to.slice(0, 7)); };
    const cell = (g, fi) => { let p = 0, n = 0, cp = 0, cn = 0; for (let i = 0; i < X.n; i++) { if (!inG(i, g)) continue; const c = X.pos[i][fi]; if (X.kd[i] === X.CEN) { if (c === 'P' || c === 'C') { cn++; if (c === 'P') cp++; } continue; } if (X.au[i] !== X.GOUV || !keep(i)) continue; if (c === 'P' || c === 'C' || c === 'A') { n++; if (c === 'P') p++; } } return {s: n >= 5 ? p / n * 100 : null, n, cp, cn}; };
    const fams = FAM.filter(f => st.sel.has(f));
    const data = fams.map(f => vis.map(g => cell(g, FAM.indexOf(f))));
    const gl = g => `${esc(g.name)}<small>${esc(fmtD(g.from).replace(/^\d+ /, ''))} – ${g.to ? esc(fmtD(g.to).replace(/^\d+ /, '')) : 'auj.'}</small>`;
    return sec('ppe-gov', 'Face aux gouvernements successifs', 'Pour chaque Premier ministre : part des scrutins sur les textes et amendements <b>du Gouvernement</b> où le groupe a voté pour, puis nombre de motions de censure que le groupe a votées.',
      `<div class="ppe-tw"><table class="ppe-gt"><thead><tr><th scope="col">Groupe</th>${vis.map(g => `<th scope="col">${gl(g)}</th>`).join('')}</tr></thead><tbody>${fams.map((f, k) => `<tr><th scope="row">${dot(f)}${esc(SHORT[f])}</th>${data[k].map(c => `<td style="background:${heatC(c.s)}"><b>${c.s == null ? '–' : pct(c.s)}</b><small>${c.cn ? `censure ${c.cp}/${c.cn}` : 'pas de censure'}</small></td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="ppe-note">« – » : moins de 5 scrutins sur des textes ou amendements du Gouvernement (ou groupe inexistant à l’époque, comme l'UDR avant 2024). Lecornu I et II sont regroupés. Une censure n'est « votée » par un groupe que si plus de la moitié de ses membres l'a signée par leur vote.</p>`);
  }
  function keyVotes(T) {
    const list = D.key.map(k => ({j: k[0], date: k[1], leg: k[2], num: k[3], t: k[4], tot: k[5]})).filter(k => { const m = X.mo[k.j]; return m >= T.a && m <= T.b && (st.kv === 'all' || (st.kv === 'cen' ? X.kd[k.j] === X.CEN : X.kd[k.j] !== X.CEN)); }).reverse();
    const inApp = n => window.PP && window.PP.scrutins && window.PP.scrutins.some(s => s.id === 'v' + n);
    const posDots = j => FAM.map((f, fi) => { const c = X.pos[j][fi]; if (c === '-') return ''; const lab = {P: 'pour', C: 'contre', A: 'abstention', '=': 'partagé'}[c]; return `<span class="ppe-pd ppe-${c === '=' ? 'E' : c}" title="${esc(SHORT[f])} : ${lab}"><i style="background:${col(f)}"></i>${esc(SHORT[f])} <em>${lab === 'abstention' ? 'abst.' : lab}</em></span>`; }).join('');
    const items = list.slice(0, st.kvN).map(k => { const cen = X.kd[k.j] === X.CEN, ok = X.ad[k.j] === 1; return `<li class="glass"><div class="ppe-kh"><time datetime="${k.date}">${fmtD(k.date)}</time><span class="ppe-res ${ok ? 'ok' : 'ko'}">${cen ? (ok ? 'Censure adoptée' : 'Censure rejetée') : (ok ? 'Adopté' : 'Rejeté')}</span>${cen ? `<span class="ppe-sub">${k.tot[0]} voix pour (majorité requise : 289)</span>` : `<span class="ppe-sub">${k.tot[0]} pour · ${k.tot[1]} contre · ${k.tot[2]} abst.</span>`}</div><p>${esc(k.t)}</p><div class="ppe-pds">${posDots(k.j)}</div><div class="row"><a href="https://www.assemblee-nationale.fr/dyn/${k.leg}/scrutins/${k.num}" target="_blank" rel="noopener">Scrutin n° ${k.num} (${k.leg}e lég.) sur assemblee-nationale.fr ↗</a>${k.leg === 17 && inApp(k.num) ? `<a href="#votes-v${k.num}">Fiche détaillée dans Politique+</a>` : ''}</div></li>`; }).join('');
    return sec('ppe-key', 'Les moments clés', `${list.length} votes solennels, motions de censure et votes de confiance sur la période, du plus récent au plus ancien, avec la position de chaque groupe.`,
      `<div class="chips">${chip('kv', 'all', 'Tous', st.kv === 'all')}${chip('kv', 'cen', 'Motions de censure', st.kv === 'cen')}${chip('kv', 'txt', 'Votes solennels sur les textes', st.kv === 'txt')}</div>
       <ol class="ppe-kl">${items}</ol>${list.length > st.kvN ? `<button class="btn" data-ppe="more" data-val="1">Voir ${Math.min(24, list.length - st.kvN)} de plus</button>` : ''}`);
  }

  function inner() {
    const T = buckets(); chN = 0; for (const k in CH) delete CH[k];
    const coh = seriesAgg(T, 3), part = seriesAgg(T, 1), win = seriesWin(T);
    const cens = D.key.filter(k => X.kd[k[0]] === X.CEN).length;
    const nb16 = D.legs.find(l => l[0] === 16), nb17 = D.legs.find(l => l[0] === 17);
    return `<div class="ppe-head">
      <p class="ppe-sub">Tous les scrutins publics de l'Assemblée nationale depuis juillet 2022, mois par mois : qui reste uni, qui vote, qui gagne, qui se rapproche de qui. Données arrêtées au <b>${fmtD(D.last)}</b>.</p>
      <div class="stats ppe-stats"><div class="glass"><b>${(nb16[3] + nb17[3]).toLocaleString('fr-FR')}</b><small>scrutins publics analysés (16e et 17e législatures)</small></div><div class="glass"><b>${X.gov.length + 1}</b><small>gouvernements (${X.gov.map(g => g.name).join(', ')})</small></div><div class="glass"><b>${cens}</b><small>motions de censure votées, dont ${D.key.filter(k => X.kd[k[0]] === X.CEN && X.ad[k[0]]).length} adoptée</small></div></div>
    </div>
    ${insights()}
    ${controls()}
    ${activity(T)}
    ${sec('ppe-coh', 'L’unité des groupes', 'Cohésion : en moyenne, part des députés d’un groupe ayant voté comme la majorité de leur groupe (pour, contre ou abstention). 100 % = vote unanime. Les motions de censure sont exclues (on n’y vote que « pour »).', selSeries(coh).length ? lineChart(T, selSeries(coh), {aria: 'Cohésion des groupes dans le temps'}) : '')}
    ${sec('ppe-part', 'Qui est dans l’hémicycle ?', 'Participation : part des membres du groupe qui ont voté (pour, contre ou abstention), en moyenne par scrutin. Les scrutins sur les amendements, nombreux et souvent tard le soir, tirent la moyenne vers le bas : comparez les groupes entre eux ou passez en « Votes importants ».', selSeries(part).length ? lineChart(T, selSeries(part), {aria: 'Participation des groupes dans le temps'}) : '')}
    ${sec('ppe-win', 'Du côté gagnant', 'Part des scrutins où la position du groupe correspond au résultat final (il a voté pour un texte adopté, ou contre / abstention sur un texte rejeté). Un groupe d’opposition qui monte ici fait davantage passer, ou bloquer, des votes.', selSeries(win).length ? lineChart(T, selSeries(win), {lo: 0, hi: 100, aria: 'Taux de victoire des groupes'}) : '')}
    ${alliances(T)}
    ${themes(T)}
    ${govTable()}
    ${keyVotes(T)}
    <details class="how ppe-how"><summary>Méthode et sources</summary><p>Source unique : les <a href="https://data.assemblee-nationale.fr/" target="_blank" rel="noopener">données ouvertes de l'Assemblée nationale</a> (scrutins des 16e et 17e législatures, votes nominatifs, groupes, gouvernements), sous Licence Ouverte 2.0, telles que retraitées et contrôlées par le projet libre <a href="https://github.com/Fasterious/jevotequi" target="_blank" rel="noopener">« Je vote qui ? »</a> (données publiées sous Licence Ouverte 2.0, relevé du ${fmtD(D.gen)}). Position d'un groupe = la position (pour, contre, abstention) qui réunit le plus de ses membres ; à égalité, le groupe est « partagé » et exclu des comparaisons. Pour suivre une famille d'une législature à l'autre, les groupes sont rattachés : Renaissance → Ensemble pour la République, Les Républicains → Droite républicaine, Écologiste-NUPES → Écologiste et social, LFI-NUPES → LFI-NFP, etc. Les scrutins publics ne couvrent pas les votes à main levée. Ces chiffres décrivent des comportements de vote : ils ne disent ni pourquoi un groupe a voté ainsi, ni pour qui voter. Ils peuvent différer légèrement de ceux de Datan, qui calcule la cohésion et la participation avec ses propres règles.</p></details>`;
  }

  function draw(el) { el.innerHTML = inner(); el.removeAttribute('aria-busy'); }
  function view() {
    css();
    if (!D) { load(); return '<div id="ppe" class="ppe" aria-busy="true"><p role="status" style="padding:60px 0;color:var(--mute)">Chargement de 14 000 scrutins…</p></div>'; }
    return `<div id="ppe" class="ppe">${inner()}</div>`;
  }

  /* ---------- interactions ---------- */
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-ppe]'); if (!b || !D) return;
    const k = b.dataset.ppe, v = b.dataset.val;
    if (k === 'sel') { st.sel.has(v) ? st.sel.delete(v) : st.sel.add(v); }
    else if (k === 'cands') st.sel = new Set(CANDF);
    else if (k === 'v') st.v = +v;
    else if (k === 'more') st.kvN += 24;
    else if (k === 'kv') { st.kv = v; st.kvN = 12; }
    else st[k] = v;
    if (k === 'per' && v === '12m' && st.g === 'q') st.g = 'm';
    save();
    const el = document.getElementById('ppe'); if (!el) return;
    const y = scrollY; draw(el); scrollTo(0, y);
    const nb = el.querySelector(`[data-ppe="${k}"][data-val="${CSS.escape(k === 'more' ? '1' : v)}"]`); if (nb && k !== 'more') nb.focus({preventScroll: true});
  });
  document.addEventListener('change', ev => {
    const t = ev.target.closest && ev.target.closest('[data-ppe-sel]'); if (!t || !D) return;
    st[t.dataset.ppeSel] = t.value; save();
    const el = document.getElementById('ppe'); if (!el) return; const y = scrollY; draw(el); scrollTo(0, y);
    const n = el.querySelector(`[data-ppe-sel="${t.dataset.ppeSel}"]`); if (n) n.focus({preventScroll: true});
  });
  document.addEventListener('pointermove', ev => {
    const r = ev.target.closest && ev.target.closest('.ppe-ch [data-b]'); const all = document.querySelectorAll('.ppe-tip:not([hidden])');
    if (!r) { all.forEach(t => { t.hidden = true; const g = t.parentNode.querySelector('.ppe-guide'); if (g) g.style.opacity = 0; }); return; }
    const box = r.closest('.ppe-ch'), c = CH[box.dataset.ch]; if (!c) return;
    const i = +r.dataset.b, tip = box.querySelector('.ppe-tip'), svg = box.querySelector('svg');
    all.forEach(t => { if (t !== tip) t.hidden = true; });
    const rows = c.series.map(s => ({s, v: s.vals[i]})).filter(x => x.v != null).sort((a, b) => b.v - a.v);
    tip.innerHTML = `<b>${esc(c.T.B[i].long)}</b>${rows.map(x => `<span><i style="background:${x.s.color}"></i>${esc(x.s.label)}<em>${pct(x.v)}</em></span>`).join('') || '<span>Pas de donnée</span>'}`;
    tip.hidden = false;
    const rb = r.getBoundingClientRect(), bb = box.getBoundingClientRect(), cx = rb.left + rb.width / 2 - bb.left;
    tip.style.left = Math.min(Math.max(4, cx + 12), bb.width - tip.offsetWidth - 4) + 'px';
    if (cx + 12 + tip.offsetWidth > bb.width) tip.style.left = Math.max(4, cx - tip.offsetWidth - 12) + 'px';
    const g = svg.querySelector('.ppe-guide'), vb = svg.viewBox.baseVal, sx = vb.width / bb.width;
    if (g) { g.setAttribute('x1', cx * sx); g.setAttribute('x2', cx * sx); g.style.opacity = 1; }
  }, {passive: true});

  /* ---------- styles ---------- */
  function css() {
    if (document.getElementById('ppe-css')) return;
    const s = document.createElement('style'); s.id = 'ppe-css';
    s.textContent = `
.ppe{padding-bottom:30px;position:relative}
.ppe .ppe-sub{color:var(--mute);font-size:14.5px;margin:6px 0 12px;max-width:820px}
.ppe .ppe-note{color:var(--mute);font-size:13px;margin:10px 0 0}
.ppe-stats{margin-top:12px}
.ppe-sec{padding:28px 0 6px;border-top:1px solid var(--edge);margin-top:22px}
.ppe-sec h3{font-size:clamp(22px,3vw,30px)}
.ppe .ppe-h4,.ppe-ins h4{font:800 17px/1.2 Archivo,Inter,sans-serif;margin:22px 0 6px}
.ppe-ins{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:18px}
.ppe-ins .glass{padding:14px 16px;border-radius:20px}.ppe-ins h4{margin:0}
.ppe-ins ul{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.ppe-ins li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;font-size:14px}
.ppe-ins li b{font-variant-numeric:tabular-nums;margin-left:auto}
.ppe-ins em{font-style:normal;font-weight:700;font-size:12.5px;padding:2px 7px;border-radius:99px}
.ppe-ins em.up{background:rgba(52,211,120,.16);color:#34d378}.ppe-ins em.dn{background:rgba(255,46,77,.16);color:#ff5a72}
.ppe-pair{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.ppe-pair small{color:var(--mute)}
.ppe-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;flex:none;box-shadow:0 0 0 1px rgba(255,255,255,.25)}
.ppe-pair .ppe-dot{margin-right:2px}
.ppe-ctl{margin-top:22px;padding:12px 14px;border-radius:20px;display:grid;gap:8px;}
.ppe-ctl>div,.ppe-row{display:flex;align-items:center;gap:10px}
.ppe-ctl>div>span,.ppe-row>span{flex:none;width:76px;font-size:12.5px;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.04em}
.ppe-row{margin:8px 0}
.ppe .chips{flex-wrap:wrap}.ppe .chips button{min-height:34px;font-size:13.5px;display:inline-flex;align-items:center}
.ppe-select{font:inherit;font-size:15px;font-weight:600;color:var(--ink);background:var(--glass);border:1px solid var(--edge);border-radius:12px;padding:8px 12px;min-height:40px;max-width:100%}.ppe-select option{color:#141633;background:#fff}
.ppe-ch{position:relative;margin-top:10px}
.ppe-ch svg{display:block;width:100%;height:auto;overflow:visible;font-family:Inter,system-ui,sans-serif}
.ppe-grid{stroke:var(--edge);stroke-width:1}
.ppe-ax{fill:var(--mute);font-size:10.5px}
.ppe-end{font-size:11px;font-weight:700}
.ppe-band{fill:rgba(255,255,255,.035)}.ppe-band.odd{fill:transparent}
.ppe-bl{fill:var(--mute);font-size:10px;text-anchor:middle;font-weight:600;letter-spacing:.03em;text-transform:uppercase}
.ppe-guide{stroke:var(--ink);stroke-opacity:.35;stroke-dasharray:3 3;opacity:0;pointer-events:none}
.ppe-tip{position:absolute;top:8px;z-index:3;min-width:150px;padding:9px 11px;border-radius:12px;background:rgba(10,12,34,.94);border:1px solid var(--edge);font-size:12.5px;display:grid;gap:3px;pointer-events:none;box-shadow:0 10px 30px -10px #000;color:#f3f4ff}
.ppe-tip[hidden]{display:none}.ppe-tip span{display:flex;align-items:center;gap:6px}.ppe-tip i{width:9px;height:9px;border-radius:50%}.ppe-tip em{font-style:normal;margin-left:auto;font-variant-numeric:tabular-nums;font-weight:700;padding-left:10px}
.ppe-data{margin-top:6px;font-size:13px;color:var(--mute)}.ppe-data summary{cursor:pointer;width:max-content}
.ppe-tw{overflow-x:auto;margin-top:6px;position:relative}.ppe-data:not([open])>.ppe-tw{display:none}.ppe-data,.ppe-sec{max-width:100%;overflow-x:clip}
.ppe table{border-collapse:collapse;font-size:12.5px;font-variant-numeric:tabular-nums}
.ppe-data table th,.ppe-data table td{padding:4px 8px;border-bottom:1px solid var(--edge);text-align:right;white-space:nowrap}.ppe-data table th[scope=row]{text-align:left}
.ppe-stripe{width:100%}.ppe-stripe caption{text-align:left;caption-side:top}
.ppe-stripe th[scope=row]{text-align:left;padding:3px 10px 3px 0;font-weight:600;white-space:nowrap}
.ppe-stripe td{height:26px;min-width:12px;border:1px solid var(--bg)}
.ppe-stripe td.ppe-avg{min-width:44px;white-space:nowrap;text-align:center;font-weight:700;padding:0 6px}
.ppe-stripe .ppe-tl{font-size:10.5px;font-weight:500;color:var(--mute);text-align:left;white-space:nowrap;max-width:14px;overflow:visible}
.ppe-gt th,.ppe-gt td{padding:8px 10px;border:1px solid var(--edge);text-align:center}
.ppe-gt thead th{font-weight:700;vertical-align:bottom}.ppe-gt th small,.ppe-gt td small{display:block;font-size:11px;color:var(--mute);font-weight:500}
.ppe-gt th[scope=row]{text-align:left;white-space:nowrap}.ppe-gt td b{font-size:14px}
.ppe-kl{list-style:none;padding:0;margin:14px 0;display:grid;gap:10px}
.ppe-kl li{padding:14px 16px;border-radius:18px}
.ppe-kl p{margin:6px 0 8px;font-weight:600}
.ppe-kh{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;font-size:13px}.ppe-kh time{font-weight:700}
.ppe-kh .ppe-sub{margin:0;font-size:13px}
.ppe-res{font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px}.ppe-res.ok{background:rgba(52,211,120,.16);color:#34d378}.ppe-res.ko{background:rgba(255,46,77,.16);color:#ff5a72}
.ppe-pds{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.ppe-pd{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:3px 8px;border-radius:99px;border:1px solid var(--edge)}
.ppe-pd i{width:8px;height:8px;border-radius:50%}
.ppe-pd.ppe-P{background:rgba(52,211,120,.14)}.ppe-pd.ppe-C{background:rgba(255,46,77,.14)}.ppe-pd.ppe-A{background:rgba(255,190,60,.14)}.ppe-pd.ppe-E{background:var(--glass)}
.ppe-pd em{font-style:normal;font-weight:500}.ppe-P em{color:#34d378}.ppe-C em{color:#ff5a72}.ppe-A em{color:#e6a92a}.ppe-E em{color:var(--mute)}
.ppe-kl .row a{font-size:13px;color:var(--mute)}
.ppe .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.ppe-how{margin-top:26px}
:where(html.light) .ppe-band{fill:rgba(0,0,0,.04)}
:where(html.light) .ppe-tip{background:rgba(255,255,255,.97);color:#141633}
:where(html.light) .ppe-dot{box-shadow:0 0 0 1px rgba(0,0,0,.2)}
@media(max-width:820px){.ppe-ins{grid-template-columns:1fr}.ppe-ctl{position:static}.ppe-ctl>div,.ppe-row{flex-direction:column;align-items:stretch;gap:4px}.ppe-ctl>div>span,.ppe-row>span{width:auto}}
`;
    document.head.appendChild(s);
  }

  window.PPE = {view, load, get ready() { return !!D; }};
})();
