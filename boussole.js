// Politique+ — Boussole politique (questionnaire de proximité).
// Positions des candidats : 1) citation sourcée du débat du jour (pour/contre), 2) programme résumé (data.js props),
// 3) à défaut, vote réel de son groupe à l'Assemblée (Datan) ou score Leurs Votes. Rien n'est inventé : sans base, « position non référencée ».
(() => {
const D = window.PP; if (!D) return;
const C = Object.fromEntries(D.candidates.map(c => [c.id, c]));
const G = D.groups, GK = Object.keys(G);
const SC = Object.fromEntries(D.scrutins.map(s => [s.id, s]));
const LV = Object.fromEntries((D.lv || []).map(l => [l.id, l]));
const DB = Object.fromEntries(D.debates.map(d => [d.id, d]));
const QT = Object.fromEntries(D.quotes.map(q => [q.id, q]));
const C2G = {}; for (const k in G) if (G[k].cand) C2G[G[k].cand] = k;
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

// x : économie (-1 redistribution / +1 marché) · y : société (-1 progressiste, ouvert / +1 autorité, conservateur)
// d = débat du jour lié · s = scrutins Datan [id, sens] (sens +1 : voter pour = être d'accord) · lv = sujets Leurs Votes [id, sens] · e = programme (props)
const QS = [
 {id:'retraite', th:'Retraites', t:"L'âge légal de départ à la retraite doit être repoussé à 65 ans.", ax:[1,0], d:'retraites65'},
 {id:'dette', th:'Dette publique', t:"Réduire la dette doit être la priorité absolue du prochain quinquennat, quitte à baisser des dépenses.", ax:[1,0], d:'dette'},
 {id:'35h', th:'Travail', t:"Il faut sortir des 35 heures et laisser chaque entreprise fixer le temps de travail.", ax:[1,0], d:'35heures', e:{philippe:1}},
 {id:'secu', th:'Santé', t:"Chacun devrait pouvoir s'assurer auprès d'un assureur privé plutôt qu'à la Sécurité sociale.", ax:[1,0], d:'secuprive'},
 {id:'prix', th:"Pouvoir d'achat", t:"L'État doit bloquer les prix de l'énergie et des produits de première nécessité.", ax:[-1,0], d:'blocageprix', s:[['v1020',1]], lv:[['pouvoir',1]]},
 {id:'zucman', th:'Fiscalité', t:"Il faut un impôt minimum de 2 % sur les patrimoines de plus de 100 millions d'euros.", ax:[-1,0], s:[['v3300',1],['v881',1]], lv:[['taxation',1]]},
 {id:'heritage', th:'Fiscalité', t:"Il faut taxer davantage les très gros héritages.", ax:[-1,0], d:'heritages', lv:[['taxation',1]]},
 {id:'dividendes', th:'Fiscalité', t:"Il faut supprimer l'abattement fiscal dont bénéficient les dividendes.", ax:[-1,0], s:[['v50',1]]},
 {id:'soignants', th:'Santé', t:"La loi doit imposer un nombre minimum de soignants par patient à l'hôpital.", ax:[-.6,0], s:[['v600',1]]},
 {id:'etudiants', th:'Jeunesse', t:"Le repas à 1 euro doit être ouvert à tous les étudiants, boursiers ou non.", ax:[-.6,0], s:[['v606',1]]},
 {id:'fossiles', th:'Écologie', t:"Il faut accélérer la sortie des énergies fossiles, quitte à imposer des contraintes.", ax:[-.5,-.5], d:'fossiles', lv:[['energie',1],['climat',1]]},
 {id:'nucleaire', th:'Énergie', t:"La France doit construire une nouvelle génération de réacteurs nucléaires.", ax:[.4,.2], d:'nucleaire', e:{philippe:2, attal:2, retailleau:2, lisnard:2, glucksmann:1, melenchon:-2}},
 {id:'zfe', th:'Écologie', t:"Il faut supprimer les zones à faibles émissions (ZFE) qui limitent les vieilles voitures en ville.", ax:[.3,.3], s:[['v2190',1]], lv:[['voitures',-1]]},
 {id:'pesticides', th:'Agriculture', t:"Il faut réautoriser certains pesticides interdits, comme l'acétamipride, pour soutenir les agriculteurs.", ax:[.5,.3], s:[['v8427',1],['v2957',1]], lv:[['sante',-1]]},
 {id:'immig', th:'Immigration', t:"Il faut un référendum pour réduire fortement l'immigration.", ax:[0,1], d:'referendumimmig', s:[['v3260',1],['v697',1]]},
 {id:'voile', th:'Laïcité', t:"Le voile doit être interdit dans tout l'espace public.", ax:[0,1], d:'voile'},
 {id:'majorite', th:'Justice', t:"La majorité pénale doit être abaissée à 15 ans.", ax:[0,1], d:'majoritepenale'},
 {id:'police', th:'Sécurité', t:"Policiers et gendarmes doivent bénéficier d'une présomption de légitime défense.", ax:[0,1], s:[['v7987',1]]},
 {id:'allocs', th:'Sécurité', t:"On doit pouvoir suspendre les allocations familiales des parents de dealers.", ax:[.3,.8], s:[['v1110',1],['v5868',1]]},
 {id:'messageries', th:'Libertés', t:"Les enquêteurs doivent pouvoir accéder aux messageries chiffrées (WhatsApp, Signal…).", ax:[0,.7], s:[['v1102',1]], lv:[['viepriv',-1]]},
 {id:'finvie', th:'Fin de vie', t:"Il faut créer un droit à l'aide à mourir, strictement encadré.", ax:[0,-1], s:[['v8280',1],['v2107',1]]},
 {id:'consent', th:'Droits des femmes', t:"La définition pénale du viol doit reposer sur l'absence de consentement.", ax:[0,-.7], s:[['v1202',1]], lv:[['femmes',1]]},
 {id:'ukraine', th:'International', t:"La France doit renforcer son soutien militaire à l'Ukraine.", ax:[0,-.3], d:'ukraine', s:[['v988',1]]},
 {id:'europe', th:'Europe', t:"La France doit pousser vers une Europe plus intégrée, voire fédérale.", ax:[0,-.8], d:'europe', s:[['v977',1]]},
 {id:'ric', th:'Institutions', t:"Il faut un référendum d'initiative citoyenne permettant notamment de révoquer les élus.", ax:[-.2,0], d:'ric'},
 {id:'ecole', th:'École', t:"L'école doit devenir plus sélective, avec des examens plus exigeants.", ax:[.3,.6], d:'ecoleexigence'}
];
const N = QS.length;
const SCALE = [[2,"Tout à fait d'accord",'#34d378'],[1,"Plutôt d'accord",'#9be07a'],[0,'Partagé','#a3a8cc'],[-1,"Plutôt pas d'accord",'#ff9a6b'],[-2,"Pas du tout d'accord",'#ff4d6a']];
const lab = v => (SCALE.find(x => x[0] === v) || [0, '–'])[1];
const colv = v => v == null ? '#5b5f80' : (SCALE.find(x => x[0] === Math.round(v)) || SCALE[2])[2];

// ---------- positions ----------
const clamp = v => Math.max(-2, Math.min(2, v));
function grpPos(q, g) {
  const src = [];
  (q.s || []).forEach(([id, sg]) => { const sc = SC[id], x = sc && sc.g[g]; if (!x) return; const n = x[1] + x[2] + x[3]; if (!n) return; src.push({v: sg * 2 * (x[1] - x[3]) / n, k: 'sc', sc, x}); });
  (q.lv || []).forEach(([id, sg]) => { const l = LV[id], x = l && l.v[g]; if (!x) return; src.push({v: clamp(sg * (x[0] - 50) / 25), k: 'lv', l, x}); });
  if (!src.length) return null;
  return {v: src.reduce((a, b) => a + b.v, 0) / src.length, src};
}
function candPos(q, cid) {
  if (q.d) { const d = DB[q.d]; const vo = d && d.voices.find(x => x[0] === cid && x[2] !== 'autre'); if (vo) return {v: vo[2] === 'pour' ? 2 : -2, k: 'quote', d, qt: QT[vo[1]]}; }
  if (q.e && q.e[cid] != null) { const p = D.props.find(p => p.c === cid && p.theme === q.th) || D.props.find(p => p.c === cid && q.th === 'Énergie' && p.theme === 'Énergie'); return {v: q.e[cid], k: 'prog', p}; }
  const g = C2G[cid]; if (g) { const gp = grpPos(q, g); if (gp) return {v: gp.v, k: 'grp', g, src: gp.src}; }
  if (q.d) { const d = DB[q.d]; const vo = d && d.voices.find(x => x[0] === cid); if (vo) return {v: null, k: 'autre', d, qt: QT[vo[1]]}; }
  return null;
}
const CP = {}, GP = {};
QS.forEach(q => { CP[q.id] = {}; GP[q.id] = {}; D.candidates.forEach(c => CP[q.id][c.id] = candPos(q, c.id)); GK.forEach(g => GP[q.id][g] = grpPos(q, g)); });

// ---------- état ----------
const LSK = 'politiqueplus.boussole.v1';
let st = {a: {}, w: {}, i: 0, mode: 'intro', tab: 'rang', cmp: null, grp: false};
try { Object.assign(st, JSON.parse(localStorage.getItem(LSK) || '{}')); } catch (e) {}
if (st.mode === 'q' && !Object.keys(st.a).length) st.mode = 'intro';
const save = () => { try { localStorage.setItem(LSK, JSON.stringify({a: st.a, w: st.w, i: st.i, mode: st.mode === 'q' ? 'q' : st.mode, tab: st.tab})); } catch (e) {} };
const ls = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };

// réponses déjà données ailleurs dans l'app : débat du jour et scrutins
function fromDaily() {
  const mine = ls('politiqueplus.votes.v1'), myS = ls('politiqueplus.scrutins.v1'), out = {};
  QS.forEach(q => {
    if (q.d && (mine[q.d] === 'pour' || mine[q.d] === 'contre')) { out[q.id] = {v: mine[q.d] === 'pour' ? 2 : -2, from: 'le débat du jour'}; return; }
    const hit = (q.s || []).find(([id]) => myS[id] === 'P' || myS[id] === 'C');
    if (hit) out[q.id] = {v: (myS[hit[0]] === 'P' ? 2 : -2) * hit[1], from: 'votre vote sur le scrutin « ' + SC[hit[0]].title + ' »'};
  });
  return out;
}

// ---------- calculs ----------
const agree = (u, c) => 1 - Math.abs(u - c) / 4;
function score(ans, w, getPos) {
  let s = 0, t = 0, n = 0;
  QS.forEach(q => { const u = ans[q.id]; if (u == null) return; const p = getPos(q); if (!p || p.v == null) return; const k = w[q.id] ? 2 : 1; s += k * agree(u, p.v); t += k; n++; });
  return t ? {pct: Math.round(100 * s / t), n} : {pct: null, n: 0};
}
function coords(get) {
  let x = 0, xw = 0, y = 0, yw = 0;
  QS.forEach(q => { const v = get(q); if (v == null) return; x += v * q.ax[0]; xw += 2 * Math.abs(q.ax[0]); y += v * q.ax[1]; yw += 2 * Math.abs(q.ax[1]); });
  return xw && yw ? [x / xw, y / yw] : null;
}
function results(ans, w) {
  const cands = D.candidates.map(c => ({c, ...score(ans, w, q => CP[q.id][c.id]), xy: coords(q => CP[q.id][c.id]?.v)})).sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1));
  const groups = GK.map(g => ({g, ...score(ans, w, q => GP[q.id][g]), xy: coords(q => GP[q.id][g]?.v)})).sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1));
  return {cands, groups, me: coords(q => ans[q.id])};
}

