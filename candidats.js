/* Politique+ — fiches candidats approfondies (parcours, programme par thème, citations, évolutions, vidéos, votes à l'Assemblée).
   Règle : les citations entre guillemets sont reproduites telles que publiées par la source indiquée (média, date, lien).
   Les mesures de programme et les « évolutions » sont des résumés de la rédaction, chacun relié à sa source. Relevé du 16 décembre 2026. */
(function () {
const S = {
  // Wikipédia (parcours)
  w_lp: { m: "Wikipédia, Marine Le Pen", u: "https://fr.wikipedia.org/wiki/Marine_Le_Pen" },
  w_jlm: { m: "Wikipédia, Jean-Luc Mélenchon", u: "https://fr.wikipedia.org/wiki/Jean-Luc_M%C3%A9lenchon" },
  w_ep: { m: "Wikipédia, Édouard Philippe", u: "https://fr.wikipedia.org/wiki/%C3%89douard_Philippe" },
  w_rg: { m: "Wikipédia, Raphaël Glucksmann", u: "https://fr.wikipedia.org/wiki/Rapha%C3%ABl_Glucksmann" },
  w_dl: { m: "Wikipédia, David Lisnard", u: "https://fr.wikipedia.org/wiki/David_Lisnard" },
  w_ga: { m: "Wikipédia, Gabriel Attal", u: "https://fr.wikipedia.org/wiki/Gabriel_Attal" },
  w_br: { m: "Wikipédia, Bruno Retailleau", u: "https://fr.wikipedia.org/wiki/Bruno_Retailleau" },
  // Le Pen
  lp_appel: { m: "Cour d'appel de Paris, communiqué", d: "7 juil. 2026", u: "https://www.cours-appel.justice.fr/sites/default/files/2026-07/20260707%20-%20CA%20Paris%20-%20CP.pdf" },
  lp_fi_appel: { m: "franceinfo", d: "7 juil. 2026", u: "https://www.franceinfo.fr/politique/front-national/affaire-des-assistants-fn-au-parlement-europeen/ineligibilite-peine-de-prison-pourquoi-la-condamnation-de-marine-le-pen-a-ete-reduite-en-appel_8098121.html" },
  lp_cass: { m: "Public Sénat", d: "11 déc. 2026", u: "https://www.publicsenat.fr/actualites/politique/presidentielle-2027-le-calendrier-judiciaire-de-marine-le-pen-laisse-au-conseil-constitutionnel-le-soin-de-trancher-la-question-de-son-ineligibilite" },
  lp_ret: { m: "Le Monde", d: "17 nov. 2026", u: "https://www.lemonde.fr/politique/article/2026/11/17/presidentielle-2027-marine-le-pen-presente-sa-reforme-des-retraites-et-promet-que-des-centaines-de-milliers-de-travailleurs-partiront-plus-tot-qu-avec-la-reforme-borne_6812963_823448.html" },
  lp_140: { m: "France 24 / AFP", d: "6 oct. 2026", u: "https://www.france24.com/fr/info-en-continu/20261006-140-milliards-d-%C3%A9conomies-ce-qu-il-faut-retenir-de-l-intervention-de-marine-le-pen" },
  lp_reuters: { m: "Reuters", d: "6 oct. 2026", u: "https://www.reuters.com/world/europe/french-far-right-presidential-candidate-marine-le-pens-main-budget-proposals-2026-10-06" },
  lp_livret: { m: "RN, livret « La France entreprend »", d: "2026", u: "https://rassemblementnational.fr/documents/WEB-GRN-LIVRET-ENTREPRISE.pdf" },
  lp_ppl: { m: "Assemblée nationale, PPL constitutionnelle n° 2120", d: "25 janv. 2024", u: "https://www.assemblee-nationale.fr/dyn/16/textes/l16b2120_proposition-loi.pdf" },
  lp_te: { m: "Toute l'Europe", d: "9 déc. 2026", u: "https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-des-nations-de-marine-le-pen/" },
  lp_conv: { m: "The Conversation", d: "6 déc. 2026", u: "https://theconversation.com/le-pen-ou-melenchon-a-lelysee-quelles-consequences-pour-lukraine-et-la-securite-europeenne-297173" },
  lp_otan_lm: { m: "Le Monde", d: "4 déc. 2026", u: "https://www.lemonde.fr/international/article/2026/12/04/presidentielle-2027-les-declarations-sur-l-otan-de-marine-le-pen-et-de-jean-luc-melenchon-inquietent-les-allies-de-la-france_6818202_3210.html" },
  lp_otan_fi: { m: "franceinfo, Vrai ou faux", d: "6 mars 2025", u: "https://www.franceinfo.fr/vrai-ou-fake/vrai-ou-faux-marine-le-pen-n-a-t-elle-vraiment-jamais-voulu-quitter-l-otan-comme-l-assure-jean-philippe-tanguy_7113573.html" },
  lp_ps22: { m: "Public Sénat", d: "14 avr. 2022", u: "https://www.publicsenat.fr/actualites/politique/sur-l-europe-marine-le-pen-a-t-elle-vraiment-change-202482" },
  lp_henin: { m: "Discours d'Hénin-Beaumont (marinelepen.com)", d: "13 sept. 2026", u: "https://marinelepen.com/actualites/discours-de-marine-le-pen-a-henin-beaumont" },
  lp_e1: { m: "Europe 1 / CNews", d: "15 oct. 2026", u: "http://www.europe1.fr/politique/en-direct-interdiction-du-voile-ia-exclusion-des-eleves-responsables-de-degradations-ce-quil-faut-retenir-de-linterview-de-marine-le-pen-dans-objectif-elysee-2027-1151948" },
  // Mélenchon
  m_ch2: { m: "L'Avenir en commun, partie 2", d: "6 nov. 2026", u: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2" },
  m_sec: { m: "L'Avenir en commun, partie 3", d: "6 nov. 2026", u: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1" },
  m_6e: { m: "L'Avenir en commun, partie 5", d: "6 nov. 2026", u: "https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre1" },
  m_ue: { m: "L'Avenir en commun, partie 6", d: "6 nov. 2026", u: "https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre1" },
  m_otan: { m: "L'Avenir en commun, partie 6 ch. 2", d: "6 nov. 2026", u: "https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre2/" },
  m_nuc: { m: "L'Opinion", d: "9 nov. 2026", u: "https://www.lopinion.fr/politique/sur-le-nucleaire-jean-luc-melenchon-et-raphael-glucksmann-face-a-leurs-contradictions" },
  m_lcp: { m: "LCP", d: "6 nov. 2026", u: "https://lcp.fr/actualites/presidentielle-2027-ce-qui-change-dans-le-nouveau-programme-de-jean-luc-melenchon-444841" },
  m_bourget_fi: { m: "franceinfo", d: "7 nov. 2026", u: "https://www.franceinfo.fr/elections/presidentielle/reportage-nous-allons-gagner-au-bourget-jean-luc-melenchon-devoile-son-programme-pour-2027-et-poursuit-sa-demonstration-de-force_8272679.html" },
  m_x: { m: "Jean-Luc Mélenchon sur X", d: "24 juin 2026", u: "https://x.com/JLMelenchon/status/2069836316183810338" },
  m_otan22: { m: "Le Monde", d: "25 mars 2022", u: "https://www.lemonde.fr/election-presidentielle-2022/article/2022/03/25/jean-luc-melenchon-marine-le-pen-et-fabien-roussel-repoussent-leur-ambition-de-sortir-la-france-de-l-otan-a-la-fin-de-la-guerre-en-ukraine_6119175_6059010.html" },
  m_candid: { m: "Toute l'Europe", d: "3 déc. 2026", u: "https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-qui-sont-les-candidats-deja-declares" },
  m_eco: { m: "L'Internaute", d: "11 déc. 2026", u: "https://www.linternaute.com/actualite/politique/10536198-candidats-a-la-presidentielle-la-liste-des-candidats-declares-pour-2027-a-jour-decembre-2026/" },
  // Philippe
  ep_ret: { m: "edouardphilippe.fr, Retraites", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/retraites" },
  ep_cpt: { m: "edouardphilippe.fr, Finances publiques", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/comptes-publics" },
  ep_ent: { m: "edouardphilippe.fr, Entreprises", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/entreprises" },
  ep_imm: { m: "edouardphilippe.fr, Immigration", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/immigration" },
  ep_sec: { m: "edouardphilippe.fr, Sécurité", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/securite" },
  ep_jus: { m: "edouardphilippe.fr, Justice", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/justice" },
  ep_def: { m: "edouardphilippe.fr, Défense", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/defense" },
  ep_trav: { m: "edouardphilippe.fr, Travail", d: "nov. 2026", u: "https://edouardphilippe.fr/programme/travail" },
  ep_hv: { m: "edouardphilippe.fr, « L'Heure de vérité »", d: "8 oct. 2026", u: "https://edouardphilippe.fr/actualites/trois-principales-annonces-dedouard-philippe-a-lheure-de-verite" },
  ep_ecole: { m: "franceinfo", d: "18 nov. 2026", u: "https://www.franceinfo.fr/politique/edouard-philippe/priorite-donnee-a-l-ecole-retablissement-des-comptes-publics-edouard-philippe-met-en-lumiere-plusieurs-mesures-de-son-programme-presidentiel_8287970.html" },
  ep_lm: { m: "Le Monde", d: "29 sept. 2026", u: "https://www.lemonde.fr/politique/article/2026/09/29/retraites-edouard-philippe-propose-de-porter-progressivement-la-duree-de-cotisation-a-45-ans-et-l-age-de-depart-a-65-ans_6785597_823448.html" },
  ep_ps: { m: "Public Sénat", d: "29 sept. 2026", u: "https://www.publicsenat.fr/actualites/politique/retraites-edouard-philippe-sort-du-bois-et-propose-un-age-de-depart-a-65-ans" },
  ep_fi: { m: "franceinfo", d: "30 sept. 2026", u: "https://www.franceinfo.fr/economie/retraite/reforme-des-retraites/changement-de-systeme-passage-a-60-ou-a-65-ans-capitalisation-que-proposent-les-principaux-candidats-a-l-election-presidentielle-pour-les-retraites_8215784.html" },
  ep_lp: { m: "Le Parisien", d: "12 sept. 2026", u: "https://www.leparisien.fr/politique/presidentielle-2027-qui-sont-les-candidats-qui-pourrait-se-lancer-dans-la-course-notre-suivi-en-temps-reel-12-09-2026-KQJ4A7QVERCNJCLGCJGJYY2O74.php" },
  // Glucksmann
  rg_als: { m: "L'Alsace (groupe EBRA)", d: "18 nov. 2026", u: "https://www.lalsace.fr/elections/2026/11/18/retraites-age-de-depart-repartition-ou-capitalisation-ce-que-proposent-les-candidats" },
  rg_euro: { m: "Euronews", d: "6 déc. 2026", u: "https://fr.euronews.com/2026/12/06/presidentielle-2027-raphael-glucksmann-joue-gros-pour-son-premier-grand-meeting" },
  rg_livret: { m: "Livret « Révolution écologique »", d: "9 nov. 2026", u: "https://glucks2027.fr/wp-content/uploads/2026/11/livret_progr_revolution_ecologique_2027.pdf" },
  rg_acte1: { m: "Place publique, « Acte I »", d: "23 juin 2025", u: "https://place-publique.eu/document/3Ari5O0s5O1L4iK1uyUhI0/pp-acte-un.pdf" },
  rg_meeting: { m: "franceinfo", d: "6 déc. 2026", u: "https://www.franceinfo.fr/elections/reportage-ca-donne-de-l-energie-raphael-glucksmann-pour-son-premier-grand-meeting-a-paris-remobilise-ses-soutiens-et-espere-lancer-sa-campagne_8317170.html" },
  rg_fi_ret: { m: "franceinfo", d: "30 sept. 2026", u: "https://www.franceinfo.fr/economie/retraite/reforme-des-retraites/changement-de-systeme-passage-a-60-ou-a-65-ans-capitalisation-que-proposent-les-principaux-candidats-a-l-election-presidentielle-pour-les-retraites_8215784.html" },
  rg_prim: { m: "Toute l'Europe", d: "3 déc. 2026", u: "https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-qui-sont-les-candidats-deja-declares" },
  // Lisnard
  dl_lcp: { m: "LCP", d: "14 déc. 2026", u: "https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793" },
  dl_imm: { m: "Nouvelle Énergie, programme Immigration", d: "2026", u: "https://unenouvelleenergie.fr/notre-programme/immigration/" },
  dl_eco: { m: "Nouvelle Énergie, programme École", d: "juil. 2026", u: "https://unenouvelleenergie.fr/notre-programme/education/" },
  dl_amb: { m: "Nouvelle Énergie, « Nouvelle ambition française »", d: "2026", u: "https://unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/" },
  dl_dest: { m: "Nouvelle Énergie, « Être maître de notre destin »", d: "2026", u: "https://unenouvelleenergie.fr/notre-programme/etre-maitre-de-notre-destin/" },
  dl_civ: { m: "Nouvelle Énergie, « Renouveau civique »", d: "2026", u: "https://unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/" },
  dl_dna: { m: "DNA", d: "8 déc. 2026", u: "http://www.dna.fr/elections/2026/12/08/fonction-publique-emplois-et-immigration-les-mesures-cles-du-programme-de-david-lisnard" },
  dl_lm: { m: "Le Monde", d: "31 mars 2026", u: "https://www.lemonde.fr/politique/article/2026/03/31/david-lisnard-maire-de-cannes-quitte-lr-et-se-declare-candidat-pour-la-presidentielle-de-2027_6675703_823448.html" },
  dl_lyon: { m: "LCP", d: "13 déc. 2026", u: "https://lcp.fr/actualites/a-lyon-david-lisnard-fait-le-plein-et-veut-faire-voler-en-eclats-le-scenario-d-un-duel" },
  dl_bfm: { m: "BFMTV (YouTube)", d: "13 déc. 2026", u: "https://www.youtube.com/watch?v=j6AsqJDVFQk" },
  dl_vp: { m: "Le Monde", d: "28 juin 2025", u: "https://www.lemonde.fr/politique/article/2025/06/28/organigramme-elargi-mais-discours-muscle-bruno-retatailleau-veut-mettre-lr-en-ordre-de-marche_6616310_823448.html" },
  // Attal
  ga_brut: { m: "attalpresident.fr, « Droit au brut »", d: "déc. 2026", u: "https://attalpresident.fr/programme/mesures/droit-au-brut" },
  ga_1000: { m: "attalpresident.fr", d: "déc. 2026", u: "https://attalpresident.fr/programme/mesures/mille-euros-par-nouveau-ne" },
  ga_dette: { m: "attalpresident.fr, « Résorber la dette »", d: "déc. 2026", u: "https://attalpresident.fr/programme/urgences/resorber-la-dette-publique" },
  ga_prog: { m: "attalpresident.fr, programme", d: "12 déc. 2026", u: "https://attalpresident.fr/programme" },
  ga_quot: { m: "attalpresident.fr, quotas migratoires", d: "6 sept. 2026", u: "https://attalpresident.fr/programme/mesures/quotas-migratoires-revises" },
  ga_pts: { m: "attalpresident.fr, immigration à points", d: "30 mai 2026", u: "https://attalpresident.fr/programme/mesures/immigration-systeme-a-points" },
  ga_ue: { m: "Public Sénat", d: "17 sept. 2026", u: "https://publicsenat.fr/actualites/politique/gabriel-attal-veut-construire-les-etats-unis-deurope-proposition-choc-pour-relancer-lideal-europeen" },
  ga_jdd: { m: "Le JDD", d: "1er août 2026", u: "https://lejdd.fr/politique/exclusif-gabriel-attal-je-propose-la-plus-grande-reforme-institutionnelle-depuis-1958-180333" },
  ga_ia: { m: "attalpresident.fr, plan France 2040", d: "déc. 2026", u: "https://attalpresident.fr/programme/mesures/plan-france-2040" },
  ga_livret: { m: "Livret « Prenons un temps d'avance »", d: "2 déc. 2026", u: "https://doc.parti.re/2026/Un%20temps%20d'avance.pdf" },
  ga_fi: { m: "franceinfo", d: "30 sept. 2026", u: "https://www.franceinfo.fr/economie/retraite/reforme-des-retraites/changement-de-systeme-passage-a-60-ou-a-65-ans-capitalisation-que-proposent-les-principaux-candidats-a-l-election-presidentielle-pour-les-retraites_8215784.html" },
  ga_als: { m: "L'Alsace, citant le JDD", d: "18 nov. 2026", u: "https://www.lalsace.fr/elections/2026/11/18/retraites-age-de-depart-repartition-ou-capitalisation-ce-que-proposent-les-candidats" },
  ga_lcp: { m: "LCP", d: "2 déc. 2026", u: "http://lcp.fr/actualites/jusqu-a-noel-pour-decider-gabriel-attal-fixe-une-echeance-pour-la-primaire-et-donne" },
  ga_tv5: { m: "TV5Monde / AFP", d: "2 déc. 2026", u: "https://information.tv5monde.com/france/presidentielle-attal-veut-donner-un-temps-davance-la-france-et-justifie-les-raisons-de-sa-candidature-2847591" },
  ga_lm: { m: "Le Monde", d: "22 mai 2026", u: "https://www.lemonde.fr/politique/article/2026/05/22/presidentielle-2027-gabriel-attal-officialise-sa-candidature-en-aveyron-en-esperant-s-eloigner-de-l-heritage-d-emmanuel-macron_6692277_823448.html" },
  ga_jdd_ret: { m: "Le JDD", d: "29 sept. 2026", u: "https://www.lejdd.fr/politique/retraites-ce-que-proposent-les-candidats-a-la-presidentielle-184728" },
  // Retailleau
  br_inst: { m: "avecretailleau.fr, Institutions", d: "2026", u: "https://avecretailleau.fr/projet/theme/institutions" },
  br_ret: { m: "avecretailleau.fr, Retraites", d: "15 oct. 2026", u: "https://avecretailleau.fr/projet/mesure/d" },
  br_ret_fi: { m: "franceinfo", d: "22 sept. 2026", u: "https://www.franceinfo.fr/politique/bruno-retailleau/s-il-est-elu-bruno-retailleau-veut-instaurer-un-age-minimal-de-depart-a-la-retraite-a-63-ans-le-taux-plein-a-65_8205254.html" },
  br_197: { m: "Public Sénat", d: "12 oct. 2026", u: "https://www.publicsenat.fr/actualites/economie/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu" },
  br_30: { m: "avecretailleau.fr", d: "24 sept. 2026", u: "https://avecretailleau.fr/projet/mesure/rendre-30-milliards-d-euros-aux-salaries-et-aux-entreprises" },
  br_1623: { m: "avecretailleau.fr", d: "11 sept. 2026", u: "https://avecretailleau.fr/projet/mesure/rapprocher-le-brut-du-net-avec-le-seuil-zero-cotisation" },
  br_70: { m: "avecretailleau.fr", d: "2026", u: "https://avecretailleau.fr/projet/mesure/plafonner-les-aides-sociales-a-70-du-smic" },
  br_240: { m: "avecretailleau.fr", d: "oct. 2026", u: "https://avecretailleau.fr/projet/mesure/verser-240-euros-par-mois-par-enfant-mineur" },
  br_presta: { m: "avecretailleau.fr", d: "2026", u: "https://avecretailleau.fr/projet/mesure/conditionner-les-prestations-sociales-a-cinq-ans-de-sejour" },
  br_quot: { m: "avecretailleau.fr", d: "2026", u: "https://avecretailleau.fr/projet/mesure/faire-fixer-par-la-loi-des-quotas-migratoires" },
  br_sol_lm: { m: "Le Monde", d: "8 sept. 2026", u: "https://www.lemonde.fr/politique/article/2026/09/08/bruno-retailleau-souhaite-supprimer-le-droit-du-sol-par-referendum_6768586_823448.html" },
  br_sol_fig: { m: "Le Figaro", d: "1er juil. 2026", u: "https://www.lefigaro.fr/politique/presidentielle-2027-bruno-retailleau-durcit-le-ton-sur-l-immigration-et-se-dit-favorable-a-la-suppression-du-droit-du-sol-20260701" },
  br_succ: { m: "L'Opinion, repris par republicains.fr", d: "26 août 2026", u: "https://republicains.fr/actualites/2026/08/26/je-serai-le-president-qui-baissera-les-impots-de-succession/" },
  br_ecole: { m: "avecretailleau.fr", d: "2026", u: "https://avecretailleau.fr/projet/mesure/concentrer-le-primaire-et-le-college-sur-les-savoirs" },
  br_cour: { m: "republicains.fr", d: "2 sept. 2026", u: "https://republicains.fr/actualites/2026/09/02/en-france-la-seule-cour-supreme-cest-le-peuple-je-lui-donnerai-le-dernier-mot/" },
  br_ue: { m: "Le Monde, entretien", d: "30 sept. 2026", u: "https://www.lemonde.fr/politique/article/2026/09/30/bruno-retailleau-le-probleme-de-l-europe-c-est-qu-elle-a-donne-le-sentiment-aux-peuples-de-contourner-la-democratie_6785971_823448.html" },
  br_ain: { m: "La Voix de l'Ain (meeting de Polliat)", d: "4 déc. 2026", u: "https://www.lavoixdelain.fr/bruno-retailleau-etait-en-meeting-a-polliat" },
  br_fi_portrait: { m: "franceinfo, portraits", d: "8 oct. 2026", u: "https://www.franceinfo.fr/elections/presidentielle/portraits-qui-sont-les-candidats-declares-a-l-election-presidentielle-de-2027_8208032.html" },
  br_lr: { m: "CNews", d: "10 nov. 2026", u: "https://www.cnews.fr/france/2026-11-10/presidentielle-2027-qui-sont-les-candidats-en-lice-1621746" },
  br_ruine: { m: "franceinfo (vidéo)", d: "8 juil. 2026", u: "https://www.franceinfo.fr/politique/bruno-retailleau/video-elle-ruinera-le-pays-bruno-retailleau-tacle-marine-le-pen-apres-la-condamnation-de-la-candidate-du-rn-a-la-presidentielle-en-appel_8100068.html" }
};

// t = texte ; s = clé de source. Thèmes communs à tous les candidats pour permettre la comparaison.
const TH = ["Retraites", "Salaires & pouvoir d'achat", "Impôts & dette", "Immigration", "Sécurité & justice", "Europe & défense", "Écologie & énergie", "École", "Institutions", "Famille & social"];
const PROPMAP = { "Énergie": "Écologie & énergie", "Travail": "Salaires & pouvoir d'achat", "Fiscalité": "Impôts & dette", "Retraites": "Retraites", "Santé": "Famille & social" };

const F = {
  lepen: {
    born: "1968-08-05", place: "Neuilly-sur-Seine (Hauts-de-Seine)", edu: "Maîtrise de droit (Paris II-Assas), avocate", runs: "4e candidature : 2012 (17,9 %), 2017 et 2022 (battue au second tour)",
    bio: [
      { y: "1968", t: "Naît à Neuilly-sur-Seine, fille de Jean-Marie Le Pen, fondateur du Front national.", s: "w_lp" },
      { y: "2004", t: "Élue députée européenne, mandat qu'elle conserve jusqu'en 2017.", s: "w_lp" },
      { y: "2011", t: "Succède à son père à la présidence du Front national (16 janvier).", s: "w_lp" },
      { y: "2017", t: "Qualifiée pour le second tour de la présidentielle face à Emmanuel Macron ; élue députée du Pas-de-Calais en juin.", s: "w_lp" },
      { y: "2018", t: "Le Front national devient le Rassemblement national.", s: "w_lp" },
      { y: "2022", t: "De nouveau au second tour de la présidentielle ; prend la présidence du groupe RN à l'Assemblée.", s: "w_lp" },
      { y: "2025", t: "31 mars : condamnée en première instance pour détournement de fonds publics (assistants parlementaires), cinq ans d'inéligibilité avec exécution provisoire.", s: "lp_fi_appel" },
      { y: "2026", t: "7 juillet : condamnée en appel à 3 ans de prison dont 1 ferme (bracelet) et 45 mois d'inéligibilité dont 30 avec sursis, ce qui la rend éligible. Candidate le soir même, elle se pourvoit en cassation.", s: "lp_appel" },
      { y: "2027", t: "Examen du pourvoi annoncé pour le 4 mars ; le Conseil constitutionnel arrêtera la liste des candidats en mars.", s: "lp_cass" }
    ],
    prog: [
      { th: "Retraites", t: "Abroger la réforme de 2023 au 1er janvier 2028 ; départ entre 60 et 62 ans selon l'âge du premier emploi, avec 40 à 42 annuités, et création d'un pilier de capitalisation.", s: "lp_ret" },
      { th: "Impôts & dette", t: "140 Md€ d'économies nettes d'ici 2032, 30 Md€ de baisses d'impôts, déficit sous 3 % en 2030 et « règle d'or » inscrite dans la Constitution par référendum.", s: "lp_140" },
      { th: "Salaires & pouvoir d'achat", t: "Permettre aux entreprises d'augmenter de 10 % les salaires jusqu'à 3 SMIC en exonérant cette hausse de cotisations patronales pendant 3 à 5 ans.", s: "lp_livret" },
      { th: "Écologie & énergie", t: "Baisser de 30 % le prix de l'électricité en l'alignant sur les coûts de production français, TVA à 5,5 % sur l'énergie, EDF reconstituée avec RTE et Enedis.", s: "lp_livret" },
      { th: "Immigration", t: "Inscrire la priorité nationale et un nouveau droit des étrangers dans la Constitution, par un référendum.", s: "lp_ppl" },
      { th: "Immigration", t: "Priorité nationale dans l'attribution des logements sociaux : à dossiers comparables, une famille française servie avant une famille étrangère.", s: "lp_henin" },
      { th: "Europe & défense", t: "Une « Europe des nations » : pas de sortie de l'UE, mais pouvoir rendu aux États, refus de tout nouvel élargissement.", s: "lp_te" },
      { th: "Europe & défense", t: "Plafonner la contribution nette de la France au budget européen à 5 Md€ par an.", s: "lp_reuters" },
      { th: "Europe & défense", t: "Rester dans l'OTAN mais quitter son commandement intégré une fois la guerre en Ukraine terminée ; pas de nouveau financement pour l'Ukraine.", s: "lp_conv" },
      { th: "École", t: "Exclure les élèves de plus de 16 ans auteurs de dégradations ou de menaces ; faire payer les familles pour les dégâts.", s: "lp_e1" }
    ],
    quotes: [
      { t: "Pour préserver notre système de retraites, il doit être réparé, restauré et ajusté aux enjeux de notre époque", s: "lp_ret", ctx: "Présentation de sa réforme des retraites au siège du RN" },
      { t: "La France devient l'objet de toutes les inquiétudes des investisseurs internationaux", s: "lp_140", ctx: "Présentation de son plan budgétaire" }
    ],
    evol: [
      { k: "Revirement", sujet: "L'euro et l'Union européenne", steps: [
        { d: "2017", t: "Son programme prévoit le « rétablissement d'une monnaie nationale adaptée à notre économie ».", s: "lp_ps22" },
        { d: "Avril 2022", t: "Le Frexit n'est nullement notre projet, nous voulons réformer l'Union européenne de l'intérieur", q: 1, s: "lp_ps22" },
        { d: "Déc. 2026", t: "Elle ne propose pas de sortir de l'UE mais de rendre le pouvoir aux nations (« Europe des nations »).", s: "lp_te" } ] },
      { k: "Inflexion", sujet: "L'OTAN", steps: [
        { d: "2014", t: "Propose de quitter l'OTAN, qualifiée d'« excroissance américaine » et de « vestige de la guerre froide ».", s: "lp_otan_lm" },
        { d: "2017 et 2022", t: "Ses programmes ne prévoient plus que la sortie du commandement militaire intégré.", s: "lp_otan_fi" },
        { d: "Déc. 2026", t: "Nous sommes dans l'Otan, nous avons accepté le principe de l'article 5. […] Je ne souhaite pas sortir de l'Otan.", q: 1, s: "lp_lci", note: "La sortie du commandement intégré est repoussée à la fin de la guerre en Ukraine." } ] }
    ],
    vids: [
      { t: "Discours d'Orléans, en intégralité", d: "25 oct. 2026", m: "YouTube", u: "https://www.youtube.com/watch?v=3jM21BgsATw" },
      { t: "Entretien sur l'OTAN (lien cité par The Conversation)", d: "2026", m: "Dailymotion", u: "https://www.dailymotion.com/video/xaasb4a" }
    ],
    dep: "Marine Le Pen"
  },
  melenchon: {
    born: "1951-08-19", place: "Tanger (Maroc)", edu: "Études de philosophie et de lettres (Besançon), ancien enseignant", runs: "4e candidature : 2012 (11,1 %), 2017 (19,6 %), 2022 (21,95 %, 3e)",
    bio: [
      { y: "1951", t: "Naît à Tanger, dans une famille de pieds-noirs.", s: "w_jlm" },
      { y: "1986", t: "Devient sénateur de l'Essonne (jusqu'en 2000, puis de 2004 à 2010).", s: "w_jlm" },
      { y: "2000", t: "Ministre délégué à l'Enseignement professionnel dans le gouvernement Jospin (jusqu'en 2002).", s: "w_jlm" },
      { y: "2009", t: "Après avoir quitté le PS, préside le Parti de gauche ; élu député européen.", s: "w_jlm" },
      { y: "2016", t: "Fonde La France insoumise.", s: "w_jlm" },
      { y: "2017", t: "Élu député des Bouches-du-Rhône, préside le groupe LFI à l'Assemblée jusqu'en 2021.", s: "w_jlm" },
      { y: "2022", t: "3e de la présidentielle avec près de 22 % ; ne se représente pas aux législatives.", s: "m_candid" },
      { y: "2026", t: "3 mai : annonce sa 4e candidature. 7 novembre : présente au Bourget la nouvelle édition de L'Avenir en commun.", s: "m_candid" },
      { y: "Déc. 2026", t: "Les Écologistes approuvent un accord de coalition et Marine Tondelier se rallie à sa candidature.", s: "m_eco" }
    ],
    prog: [
      { th: "Salaires & pouvoir d'achat", t: "SMIC porté immédiatement à 1 700 € net, salaires indexés sur l'inflation ; blocage des prix des produits de première nécessité.", s: "m_ch2" },
      { th: "Impôts & dette", t: "Impôt sur le revenu à 14 tranches, ISF rétabli avec un volet climatique, taxe Zucman de 2 % sur les patrimoines de plus de 100 M€, héritage maximal de 12 M€.", s: "m_ch2" },
      { th: "Retraites", t: "Abroger la réforme des 64 ans, puis revenir à la retraite à 60 ans à taux plein pour 40 annuités.", s: "m_sec" },
      { th: "Salaires & pouvoir d'achat", t: "Passer aux 32 heures dans les métiers pénibles ou de nuit et favoriser leur généralisation.", s: "m_sec" },
      { th: "Institutions", t: "Convoquer une Assemblée constituante par référendum pour passer à la 6e République.", s: "m_6e" },
      { th: "Europe & défense", t: "Ni sortie de l'UE ni de l'euro, mais appliquer le programme « même si cela n'est pas permis par les traités » (principe de non-régression écologique et sociale).", s: "m_ue" },
      { th: "Europe & défense", t: "Quitter immédiatement le commandement intégré de l'OTAN, puis l'Alliance par étapes.", s: "m_otan" },
      { th: "Écologie & énergie", t: "100 % d'énergies renouvelables « au plus tard en 2060 », abandon des nouveaux EPR2, réacteurs arrêtés à 60 ans au plus.", s: "m_nuc" },
      { th: "Impôts & dette", t: "Modifier le statut de la BCE pour qu'elle puisse acheter de la dette publique sans passer par les banques privées.", s: "m_lcp" }
    ],
    quotes: [
      { t: "Faites ce que vous voulez, mais nous allons nous battre jusqu'à la dernière seconde et à la fin, nous allons gagner", s: "m_bourget_fi", ctx: "Meeting du Bourget" },
      { t: "Et je ne mettrai pas d'eau dans mon vin, ce programme, ce qu'on promet, on le fera", s: "m_bourget_fi", ctx: "Meeting du Bourget" },
      { t: "Nous allons abandonner le programme macroniste du nouveau nucléaire français", s: "m_nuc", ctx: "Meeting du Bourget, cité par L'Opinion" },
      { t: "Nous ne quitterons pas l'Union européenne parce que c'est une zone de coopération. Nous y resterons à nos conditions, c'est-à-dire avec le principe de non-régression et la désobéissance à ce qui nous empêche de fonctionner.", s: "m_x", ctx: "Message vidéo sur X" }
    ],
    evol: [
      { k: "Inflexion", sujet: "La sortie du nucléaire", steps: [
        { d: "2022", t: "Sortie du nucléaire avec des réacteurs limités à 40 ans et 100 % de renouvelables en 2050.", s: "m_nuc" },
        { d: "Nov. 2026", t: "Toujours la sortie, mais réacteurs jusqu'à 60 ans et 100 % renouvelables « au plus tard en 2060 ».", s: "m_nuc" } ] },
      { k: "Inflexion", sujet: "L'OTAN", steps: [
        { d: "Mars 2022", t: "Après l'invasion de l'Ukraine, repousse la sortie de l'OTAN à la fin de la guerre.", s: "m_otan22" },
        { d: "Nov. 2026", t: "Le programme prévoit de quitter immédiatement le commandement intégré, puis l'Alliance par étapes.", s: "m_otan" },
        { d: "30 nov. 2026", t: "L'accord avec les Écologistes maintient une sortie graduelle, au rythme du renforcement de la défense européenne, et la poursuite de l'aide à l'Ukraine.", s: "lp_conv" } ] }
    ],
    vids: [
      { t: "Grand meeting du Bourget, présentation du programme", d: "7 nov. 2026", m: "YouTube (chaîne officielle)", u: "https://www.youtube.com/live/vPZdCClg92c" },
      { t: "Meeting au Havre", d: "5 déc. 2026", m: "YouTube (chaîne officielle)", u: "https://www.youtube.com/live/G_SLHQgnbGk" }
    ]
  },
  philippe: {
    born: "1970-11-28", place: "Rouen (Seine-Maritime)", edu: "Sciences Po, ENA, membre du Conseil d'État", runs: "1re candidature, annoncée dès septembre 2024",
    bio: [
      { y: "1970", t: "Naît à Rouen. Milite brièvement chez les rocardiens pendant ses études à Sciences Po.", s: "w_ep" },
      { y: "2002", t: "Participe à la création de l'UMP aux côtés d'Alain Juppé.", s: "w_ep" },
      { y: "2010", t: "Devient maire du Havre, puis député de Seine-Maritime en 2012.", s: "w_ep" },
      { y: "2017", t: "Nommé Premier ministre par Emmanuel Macron (mai 2017 – juillet 2020) : gilets jaunes, réforme des retraites avortée, début du Covid.", s: "w_ep" },
      { y: "2020", t: "Retrouve la mairie du Havre.", s: "w_ep" },
      { y: "2021", t: "Fonde son parti, Horizons.", s: "w_ep" },
      { y: "2024", t: "3 septembre : se déclare candidat à la présidentielle.", s: "ep_lp" },
      { y: "2026", t: "Réélu maire du Havre ; 29 septembre, propose la retraite à 65 ans ; refuse une primaire de la droite et du centre.", s: "ep_lm" }
    ],
    prog: [
      { th: "Retraites", t: "Porter progressivement l'âge de départ à 65 ans et la durée de cotisation à 45 ans « en moins de dix ans », avec un pilier de capitalisation collective.", s: "ep_ret" },
      { th: "Impôts & dette", t: "Règle d'or adoptée par référendum, déficit ramené sous 2,5 % du PIB, aucun nouvel impôt pendant cinq ans.", s: "ep_cpt" },
      { th: "Impôts & dette", t: "« Choc de compétitivité » : 50 Md€ d'impôts de production en moins contre 50 Md€ d'aides publiques supprimées.", s: "ep_ent" },
      { th: "Salaires & pouvoir d'achat", t: "Laisser les entreprises organiser leur temps de travail ; fin de « l'open bar » des arrêts maladie.", s: "ep_trav" },
      { th: "Immigration", t: "Diviser par deux l'immigration légale, moratoire sur le regroupement familial, dénonciation de l'accord franco-algérien de 1968.", s: "ep_imm" },
      { th: "Sécurité & justice", t: "« État d'urgence » contre le narcotrafic ; pouvoirs de police renforcés pour les maires.", s: "ep_sec" },
      { th: "Sécurité & justice", t: "Retour des peines planchers, courtes peines de prison dès la première infraction, 30 000 places dédiées.", s: "ep_jus" },
      { th: "Europe & défense", t: "Loi de « massification » des armées, rétablissement d'un service national obligatoire et universel, soutien « inébranlable » à l'Ukraine.", s: "ep_def" },
      { th: "École", t: "Priorité donnée à l'école ; statut de fonctionnaire réservé aux fonctions essentielles (régalien, enseignants).", s: "ep_ecole" },
      { th: "Famille & social", t: "Allocation unique de 350 € par mois dès le premier enfant, dégressive avec le revenu.", s: "ep_hv" }
    ],
    quotes: [
      { t: "Il est temps de parler des retraites sans faux semblants", s: "ep_ps", ctx: "Vidéo de présentation de sa réforme des retraites" },
      { t: "Dire qu'il faut travailler plus longtemps n'est pas très populaire en France.", s: "ep_fi", ctx: "Vidéo sur les retraites" }
    ],
    evol: [
      { k: "Précision", sujet: "L'âge de la retraite", steps: [
        { d: "2021", t: "Dans un entretien à Challenges, évoque un âge de départ à « 65, 66 ou 67 ans ».", s: "ep_ps" },
        { d: "29 sept. 2026", t: "Tranche : « porter progressivement la durée de cotisation à quarante-cinq ans et l'âge de départ à 65 ans ».", s: "ep_lm" } ] }
    ],
    vids: [
      { t: "Sa réforme des retraites expliquée (vidéo d'une vingtaine de minutes)", d: "29 sept. 2026", m: "YouTube", u: "https://www.youtube.com/watch?v=tZuZwWpT4ak" }
    ]
  },
  glucksmann: {
    born: "1979-10-15", place: "Boulogne-Billancourt (Hauts-de-Seine)", edu: "Sciences Po Paris, documentariste puis essayiste", runs: "1re candidature, vainqueur de la primaire sociale-démocrate",
    bio: [
      { y: "1979", t: "Naît à Boulogne-Billancourt, fils du philosophe André Glucksmann.", s: "w_rg" },
      { y: "2004", t: "Réalise des documentaires, dont l'un sur la révolution orange en Ukraine.", s: "w_rg" },
      { y: "2009", t: "Conseiller spécial du président géorgien Mikheil Saakachvili (jusqu'en 2012).", s: "w_rg" },
      { y: "2018", t: "Cofonde Place publique.", s: "w_rg" },
      { y: "2019", t: "Élu député européen ; préside ensuite la commission spéciale sur les ingérences étrangères.", s: "w_rg" },
      { y: "2024", t: "Conduit la liste PS-Place publique aux européennes.", s: "w_rg" },
      { y: "2026", t: "23 août : annonce sa candidature au 20 h de TF1. 9-11 octobre : remporte la primaire organisée avec le PS.", s: "rg_prim" },
      { y: "Déc. 2026", t: "6 décembre : premier grand meeting à La Villette (12 000 personnes selon son équipe).", s: "rg_meeting" }
    ],
    prog: [
      { th: "Retraites", t: "Abroger la réforme de 2023 ; un « âge de référence » à 62 ans, plus tôt pour les métiers pénibles, plus tard pour ceux qui le peuvent ; pas de capitalisation.", s: "rg_als" },
      { th: "Salaires & pouvoir d'achat", t: "Baisser la CSG sur les salaires : 85 à 150 € nets de plus par mois dès septembre 2027 sous 4 000 € nets, financés par une taxe sur les « méga-héritages ».", s: "rg_euro" },
      { th: "Impôts & dette", t: "Contribution exceptionnelle sur les plus hauts patrimoines pour l'investissement climatique ; taxe européenne sur les superprofits pétroliers et gaziers.", s: "rg_livret" },
      { th: "Écologie & énergie", t: "Fin des exonérations sur le kérosène des vols intérieurs, hausse de la taxe sur les billets d'avion, jets privés et yachts ciblés.", s: "rg_livret" },
      { th: "Écologie & énergie", t: "Pérenniser le nucléaire avec de nouveaux réacteurs, dont l'ampleur dépendra d'un avis de la Cour des comptes sur les coûts.", s: "m_nuc" },
      { th: "Institutions", t: "Fin du recours au 49.3 et proportionnelle aux législatives avant toute dissolution.", s: "rg_meeting" },
      { th: "Europe & défense", t: "Fonds européen de défense de 500 Md€ financé par un emprunt commun ; dissuasion française étendue aux partenaires de l'UE.", s: "rg_acte1" },
      { th: "Europe & défense", t: "Traité de refondation d'ici 2030 : fin de l'unanimité au Conseil, initiative législative pour le Parlement européen.", s: "rg_acte1" },
      { th: "Immigration", t: "Abroger la loi immigration de janvier 2024.", s: "rg_acte1" },
      { th: "École", t: "Rénover chaque année 4 000 écoles primaires et plus de 2 800 collèges et lycées, en commençant par ceux fermés pendant les canicules.", s: "rg_livret" }
    ],
    quotes: [
      { t: "Si la France tombe en 2027, alors l'Europe tombera.", s: "rg_meeting", ctx: "Premier grand meeting, La Villette" },
      { t: "La surfocalisation sur un âge de départ est injuste. Un ouvrier, une femme de ménage, doivent pouvoir partir plus tôt qu'un cadre en entreprise.", s: "rg_als", ctx: "Entretien au groupe EBRA" },
      { t: "Il faut un programme de nouveaux réacteurs. Mais l'incertitude sur les coûts est telle qu'avant de décider de son ampleur, on a besoin de l'expertise de la Cour des comptes.", s: "m_nuc", ctx: "Présentation de ses propositions sur l'environnement" }
    ],
    evol: [
      { k: "Précision", sujet: "L'âge de la retraite", steps: [
        { d: "Sept. 2026", t: "Le projet de Place publique veut « ne plus se focaliser sur l'âge légal », sans fixer de nouvel âge.", s: "rg_fi_ret" },
        { d: "Nov. 2026", t: "Je suis pour un âge de référence de départ à la retraite fixé à 62 ans, en incitant ceux qui le peuvent à partir plus tard et en permettant aux métiers les plus pénibles de partir plus tôt", q: 1, s: "rg_als" } ] }
    ],
    vids: [
      { t: "Grand meeting de lancement de campagne à La Villette", d: "6 déc. 2026", m: "YouTube (chaîne officielle)", u: "https://www.youtube.com/live/wTTQFMhW0vI" }
    ]
  },
  lisnard: {
    born: "1969-02-02", place: "Limoges (Haute-Vienne)", edu: "Sciences Po Bordeaux (1992)", runs: "1re candidature, sous l'étiquette Nouvelle Énergie",
    bio: [
      { y: "1969", t: "Naît à Limoges, grandit puis passe son bac à Cannes.", s: "w_dl" },
      { y: "2001", t: "Élu conseiller municipal de Cannes, adjoint de Bernard Brochand ; conseiller général des Alpes-Maritimes à partir de 2008.", s: "w_dl" },
      { y: "2014", t: "Élu maire de Cannes.", s: "w_dl" },
      { y: "2021", t: "Prend la tête de l'Association des maires de France ; réélu en 2023 puis le 25 novembre 2026 (72 %).", s: "w_dl" },
      { y: "2025", t: "Après avoir soutenu Bruno Retailleau, devient vice-président des Républicains.", s: "dl_vp" },
      { y: "2026", t: "31 mars : quitte LR et se déclare candidat. 13 décembre : premier grand meeting à Lyon.", s: "dl_lm" }
    ],
    prog: [
      { th: "Impôts & dette", t: "Réduire la dépense de 80 Md€ en 2028, puis d'environ 200 Md€ par an en fin de quinquennat ; 450 000 postes d'agents publics en moins.", s: "dl_lcp" },
      { th: "Impôts & dette", t: "Supprimer la C3S et la CVAE pour diviser par deux les impôts de production.", s: "dl_lcp" },
      { th: "Salaires & pouvoir d'achat", t: "Baisser de 3 points la CSG des actifs, sortir du « carcan rigide » des 35 heures, contrat de travail unique.", s: "dl_lcp" },
      { th: "Famille & social", t: "Une allocation sociale unique plafonnée pour garantir un écart en faveur des revenus du travail.", s: "dl_lcp" },
      { th: "Retraites", t: "Un étage de capitalisation obligatoire et individuel au-dessus d'un socle par répartition ; âge de départ porté à 65 ans.", s: "dl_amb" },
      { th: "Immigration", t: "Diviser par huit la délivrance de titres de séjour, fin de l'automaticité du droit du sol, AME remplacée par une aide d'urgence.", s: "dl_imm" },
      { th: "Sécurité & justice", t: "20 000 places de prison ; excuse de minorité limitée à 20 % d'atténuation et responsabilité pénale à 16 ans.", s: "dl_dna" },
      { th: "Institutions", t: "Élargir le référendum (immigration, organisation territoriale, justice des mineurs) et réviser l'article 55 pour faire primer la souveraineté populaire sur la CEDH.", s: "dl_lcp" },
      { th: "Institutions", t: "Trois niveaux d'administration (État, provinces, bloc communal) à faire valider par référendum.", s: "dl_civ" },
      { th: "École", t: "Supprimer la carte scolaire, chèque-éducation, +20 % pour les enseignants en cinq ans en contrepartie d'une réorganisation.", s: "dl_eco" },
      { th: "Europe & défense", t: "Négocier un traité de démocratisation de l'UE renforçant le Conseil et le Parlement face à la Commission.", s: "dl_dest" }
    ],
    quotes: [
      { t: "Je quitte LR parce que LR n'a pas quitté, tout simplement, ses ambiguïtés et la Macronie, c'est aussi simple que cela", s: "dl_lm", ctx: "Annonce de sa candidature" },
      { t: "Nous sommes ici guidés par l'amour de la France et par la volonté de voir enfin triompher le bon sens [...] Le bon sens, c'est celui qui fera qu'un agriculteur ne mettra pas plus de temps pour obtenir une autorisation pour construire un bâtiment que notre pays pour restaurer Notre-Dame de Paris.", s: "dl_bfm", ctx: "Meeting de Lyon" },
      { t: "Je n'aperçois ici aucun robot, aucun algorithme, aucune bulle", s: "dl_lyon", ctx: "Meeting de Lyon, en réponse à ceux qui lui prêtent une popularité seulement numérique" }
    ],
    evol: [
      { k: "Rupture", sujet: "Les Républicains", steps: [
        { d: "Juin 2025", t: "Nommé vice-président de LR après avoir soutenu Bruno Retailleau pour la présidence du parti.", s: "dl_vp" },
        { d: "31 mars 2026", t: "Quitte LR, citant le vote de confiance au gouvernement Bayrou et « l'abandon de la réforme des retraites ».", s: "dl_lm" } ] }
    ],
    vids: [
      { t: "Meeting de Lyon, en intégralité", d: "13 déc. 2026", m: "YouTube (chaîne officielle)", u: "https://www.youtube.com/watch?v=q-xGVHW5mRM" },
      { t: "Le meeting de Lyon résumé par BFMTV", d: "13 déc. 2026", m: "YouTube (BFMTV)", u: "https://www.youtube.com/watch?v=j6AsqJDVFQk" }
    ]
  },
  attal: {
    born: "1989-03-16", place: "Clamart (Hauts-de-Seine)", edu: "Sciences Po Paris", runs: "1re candidature, officialisée le 22 mai 2026",
    bio: [
      { y: "1989", t: "Naît à Clamart. Militant socialiste de 2006 à 2016, puis membre d'En marche.", s: "w_ga" },
      { y: "2017", t: "Élu député des Hauts-de-Seine.", s: "w_ga" },
      { y: "2018", t: "Secrétaire d'État auprès du ministre de l'Éducation, puis porte-parole du gouvernement (2020).", s: "w_ga" },
      { y: "2022", t: "Ministre délégué aux Comptes publics dans le gouvernement Borne, puis ministre de l'Éducation nationale en 2023.", s: "w_ga" },
      { y: "2024", t: "Premier ministre de janvier à septembre ; prend ensuite la tête du groupe des députés Renaissance (EPR).", s: "w_ga" },
      { y: "2026", t: "22 mai : se déclare candidat à Mur-de-Barrez (Aveyron). 2 décembre : présente 74 engagements, « Prenons un temps d'avance ».", s: "ga_lm" }
    ],
    prog: [
      { th: "Salaires & pouvoir d'achat", t: "« Droit au brut » : supprimer la CSG sur les salaires sous 3 000 € bruts, jusqu'à 270 € nets de plus par mois dès l'été 2027.", s: "ga_brut" },
      { th: "Retraites", t: "Supprimer l'âge légal : seule compterait la durée de cotisation, avec décote et surcote ; part de capitalisation et 1 000 € versés par l'État à chaque naissance.", s: "ga_1000" },
      { th: "Impôts & dette", t: "150 Md€ d'économies, déficit sous 3 % avant 2032, aucune hausse d'impôts pendant cinq ans, 100 000 postes publics en moins sans licenciement.", s: "ga_dette" },
      { th: "École", t: "Moins de 20 élèves par classe en primaire, groupes de niveau au collège, brevet exigé pour entrer au lycée, retour du redoublement.", s: "ga_prog" },
      { th: "Immigration", t: "Quotas par métier, zone et nationalité votés par le Parlement et révisés tous les deux ans.", s: "ga_quot" },
      { th: "Immigration", t: "Un système d'immigration à points inspiré du Canada (emploi, logement, français, valeurs).", s: "ga_pts" },
      { th: "Europe & défense", t: "Bâtir les « États-Unis d'Europe » ; défense portée à 3 % du PIB en 2032.", s: "ga_ue" },
      { th: "Institutions", t: "350 députés et 200 sénateurs ; une journée référendaire chaque année.", s: "ga_jdd" },
      { th: "Écologie & énergie", t: "Plan « Messmer II » de six EPR2 supplémentaires, géoénergie multipliée par cinq d'ici 2035, prix de l'électricité garantis sur cinq ans.", s: "ga_prog" },
      { th: "Famille & social", t: "Investir 200 Md€ dans l'intelligence artificielle d'ici 2040 et former 20 millions de salariés à l'IA.", s: "ga_ia" }
    ],
    quotes: [
      { t: "Vous partez très tôt, vous avez très peu. Vous partez plus tard, vous avez plus", s: "ga_fi", ctx: "Sur BFMTV, à propos de la suppression de l'âge légal" },
      { t: "Plutôt que de passer l'âge à 67 ans, je défends un système universel, avec les mêmes règles pour tous", s: "ga_als", ctx: "Entretien au JDD, août 2026" },
      { t: "Il faut repartir d'une page blanche sur chaque sujet et ne pas se demander comment on fait évoluer le modèle actuel", s: "ga_lcp", ctx: "Présentation de sa « vision pour la France »" },
      { t: "Je suis aujourd'hui à la moitié de cette campagne que je compte bien mener jusqu'à son terme", s: "ga_tv5", ctx: "Alors que l'hypothèse de son retrait circule" }
    ],
    evol: [
      { k: "Inflexion", sujet: "La retraite et l'âge légal", steps: [
        { d: "2023", t: "Membre du gouvernement Borne, qui a porté l'âge légal de 62 à 64 ans.", s: "w_ga" },
        { d: "Sept. 2026", t: "Veut mener la réforme de 2023 à son terme en 2030, puis supprimer l'âge légal au profit de la seule durée de cotisation.", s: "ga_jdd_ret" } ] },
      { k: "Prise de distance", sujet: "Emmanuel Macron", steps: [
        { d: "2024", t: "Premier ministre d'Emmanuel Macron.", s: "w_ga" },
        { d: "22 mai 2026", t: "Officialise sa candidature en Aveyron « en espérant s'éloigner de l'héritage d'Emmanuel Macron », selon Le Monde.", s: "ga_lm" } ] }
    ],
    vids: [
      { t: "« Et si Camille, c'était vous ? », clip de présentation du programme", d: "2 déc. 2026", m: "X (compte officiel)", u: "https://x.com/GabrielAttal/status/2128075612300497020" }
    ],
    dep: "Gabriel Attal"
  },
  retailleau: {
    born: "1960-11-20", place: "Cholet (Maine-et-Loire)", edu: "Sciences Po Paris (1985), maîtrise de sciences économiques (Nantes)", runs: "1re candidature, désigné par les adhérents LR (73,8 %)",
    bio: [
      { y: "1960", t: "Naît à Cholet, grandit en Vendée près du Puy du Fou ; débute aux côtés de Philippe de Villiers.", s: "w_br" },
      { y: "1988", t: "Élu au conseil général de la Vendée, qu'il préside de 2010 à 2015.", s: "w_br" },
      { y: "2004", t: "Sénateur de la Vendée (après un mandat de député de 1994 à 1997) ; plus tard président du groupe LR au Sénat.", s: "w_br" },
      { y: "2015", t: "Président du conseil régional des Pays de la Loire (jusqu'en 2017).", s: "w_br" },
      { y: "2024", t: "21 septembre : ministre de l'Intérieur des gouvernements Barnier, Bayrou puis Lecornu, jusqu'au 12 octobre 2025.", s: "w_br" },
      { y: "2025", t: "18 mai : élu président des Républicains face à Laurent Wauquiez.", s: "w_br" },
      { y: "2026", t: "19 avril : désigné candidat par 73,8 % des adhérents LR, qui écartent une primaire.", s: "br_lr" }
    ],
    prog: [
      { th: "Institutions", t: "Soumettre dès son élection une révision de la Constitution au référendum ; référendum ouvert à tous les sujets.", s: "br_inst" },
      { th: "Immigration", t: "Supprimer le droit du sol par référendum.", s: "br_sol_lm" },
      { th: "Immigration", t: "Prestations sociales non contributives réservées aux étrangers ayant cinq ans de séjour régulier et de travail ; quotas migratoires fixés par la loi.", s: "br_presta" },
      { th: "Retraites", t: "Départ possible dès 63 ans avec décote, taux plein garanti à 65 ans (au lieu de 67) ; part de capitalisation de 25 à 30 % pour les nouveaux entrants.", s: "br_ret_fi" },
      { th: "Impôts & dette", t: "197 Md€ d'économies d'ici 2032, 400 000 départs de fonctionnaires non remplacés, « pas d'impôt nouveau ».", s: "br_197" },
      { th: "Impôts & dette", t: "Baisser les droits de succession ; pendant trois ans, 150 000 € transmissibles à chaque enfant de moins de 30 ans sans droits.", s: "br_succ" },
      { th: "Salaires & pouvoir d'achat", t: "Baisser les cotisations de 30 Md€ par an (environ 500 € nets par an au salaire médian) ; plus aucune cotisation au-delà de 1 623 heures par an.", s: "br_30" },
      { th: "Famille & social", t: "Aides sociales plafonnées à 70 % du SMIC ; 240 € par mois et par enfant dès le premier.", s: "br_70" },
      { th: "École", t: "Primaire et collège recentrés sur les savoirs ; 135 € nets de plus par mois pour les professeurs en début de carrière.", s: "br_ecole" },
      { th: "Europe & défense", t: "Un « bouclier constitutionnel » face aux lectures des traités jamais acceptées, sans Frexit.", s: "br_inst" }
    ],
    quotes: [
      { t: "Je veux instaurer un projet de rupture, pas avec les minorités qui cassent, qui bloquent les lycées, les universités. Je veux installer au pouvoir la majorité silencieuse. 2027 est l'élection de la dernière chance, ce sera l'effondrement et ou le relèvement.", s: "br_ain", ctx: "Meeting de Polliat (Ain)" },
      { t: "Expulser tous ceux qui n'ont rien à faire en France, supprimer le droit au mariage pour les OQTF, abolir le droit du sol et revenir à l'assimilation pour qu'il n'y ait plus de naturalisations automatiques. Devenir français, cela se mérite.", s: "br_cour", ctx: "Tribune publiée par LR" },
      { t: "Le problème de l'Europe, c'est qu'elle a donné le sentiment aux peuples de contourner la démocratie", s: "br_ue", ctx: "Entretien au Monde" }
    ],
    evol: [
      { k: "Durcissement", sujet: "Le droit du sol", steps: [
        { d: "1er juil. 2026", t: "« Durcit le ton sur l'immigration » et se dit favorable à la suppression du droit du sol.", s: "br_sol_fig" },
        { d: "8 sept. 2026", t: "Précise qu'il passera par un référendum, estimant que « les juges n'accepteraient pas » la réforme autrement.", s: "br_sol_lm" } ] },
      { k: "Repositionnement", sujet: "Le pouvoir macroniste", steps: [
        { d: "2024-2025", t: "Opposant à Emmanuel Macron, il a pourtant été ministre de l'Intérieur de trois Premiers ministres de son second quinquennat.", s: "br_fi_portrait" },
        { d: "2026", t: "Candidat d'une droite de « rupture » qui veut « renverser la table ».", s: "br_ain" } ] }
    ],
    vids: [
      { t: "Premier discours de campagne, en intégralité (AFP)", d: "20 juin 2026", m: "YouTube", u: "https://www.youtube.com/watch?v=W95BdEaUWjM" },
      { t: "Face à Darius Rochebin sur LCI", d: "8 déc. 2026", m: "YouTube (LCI)", u: "https://www.youtube.com/watch?v=A6aVDgt6QVQ" },
      { t: "« Elle ruinera le pays » : sa réaction à la condamnation de Marine Le Pen en appel", d: "8 juil. 2026", m: "franceinfo", u: "https://www.franceinfo.fr/politique/bruno-retailleau/video-elle-ruinera-le-pays-bruno-retailleau-tacle-marine-le-pen-apres-la-condamnation-de-la-candidate-du-rn-a-la-presidentielle-en-appel_8100068.html" }
    ]
  }
};
window.PP = window.PP || {};
window.PP.fiches = F; window.PP.ficheSrc = S;

const e = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const src = k => { const s = S[k] || (window.PP.src || {})[k]; return s ? `<a class="cf-s" href="${e(s.u)}" target="_blank" rel="noopener">${e(s.m)}${s.d ? ' · ' + e(s.d) : ''} ↗</a>` : ''; };
const age = b => { const d = new Date(b), n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
const fdate = b => new Date(b).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const st = {}; // état par candidat : onglet, thème, comparaison
const S0 = id => st[id] || (st[id] = { tab: 'parcours', th: 'all', cmp: '' });

function progOf(id) {
  const f = F[id], out = (f?.prog || []).map(p => ({ ...p }));
  (window.PP.props || []).filter(p => p.c === id).forEach(p => out.push({ th: PROPMAP[p.theme] || p.theme, t: p.t, s: p.s }));
  return out;
}
function progHtml(id) {
  const s = S0(id), C = window.PP.candidates, me = C.find(c => c.id === id), other = s.cmp && C.find(c => c.id === s.cmp);
  const mine = progOf(id), theirs = other ? progOf(other.id) : [];
  const ths = TH.filter(t => mine.some(p => p.th === t) || theirs.some(p => p.th === t));
  const shown = s.th === 'all' ? ths : ths.filter(t => t === s.th);
  const col = (list, c) => list.length ? list.map(p => `<li>${e(p.t)}<div class="src">${src(p.s)}</div></li>`).join('') : `<li class="cf-none">Pas de mesure relevée sur ce thème pour ${e(c.short)}.</li>`;
  return `<div class="cf-ptools">
      <div class="chips" role="group" aria-label="Filtrer par thème"><button data-cfth="all" data-cid="${id}" aria-pressed="${s.th === 'all'}">Tous (${mine.length})</button>${ths.map(t => `<button data-cfth="${e(t)}" data-cid="${id}" aria-pressed="${s.th === t}">${e(t)}</button>`).join('')}</div>
      <label class="cf-cmp">Comparer avec <select data-cfcmp="${id}"><option value="">personne</option>${C.filter(c => c.id !== id).map(c => `<option value="${c.id}"${s.cmp === c.id ? ' selected' : ''}>${e(c.name)}</option>`).join('')}</select></label>
    </div>
    <p class="src" style="margin:4px 0 14px">Résumés de la rédaction, pas des citations. Chaque mesure renvoie au programme officiel ou à l'article qui la rapporte.</p>
    <div class="cf-themes${other ? ' two' : ''}">${shown.map(t => {
      const a = mine.filter(p => p.th === t), b = theirs.filter(p => p.th === t);
      return `<div class="glass cf-th"><h4>${e(t)}</h4>${other ? `<div class="cf-2"><div><b style="color:${me.color}">${e(me.short)}</b><ul>${col(a, me)}</ul></div><div><b style="color:${other.color}">${e(other.short)}</b><ul>${col(b, other)}</ul></div></div>` : `<ul>${col(a, me)}</ul>`}</div>`;
    }).join('')}</div>`;
}
function bioHtml(id, f) {
  return `<ol class="cf-tl">${f.bio.map(b => `<li><span class="cf-y">${e(b.y)}</span><div><p>${e(b.t)}</p><div class="src">${src(b.s)}</div></div></li>`).join('')}</ol>`;
}
function quotesHtml(id, f) {
  const ex = (window.PP.excerpts || []).filter(x => x.c === id);
  const qs = f.quotes.map((q, i) => `<figure class="glass cf-q"><blockquote>« ${e(q.t)} »</blockquote><figcaption><span>${e(q.ctx || '')}</span><div class="src">${src(q.s)}<button class="cf-cp" data-cfcopy="${id}|q|${i}">Copier</button></div></figcaption></figure>`).join('');
  const xs = ex.map((x, i) => `<figure class="glass cf-q cf-x"><div class="cf-xt">${e(x.title)}</div><blockquote>${e(x.t)}</blockquote><figcaption><div class="src">${src(x.s)}${(window.PP.src[x.s] || {}).v ? `<a class="cf-s" href="${e(window.PP.src[x.s].v)}" target="_blank" rel="noopener">▶ Vidéo</a>` : ''}<button class="cf-cp" data-cfcopy="${id}|x|${i}">Copier</button></div></figcaption></figure>`).join('');
  return `<h4 class="cf-h">Déclarations récentes</h4><div class="cf-qs">${qs}</div>${xs ? `<h4 class="cf-h">Extraits de discours</h4><div class="cf-qs">${xs}</div><div class="row" style="margin-top:14px"><a class="btn" href="#extraits-${id}">Lire ses extraits en plein écran</a></div>` : ''}
    <p class="src" style="margin-top:12px">Citations reproduites telles que publiées par la source. Les autres citations du candidat figurent plus bas, dans « Ses mots ».</p>`;
}
function evolHtml(id, f) {
  return `<p class="src" style="margin:0 0 14px">Comment ses positions ont bougé dans le temps. Le texte entre guillemets est cité ; le reste résume la source liée.</p>
    ${f.evol.map(v => `<div class="glass cf-ev"><div class="cf-evh"><h4>${e(v.sujet)}</h4><span class="pill">${e(v.k)}</span></div>
      <ol class="cf-steps">${v.steps.map((x, i) => `<li class="${i === v.steps.length - 1 ? 'now' : ''}"><span class="cf-d">${e(x.d)}</span><p>${x.q ? `« ${e(x.t)} »` : e(x.t)}</p>${x.note ? `<p class="cf-note">${e(x.note)}</p>` : ''}<div class="src">${src(x.s)}</div></li>`).join('')}</ol></div>`).join('')}`;
}
function vidsHtml(id, f) {
  const ex = (window.PP.excerpts || []).filter(x => x.c === id && (window.PP.src[x.s] || {}).v).map(x => ({ t: x.title.replace(/[«»]/g, '').trim() + ' (extrait)', d: window.PP.src[x.s].d, m: window.PP.src[x.s].m, u: window.PP.src[x.s].v }));
  const seen = new Set(), all = [...f.vids, ...ex].filter(v => !seen.has(v.u) && seen.add(v.u));
  return `${window.PPV ? PPV.forCand(id) : ''}<div class="cf-vids">${all.map(v => `<a class="glass cf-v" href="${e(v.u)}" target="_blank" rel="noopener"><span class="cf-play" aria-hidden="true">▶</span><span><b>${e(v.t)}</b><small>${e(v.m)} · ${e(v.d)}</small></span></a>`).join('')}</div>
    <p class="src" style="margin-top:12px">Les vidéos s'ouvrent sur la plateforme d'origine.</p>`;
}
const SEAT = { melenchon: "Il n'est plus parlementaire depuis 2022 : il n'a pas de votes personnels à l'Assemblée.", philippe: "Il est maire du Havre et ne siège pas au Parlement.", glucksmann: "Il est député européen : ses votes ont lieu au Parlement européen, pas à l'Assemblée nationale.", lisnard: "Il est maire de Cannes et président de l'Association des maires de France ; il ne siège pas au Parlement.", retailleau: "Il est sénateur de la Vendée : ses votes ont lieu au Sénat, pas à l'Assemblée nationale." };
function asmHtml(id, f) {
  const P = window.PP, dn = P.datan;
  if (f.dep && !dn) { if (typeof window.loadDatan === 'function') Promise.resolve(window.loadDatan()).then(() => window.PP.datan && refresh(id)); return `<p class="src" role="status">Chargement des données de l'Assemblée…</p>`; }
  if (!f.dep) return `<div class="glass cf-asm"><p>${e(SEAT[id] || '')}</p><p class="src">Les positions de son groupe ou de son camp à l'Assemblée sont détaillées juste en dessous, dans « Les votes de son groupe ».</p></div>`;
  const i = dn.deps.findIndex(r => r[0] === f.dep); if (i < 0) return '';
  const r = dn.deps[i], g = r[3], vs = r[13], G = P.groups || {};
  const L = { P: 'Pour', C: 'Contre', A: 'Abst.', N: 'Non votant', '-': 'Absente' };
  const cls = v => v === 'P' ? 'p' : v === 'C' ? 'c' : v === 'A' ? 'a' : 'n';
  let same = 0, diff = 0, abs = 0;
  const rows = (P.scrutins || []).map(sc => {
    const k = dn.vids.indexOf(sc.id.slice(1)), v = k < 0 ? '-' : vs[k], gv = sc.g?.[g]?.[0];
    if (v === '-' || v === 'N') abs++; else if (gv && v === gv) same++; else diff++;
    return { sc, v, gv };
  });
  const voted = rows.filter(x => x.v !== '-' && x.v !== 'N');
  const lbl = id === 'lepen' ? 'Absente' : 'Absent'; L['-'] = lbl;
  return `<div class="cf-kpis">
      <div class="glass"><b>${r[5]} %</b><small>participation aux votes solennels</small></div>
      <div class="glass"><b>${r[7]} %</b><small>participation à tous les votes</small></div>
      <div class="glass"><b>${r[9]} %</b><small>loyauté envers son groupe (${e(g)})</small></div>
      <div class="glass"><b>${voted.length}<small style="display:inline"> / ${rows.length}</small></b><small>scrutins de Politique+ où ${id === 'lepen' ? 'elle' : 'il'} a voté</small></div>
    </div>
    <p class="src" style="margin:12px 0">Sur les ${rows.length} scrutins suivis : ${same} votes identiques à la majorité de son groupe, ${diff} différents, ${abs} absences ou non-votes. Source : <a href="https://datan.fr/deputes/${e(r[1])}" target="_blank" rel="noopener">fiche Datan ↗</a></p>
    <div class="glass vt"><table><thead><tr><th>Scrutin</th><th style="width:96px">Son vote</th><th style="width:96px">Son groupe</th></tr></thead><tbody>${(voted.length ? voted : rows).map(x => `<tr class="r" tabindex="0" data-goto="${x.sc.id}"><td><div class="tt">${e(x.sc.title)}</div><div class="mt">${e(x.sc.date)} · ${e(x.sc.theme)}</div></td><td><span class="cf-vb ${cls(x.v)}">${L[x.v] || x.v}</span></td><td><span class="cf-vb ${cls(x.gv)}">${L[x.gv] || '–'}</span></td></tr>`).join('')}</tbody></table></div>
    ${voted.length < rows.length ? `<p class="src" style="margin-top:8px">Seuls les scrutins où ${id === 'lepen' ? 'elle' : 'il'} a pris part au vote sont listés. Touchez une ligne pour le détail du scrutin.</p>` : ''}`;
}
const TABS = [['parcours', 'Parcours'], ['programme', 'Programme'], ['citations', 'Citations'], ['evol', 'Évolutions'], ['videos', 'Vidéos'], ['assemblee', 'À l\'Assemblée']];
function panel(id, t) {
  const f = F[id];
  return t === 'parcours' ? bioHtml(id, f) : t === 'programme' ? progHtml(id) : t === 'citations' ? quotesHtml(id, f) : t === 'evol' ? evolHtml(id, f) : t === 'videos' ? vidsHtml(id, f) : asmHtml(id, f);
}
window.PPfiche = function (id) {
  const f = F[id], c = (window.PP.candidates || []).find(x => x.id === id); if (!f || !c) return '';
  const s = S0(id);
  return `<section class="cf" id="cf-${id}" style="--c:${c.color}">
    <div class="cf-facts">
      <div class="glass"><small>Âge</small><b>${age(f.born)} ans</b><span>né${id === 'lepen' ? 'e' : ''} le ${fdate(f.born)}</span></div>
      <div class="glass"><small>Lieu de naissance</small><b>${e(f.place.split(' (')[0])}</b><span>${e((f.place.split(' (')[1] || '').replace(')', ''))}</span></div>
      <div class="glass"><small>Formation</small><b class="sm">${e(f.edu)}</b></div>
      <div class="glass"><small>Présidentielle</small><b class="sm">${e(f.runs)}</b></div>
    </div>
    <div class="chips cf-tabs" role="tablist" aria-label="Rubriques de la fiche">${TABS.map(([k, l]) => `<button role="tab" data-cft="${k}" data-cid="${id}" aria-selected="${s.tab === k}" aria-pressed="${s.tab === k}">${l}</button>`).join('')}</div>
    <div class="cf-panel" role="tabpanel" data-cfp="${id}">${panel(id, s.tab)}</div>
    <p class="src" style="margin-top:14px">Fiche relevée le 16 décembre 2026. Une erreur ? Chaque élément renvoie à sa source pour vérification.</p>
  </section>`;
};
function refresh(id, focusSel) {
  const box = document.querySelector(`[data-cfp="${id}"]`); if (!box) return;
  box.innerHTML = panel(id, S0(id).tab);
  if (focusSel) box.querySelector(focusSel)?.focus();
}
document.addEventListener('click', ev => {
  const t = ev.target.closest('[data-cft]');
  if (t) { const id = t.dataset.cid; S0(id).tab = t.dataset.cft; t.parentNode.querySelectorAll('[data-cft]').forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.setAttribute('aria-pressed', on); }); refresh(id); return; }
  const h = ev.target.closest('[data-cfth]');
  if (h) { const id = h.dataset.cid; S0(id).th = h.dataset.cfth; refresh(id, `[data-cfth="${CSS.escape(h.dataset.cfth)}"]`); return; }
  const cp = ev.target.closest('[data-cfcopy]');
  if (cp) {
    const [id, k, i] = cp.dataset.cfcopy.split('|'), c = window.PP.candidates.find(x => x.id === id);
    const q = k === 'q' ? F[id].quotes[i] : (window.PP.excerpts || []).filter(x => x.c === id)[i];
    const s = S[q.s] || window.PP.src[q.s] || {};
    const txt = `« ${q.t} » ${c.name}, ${s.m || ''}${s.d ? ', ' + s.d : ''} ${s.u || ''}`;
    if (typeof window.copy === 'function') window.copy(txt); else navigator.clipboard?.writeText(txt);
  }
});
document.addEventListener('change', ev => {
  const sl = ev.target.closest('[data-cfcmp]');
  if (sl) { const id = sl.dataset.cfcmp; S0(id).cmp = sl.value; refresh(id, `[data-cfcmp="${id}"]`); }
});
document.addEventListener('keydown', ev => {
  const t = ev.target.closest('[data-cft]'); if (!t || !['ArrowRight', 'ArrowLeft'].includes(ev.key)) return;
  const all = [...t.parentNode.querySelectorAll('[data-cft]')], n = all[(all.indexOf(t) + (ev.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
  n.focus(); n.click(); ev.preventDefault();
});

const css = `
.cf{padding-top:6px}
.cf-facts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:18px}
.cf-facts .glass{padding:14px 16px;border-radius:18px;display:flex;flex-direction:column;gap:3px}
.cf-facts small{color:var(--mute);font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.cf-facts b{font:800 21px/1.2 Archivo,sans-serif}.cf-facts b.sm{font-family:inherit;font-weight:600;font-size:14.5px;line-height:1.35}
.cf-facts span{color:var(--mute);font-size:13px}
.cf-tabs{margin-bottom:16px}.cf-tabs button[aria-pressed=true]{background:var(--c);color:#fff;border-color:transparent}
.cf a.cf-s{color:var(--mute);text-decoration:underline;text-underline-offset:2px}.cf a.cf-s:hover{color:#fff}
.cf-tl{list-style:none;margin:0;padding:0 0 0 6px;border-left:2px solid color-mix(in srgb,var(--c) 70%,transparent)}
.cf-tl li{display:grid;grid-template-columns:86px 1fr;gap:10px;padding:0 0 18px 16px;position:relative}
.cf-tl li::before{content:"";position:absolute;left:-8px;top:6px;width:12px;height:12px;border-radius:50%;background:var(--c);box-shadow:0 0 0 4px var(--bg)}
.cf-y{font:800 16px/1.4 Archivo,sans-serif;color:#fff}.cf-tl p{margin:0 0 4px;line-height:1.5}
.cf-ptools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.cf-ptools .chips{flex:1 1 420px;min-width:0}
.cf-cmp{display:flex;gap:8px;align-items:center;font-size:14px;color:var(--mute)}
.cf-cmp select{min-height:38px;border-radius:99px;padding:0 12px;background:var(--glass);border:1px solid var(--edge);color:#fff;font:inherit}
.cf-cmp select option{background:#0b0e2a}
.cf-themes{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.cf-themes.two{grid-template-columns:1fr}
.cf-th{padding:18px 20px;border-radius:22px}.cf-th h4{margin:0 0 8px;font:800 17px Archivo,sans-serif;color:#fff}
.cf-th ul{margin:0;padding:0 0 0 18px;display:flex;flex-direction:column;gap:10px}.cf-th li{line-height:1.5}.cf-th li .src{font-size:12px;margin-top:2px}
.cf-th li.cf-none{color:var(--mute);list-style:none;margin-left:-18px;font-style:italic}
.cf-2{display:grid;grid-template-columns:1fr 1fr;gap:18px}.cf-2>div>b{display:block;margin-bottom:6px}
.cf-h{margin:6px 0 10px;font:800 18px Archivo,sans-serif}
.cf-qs{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:14px}
.cf-q{margin:0;padding:20px;border-radius:22px;display:flex;flex-direction:column;gap:12px;border-left:3px solid var(--c)}
.cf-q blockquote{margin:0;font-weight:500;font-size:17px;line-height:1.5;color:#fff}.cf-x blockquote{font-size:15.5px}
.cf-xt{font-weight:700;color:var(--c);filter:brightness(1.5)}
.cf-q figcaption{display:flex;flex-direction:column;gap:6px;margin-top:auto;font-size:13px;color:var(--mute)}
.cf-cp{border:1px solid var(--edge);background:var(--glass);color:#fff;border-radius:99px;padding:3px 10px;font-size:12px;cursor:pointer}
.cf-ev{padding:18px 20px;border-radius:22px;margin-bottom:12px}.cf-evh{display:flex;justify-content:space-between;gap:10px;align-items:center}.cf-evh h4{margin:0;font:800 18px Archivo,sans-serif}
.cf-steps{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:12px}
.cf-steps li{padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.035);border:1px solid var(--edge);position:relative}
.cf-steps li.now{border-color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent)}
.cf-steps li:not(:last-child)::after{content:"→";position:absolute;right:-11px;top:12px;color:var(--mute)}
.cf-d{font-weight:800;font-size:13px;color:#fff;text-transform:uppercase;letter-spacing:.04em}.cf-steps p{margin:6px 0;line-height:1.45;font-size:14.5px}.cf-note{color:var(--mute);font-size:13px!important}
.cf-vids{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.cf-v{display:flex;gap:14px;align-items:center;padding:16px;border-radius:20px;text-decoration:none;transition:transform .2s}.cf-v:hover{transform:translateY(-2px)}
.cf-play{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#fff;font-size:16px}
.cf-v b{display:block;line-height:1.35}.cf-v small{color:var(--mute);font-size:12.5px}
.cf-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.cf-kpis .glass{padding:14px 16px;border-radius:18px;display:flex;flex-direction:column;gap:4px}
.cf-kpis b{font:800 24px Archivo,sans-serif}.cf-kpis small{color:var(--mute);font-size:12.5px}
.cf-asm{padding:20px;border-radius:22px}.cf-asm p{margin:0 0 8px;line-height:1.5}
.cf-vb{display:inline-block;padding:3px 10px;border-radius:99px;font-size:12.5px;font-weight:700;background:rgba(255,255,255,.08)}
.cf-vb.p{background:rgba(46,204,113,.2);color:#7cf0a8}.cf-vb.c{background:rgba(255,77,94,.2);color:#ff9aa5}.cf-vb.a{background:rgba(255,196,0,.18);color:#ffd866}.cf-vb.n{color:var(--mute)}
.cf .vt thead th{text-align:left;font-size:12px;color:var(--mute);font-weight:600;padding:10px 14px}
@media(max-width:820px){.cf-facts,.cf-kpis{grid-template-columns:1fr 1fr}.cf-themes,.cf-qs,.cf-vids,.cf-2{grid-template-columns:1fr}.cf-steps{grid-auto-flow:row}.cf-steps li:not(:last-child)::after{content:"↓";right:auto;left:50%;top:auto;bottom:-15px}.cf-tl li{grid-template-columns:64px 1fr}}
`;
const tag = document.createElement('style'); tag.id = 'cf-css'; tag.textContent = css; document.head.appendChild(tag);
})();
