/* Politique+ · « Et après ? » — ce que les lois votées ont réellement changé.
   Suivi : promulgation, Conseil constitutionnel, décrets, chiffres d'impact officiels, simulateurs « et pour moi ? ».
   Sources officielles uniquement (Légifrance, Conseil constitutionnel, Assemblée, Sénat, vie-publique, service-public, ministères, DGFiP, Crous).
   Relevé du 16 décembre 2026. Expose window.PPI = {card(sc), view(), has(id)}. */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const MAJ = '16 décembre 2026';

  /* ---------- sources ---------- */
  const S = {
    sp_retr: ['service-public.gouv.fr · Suspension de la réforme des retraites : qui est concerné ?', 'https://www.service-public.gouv.fr/particuliers/actualites/A18825'],
    sp_cl: ['service-public.gouv.fr · Carrière longue : vos droits à partir de septembre 2026', 'https://www.service-public.gouv.fr/particuliers/actualites/A18997'],
    lfss26: ['Légifrance · Loi n° 2025-1403 du 30 décembre 2025 (LFSS 2026)', 'https://www.legifrance.gouv.fr/eli/loi/2025/12/30/CPPX2521641L/jo/texte'],
    vp_lfss26: ['vie-publique.fr · Ce que contient la LFSS 2026', 'https://www.vie-publique.fr/loi/300445-loi-de-financement-de-la-securite-sociale-2026-retraites-lfss'],
    cc_lfss26: ['Conseil constitutionnel · Décision n° 2025-899 DC du 30 décembre 2025', 'https://www.conseil-constitutionnel.fr/decision/2025/2025899DC.htm'],
    d_retr: ['Légifrance · Décret n° 2026-345 du 7 mai 2026 (carrières longues)', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054047736'],
    qe_retr: ['Assemblée nationale · Réponse ministérielle n° 13978 (20 oct. 2026)', 'https://questions.assemblee-nationale.fr/q17/17-13978QE.htm'],
    sen_plfss27: ['Sénat · PLFSS 2027, la loi en clair', 'https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/projet-de-loi-de-financement-de-la-securite-sociale-pour-2027.html'],
    vp_plfss27: ['vie-publique.fr · PLFSS 2027 : où en est-on ?', 'https://www.vie-publique.fr/loi/305082-projet-de-loi-de-financement-de-la-securite-sociale-pour-plfss-2027'],
    sp_naiss: ['service-public.gouv.fr · Congé supplémentaire de naissance', 'https://www.service-public.gouv.fr/particuliers/actualites/A18939'],
    sen_zuc: ['Sénat · Impôt plancher de 2 % : la loi en clair (rejet du 12 juin 2025)', 'https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/proposition-de-loi-instaurant-un-impot-plancher-de-2-sur-le-patrimoine-des-ultrariches.html'],
    sen_scr_zuc: ['Sénat · Compte rendu de la séance du 12 juin 2025 (scrutin n° 322)', 'https://www.senat.fr/cra/s20250612/s20250612_5.html'],
    sen_hp: ['Sénat · Rapport sur l\'imposition des hauts patrimoines (estimation de la DG Trésor)', 'https://www.senat.fr/rap/r25-760/r25-76031.html'],
    an_zuc: ['Assemblée nationale · Dossier « Impôt plancher de 2 % »', 'https://www.assemblee-nationale.fr/dyn/17/dossiers/impot_plancher_2_pour_cent_patrimoine_ultra_riches'],
    an_cdhr: ['Assemblée nationale · Rapport d\'information n° 3189 (commission des finances, oct. 2026)', 'https://www.assemblee-nationale.fr/dyn/17/rapports/cion_fin/l17b3189_rapport-information.pdf'],
    bofip_cdhr: ['BOFiP · CDHR, champ d\'application et calcul (30 juin 2026)', 'https://bofip.impots.gouv.fr/bofip/15095-PGP.html/identifiant%3DBOI-IR-CDHR-10-20260630'],
    imp_cdhr: ['impots.gouv.fr · CDHR (acompte de décembre 2026)', 'https://www.impots.gouv.fr/actualite/contribution-differentielle-sur-les-hauts-revenus-cdhr-0'],
    an_plf25: ['Assemblée nationale · Rejet de la première partie du PLF 2025 (12 nov. 2024)', 'https://www.assemblee-nationale.fr/dyn/actualites-accueil-hub/projet-de-loi-de-finances-pour-2025-rejet-de-la-premiere-partie'],
    lfi25: ['Légifrance · Loi n° 2025-127 du 14 février 2025 de finances pour 2025', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051168007'],
    ls24: ['Légifrance · Loi spéciale n° 2024-1188 du 20 décembre 2024', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050805059'],
    bud_ls: ['budget.gouv.fr · Budget 2025 : une loi spéciale pour une situation exceptionnelle', 'https://www.budget.gouv.fr/reperes/loi_de_finances/articles/budget-2025-loi-speciale'],
    lfi26: ['Légifrance · Loi n° 2026-103 du 19 février 2026 de finances pour 2026', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053508155'],
    bud_lfi26: ['budget.gouv.fr · Loi de finances initiale pour 2026', 'http://www.budget.gouv.fr/reperes/loi_de_finances/articles/loi-finances-2026'],
    an_conf: ['Assemblée nationale · Vote de confiance du 8 septembre 2025', 'https://www.assemblee-nationale.fr/dyn/actualites-accueil-hub/vote-de-confiance-l-assemblee-nationale-a-desapprouve-la-declaration-de-politique-generale-du-gouvernement'],
    d_lecornu: ['Légifrance · Décret du 9 septembre 2025 portant nomination du Premier ministre', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052221932'],
    vp_dupl: ['vie-publique.fr · Loi du 11 août 2025 (loi Duplomb)', 'https://www.vie-publique.fr/loi/297070-loi-duplomp-agriculture-pesticides-bassines-11-aout-2025'],
    cc_dupl: ['Conseil constitutionnel · Décision n° 2025-891 DC du 7 août 2025', 'http://www.conseil-constitutionnel.fr/decision/2025/2025891DC.htm'],
    an_pet: ['Assemblée nationale · Rapport sur la pétition « loi Duplomb »', 'https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L17B2069.html'],
    vp_urg: ['vie-publique.fr · Loi du 18 août 2026 d\'urgence agricole', 'https://www.vie-publique.fr/loi/302739-urgence-pour-la-protection-et-la-souverainete-agricoles-loi-18-aout-2026'],
    cc_urg: ['Conseil constitutionnel · Décision n° 2026-914 DC du 14 août 2026 (en bref)', 'https://www.conseil-constitutionnel.fr/actualites/la-decision-en-bref-decision-n-2026-914-dc-du-14-aout-2026'],
    pfas_loi: ['Légifrance · Loi n° 2025-188 du 27 février 2025 (PFAS)', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051260902'],
    pfas_d: ['Légifrance · Décret n° 2025-1376 du 28 décembre 2025', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053201526'],
    pfas_min: ['Ministère de la Transition écologique · La loi PFAS du 27 février 2025', 'https://www.ecologie.gouv.fr/politiques-publiques/proteger-population-risques-lies-aux-pfas-loi-du-27-fevrier-2025'],
    pfas_qe: ['Sénat · Réponse ministérielle du 20 août 2026 (redevance PFAS)', 'https://www.senat.fr/questions/base/2025/qSEQ251006329.html'],
    pfas_app: ['Sénat · État d\'application de la loi PFAS', 'https://www.senat.fr/application-des-lois/ppl23-514.html'],
    sen_amm: ['Sénat · Droit à l\'aide à mourir, dossier législatif', 'https://www.senat.fr/dossier-legislatif/ppl24-661.html'],
    cc_amm: ['Conseil constitutionnel · Décision n° 2026-910 DC du 14 août 2026 (communiqué)', 'https://www.conseil-constitutionnel.fr/actualites/communique/decision-n-2026-910-dc-du-14-aout-2026-communique-de-presse'],
    vp_amm: ['vie-publique.fr · Loi du 18 août 2026 relative au droit à l\'aide à mourir', 'https://www.vie-publique.fr/loi/298544-loi-fin-de-vie-droit-laide-mourir-18-aout-2026'],
    app_amm: ['Sénat · État d\'application de la loi sur l\'aide à mourir', 'https://senat.fr/application-des-lois/ppl24-661.html'],
    sen_ld: ['Sénat · Présomption de légitime défense, la loi en clair', 'https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/proposition-de-loi-visant-a-reconnaitre-une-presomption-de-legitime-defense-pour-les-forces-de-lordre-dans-lexercice-de-leurs-fonctions.html'],
    vp_ripost: ['vie-publique.fr · Loi RIPOST du 18 août 2026', 'https://www.vie-publique.fr/loi/302565-loi-ripost-ordre-public-securite-et-tranquillite-18-aout-2026'],
    cc_ripost: ['Conseil constitutionnel · Décision n° 2026-915 DC du 14 août 2026 (en bref)', 'https://www.conseil-constitutionnel.fr/actualites/la-decision-en-bref-decision-n-2026-915-dc-du-14-aout-2026'],
    qe_afd: ['Assemblée nationale · Réponse ministérielle n° 16852 (25 août 2026)', 'https://questions.assemblee-nationale.fr/q17/17-16852QE.htm'],
    vp_may: ['vie-publique.fr · Loi du 12 mai 2025 (nationalité à Mayotte)', 'https://www.vie-publique.fr/loi/297235-droit-du-sol-mayotte-loi-du-12-mai-2025-acces-la-nationalite-francaise'],
    cc_may: ['Conseil constitutionnel · Décision n° 2025-881 DC du 7 mai 2025 (communiqué)', 'https://www.conseil-constitutionnel.fr/actualites/communique/decision-n-2025-881-dc-du-7-mai-2025-communique-de-presse'],
    may_urg: ['Légifrance · Loi n° 2025-176 du 24 février 2025 d\'urgence pour Mayotte', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051244562'],
    sp_repas: ['service-public.gouv.fr · Le repas à 1 € accessible à tous les étudiants', 'https://www.service-public.gouv.fr/particuliers/actualites/A18811'],
    crous_aout: ['Crous · Le brief de rentrée : le repas à 1 € (26 août 2026)', 'https://www.lescrous.fr/2026/08/le-brief-de-rentree-repas-1e'],
    crous_sept: ['Crous · Assurer la soutenabilité du dispositif (25 sept. 2026)', 'https://www.lescrous.fr/2026/09/repas-a-1-e-pour-tous-les-etudiants-assurer-la-soutenabilite-du-dispositif-pour-en-garantir-la-bonne-mise-en-oeuvre'],
    mesr_cop: ['Ministère de l\'Enseignement supérieur · Contrat Cnous 2026-2029 (19 nov. 2026)', 'https://www.enseignementsup-recherche.gouv.fr/fr/lutte-contre-la-precarite-etudiante-l-etat-et-le-cnous-signent-le-contrat-d-objectifs-et-de-104646'],
    an_vss: ['Assemblée nationale · Scrutin n° 8704 du 13 octobre 2026', 'https://www.assemblee-nationale.fr/dyn/17/scrutins/8704'],
    cc_zfe: ['Conseil constitutionnel · Décision n° 2026-903 DC du 21 mai 2026', 'https://www.conseil-constitutionnel.fr/decision/2026/2026903DC.htm'],
    vp_zfe: ['vie-publique.fr · Les ZFE en questions (mise à jour 5 oct. 2026)', 'https://www.vie-publique.fr/questions-reponses/297933-zfe-pollution-de-lair-les-zones-faibles-emissions-en-questions'],
    eco_zfe: ['economie.gouv.fr · Loi de simplification : une censure limitée', 'http://www.economie.gouv.fr/daj/loi-de-simplification-de-la-vie-economique-une-censure-limitee-qui-preserve-leconomie-generale-de-la-loi'],
    ratio_loi: ['Légifrance · Loi n° 2025-74 du 29 janvier 2025 (ratios de soignants)', 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000051058565/2026-11-15'],
    ratio_qe: ['Assemblée nationale · Réponse ministérielle n° 11012 (30 juin 2026)', 'https://questions.assemblee-nationale.fr/q17/17-11012QE.htm'],
    viol_loi: ['Légifrance · Loi n° 2025-1057 du 6 novembre 2025 (définition pénale du viol)', 'https://www.legifrance.gouv.fr/eli/loi/2025/11/6/JUSX2510083L/jo/texte'],
    sen_peines: ['Sénat · Faire exécuter les peines d\'emprisonnement ferme, dossier législatif', 'https://www.senat.fr/dossier-legislatif/ppl24-519.html'],
    loa: ['Sénat · Loi d\'orientation agricole n° 2025-268, dossier législatif', 'https://www.senat.fr/dossier-legislatif/pjl23-639.html'],
    eco_dem: ['economie.gouv.fr · Démarchage téléphonique : ce qui change depuis le 11 août 2026', 'https://www.economie.gouv.fr/entreprises/developper-son-entreprise/innover-et-numeriser-son-entreprise/professionnels-comment-respecter-la-reglementation-sur-le-demarchage'],
    sen_transp: ['Sénat · Sûreté dans les transports, la loi en clair', 'https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/proposition-de-loi-relative-au-renforcement-de-la-surete-dans-les-transports.html'],
    par_loi: ['Légifrance · Loi n° 2025-444 du 21 mai 2025 (scrutin municipal)', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051643176'],
    par_int: ['Ministère de l\'Intérieur · Municipales 2026 : le mode de scrutin change', 'https://www.interieur.gouv.fr/actualites/actualites-du-ministere/municipales-2026-mode-de-scrutin-change-pour-communes-de-moins-de-1-000-habitants'],
    fraude: ['Sénat · Lutte contre les fraudes sociales et fiscales, la loi en clair', 'https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/projet-de-loi-relatif-a-la-lutte-contre-les-fraudes-sociales-et-fiscales.html'],
    narco: ['Sénat · Sortir la France du piège du narcotrafic, dossier législatif', 'https://www.senat.fr/dossier-legislatif/ppl23-735.html'],
    res341: ['Légifrance · Constitution du 4 octobre 1958 (article 34-1 sur les résolutions)', 'https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006071194']
  };

  /* ---------- statuts ---------- */
  const ST = {
    vigueur: ['En vigueur', '#34d378'],
    partiel: ['En vigueur, en partie censuré', '#f5b942'],
    differe: ['Votée, entrée en vigueur à venir', '#5ab0ff'],
    attente: ['Votée, en attente du Conseil constitutionnel', '#5ab0ff'],
    navette: ['En cours au Parlement', '#9aa0c8'],
    bloque: ['Bloquée au Parlement', '#9aa0c8'],
    censure: ['Censurée par le Conseil constitutionnel', '#ff2e4d'],
    tombe: ['Tombée avec le texte', '#ff8a5c'],
    rejete: ['Rejetée : rien ne change', '#9aa0c8'],
    symbole: ['Résolution sans effet juridique', '#b48cff'],
    gouv: ['Effet politique : le gouvernement', '#2f5bff'],
    parent: ['Texte final promulgué', '#34d378']
  };

  /* ---------- fiches : ce qui s'est passé ensuite ----------
     st : statut · loi : texte final · steps : [date, étape, état ok|ko|wait|warn, source] · nums : [valeur, légende, source]
     facts : [texte, source] · sim : simulateur · src : sources principales */
  const BUDGET25 = {st: 'tombe', loi: 'Partie recettes du PLF 2025 rejetée le 12 novembre 2024',
    steps: [['12 nov. 2024', 'L\'Assemblée rejette toute la partie recettes du budget 2025 (192 pour, 362 contre) : les amendements votés tombent avec elle', 'ko', 'an_plf25'], ['4 déc. 2024', 'Censure du gouvernement Barnier', 'ko'], ['20 déc. 2024', 'Loi spéciale pour continuer à lever l\'impôt', 'ok', 'ls24'], ['14 févr. 2025', 'Budget 2025 promulgué (loi n° 2025-127), adopté via le 49.3 à partir du texte du Sénat', 'ok', 'lfi25']],
    facts: [['Un amendement voté en première lecture ne devient loi que si le texte entier aboutit. Ici, le rejet de la partie recettes a effacé tous les amendements adoptés par les députés : le budget final a été rebâti à partir de la version du Sénat.', 'an_plf25']],
    src: ['an_plf25', 'lfi25']};
  const SECU25 = {st: 'rejete', loi: 'Budget de la Sécurité sociale 2025',
    facts: [['L\'amendement ayant été rejeté, aucune taxe nouvelle n\'a été créée par ce vote.', null]], src: []};
  const RES = (x) => ({st: 'symbole', loi: x || 'Proposition de résolution (article 34-1 de la Constitution)',
    facts: [['Une résolution exprime la position de l\'Assemblée mais n\'oblige pas le gouvernement : elle ne change aucune règle de droit. Son effet est politique et diplomatique.', 'res341']], src: ['res341']});
  const CENSURE_KO = {st: 'gouv', loi: 'Motion de censure rejetée',
    facts: [['Sans la majorité absolue des députés (289 voix « pour »), la motion échoue : le gouvernement reste en place et le texte visé par le 49.3, s\'il y en a un, est considéré comme adopté.', null]], src: []};

  const F = {
    v3684: {st: 'vigueur', loi: 'Loi n° 2025-1403 du 30 décembre 2025 (LFSS 2026), article 105', sim: 'retraite',
      steps: [['12 nov. 2025', 'Vote de l\'article par les députés', 'ok'], ['16 déc. 2025', 'Adoption définitive de la LFSS 2026', 'ok', 'vp_lfss26'], ['30 déc. 2025', 'Validée par le Conseil constitutionnel (2025-899 DC) et promulguée', 'ok', 'cc_lfss26'], ['7 mai 2026', 'Décret n° 2026-345 : carrières longues, handicap, Mayotte', 'ok', 'd_retr'], ['1er sept. 2026', 'Entrée en vigueur pour les retraites prenant effet à cette date', 'ok', 'sp_retr'], ['18 nov. 2026', 'Le Sénat vote l\'annulation de la suspension dans le budget Sécu 2027', 'warn', 'sen_plfss27'], ['14 déc. 2026', 'Budget Sécu 2027 en nouvelle lecture (49.3) : la suspension reste la loi tant qu\'un autre texte n\'est pas promulgué', 'wait', 'vp_plfss27']],
      nums: [['62 ans 9 mois', 'âge légal pour les personnes nées en 1964, au lieu de 63 ans', 'sp_retr'], ['170', 'trimestres requis pour la génération 1964, au lieu de 171', 'sp_retr'], ['1969', 'première génération toujours à 64 ans et 172 trimestres', 'sp_retr'], ['+1 Md€', 'de pensions de retraite en 2027 du fait de la suspension, selon l\'annexe du budget Sécu 2027', 'sen_plfss27']],
      facts: [['Les générations 1964 à 1968 partent 3 mois plus tôt (6 mois pour les personnes nées de janvier à mars 1965). Les âges de carrière longue ont été avancés de 1 à 3 mois pour les personnes nées de décembre 1965 à 1970.', 'sp_cl'], ['C\'est une suspension, pas une abrogation : la réforme de 2023 est décalée d\'une génération. Pour financer la mesure, la CSG sur une partie des revenus du capital passe de 9,2 % à 10,6 %.', 'vp_lfss26']],
      src: ['sp_retr', 'lfss26', 'd_retr', 'sen_plfss27']},
    v4758: {st: 'vigueur', loi: 'Loi n° 2025-1403 du 30 décembre 2025 de financement de la sécurité sociale pour 2026',
      steps: [['16 déc. 2025', 'Adoption définitive par l\'Assemblée (lecture définitive)', 'ok', 'vp_lfss26'], ['30 déc. 2025', 'Conseil constitutionnel : décision 2025-899 DC', 'ok', 'cc_lfss26'], ['30 déc. 2025', 'Promulgation (JO du 31 décembre)', 'ok', 'lfss26'], ['30 mai 2026', 'Décrets du congé supplémentaire de naissance', 'ok', 'sp_naiss'], ['1er juil. 2026', 'Ouverture du congé de naissance (enfants nés depuis le 1er janvier 2026)', 'ok', 'sp_naiss'], ['1er sept. 2026', 'Suspension de la réforme des retraites appliquée', 'ok', 'sp_retr']],
      nums: [['19,4 Md€', 'déficit de la Sécurité sociale visé pour 2026', 'vp_lfss26'], ['1 à 2 mois', 'de congé de naissance indemnisé en plus, pour chaque parent', 'sp_naiss'], ['10,6 %', 'nouveau taux de CSG sur une partie des revenus du capital (9,2 % avant)', 'vp_lfss26']],
      facts: [['Prestations sociales indexées sur l\'inflation en 2026 : le gel prévu au départ a été retiré. Le doublement des franchises médicales, un temps annoncé par décret, a été abandonné.', 'vp_lfss26'], ['Le congé de naissance, prévu au 1er janvier 2026, n\'a pu ouvrir qu\'au 1er juillet 2026, le temps de publier les décrets.', 'sp_naiss']],
      src: ['lfss26', 'vp_lfss26', 'sp_naiss'], sim: 'retraite'},
    v3300: {st: 'rejete', loi: 'Amendement au budget 2026, rejeté', sim: 'zucman',
      steps: [['20 févr. 2025', 'Une première version (impôt plancher de 2 %) passe à l\'Assemblée', 'ok', 'an_zuc'], ['12 juin 2025', 'Le Sénat la rejette (188 contre, 129 pour)', 'ko', 'sen_scr_zuc'], ['31 oct. 2025', 'L\'Assemblée rejette la taxe dans le budget 2026', 'ko']],
      nums: [['1 800', 'foyers concernés selon l\'auteur de la proposition', 'sen_scr_zuc'], ['15 à 25 Md€', 'rendement estimé par Gabriel Zucman', 'sen_zuc'], ['3,5 à 5,5 Md€', 'rendement estimé par la DG Trésor après effets de comportement', 'sen_hp']],
      facts: [['Rien ne change : aucune taxe sur les patrimoines de plus de 100 M€ n\'existe. L\'écart entre les estimations tient surtout au risque d\'exil fiscal et à la valorisation des entreprises. Le rapporteur du Sénat pointait aussi un risque de censure faute de plafonnement.', 'sen_hp']],
      src: ['sen_zuc', 'sen_hp']},
    v881: {st: 'bloque', loi: 'Proposition de loi « impôt plancher de 2 % » (Sas, Autain)', sim: 'zucman',
      steps: [['20 févr. 2025', 'Adoptée en première lecture par l\'Assemblée', 'ok', 'an_zuc'], ['12 juin 2025', 'Rejetée par le Sénat (188 voix contre 129)', 'ko', 'sen_scr_zuc'], ['12 juin 2025', 'Renvoyée à l\'Assemblée en deuxième lecture, sans inscription à l\'ordre du jour depuis', 'wait', 'an_zuc']],
      nums: [['100 M€', 'seuil de patrimoine', 'sen_zuc'], ['2 %', 'impôt minimum par an sur ce patrimoine, déduction faite des impôts déjà payés', 'sen_zuc'], ['3,5 à 5,5 Md€', 'rendement estimé par la DG Trésor', 'sen_hp']],
      facts: [['Le texte n\'est pas mort mais il est à l\'arrêt : il faudrait que l\'Assemblée le réinscrive puis que les deux chambres s\'accordent.', 'an_zuc']], src: ['an_zuc', 'sen_zuc']},
    v21: {st: 'vigueur', loi: 'Loi n° 2025-127 du 14 février 2025 (budget 2025), art. 10 · prorogée par la loi n° 2026-103, art. 2', sim: 'cdhr',
      steps: [['22 oct. 2024', 'Vote de l\'article par les députés', 'ok'], ['14 févr. 2025', 'Créée par le budget 2025 pour les revenus 2025', 'ok', 'lfi25'], ['1-15 déc. 2025', 'Premier acompte versé par les foyers concernés', 'ok', 'an_cdhr'], ['19 févr. 2026', 'Prolongée tant que le déficit public dépasse 3 % du PIB', 'ok', 'imp_cdhr'], ['30 juin 2026', 'Commentaires officiels de l\'administration (BOFiP)', 'ok', 'bofip_cdhr'], ['1-15 déc. 2026', 'Deuxième acompte, sur les revenus 2026', 'ok', 'imp_cdhr']],
      nums: [['369 M€', 'acomptes encaissés en 2025, pour 2 Md€ prévus (−80 %)', 'an_cdhr'], ['7 117', 'foyers ont payé, contre 24 300 attendus', 'an_cdhr'], ['52 190 €', 'acompte moyen payé (médiane : 29 669 €)', 'an_cdhr'], ['≈ 520 M€', 'rendement total estimé sur les revenus 2025', 'an_cdhr']],
      facts: [['Le rapport de l\'Assemblée explique l\'écart par l\'anticipation : beaucoup de foyers ont distribué leurs dividendes fin 2024, avant l\'entrée en vigueur, puis les ont réduits en 2025.', 'an_cdhr']],
      src: ['an_cdhr', 'bofip_cdhr', 'imp_cdhr']},
    v20: {st: 'tombe', loi: 'Amendement « pérenniser la CDHR » au PLF 2025', sim: 'cdhr',
      steps: [['22 oct. 2024', 'Amendement adopté en première lecture', 'ok'], ['12 nov. 2024', 'Partie recettes du PLF 2025 rejetée : l\'amendement tombe', 'ko', 'an_plf25'], ['14 févr. 2025', 'La CDHR est créée, mais pour un an seulement', 'ok', 'lfi25'], ['19 févr. 2026', 'Prolongée jusqu\'au retour du déficit sous 3 % du PIB', 'ok', 'imp_cdhr']],
      facts: [['L\'idée a fini par passer sous une autre forme : sans être « permanente », la contribution s\'applique désormais sans date de fin fixe, tant que le déficit dépasse 3 % du PIB.', 'imp_cdhr']], src: ['an_plf25', 'imp_cdhr']},
    v4241: {st: 'tombe', loi: 'Loi n° 2026-103 du 19 février 2026 de finances pour 2026',
      steps: [['21 nov. 2025', 'Les députés rejettent la partie recettes : le texte part au Sénat sans leur version', 'ko'], ['26 déc. 2025', 'Loi spéciale n° 2025-1316 pour passer le 1er janvier', 'ok', 'bud_lfi26'], ['20, 23 et 30 janv. 2026', 'Trois recours au 49.3 en nouvelle lecture et lecture définitive', 'warn', 'bud_lfi26'], ['2 févr. 2026', 'Budget considéré comme adopté', 'ok', 'bud_lfi26'], ['19 févr. 2026', 'Conseil constitutionnel (2026-901 DC) et promulgation', 'ok', 'lfi26']],
      nums: [['7 sem.', 'de fonctionnement sous loi spéciale (1er janv. au 19 févr. 2026)', 'bud_lfi26'], ['4 mai 2026', 'repas à 1 € étendu à tous les étudiants, financé par ce budget', 'sp_repas']],
      facts: [['Le rejet du vote n\'a pas empêché le budget : il a été adopté sans vote, par le 49.3. Parmi ses mesures : prolongation de la CDHR, repas à 1 € pour tous les étudiants.', 'bud_lfi26']], src: ['bud_lfi26', 'lfi26']},
    v3597: {ref: 'v4758'},
    v519: {st: 'gouv', loi: 'Motion de censure adoptée (article 49.3)',
      steps: [['4 déc. 2024', 'Censure adoptée (331 voix) : première depuis 1962', 'ok'], ['5 déc. 2024', 'Michel Barnier remet sa démission', 'ok', 'bud_ls'], ['20 déc. 2024', 'Loi spéciale n° 2024-1188 : l\'État peut lever l\'impôt et emprunter, sans nouveau budget', 'ok', 'ls24'], ['14 févr. 2025', 'Budget 2025 enfin promulgué', 'ok', 'lfi25']],
      facts: [['Conséquence concrète : la France a commencé 2025 sans budget, avec les seuls « services votés » de 2024. Le budget de la Sécurité sociale visé par le 49.3 n\'a pas été adopté sous cette forme.', 'bud_ls']], src: ['bud_ls', 'ls24']},
    v3054: {st: 'gouv', loi: 'Article 49 alinéa 1 de la Constitution',
      steps: [['8 sept. 2025', 'Confiance refusée : 194 pour, 364 contre', 'ko', 'an_conf'], ['8 sept. 2025', 'Le Premier ministre doit remettre sa démission (art. 50)', 'ok', 'an_conf'], ['9 sept. 2025', 'Sébastien Lecornu nommé Premier ministre', 'ok', 'd_lecornu']],
      facts: [['Le plan d\'économies présenté par François Bayrou pour 2026 n\'a pas été repris tel quel : le budget 2026 a été bâti par le gouvernement suivant.', null]], src: ['an_conf', 'd_lecornu']},
    v1: CENSURE_KO, v693: CENSURE_KO, v3058: CENSURE_KO,
    v3260: RES('Proposition de résolution du RN sur l\'accord franco-algérien de 1968'),
    v988: RES('Proposition de résolution européenne sur l\'aide à l\'Ukraine'),
    v977: RES('Amendement à une proposition de résolution'), v968: RES('Amendement à une proposition de résolution'), v1192: RES(),
    v973: {st: 'rejete', loi: 'Amendement à une proposition de résolution', facts: [['Rejeté, et de toute façon sans effet juridique puisqu\'il portait sur une résolution.', 'res341']], src: ['res341']},
    v2957: {st: 'partiel', loi: 'Loi n° 2025-794 du 11 août 2025 « visant à lever les contraintes à l\'exercice du métier d\'agriculteur »',
      steps: [['8 juil. 2025', 'Adoption définitive (316 pour, 223 contre)', 'ok', 'vp_dupl'], ['10 juil. 2025', 'Pétition pour l\'abrogation : plus de 2 millions de signatures', 'warn', 'vp_dupl'], ['7 août 2025', 'Le Conseil constitutionnel censure la réautorisation de l\'acétamipride', 'ko', 'cc_dupl'], ['11 août 2025', 'Promulgation sans cette mesure', 'ok', 'vp_dupl'], ['11 févr. 2026', 'Débat sans vote sur la pétition à l\'Assemblée', 'ok', 'vp_dupl']],
      nums: [['2 M+', 'signatures sur la pétition de l\'Assemblée, un record', 'vp_dupl'], ['0', 'néonicotinoïde réautorisé par cette loi après la censure', 'cc_dupl']],
      facts: [['La mesure phare (dérogation à l\'interdiction des néonicotinoïdes) a été jugée trop large. Restent en vigueur les mesures sur les élevages, les réserves d\'eau (« bassines ») et les contrôles de l\'Office français de la biodiversité.', 'vp_dupl'], ['L\'acétamipride est revenu un an plus tard, dans un cadre plus étroit : voir la loi d\'urgence agricole d\'août 2026.', 'vp_urg']],
      src: ['vp_dupl', 'cc_dupl', 'an_pet'], link: 'v8427'},
    v8427: {st: 'partiel', loi: 'Loi du 18 août 2026 d\'urgence pour la protection et la souveraineté agricoles',
      steps: [['20 juil. 2026', 'Texte de compromis adopté par l\'Assemblée (296 pour, 224 contre)', 'ok', 'vp_urg'], ['21 juil. 2026', 'Adoption définitive au Sénat', 'ok', 'vp_urg'], ['14 août 2026', 'Conseil constitutionnel (2026-914 DC) : dérogation validée avec réserves, 8 dispositions censurées', 'warn', 'cc_urg'], ['18 août 2026', 'Promulgation (JO du 19 août)', 'ok', 'vp_urg']],
      nums: [['4', 'filières pouvant obtenir une dérogation : noisettes (acétamipride), betteraves, pommes, cerises (flupyradifurone)', 'vp_urg'], ['3 ans', 'au plus : dérogation d\'un an, renouvelable deux fois', 'vp_urg'], ['2 mois', 'pour que l\'Anses se prononce ; son silence vaut refus', 'cc_urg']],
      facts: [['Ce n\'est pas une réautorisation générale : chaque dérogation passe par un avis de l\'Anses, qui peut aussi la limiter à certains territoires (réserve du Conseil constitutionnel).', 'cc_urg']],
      src: ['vp_urg', 'cc_urg'], link: 'v2957'},
    v852: {st: 'vigueur', loi: 'Loi n° 2025-188 du 27 février 2025 visant à protéger la population des risques liés aux PFAS',
      steps: [['20 févr. 2025', 'Adoption définitive', 'ok'], ['27 févr. 2025', 'Promulgation', 'ok', 'pfas_loi'], ['28 déc. 2025', 'Décret n° 2025-1376 : seuils et exceptions', 'ok', 'pfas_d'], ['1er janv. 2026', 'Interdiction des PFAS dans les cosmétiques, farts, vêtements et chaussures', 'ok', 'pfas_min'], ['25 juin 2026', 'Décret n° 2026-545 sur la redevance', 'ok', 'pfas_qe'], ['1er sept. 2026', 'Redevance due par les industriels qui rejettent des PFAS dans l\'eau', 'ok', 'pfas_qe'], ['1er janv. 2030', 'Interdiction étendue à tous les textiles (sauf usages essentiels)', 'wait', 'pfas_min']],
      nums: [['100 €', 'par tranche de 100 g de PFAS rejetés dans l\'eau', 'pfas_loi'], ['28', 'PFAS soumis à la redevance', 'pfas_qe'], ['10 M€', 'rendement annuel estimé de la redevance', 'pfas_qe'], ['12 mois', 'pour écouler les stocks fabriqués avant 2026', 'pfas_d']],
      facts: [['Sont exemptés les équipements de protection (pompiers, militaires) et les vêtements contenant au moins 20 % de matière recyclée. Une carte publique des mesures de PFAS dans l\'eau est mise à jour chaque mois.', 'pfas_min']],
      src: ['pfas_loi', 'pfas_d', 'pfas_qe', 'pfas_app']},
    v8280: {st: 'vigueur', loi: 'Loi n° 2026-794 du 18 août 2026 relative au droit à l\'aide à mourir',
      steps: [['27 mai 2025', 'Adoption en première lecture à l\'Assemblée', 'ok', 'sen_amm'], ['28 janv. 2026', 'Rejet au Sénat en première lecture', 'ko', 'sen_amm'], ['2 juin 2026', 'Échec de la commission mixte paritaire', 'ko', 'sen_amm'], ['15 juil. 2026', 'Lecture définitive : l\'Assemblée a le dernier mot (291 pour, 241 contre)', 'ok', 'vp_amm'], ['14 août 2026', 'Conseil constitutionnel : conforme, avec 3 réserves (2026-910 DC)', 'ok', 'cc_amm'], ['18 août 2026', 'Promulgation (JO du 19 août)', 'ok', 'vp_amm'], ['En cours', 'Décrets d\'application : suivre l\'état d\'application au Sénat', 'wait', 'app_amm']],
      nums: [['0', 'article censuré par le Conseil constitutionnel', 'cc_amm'], ['3', 'réserves : majeurs protégés, clause de conscience étendue aux pharmaciens, refus possible d\'un établissement privé', 'cc_amm']],
      facts: [['Conditions : être majeur, français ou résident stable, atteint d\'une affection grave et incurable engageant le pronostic vital, en phase avancée ou terminale. La personne s\'administre la substance, ou se la fait administrer si elle ne le peut pas physiquement.', 'cc_amm'], ['Une loi distincte sur l\'accès aux soins palliatifs a été promulguée le 26 mai 2026.', 'vp_amm']],
      src: ['vp_amm', 'cc_amm', 'sen_amm', 'app_amm']},
    v2107: {ref: 'v8280'}, v1886: {ref: 'v8280'},
    v7488: {st: 'rejete', loi: 'Amendement à la loi sur l\'aide à mourir', facts: [['La loi promulguée le 18 août 2026 ne contient pas cette interdiction.', 'vp_amm']], src: ['vp_amm'], link: 'v8280'},
    v7987: {st: 'attente', loi: 'Proposition de loi « présomption de légitime défense pour les forces de l\'ordre »',
      steps: [['7 juil. 2026', 'Adoptée par l\'Assemblée', 'ok', 'sen_ld'], ['20 nov. 2026', 'Adoptée sans modification par le Sénat : vote définitif', 'ok', 'sen_ld'], ['25 et 27 nov. 2026', 'Conseil constitutionnel saisi par des députés et des sénateurs (2026-916 DC)', 'wait', 'sen_ld'], ['À venir', 'Décision du Conseil, puis promulgation éventuelle', 'wait']],
      facts: [['Si elle est validée, policiers et gendarmes qui font usage de leur arme seront présumés l\'avoir fait dans un cas autorisé et de façon proportionnée. C\'est une présomption simple : elle peut être renversée par toute preuve contraire pendant l\'enquête.', 'sen_ld']], src: ['sen_ld']},
    v8037: {st: 'vigueur', loi: 'Loi n° 2026-798 du 18 août 2026 dite « RIPOST »',
      steps: [['8 juil. 2026', 'Amendement adopté par les députés', 'ok'], ['21 juil. 2026', 'Adoption définitive de la loi', 'ok', 'vp_ripost'], ['14 août 2026', 'Conseil constitutionnel : volet rave-parties jugé conforme (12 autres articles censurés)', 'ok', 'cc_ripost'], ['20 août 2026', 'Entrée en vigueur', 'ok', 'vp_ripost']],
      nums: [['2 ans', 'de prison et 30 000 € d\'amende pour l\'organisation d\'une rave illégale', 'vp_ripost'], ['500 €', 'amende forfaitaire pour la participation (jusqu\'à 6 mois et 7 500 € devant un juge)', 'vp_ripost']],
      facts: [['Avant la loi, organiser une rave non déclarée était une simple contravention et y participer n\'était pas puni.', 'vp_ripost']], src: ['vp_ripost', 'cc_ripost']},
    v8278: {st: 'vigueur', loi: 'Loi n° 2026-798 du 18 août 2026 (RIPOST), article 29',
      steps: [['15 juil. 2026', 'Amendement du gouvernement adopté', 'ok'], ['14 août 2026', 'Conseil constitutionnel : article 29 conforme', 'ok', 'cc_ripost'], ['20 août 2026', 'Entrée en vigueur en droit', 'ok', 'vp_ripost'], ['Fin 2027', 'Inscription effective prévue, une fois le nouveau logiciel du casier en service', 'wait', 'qe_afd']],
      nums: [['3 ans', 'de mention au bulletin n° 2 après paiement de l\'amende', 'vp_ripost'], ['0', 'amende forfaitaire délictuelle réellement inscrite au casier à ce jour, faute de liaison informatique', 'qe_afd']],
      facts: [['Le bulletin n° 2 est consulté par certains employeurs et administrations (fonction publique, sécurité privée, transport…). Mais le ministère de la Justice indique que l\'enregistrement n\'est pas encore techniquement possible : il est planifié pour fin 2027, sans reprise des amendes passées.', 'qe_afd']], src: ['vp_ripost', 'qe_afd']},
    v738: {st: 'vigueur', loi: 'Loi du 12 mai 2025 visant à renforcer les conditions d\'accès à la nationalité française à Mayotte',
      steps: [['6 févr. 2025', 'Adoption en première lecture à l\'Assemblée', 'ok', 'vp_may'], ['8 avr. 2025', 'Adoption définitive', 'ok', 'vp_may'], ['7 mai 2025', 'Conseil constitutionnel : conforme, avec une réserve (2025-881 DC)', 'ok', 'cc_may'], ['12 mai 2025', 'Promulgation', 'ok', 'vp_may']],
      nums: [['2', 'parents (et non plus un) doivent résider régulièrement en France à la naissance, sauf famille monoparentale', 'vp_may'], ['1 an', 'de résidence régulière exigée, au lieu de 3 mois', 'vp_may']],
      facts: [['Le Conseil constitutionnel admet cette différence avec la métropole au titre de l\'article 73 de la Constitution, qui permet d\'adapter les lois aux contraintes particulières des départements d\'outre-mer.', 'cc_may']], src: ['vp_may', 'cc_may']},
    v697: {st: 'rejete', loi: 'Amendement à la loi sur la nationalité à Mayotte', facts: [['La suppression totale du droit du sol à Mayotte n\'a pas été votée. La loi finale durcit seulement ses conditions.', 'vp_may']], src: ['vp_may'], link: 'v738'},
    v580: {st: 'vigueur', loi: 'Loi n° 2025-176 du 24 février 2025 d\'urgence pour Mayotte',
      steps: [['22 janv. 2025', 'Adoption à l\'Assemblée', 'ok'], ['24 févr. 2025', 'Promulgation', 'ok', 'may_urg']],
      facts: [['La loi crée un établissement public chargé de coordonner la reconstruction et assouplit les règles d\'urbanisme pour reconstruire les bâtiments détruits par les intempéries survenues entre le 13 décembre 2024 et le 13 mai 2025.', 'may_urg']], src: ['may_urg']},
    v606: {st: 'vigueur', loi: 'Mesure reprise dans la loi n° 2026-103 du 19 février 2026 (budget 2026)', sim: 'repas',
      steps: [['23 janv. 2025', 'Proposition de loi adoptée en première lecture', 'ok'], ['19 févr. 2026', 'La mesure est financée par le budget 2026', 'ok', 'sp_repas'], ['4 mai 2026', 'Repas à 1 € ouvert à tous les étudiants dans les Crous', 'ok', 'sp_repas'], ['Rentrée 2026', 'Fréquentation en hausse de 48 % par rapport à la rentrée 2025', 'warn', 'crous_sept']],
      nums: [['5,49 M', 'repas à 1 € servis entre le 4 mai et fin août 2026', 'crous_aout'], ['8 €', 'coût réel moyen d\'un repas, dont 7 € pris en charge par l\'État', 'crous_aout'], ['+48 %', 'de repas servis à la rentrée 2026 (+1,3 million)', 'crous_sept'], ['143 M€', 'supplémentaires annoncés dans le budget 2027', 'crous_sept']],
      facts: [['Avant le 4 mai 2026, les étudiants non boursiers payaient 3,30 €. Face à l\'afflux, le Cnous a demandé à chaque Crous de fixer une capacité maximale soutenable par restaurant.', 'sp_repas']],
      src: ['sp_repas', 'crous_aout', 'crous_sept', 'mesr_cop']},
    v8704: {st: 'navette', loi: 'Proposition de loi intégrale contre les violences sexistes et sexuelles, article 46',
      steps: [['9 oct. 2026', 'Premier vote : congé rejeté (77 contre 74)', 'ko'], ['13 oct. 2026', 'Congé rétabli (213 pour, 111 contre), puis texte adopté en première lecture', 'ok', 'an_vss'], ['À venir', 'Examen au Sénat', 'wait']],
      nums: [['10 jours', 'de congé payé, fractionnables, sur justificatif (plainte, attestation médicale ou associative)', 'an_vss']],
      facts: [['Rien ne s\'applique encore : le Sénat peut modifier ou supprimer l\'article avant une éventuelle adoption définitive.', 'an_vss']], src: ['an_vss']},
    v8640: {ref: 'v8704'},
    v2190: {st: 'censure', loi: 'Article 37 de la loi de simplification de la vie économique',
      steps: [['28 mai 2025', 'Suppression des ZFE votée (98 pour, 51 contre)', 'ok'], ['14-15 avr. 2026', 'Adoption définitive de la loi avec cet article', 'ok', 'eco_zfe'], ['21 mai 2026', 'Censure comme « cavalier législatif » (2026-903 DC)', 'ko', 'cc_zfe'], ['26 mai 2026', 'Loi n° 2026-403 promulguée sans l\'article 37', 'ok', 'eco_zfe'], ['8 oct. 2026', 'Nouvelle proposition d\'abrogation débattue, sans vote final', 'wait', 'vp_zfe']],
      nums: [['25', 'ZFE toujours en vigueur', 'vp_zfe'], ['25 / 84', 'articles de la loi censurés en tout ou partie', 'eco_zfe']],
      facts: [['Le Conseil n\'a pas jugé le fond : la suppression n\'avait simplement aucun lien avec le texte initial. Une loi dédiée pourrait encore les supprimer. En attendant, l\'obligation de créer une ZFE dans les agglomérations de plus de 150 000 habitants demeure.', 'vp_zfe']],
      src: ['cc_zfe', 'eco_zfe', 'vp_zfe']},
    v6183: {st: 'rejete', loi: 'Amendement du gouvernement à la loi de simplification', facts: [['Le compromis (ZFE facultatives) a été rejeté ; la suppression a ensuite été censurée. Les ZFE restent obligatoires.', 'cc_zfe']], src: ['cc_zfe'], link: 'v2190'},
    v600: {st: 'differe', loi: 'Loi n° 2025-74 du 29 janvier 2025 relative à un nombre minimum de soignants par patient hospitalisé',
      steps: [['23 janv. 2025', 'Adoption définitive', 'ok'], ['29 janv. 2025', 'Promulgation', 'ok', 'ratio_loi'], ['Juil. 2025', 'Haute autorité de santé saisie pour proposer les premiers ratios', 'ok', 'ratio_qe'], ['1er janv. 2027', 'Entrée en vigueur prévue par la loi, ratios fixés par décret', 'wait', 'ratio_loi']],
      facts: [['À ce jour, aucun ratio n\'est fixé : le gouvernement attend les propositions de la HAS. La loi impose un décret avant le 1er janvier 2027.', 'ratio_qe']], src: ['ratio_loi', 'ratio_qe']},
    v1202: {st: 'vigueur', loi: 'Loi n° 2025-1057 du 6 novembre 2025 modifiant la définition pénale du viol',
      steps: [['1er avr. 2025', 'Adoption en première lecture à l\'Assemblée', 'ok'], ['23 oct. 2025', 'Adoption définitive', 'ok', 'viol_loi'], ['6 nov. 2025', 'Promulgation, sans décret nécessaire', 'ok', 'viol_loi']],
      facts: [['Le viol est désormais défini comme un acte sexuel non consenti. Le consentement doit être libre et éclairé, spécifique, préalable et révocable ; il ne peut être déduit du seul silence ou de l\'absence de réaction.', 'viol_loi']], src: ['viol_loi']},
    v1199: {st: 'rejete', loi: 'Amendement à la loi sur le consentement', facts: [['La loi promulguée ne mentionne pas spécifiquement le retrait non consenti du préservatif.', 'viol_loi']], src: ['viol_loi'], link: 'v1202'},
    v1262: {st: 'bloque', loi: 'Proposition de loi visant à faire exécuter les peines d\'emprisonnement ferme',
      steps: [['3 avr. 2025', 'Adoption à l\'Assemblée', 'ok', 'sen_peines'], ['1er juil. 2025', 'Texte modifié par le Sénat', 'ok', 'sen_peines'], ['1er avr. 2026', 'En deuxième lecture, la commission des lois de l\'Assemblée rejette le texte', 'ko', 'sen_peines']],
      facts: [['Les règles de 2019 sur l\'aménagement des courtes peines restent donc en vigueur.', 'sen_peines']], src: ['sen_peines']},
    v1242: {st: 'rejete', loi: 'Amendement à la loi sur l\'exécution des peines', facts: [['Rejeté, et le texte lui-même est à l\'arrêt.', 'sen_peines']], src: ['sen_peines'], link: 'v1262'},
    v844: {st: 'partiel', loi: 'Loi n° 2025-268 du 24 mars 2025 d\'orientation pour la souveraineté alimentaire et agricole',
      steps: [['19 févr. 2025', 'Texte de compromis adopté par l\'Assemblée', 'ok'], ['20 févr. 2025', 'Adoption définitive au Sénat', 'ok', 'loa'], ['20 mars 2025', 'Conseil constitutionnel : partiellement conforme (2025-876 DC)', 'warn', 'loa'], ['24 mars 2025', 'Promulgation', 'ok', 'loa']],
      facts: [['La loi érige l\'agriculture en « intérêt général majeur » et prépare le renouvellement des générations d\'agriculteurs. La loi Duplomb puis la loi d\'urgence de 2026 l\'ont complétée.', 'loa']], src: ['loa'], link: 'v2957'},
    v898: {st: 'vigueur', loi: 'Mesure reprise dans la loi du 30 juin 2025 contre toutes les fraudes aux aides publiques',
      steps: [['6 mars 2025', 'Proposition de loi adoptée à l\'unanimité des votants', 'ok'], ['30 juin 2025', 'Le principe du consentement préalable est inscrit dans la loi anti-fraudes', 'ok', 'eco_dem'], ['11 août 2026', 'Fin du démarchage sans accord préalable ; Bloctel supprimé', 'ok', 'eco_dem']],
      nums: [['1 an', 'durée maximale du consentement donné à un démarcheur, sans reconduction tacite', 'eco_dem']],
      facts: [['Deux exceptions : un appel lié à un contrat en cours, ou la vente de journaux. Le démarchage reste interdit, même avec accord, pour la rénovation énergétique et le compte personnel de formation.', 'eco_dem']], src: ['eco_dem']},
    v1041: {st: 'partiel', loi: 'Loi n° 2025-379 du 28 avril 2025 relative au renforcement de la sûreté dans les transports',
      steps: [['18 mars 2025', 'Adoption définitive', 'ok', 'sen_transp'], ['24 avr. 2025', 'Conseil constitutionnel : partiellement conforme (2025-878 DC)', 'warn', 'sen_transp'], ['28 avr. 2025', 'Promulgation', 'ok', 'sen_transp']],
      facts: [['Les agents de sûreté de la SNCF et de la RATP peuvent faire des palpations sans arrêté préfectoral quand des éléments objectifs le justifient, retirer les objets dangereux et poursuivre un contrevenant sur la voie publique.', 'sen_transp']], src: ['sen_transp']},
    v1304: {st: 'vigueur', loi: 'Loi n° 2025-444 du 21 mai 2025 harmonisant le mode de scrutin aux municipales',
      steps: [['7 avr. 2025', 'Adoption définitive', 'ok', 'par_loi'], ['15 mai 2025', 'Conseil constitutionnel : conforme (2025-883 DC)', 'ok', 'par_loi'], ['21 mai 2025', 'Promulgation', 'ok', 'par_loi'], ['15 et 22 mars 2026', 'Premières municipales avec listes paritaires partout', 'ok', 'par_int']],
      nums: [['25 000', 'communes de moins de 1 000 habitants concernées (70 % des communes)', 'par_int'], ['37,6 %', 'de femmes dans leurs conseils avant la réforme', 'par_int']],
      facts: [['Fin du panachage : on vote pour une liste complète, alternant femmes et hommes. Une liste peut compter jusqu\'à deux candidats de moins que le nombre de sièges.', 'par_int']], src: ['par_loi', 'par_int']},
    v5868: {st: 'parent', loi: 'Loi n° 2026-534 du 25 juin 2026 relative à la lutte contre les fraudes sociales et fiscales',
      steps: [['30 mars 2026', 'Amendement adopté en séance', 'ok'], ['11 mai 2026', 'Adoption définitive du projet de loi', 'ok', 'fraude'], ['18 juin 2026', 'Conseil constitutionnel : partiellement conforme (2026-904 DC)', 'warn', 'fraude'], ['25 juin 2026', 'Promulgation', 'ok', 'fraude']],
      facts: [['La loi élargit l\'accès des caisses de sécurité sociale aux données patrimoniales et les échanges d\'informations entre organismes. Vérifiez sur Légifrance la rédaction finale de chaque article : la commission mixte paritaire a pu modifier l\'amendement.', 'fraude']], src: ['fraude']},
    v1119: {st: 'parent', loi: 'Loi n° 2025-532 du 13 juin 2025 visant à sortir la France du piège du narcotrafic',
      steps: [['21 mars 2025', 'Amendement adopté à l\'unanimité', 'ok'], ['29 avr. 2025', 'Adoption définitive', 'ok', 'narco'], ['12 juin 2025', 'Conseil constitutionnel : partiellement conforme (2025-885 DC)', 'warn', 'narco'], ['13 juin 2025', 'Promulgation', 'ok', 'narco']],
      facts: [['La loi crée notamment un parquet national anticriminalité organisée. Vérifiez sur Légifrance la rédaction finale de l\'article : il a pu évoluer en commission mixte paritaire.', 'narco']], src: ['narco']},
    v1102: {st: 'rejete', loi: 'Amendement à la loi narcotrafic', facts: [['La loi promulguée le 13 juin 2025 ne donne pas accès aux messageries chiffrées.', 'narco']], src: ['narco'], link: 'v1119'},
    v1110: {st: 'rejete', loi: 'Amendement à la loi narcotrafic', facts: [['Aucune suspension des allocations familiales n\'a été adoptée par ce vote.', 'narco']], src: ['narco']},
    v10: BUDGET25, v30: BUDGET25, v36: BUDGET25, v50: BUDGET25, v271: BUDGET25, v273: BUDGET25,
    v221: SECU25, v228: SECU25, v232: SECU25
  };
  const get = id => { let f = F[id]; let n = 0; while (f && f.ref && n++ < 3) f = F[f.ref]; return f; };

  /* ---------- simulateurs ---------- */
  const fmt = n => Math.round(n).toLocaleString('fr-FR');
  const eur = n => fmt(n) + ' €';
  const ag = m => { const y = Math.floor(m / 12), r = m % 12; return y + ' ans' + (r ? ' et ' + r + ' mois' : ''); };
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  // âge légal et trimestres, avant (réforme 2023) / depuis le 1er sept. 2026 (LFSS 2026)
  function rRetraite(y, m) {
    const A = (a, b) => a * 12 + b;
    if (y < 1961 || (y === 1961 && m < 9)) return null;
    if (y === 1961) return [[A(62, 3), 169], [A(62, 3), 169]];
    if (y === 1962) return [[A(62, 6), 169], [A(62, 6), 169]];
    if (y === 1963) return [[A(62, 9), 170], [A(62, 9), 170]];
    if (y === 1964) return [[A(63, 0), 171], [A(62, 9), 170]];
    if (y === 1965) return m <= 3 ? [[A(63, 3), 172], [A(62, 9), 170]] : [[A(63, 3), 172], [A(63, 0), 171]];
    if (y === 1966) return [[A(63, 6), 172], [A(63, 3), 172]];
    if (y === 1967) return [[A(63, 9), 172], [A(63, 6), 172]];
    if (y === 1968) return [[A(64, 0), 172], [A(63, 9), 172]];
    return [[A(64, 0), 172], [A(64, 0), 172]];
  }
  // carrière longue, début d'activité avant 20 ans (décret du 7 mai 2026)
  function rLongue(y, m) {
    const A = (a, b) => a * 12 + b;
    if (y < 1964) return null;
    if (y === 1964) return [A(60, 6), A(60, 6)];
    if (y === 1965) return m === 12 ? [A(60, 9), A(60, 8)] : [A(60, 9), A(60, 9)];
    if (y === 1966) return [A(61, 0), A(60, 9)];
    if (y === 1967) return [A(61, 3), A(61, 0)];
    if (y === 1968) return [A(61, 6), A(61, 3)];
    if (y === 1969) return [A(61, 9), A(61, 6)];
    if (y === 1970) return [A(62, 0), A(61, 9)];
    return [A(62, 0), A(62, 0)];
  }
  const depart = (y, m, months) => { const t = y * 12 + (m - 1) + months + 1; return MOIS[t % 12] + ' ' + Math.floor(t / 12); };
  function outRetraite(f) {
    const y = +f.y.value, m = +f.m.value, cl = f.cl.checked;
    if (!y || y < 1940 || y > 2010) return '<p>Indiquez votre année de naissance.</p>';
    const r = rRetraite(y, m);
    if (!r) return `<p>Né(e) avant septembre 1961 : vous n'êtes pas concerné(e) par la réforme de 2023 ni par sa suspension (âge légal : 62 ans).</p>`;
    const [o, n] = r, gain = o[0] - n[0], gt = o[1] - n[1];
    let h = `<div class="ppi-res"><div><small>Avant la suspension</small><b>${ag(o[0])}</b><span>${o[1]} trimestres · départ au plus tôt en ${depart(y, m, o[0])}</span></div><div class="ppi-new"><small>Depuis le 1er sept. 2026</small><b>${ag(n[0])}</b><span>${n[1]} trimestres · départ au plus tôt en ${depart(y, m, n[0])}</span></div></div>`;
    h += `<p class="ppi-verdict">${gain || gt ? `La suspension vous fait gagner <b>${gain ? gain + ' mois' : ''}${gain && gt ? ' et ' : ''}${gt ? gt + ' trimestre' + (gt > 1 ? 's' : '') + ' de cotisation' : ''}</b>.` : 'La suspension ne change rien pour vous.'}</p>`;
    if (cl) { const l = rLongue(y, m); h += l ? `<p>Carrière longue (début avant 20 ans) : ${ag(l[1])}${l[0] !== l[1] ? ` au lieu de ${ag(l[0])}` : ' (inchangé)'}, sous réserve d'avoir assez de trimestres cotisés.</p>` : '<p>Carrière longue : consultez votre simulation sur info-retraite.fr pour votre génération.</p>'; }
    h += '<p class="ppi-note">Règles valables pour une pension prenant effet depuis le 1er septembre 2026. Le budget de la Sécurité sociale 2027, encore en discussion, pourrait les modifier. Le départ est fixé au plus tôt le 1er jour du mois suivant l\'âge atteint. Pour un calcul personnel : info-retraite.fr.</p>';
    return h;
  }
  function outCdhr(f) {
    const R = +f.r.value || 0, couple = f.c.value === '2', pac = +f.p.value || 0, ir = +f.i.value || 0;
    const S = couple ? 500000 : 250000, D = couple ? 660000 : 330000;
    if (R <= S) return `<p class="ppi-verdict">Sous le seuil de ${eur(S)} de revenu de référence : <b>pas de CDHR</b>.</p>`;
    const cehr = couple ? 0.03 * Math.max(0, Math.min(R, 1e6) - 5e5) + 0.04 * Math.max(0, R - 1e6) : 0.03 * Math.max(0, Math.min(R, 5e5) - 2.5e5) + 0.04 * Math.max(0, R - 5e5);
    const T = 0.2 * R, dec = R <= D ? Math.max(0, T - 0.825 * (R - S)) : 0, A = T - dec;
    const B = ir + cehr + 1500 * pac + (couple ? 12500 : 0), c = Math.max(0, A - B);
    return `<div class="ppi-res"><div><small>Impôt minimal visé</small><b>${eur(A)}</b><span>20 % du revenu${dec ? `, après décote de ${eur(dec)}` : ''}</span></div><div><small>Déjà pris en compte</small><b>${eur(B)}</b><span>impôt sur le revenu + CEHR estimée (${eur(cehr)})${pac || couple ? ' + majorations famille' : ''}</span></div><div class="ppi-new"><small>CDHR estimée</small><b>${eur(c)}</b><span>acompte de décembre : 95 %, soit ${eur(0.95 * c)}</span></div></div><p class="ppi-note">Estimation simplifiée d'après la formule officielle (BOFiP) : la CEHR est calculée sans lissage et l'impôt saisi doit inclure les réductions et crédits d'impôt réintégrés. Simulateur officiel sur impots.gouv.fr.</p>`;
  }
  function outZucman(f) {
    const P = (+f.w.value || 0) * 1e6, t = +f.t.value || 0;
    if (P < 1e8) return `<p class="ppi-verdict">Sous 100 M€ de patrimoine : <b>vous n'auriez rien payé</b>, comme plus de 99,99 % des foyers.</p>`;
    const d = Math.max(0, 0.02 * P - t);
    return `<div class="ppi-res"><div><small>2 % du patrimoine</small><b>${eur(0.02 * P)}</b></div><div><small>Impôts déjà payés</small><b>${eur(t)}</b></div><div class="ppi-new"><small>Vous auriez dû en plus</small><b>${eur(d)}</b></div></div><p class="ppi-note">Calcul hypothétique : la taxe a été rejetée et ne s'applique pas. Impôts déduits : impôt sur le revenu, IFI et une partie des prélèvements sociaux.</p>`;
  }
  function outRepas(f) {
    const n = +f.n.value || 0, w = +f.w.value || 0, b = f.b.checked;
    const g = b ? 0 : n * w * 2.3;
    return b ? '<p class="ppi-verdict">Boursier ou en situation de précarité, vous payiez déjà 1 € : <b>rien ne change pour vous</b>, si ce n\'est le dîner à 1 € là où le Crous est ouvert le soir.</p>'
      : `<div class="ppi-res"><div><small>Avant le 4 mai 2026</small><b>${eur(n * w * 3.3)}</b><span>${n * w} repas à 3,30 €</span></div><div class="ppi-new"><small>Depuis</small><b>${eur(n * w)}</b><span>à 1 € le repas</span></div></div><p class="ppi-verdict">Économie : <b>${eur(g)} par an</b>.</p><p class="ppi-note">Un repas à 1 € par service (midi ou soir), compte Izly actif obligatoire. Coût réel moyen d'un repas : 8 €.</p>`;
  }
  const SIM = {
    retraite: {t: 'Et pour moi ? Mon âge de départ', f: `<label>Mois de naissance<select name="m">${MOIS.map((x, i) => `<option value="${i + 1}"${i === 5 ? ' selected' : ''}>${x}</option>`).join('')}</select></label><label>Année<input name="y" type="number" inputmode="numeric" min="1940" max="2010" value="1965"></label><label class="ppi-ck"><input name="cl" type="checkbox"> J'ai commencé à travailler avant 20 ans</label>`, o: outRetraite, s: ['sp_retr', 'sp_cl']},
    cdhr: {t: 'Et pour moi ? Suis-je concerné par l\'impôt minimal de 20 % ?', f: `<label>Revenu fiscal de référence (€)<input name="r" type="number" inputmode="numeric" min="0" step="10000" value="400000"></label><label>Foyer<select name="c"><option value="1">Personne seule</option><option value="2">Couple marié ou pacsé</option></select></label><label>Personnes à charge<input name="p" type="number" min="0" max="10" value="0"></label><label>Impôt sur le revenu payé (€)<input name="i" type="number" inputmode="numeric" min="0" step="1000" value="50000"></label>`, o: outCdhr, s: ['bofip_cdhr', 'imp_cdhr']},
    zucman: {t: 'Et si la taxe Zucman était passée ?', f: `<label>Patrimoine net (millions d'€)<input name="w" type="number" inputmode="numeric" min="0" step="10" value="150"></label><label>Impôts payés dans l'année (€)<input name="t" type="number" inputmode="numeric" min="0" step="10000" value="500000"></label>`, o: outZucman, s: ['sen_zuc']},
    repas: {t: 'Et pour moi ? Ce que je gagne avec le repas à 1 €', f: `<label>Repas au Crous par semaine<input name="n" type="number" min="0" max="14" value="4"></label><label>Semaines de cours par an<input name="w" type="number" min="0" max="52" value="30"></label><label class="ppi-ck"><input name="b" type="checkbox"> Je suis boursier</label>`, o: outRepas, s: ['sp_repas']}
  };
  const simHtml = k => { const s = SIM[k]; if (!s) return ''; return `<form class="ppi-sim" data-ppisim="${k}" onsubmit="return false"><h4>${esc(s.t)}</h4><div class="ppi-f">${s.f}</div><div class="ppi-out" aria-live="polite"></div><div class="ppi-s">${s.s.map(srcA).join(' · ')}</div></form>`; };
  const fillSims = root => (root || document).querySelectorAll('form[data-ppisim]').forEach(f => { const o = f.querySelector('.ppi-out'); if (o && !o.dataset.on) { o.dataset.on = 1; o.innerHTML = SIM[f.dataset.ppisim].o(f.elements); } });
  const onInput = e => { const f = e.target.closest && e.target.closest('form[data-ppisim]'); if (!f) return; f.querySelector('.ppi-out').innerHTML = SIM[f.dataset.ppisim].o(f.elements); };
  document.addEventListener('input', onInput); document.addEventListener('change', onInput);
  new MutationObserver(() => fillSims()).observe(document.documentElement, {childList: true, subtree: true});

  /* ---------- rendu ---------- */
  const srcA = k => S[k] ? `<a href="${esc(S[k][1])}" target="_blank" rel="noopener">${esc(S[k][0])} ↗</a>` : '';
  const badge = st => { const s = ST[st] || ST.vigueur; return `<span class="ppi-b" style="--c:${s[1]}">${esc(s[0])}</span>`; };
  const ICON = {ok: '✓', ko: '✕', wait: '…', warn: '!'};
  const steps = f => f.steps ? `<ol class="ppi-tl">${f.steps.map(([d, l, s, k]) => `<li class="ppi-${s}"><i aria-hidden="true">${ICON[s] || '·'}</i><time>${esc(d)}</time><span>${esc(l)}${k && S[k] ? ` <a href="${esc(S[k][1])}" target="_blank" rel="noopener" aria-label="Source : ${esc(S[k][0])}">source ↗</a>` : ''}</span></li>`).join('')}</ol>` : '';
  const nums = f => f.nums ? `<div class="ppi-nums">${f.nums.map(([v, l, k]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span>${k && S[k] ? `<a href="${esc(S[k][1])}" target="_blank" rel="noopener">${esc(S[k][0].split(' · ')[0])} ↗</a>` : ''}</div>`).join('')}</div>` : '';
  const facts = f => f.facts ? f.facts.map(([t, k]) => `<p class="ppi-fact">${esc(t)}${k && S[k] ? ` <a href="${esc(S[k][1])}" target="_blank" rel="noopener">${esc(S[k][0].split(' · ')[0])} ↗</a>` : ''}</p>`).join('') : '';
  const linkTo = f => f.link ? `<p class="ppi-fact"><a href="#votes-${esc(f.link)}">Voir aussi : ${esc(window.PP?.scrutins?.find(x => x.id === f.link)?.title || 'le vote lié')} →</a></p>` : '';

  function card(sc) {
    const f = get(sc.id);
    if (!f) return sc.res === 'Rejeté' ? `<div class="ppi-card"><h4>Et après ?</h4>${badge('rejete')}<p class="ppi-fact">Ce vote n'a pas fait entrer la mesure dans la loi.</p></div>` : '';
    return `<div class="ppi-card"><div class="ppi-h"><h4>Et après ? Ce qui a vraiment changé</h4>${badge(f.st)}</div><p class="ppi-loi">${esc(f.loi)}</p>${steps(f)}${nums(f)}${facts(f)}${linkTo(f)}${f.sim ? simHtml(f.sim) : ''}${f.src && f.src.length ? `<div class="ppi-s">${f.src.map(srcA).join(' · ')}</div>` : ''}<p class="ppi-maj">Suivi au ${MAJ} · sources officielles</p></div>`;
  }

  let filt = 'all';
  const ORDER = ['vigueur', 'partiel', 'parent', 'differe', 'attente', 'navette', 'bloque', 'censure', 'tombe', 'gouv', 'rejete', 'symbole'];
  function view() {
    const sc = (window.PP?.scrutins || []).map(s => ({s, f: get(s.id)})).filter(x => x.f && x.f.steps);
    const seen = new Set(), list = sc.filter(x => { if (seen.has(x.f)) return false; seen.add(x.f); return true; });
    const cnt = {}; list.forEach(x => cnt[x.f.st] = (cnt[x.f.st] || 0) + 1);
    const shown = list.filter(x => filt === 'all' || x.f.st === filt).sort((a, b) => ORDER.indexOf(a.f.st) - ORDER.indexOf(b.f.st));
    return `<section class="ppi-view"><div class="sh"><div><h2>Et après ? Ce que les votes ont vraiment changé</h2><p>Un vote à l'Assemblée n'est qu'une étape. Pour ${list.length} textes majeurs, suivez la suite : Sénat, Conseil constitutionnel, promulgation, décrets, puis les chiffres d'application publiés par l'administration. Sources officielles uniquement, suivi au ${MAJ}.</p></div></div>
      <div class="ppi-sum">${ORDER.filter(k => cnt[k]).map(k => `<button data-ppif="${k}" aria-pressed="${filt === k}" style="--c:${ST[k][1]}"><b>${cnt[k]}</b>${esc(ST[k][0])}</button>`).join('')}${filt !== 'all' ? '<button data-ppif="all" aria-pressed="false"><b>×</b>Tout voir</button>' : ''}</div>
      <h3 class="ppi-h3">Et pour moi ?</h3><div class="ppi-sims">${['retraite', 'repas', 'cdhr', 'zucman'].map(simHtml).join('')}</div>
      <h3 class="ppi-h3">Le suivi texte par texte</h3>
      <div class="ppi-list">${shown.map(({s, f}) => `<article class="ppi-card"><div class="ppi-h"><h4><a href="#votes-${esc(s.id)}">${esc(s.title)}</a></h4>${badge(f.st)}</div><p class="ppi-loi">Vote du ${esc(s.date)} · ${esc(s.res)} · ${esc(f.loi)}</p>${steps(f)}${nums(f)}${facts(f)}${f.src && f.src.length ? `<div class="ppi-s">${f.src.map(srcA).join(' · ')}</div>` : ''}</article>`).join('')}</div>
      <p class="src" style="margin-top:14px;line-height:1.5">Comment lire : « en vigueur » signifie que la mesure s'applique ; « en partie censuré » qu'une partie du texte a été annulée par le Conseil constitutionnel ; « tombée avec le texte » qu'un amendement voté a disparu parce que le texte entier a été rejeté. Les chiffres viennent de rapports parlementaires, de l'administration fiscale, des ministères et des opérateurs (Crous). Un oubli, une erreur ? Les liens « source » permettent de vérifier chaque étape.</p></section>`;
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ppif]'); if (!b) return; filt = b.dataset.ppif === filt ? 'all' : b.dataset.ppif; const v = document.querySelector('.ppi-view'); if (v) { v.outerHTML = view(); } });

  /* ---------- styles ---------- */
  const css = `.ppi-card{margin:14px 0;padding:16px 18px;border-radius:18px;background:var(--glass);border:1px solid var(--edge)}
.ppi-card h4{margin:0;font:800 16px Archivo,Inter,sans-serif}.ppi-card h4 a{color:inherit;text-decoration:none}.ppi-card h4 a:hover{text-decoration:underline}
.ppi-h{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;margin-bottom:6px}
.ppi-b{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:99px;font:700 12px Inter,sans-serif;border:1px solid var(--c);color:var(--ink);background:color-mix(in srgb,var(--c) 16%,transparent)}
.ppi-b:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--c)}
.ppi-loi{margin:0 0 10px;color:var(--mute);font-size:13px}
.ppi-tl{list-style:none;margin:8px 0 12px;padding:0 0 0 4px;border-left:2px solid var(--edge)}
.ppi-tl li{position:relative;display:grid;grid-template-columns:110px 1fr;gap:10px;padding:4px 0 6px 18px;font-size:14px;line-height:1.4}
.ppi-tl i{position:absolute;left:-11px;top:5px;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font:800 11px Inter,sans-serif;font-style:normal;background:var(--bg);border:2px solid #9aa0c8}
.ppi-tl .ppi-ok i{border-color:#34d378;color:#34d378}.ppi-tl .ppi-ko i{border-color:#ff2e4d;color:#ff2e4d}.ppi-tl .ppi-warn i{border-color:#f5b942;color:#f5b942}.ppi-tl .ppi-wait i{border-style:dashed;color:var(--mute)}
.ppi-tl time{color:var(--mute);font-size:12.5px;font-weight:600}.ppi-tl a,.ppi-fact a,.ppi-s a,.ppi-nums a{color:var(--mute);font-size:12px}
.ppi-nums{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin:10px 0}
.ppi-nums div{padding:10px 12px;border-radius:14px;border:1px solid var(--edge);display:flex;flex-direction:column;gap:3px}
.ppi-nums b{font:800 22px Archivo,Inter,sans-serif;line-height:1.1}.ppi-nums span{font-size:13px;line-height:1.35}
.ppi-fact{margin:8px 0;font-size:14px;line-height:1.5}
.ppi-s{margin-top:10px;font-size:12px;line-height:1.6;color:var(--mute)}
.ppi-maj{margin:8px 0 0;font-size:11.5px;color:var(--mute)}
.ppi-sim{margin:12px 0;padding:14px;border-radius:16px;border:1px dashed var(--edge);background:color-mix(in srgb,var(--blue) 7%,transparent)}
.ppi-sim h4{margin:0 0 10px}.ppi-f{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:flex-end}
.ppi-f label{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--mute);font-weight:600}
.ppi-f input,.ppi-f select{font:600 15px Inter,sans-serif;color:var(--ink);background:var(--glass);border:1px solid var(--edge);border-radius:10px;padding:8px 10px;min-width:120px}
.ppi-f select option{color:#111}.ppi-f .ppi-ck{flex-direction:row;align-items:center;gap:8px;color:var(--ink)}.ppi-f .ppi-ck input{min-width:0;width:18px;height:18px}
.ppi-res{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:12px 0 6px}
.ppi-res div{padding:10px 12px;border-radius:14px;border:1px solid var(--edge);display:flex;flex-direction:column;gap:2px}
.ppi-res small{color:var(--mute);font-size:12px}.ppi-res b{font:800 22px Archivo,Inter,sans-serif}.ppi-res span{font-size:12.5px;color:var(--mute)}
.ppi-res .ppi-new{border-color:#34d378;background:color-mix(in srgb,#34d378 10%,transparent)}
.ppi-verdict{margin:6px 0;font-size:15px}.ppi-note{margin:6px 0 0;font-size:12px;color:var(--mute);line-height:1.45}
.ppi-out p{margin:6px 0}
.ppi-sum{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 18px}
.ppi-sum button{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:14px;border:1px solid var(--edge);background:var(--glass);color:var(--ink);font:600 13px Inter,sans-serif;cursor:pointer;border-left:4px solid var(--c,var(--edge))}
.ppi-sum button[aria-pressed=true]{background:color-mix(in srgb,var(--c) 22%,transparent)}.ppi-sum b{font:800 18px Archivo,Inter,sans-serif}
.ppi-h3{font:800 20px Archivo,Inter,sans-serif;margin:22px 0 4px}
.ppi-sims{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:4px 14px}
@media (max-width:560px){.ppi-tl li{grid-template-columns:1fr;gap:0}.ppi-res b,.ppi-nums b{font-size:19px}}`;
  const st = document.createElement('style'); st.id = 'ppi-css'; st.textContent = css; document.head.appendChild(st);

  window.PPI = {card, view, has: id => !!get(id), F, S};
})();