// ---------- partage ----------
const enc = (a, w) => 'r1' + QS.map(q => a[q.id] == null ? '-' : (w[q.id] ? 'ABCDE' : 'abcde')[2 - a[q.id]]).join('');
function dec(code) {
  if (!code || !code.startsWith('r1')) return null; const s = code.slice(2), a = {}, w = {};
  QS.forEach((q, i) => { const ch = s[i]; if (!ch || ch === '-') return; const k = 'abcde'.indexOf(ch.toLowerCase()); if (k < 0) return; a[q.id] = 2 - k; if (ch !== ch.toLowerCase()) w[q.id] = 1; });
  return Object.keys(a).length ? {a, w} : null;
}

// ---------- styles ----------
const css = `
.bx{--ok:#34d378;--ko:#ff4d6a}
.bx .bhero{padding:34px clamp(20px,4vw,48px);border-radius:30px;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:30px;align-items:center}
.bx .bhero h2{font-size:clamp(34px,5vw,58px)}.bx .bhero p{color:#d9dcf5;font-size:17px;margin:14px 0 0;max-width:52ch}
.bx .bfeat{display:grid;gap:10px;margin:0;padding:0;list-style:none}.bx .bfeat li{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:18px;background:rgba(255,255,255,.04);font-size:14.5px;color:#d9dcf5}.bx .bfeat b{color:#fff;display:block;font-size:15px}
.bx .bfeat i{font-style:normal;flex:none;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.08);font-size:15px}
.bx .bq{max-width:780px;margin:0 auto;padding:clamp(22px,4vw,42px);border-radius:30px}
.bx .bprog{display:flex;align-items:center;gap:12px;font-size:13px;color:var(--mute);margin-bottom:24px}.bx .bprog .bt{flex:1;height:6px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden}.bx .bprog .bt i{display:block;height:100%;background:linear-gradient(90deg,#2f5bff,#ff2e4d);border-radius:9px;transition:width .5s var(--ease)}
.bx .bth{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin-bottom:10px}
.bx .bq h3{font-size:clamp(24px,3.4vw,36px);line-height:1.12;min-height:2.3em}
.bx .bopts{display:grid;gap:8px;margin:26px 0 18px}
.bx .bopts button{display:flex;align-items:center;gap:14px;min-height:54px;padding:0 18px;border-radius:18px;background:rgba(255,255,255,.045);border:1px solid var(--edge);font-weight:600;font-size:16px;text-align:left;transition:transform .15s var(--ease),background .2s,border-color .2s}
.bx .bopts button:hover{background:rgba(255,255,255,.09);transform:translateX(3px)}
.bx .bopts button i{flex:none;width:14px;height:14px;border-radius:50%;background:var(--k);box-shadow:0 0 12px var(--k)}
.bx .bopts button kbd{margin-left:auto;font:600 11px Inter,sans-serif;color:var(--mute);border:1px solid var(--edge);border-radius:6px;padding:1px 6px}
.bx .bopts button[aria-pressed=true]{background:color-mix(in srgb,var(--k) 22%,transparent);border-color:var(--k)}
.bx .bimp{display:flex;align-items:center;gap:10px;font-size:14.5px;cursor:pointer;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.04);width:fit-content}
.bx .bimp input{width:18px;height:18px;accent-color:#ffcf4a}
.bx .bpre{font-size:13px;color:#ffd47a;margin-top:12px}
.bx .bnav{display:flex;justify-content:space-between;gap:10px;margin-top:22px;flex-wrap:wrap}
.bx .btabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 18px}
.bx .btabs button{min-height:40px;padding:0 16px;border-radius:99px;background:var(--glass);border:1px solid var(--edge);font-size:14px;font-weight:600;color:var(--mute)}
.bx .btabs button[aria-selected=true]{background:#f3f4ff;color:#05071a}
.bx .bpod{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:14px}
.bx .bpod>div{padding:20px;border-radius:24px;display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.bx .bpod .n{font:900 46px/1 Archivo,sans-serif;font-variant-numeric:tabular-nums}.bx .bpod .n small{font-size:20px;color:var(--mute)}
.bx .bpod .rk{font-size:12px;color:var(--mute);text-transform:uppercase;letter-spacing:.08em;font-weight:700}
.bx .bpod>div:first-child{background:linear-gradient(140deg,color-mix(in srgb,var(--c) 38%,transparent),rgba(255,255,255,.03));border-color:color-mix(in srgb,var(--c) 70%,transparent)}
.bx .brow{display:grid;grid-template-columns:200px minmax(0,1fr) 64px 92px;gap:14px;align-items:center;padding:12px 16px;border-radius:18px;margin-bottom:8px}
.bx .brow .tk{height:10px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden}.bx .brow .tk i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--c),color-mix(in srgb,var(--c) 50%,#fff))}
.bx .brow b.pc{font:800 20px Archivo,sans-serif;text-align:right;font-variant-numeric:tabular-nums}.bx .brow small{color:var(--mute);font-size:12px;text-align:right}
.bx .gsw{display:inline-block;width:12px;height:12px;border-radius:4px;background:var(--c);margin-right:8px;vertical-align:-1px}
.bx .bmap{padding:16px;border-radius:26px}.bx .bmap svg{width:100%;max-width:760px;margin:0 auto;height:auto;display:block}.bx.noan{animation:none}
.bx .bmap text{font-family:Inter,sans-serif}
.bx .bqi{border-radius:20px;margin-bottom:10px;padding:0}.bx .bqi summary{list-style:none;cursor:pointer;padding:14px 18px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 14px;align-items:center}.bx .bqi summary::-webkit-details-marker{display:none}
.bx .bqi summary b{font-size:15.5px}.bx .bqi summary .th{font-size:11.5px;color:var(--mute);text-transform:uppercase;letter-spacing:.07em;font-weight:700;grid-column:1}
.bx .bqi .ag{grid-row:1/3;grid-column:2;font:800 13px Inter,sans-serif;padding:5px 10px;border-radius:99px;white-space:nowrap}
.bx .scl{position:relative;height:46px;margin:6px 18px 4px}.bx .scl:before{content:"";position:absolute;left:0;right:0;top:22px;height:4px;border-radius:4px;background:linear-gradient(90deg,#ff4d6a,#a3a8cc 50%,#34d378)}
.bx .scl .av{position:absolute;top:8px;width:30px;height:30px;font-size:10px;transform:translateX(-50%)}
.bx .scl .me{position:absolute;top:2px;transform:translateX(-50%);width:42px;height:42px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 22px #fff8;display:grid;place-items:center;font:800 11px Inter,sans-serif;background:#05071a;z-index:3}
.bx .sclab{display:flex;justify-content:space-between;font-size:11.5px;color:var(--mute);margin:0 4px 10px}
.bx .bqb{padding:0 18px 16px}.bx .bqb ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:8px}
.bx .bqb li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start;font-size:13.5px;color:#d9dcf5}.bx .bqb li .av{width:28px;height:28px;font-size:9.5px}
.bx .bqb li q{font-style:italic}.bx .bqb li em{font-style:normal;color:var(--mute);font-size:12px;display:block;margin-top:2px}
.bx .bqb li a{color:#9fb4ff}
.bx .tag{display:inline-block;font-size:11px;font-weight:700;padding:1px 8px;border-radius:99px;margin-right:6px;background:rgba(255,255,255,.08)}
.bx .bnote{font-size:13px;color:var(--mute);margin-top:14px;line-height:1.55}
.bx .cpk{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}.bx .cpk button{display:flex;align-items:center;gap:6px;padding:4px 12px 4px 4px;border-radius:99px;background:var(--glass);border:1px solid var(--edge);font-size:13.5px;font-weight:600}.bx .cpk button .av{width:26px;height:26px;font-size:9px}
.bx .cpk button[aria-pressed=true]{background:#f3f4ff;color:#05071a}
.bx .bsum{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}.bx .bsum>div{padding:14px 16px;border-radius:20px}.bx .bsum b{display:block;font:900 28px/1 Archivo,sans-serif}.bx .bsum span{font-size:13px;color:var(--mute)}
.bx .shared{padding:14px 18px;border-radius:20px;margin-bottom:16px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:linear-gradient(90deg,rgba(47,91,255,.25),rgba(255,46,77,.18))}
@media(max-width:560px){.bx .bsum{grid-template-columns:1fr}.bx .bsum>div{display:flex;align-items:baseline;gap:10px}}
@media(max-width:820px){.bx .bhero{grid-template-columns:1fr}.bx .bpod{grid-template-columns:1fr}.bx .bpod>div:not(:first-child){flex-direction:row;align-items:center;padding:12px 16px}.bx .bpod>div:not(:first-child) .n{font-size:26px;margin-left:auto}.bx .brow{grid-template-columns:120px minmax(0,1fr) 50px;gap:10px;padding:10px 12px}.bx .brow small{display:none}.bx .bsum b{font-size:22px}}
`;
const sty = document.createElement('style'); sty.textContent = css; document.head.appendChild(sty);

