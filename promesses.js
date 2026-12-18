/* Politique+ — « Promesses face aux votes » : promesses sourcées des 7 candidats confrontées aux votes réels (Assemblée, Sénat, Parlement européen).
   Règle : citations verbatim (PP.quotes, avec média, date, lien) ou résumés de programme reliés à leur source. Le lien promesse-vote est éditorial et expliqué. Relevé du 16 décembre 2026. */
(() => {
const D = window.PP; if (!D) return;
const MAJ = '16 décembre 2026';
const S0 = {
  lp_ret: { m: "Le Monde", d: "17 nov. 2026", u: "https://www.lemonde.fr/politique/article/2026/11/17/presidentielle-2027-marine-le-pen-presente-sa-reforme-des-retraites-et-promet-que-des-centaines-de-milliers-de-travailleurs-partiront-plus-tot-qu-avec-la-reforme-borne_6812963_823448.html" },
  lp_reuters: { m: "Reuters", d: "6 oct. 2026", u: "https://www.reuters.com/world/europe/french-far-right-presidential-candidate-marine-le-pens-main-budget-proposals-2026-10-06" },
  lp_conv: { m: "The Conversation", d: "6 déc. 2026", u: "https://theconversation.com/le-pen-ou-melenchon-a-lelysee-quelles-consequences-pour-lukraine-et-la-securite-europeenne-297173" },
  m_ch2: { m: "L'Avenir en commun, partie 2", d: "6 nov. 2026", u: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2" },
  m_sec: { m: "L'Avenir en commun, partie 3", d: "6 nov. 2026", u: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1" },
  ep_ret: { m: "edouardphilippe.fr, Retraites", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/retraites" },
  ep_jus: { m: "edouardphilippe.fr, Justice", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/justice" },
  ep_def: { m: "edouardphilippe.fr, Défense", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/defense" },
  rg_als: { m: "L'Alsace (groupe EBRA)", d: "18 nov. 2026", u: "https://www.lalsace.fr/elections/2026/11/18/retraites-age-de-depart-repartition-ou-capitalisation-ce-que-proposent-les-candidats" },
  rg_acte1: { m: "Place publique, « Acte I »", d: "23 juin 2025", u: "https://place-publique.eu/document/3Ari5O0s5O1L4iK1uyUhI0/pp-acte-un.pdf" },
  ga_dette: { m: "attalpresident.fr, « Résorber la dette »", d: "déc. 2026", u: "https://attalpresident.fr/programme/urgences/resorber-la-dette-publique" },
  br_197: { m: "Public Sénat", d: "12 oct. 2026", u: "https://www.publicsenat.fr/actualites/economie/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu" },
  fr24_corse: { m: "France 24", d: "27 oct. 2026", u: "https://www.france24.com/fr/france/20261027-statut-corse-camp-autonomiste-claque-porte-rejet-reforme-senat-processus-beauvau" },
  lfss12: { m: "Légifrance, LFSS 2026, article 12", d: "30 déc. 2025", u: "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000053226452" },
};
/* Promesses face aux votes.
   P = promesses : q = id de citation (verbatim, PP.quotes + PP.src) ou t + s = résumé de programme (source S0).
   L = votes liés : [chambre an|se|eu, id du vote, sens (+1 : voter POUR va dans le sens de la promesse), force d (direct) | i (indirect), note]. */
const P = [
 // Marine Le Pen
 {id:'lp_ret', c:'lepen', th:'Retraites', t:"Abroger la réforme de 2023 au 1er janvier 2028 ; départ entre 60 et 62 ans selon l'âge du premier emploi, avec 40 à 42 annuités.", s:'lp_ret',
  L:[['an','v3684',1,'d',"Suspendre la réforme de 2023 va dans le sens de son abrogation, sans l'abroger."]]},
 {id:'lp_sol', c:'lepen', th:'Immigration', q:'xds_lp',
  L:[['an','v697',1,'d',"Supprimer le droit du sol à Mayotte applique la promesse sur une partie du territoire."],['an','v738',1,'i',"Durcit l'accès à la nationalité par le droit du sol à Mayotte, sans le supprimer."]]},
 {id:'lp_alg', c:'lepen', th:'Immigration', q:'xal_lp', L:[['an','v3260',1,'d',"Résolution qui demande de dénoncer l'accord de 1968."]]},
 {id:'lp_zfe', c:'lepen', th:'Écologie', q:'xzf_lp',
  L:[['an','v2190',1,'d',"Article qui supprime les ZFE."],['an','v6183',-1,'i',"Ce texte gardait les ZFE en les rendant facultatives : voter contre est cohérent avec leur suppression pure et simple."]]},
 {id:'lp_ukr', c:'lepen', th:'International', t:"Rester dans l'OTAN mais quitter son commandement intégré une fois la guerre en Ukraine terminée ; pas de nouveau financement pour l'Ukraine.", s:'lp_conv',
  L:[['eu','e184699',-1,'d',"Prêt européen de 90 Md€ à l'Ukraine : c'est un nouveau financement."],['an','v988',-1,'i',"Résolution non contraignante pour renforcer le soutien à l'Ukraine, sans montant."]]},
 {id:'lp_ue', c:'lepen', th:'Europe', t:"Plafonner la contribution nette de la France au budget européen à 5 Md€ par an.", s:'lp_reuters',
  L:[['eu','e190026',-1,'i',"Le Parlement européen y réclame un budget 2028-2034 plus gros (1,27 % du revenu national brut), donc des contributions plus élevées."]]},
 {id:'lp_ame', c:'lepen', th:'Santé', q:'xame_lp', L:[]},
 // Jean-Luc Mélenchon
 {id:'m_ret', c:'melenchon', th:'Retraites', t:"Abroger la réforme des 64 ans, puis revenir à la retraite à 60 ans à taux plein pour 40 annuités.", s:'m_sec',
  L:[['an','v3684',1,'d',"LFI a voté contre la suspension en expliquant qu'elle réclamait l'abrogation complète, pas un simple gel : le vote contredit la lettre de la promesse, pas forcément son intention."]]},
 {id:'m_zuc', c:'melenchon', th:'Fiscalité', q:'xzu_m', L:[['an','v3300',1,'d',''],['an','v881',1,'d',"Version écologiste du même impôt plancher de 2 %."]]},
 {id:'m_ir', c:'melenchon', th:'Fiscalité', t:"Impôt sur le revenu à 14 tranches, ISF rétabli avec un volet climatique, taxe Zucman de 2 % sur les patrimoines de plus de 100 M€.", s:'m_ch2',
  L:[['an','v10',1,'d',"Amendement pour rendre le barème de l'impôt sur le revenu plus progressif."]]},
 {id:'m_prix', c:'melenchon', th:"Pouvoir d'achat", t:"SMIC porté immédiatement à 1 700 € net, salaires indexés sur l'inflation ; blocage des prix des produits de première nécessité.", s:'m_ch2',
  L:[['an','v1020',1,'i',"Plafonner les marges de la grande distribution est une forme d'encadrement des prix, pas un blocage."]]},
 {id:'m_pest', c:'melenchon', th:'Écologie', q:'xpe_m', L:[['an','v2957',-1,'d',"La loi Duplomb réintroduisait l'acétamipride, un néonicotinoïde."],['an','v8427',-1,'d','']]},
 {id:'m_sol', c:'melenchon', th:'Immigration', q:'xds_m', L:[['an','v697',-1,'d',''],['an','v738',-1,'d','']]},
 {id:'m_zfe', c:'melenchon', th:'Écologie', q:'xzf_m', L:[['an','v2190',1,'i',"Il demande un moratoire sur les ZFE « dans leur conception actuelle » ; voter leur suppression va plus loin."]]},
 {id:'m_mou', c:'melenchon', th:'Santé', q:'xam_m', L:[['an','v8280',1,'d',''],['an','v2107',1,'d','']]},
 {id:'m_mer', c:'melenchon', th:'Europe', q:'xme_m', L:[['eu','e183884',1,'i',"Saisir la Cour de justice de l'UE suspend la ratification de l'accord UE-Mercosur."]]},
 {id:'m_smic', c:'melenchon', th:"Pouvoir d'achat", q:'xsm_m', L:[]},
 // Édouard Philippe
 {id:'p_ret', c:'philippe', th:'Retraites', t:"Porter progressivement l'âge de départ à 65 ans et la durée de cotisation à 45 ans « en moins de dix ans », avec un pilier de capitalisation collective.", s:'ep_ret',
  L:[['an','v3684',-1,'d',"Suspendre la réforme de 2023 va à l'inverse d'un report de l'âge."]]},
 {id:'p_imp', c:'philippe', th:'Fiscalité', q:'xzu_p', L:[['an','v3300',-1,'d',"Nouvel impôt sur les patrimoines de plus de 100 M€."],['an','v21',-1,'i',"Contribution sur les hauts revenus votée pour le budget 2025, présentée comme temporaire."],['an','v20',-1,'i',"Rendre permanente la contribution sur les hauts revenus, prévue comme temporaire."],['an','v4758',-1,'i',"Vote final du budget de la Sécu 2026 : la loi relevait la CSG sur la plupart des revenus du capital de 9,2 à 10,6 %. C'est un budget entier, voté aussi pour d'autres raisons (dont la suspension de la réforme des retraites).", 'lfss12']]},
 {id:'p_alg', c:'philippe', th:'Immigration', q:'xal_p', L:[['an','v3260',1,'d','']]},
 {id:'p_jus', c:'philippe', th:'Sécurité', t:"Retour des peines planchers, courtes peines de prison dès la première infraction, 30 000 places dédiées.", s:'ep_jus',
  L:[['an','v1262',1,'d',"Texte pour faire exécuter les courtes peines de prison ferme."]]},
 {id:'p_ukr', c:'philippe', th:'International', t:"Loi de « massification » des armées, service national obligatoire et universel, soutien « inébranlable » à l'Ukraine.", s:'ep_def',
  L:[['an','v988',1,'d',''],['eu','e184699',1,'d',"Prêt européen de 90 Md€ à l'Ukraine."]]},
 {id:'p_res', c:'philippe', th:'Société', q:'xrs_p', L:[['se','s2025-337',1,'d','']]},
 {id:'p_ent', c:'philippe', th:'Sécurité', q:'xfm_p', L:[['se','s2025-238',1,'d',"Loi contre l'entrisme islamiste."]]},
 // Raphaël Glucksmann
 {id:'g_ret', c:'glucksmann', th:'Retraites', t:"Abroger la réforme de 2023 ; un « âge de référence » à 62 ans, plus tôt pour les métiers pénibles ; pas de capitalisation.", s:'rg_als',
  L:[['an','v3684',1,'d',"La suspension va dans le sens de l'abrogation, sans la réaliser."]]},
 {id:'g_zuc', c:'glucksmann', th:'Fiscalité', q:'xzu_g', L:[['an','v3300',1,'d',''],['an','v881',1,'d','']]},
 {id:'g_pest', c:'glucksmann', th:'Écologie', q:'xpe_g', L:[['an','v2957',-1,'d',''],['an','v8427',-1,'d',''],['se','s2025-340',-1,'d',"Vote final du Sénat sur la même loi d'urgence agricole."]]},
 {id:'g_def', c:'glucksmann', th:'Europe', t:"Fonds européen de défense de 500 Md€ financé par un emprunt commun ; dissuasion française étendue aux partenaires de l'UE.", s:'rg_acte1',
  L:[['eu','e181587',1,'d',"Programme européen pour l'industrie de défense."],['eu','e182483',1,'d',"Ouvre le budget européen aux dépenses de défense."],['an','v977',1,'i',"Résolution appelant l'UE à bâtir une défense européenne."]]},
 {id:'g_ukr', c:'glucksmann', th:'International', q:'g4', L:[['eu','e184699',1,'d',''],['an','v988',1,'d','']]},
 {id:'g_mer', c:'glucksmann', th:'Europe', q:'xme_g', L:[['eu','e183884',1,'d',"Saisir la Cour de justice suspend la ratification de l'accord."]]},
 {id:'g_res', c:'glucksmann', th:'Société', q:'xrs_g', L:[['se','s2025-337',1,'d','']]},
 // Gabriel Attal
 {id:'a_mou', c:'attal', th:'Santé', q:'xam_a', L:[['an','v8280',1,'d',''],['an','v2107',1,'d','']]},
 {id:'a_pest', c:'attal', th:'Écologie', q:'xpe_a', L:[['an','v8427',1,'d',''],['an','v2957',1,'d',''],['se','s2025-340',1,'d',"Vote final du Sénat sur la même loi d'urgence agricole."]]},
 {id:'a_zfe', c:'attal', th:'Écologie', q:'xzf_a', L:[['an','v2190',-1,'d',''],['an','v6183',1,'d',"Garder les ZFE en les rendant facultatives, donc « pour les villes volontaires »."]]},
 {id:'a_res', c:'attal', th:'Société', q:'xrs_a', L:[['se','s2025-337',1,'d','']]},
 {id:'a_def', c:'attal', th:'Europe', q:'xdf_a', L:[['eu','e182483',1,'i',"Ouvre le budget européen aux dépenses de défense."],['eu','e181587',1,'i',''],['an','v977',1,'i','']]},
 {id:'a_imp', c:'attal', th:'Fiscalité', t:"150 Md€ d'économies, déficit sous 3 % avant 2032, aucune hausse d'impôts pendant cinq ans.", s:'ga_dette',
  L:[['an','v3300',-1,'d',''],['an','v21',-1,'i',"Contribution sur les hauts revenus votée pour le budget 2025."],['an','v20',-1,'i',"Rendre permanente la contribution sur les hauts revenus, prévue comme temporaire."],['an','v4758',-1,'i',"Vote final du budget de la Sécu 2026 : la loi relevait la CSG sur la plupart des revenus du capital de 9,2 à 10,6 %. C'est un budget entier, voté aussi pour d'autres raisons (dont la suspension de la réforme des retraites).", 'lfss12']]},
 // Bruno Retailleau
 {id:'r_sol', c:'retailleau', th:'Immigration', q:'xds_r', L:[['an','v697',1,'d',''],['an','v738',1,'i','']]},
 {id:'r_alg', c:'retailleau', th:'Immigration', q:'xal_r', L:[['an','v3260',1,'d','']]},
 {id:'r_mou', c:'retailleau', th:'Santé', q:'xam_r', L:[['an','v8280',-1,'d',''],['an','v2107',-1,'d','']]},
 {id:'r_pest', c:'retailleau', th:'Écologie', q:'xpe_r', L:[['an','v2957',1,'d',''],['an','v8427',1,'d',''],['se','s2025-340',1,'d','']]},
 {id:'r_ent', c:'retailleau', th:'Sécurité', q:'xfm_r', L:[['se','s2025-238',1,'d','']]},
 {id:'r_cor', c:'retailleau', th:'Institutions', q:'xco_r', L:[['se','s2026-34',1,'d',"Avant ce vote, le Sénat avait retiré au texte tout pouvoir législatif pour la Corse. La droite a voté ce texte réécrit, conforme à sa position ; le Sénat l'a quand même rejeté.", 'fr24_corse']]},
 {id:'r_imp', c:'retailleau', th:'Fiscalité', t:"197 Md€ d'économies d'ici 2032, 400 000 départs de fonctionnaires non remplacés, « pas d'impôt nouveau ».", s:'br_197',
  L:[['an','v3300',-1,'d',''],['an','v21',-1,'i',"Contribution sur les hauts revenus votée pour le budget 2025."],['an','v20',-1,'i',"Rendre permanente la contribution sur les hauts revenus, prévue comme temporaire."],['an','v4758',-1,'i',"Vote final du budget de la Sécu 2026 : la loi relevait la CSG sur la plupart des revenus du capital de 9,2 à 10,6 %. C'est un budget entier, voté aussi pour d'autres raisons (dont la suspension de la réforme des retraites).", 'lfss12']]},
 {id:'r_trav', c:'retailleau', th:'Travail', q:'r11', L:[['an','v30',1,'i',"Défiscaliser les heures supplémentaires encourage à travailler plus, sans toucher aux 35 heures."]]},
 {id:'r_ame', c:'retailleau', th:'Santé', q:'xame_r', L:[]},
 // David Lisnard : aucun parlementaire, pas de confrontation possible
 {id:'l_zfe', c:'lisnard', th:'Écologie', q:'xzf_l', L:[]},
 {id:'l_sol', c:'lisnard', th:'Immigration', q:'xds_l', L:[]},
 {id:'l_zuc', c:'lisnard', th:'Fiscalité', q:'xzu_l', L:[]},
];

const CH = {an: 'Assemblée nationale', se: 'Sénat', eu: 'Parlement européen'};
const SEG = {lepen: 'UNT', retailleau: 'LR', philippe: 'LIRT', attal: 'RDPI', glucksmann: 'SER'};
const SEN = {UNT: 'groupe Union nationale pour les territoires (RN)', LR: 'groupe Les Républicains', LIRT: 'groupe Les Indépendants (Horizons)', RDPI: 'groupe RDPI (Renaissance)', SER: 'groupe socialiste'};
const EUG = {lepen: 'RN', melenchon: 'LFI', glucksmann: 'PP', attal: 'REN', philippe: 'HOR', retailleau: 'LR'};
const EUN = {RN: 'eurodéputés RN', LFI: 'eurodéputés LFI', PP: 'eurodéputés Place publique', REN: 'eurodéputés Renaissance', HOR: 'eurodéputés Horizons', LR: 'eurodéputés LR'};
const ME = {lepen: ['an', 'marine-lepen'], attal: ['an', 'gabriel-attal'], retailleau: ['se', 'Bruno Retailleau'], glucksmann: ['eu', 'Raphaël Glucksmann']};
const POS = {P: 'Pour', C: 'Contre', A: 'Abstention', N: 'Pas de vote'};
const VER = {ok: ['Cohérent', 'ok'], ko: ['Contraire', 'ko'], ab: ['Abstention', 'ab'], nv: ['Pas de vote', 'nv']};
const C2G = {}; for (const k in D.groups) if (D.groups[k].cand) C2G[D.groups[k].cand] = k;
const QT = Object.fromEntries(D.quotes.map(q => [q.id, q]));

let loading = null;
function need() {
  const miss = [];
  if (!D.senat) miss.push('senat.js');
  if (!D.europe) miss.push('europe.js');
  if (!D.datan) miss.push('datan.js');
  if (!miss.length || loading) return;
  loading = miss.reduce((p, s) => p.then(() => new Promise(res => { if (document.querySelector(`script[src="${s}"]`) && s !== 'datan.js') return res(); const sc = document.createElement('script'); sc.src = s; sc.onload = sc.onerror = res; document.head.appendChild(sc); })), Promise.resolve())
    .then(() => { const h = location.hash; if (h.startsWith('#promesses') || h.startsWith('#c-')) { const y = scrollY; window.dispatchEvent(new HashChangeEvent('hashchange')); requestAnimationFrame(() => scrollTo(0, y)); } });
}

function vote(ch, id) {
  if (ch === 'an') return D.scrutins.find(x => x.id === id);
  if (ch === 'se') return D.senat && D.senat.votes.find(x => x.id === id);
  if (ch === 'eu') return D.europe && D.europe.votes.find(x => x.id === id);
}
function personal(c, ch, v) {
  const m = ME[c]; if (!m || m[0] !== ch) return null;
  if (ch === 'an') {
    const dt = D.datan; if (!dt) return null;
    const r = dt.deps.find(x => x[1].endsWith('depute_' + m[1])); if (!r) return null;
    const i = dt.vids.indexOf(v.id.slice(1)); if (i < 0) return null;
    const p = (r[13] || '')[i]; return 'PCA'.includes(p) && p ? p : 'N';
  }
  if (ch === 'se') {
    const i = D.senat.names.indexOf(m[1]); if (i < 0) return null;
    for (const g in v.ind) for (const k in v.ind[g]) if (v.ind[g][k].includes(i)) return k === 'N' ? 'N' : k;
    return 'N';
  }
  if (ch === 'eu') {
    const i = D.europe.meps.findIndex(x => x[0] === m[1]); if (i < 0) return null;
    for (const g in v.ind) for (const k in v.ind[g]) if (v.ind[g][k].includes(i)) return k;
    return 'N';
  }
}
function groupPos(c, ch, v) {
  if (ch === 'an') { const k = C2G[c]; const g = k && v.g[k]; return g ? {k, name: D.groups[k].name, p: g[0], n: g.slice(1, 4)} : null; }
  if (ch === 'se') { const k = SEG[c]; const g = k && v.g[k]; return g ? {k, name: SEN[k], p: g[0], n: g.slice(1, 4)} : null; }
  if (ch === 'eu') { const k = EUG[c]; const g = k && v.fr[k]; return g ? {k, name: EUN[k], p: g[0], n: g.slice(1, 4)} : null; }
}
function judge(c, [ch, id, sens, force, note, ns]) {
  const v = vote(ch, id); if (!v) return {ch, id, pending: true};
  const g = groupPos(c, ch, v), me = personal(c, ch, v);
  const usedMe = me && me !== 'N';
  const p = usedMe ? me : g ? g.p : 'N';
  const ver = p === 'A' ? 'ab' : (p === 'P' || p === 'C') ? (((p === 'P') === (sens > 0)) ? 'ok' : 'ko') : 'nv';
  return {ch, id, v, sens, force, note, ns, g, me, usedMe, p, ver};
}
function evalP(pr) { return pr.L.map(l => judge(pr.c, l)); }
function tally(c) {
  const t = {ok: 0, ko: 0, ab: 0, nv: 0, n: 0, prom: 0};
  P.filter(p => p.c === c).forEach(p => { t.prom++; evalP(p).forEach(r => { if (r.pending) return; t[r.ver]++; t.n++; }); });
  return t;
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const cand = id => D.candidates.find(c => c.id === id);
const avh = c => `<span class="av" style="--c:${c.color}" aria-hidden="true">${esc(c.ini)}</span>`;
const srcOf = k => S0[k] || D.src[k];
function srcLink(k) { const s = srcOf(k); if (!s) return ''; return `<a class="pv-src" href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.m)}${s.d ? ', ' + esc(s.d) : ''} ↗</a>`; }
function promiseText(pr) {
  if (pr.q) { const q = QT[pr.q]; if (!q) return ''; return `<blockquote class="pv-q">« ${esc(q.t)} »</blockquote><div class="pv-meta"><span class="pv-kind">Citation</span>${srcLink(q.s)}</div>`; }
  return `<p class="pv-t">${esc(pr.t)}</p><div class="pv-meta"><span class="pv-kind">Programme, résumé de la rédaction</span>${srcLink(pr.s)}</div>`;
}
function voteRow(c, r) {
  const cc = cand(c);
  if (r.pending) return `<li class="pv-v"><span class="pv-ch">${CH[r.ch]}</span><span class="pv-wait">Chargement du vote…</span></li>`;
  const v = r.v, date = v.date || (v.ts ? new Date(v.ts).toLocaleDateString('fr-FR', {day: 'numeric', month: 'short', year: 'numeric'}) : '');
  const href = r.ch === 'an' ? `#votes-${v.id}` : v.u;
  const ext = r.ch !== 'an' ? ' target="_blank" rel="noopener"' : '';
  const who = r.usedMe ? `${esc(cc.name)} a voté` : r.g ? `${esc(r.g.name)}${r.me === 'N' ? ` (${esc(cc.short)} n'a pas pris part au vote)` : ''} :` : 'Aucun groupe lié';
  const det = !r.usedMe && r.g && r.g.n ? `<small>${r.g.n[0]} pour · ${r.g.n[1]} abst. · ${r.g.n[2]} contre</small>` : '';
  const alsoG = r.usedMe && r.g ? `<small>Son groupe (${esc(r.g.name)}) : ${POS[r.g.p] || '—'}</small>` : '';
  const want = r.sens > 0 ? 'Pour' : 'Contre';
  return `<li class="pv-v">
    <div class="pv-vh"><span class="pv-ch">${CH[r.ch]}</span><span class="pv-f ${r.force}">${r.force === 'd' ? 'Lien direct' : 'Lien indirect'}</span></div>
    <a class="pv-vt" href="${esc(href)}"${ext}>${esc(v.title)}</a>
    <div class="pv-vm">${esc(date)} · ${esc(v.res)}</div>
    <div class="pv-res"><span>${who} <b class="pv-pos ${r.p}">${POS[r.p] || '—'}</b></span>${det}${alsoG}</div>
    <div class="pv-exp">Vote attendu si l'on suit la promesse : <b>${want}</b> <span class="pv-ver ${VER[r.ver][1]}">${VER[r.ver][0]}</span></div>
    ${r.note ? `<p class="pv-note">${esc(r.note)}${r.ns ? ' ' + srcLink(r.ns) : ''}</p>` : ''}
  </li>`;
}
function promiseCard(pr, i) {
  const c = cand(pr.c), rs = evalP(pr);
  const vs = rs.filter(r => !r.pending);
  const sum = !pr.L.length ? 'nv' : vs.every(r => r.ver === 'ok') ? 'ok' : vs.every(r => r.ver === 'ko') ? 'ko' : vs.some(r => r.ver === 'ko') ? 'mix' : vs.some(r => r.ver === 'ok') ? 'okp' : 'nv';
  const SL = {ok: 'Votes cohérents', ko: 'Votes contraires', mix: 'Votes partagés', okp: 'Plutôt cohérent', nv: 'Pas de vote lié'};
  return `<article class="glass pv-card rv" style="--c:${c.color};--d:${i % 3}" data-ver="${sum}" data-th="${esc(pr.th)}">
    <div class="pv-h">${avh(c)}<div><b>${esc(c.name)}</b><small>${esc(pr.th)}</small></div><span class="pv-sum ${sum}">${SL[sum]}</span></div>
    ${promiseText(pr)}
    ${pr.L.length ? `<ul class="pv-vs">${rs.map(r => voteRow(pr.c, r)).join('')}</ul>` : `<p class="pv-none">${pr.c === 'lisnard' ? "David Lisnard n'a ni député, ni sénateur, ni eurodéputé : aucun vote ne permet de confronter cette promesse." : "Aucun vote de notre sélection (Assemblée, Sénat, Parlement européen) ne porte directement sur cette promesse."}</p>`}
  </article>`;
}
function bar(t) {
  const tot = t.ok + t.ko + t.ab + t.nv; if (!tot) return '<div class="pv-bar empty"></div>';
  return `<div class="pv-bar" role="img" aria-label="${t.ok} cohérents, ${t.ko} contraires, ${t.ab} abstentions, ${t.nv} sans vote">${['ok', 'ko', 'ab', 'nv'].map(k => t[k] ? `<i class="${k}" style="flex:${t[k]}"></i>` : '').join('')}</div>`;
}

let fC = 'all', fV = 'all';
function view(h) {
  need();
  const sel = (h || '').split('-')[1]; if (sel && cand(sel)) fC = sel; else if (h === 'promesses') fC = fC;
  const ids = D.candidates.map(c => c.id);
  const board = ids.map(id => { const c = cand(id), t = tally(id); const dec = t.ok + t.ko;
    return `<button class="glass pv-b${fC === id ? ' on' : ''}" data-pvc="${id}" style="--c:${c.color}" aria-pressed="${fC === id}">
      <div class="pv-bh">${avh(c)}<b>${esc(c.short)}</b></div>
      ${id === 'lisnard' ? '<small>Aucun parlementaire</small>' : `${bar(t)}<small>${dec ? `<b>${t.ok}</b> cohérent${t.ok > 1 ? 's' : ''} sur ${dec} vote${dec > 1 ? 's' : ''} tranché${dec > 1 ? 's' : ''}` : 'Pas encore de vote tranché'}${t.ab ? ` · ${t.ab} abst.` : ''}</small>`}
    </button>`; }).join('');
  const list = P.filter(p => fC === 'all' || p.c === fC);
  return `<div class="view pv"><section>
    <div class="sh"><div><h2>Promesses face aux votes</h2><p>Ce que promettent les candidats, et comment leur camp a voté sur les textes qui s'en rapprochent, à l'Assemblée, au Sénat et au Parlement européen.</p></div></div>
    <details class="glass pv-how"><summary>Comment lire cette page</summary>
      <ul>
        <li><b>La promesse</b> est soit une citation exacte (avec sa source), soit un résumé de programme rédigé par Politique+ et relié à sa source.</li>
        <li><b>Le vote</b> est celui du candidat lui-même quand il siège (Marine Le Pen et Gabriel Attal à l'Assemblée, Bruno Retailleau au Sénat, Raphaël Glucksmann au Parlement européen). Sinon, c'est la position majoritaire de son groupe : un groupe n'est pas le candidat, mais c'est son camp.</li>
        <li><b>Le lien</b> entre promesse et vote est un choix de la rédaction, expliqué sous chaque vote. « Direct » : le texte porte sur la mesure promise. « Indirect » : il va dans le même sens ou en sens inverse, sans être la mesure elle-même.</li>
        <li><b>Cohérent</b> : le vote va dans le sens de la promesse. <b>Contraire</b> : il va en sens inverse. Un vote contraire peut avoir une raison, indiquée quand elle est connue. Les votes ont souvent précédé la campagne : ils éclairent, ils ne prouvent rien.</li>
      </ul>
      <p class="pv-src2">Votes : <a href="https://datan.fr" target="_blank" rel="noopener">Datan</a> (Assemblée), <a href="https://www.senat.fr/scrutin-public/" target="_blank" rel="noopener">senat.fr</a>, <a href="https://howtheyvote.eu" target="_blank" rel="noopener">HowTheyVote.eu</a>. Relevé du ${MAJ}.</p>
    </details>
    <div class="pv-board">${board}</div>
    <div class="chips pv-f2" role="group" aria-label="Filtrer">
      <button data-pvc="all" aria-pressed="${fC === 'all'}">Tous les candidats</button>
      ${[['all', 'Tous les verdicts'], ['ok', 'Cohérents'], ['ko', 'Contraires ou partagés'], ['nv', 'Sans vote']].map(([k, l]) => `<button data-pvv="${k}" aria-pressed="${fV === k}">${l}</button>`).join('')}
    </div>
    <div class="pv-list" data-fv="${fV}">${list.map(promiseCard).join('')}</div>
    <p class="pv-empty" hidden>Aucune promesse pour ce filtre.</p>
  </section></div>`;
}
function card(id) {
  const c = cand(id); if (!c) return '';
  need();
  const mine = P.filter(p => p.c === id); if (!mine.length) return '';
  const t = tally(id), dec = t.ok + t.ko;
  const ko = mine.filter(p => evalP(p).some(r => r.ver === 'ko'));
  return `<section class="pv"><div class="sh"><div><h2 class="rv">Ses promesses face aux votes</h2><p class="rv">${id === 'lisnard' ? "David Lisnard n'a aucun parlementaire : ses promesses ne peuvent pas encore être confrontées à des votes." : `${mine.length} promesses sourcées confrontées aux votes ${ME[id] ? 'de ' + esc(c.short) + ' et de son camp' : 'de son camp'}.`}</p></div><a class="btn" href="#promesses-${id}">Voir le détail</a></div>
    ${id !== 'lisnard' ? `<div class="glass pv-mini rv" style="--c:${c.color}">${bar(t)}<p><b>${t.ok}</b> vote${t.ok > 1 ? 's' : ''} cohérent${t.ok > 1 ? 's' : ''}, <b>${t.ko}</b> contraire${t.ko > 1 ? 's' : ''}${t.ab ? `, <b>${t.ab}</b> abstention${t.ab > 1 ? 's' : ''}` : ''}${t.nv ? `, ${t.nv} sans vote` : ''}.</p>
      ${ko.length ? `<p class="pv-note">À regarder de près : ${ko.map(p => `<a href="#promesses-${id}">${esc(p.th)}</a>`).join(', ')}.</p>` : ''}</div>` : ''}
  </section>`;
}
function applyF(root) {
  const L = root.querySelector('.pv-list'); if (!L) return;
  let n = 0;
  L.querySelectorAll('.pv-card').forEach(a => { const v = a.dataset.ver; const ok = fV === 'all' || (fV === 'ok' && (v === 'ok' || v === 'okp')) || (fV === 'ko' && (v === 'ko' || v === 'mix')) || (fV === 'nv' && v === 'nv'); a.hidden = !ok; if (ok) { n++; a.classList.add('in'); } });
  const e = root.querySelector('.pv-empty'); if (e) e.hidden = n > 0;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-pvc],[data-pvv]'); if (!b || !b.closest('.pv')) return;
  if (b.dataset.pvc) { fC = b.dataset.pvc === fC && fC !== 'all' ? 'all' : b.dataset.pvc; const h = fC === 'all' ? '#promesses' : '#promesses-' + fC; if (location.hash !== h) { history.replaceState(null, '', h); } const y = scrollY; window.dispatchEvent(new HashChangeEvent('hashchange')); requestAnimationFrame(() => { scrollTo(0, y); applyF(document); }); return; }
  fV = b.dataset.pvv; b.parentElement.querySelectorAll('[data-pvv]').forEach(x => x.setAttribute('aria-pressed', x === b)); applyF(document);
});
new MutationObserver(() => { if (location.hash.startsWith('#promesses') && fV !== 'all') applyF(document); }).observe(document.getElementById('app') || document.body, {childList: true});

const css = `
.pv-how{padding:16px 20px;border-radius:20px;margin:0 0 18px}.pv-how summary{cursor:pointer;font-weight:700}.pv-how ul{margin:12px 0 6px;padding-left:20px;line-height:1.55;color:var(--mute)}.pv-how li{margin-bottom:6px}.pv-how b{color:var(--ink)}
.pv-src2{font-size:13px;color:var(--mute);margin:8px 0 0}.pv-src2 a{color:inherit}
.pv-board{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;margin-bottom:16px}
.pv-b{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-radius:18px;text-align:left;color:inherit;font:inherit;cursor:pointer;transition:transform .2s,border-color .2s}
.pv-b:hover{transform:translateY(-2px)}.pv-b.on{border-color:var(--c);box-shadow:0 0 0 1px var(--c) inset}
.pv-bh{display:flex;align-items:center;gap:10px}.pv-bh .av{width:34px;height:34px;font-size:12px}.pv-b small{color:var(--mute);font-size:12.5px}.pv-b small b{color:var(--ink)}
.pv-bar{display:flex;height:10px;border-radius:99px;overflow:hidden;background:rgba(255,255,255,.08);gap:2px}.pv-bar i{display:block}
.pv-bar .ok,.pv-sum.ok,.pv-ver.ok{background:#2ecc71}.pv-bar .ko,.pv-sum.ko,.pv-ver.ko{background:#ff4d5e}.pv-bar .ab,.pv-ver.ab{background:#ffc400}.pv-bar .nv,.pv-ver.nv{background:rgba(160,165,200,.45)}
.pv-f2{margin-bottom:16px}
.pv-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:14px;align-items:start}
.pv-card{padding:20px;border-radius:22px;display:flex;flex-direction:column;gap:12px;border-top:3px solid var(--c)}
.pv-card[hidden]{display:none}
.pv-h{display:flex;align-items:center;gap:12px}.pv-h .av{width:40px;height:40px;font-size:13px;flex:none}.pv-h b{display:block}.pv-h small{color:var(--mute);font-size:13px}
.pv-sum{margin-left:auto;flex:none;font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px;color:#05071a}
.pv-sum.mix{background:linear-gradient(90deg,#2ecc71,#ff4d5e)}.pv-sum.okp{background:#9be7b9}.pv-sum.nv{background:rgba(160,165,200,.3);color:var(--ink)}
.pv-q{margin:0;font-size:16px;line-height:1.5;font-style:italic}.pv-t{margin:0;font-size:16px;line-height:1.5}
.pv-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12.5px;color:var(--mute)}
.pv-kind{padding:2px 8px;border-radius:99px;border:1px solid var(--edge)}.pv-src{color:var(--mute)}
.pv-vs{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.pv-v{padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid var(--edge);display:flex;flex-direction:column;gap:5px}
.pv-vh{display:flex;gap:6px;flex-wrap:wrap}.pv-ch,.pv-f{font-size:11.5px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;color:var(--mute)}
.pv-f{margin-left:auto;font-weight:600;text-transform:none}.pv-f.d{color:var(--ink)}
.pv-vt{font-weight:700;line-height:1.35;color:inherit;text-decoration:none}.pv-vt:hover{text-decoration:underline}
.pv-vm{font-size:12.5px;color:var(--mute)}
.pv-res{display:flex;flex-direction:column;gap:2px;font-size:14px}.pv-res small{color:var(--mute);font-size:12.5px}
.pv-pos{padding:1px 8px;border-radius:99px;background:rgba(255,255,255,.08)}.pv-pos.P{color:#7cf0a8}.pv-pos.C{color:#ff9aa5}.pv-pos.A{color:#ffd866}
.pv-exp{font-size:13.5px;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.pv-ver{font-size:12px;font-weight:800;padding:2px 9px;border-radius:99px;color:#05071a}.pv-ver.nv{color:var(--ink)}
.pv-note{margin:2px 0 0;font-size:13px;line-height:1.45;color:var(--mute)}.pv-note a{color:inherit}
.pv-none{margin:0;font-size:14px;color:var(--mute)}
.pv-mini{padding:18px 20px;border-radius:20px;display:flex;flex-direction:column;gap:10px}.pv-mini p{margin:0}
.pv-wait{color:var(--mute);font-size:13px}
@media(max-width:600px){.pv-list{grid-template-columns:1fr}.pv-board{grid-template-columns:1fr 1fr}}
`;
const st = document.createElement('style'); st.id = 'pv-css'; st.textContent = css; document.head.appendChild(st);
window.PPP = {view, card, P, tally, evalP};
})();