// ---------- rendu ----------
const av = (c, sz) => `<span class="av${c.ini.length > 2 ? ' s3' : ''}" style="--c:${c.color}${sz ? `;width:${sz}px;height:${sz}px` : ''}" aria-hidden="true">${esc(c.ini)}</span>`;
const answered = a => QS.filter(q => a[q.id] != null).length;
const setAura = () => { const r = document.documentElement.style; r.setProperty('--a1', '#2f5bff'); r.setProperty('--a2', '#ff2e4d'); r.setProperty('--a3', '#e0a400'); };

function vIntro() {
  const pre = fromDaily(), np = Object.keys(pre).length, na = answered(st.a);
  return `<section class="glass bhero">
    <div><span class="bth">Boussole présidentielle 2027</span><h2>Quel candidat vous ressemble vraiment&nbsp;?</h2>
    <p>${N} affirmations, de la retraite à l'Europe. Dites si vous êtes d'accord, nuancez, marquez ce qui compte le plus pour vous. On croise vos réponses avec ce que les sept candidats ont dit et avec la manière dont leurs députés ont réellement voté.</p>
    <div class="row" style="margin-top:22px">${na ? `<button class="btn solid" data-bx="resume">Reprendre (${na}/${N})</button><button class="btn" data-bx="res">Voir mes résultats</button><button class="btn" data-bx="reset">Recommencer</button>` : `<button class="btn solid" data-bx="start">Commencer · 4 min</button>`}</div>
    ${np && !na ? `<p class="bpre">${np} réponse${np > 1 ? 's' : ''} seront pré-remplie${np > 1 ? 's' : ''} à partir de vos votes du jour. Vous pourrez les modifier.</p>` : ''}</div>
    <ul class="bfeat">
      <li><i>❝</i><div><b>Ce qu'ils disent</b>Citations sourcées des débats du jour et propositions de programme.</div></li>
      <li><i>🏛</i><div><b>Ce que leurs députés votent</b>${D.scrutins.length} scrutins de l'Assemblée (Datan) et ${(D.lv || []).length} thèmes Leurs Votes.</div></li>
      <li><i>◎</i><div><b>Une carte et un classement</b>Votre position sur deux axes, le détail question par question, un lien à partager.</div></li>
    </ul></section>`;
}

function vQuiz() {
  const i = Math.max(0, Math.min(N - 1, st.i)), q = QS[i], u = st.a[q.id], pre = st.pre?.[q.id];
  return `<section class="glass bq" aria-live="polite">
    <div class="bprog"><span>${i + 1} / ${N}</span><div class="bt"><i style="width:${Math.round(100 * answered(st.a) / N)}%"></i></div><span>${answered(st.a)} réponse${answered(st.a) > 1 ? 's' : ''}</span></div>
    <span class="bth">${esc(q.th)}</span><h3 id="bqh" tabindex="-1">${esc(q.t)}</h3>
    <div class="bopts" role="group" aria-labelledby="bqh">${SCALE.map(([v, l, k], j) => `<button data-bx="ans" data-v="${v}" style="--k:${k}" aria-pressed="${u === v}"><i></i>${l}<kbd>${j + 1}</kbd></button>`).join('')}</div>
    <label class="bimp"><input type="checkbox" data-bx="imp" ${st.w[q.id] ? 'checked' : ''}> Ce sujet compte double pour moi</label>
    ${pre && u === pre.v ? `<p class="bpre">Pré-rempli d'après ${esc(pre.from)}.</p>` : ''}
    <div class="bnav"><button class="btn" data-bx="prev" ${i ? '' : 'disabled style="opacity:.4"'}>← Précédente</button><div class="row"><button class="btn" data-bx="skip">Passer</button>${answered(st.a) >= 5 ? `<button class="btn solid" data-bx="res">Résultats</button>` : ''}</div></div>
    <p class="bnote" style="text-align:center">Clavier : <kbd>1</kbd>–<kbd>5</kbd> pour répondre, <kbd>I</kbd> important, <kbd>←</kbd> revenir.</p>
  </section>`;
}

function mapSvg(R, opts) {
  const W = 640, H = 520, P = 50, sx = x => P + (x + 1) / 2 * (W - 2 * P), sy = y => H - P - (y + 1) / 2 * (H - 2 * P);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Carte politique : votre position et celle des candidats sur deux axes">
  <defs><radialGradient id="bxg"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <rect x="${P}" y="${P}" width="${W - 2 * P}" height="${H - 2 * P}" rx="18" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.1)"/>
  <rect x="${P}" y="${P}" width="${(W - 2 * P) / 2}" height="${(H - 2 * P) / 2}" rx="18" fill="rgba(255,46,77,.05)"/><rect x="${W / 2}" y="${P}" width="${(W - 2 * P) / 2}" height="${(H - 2 * P) / 2}" rx="18" fill="rgba(47,91,255,.06)"/>
  <rect x="${P}" y="${H / 2}" width="${(W - 2 * P) / 2}" height="${(H - 2 * P) / 2}" rx="18" fill="rgba(52,211,120,.05)"/><rect x="${W / 2}" y="${H / 2}" width="${(W - 2 * P) / 2}" height="${(H - 2 * P) / 2}" rx="18" fill="rgba(224,164,0,.05)"/>
  <line x1="${W / 2}" y1="${P}" x2="${W / 2}" y2="${H - P}" stroke="rgba(255,255,255,.18)" stroke-dasharray="4 5"/><line x1="${P}" y1="${H / 2}" x2="${W - P}" y2="${H / 2}" stroke="rgba(255,255,255,.18)" stroke-dasharray="4 5"/>
  <g fill="#a3a8cc" font-size="12.5" font-weight="600"><text x="${P}" y="${H / 2 - 8}">◀ Redistribution</text><text x="${W - P}" y="${H / 2 - 8}" text-anchor="end">Libéralisme ▶</text>
  <text x="${W / 2 + 8}" y="${P + 18}">▲ Autorité, tradition</text><text x="${W / 2 + 8}" y="${H - P - 8}">▼ Progressisme, ouverture</text></g>`;
  if (opts.groups) R.groups.forEach(g => { if (!g.xy) return; const x = sx(g.xy[0]), y = sy(g.xy[1]); s += `<g opacity=".8"><rect x="${x - 6}" y="${y - 6}" width="12" height="12" rx="3" transform="rotate(45 ${x} ${y})" fill="${G[g.g].color}" stroke="#05071a"/><text x="${x + 10}" y="${y + 4}" font-size="10.5" fill="#cfd2ee">${esc(g.g)}</text></g>`; });
  if (R.me && R.cands[0]?.xy) { const t = R.cands[0].xy; s += `<line x1="${sx(R.me[0])}" y1="${sy(R.me[1])}" x2="${sx(t[0])}" y2="${sy(t[1])}" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 4"/>`; }
  R.cands.forEach(r => { if (!r.xy) return; const x = sx(r.xy[0]), y = sy(r.xy[1]); s += `<g><circle cx="${x}" cy="${y}" r="17" fill="${r.c.color}" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">${esc(r.c.ini)}</text><text x="${x}" y="${y + 31}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#f3f4ff">${esc(r.c.short)}</text></g>`; });
  if (R.me) { const x = sx(R.me[0]), y = sy(R.me[1]); s += `<circle cx="${x}" cy="${y}" r="34" fill="url(#bxg)"/><circle cx="${x}" cy="${y}" r="13" fill="#fff"/><circle cx="${x}" cy="${y}" r="5" fill="#05071a"/><text x="${x}" y="${y - 20}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${opts.who || 'Vous'}</text>`; }
  return s + '</svg>';
}

function basis(q, c, p) {
  if (!p) return `<em>Position non référencée sur ce sujet.</em>`;
  if (p.k === 'quote') { const s = D.src[p.qt?.s] || {}; return `<span class="tag" style="background:${colv(p.v)}33">${p.v > 0 ? "D'accord" : "Pas d'accord"}</span>${p.qt ? `<q>${esc(p.qt.t.length > 220 ? p.qt.t.slice(0, 217) + '…' : p.qt.t)}</q>` : ''}<em>Citation · ${esc(s.m || '')}${s.d ? ' · ' + esc(s.d) : ''}${s.u ? ` · <a href="${esc(s.u)}" target="_blank" rel="noopener">source ↗</a>` : ''}</em>`; }
  if (p.k === 'prog') { const s = p.p && D.src[p.p.s] || {}; return `<span class="tag" style="background:${colv(p.v)}33">${lab(p.v)}</span>${p.p ? esc(p.p.t) : ''}<em>Programme, résumé éditorial${s.u ? ` · <a href="${esc(s.u)}" target="_blank" rel="noopener">source ↗</a>` : ''}</em>`; }
  if (p.k === 'autre') { const s = D.src[p.qt?.s] || {}; return `<span class="tag">Autre piste</span>${p.qt ? `<q>${esc(p.qt.t.length > 220 ? p.qt.t.slice(0, 217) + '…' : p.qt.t)}</q>` : ''}<em>Ni pour ni contre : non compté dans le score${s.u ? ` · <a href="${esc(s.u)}" target="_blank" rel="noopener">source ↗</a>` : ''}</em>`; }
  const d = p.src.map(x => x.k === 'sc' ? `« ${esc(x.sc.title)} » : ${x.x[1]} pour, ${x.x[2]} abst., ${x.x[3]} contre (<a href="${esc(x.sc.u)}" target="_blank" rel="noopener">Datan ↗</a>)` : `Leurs Votes « ${esc(x.l.t)} » : ${x.x[0]} % de votes favorables (<a href="${esc(x.l.u)}" target="_blank" rel="noopener">source ↗</a>)`).join(' · ');
  return `<span class="tag" style="background:${colv(p.v)}33">≈ ${lab(Math.round(p.v))}</span>Déduit du vote de son groupe (${esc(p.g)}) : ${d}`;
}

function vDetail(ans, w, R) {
  const cid = st.cmp && C[st.cmp] ? st.cmp : R.cands[0].c.id, c = C[cid];
  const items = QS.filter(q => ans[q.id] != null).map(q => {
    const u = ans[q.id], p = CP[q.id][cid], a = p && p.v != null ? agree(u, p.v) : null;
    const tag = a == null ? ['–', 'rgba(255,255,255,.08)', '#a3a8cc'] : a >= .75 ? ['Accord', 'rgba(52,211,120,.18)', '#7ff0ac'] : a >= .5 ? ['Proche', 'rgba(163,168,204,.15)', '#d9dcf5'] : ['Désaccord', 'rgba(255,77,106,.18)', '#ff9aab'];
    const pos = v => `${(v + 2) / 4 * 100}%`;
    return `<details class="glass bqi"><summary><span class="th">${esc(q.th)}${w[q.id] ? ' · compte double' : ''}</span><b>${esc(q.t)}</b><span class="ag" style="background:${tag[1]};color:${tag[2]}">${tag[0]}</span></summary>
      <div class="bqb"><div class="scl">${D.candidates.map(k => { const pp = CP[q.id][k.id]; return pp && pp.v != null ? `<span class="av" style="--c:${k.color};left:${pos(pp.v)};opacity:${k.id === cid ? 1 : .45};z-index:${k.id === cid ? 2 : 1}" title="${esc(k.short)}">${esc(k.ini)}</span>` : ''; }).join('')}<span class="me" style="left:${pos(u)}">Vous</span></div>
      <div class="sclab"><span>Pas du tout d'accord</span><span>Tout à fait d'accord</span></div>
      <p style="margin:0;font-size:13.5px">Votre réponse : <b>${lab(u)}</b></p>
      <ul>${D.candidates.map(k => `<li>${av(k)}<div><b>${esc(k.short)}</b> ${basis(q, k, CP[q.id][k.id])}</div></li>`).join('')}</ul></div></details>`;
  }).join('');
  return `<div class="cpk" role="group" aria-label="Comparer avec">${R.cands.map(r => `<button data-bx="cmp" data-c="${r.c.id}" aria-pressed="${r.c.id === cid}">${av(r.c)}${esc(r.c.short)}</button>`).join('')}</div>
    <p class="bnote" style="margin:0 0 12px">Comparaison avec <b style="color:#fff">${esc(c.short)}</b>. Ouvrez une question pour voir la base de chaque position.</p>${items}`;
}

function vResults(ans, w, shared) {
  const R = results(ans, w), top = R.cands.filter(r => r.pct != null), na = answered(ans);
  if (!top.length) return `<div class="glass empty">Pas assez de réponses pour calculer une proximité. <button class="btn solid" data-bx="resume">Continuer le questionnaire</button></div>`;
  const quad = R.me ? (R.me[0] < -0.15 ? 'redistribution' : R.me[0] > 0.15 ? 'libéralisme économique' : 'centre économique') + ', ' + (R.me[1] > 0.15 ? 'autorité et tradition' : R.me[1] < -0.15 ? 'progressisme et ouverture' : 'centre sur les questions de société') : '';
  const tab = st.tab;
  const body = tab === 'carte' ? `<div class="glass bmap">${mapSvg(R, {groups: st.grp, who: shared ? 'Profil partagé' : 'Vous'})}</div>
      <div class="row" style="margin-top:10px"><label class="bimp"><input type="checkbox" data-bx="grp" ${st.grp ? 'checked' : ''}> Afficher les groupes de l'Assemblée</label></div>
      <p class="bnote">Position calculée : chaque affirmation pèse sur l'axe économique et/ou l'axe de société. Les candidats sont placés à partir de leurs positions référencées, les groupes à partir de leurs votes réels. Une carte à deux axes simplifie forcément.</p>`
    : tab === 'groupes' ? `<p class="bnote" style="margin:0 0 12px">Proximité entre vos réponses et les votes réels des groupes à l'Assemblée nationale (scrutins Datan et scores Leurs Votes), sur les questions liées à des votes.</p>${R.groups.filter(g => g.pct != null).map(g => `<div class="glass brow" style="--c:${G[g.g].color}"><b><span class="gsw"></span>${esc(g.g)}</b><div class="tk"><i style="width:${g.pct}%"></i></div><b class="pc">${g.pct} %</b><small>${g.n} question${g.n > 1 ? 's' : ''}</small></div>`).join('')}<p class="bnote">${GK.map(g => `<b>${g}</b> ${esc(G[g].name)}`).join(' · ')}</p>`
    : tab === 'detail' ? vDetail(ans, w, R)
    : `<div class="bpod">${top.slice(0, 3).map((r, i) => `<div class="glass" style="--c:${r.c.color}"><span class="rk">${['1er', '2e', '3e'][i]}</span><div class="row" style="flex-wrap:nowrap">${av(r.c, i ? 0 : 52)}<div><b style="font-size:${i ? 16 : 20}px">${esc(r.c.name)}</b><div style="font-size:12.5px;color:var(--mute)">${esc(r.c.party)}</div></div></div><span class="n">${r.pct}<small> %</small></span></div>`).join('')}</div>
      ${R.cands.map(r => `<div class="glass brow" style="--c:${r.c.color}"><div class="row" style="flex-wrap:nowrap">${av(r.c)}<b>${esc(r.c.short)}</b></div><div class="tk"><i style="width:${r.pct ?? 0}%"></i></div><b class="pc">${r.pct == null ? '–' : r.pct + ' %'}</b><small>sur ${r.n} question${r.n > 1 ? 's' : ''}</small></div>`).join('')}
      <p class="bnote">Le pourcentage mesure l'écart entre vos réponses nuancées et la position de chaque candidat, question par question (les sujets marqués « compte double » pèsent deux fois plus). Le nombre de questions varie : David Lisnard n'a pas de groupe à l'Assemblée, ses positions ne viennent que de ses déclarations et de son programme. C'est un outil de réflexion, pas une consigne de vote.</p>`;
  return `${shared ? `<div class="shared"><span><b>Boussole partagée</b> · ${na} réponses. Et vous, où vous situez-vous&nbsp;?</span><button class="btn solid" data-bx="mine">Faire mon test</button></div>` : ''}
    <div class="bsum"><div class="glass"><b>${esc(top[0].c.short)}</b><span>le plus proche (${top[0].pct} %)</span></div><div class="glass"><b>${R.groups[0]?.pct != null ? esc(R.groups[0].g) : '–'}</b><span>groupe de députés le plus proche</span></div><div class="glass"><b>${na}/${N}</b><span>${esc(quad) || 'réponses'}</span></div></div>
    <div class="btabs" role="tablist">${[['rang', 'Classement'], ['carte', 'Carte'], ['groupes', "À l'Assemblée"], ['detail', 'Question par question']].map(([k, l]) => `<button role="tab" data-bx="tab" data-t="${k}" aria-selected="${tab === k}">${l}</button>`).join('')}</div>
    ${body}
    ${shared ? '' : `<div class="row" style="margin-top:20px"><button class="btn solid" data-bx="share">Partager mon résultat</button><button class="btn" data-bx="resume">Modifier mes réponses</button><button class="btn" data-bx="reset">Recommencer</button></div>`}`;
}

function view(h, quiet) {
  setAura();
  const code = (h || '').startsWith('boussole-') ? h.slice(9) : null, sh = code && dec(code);
  let inner;
  if (sh) inner = vResults(sh.a, sh.w, true);
  else if (st.mode === 'q') inner = vQuiz();
  else if (st.mode === 'res' && answered(st.a)) inner = vResults(st.a, st.w, false);
  else inner = vIntro();
  return `<div class="view bx${quiet ? ' noan' : ''}"><section>${st.mode === 'intro' && !sh ? '' : `<div class="sh"><div><h2>Ma boussole</h2><p>${st.mode === 'q' && !sh ? 'Répondez avec nuance. Vous pouvez passer une question.' : 'Votre proximité avec les candidats et les groupes de députés.'}</p></div></div>`}${inner}</section></div>`;
}

// ---------- interactions ----------
const app = () => document.getElementById('app');
function rr(focus) { const a = app(); if (!a || !location.hash.startsWith('#boussole')) return; a.innerHTML = view(location.hash.slice(1), true); if (focus) { const f = document.getElementById(focus); f && f.focus({preventScroll: true}); } }
function toast(m) { const t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2000); }
function next() { if (st.i + 1 >= N) { st.mode = 'res'; st.tab = 'rang'; save(); rr(); return scrollTo(0, 0); } st.i++; save(); rr('bqh'); }
function prefill() { const pre = fromDaily(); st.pre = pre; for (const k in pre) if (st.a[k] == null) st.a[k] = pre[k].v; }
function begin(i) { prefill(); st.mode = 'q'; st.i = i ?? 0; save(); if (location.hash !== '#boussole') history.replaceState(null, '', '#boussole'); rr('bqh'); scrollTo(0, 0); }

document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-bx]'); if (!b || !b.closest('.bx')) return;
  const k = b.dataset.bx, q = QS[st.i];
  if (k === 'imp' || k === 'grp') return; // géré par change
  if (k === 'start') return begin(0);
  if (k === 'resume') { const miss = QS.findIndex(x => st.a[x.id] == null); return begin(miss >= 0 ? miss : 0); }
  if (k === 'mine') { history.replaceState(null, '', '#boussole'); st.mode = answered(st.a) ? 'res' : 'intro'; rr(); return scrollTo(0, 0); }
  if (k === 'reset') { st.a = {}; st.w = {}; st.i = 0; st.pre = {}; st.mode = 'intro'; save(); rr(); return scrollTo(0, 0); }
  if (k === 'res') { st.mode = 'res'; st.tab = 'rang'; save(); rr(); return scrollTo(0, 0); }
  if (k === 'ans') { st.a[q.id] = +b.dataset.v; if (st.pre) delete st.pre[q.id]; save(); rr(); return setTimeout(next, 160); }
  if (k === 'skip') { delete st.a[q.id]; save(); return next(); }
  if (k === 'prev') { st.i = Math.max(0, st.i - 1); save(); return rr('bqh'); }
  if (k === 'tab') { st.tab = b.dataset.t; save(); const y = scrollY; rr(); return scrollTo(0, y); }
  if (k === 'cmp') { st.cmp = b.dataset.c; const y = scrollY; rr(); return scrollTo(0, y); }
  if (k === 'share') {
    const R = results(st.a, st.w), top = R.cands.filter(r => r.pct != null).slice(0, 3);
    const url = location.href.split('#')[0] + '#boussole-' + enc(st.a, st.w);
    const txt = `Ma boussole Politique+ : ${top.map(r => `${r.c.short} ${r.pct} %`).join(', ')}. Et vous ?`;
    if (navigator.share) return navigator.share({title: 'Ma boussole Politique+', text: txt, url}).catch(() => {});
    navigator.clipboard?.writeText(txt + ' ' + url).then(() => toast('Lien copié, prêt à partager'), () => toast('Copie impossible ici'));
  }
});
document.addEventListener('change', ev => {
  const b = ev.target.closest('[data-bx]'); if (!b || !b.closest('.bx')) return;
  if (b.dataset.bx === 'imp') { const q = QS[st.i]; if (b.checked) st.w[q.id] = 1; else delete st.w[q.id]; save(); }
  if (b.dataset.bx === 'grp') { st.grp = b.checked; const y = scrollY; rr(); scrollTo(0, y); }
});
document.addEventListener('keydown', ev => {
  if (!location.hash.startsWith('#boussole') || st.mode !== 'q' || location.hash.startsWith('#boussole-') || ev.target.closest('input,textarea') || ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const n = +ev.key; const q = QS[st.i];
  if (n >= 1 && n <= 5) { ev.preventDefault(); st.a[q.id] = SCALE[n - 1][0]; if (st.pre) delete st.pre[q.id]; save(); rr(); setTimeout(next, 160); }
  else if (ev.key === 'ArrowLeft') { st.i = Math.max(0, st.i - 1); save(); rr('bqh'); }
  else if (ev.key === 'ArrowRight') { next(); }
  else if (ev.key.toLowerCase() === 'i') { if (st.w[q.id]) delete st.w[q.id]; else st.w[q.id] = 1; save(); rr(); }
});

window.PPB = {view, QS, CP, GP, results, enc, dec};
})();
