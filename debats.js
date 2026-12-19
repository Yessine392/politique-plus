/* Politique+ — catalogue élargi des débats du jour (relevé du 16/12/2026).
   Toutes les citations sont reproduites mot pour mot depuis la source indiquée (média, date, lien).
   « Extrait de son programme » signale un texte de programme, pas une déclaration orale.
   Chiffres clés : chacun renvoie à sa source. Liens : scrutins de l'Assemblée (Datan), du Sénat (senat.fr) et du Parlement européen (HowTheyVote.eu). */
(function () {
  const P = window.PP; if (!P || !P.debates) return;
  const S = (k, m, d, u, v) => { P.src[k] = v ? {m, d, u, v} : {m, d, u}; };
  const Q = (id, c, s, t, note) => { P.quotes.push(note ? {id, c, s, t, note} : {id, c, s, t}); };
  const D = o => { if (!P.debates.some(d => d.id === o.id)) P.debates.push(o); };
  const X = (id, o) => { const d = P.debates.find(x => x.id === id); if (d) Object.assign(d, o); };
  const SE = {"s2026-34":["Révision constitutionnelle : une Corse autonome","26 octobre 2026","Rejeté","https://www.senat.fr/scrutin-public/2026/scr2026-34.html"],"s2026-25":["Rapports locatifs : « retrouver la confiance » entre bailleurs et locataires","21 octobre 2026","Adopté","https://www.senat.fr/scrutin-public/2026/scr2026-25.html"],"s2025-340":["Loi d’urgence agricole (protection et souveraineté)","21 juillet 2026","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-340.html"],"s2025-337":["Protéger les mineurs des réseaux sociaux","21 juillet 2026","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-337.html"],"s2025-312":["Travail le 1er mai dans les boulangeries et chez les fleuristes","16 juin 2026","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-312.html"],"s2025-293":["Actualisation de la loi de programmation militaire 2024-2030","9 juin 2026","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-293.html"],"s2025-238":["Lutter contre l’entrisme islamiste","5 mai 2026","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-238.html"],"s2025-202":["Nationaliser ArcelorMittal France","25 février 2026","Rejeté","https://www.senat.fr/scrutin-public/2025/scr2025-202.html"],"s2025-201":["Révision constitutionnelle sur la Nouvelle-Calédonie","24 février 2026","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-201.html"],"s2025-170":["Égal accès aux soins palliatifs","28 janvier 2026","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-170.html"],"s2025-169":["Créer un droit à l’aide à mourir","28 janvier 2026","Rejeté","https://www.senat.fr/scrutin-public/2025/scr2025-169.html"],"s2025-147":["Habitat, offre de logements et construction","20 janvier 2026","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-147.html"],"s2025-130":["Déclaration du Gouvernement sur la lutte contre le narcotrafic","17 décembre 2025","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-130.html"],"s2025-126":["Déclaration du Gouvernement sur la stratégie de défense nationale","15 décembre 2025","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-126.html"],"s2025-125":["Budget de l’État 2026","15 décembre 2025","Adopté","https://www.senat.fr/scrutin-public/2025/scr2025-125.html"]}, EU = {"e184191":["Mercosur : clause de sauvegarde pour les produits agricoles","2026-02-10","Adopté","https://howtheyvote.eu/votes/184191"],"e183884":["Saisir la Cour de justice de l’UE sur l’accord UE-Mercosur","2026-01-21","Adopté","https://howtheyvote.eu/votes/183884"],"e182483":["Réarmement : ouvrir le budget européen aux dépenses de défense","2025-12-16","Adopté","https://howtheyvote.eu/votes/182483"],"e181587":["Programme européen pour l’industrie de défense (EDIP)","2025-11-25","Adopté","https://howtheyvote.eu/votes/181587"],"e179048":["Gaza : famine, otages et solution à deux États","2025-09-11","Adopté","https://howtheyvote.eu/votes/179048"],"e176302":["Voitures : assouplir les objectifs de CO2 2025-2027","2025-05-08","Adopté","https://howtheyvote.eu/votes/176302"]};
// ---- Smic
S("x_tf1smic","TF1 Info, « Smic : qui demande quoi parmi les candidats »","6 nov. 2026","https://www.tf1info.fr/politique/elections/presidentielle/smic-qui-demande-quoi-parmi-les-candidats-a-la-presidentielle-2474276.html");
S("x_m_ch2","Programme « L'Avenir en commun », chap. « Partager les richesses » (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2");
S("x_dna_smic","DNA (AFP), débat LCI aux Restos du cœur","16 nov. 2026","https://www.dna.fr/politique/2026/11/16/c-est-pas-l-urss-melenchon-et-le-pen-s-echarpent-sur-le-smic-lors-du-debat-sur-le-pouvoir-d-achat");
S("x_ladep_smic","La Dépêche du Midi","4 nov. 2026","https://www.ladepeche.fr/2026/11/04/presidentielle-2027-hausse-du-smic-baisse-des-cotisations-que-proposent-les-candidats-pour-augmenter-les-revenus-des-francais-13633444.php");
Q("xsm_lp","lepen","x_tf1smic","On est dans une situation trop fragile pour imposer [aux entreprises] en quelque sorte, de manière autoritaire, une augmentation du Smic de 10 %.");
Q("xsm_m","melenchon","x_m_ch2","Porter immédiatement le SMIC mensuel à 1 700 euros net et indexer les salaires sur l'inflation dans le privé comme dans la fonction publique.","Mesure clé de son programme");
Q("xsm_p","philippe","x_tf1smic","La solution me semble passer beaucoup plus par une meilleure organisation du travail et un temps de travail supplémentaire que par des décisions prises par l'État qui consistent à finalement imposer le versement d'argent que nous n'avons pas ou que nous n'avons pas assez.");
Q("xsm_r","retailleau","x_tf1smic","Ce n'est pas la peine de précipiter des faillites d'entreprises.","À propos d'une hausse du Smic");
Q("xsm_a","attal","x_ladep_smic","Le problème qu'on a en France, c'est moins le niveau du Smic [...] que le fait que vous avez une part importante des Français qui restent quasiment toute leur vie bloqués au niveau du Smic.","Sur TF1, cité par La Dépêche");
D({id:"smic", theme:"Pouvoir d'achat", q:"Faut-il augmenter fortement le Smic, par exemple à 1 700 euros net ?",
 ctx:"Le Smic a été revalorisé de 1,6 % au 1er décembre 2026, à environ 1 502 euros net par mois. La gauche propose de le porter à 1 700 euros net, soit environ 15 % de plus. Le centre et la droite préfèrent baisser les cotisations pour « rapprocher le net du brut » ou inciter les entreprises à augmenter les salaires, en craignant qu'une hausse imposée ne détruise des emplois dans les petites entreprises.",
 pour:"Un salarié au Smic vit à peine au-dessus du seuil de pauvreté ; augmenter le salaire minimum relance aussi la consommation.",
 contre:"Une hausse brutale coûte cher aux petites entreprises et peut supprimer des emplois ; mieux vaut baisser les charges ou faire progresser les carrières.",
 figs:[["≈ 1 502 €","Smic net mensuel au 1er décembre 2026 (+1,6 %)","x_dna_smic"],["+15 %","Hausse que représenterait un Smic à 1 700 € net","x_ladep_smic"]],
 links:{},
 voices:[["melenchon","xsm_m","pour"],["lepen","xsm_lp","contre"],["philippe","xsm_p","contre"],["retailleau","xsm_r","contre"],["attal","xsm_a","autre"]]});

// ---- Taxe Zucman
S("x_lepoint_riches","Le Point, « Taxer les riches : ce que proposent vraiment les candidats »","9 sept. 2026","https://www.lepoint.fr/economie/taxer-les-riches-ce-que-proposent-vraiment-les-candidats-pour-2027-M3SQQUYHMBGELOVSCE2E6BPL3U/");
S("x_g_medef","Débat des candidats devant le Medef, LCI","27 août 2026","https://youtube.com/watch?v=rpURHoN54bQ&t=2713s","https://youtube.com/watch?v=rpURHoN54bQ&t=2713s");
S("x_p_comptes","Programme « Finances publiques » (edouardphilippe.fr)","16 nov. 2026","https://edouardphilippe.fr/programme/comptes-publics");
S("x_l_zucman","« Taxe Zucman ou les habits neufs du vieux collectivisme » (unenouvelleenergie.fr)","24 sept. 2025","https://unenouvelleenergie.fr/taxe-zucman-ou-les-habits-neufs-du-vieux-collectivisme/");
Q("xzu_m","melenchon","x_m_ch2","Introduire une garantie d'impôt de 2 % sur le patrimoine des centimillionaires, dite « taxe Zucman », et rétablir une exit tax renforcée pour lutter contre l'évasion fiscale.","Extrait de son programme");
Q("xzu_g","glucksmann","x_g_medef","Oui, il y a une taxation sur les plus hauts patrimoines qui est nécessaire. Oui, il va falloir voir comment fonctionne le train de vie de l'État.");
Q("xzu_p","philippe","x_p_comptes","Ne créer aucun nouvel impôt pendant cinq ans.","Extrait de son programme");
Q("xzu_l","lisnard","x_l_zucman","Taxer les « ultrariches » par le mécanisme de la taxe dite Zucman est ainsi devenu le nouvel étendard de l'égalitarisme fiscal, ce poison collectiviste qui préfère punir la réussite plutôt que favoriser la prospérité.");
D({id:"zucman", theme:"Fiscalité", q:"Faut-il créer un impôt minimum de 2 % sur les patrimoines de plus de 100 millions d'euros ?",
 ctx:"Proposée par l'économiste Gabriel Zucman, cette « taxe » fixerait un impôt plancher de 2 % par an sur les plus grandes fortunes, soit environ 1 800 foyers. L'Assemblée l'a rejetée le 31 octobre 2025. La gauche en fait une mesure de justice fiscale ; la droite et le centre redoutent l'exil des entrepreneurs, d'autant que l'outil professionnel serait inclus dans l'assiette.",
 pour:"Les très grandes fortunes paient proportionnellement moins d'impôts que les classes moyennes : un plancher rétablit l'équité.",
 contre:"Taxer le capital professionnel oblige à vendre des parts d'entreprise et pousse les fondateurs à partir à l'étranger.",
 figs:[["≈ 1 800","foyers concernés (patrimoine net > 100 M€)","x_lepoint_riches"],["3,5 à 25 Md€","Rendement estimé : 15 à 25 Md€ selon ses partisans, 3,5 à 5,5 Md€ au plus selon le Sénat","x_lepoint_riches"]],
 links:{an:["v3300","v881"]},
 voices:[["melenchon","xzu_m","pour"],["glucksmann","xzu_g","pour"],["philippe","xzu_p","contre"],["lisnard","xzu_l","contre"]]});

// ---- Aide à mourir
S("x_a_findevie","attalpresident.fr","15 juil. 2026","https://attalpresident.fr/actualites/gabriel-attal-fin-de-vie-l-aboutissement-d-un-long-chemin-et-la-consecration-d-un-droit-nouveau");
S("x_r_bfm_fdv","BFMTV, réaction à l'adoption de la loi","14 juil. 2026","https://youtube.com/watch?v=HNHdVCpqjfY&t=121s","https://youtube.com/watch?v=HNHdVCpqjfY&t=121s");
S("x_m_ch2b","Programme « L'Avenir en commun », chap. « Une République de l'égalité réelle » (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre2");
S("x_an8280","Assemblée nationale, scrutin n° 8280","15 juil. 2026","https://www.assemblee-nationale.fr/dyn/17/scrutins/8280");
Q("xam_a","attal","x_a_findevie","C'est la consécration d'un droit nouveau et d'une liberté nouvelle pour les Français. C'est une prise en compte des souffrances indicibles de certains malades. C'est une protection pour les soignants.");
Q("xam_r","retailleau","x_r_bfm_fdv","Ce n'est pas une loi de fraternité, c'est plutôt une loi d'abandon pour plusieurs raisons. Ma crainte, voyez, c'est qu'on fasse peser sur les souffrants, ceux qui sont au crépuscule de leur vie, cette question qui est insupportable, inhumaine, qu'ils devront se poser : suis-je devenu un poids pour mes proches et pour la société ?");
Q("xam_m","melenchon","x_m_ch2b","Ajouter dans la Constitution le droit de mourir dans la dignité (y compris avec assistance) et l'accès garanti à des soins palliatifs.","Extrait de son programme");
D({id:"aidemourir", theme:"Fin de vie", q:"L'aide à mourir, votée en 2026, doit-elle être maintenue ?",
 ctx:"Après trois ans de débats, le Parlement a définitivement adopté le 15 juillet 2026 la loi créant un droit à l'aide à mourir, strictement encadré (maladie grave et incurable, pronostic vital engagé, souffrances réfractaires), avec 291 voix contre 241. Le Sénat l'avait rejetée. Une loi distincte renforce l'accès aux soins palliatifs. Certains candidats veulent la consolider, voire l'inscrire dans la Constitution ; d'autres la jugent dangereuse pour les plus vulnérables.",
 pour:"Chacun doit pouvoir choisir d'abréger des souffrances insupportables, dans un cadre médical strict.",
 contre:"La priorité est d'offrir des soins palliatifs partout ; la loi risque de faire peser une pression sur les plus fragiles.",
 figs:[["291 – 241","Vote final de l'Assemblée le 15 juillet 2026","x_an8280"]],
 links:{an:["v8280","v2107","v1886","v7488"], se:["s2025-169","s2025-170"]},
 voices:[["attal","xam_a","pour"],["melenchon","xam_m","pour"],["retailleau","xam_r","contre"]]});

// ---- Droit du sol
S("x_20m_sol","20 Minutes (AFP)","9 sept. 2026","https://www.20minutes.fr/politique/4243720-20260909-presidentielle-2027-retailleau-veut-supprimer-droit-sol-refuse-proposition-edouard-philippe");
S("x_l_nrp","Nouvelle Revue politique, entretien","11 avr. 2026","https://nouvellerevuepolitique.fr/david-lisnard-ce-que-je-veux-construire-cest-une-alternative-et-non-pas-une-simple-alternance-propos-recueillis-par-arnaud-benedetti/");
S("x_p_immig","Programme « Immigration » (edouardphilippe.fr)","nov. 2026","https://edouardphilippe.fr/programme/immigration");
S("x_m_ch4","Programme « L'Avenir en commun », chap. 4 « Mettre en sécurité sociale » (melenchon2027.fr)","2026","https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre4");
S("x_rn2024","Programme du RN aux législatives 2024 (rassemblementnational.fr)","juin 2024","https://rassemblementnational.fr/documents/202406-programme.pdf");
Q("xds_r","retailleau","x_20m_sol","On ne peut pas devenir français par hasard, en catimini, de façon automatique.");
Q("xds_r2","retailleau","x_20m_sol","On a fait l'abrogation du droit du sol à Mayotte, et pourquoi ce qui est bon à Mayotte ne le serait pas sur le sol national, hexagonal ?");
Q("xds_l","lisnard","x_l_nrp","Il convient de diviser par huit la délivrance de titres de séjour, mettre fin à l'automaticité du droit du sol, expulser systématiquement tout étranger condamné pour délit grave.");
Q("xds_p","philippe","x_p_immig","Sans revenir sur le droit du sol, Édouard Philippe veut que l'acquisition de la nationalité française ne soit plus jamais automatique.","Extrait de son programme");
Q("xds_m","melenchon","x_m_ch4","Garantir le droit du sol intégral à tous les enfants nés en France, le rétablir sur l'ensemble du territoire national et faciliter l'accès à la nationalité française.","Extrait de son programme");
Q("xds_lp","lepen","x_rn2024","Suppression du droit du sol.","Programme du RN aux législatives de 2024");
D({id:"droitdusol", theme:"Immigration", q:"Faut-il supprimer le droit du sol ?",
 ctx:"En France, un enfant né sur le territoire de parents étrangers n'est pas français à la naissance : il le devient à sa majorité s'il y a résidé au moins cinq ans depuis ses 11 ans, ou plus tôt par déclaration. Le droit du sol a déjà été fortement restreint à Mayotte en 2025. Le RN et LR veulent le supprimer, par référendum pour Bruno Retailleau ; d'autres veulent seulement mettre fin à son automaticité ; la gauche veut le rétablir partout, y compris à Mayotte.",
 pour:"La nationalité doit s'acquérir par la filiation ou une assimilation vérifiée, pas par le simple hasard du lieu de naissance.",
 contre:"Le droit du sol est une tradition républicaine ancienne : un enfant qui grandit et est scolarisé en France doit pouvoir devenir français.",
 figs:[],
 links:{an:["v697","v738"]},
 voices:[["retailleau","xds_r","pour"],["lepen","xds_lp","pour"],["lisnard","xds_l","pour"],["retailleau","xds_r2","pour"],["philippe","xds_p","autre"],["melenchon","xds_m","contre"]]});

// ---- Service national
S("x_lepoint_sn","Le Point","21 nov. 2026","https://www.lepoint.fr/societe/defense-edouard-philippe-relance-le-service-national-obligatoire-6WRZKQXLUVFAZL72LAA5RYHZLM");
S("x_l_sm","unenouvelleenergie.fr","12 déc. 2025","https://unenouvelleenergie.fr/une-experience-formatrice-quil-ne-faut-pas-idealiser-david-lisnard-raconte-son-service-militaire/");
S("x_g_sc","Orange Actu (vidéo)","26 janv. 2026","https://actu.orange.fr/videos/politique/il-faut-un-service-civique-universel-et-obligatoire-affirme-raphael-glucksmann-depute-europeen-place-publique-CNT000002mWMIt.html");
S("x_civ_sn","Civiqo, d'après la loi n° 2026-791 du 16 août 2026 (programmation militaire)","oct. 2026","https://www.civiqo.fr/presidentielle-2027/positions/service-national");
Q("xsn_p","philippe","x_lepoint_sn","Un service national obligatoire sera recréé, qui permettra aux jeunes Français de choisir entre une option militaire et plusieurs options civiles.","Proposition n° 43 de son programme");
Q("xsn_l","lisnard","x_l_sm","Je crois qu'un retour du service militaire est nécessaire pour aguerrir individuellement de nombreux jeunes Français et développer l'esprit patriotique de défense. Il doit être universel, court pour des raisons financières.");
Q("xsn_g","glucksmann","x_g_sc","Il faut un service civique universel et obligatoire.");
D({id:"servicenational", theme:"Défense", q:"Faut-il rétablir un service national obligatoire pour tous les jeunes ?",
 ctx:"Le service militaire est suspendu depuis 1997. La loi de programmation militaire actualisée en 2026 a créé un service militaire de dix mois, mais volontaire et sélectif. Face à la menace russe, plusieurs candidats veulent aller plus loin : service national obligatoire avec option militaire ou civile, service militaire court, ou service civique obligatoire. Les armées s'interrogent sur leur capacité à encadrer et loger toute une classe d'âge.",
 pour:"Un service commun renforce la cohésion nationale, l'esprit de défense et la réserve dont l'armée a besoin.",
 contre:"Former et loger des centaines de milliers de jeunes coûte très cher et détournerait les armées de leurs missions.",
 figs:[["10 mois","Durée du nouveau service militaire volontaire créé en 2026","x_civ_sn"]],
 links:{se:["s2025-293","s2025-126"]},
 voices:[["philippe","xsn_p","pour"],["lisnard","xsn_l","pour"],["glucksmann","xsn_g","pour"]]});

// ---- AME
S("x_egora_ame","Egora, grand oral de franceinfo sur les services publics","12 nov. 2026","http://www.egora.fr/actus-pro/politiques/deserts-medicaux-hopital-ame-huit-candidats-la-presidentielle-devoilent-leurs");
S("x_m_ch3m","Programme « L'Avenir en commun », chap. « Un monde ordonné » (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre3");
S("x_kohen_ame","Kohen Avocats, analyse des propositions sur l'AME","28 nov. 2026","https://kohenavocats.com/supprimer-ame-aide-medicale-urgence-presidentielle-2027-candidats-constitution");
Q("xame_r","retailleau","x_egora_ame","Sur les 27 pays européens, deux (la France et la Belgique) pratiquent l'aide médicale d'Etat. Peut-on dire qu'en Allemagne ou en Autriche, ou dans les pays scandinaves, il y ait plus de problèmes de santé publique ? Non.");
Q("xame_r2","retailleau","x_egora_ame","On ne laisse mourir personne, une femme enceinte ne va pas accoucher sur le trottoir.","À propos de l'« aide médicale d'urgence » qu'il propose");
Q("xame_m","melenchon","x_m_ch3m","Garantir l'accès à l'aide médicale d'État (AME) et assurer un accès effectif au soutien psychosocial pour les demandeurs d'asile.","Extrait de son programme");
Q("xame_lp","lepen","x_rn2024","Remplacement de l'Aide Médicale d'Etat par une Aide d'Urgence Vitale.","Programme du RN aux législatives de 2024");
D({id:"ame", theme:"Immigration", q:"Faut-il remplacer l'aide médicale d'État par une simple aide d'urgence ?",
 ctx:"L'aide médicale d'État (AME) prend en charge les soins des étrangers en situation irrégulière résidant en France depuis plus de trois mois, sous conditions de ressources. La droite et le RN veulent la limiter aux urgences vitales pour faire des économies et réduire l'attractivité de la France. La gauche et de nombreux soignants jugent qu'elle protège la santé publique et évite des soins plus coûteux aux urgences.",
 pour:"La France est l'un des rares pays européens aussi généreux ; restreindre l'AME aux urgences limite les abus et les dépenses.",
 contre:"Soigner tôt coûte moins cher que soigner tard : supprimer l'AME menacerait la santé de tous et engorgerait l'hôpital.",
 figs:[["1,21 Md€","Crédits de l'AME prévus au budget 2027","x_kohen_ame"]],
 links:{},
 voices:[["retailleau","xame_r","pour"],["lepen","xame_lp","pour"],["retailleau","xame_r2","pour"],["melenchon","xame_m","contre"]]});

// ---- Réseaux sociaux
S("x_a_tribune","La Tribune Dimanche, tribune de Gabriel Attal","15 août 2026","https://www.latribune.fr/article/la-tribune-dimanche/opinions/83265642472836/opinion-interdire-les-reseaux-au-moins-de-15-ans-il-faut-un-referendum-par-gabriel-attal-depute-renaissance-des-hauts-de-seine-et-candidat-a-la-presidentielle");
S("x_p_qr_ecole","« L'école : vos questions » (edouardphilippe.fr)","oct. 2026","https://edouardphilippe.fr/questions-reponses/ecoles");
S("x_pp_acte1","Place publique, « Acte I, notre vision pour la France »","25 mars 2026","https://place-publique.eu/document/3Ari5O0s5O1L4iK1uyUhI0/pp-acte-un.pdf");
S("x_cc_2026911","Conseil constitutionnel, décision n° 2026-911 DC","14 août 2026","https://conseil-constitutionnel.fr/actualites/la-decision-en-bref-decision-n-2026-911-dc-du-14-aout-2026");
S("x_finfo_attal_rs","franceinfo (AFP)","16 août 2026","https://www.franceinfo.fr/internet/reseaux-sociaux/une-course-contre-la-montre-a-demarre-gabriel-attal-appelle-a-un-referendum-sur-l-interdiction-des-reseaux-aux-moins-de-15-ans_8149565.html");
Q("xrs_a","attal","x_a_tribune","Car, oui, une loi de protection de l'enfance contenant une interdiction des réseaux sociaux aux moins de 15 ans relève de la « politique sociale » de la nation et peut donc être soumise à référendum, en vertu de l'article 11 de la Constitution.");
Q("xrs_a2","attal","x_finfo_attal_rs","Une course contre la montre a démarré. Si l'on repartait de zéro avec une nouvelle procédure législative, il faudrait probablement jusqu'à deux ans pour que l'interdiction entre en vigueur.");
Q("xrs_p","philippe","x_p_qr_ecole","Édouard Philippe est favorable à l'interdiction des réseaux sociaux aux moins de 15 ans. Cette loi a été censurée par le Conseil constitutionnel pour des raisons de rédaction, pas de principe.","Extrait de son site de campagne");
Q("xrs_g","glucksmann","x_pp_acte1","Interdire les réseaux sociaux pour les moins de 15 ans. Bannir Tik Tok, plateforme qui concentre les pires dérives des réseaux sociaux, menace notre souveraineté et déstabilise nos démocraties.","Programme de Place publique");
D({id:"reseaux15", theme:"Numérique", q:"Faut-il interdire les réseaux sociaux aux moins de 15 ans ?",
 ctx:"Le Parlement a voté en juillet 2026 l'interdiction des réseaux sociaux avant 15 ans, mais le Conseil constitutionnel l'a censurée le 14 août, jugeant l'atteinte à la liberté d'expression disproportionnée et les garanties sur la vie privée insuffisantes. En décembre, la Commission européenne a indiqué que la France pouvait avancer. La plupart des candidats veulent remettre l'ouvrage sur le métier, certains par référendum ; d'autres préfèrent réguler les algorithmes plutôt qu'interdire.",
 pour:"Les réseaux sociaux exposent les enfants à l'addiction, au harcèlement et à des contenus violents : il faut un âge minimum, comme pour l'alcool.",
 contre:"Une interdiction générale est difficile à contrôler, impose de vérifier l'âge de tous et ne s'attaque pas aux algorithmes eux-mêmes.",
 figs:[["14 août 2026","Censure de l'interdiction votée en juillet par le Conseil constitutionnel","x_cc_2026911"]],
 links:{se:["s2025-337"]},
 voices:[["attal","xrs_a","pour"],["philippe","xrs_p","pour"],["glucksmann","xrs_g","pour"],["attal","xrs_a2","pour"]]});

// ---- Proportionnelle
S("x_g_lcp_prop","LCP, meeting de Paris","7 déc. 2026","https://lcp.fr/actualites/presidentielle-2027-raphael-glucksmann-promet-la-proportionnelle-avant-de-dissoudre-l");
S("x_m_6e","Programme « L'Avenir en commun », chap. « Le pouvoir au peuple » (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre1");
S("x_r_ps_prop","Public Sénat, à la sortie de Matignon (cité par Déchiffrer 2027)","2 juin 2025","https://dechiffrer2027.fr/mesure/retailleau/scrutin-legislatif");
Q("xpr_lp","lepen","lp_orleans_cnews","C'est pourquoi nous établirons un mode de scrutin proportionnel, avec prime majoritaire pour permettre de dégager des majorités, garantissant la juste représentation de tous les courants.");
Q("xpr_g","glucksmann","x_g_lcp_prop","Avec moi, le gouvernement gouvernera et l'Assemblée nationale sera souveraine et elle sera représentative des choix du peuple français, réellement.");
Q("xpr_m","melenchon","x_m_6e","Élire l'Assemblée nationale au scrutin proportionnel.","Extrait de son programme");
Q("xpr_r","retailleau","x_r_ps_prop","L'éparpillement auquel le mode de scrutin (proportionnel) conduirait est en réalité profondément déstabilisant pour le pays.");
D({id:"proportionnelle", theme:"Institutions", q:"Faut-il élire les députés à la proportionnelle ?",
 ctx:"Depuis 1988, les 577 députés sont élus au scrutin majoritaire à deux tours, circonscription par circonscription (la proportionnelle n'a été utilisée qu'en 1986). Ce mode de scrutin relève d'une loi ordinaire. Depuis 2024, aucune majorité absolue ne se dégage à l'Assemblée. Le RN, LFI et Raphaël Glucksmann veulent la proportionnelle, avec ou sans prime majoritaire ; LR y voit un facteur d'instabilité.",
 pour:"Chaque voix compte : la proportionnelle donne une Assemblée fidèle aux choix des électeurs et pousse aux compromis.",
 contre:"La proportionnelle émiette l'Assemblée, rend les coalitions fragiles et coupe le lien entre un député et son territoire.",
 figs:[["577","députés élus au scrutin majoritaire, un par circonscription","x_r_ps_prop"]],
 links:{an:["v519","v3054"]},
 voices:[["lepen","xpr_lp","pour"],["glucksmann","xpr_g","pour"],["melenchon","xpr_m","pour"],["retailleau","xpr_r","contre"]]});

// ---- Mercosur
S("x_a_mercosur","Programme « Mes chantiers capitaux » (attalpresident.fr)","juin 2026","https://attalpresident.fr/programme/mesures/clauses-miroir-systematiques");
S("x_lr_produire","Les Républicains, « Nos propositions pour la France », p. 24","févr. 2026","https://republicains.fr/wp-content/uploads/2026/02/LR_Produire_Plus_LIVRET.pdf");
S("x_relevons_eu","Relevons, « Europe et souveraineté : ce que disent 12 candidats »","3 déc. 2026","https://relevons.fr/presidentielle-2027-europe-souverainete");
Q("xme_g","glucksmann","x_pp_acte1","S'opposer aux traités comme le Mercosur qui placent nos éleveurs dans une situation injuste et intenable.","Programme de Place publique");
Q("xme_a","attal","x_a_mercosur","Aucun accord commercial signé sans clauses miroir imposant aux importations les normes exigées des producteurs français.","Extrait de son programme");
Q("xme_r","retailleau","x_lr_produire","La France portera au niveau européen l'imposition systématique de clauses de réciprocité dans tous les accords commerciaux.","Programme des Républicains");
Q("xme_m","melenchon","x_m_ch3m","Refuser le libre-échange, instaurer un protectionnisme écologique et la coopération économique entre les États.","Extrait de son programme");
D({id:"mercosur", theme:"Agriculture", q:"Faut-il bloquer l'accord commercial UE-Mercosur, quitte à entrer en crise avec Bruxelles ?",
 ctx:"Négocié pendant plus de vingt ans avec l'Argentine, le Brésil, le Paraguay et l'Uruguay, l'accord de libre-échange UE-Mercosur a été signé malgré l'opposition de la France et s'applique à titre provisoire depuis le 1er mai 2026. Les agriculteurs dénoncent une concurrence déloyale (viande, sucre, volailles produits avec des normes moins strictes). Presque tous les candidats s'y opposent, mais divergent sur la méthode : veto, clauses miroirs, recours en justice ou sortie du libre-échange.",
 pour:"L'accord sacrifie l'élevage français et fait entrer des produits interdits chez nous : la France doit tout faire pour l'arrêter.",
 contre:"Bloquer l'accord isole la France en Europe et prive ses industriels et ses viticulteurs de débouchés ; mieux vaut obtenir des garanties.",
 figs:[["1er mai 2026","Application provisoire de l'accord, signé malgré l'opposition française","x_relevons_eu"]],
 links:{eu:["e183884","e184191"]},
 voices:[["glucksmann","xme_g","pour"],["melenchon","xme_m","pour"],["attal","xme_a","autre"],["retailleau","xme_r","autre"]]});

// ---- Cannabis
S("x_m_ch4f","Programme « L'Avenir en commun », chap. « Faire de la santé un enjeu global » (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre4");
S("x_ss_cannabis","RTL (2024), cité par Soft Secrets","19 oct. 2026","https://softsecrets.com/fr/article/presidentielles-2027-la-position-des-candidats-sur-le-cannabis");
S("x_ladep_narco","La Dépêche du Midi","20 sept. 2026","https://www.ladepeche.fr/2026/09/20/presidentielle-2027-ce-que-proposent-les-candidats-dans-la-lutte-contre-le-trafic-de-drogue-13554505.php");
Q("xca_m","melenchon","x_m_ch4f","Légaliser et encadrer par un monopole d'État la consommation, la production et la vente de cannabis à des fins médicales et récréatives dans des conditions permettant de lutter publiquement contre l'addiction.","Extrait de son programme");
Q("xca_g","glucksmann","x_ss_cannabis","Envoyer la police faire la chasse aux fumeurs de joints n'est pas la solution. Ça va surcharger les forces de police et on ne les aura pas pour se focaliser sur les criminels.","Il propose une convention citoyenne sur la légalisation");
D({id:"cannabis", theme:"Sécurité", q:"Faut-il légaliser le cannabis pour assécher les trafics ?",
 ctx:"La France compte parmi les pays européens où l'on consomme le plus de cannabis, alors que la loi y est l'une des plus sévères. Le narcotrafic est devenu plus violent et l'arsenal pénal a été renforcé (parquet anticriminalité organisée). LFI veut une légalisation sous monopole d'État ; Raphaël Glucksmann propose une convention citoyenne ; le RN, LR et Horizons défendent la « tolérance zéro », Édouard Philippe allant jusqu'à un « état d'urgence narco ».",
 pour:"La prohibition a échoué : légaliser permet de contrôler les produits, de financer la prévention et de couper l'argent des réseaux.",
 contre:"Légaliser banalise une drogue nocive pour les jeunes, et les trafiquants se reporteraient sur la cocaïne et les drogues de synthèse.",
 figs:[],
 links:{an:["v1102","v1242","v1110"], se:["s2025-130"]},
 voices:[["melenchon","xca_m","pour"],["glucksmann","xca_g","autre"]]});

// ---- Retraite par capitalisation
S("x_tf1_capi","TF1 Info, reportage sur la capitalisation","18 nov. 2026","https://www.tf1info.fr/politique/elections/presidentielle/reportage-video-retraite-par-capitalisation-beaucoup-de-francais-constituent-deja-cette-epargne-sans-forcement-le-savoir-2476482.html");
S("x_tf1_capi2","TF1 Info, « Qui propose et qui s'oppose à la capitalisation »","17 nov. 2026","https://www.tf1info.fr/politique/elections/presidentielle/presidentielle-2027-qui-propose-et-qui-s-oppose-a-l-introduction-d-une-retraite-par-capitalisation-2476357.html");
S("x_ladep_capi","Débat de la primaire (BFMTV), cité par La Dépêche","13 nov. 2026","http://www.ladepeche.fr/2026/11/13/presidentielle-2027-retraites-quels-candidats-veulent-une-dose-de-capitalisation-pour-vos-pensions-et-qui-sy-oppose-13649368.php");
S("x_opinion_capi","Vidéo sur ses réseaux, citée par l'Opinion","17 nov. 2026","https://www.lopinion.fr/politique/comme-marine-le-pen-ces-candidats-favorables-a-une-part-de-retraite-par-capitalisation");
S("x_lcp_capi","LCP","17 nov. 2026","https://lcp.fr/actualites/reforme-des-retraites-c-est-quoi-la-capitalisation-obligatoire-que-marine-le-pen-veut");
Q("xcp_lp","lepen","x_tf1_capi","Nous allons proposer de compléter le système des retraites par répartition, par un pilier de capitalisation. Ce pilier de capitalisation universelle sera une vraie révolution.");
Q("xcp_m","melenchon","x_tf1_capi","La capitalisation, c'est un piège, mes amis. Le jour où il y a une crise du capitalisme, vous n'avez plus rien.");
Q("xcp_p","philippe","x_tf1_capi2","Grâce à cela, tous les salariés seront associés à la valorisation du capital. Et c'est comme ça qu'on réconcilie le travail et le capital et qu'on en fait bénéficier chacun.");
Q("xcp_g","glucksmann","x_ladep_capi","Il n'y aura pas de capitalisation.");
Q("xcp_l","lisnard","x_opinion_capi","Dans l'idéal, il faudrait une retraite par capitalisation obligatoire, exclusive.");
D({id:"capitalisation", theme:"Retraites", q:"Faut-il introduire une part de retraite par capitalisation obligatoire ?",
 ctx:"Le système français repose sur la répartition : les cotisations des actifs paient les pensions des retraités. Avec moins d'actifs par retraité, l'idée d'ajouter un étage de capitalisation (épargne placée sur les marchés) progresse : Marine Le Pen, Édouard Philippe, Gabriel Attal, Bruno Retailleau et David Lisnard en proposent tous une version, de quelques centaines d'euros par an à 40 % des cotisations. La gauche y voit une porte ouverte aux fonds de pension et au risque financier.",
 pour:"Un étage de capitalisation complète les pensions, profite de la croissance des marchés et soulage un système par répartition sous tension.",
 contre:"La capitalisation expose les retraites aux krachs, et la transition oblige à payer deux fois : les pensions actuelles et l'épargne des jeunes.",
 figs:[["≈ 900 Md€","Fonds visé « en une génération » par le pilier de capitalisation du RN (estimation de la candidate)","x_lcp_capi"]],
 links:{an:["v3684"]},
 voices:[["lepen","xcp_lp","pour"],["philippe","xcp_p","pour"],["lisnard","xcp_l","pour"],["melenchon","xcp_m","contre"],["glucksmann","xcp_g","contre"]]});

// ---- Déserts médicaux
S("x_a_blois","attalpresident.fr, débat à Blois et Bourges","5 oct. 2026","https://attalpresident.fr/actualites/gabriel-attal-debat-avec-les-francais-a-blois-et-a-bourges");
S("x_lp_ambsante","Réponses écrites à « Ambition Santé 2027 »","2026","https://ambitionsante2027.fr/questions-aux-candidats/marine-le-pen");
S("x_civ_deserts","Sénat, « L'Essentiel » sur la proposition de loi contre les déserts médicaux (via Civiqo)","2026","https://www.civiqo.fr/presidentielle-2027/positions/deserts-medicaux");
Q("xdm_m","melenchon","x_m_ch4f","Réguler l'installation des médecins, généraliser les guichets uniques pour les démarches d'installation des soignants.","Extrait de son programme");
Q("xdm_a","attal","x_a_blois","Imposer aux généralistes leur lieu d'installation serait contre-productif, car on ne réussirait pas à couvrir tous les besoins. Le sujet est avant tout le nombre de médecins.");
Q("xdm_lp","lepen","x_lp_ambsante","Régulation à l'installation : engagement des futurs praticiens à exercer pendant une certaine durée dans les zones déficitaires, implantation limitée dans les zones surdotées pour les médecins conventionnés.");
D({id:"desertsmedicaux", theme:"Santé", q:"Faut-il limiter la liberté d'installation des médecins pour lutter contre les déserts médicaux ?",
 ctx:"La liberté d'installation est un principe de la médecine libérale depuis 1971. Des millions de Français n'ont pas de médecin traitant. En mai 2025, l'Assemblée a voté une proposition de loi transpartisane soumettant l'installation en zone bien dotée à l'autorisation de l'ARS (un départ pour une arrivée) ; son examen au Sénat n'est pas achevé. Les médecins s'y opposent, estimant que le vrai problème est le manque de praticiens.",
 pour:"La santé est financée par la Sécurité sociale : il est légitime de demander aux médecins d'aller là où sont les besoins.",
 contre:"La contrainte découragerait les vocations et déplacerait la pénurie sans former un médecin de plus.",
 figs:[["6,4 millions","d'assurés sans médecin traitant","x_civ_deserts"],["1971","La liberté d'installation consacrée par la loi","x_civ_deserts"]],
 links:{an:["v600"]},
 voices:[["melenchon","xdm_m","pour"],["lepen","xdm_lp","pour"],["attal","xdm_a","contre"]]});

// ---- Budget de la défense
S("x_a_livret","Livret-programme « Prenons un temps d'avance » (Renaissance)","2 déc. 2026","https://doc.parti.re/2026/Un%20temps%20d'avance.pdf");
S("x_lcp_m_prog","LCP, « Ce qui change dans le nouveau programme de Jean-Luc Mélenchon »","6 nov. 2026","https://lcp.fr/actualites/presidentielle-2027-ce-qui-change-dans-le-nouveau-programme-de-jean-luc-melenchon-444841");
S("x_civ_def","Civiqo, d'après la loi n° 2026-791 du 16 août 2026 (programmation militaire) et l'OTAN","2026","https://www.civiqo.fr/presidentielle-2027/positions/budget-defense");
S("x_swipe_def","Swipe Your President, d'après les estimations de l'OTAN","déc. 2026","https://swipeyourpresident.com/sujets/budget-de-la-defense");
Q("xdf_a","attal","x_a_livret","Porter le budget de la défense à 3 % du PIB d'ici 2032, puis [...] à 3,5 % en 2035.","Extrait de son livret-programme");
Q("xdf_m","melenchon","x_lcp_m_prog","Rejeter le tribut, exigé par les États-Unis, de 5 % du PIB consacré aux dépenses de défense.","Extrait de son programme");
Q("xdf_lp","lepen","x_rn2024","Sanctuariser la trajectoire budgétaire de la Loi de Programmation Militaire.","Programme du RN aux législatives de 2024");
D({id:"defense35", theme:"Défense", q:"Faut-il porter le budget de la défense à 3,5 % du PIB, quitte à économiser ailleurs ?",
 ctx:"Face à la menace russe et au désengagement américain, les pays de l'OTAN se sont engagés en 2025 à consacrer au moins 3,5 % de leur PIB à la défense d'ici 2035 (5 % avec la sécurité au sens large). La loi de programmation militaire actualisée en août 2026 ajoute 36 milliards d'euros d'ici 2030 et vise 2,5 % du PIB. La droite et le centre veulent accélérer ; LFI refuse ce qu'elle appelle un « tribut » exigé par Washington.",
 pour:"Une armée crédible est la meilleure garantie de paix : sans effort massif, la France ne pourra pas se défendre ni protéger l'Europe.",
 contre:"Chaque milliard pour l'armement manque à l'école, à l'hôpital ou au climat, et nourrit une course aux armements.",
 figs:[["≈ 2,2 %","du PIB consacré à la défense en 2026 (estimation OTAN)","x_swipe_def"],["57,1 → 75,7 Md€","Crédits des armées de 2026 à 2030 selon la loi de programmation actualisée","x_civ_def"],["3,5 %","Objectif OTAN pour 2035, inscrit dans la loi","x_civ_def"]],
 links:{se:["s2025-293","s2025-126"], eu:["e182483","e181587"]},
 voices:[["attal","xdf_a","pour"],["lepen","xdf_lp","autre"],["melenchon","xdf_m","contre"]]});

// ---- Fonctionnaires
S("x_opinion_fp","l'Opinion, grand oral de franceinfo sur les services publics","12 nov. 2026","https://www.lopinion.fr/politique/services-publics-entre-open-bar-et-cure-dausterite-le-grand-ecart-des-candidats");
S("x_gazette_fp","La Gazette des communes, grand oral de franceinfo","12 nov. 2026","https://www.lagazettedescommunes.com/etat-et-collectivites/democratie-locale/elections-presidentielles/creation-ou-suppression-de-postes-de-fonctionnaires-comment-se-positionnent-les-candidats-a-la-presidentielle.3U64L5YMERAOXKHBAEFVRRNXMA.html");
S("x_capital_fp","Capital, d'après l'Insee","7 nov. 2026","https://www.capital.fr/economie-politique/250-000-fonctionnaires-en-moins-en-cinq-ans-cest-un-effort-faisable-assure-edouard-philippe-1531690");
Q("xfp_p","philippe","x_opinion_fp","Il y aura 750 000 fonctionnaires qui partent à la retraite dans les 5 ans qui viennent, je propose de ne pas en renouveler un sur trois.");
Q("xfp_r","retailleau","x_gazette_fp","La bureaucratie française tue.");
Q("xfp_a","attal","x_opinion_fp","Je propose qu'on teste quelque chose qui n'a jamais été testé : c'est un plan de départs volontaires dans la fonction publique.");
Q("xfp_m","melenchon","x_opinion_fp","Il y a une volonté claire, nette et précise de détruire le service public pour que le secteur privé prenne sa place.");
D({id:"fonctionnaires", theme:"Dette publique", q:"Faut-il supprimer des centaines de milliers de postes de fonctionnaires ?",
 ctx:"La France compte environ 5,85 millions d'agents publics, répartis entre l'État, les collectivités et l'hôpital. Pour réduire le déficit, la droite et le centre proposent de ne pas remplacer une partie des départs à la retraite : 100 000 postes en moins pour Gabriel Attal (départs volontaires), 250 000 pour Édouard Philippe, 400 000 pour Bruno Retailleau et David Lisnard, souvent avec l'aide de l'intelligence artificielle. La gauche veut au contraire recruter, notamment à l'hôpital, à l'école et dans la justice.",
 pour:"L'administration est trop lourde : moins de postes de bureau, c'est des économies et plus de moyens pour le terrain.",
 contre:"Les services publics manquent déjà de bras ; supprimer des postes dégrade l'hôpital, l'école et la justice.",
 figs:[["5,85 millions","d'agents publics en France (Insee)","x_capital_fp"],["247,6 Md€","de rémunérations brutes versées par les administrations en 2025","x_opinion_fp"]],
 links:{an:["v4241"], se:["s2025-125"]},
 voices:[["philippe","xfp_p","pour"],["retailleau","xfp_r","pour"],["attal","xfp_a","pour"],["melenchon","xfp_m","contre"]]});

// ---- Israël / Gaza
S("x_lcp_lp_pal","LCP (AFP), devant l'Association de la presse diplomatique","3 déc. 2026","https://lcp.fr/actualites/si-elle-est-elue-marine-le-pen-promet-de-revenir-sur-la-reconnaissance-par-la-france-d");
S("x_parisien_r_pal","Le Parisien (AFP), devant l'Association de la presse diplomatique","9 déc. 2026","https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-bruno-retailleau-ne-remettra-pas-en-cause-la-reconnaissance-de-letat-palestinien-sil-est-elu-president-09-12-2026-Z7I66I7ERBDILBMHEVKNZIRMOY.php");
S("x_g_lci_sept","LCI, débat de la primaire","23 sept. 2026","https://youtube.com/watch?v=Z5RCOGZJDF8&t=4526s","https://youtube.com/watch?v=Z5RCOGZJDF8&t=4526s");
S("x_m_ch2m","Programme « L'Avenir en commun », chap. « Une France indépendante au service de la paix » (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre2");
S("x_civ_pal","Civiqo, d'après le ministère des Affaires étrangères et la Commission européenne","2026","https://www.civiqo.fr/presidentielle-2027/positions/palestine");
Q("xis_lp","lepen","x_lcp_lp_pal","Oui, je dénoncerai la reconnaissance tout en expliquant que je serai la première à défendre l'existence de deux Etats, et donc la reconnaissance de la Palestine, lorsque cet Etat ne sera plus un Etat terroriste à la main du Hamas.");
Q("xis_r","retailleau","x_parisien_r_pal","Tel qu'Emmanuel Macron l'a dit, c'est une erreur. On ne peut pas dire en avril, je pose des conditions, et quatre mois après, ces conditions n'étant pas remplies, brutalement, reconnaître.","Il ne reviendrait pourtant pas sur la reconnaissance et écarte des sanctions immédiates");
Q("xis_g","glucksmann","x_g_lci_sept","Je me bats pour qu'on bannisse les produits issus des colonies. Je me bats pour que enfin il y ait des sanctions contre le gouvernement israélien.");
Q("xis_m","melenchon","x_m_ch2m","Assumer que, quelle que soit l'option préférentielle du peuple palestinien, aucun respect de ses droits ne sera possible sans contraindre le gouvernement israélien via des sanctions, la rupture de l'accord de coopération économique entre l'UE et Israël, un embargo sur les armes et biens à double usage à destination d'Israël.","Extrait de son programme");
D({id:"israelsanctions", theme:"International", q:"La France doit-elle pousser pour des sanctions européennes contre le gouvernement israélien ?",
 ctx:"La France a reconnu l'État de Palestine le 22 septembre 2025. La guerre à Gaza, la situation humanitaire et la colonisation en Cisjordanie ont conduit plusieurs pays, dont la France, à vouloir restreindre le commerce avec les colonies. La gauche demande la suspension de l'accord d'association UE-Israël et un embargo sur les armes ; la droite et le RN refusent des sanctions et Marine Le Pen promet de revenir sur la reconnaissance de la Palestine.",
 pour:"Le droit international doit avoir un prix : sans sanctions, la colonisation et les violations continueront.",
 contre:"Sanctionner Israël affaiblit un allié face au terrorisme ; la paix passe par la diplomatie et la défaite du Hamas.",
 figs:[["32 %","des échanges de biens d'Israël se font avec l'UE (42,6 Md€ en 2024)","x_civ_pal"],["22 sept. 2025","Reconnaissance de l'État de Palestine par la France","x_lcp_lp_pal"]],
 links:{eu:["e179048"]},
 voices:[["melenchon","xis_m","pour"],["glucksmann","xis_g","pour"],["retailleau","xis_r","autre"],["lepen","xis_lp","contre"]]});

// ---- Pesticides
S("x_m_ch1f","Programme « L'Avenir en commun », chap. « Les nouveaux droits de l'espèce » (melenchon2027.fr)","6 nov. 2026","https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre1");
S("x_r_precaution","Projet de Bruno Retailleau, mesure « Supprimer le principe de précaution par référendum » (avecretailleau.fr)","11 sept. 2026","https://avecretailleau.fr/projet/mesure/supprimer-le-principe-de-precaution-par-referendum");
S("x_finfo_acet","franceinfo, « Autoriser ou interdire l'acétamipride ? »","3 sept. 2026","https://www.franceinfo.fr/environnement/loi-duplomb/autoriser-ou-interdire-l-acetamipride-on-a-demande-aux-principaux-candidats-a-la-presidentielle-leur-avis-sur-son-utilisation_8170565.html");
S("x_pp_acte1b","Place publique, projet « Acte I » (PDF)","juin 2025","https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf");
S("x_an_ppl1842","Assemblée nationale, proposition de loi n° 1842 (exposé des motifs)","16 sept. 2025","https://www.assemblee-nationale.fr/dyn/opendata/PIONANR5L17B1842.html");
Q("xpe_m","melenchon","x_m_ch1f","Planifier la réduction progressive des doses d'engrais et de pesticides, interdire immédiatement les plus dangereux (glyphosate, néonicotinoïdes) et l'importation de productions qui en contiennent","Extrait de son programme");
Q("xpe_r","retailleau","x_r_precaution","Abandonner sur les produits phytosanitaires les trajectoires arbitraires, à commencer par l'objectif uniforme de réduction de 50 % fixé par Ecophyto 2030, au profit d'une logique d'autorisation au cas par cas, fondée sur l'analyse scientifique des risques et des bénéfices.","Extrait de son projet");
Q("xpe_a","attal","x_finfo_acet","J'ai assumé de voter les mesures de réintroduction de l'acétamipride parce que ce n'est pas cohérent, juste et logique d'interdire sans solution à nos agriculteurs en France des produits qui sont homologués et autorisés dans d'autres pays de l'Union européenne");
Q("xpe_g","glucksmann","x_pp_acte1b","Éliminer les produits chimiques dangereux en interdisant les pesticides les plus néfastes, glyphosate, néonicotinoïdes tueurs d'abeilles","Programme de Place publique");
D({id:"pesticides", theme:"Agriculture", q:"Faut-il autoriser à nouveau certains pesticides interdits, comme l'acétamipride, pour aider les agriculteurs ?",
 ctx:"La loi Duplomb (août 2025) prévoyait de réautoriser par dérogation l'acétamipride, un néonicotinoïde interdit en France depuis 2018 mais autorisé ailleurs dans l'Union européenne. Le Conseil constitutionnel avait censuré cette disposition, après une pétition record de plus de deux millions de signatures. La loi d'urgence agricole de 2026 a rouvert la porte à des dérogations encadrées. Les filières concernées (betterave, noisette) dénoncent une concurrence déloyale ; apiculteurs, médecins et ONG alertent sur la santé et la biodiversité.",
 pour:"Interdire en France ce qui est autorisé chez nos voisins pénalise nos agriculteurs et fait entrer des produits importés traités avec les mêmes substances.",
 contre:"Les néonicotinoïdes tuent les pollinisateurs et posent des questions de santé publique : la France doit protéger plutôt qu'aligner vers le bas.",
 figs:[["2 129 204","signatures pour la pétition « Non à la loi Duplomb », un record à l'Assemblée","x_an_ppl1842"],["2018","Année d'interdiction des néonicotinoïdes en France","x_an_ppl1842"]],
 links:{an:["v2957","v8427"], se:["s2025-340"]},
 voices:[["melenchon","xpe_m","contre"],["glucksmann","xpe_g","contre"],["attal","xpe_a","pour"],["retailleau","xpe_r","pour"]]});

// ---- Voiture thermique 2035
S("x_politico_compet","Politico Europe, sommet sur la compétitivité économique","13 oct. 2026","https://www.politico.eu/article/philippe-glucksmann-retailleau-les-temps-forts-du-sommet-sur-la-competitivite-economique-de-politico");
S("x_sdes_immat","SDES (ministère de la Transition écologique), immatriculations 2025","11 févr. 2026","https://www.statistiques.developpement-durable.gouv.fr/immatriculations-de-voitures-en-2025-le-marche-du-neuf-baisse-celui-de-loccasion-resiste");
S("x_liveplaque_ev","Liveplaque, d'après les données mensuelles du SDES","19 oct. 2026","https://liveplaque.fr/chiffres-automobile-securite-routiere/part-voitures-electriques-immatriculations/");
Q("xth_lp","lepen","x_rn2024","Renoncer à l'interdiction de la vente des voitures à moteur thermique à l'horizon 2035 et inciter les constructeurs français à développer des véhicules propres abordables","Programme du RN aux législatives de 2024");
Q("xth_p","philippe","x_politico_compet","Une stratégie, ça doit s'appuyer sur une analyse précise des moyens qu'on est capable de mettre en œuvre. Et de fait, on n'a pas été capable de mettre en œuvre ce qui aurait permis de rendre cette stratégie possible, pour autant qu'elle ait été adaptée");
Q("xth_g","glucksmann","x_politico_compet","Je ne vois pas du tout en quoi cet objectif [de 2035] était une erreur");
D({id:"thermique2035", theme:"Écologie", q:"Faut-il maintenir la fin de la vente des voitures neuves essence et diesel en 2035 ?",
 ctx:"L'Union européenne a adopté en 2023 la fin des ventes de voitures neuves émettant du CO2 à partir de 2035. Fin 2025, la Commission a proposé d'assouplir l'objectif (90 % de baisse des émissions au lieu de 100 %), sous la pression de constructeurs confrontés à la concurrence chinoise. Les ventes de voitures électriques progressent nettement en France, aidées par le bonus et le leasing social, mais restent minoritaires.",
 pour:"Une date ferme donne de la visibilité aux industriels et est indispensable pour tenir nos objectifs climatiques et réduire notre dépendance au pétrole.",
 contre:"Imposer l'électrique trop vite pénalise les ménages modestes et les zones rurales, et offre le marché aux constructeurs chinois.",
 figs:[["19,9 %","des voitures neuves vendues en France en 2025 étaient électriques (16,8 % en 2024)","x_sdes_immat"],["31,2 %","Part de l'électrique de janvier à septembre 2026 (calcul Liveplaque)","x_liveplaque_ev"]],
 links:{eu:["e176302"]},
 voices:[["glucksmann","xth_g","pour"],["philippe","xth_p","autre"],["lepen","xth_lp","contre"]]});

// ---- Encadrement des loyers
S("x_m_ch3f","Programme « L'Avenir en commun », chap. « Une France sans déserts de droits » (melenchon2027.fr)","6 nov. 2026","https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3");
S("x_lr_logement","Les Républicains, propositions sur le logement (PDF)","mai 2026","https://republicains.fr/wp-content/uploads/2026/05/LR_Logement.pdf");
S("x_loyerconforme","LoyerConforme, d'après les arrêtés préfectoraux","9 déc. 2026","https://loyerconforme.com/villes");
S("x_senat_ppl168","Sénat, proposition de loi n° 168 (exposé des motifs)","2025","https://www.senat.fr/leg/exposes-des-motifs/ppl25-168-expose.html");
Q("xlo_m","melenchon","x_m_ch3f","Geler les loyers le temps de déployer un encadrement des loyers partout sur le territoire et à la baisse dans les grandes villes","Extrait de son programme");
Q("xlo_g","glucksmann","x_pp_acte1b","Encadrer les loyers dans les zones en grande tension pour garantir l'accès au logement aux ménages modestes.","Programme de Place publique");
Q("xlo_r","retailleau","x_lr_logement","Les dispositifs issus de la loi ELAN seront supprimés. On ne résout pas une pénurie en administrant les prix.","Propositions des Républicains, son parti");
D({id:"loyers", theme:"Logement", q:"Faut-il généraliser l'encadrement des loyers à toutes les villes où le logement est cher ?",
 ctx:"Réintroduit à titre expérimental par la loi ELAN de 2018, l'encadrement des loyers plafonne le loyer des nouveaux baux selon un loyer de référence fixé par le préfet. Il s'applique dans 9 territoires (Paris, Lille, Lyon, Bordeaux, Montpellier, Grenoble, le Pays basque et deux intercommunalités de Seine-Saint-Denis). Une loi de novembre 2026 l'a prolongé jusqu'en 2028, sans l'étendre. La gauche veut le généraliser ; la droite veut le supprimer, estimant qu'il décourage les propriétaires de louer.",
 pour:"Les loyers absorbent une part écrasante du budget des locataires : plafonner les excès protège les ménages modestes sans coût pour l'État.",
 contre:"Bloquer les prix ne crée pas un seul logement : cela décourage l'investissement locatif et aggrave la pénurie.",
 figs:[["9 territoires","soit près de 70 communes, appliquent l'encadrement en 2026","x_loyerconforme"],["46 %","des annonces parisiennes dépassent le plafond, selon LoyerConforme","x_loyerconforme"],["3 300 €","récupérés en moyenne par les locataires parisiens ayant signalé un dépassement (1er semestre 2025)","x_senat_ppl168"]],
 links:{se:["s2026-25","s2025-147"]},
 voices:[["melenchon","xlo_m","pour"],["glucksmann","xlo_g","pour"],["retailleau","xlo_r","contre"]]});

// ---- ZFE
S("x_m_ch3b","Programme « L'Avenir en commun », chap. « Les grands chantiers de la bifurcation écologique » (melenchon2027.fr)","6 nov. 2026","https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3");
S("x_l_zfe","Nouvelle Énergie, « Quel candidat veut supprimer les ZFE ? » (message de David Lisnard du 21 mai 2026)","21 mai 2026","https://unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-zones-a-faibles-emissions-zfe/");
S("x_re_conv","Renaissance, conventions thématiques « Pour une nouvelle donne économique et climatique », p. 65","juil. 2025","https://doc.parti.re/Conventions-thematiques_Nouvelle-donne.pdf#page=65");
S("x_spf_air","Santé publique France, « La pollution de l'air : des progrès pour notre santé nécessaires et possibles »","13 oct. 2025","https://www.santepubliquefrance.fr/les-actualites/la-pollution-de-lair-des-progres-pour-notre-sante-necessaires-et-possibles");
S("x_repere_zfe","Repère 2027, « Écologie : ce que proposent les candidats »","déc. 2026","https://repere2027.fr/programmes/ecologie");
Q("xzf_lp","lepen","x_rn2024","Supprimer les zones à faibles émissions (ZFE)","Programme du RN aux législatives de 2024");
Q("xzf_m","melenchon","x_m_ch3b","Décréter un moratoire sur les zones à faibles émissions (ZFE) dans leur conception actuelle, dont les critères induisent des inégalités sociales et une trop grande tolérance à l'égard de certains véhicules, notamment les SUV, qualifiés à tort de non-polluants","Extrait de son programme");
Q("xzf_l","lisnard","x_l_zfe","La suppression des ZFE censurée pour un cavalier législatif ? Ok, une fois au pouvoir, nous les supprimerons par une loi en bonne et due forme, et au galop.");
Q("xzf_a","attal","x_re_conv","Rétablir les zones à faibles émissions pour les villes volontaires","Propositions de Renaissance, son parti");
D({id:"zfe", theme:"Écologie", q:"Faut-il supprimer les zones à faibles émissions (ZFE) qui interdisent les voitures les plus polluantes en ville ?",
 ctx:"Les ZFE, généralisées par la loi Climat et résilience de 2021, restreignent l'accès des grandes agglomérations aux véhicules les plus anciens selon leur vignette Crit'Air. Leur suppression, votée par le Parlement dans la loi de simplification, a été censurée par le Conseil constitutionnel le 21 mai 2026 comme « cavalier législatif » : le droit est donc inchangé. Le sujet divise de façon inhabituelle : RN, LR, une partie de LFI veulent les supprimer ou les suspendre, écologistes et une partie du centre veulent les garder ou les laisser aux villes.",
 pour:"Les ZFE excluent des villes ceux qui n'ont pas les moyens de changer de voiture : c'est une écologie punitive qui frappe d'abord les classes populaires et périurbaines.",
 contre:"La pollution de l'air tue des dizaines de milliers de personnes par an : renoncer aux ZFE, c'est sacrifier la santé des habitants des villes.",
 figs:[["≈ 40 000","décès par an attribuables aux particules fines en France","x_spf_air"],["21 mai 2026","Censure par le Conseil constitutionnel de la suppression votée au Parlement","x_repere_zfe"]],
 links:{an:["v2190","v6183"]},
 voices:[["lepen","xzf_lp","pour"],["lisnard","xzf_l","pour"],["melenchon","xzf_m","pour"],["attal","xzf_a","contre"]]});

// ---- Chômage et aides sociales
S("x_m_ch1s","Programme « L'Avenir en commun », chap. 1 « Mettre en sécurité sociale » (melenchon2027.fr)","6 nov. 2026","https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1/");
S("x_lr_brochure","Les Républicains, « Nos propositions pour la France », p. 14","janv. 2026","https://republicains.fr/wp-content/uploads/2026/01/51705_LesRepublicains_Brochures_A5-40P_DEF.pdf#page=14");
S("x_a_chomage","Programme « Mes chantiers capitaux » (attalpresident.fr)","2026","https://attalpresident.fr/programme/mesures/reforme-assurance-chomage-cinq-milliards");
S("x_p_secu","Programme « Sécurité » (edouardphilippe.fr)","2026","https://edouardphilippe.fr/programme/securite");
S("x_insee_chom","Insee, Informations rapides n° 270","10 nov. 2026","https://www.insee.fr/fr/statistiques/9118603");
S("x_drees_rsa","Drees, suivi mensuel des prestations de solidarité","1er déc. 2026","https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/261201-suivi-mensuel-des-prestations-de-solidarite-novembre-2026");
Q("xch_m","melenchon","x_m_ch1s","Abroger la loi dite « France Travail » et l'obligation de réaliser 15 heures d'activité hebdomadaire contre un revenu de remplacement : allocation chômage, allocation de solidarité spécifique (ASS), revenu de solidarité active (RSA)","Extrait de son programme");
Q("xch_r","retailleau","x_lr_brochure","hors situations de dépendance ou de handicap, le total des aides ne devrait jamais dépasser 70 % du SMIC net par adulte","Propositions des Républicains, son parti");
Q("xch_a","attal","x_a_chomage","Une réforme de l'assurance chômage qui remet les Français dans l'emploi et dégage cinq milliards d'euros d'économies.","Extrait de son programme");
Q("xch_p","philippe","x_p_secu","Suspendre automatiquement le RSA pour les délinquants condamnés.","Extrait de son programme");
D({id:"chomageaides", theme:"Travail", q:"Faut-il durcir les règles du chômage et plafonner les aides sociales pour inciter davantage au travail ?",
 ctx:"Depuis janvier 2025, les allocataires du RSA sont inscrits automatiquement à France Travail et doivent, sauf exception, effectuer 15 heures d'activité par semaine. La réforme de l'assurance chômage préparée en 2024 (durée d'indemnisation réduite) a été interrompue par la dissolution. Le projet gouvernemental d'« allocation sociale unique » a été mis de côté en 2026. La droite et le centre veulent plafonner le cumul des aides et réduire la durée d'indemnisation ; la gauche veut supprimer les contreparties obligatoires et relever les minima.",
 pour:"Le travail doit toujours rapporter plus que l'assistance : des règles plus exigeantes favorisent le retour à l'emploi et allègent les comptes publics.",
 contre:"Durcir les règles quand le chômage remonte, c'est appauvrir les plus fragiles et pousser beaucoup d'ayants droit à renoncer à leurs aides.",
 figs:[["8,2 %","Taux de chômage au 3e trimestre 2026 (+0,4 point sur un an)","x_insee_chom"],["1,9 million","de foyers allocataires du RSA en septembre 2026 (+4 % sur un an)","x_drees_rsa"]],
 voices:[["attal","xch_a","pour"],["retailleau","xch_r","pour"],["philippe","xch_p","pour"],["melenchon","xch_m","contre"]]});

// ---- Accord franco-algérien de 1968
S("x_r_jdd_alg","Les Républicains, entretien de Bruno Retailleau au JDD","2 mai 2026","https://republicains.fr/actualites/2026/05/02/bruno-retailleau-interview-algerie-macron/");
S("x_l_diplomate","Le Diplomate, grand entretien avec David Lisnard","29 juin 2026","https://lediplomate.media/exclusif-grand-entretien-david-lisnard-strategie-france-dans-nouveau-desordre-mondial/");
S("x_an_qag948","Assemblée nationale, question au gouvernement n° 948","nov. 2025","https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QG948");
S("x_afp_p_alg","Africa Radio (AFP), devant l'Association de la presse diplomatique","2 déc. 2026","https://www.africaradio.com/actualite-117677-france-algerie-le-candidat-edouard-philippe-plaide-pour-un-changement-de-politique");
S("x_alg360_chif","Algérie 360, d'après le ministère de l'Intérieur (DGEF)","11 nov. 2026","https://www.algerie360.com/algeriens-en-france-chiffres-officiels-insee/");
Q("xal_r","retailleau","x_r_jdd_alg","Il faudra donc le dénoncer au plus vite. Si j'étais demain en responsabilité, je le ferais dès les premiers mois.");
Q("xal_l","lisnard","x_l_diplomate","Le cœur du problème est l'accord de 1968, qui place les ressortissants algériens hors de notre droit commun et neutralise nos réformes migratoires : aucune réforme sérieuse de l'immigration n'est possible sans le dénoncer.");
Q("xal_lp","lepen","x_an_qag948","Après cinquante-sept ans d'un accord anachronique, peu glorieux pour l'Algérie et léonin pour la France, il était temps de purger les reliquats d'une situation coloniale.","Dans l'hémicycle, après l'adoption de la résolution du RN");
Q("xal_p","philippe","x_afp_p_alg","Je considère qu'il est légitime de changer d'approche");
D({id:"algerie1968", theme:"Immigration", q:"La France doit-elle dénoncer l'accord franco-algérien de 1968 sur l'immigration ?",
 ctx:"Signé six ans après l'indépendance, l'accord du 27 décembre 1968 fixe un régime spécifique pour l'entrée, le séjour et le travail des Algériens en France (certificat de résidence, regroupement familial), plus favorable sur certains points et moins sur d'autres que le droit commun. Le 30 octobre 2025, l'Assemblée a adopté à une voix près une résolution du RN demandant sa dénonciation, sans effet contraignant. Le gouvernement privilégie une renégociation. La plupart des candidats de droite et du centre promettent de le dénoncer ; la gauche y voit une surenchère qui abîme la relation avec Alger.",
 pour:"Aucune raison de maintenir un régime dérogatoire pour un pays qui refuse de reprendre ses ressortissants expulsés : revenir au droit commun, c'est reprendre la main.",
 contre:"Dénoncer unilatéralement l'accord envenimerait la relation avec l'Algérie, dont la France a besoin, sans garantir de meilleures coopérations migratoires.",
 figs:[["658 232","titres de séjour valides détenus par des Algériens fin 2025, première nationalité hors UE","x_alg360_chif"],["28 531","premiers titres de séjour délivrés à des Algériens en 2025 (-2,8 %)","x_alg360_chif"]],
 links:{an:["v3260"]},
 voices:[["retailleau","xal_r","pour"],["lisnard","xal_l","pour"],["lepen","xal_lp","pour"],["philippe","xal_p","pour"]]});

// ---- Éoliennes
S("x_r_eolien","Projet de Bruno Retailleau, mesure n° 86 (avecretailleau.fr)","sept. 2026","https://www.avecretailleau.fr/projet/mesure/cesser-de-subventionner-ce-qui-fait-monter-la-facture-les");
S("x_m_ch5f","Programme « L'Avenir en commun », chap. 5 « Entrer en mer sans saccage » (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre5");
S("x_l_renouveau","Nouvelle Énergie, programme « Générer un renouveau civique »","2026","https://unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/");
S("x_dech_p_enr","Déchiffrer 2027, citant le site de campagne d'Édouard Philippe (priorité « Pour une France plus conquérante »)","oct. 2026","https://dechiffrer2027.fr/mesure/philippe/renouvelables");
S("x_dech_lp_enr","Déchiffrer 2027, citant France 24 / AFP (6 oct. 2026) et la délibération CRE 2026-149","oct. 2026","https://dechiffrer2027.fr/mesure/le-pen/renouvelables");
Q("xeo_r","retailleau","x_r_eolien","Plus un euro public pour de nouveaux projets éoliens et solaires : l'électricité moins chère.","Extrait de son projet");
Q("xeo_m","melenchon","x_m_ch5f","Déployer l'éolien en mer, posé et flottant, pour atteindre au moins 45 gigawatts de puissance installée en 2050, ainsi que les énergies marines renouvelables (EMR), comme l'hydrolien ou l'énergie de la houle, dans le cadre du plan de bifurcation énergétique","Extrait de son programme");
Q("xeo_l","lisnard","x_l_renouveau","en faisant rentrer ces projets dans le droit commun et réinvestir les sommes ainsi économisées dans des projets d'avenir, en particulier les nouvelles technologies nucléaires","Extrait du programme de Nouvelle Énergie");
Q("xeo_p","philippe","x_dech_p_enr","Assurer notre souveraineté énergétique en relançant le nucléaire (lancement de 8 EPR supplémentaires en plus des 6 déjà prévus), en développant les renouvelables et en électrifiant massivement nos usages.");
Q("xeo_lp","lepen","x_dech_lp_enr","cesser les subventionnements à perte des énergies intermittentes");
D({id:"eoliennes", theme:"Énergie", q:"Faut-il continuer à subventionner le développement des éoliennes et du solaire ?",
 ctx:"La programmation pluriannuelle de l'énergie (PPE3), adoptée par décret en février 2026, prévoit de porter l'éolien terrestre à 31 GW en 2030 et l'éolien en mer à 15 GW en 2035, en plus de la relance du nucléaire. Ces énergies sont soutenues par des prix garantis, compensés par le budget de l'État. La droite et le RN veulent arrêter ces aides, jugées coûteuses alors que la consommation d'électricité stagne ; la gauche et le centre veulent poursuivre, au nom du climat et de la souveraineté énergétique.",
 pour:"Le vent et le soleil sont des énergies nationales et décarbonées : les développer, avec le nucléaire, réduit notre dépendance au gaz et au pétrole importés.",
 contre:"La France a déjà une électricité décarbonée grâce au nucléaire : subventionner des énergies intermittentes fait grimper la facture sans gain pour le climat.",
 figs:[["14,2 Md€","de charges de soutien aux énergies (surtout renouvelables) à compenser en 2027, selon la CRE","x_dech_lp_enr"],["31 GW","Objectif d'éolien terrestre en 2030 dans la PPE3","x_dech_lp_enr"]],
 voices:[["melenchon","xeo_m","pour"],["philippe","xeo_p","pour"],["retailleau","xeo_r","contre"],["lepen","xeo_lp","contre"],["lisnard","xeo_l","contre"]]});

// ---- ISF
S("x_l_livrenoir","Nouvelle Énergie, « Le livre noir de la bureaucratie », p. 7","2026","https://unenouvelleenergie.fr/api/media/file/Nouvelle_energie_Livre_noir_pages_20_24_inversees.pdf#page=7");
Q("xisf_m","melenchon","x_m_ch2","Rétablir et renforcer l'impôt de solidarité sur la fortune (ISF) incluant un volet climatique visant à taxer les gros pollueurs","Extrait de son programme");
Q("xisf_lp","lepen","x_rn2024","Remplacer l'impôt sur la fortune immobilière (IFI) qui entrave la conservation et la transmission des patrimoines et épargne de tout effort contributif les fortunes exclusivement mobilières, par un impôt sur la fortune financière (IFF)","Programme du RN aux législatives de 2024");
Q("xisf_l","lisnard","x_l_livrenoir","Dans la ligne de « Changer de logiciel fiscal », supprimer l'IFI et le remplacer par une fiscalité foncière assise sur des valeurs vénales actualisées.","Extrait du programme de Nouvelle Énergie");
D({id:"isf", theme:"Fiscalité", q:"Faut-il rétablir l'impôt de solidarité sur la fortune (ISF) ?",
 ctx:"L'ISF taxait chaque année les patrimoines supérieurs à 1,3 million d'euros (immobilier et placements, hors outil de travail) à un taux de 0,5 à 1,5 %. Emmanuel Macron l'a remplacé en 2018 par l'impôt sur la fortune immobilière (IFI), qui ne porte plus que sur l'immobilier. Son retour est réclamé par toute la gauche ; le RN propose de remplacer l'IFI par un impôt sur la fortune financière ; la droite et le centre refusent tout retour, au nom de l'attractivité et de l'investissement.",
 pour:"Les plus grandes fortunes ont fortement progressé depuis 2018 : les mettre à contribution est une question de justice et de redressement des comptes.",
 contre:"L'ISF a fait fuir des contribuables et des capitaux pour un rendement modeste : le rétablir nuirait à l'investissement et à l'emploi.",
 figs:[["1,3 M€","Seuil de patrimoine taxable de l'ancien ISF, repris pour l'IFI","x_lepoint_riches"],["0,5 à 1,5 %","Taux annuels de l'ISF avant sa suppression en 2018","x_lepoint_riches"]],
 links:{an:["v881"]},
 voices:[["melenchon","xisf_m","pour"],["lepen","xisf_lp","autre"],["lisnard","xisf_l","contre"]]});

// ---- Reconnaissance faciale
S("x_m_ch2f","Programme « L'Avenir en commun », chap. 2 « Libertés publiques et sûreté » (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre2");
S("x_p_surete","Priorité « Pour une France plus sûre » (edouardphilippe.fr)","2026","https://edouardphilippe.fr/priorites/pour-une-france-plus-sure");
S("x_r_guerreinfo","Projet de Bruno Retailleau, « Répondre à la guerre informationnelle » (avecretailleau.fr)","15 oct. 2026","https://avecretailleau.fr/projet/mesure/repondre-a-la-guerre-informationnelle");
S("x_re_regalien","Renaissance, convention « Une République ferme, une France apaisée »","26 mai 2025","https://doc.parti.re/conventions/Restitution-Regalien-Une-Republique-ferme-une-France-apaisee.pdf");
Q("xrf_m","melenchon","x_m_ch2f","Interdire la reconnaissance faciale et les dispositifs de « technopolice » reposant sur une surveillance biométrique généralisée dans les espaces publics, incompatibles avec les libertés publiques et le respect de la vie privée","Extrait de son programme");
Q("xrf_p","philippe","x_p_surete","Créer un « état d'urgence narco » avec des moyens juridiques d'exception limités dans le temps et dans l'espace, allant jusqu'à l'utilisation ciblée de la reconnaissance faciale.","Extrait de son programme");
Q("xrf_r","retailleau","x_r_guerreinfo","Autoriser dans un cadre légal et contrôlé l'usage de la vision par ordinateur pour la sécurité intérieure, avec interdiction expresse de la reconnaissance faciale en temps réel dans l'espace public à des fins de surveillance de masse.","Extrait de son projet");
Q("xrf_a","attal","x_re_regalien","C'est pourquoi nous proposons de prolonger et d'étendre le champ de cette expérimentation et nous proposons de lui consacrer un véhicule législatif approprié.","Renaissance, à propos de la vidéosurveillance algorithmique");
D({id:"reconnaissancefaciale", theme:"Sécurité", q:"Faut-il autoriser la police à utiliser la reconnaissance faciale dans l'espace public ?",
 ctx:"La reconnaissance faciale en temps réel dans l'espace public est aujourd'hui interdite en France, et très encadrée par le règlement européen sur l'IA. La vidéosurveillance « algorithmique », qui repère des situations à risque sans identifier les personnes, a été expérimentée pendant les Jeux olympiques de 2024 puis prolongée. Plusieurs candidats veulent aller plus loin, de façon ciblée (narcotrafic, terrorisme) ; d'autres veulent l'interdire au nom des libertés publiques.",
 pour:"Utilisée de manière ciblée et contrôlée par un juge, la reconnaissance faciale permettrait de retrouver plus vite terroristes, trafiquants ou personnes disparues.",
 contre:"Identifier les visages de tous dans la rue ouvre la voie à une surveillance de masse : le risque pour les libertés est trop grand, même avec des garde-fous.",
 voices:[["philippe","xrf_p","pour"],["attal","xrf_a","autre"],["retailleau","xrf_r","autre"],["melenchon","xrf_m","contre"]]});

// ---- Priorité nationale
S("x_lp_henin","Discours de Marine Le Pen à Hénin-Beaumont (marinelepen.com)","13 sept. 2026","https://marinelepen.com/actualites/discours-de-marine-le-pen-a-henin-beaumont");
S("x_r_bout","Les Républicains, « Ma candidature ira jusqu'au bout »","31 mai 2026","https://republicains.fr/actualites/2026/05/31/ma-candidature-ira-jusquau-bout/");
S("x_lcp_restos","LCP, débat présidentiel de LCI aux Restos du cœur","17 nov. 2026","http://lcp.fr/actualites/logement-associations-jeunesse-ce-qu-il-faut-retenir-du-debat-presidentiel-sur-lci");
S("x_ps_jacobelli","Public Sénat","14 sept. 2026","https://www.publicsenat.fr/actualites/politique/la-premiere-mesure-sociale-sera-de-garantir-a-tous-les-francais-detre-prioritaires-chez-eux-defend-laurent-jacobelli");
Q("xpn_lp","lepen","x_lp_henin","Nous devons donner la priorité d'accès au logement social aux Français et leur réserver le bénéfice des APL, aides personnalisées au logement.");
Q("xpn_r","retailleau","x_r_bout","Je veux conditionner l'accès aux aides sociales, pour les étrangers, à cinq ans de résidence légale et de travail. Une aide n'est pas un dû, surtout lorsque l'on n'a pas cotisé.");
Q("xpn_g","glucksmann","x_lcp_restos","Vous proposez le tri dans le logement social !","Face à Marine Le Pen");
Q("xpn_m","melenchon","x_lcp_restos","Il ne peut pas y avoir de tri entre les populations à loger, (...) les enfants de l'un sont les enfants de tout le monde");
D({id:"prioritenationale", theme:"Immigration", q:"Faut-il donner aux Français la priorité sur les étrangers pour le logement social et certaines aides ?",
 ctx:"La « priorité nationale » (ou « préférence nationale ») consiste à réserver en priorité certains droits aux personnes de nationalité française plutôt qu'aux étrangers en situation régulière. Marine Le Pen veut l'appliquer au logement social et aux APL, ce qui nécessiterait selon de nombreux juristes une révision de la Constitution, le principe d'égalité s'y opposant aujourd'hui. LR propose plutôt une durée minimale de résidence et de travail avant d'accéder aux aides non contributives. La gauche y voit une discrimination contraire aux valeurs républicaines.",
 pour:"Dans un pays où le logement social manque, il est légitime que les citoyens qui ont financé ce système par leurs impôts passent en premier.",
 contre:"Trier les familles selon leur nationalité, c'est rompre avec l'égalité républicaine, sans créer un seul logement de plus.",
 figs:[["2,9 millions","de ménages en attente d'un logement social ; moins d'une demande sur dix satisfaite chaque année","x_ps_jacobelli"]],
 voices:[["lepen","xpn_lp","pour"],["retailleau","xpn_r","autre"],["glucksmann","xpn_g","contre"],["melenchon","xpn_m","contre"]]});

// ---- Uniforme à l'école
S("x_r_uniforme","Projet de Bruno Retailleau, « Protéger les professeurs et faire respecter la laïcité » (avecretailleau.fr)","24 sept. 2026","https://avecretailleau.fr/projet/mesure/refonder-l-education-prioritaire-et-passer-de-l-inclusion");
S("x_m_ch2e","Programme « L'Avenir en commun », chap. 2 « Élever le niveau d'éducation et de savoirs » (melenchon2027.fr)","6 nov. 2026","https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre2");
S("x_rn_ecole2022","Projet présidentiel 2022 de Marine Le Pen, livret « L'école » (rassemblementnational.fr)","2022","https://rassemblementnational.fr/documents/projet/projet-l-ecole.pdf");
S("x_depp_tenue","DEPP, « Évaluation des expérimentations du port de la tenue commune à l'École », document de travail n° 2026-E10","mai 2026","https://education.gouv.fr/sites/default/files/document/-valuation-des-exp-rimentations-du-port-de-la-tenue-commune-l-cole-516155.pdf");
Q("xun_r","retailleau","x_r_uniforme","Le port de l'uniforme sera encouragé, pour faire vivre, par-delà les origines, le sentiment d'appartenir à une même école.","Extrait de son projet");
Q("xun_m","melenchon","x_m_ch2e","Mettre fin à l'expérimentation de l'uniforme","Extrait de son programme");
Q("xun_lp","lepen","x_rn_ecole2022","Port d'un uniforme à l'école primaire et au collège.","Extrait de son programme présidentiel de 2022");
D({id:"uniforme", theme:"Éducation", q:"Faut-il généraliser l'uniforme (ou une tenue commune) à l'école ?",
 ctx:"Aucune règle nationale n'impose l'uniforme en France, mais chaque établissement peut prévoir une tenue commune dans son règlement intérieur. Lancée par Gabriel Attal quand il était ministre de l'Éducation puis Premier ministre, une expérimentation de « tenue commune » a été menée dans une centaine d'écoles et d'établissements volontaires en 2024-2025 et 2025-2026. L'évaluation officielle publiée en 2026 relève un effet positif perçu par les directeurs sur le sentiment d'appartenance, mais une faible adhésion des élèves.",
 pour:"Une même tenue pour tous atténue les différences sociales, limite la pression des marques et renforce l'appartenance à l'école.",
 contre:"L'uniforme ne règle ni le niveau scolaire ni le manque de professeurs : c'est une mesure symbolique et coûteuse pour les familles et les collectivités.",
 figs:[["≈ 100","écoles et établissements volontaires dans l'expérimentation (2024-2026)","x_depp_tenue"],["3 sur 4","directeurs d'école rapportent une évolution positive du sentiment d'appartenance","x_depp_tenue"]],
 voices:[["lepen","xun_lp","pour"],["retailleau","xun_r","pour"],["melenchon","xun_m","contre"]]});

// ---- Prisons
S("x_p_justice","Programme « Justice » (edouardphilippe.fr)","18 nov. 2026","https://edouardphilippe.fr/programme/justice");
S("x_l_prisons","Nouvelle Énergie, « Quel candidat propose de construire des places de prison ? » (meeting de Saint-Raphaël du 3 juillet 2026)","3 oct. 2026","https://unenouvelleenergie.fr/questions/quel-candidat-propose-de-construire-des-places-de-prison/");
S("x_mj_incar","Ministère de la Justice, « La mesure de l'incarcération » au 1er novembre 2026","26 nov. 2026","https://www.justice.gouv.fr/sites/default/files/2026-11/mesure_mensuelle_01112026.pdf");
Q("xpz_p","philippe","x_p_justice","Construire 30 000 places de prison pour les peines courtes, avec une loi d'accélération des prisons.","Extrait de son programme");
Q("xpz_l","lisnard","x_l_prisons","Nous construirons enfin les vingt mille places de prison, délégation de service public, en faisant payer les détenus, comme ça se fait dans d'autres pays, qui manquent en France.");
Q("xpz_m","melenchon","x_m_ch2f","Sortir de la logique du tout carcéral, respecter la dignité et les droits des personnes privées de liberté : en finir avec la surpopulation carcérale par la mise en place d'un mécanisme contraignant de régulation carcérale","Extrait de son programme");
Q("xpz_lp","lepen","x_rn2024","Lancer enfin la construction effective des places de prison dont la France a besoin","Programme du RN aux législatives de 2024");
D({id:"prisons", theme:"Justice", q:"Face à la surpopulation carcérale, faut-il d'abord construire massivement des places de prison ?",
 ctx:"Les prisons françaises battent record sur record : plus de 91 000 détenus pour environ 63 000 places, et plus de 9 000 matelas posés au sol. Les maisons d'arrêt, qui accueillent prévenus et courtes peines, sont occupées à près de 180 %. Le plan de 15 000 places lancé en 2017 a pris plusieurs années de retard. La droite et le centre promettent des dizaines de milliers de places supplémentaires et des peines plus systématiques ; la gauche veut limiter le recours à la prison grâce aux peines alternatives et à une « régulation carcérale » obligatoire.",
 pour:"Une peine non exécutée faute de place, c'est l'impunité : il faut construire pour que chaque condamnation soit appliquée, dans des conditions dignes.",
 contre:"Plus on construit, plus on remplit : sans alternatives à l'incarcération, la surpopulation reviendra, et la prison fabrique souvent de la récidive.",
 figs:[["91 511","personnes détenues au 1er novembre 2026 (+7,2 % en un an)","x_mj_incar"],["144,3 %","Densité carcérale moyenne (179,5 % en maisons d'arrêt)","x_mj_incar"],["9 297","matelas posés au sol faute de lits","x_mj_incar"]],
 links:{an:["v1262","v1242"]},
 voices:[["philippe","xpz_p","pour"],["lisnard","xpz_l","pour"],["lepen","xpz_lp","pour"],["melenchon","xpz_m","contre"]]});

// ---- Dissuasion nucléaire européenne
S("x_a_reims","Discours de Gabriel Attal « Bâtir les États-Unis d'Europe », Reims (doc.parti.re)","17 sept. 2026","https://doc.parti.re/2026/Discours_Europe.pdf");
S("x_r_dissuasion","Bruno Retailleau, tribune « La dissuasion nucléaire française ne se partage pas » (avecretailleau.fr)","1er mars 2026","https://avecretailleau.fr/presse/communiques/la-dissuasion-nucleaire-francaise-ne-se-partage-pas");
S("x_vp_dissuasion","Vie publique, « Dissuasion avancée : l'évolution de la doctrine nucléaire française »","mars 2026","https://vie-publique.fr/en-bref/302309-dissuasion-avancee-evolution-doctrine-nucleaire-francaise");
Q("xdn_a","attal","x_a_reims","La dissuasion française restera française, bien sûr. Et nous renforcerons même notre place, en devenant le nouveau parapluie nucléaire européen.");
Q("xdn_r","retailleau","x_r_dissuasion","de la même manière que la souveraineté ne se divise pas, la dissuasion nucléaire française ne se partage pas, ne se concerte pas, ne s'élargit pas.");
D({id:"dissuasioneurope", theme:"Défense", q:"La dissuasion nucléaire française doit-elle aussi protéger nos voisins européens ?",
 ctx:"La France est, depuis le Brexit, le seul pays de l'Union européenne doté de l'arme nucléaire. Le 2 mars 2026, Emmanuel Macron a annoncé une « dissuasion avancée » : des pays européens volontaires participent à des exercices et peuvent accueillir des moyens français, mais la décision d'emploi reste exclusivement au président français. Plusieurs candidats veulent aller plus loin et faire de la France le « parapluie » de l'Europe ; d'autres refusent toute européanisation au nom de la souveraineté.",
 pour:"Face à la Russie et au désengagement américain, étendre notre protection renforce la sécurité de l'Europe entière, donc celle de la France.",
 contre:"La dissuasion ne fonctionne que si elle est crédible et nationale : l'élargir dilue la décision et risque d'entraîner la France dans des conflits qui ne sont pas les siens.",
 figs:[["8 pays","européens ont accepté en mars 2026 de participer aux exercices de « dissuasion avancée »","x_vp_dissuasion"]],
 links:{eu:["e182483"]},
 voices:[["attal","xdn_a","pour"],["retailleau","xdn_r","contre"]]});

// ---- Autonomie de la Corse
S("x_ici_p_corse","ICI RCFM, l'invité de la rédaction","4 déc. 2026","https://www.ici.fr/emissions/l-invite-de-la-redaction-ici-rcfm/autonomie-de-la-corse-le-processus-doit-etre-poursuivi-et-devra-etre-repris-le-cas-echeant-estime-edouard-philippe-6587191");
S("x_an_corse","Assemblée nationale, compte rendu de la 3e séance du 16 juin 2026","16 juin 2026","https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2025-2026/troisieme-seance-du-mardi-16-juin-2026.pdf");
S("x_swipe_corse","Les Échos, cité par Swipe Your President","27 oct. 2026","https://swipeyourpresident.com/sujets/autonomie-de-la-corse");
Q("xco_p","philippe","x_ici_p_corse","il faudra reprendre ce processus pour déterminer la bonne façon d'écrire dans la Constitution ce statut d'autonomie.");
Q("xco_lp","lepen","x_an_corse","tout le monde est en réalité plutôt d'accord pour accorder une autonomie à la Corse. Les termes, la manière, la procédure restent sujets à discussion, mais personne ne s'est opposé au principe.","Dans l'hémicycle");
Q("xco_m","melenchon","x_an_corse","Nous accompagnerons spécifiquement la Corse vers l'autonomie étendue que demande ce peuple.","Discours de Saint-Denis, cité dans l'hémicycle par le député Ugo Bernalicis");
Q("xco_r","retailleau","x_swipe_corse","Il ne peut pas y avoir une sorte de double souveraineté populaire avec une loi corse qui dirait quelque chose, et une loi française qui dirait autre chose");
D({id:"corse", theme:"Institutions", q:"Faut-il inscrire dans la Constitution un statut d'autonomie pour la Corse ?",
 ctx:"Après des années de négociations entre l'État et les élus corses, un projet de loi constitutionnelle « pour une Corse autonome au sein de la République » prévoyait de reconnaître la « communauté insulaire » et de donner à l'Assemblée de Corse un pouvoir d'adapter certaines lois. Adopté par l'Assemblée nationale en juin 2026, il a été réécrit puis rejeté par le Sénat à l'automne : la réforme est à l'arrêt. Le sujet sera tranché par le prochain président, qui devra décider de relancer ou non le processus.",
 pour:"Reconnaître la spécificité de la Corse est la voie de l'apaisement après des décennies de violences, et beaucoup d'îles européennes disposent déjà d'une large autonomie.",
 contre:"Donner un pouvoir législatif à une collectivité rompt l'unité et l'égalité de la République, et ouvrirait la porte à d'autres revendications.",
 links:{se:["s2026-34"]},
 voices:[["melenchon","xco_m","pour"],["philippe","xco_p","pour"],["lepen","xco_lp","autre"],["retailleau","xco_r","contre"]]});

// ---- Parcoursup
S("x_l_livrenoir9","Nouvelle Énergie, « Le livre noir de la bureaucratie », p. 9","2026","https://unenouvelleenergie.fr/api/media/file/Nouvelle_energie_Livre_noir_pages_20_24_inversees.pdf#page=9");
S("x_a_parcoursup","Programme « Mes chantiers capitaux » (attalpresident.fr)","2026","https://attalpresident.fr/programme/mesures/parcoursup-outil-accompagnement");
S("x_f24_r_sup","France 24 (AFP), entretien sur l'enseignement supérieur","27 nov. 2026","https://www.france24.com/fr/info-en-continu/20261127-suppression-de-parcoursup-durcissement-de-la-s%C3%A9lection-retailleau-d%C3%A9voile-son-programme-pour-l-enseignement-sup%C3%A9rieur");
S("x_fig_lp_pcs","Le Figaro","16 nov. 2026","https://www.lefigaro.fr/elections/presidentielles/programmes/presidentielle-2027-marine-le-pen-veut-supprimer-parcoursup-le-controle-continu-et-avancer-le-bac-en-mai-20261116");
S("x_pp_42","Place publique, « Les 42 chantiers du projet – Acte I », p. 25","2026","https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i");
S("x_m_pcs2024","melenchon2027.fr, « Parcoursup 2024 : sélection sous ton martial »","31 janv. 2024","https://melenchon2027.fr/programme/2022-2025/actualite-groupes-thematiques/parcoursup-2024-selection-sous-ton-martial/");
S("x_lcp_pcs","LCP, « Parcoursup : suppression, remplacement, réforme... »","26 oct. 2026","http://lcp.fr/actualites/parcoursup-suppression-remplacement-reforme-ce-que-proposent-les-candidats-a-la");
Q("xps_l","lisnard","x_l_livrenoir9","Supprimer Parcoursup et le remplacer par un système d'affectation fondé sur les résultats scolaires objectifs. Rétablir le libre accès à l'université pour toute filière non contingentée.","Extrait du programme de Nouvelle Énergie");
Q("xps_a","attal","x_a_parcoursup","Faire de Parcoursup un vrai outil d'accompagnement","Extrait de son programme");
Q("xps_r","retailleau","x_f24_r_sup","J'assume la sélection dès la première année pour qu'on n'emmène pas des jeunes à l'échec");
Q("xps_lp","lepen","x_fig_lp_pcs","Il faut supprimer Parcoursup");
Q("xps_g","glucksmann","x_pp_42","Repenser en profondeur Parcoursup à travers une concertation réunissant parents, étudiants, universités et acteurs de l'éducation.","Programme de Place publique");
Q("xps_m","melenchon","x_m_pcs2024","nous abrogerons Parcoursup coûte que coûte.","Site de campagne de La France insoumise, 2024");
Q("xps_p","philippe","x_lcp_pcs","Parcoursup c'est stressant et ça ne marche pas comme ça devrait","Sur France 2, rapporté par LCP");
D({id:"parcoursup", theme:"Éducation", q:"Faut-il supprimer Parcoursup ?",
 ctx:"Créée en 2018, la plateforme Parcoursup répartit chaque année les bacheliers dans les formations du supérieur, en laissant chaque filière classer les dossiers selon ses propres critères. Accusée d'opacité et de stress, elle a été au cœur de la mobilisation lycéenne de l'automne 2026. Presque tous les candidats veulent la changer, mais pour des raisons opposées : la gauche veut mettre fin à la sélection à l'entrée de l'université, la droite veut au contraire une sélection assumée sur des critères de mérite plus transparents.",
 pour:"Parcoursup est une boîte noire qui angoisse les familles et reproduit les inégalités : il faut un système plus simple et plus juste.",
 contre:"Supprimer la plateforme sans solution de remplacement créerait le chaos : mieux vaut l'améliorer, avec plus d'accompagnement et de transparence.",
 voices:[["lepen","xps_lp","pour"],["melenchon","xps_m","pour"],["lisnard","xps_l","pour"],["glucksmann","xps_g","autre"],["retailleau","xps_r","autre"],["philippe","xps_p","autre"],["attal","xps_a","contre"]]});

// ---- OTAN
S("x_orange_lp_otan","actu.orange.fr (vidéo BFMTV/RMC)","22 mai 2026","https://actu.orange.fr/videos/politique/marine-le-pen-je-pense-qu-il-faut-sortir-du-commandement-integre-de-l-otan-CNT000002pxmsf.html");
S("x_r_unite","Les Républicains, tribune de Bruno Retailleau « L'unité nationale, première de nos armes »","14 juil. 2026","https://republicains.fr/actualites/2026/07/14/lunite-nationale-premiere-de-nos-armes/");
S("x_lemonde_otan","Le Monde, « Les déclarations sur l'OTAN de Marine Le Pen et de Jean-Luc Mélenchon inquiètent les alliés de la France »","4 déc. 2026","https://www.lemonde.fr/international/article/2026/12/04/presidentielle-2027-les-declarations-sur-l-otan-de-marine-le-pen-et-de-jean-luc-melenchon-inquietent-les-allies-de-la-france_6818202_3210.html");
Q("xot_m","melenchon","x_m_ch2m","Se retirer immédiatement du commandement intégré de l'OTAN puis, par étapes, de l'organisation elle-même","Extrait de son programme");
Q("xot_lp","lepen","x_orange_lp_otan","Je pense qu'il faut sortir du commandement intégré de l'Otan");
Q("xot_r","retailleau","x_r_unite","Pas en sortant de l'OTAN comme le proposent certains – ce serait un cadeau inespéré fait à nos adversaires stratégiques");
Q("xot_g","glucksmann","x_pp_acte1b","Nous savons que nous ne pouvons plus compter sur le parapluie américain et que nous devons assurer nous-mêmes notre propre sécurité.","Programme de Place publique");
D({id:"otan", theme:"Défense", q:"La France doit-elle quitter le commandement militaire intégré de l'OTAN ?",
 ctx:"Le général de Gaulle avait retiré la France du commandement militaire intégré de l'OTAN en 1966 ; Nicolas Sarkozy l'y a fait revenir en 2009. La France reste membre de l'Alliance atlantique, dont l'article 5 prévoit une défense mutuelle. La guerre en Ukraine et les pressions de Donald Trump sur les alliés relancent le débat : LFI veut sortir de l'OTAN par étapes, le RN veut quitter le commandement intégré une fois la guerre terminée, la droite et le centre veulent rester et renforcer le « pilier européen » de l'Alliance.",
 pour:"Le commandement intégré aligne la France sur les choix des États-Unis : en sortir, c'est retrouver une voix diplomatique et militaire indépendante.",
 contre:"Quitter le commandement en pleine guerre aux portes de l'Europe affaiblirait la sécurité collective et serait un cadeau fait à la Russie.",
 figs:[["1966 → 2009","Sortie du commandement intégré sous de Gaulle, retour sous Sarkozy","x_lemonde_otan"]],
 voices:[["melenchon","xot_m","pour"],["lepen","xot_lp","pour"],["glucksmann","xot_g","autre"],["retailleau","xot_r","contre"]]});

// ---- Natalité
S("x_lemonde_p_af","Le Monde, « L'Heure de vérité » sur France 2","8 oct. 2026","https://www.lemonde.fr/politique/article/2026/10/08/edouard-philippe-proprose-de-reviser-totalement-le-systeme-des-allocations-familiales_6790287_823448.html");
S("x_opinion_nat","l'Opinion, d'après un entretien de Bruno Retailleau à l'AFP (avril 2026)","9 oct. 2026","https://www.lopinion.fr/politique/presidentielle-les-propositions-cles-des-candidats-pour-relancer-la-natalite");
S("x_insee_demo25","Insee, Bilan démographique 2025","13 janv. 2026","https://www.insee.fr/fr/statistiques/8719824");
Q("xna_p","philippe","x_lemonde_p_af","Il faut aider les familles, y compris les familles monoparentales, bien entendu, dès le premier enfant. Aujourd'hui, on les aide beaucoup, mais à partir du deuxième et encore plus à partir du troisième.");
Q("xna_r","retailleau","x_opinion_nat","Je suis pour le dynamisme démographique, parce que c'est la condition pour que, demain, on puisse créer de nouvelles richesses.");
D({id:"natalite", theme:"Famille", q:"Faut-il verser des allocations familiales dès le premier enfant pour relancer la natalité ?",
 ctx:"En 2025, pour la première fois depuis 1945, la France a compté plus de décès que de naissances. La fécondité est tombée à 1,56 enfant par femme, son plus bas niveau depuis la fin de la Première Guerre mondiale. Aujourd'hui, les allocations familiales ne sont versées qu'à partir du deuxième enfant et sont modulées selon les revenus depuis 2015. À droite et au centre, plusieurs candidats proposent une allocation unique dès le premier enfant (350 € pour Édouard Philippe, 240 € pour Bruno Retailleau) ; la gauche insiste plutôt sur les crèches, le logement et le pouvoir d'achat.",
 pour:"Le coût d'un premier enfant freine les jeunes couples : une aide dès la première naissance rendrait la politique familiale plus juste et plus efficace.",
 contre:"L'argent ne suffit pas à faire des enfants : sans places en crèche, logements abordables et égalité au travail, une allocation de plus coûtera cher pour peu d'effet.",
 figs:[["645 000","naissances en 2025, 24 % de moins qu'en 2010","x_insee_demo25"],["1,56","enfant par femme en 2025, plus bas niveau depuis 1918","x_insee_demo25"],["-6 000","Solde naturel 2025 : plus de décès que de naissances, une première depuis 1945","x_insee_demo25"]],
 voices:[["philippe","xna_p","pour"],["retailleau","xna_r","pour"]]});

// ---- Nationalisations
S("x_m_ch2p","Programme « L'Avenir en commun », chap. 2 « Produire nous-mêmes pour répondre aux besoins » (melenchon2027.fr)","6 nov. 2026","https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre2/");
S("x_rn_22m","Rassemblement national, « 22 mesures pour 2022 »","2022","https://rassemblementnational.fr/22-mesures");
S("x_huff_auto","HuffPost, « Comment la hausse des prix des autoroutes s'invite dans la campagne »","15 déc. 2026","https://www.huffingtonpost.fr/politique/article/comment-la-hausse-des-prix-des-autoroutes-s-invite-dans-la-campagne-presidentielle_374230.html");
S("x_crible_arcelor","Au crible 2027, vérification d'une déclaration de Jean-Luc Mélenchon","août 2026","https://aucrible2027.com/verification/fc-medef-2026-jean-luc-melenchon-031/");
Q("xnz_m","melenchon","x_m_ch2p","Produire en France l'acier décarboné dont nous avons besoin pour la bifurcation écologique, notamment en nationalisant ArcelorMittal France","Extrait de son programme");
Q("xnz_lp","lepen","x_rn_22m","Renationaliser les autoroutes pour baisser de 15% les péages et privatiser l'audiovisuel public pour supprimer les 138€ de redevance.","Programme présidentiel de 2022");
D({id:"nationalisations", theme:"Économie", q:"Faut-il renationaliser les autoroutes et des entreprises stratégiques comme ArcelorMittal ?",
 ctx:"Les autoroutes ont été concédées à des sociétés privées (Vinci, Eiffage, Abertis) lors de la privatisation de 2006 ; les principales concessions arrivent à échéance entre 2031 et 2036, et une nouvelle hausse des péages annoncée pour 2027 a relancé le débat. Dans la sidérurgie, l'Assemblée nationale a voté en novembre 2025 une proposition de loi LFI de nationalisation d'ArcelorMittal France, menacé de fermetures de sites, mais le Sénat s'y est opposé. La gauche et le RN plaident pour un retour dans le giron public ; la droite et le centre jugent le coût trop élevé et privilégient la renégociation des contrats et les aides ciblées.",
 pour:"Des infrastructures et des industries vitales ne doivent pas dépendre de la seule rentabilité d'actionnaires privés : l'État doit en reprendre le contrôle.",
 contre:"Nationaliser coûterait des dizaines de milliards à un État déjà très endetté, sans garantir une meilleure gestion ; mieux vaut réguler et renégocier.",
 figs:[["2031-2036","Fin des principales concessions autoroutières","x_huff_auto"],["127 contre 41","Vote de l'Assemblée sur la nationalisation d'ArcelorMittal France (nov. 2025, 42 abstentions)","x_crible_arcelor"]],
 links:{se:["s2025-202"]},
 voices:[["melenchon","xnz_m","pour"],["lepen","xnz_lp","pour"]]});

// ---- SRU
S("x_l_ambition","Nouvelle Énergie, programme « Réussir une nouvelle ambition française » (unenouvelleenergie.fr)","2026","https://unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/");
S("x_lr_logement8","Les Républicains, propositions sur le logement (PDF, p. 8)","mai 2026","https://republicains.fr/wp-content/uploads/2026/05/LR_Logement.pdf#page=8");
S("x_parisien_sru","Le Parisien, « La loi SRU sur les logements sociaux dans le collimateur de la droite et du RN »","18 sept. 2026","https://www.leparisien.fr/politique/presidentielle-2027-la-loi-sru-sur-les-logements-sociaux-dans-le-collimateur-de-la-droite-et-du-rn-18-09-2026-OOASOUHVCRG4ZHLOUYNSN6OZKY.php");
Q("xsr_l","lisnard","x_l_ambition","une mesure essentielle sera la suppression de l'article 55 de la loi SRU du 13 décembre 2000 obligeant les communes à disposer de 20% et bientôt 25% de logements sociaux.","Programme de Nouvelle Énergie");
Q("xsr_r","retailleau","x_lr_logement8","Les quotas de 20 % et 25 % seront supprimés pour redonner aux maires la liberté de construire.","Propositions des Républicains, son parti");
Q("xsr_m","melenchon","x_m_ch3f","Rehausser le seuil de logements sociaux à 30 % dans les villes (loi relative à la solidarité et au renouvellement urbain, dite « SRU »), le calculer par arrondissements pour les grandes métropoles et aggraver les sanctions contre les communes hors la loi","Extrait de son programme");
D({id:"sru", theme:"Logement", q:"Faut-il supprimer l'obligation pour les communes d'avoir 20 à 25 % de logements sociaux (loi SRU) ?",
 ctx:"Depuis la loi Solidarité et renouvellement urbain (SRU) de 2000, les communes de plus de 3 500 habitants (1 500 en Île-de-France) situées dans une agglomération doivent compter 20 ou 25 % de logements sociaux ; celles qui n'y parviennent pas paient des pénalités, et le préfet peut reprendre la main sur leurs permis de construire. La droite et le RN veulent supprimer ces quotas et rendre la décision aux maires ; la gauche veut au contraire relever le seuil et durcir les sanctions, au nom de la mixité sociale et de la crise du logement.",
 pour:"Les quotas imposés d'en haut pénalisent des communes qui manquent de foncier : les maires connaissent mieux les besoins de leur territoire.",
 contre:"Sans obligation, certaines communes refuseraient toujours le logement social, au détriment de la mixité et des 2,8 millions de ménages en attente.",
 figs:[["≈ 2 100","communes concernées par la loi SRU","x_parisien_sru"],["≈ 1 000","communes en dessous de leur objectif (bilan 2020)","x_parisien_sru"]],
 links:{se:["s2025-147"]},
 voices:[["lisnard","xsr_l","pour"],["retailleau","xsr_r","pour"],["melenchon","xsr_m","contre"]]});

// ---- Regroupement familial
S("x_a_frontieres","Programme « Frontières » (attalpresident.fr)","2026","https://attalpresident.fr/programme/frontieres");
S("x_bourso_rf","Boursorama (AFP), « Présidentielle : ce qu'il faut savoir du regroupement familial »","15 déc. 2026","https://www.boursorama.com/actualite-economique/actualites/presidentielle-ce-qu-il-faut-savoir-du-regroupement-familial-cible-designee-du-centre-et-de-la-droite-3d9c1fed0bc85a20c1642fa93fbe174e");
Q("xrg_p","philippe","x_p_immig","Un moratoire sur le regroupement familial","Extrait de son programme");
Q("xrg_a","attal","x_a_frontieres","privilégier l'immigration de travail au détriment d'autres types d'immigration comme le regroupement familial, qui doit être mieux encadré et qui doit donc diminuer.","Extrait de son programme");
D({id:"regroupementfamilial", theme:"Immigration", q:"Faut-il suspendre ou réduire fortement le regroupement familial ?",
 ctx:"Le regroupement familial permet à un étranger installé régulièrement en France depuis au moins 18 mois de faire venir son conjoint et ses enfants mineurs, sous conditions de ressources et de logement. Il ne représente qu'une partie de l'immigration familiale, qui inclut aussi les conjoints de Français. Au centre et à droite, plusieurs candidats en font une cible : Édouard Philippe propose un moratoire, Gabriel Attal veut durcir les conditions. La gauche y voit un droit fondamental à vivre en famille, protégé par la Convention européenne des droits de l'homme.",
 pour:"Réduire le regroupement familial permettrait de mieux maîtriser l'immigration et de privilégier les arrivées liées au travail ou aux études.",
 contre:"Vivre avec sa famille est un droit protégé par la Constitution et la CEDH ; le regroupement familial pèse peu dans les flux et favorise l'intégration.",
 figs:[["17 687","premiers titres de séjour au titre du regroupement familial en 2024 (5,2 % du total)","x_bourso_rf"],["90 697","premiers titres pour motif familial au sens large en 2024 (26,4 %)","x_bourso_rf"]],
 voices:[["philippe","xrg_p","pour"],["attal","xrg_a","pour"]]});

// ---- Électricité
S("x_r_elec","avecretailleau.fr, « Stabiliser le prix de l'électricité »","22 sept. 2026","https://avecretailleau.fr/projet/mesure/stabiliser-le-prix-de-l-electricite");
S("x_rn_entreprise","Rassemblement national, livret « Entreprises » (PDF)","2024","https://rassemblementnational.fr/documents/WEB-GRN-LIVRET-ENTREPRISE.pdf");
S("x_dech_m_elec","Déchiffrer 2027, d'après le programme « L'Avenir en commun »","2026","https://dechiffrer2027.fr/mesure/melenchon/prix-electricite");
S("x_forum_arenh","Forum Énergie, « Fin de l'ARENH au 1er janvier 2026 »","22 nov. 2026","https://www.forumenergie.fr/actualites/fin-arenh-1er-janvier-2026-versement-nucleaire-universel/");
Q("xel_r","retailleau","x_r_elec","Un prix indexé sur nos coûts de production, plus sur les marchés.","Extrait de son projet");
Q("xel_lp","lepen","x_rn_entreprise","Nous baisserons immédiatement le prix de l'électricité de 30 %, en alignant les prix facturés sur les coûts réels de production du parc électrique financé par les Français.","Document du RN (2024)");
Q("xel_m","melenchon","x_dech_m_elec","Remettre en place des tarifs réglementés de l'énergie, calculés à partir des coûts de production, pour les particuliers comme pour les entreprises, les collectivités locales et les bailleurs sociaux","Extrait de son programme");
D({id:"electricite", theme:"Énergie", q:"Le prix de l'électricité doit-il être fixé sur nos coûts de production plutôt que sur le marché européen ?",
 ctx:"La France produit une électricité majoritairement nucléaire et peu chère à produire, mais les prix de gros sont fixés sur le marché européen, souvent par le coût des centrales à gaz. Le mécanisme ARENH, qui obligeait EDF à vendre une partie de son nucléaire à 42 €/MWh, a pris fin le 31 décembre 2025 ; il est remplacé par un « versement nucléaire universel » qui ne reverse de l'argent aux consommateurs qu'en cas de prix très élevés. Le RN, LR et LFI veulent des prix calqués sur les coûts de production français, au besoin en s'affranchissant des règles européennes ; d'autres défendent le marché commun, qui sécurise les échanges entre pays en cas de pénurie.",
 pour:"Les Français ont financé le parc nucléaire : ils doivent payer leur électricité à son coût réel, pas au prix du gaz fixé par le marché.",
 contre:"Le marché européen garantit l'approvisionnement les jours de forte demande ; en sortir isolerait la France et pourrait décourager les investissements nécessaires.",
 figs:[["42 €/MWh","prix de l'ARENH, supprimé le 31 décembre 2025","x_forum_arenh"],["+2,5 %","hausse du tarif réglementé au 1er août 2026","x_forum_arenh"],["> 120 €/MWh","prix de l'électricité livrée en 2027 sur les marchés fin octobre 2026 (≈ 50 € début 2026)","x_forum_arenh"]],
 voices:[["retailleau","xel_r","pour"],["lepen","xel_lp","pour"],["melenchon","xel_m","pour"]]});

// ---- 49.3
S("x_20min_493","20 Minutes (AFP), « Budget 2027 : tout savoir sur le 49.3 »","9 déc. 2026","https://www.20minutes.fr/politique/assemblee_nationale/4268786-20261209-budget-2027-tout-savoir-49-3-arme-constitutionnelle-degainee-lecornu");
Q("x49_m","melenchon","x_m_6e","Abolir les procédures de « votes forcés » du Parlement comme l'article 49.3 de la Constitution de la Ve République","Extrait de son programme");
Q("x49_g","glucksmann","x_g_lcp_prop","Nous pourrons alors supprimer le 49.3 sans le moindre risque d'instabilité","Meeting de Paris, après avoir proposé une « motion de censure constructive »");
D({id:"art493", theme:"Institutions", q:"Faut-il supprimer l'article 49.3 de la Constitution ?",
 ctx:"L'article 49, alinéa 3, permet au Premier ministre de faire adopter un texte sans vote, sauf si une motion de censure est votée par la majorité absolue des députés. Depuis 2008, il est limité aux budgets et à un autre texte par session. Faute de majorité à l'Assemblée depuis 2022, les gouvernements l'utilisent pour faire passer chaque budget, comme Sébastien Lecornu en décembre 2026. LFI veut l'abolir dans une VIe République ; Raphaël Glucksmann propose de le supprimer en le remplaçant par une « motion de censure constructive » ; d'autres candidats, comme Édouard Philippe, jugent légitime de s'en servir avec retenue. Le supprimer exige une révision de la Constitution.",
 pour:"Faire passer une loi sans vote prive les députés de leur rôle : supprimer le 49.3 obligerait à construire de vrais compromis au Parlement.",
 contre:"Sans le 49.3, un gouvernement sans majorité pourrait ne jamais faire adopter de budget : c'est un outil de stabilité prévu par la Constitution.",
 figs:[["121","recours au 49.3 sous la Ve République (déc. 2026)","x_20min_493"],["32","recours depuis 2022, quand l'exécutif a perdu la majorité absolue","x_20min_493"],["28","record de Michel Rocard (1988-1991), devant Élisabeth Borne (23)","x_20min_493"]],
 voices:[["melenchon","x49_m","pour"],["glucksmann","x49_g","pour"]]});

// ---- Nouvelle-Calédonie
S("x_swipe_ncal","Swipe Your President, contexte « Accord de Bougival »","11 déc. 2026","https://swipeyourpresident.com/sujets/nouvelle-caledonie-accord-de-bougival");
S("x_la1ere_ncal","Outre-mer La 1ère, « Ce que proposent les principaux candidats pour l'avenir de la Nouvelle-Calédonie »","19 sept. 2026","https://la1ere.franceinfo.fr/nouvellecaledonie/presidentielle-2027-ce-que-proposent-les-principaux-candidats-pour-l-avenir-de-la-nouvelle-caledonie-1739837.html");
S("x_pp_acte1_65","Place publique, « Notre vision pour la France. Acte I » (PDF, p. 65)","2026","https://place-publique.eu/document/3Ari5O0s5O1L4iK1uyUhI0/pp-acte-un.pdf#page=65");
Q("xnc_m","melenchon","x_m_6e","Organiser l'accession de la Kanaky-Nouvelle-Calédonie à l'indépendance au 1er janvier 2028 par la convocation d'un référendum national ouvrant la voie à une consultation locale","Extrait de son programme");
Q("xnc_r","retailleau","x_la1ere_ncal","La Nouvelle-Calédonie restera dans la France","Communiqué de juillet 2025 saluant l'accord de Bougival, cité par La 1ère");
Q("xnc_g","glucksmann","x_pp_acte1_65","Nouvelle-Calédonie : renouer avec l'esprit des accords de Nouméa","Projet de Place publique, son parti");
D({id:"caledonie", theme:"Outre-mer", q:"Faut-il ouvrir la voie à l'indépendance de la Nouvelle-Calédonie ?",
 ctx:"Après l'accord de Nouméa de 1998, trois référendums d'autodétermination (2018, 2020, 2021) ont donné une majorité au « non » à l'indépendance, le dernier ayant été boycotté par les indépendantistes. Les émeutes de 2024 ont fait 14 morts. L'accord de Bougival, signé en juillet 2025, prévoyait un « État de Nouvelle-Calédonie » au sein de la République, mais la révision constitutionnelle nécessaire a été rejetée par les députés le 2 avril 2026. Jean-Luc Mélenchon propose l'indépendance au 1er janvier 2028 ; la droite veut ancrer l'archipel dans la France ; d'autres appellent à reprendre la négociation.",
 pour:"Le peuple kanak a droit à l'autodétermination : organiser l'indépendance, avec un accord d'association, mettrait fin à une situation héritée de la colonisation.",
 contre:"Les Calédoniens ont voté trois fois contre l'indépendance : il faut respecter ces résultats et construire un statut stable au sein de la République.",
 figs:[["3 fois « non »","résultat des référendums de 2018, 2020 et 2021","x_swipe_ncal"],["2 avril 2026","rejet par l'Assemblée de la révision constitutionnelle issue de Bougival","x_swipe_ncal"]],
 links:{se:["s2025-201"]},
 voices:[["melenchon","xnc_m","pour"],["retailleau","xnc_r","contre"],["glucksmann","xnc_g","autre"]]});

// ---- Frères musulmans / entrisme
S("x_fig_r_entrisme","Le Figaro, « Bruno Retailleau dénonce la proposition du RN d'interdire le voile dans l'espace public »","1er sept. 2026","https://www.lefigaro.fr/politique/du-populisme-et-de-la-demagogie-bruno-retailleau-denonce-la-proposition-du-rn-d-interdire-le-voile-dans-l-espace-public-20260901");
S("x_l_securite","Nouvelle Énergie, programme « Sécurité » (unenouvelleenergie.fr)","2026","https://unenouvelleenergie.fr/notre-programme/securite/");
S("x_obs_p_fm","Observatoire 2027, programme d'Édouard Philippe (p. 8)","2026","https://observatoire2027.fr/document/philippe-programme-v1/?p=8&pos=433");
S("x_an_ppre3355","Assemblée nationale, proposition de résolution européenne n° 3355 (citant le rapport gouvernemental de mai 2025)","2026","https://www.assemblee-nationale.fr/dyn/17/textes/l17b3355_proposition-resolution-europeenne.pdf");
S("x_ifop_laicite","Ifop pour Marianne, « Les Français face aux questions de laïcité et de religion dans la campagne présidentielle »","16 oct. 2026","https://www.ifopgroup.com/article/les-francais-face-aux-questions-de-laicite-et-de-religion-dans-lacampagne-presidentielle");
Q("xfm_r","retailleau","x_fig_r_entrisme","Je m'attaque aux causes, je m'attaque à l'idéologie des frères musulmans, précisément à l'entrisme, en créant un délit d'entrisme");
Q("xfm_l","lisnard","x_l_securite","Face à l'islamisme : désignation claire de l'ennemi idéologique, interdiction des Frères musulmans, contrôle des écoles hors contrat, expulsion des prêcheurs radicaux, interdiction du voile à l'université","Programme de Nouvelle Énergie");
Q("xfm_p","philippe","x_obs_p_fm","Interdire les Frères musulmans. Dissoudre les organisations qui y sont affiliées et qui cherchent à imposer des règles religieuses à la France.","Extrait de son programme");
D({id:"entrisme", theme:"Laïcité", q:"Faut-il interdire les Frères musulmans et créer un délit d'« entrisme islamiste » ?",
 ctx:"Un rapport gouvernemental publié en mai 2025 décrit l'implantation en France de la mouvance des Frères musulmans, accusée de chercher à imposer des normes religieuses par l'influence plutôt que par la violence. En janvier 2026, l'Assemblée a adopté une résolution demandant son inscription sur la liste européenne des organisations terroristes ; en mai 2026, le Sénat a voté en première lecture une proposition de loi créant un délit d'« entrisme ». Droite, centre et RN veulent interdire la mouvance et dissoudre ses associations ; la gauche, notamment LFI, dénonce une notion floue qui risque de stigmatiser les musulmans et de menacer les libertés d'association.",
 pour:"L'islamisme politique avance masqué dans les associations, le sport ou l'école : la République doit pouvoir le nommer et le sanctionner.",
 contre:"L'« entrisme » est une notion juridiquement floue : la loi permet déjà de dissoudre les associations qui appellent à la haine, sans risquer de viser toute une religion.",
 figs:[["139 et 280+","lieux de culte et associations liés à la mouvance selon le rapport de mai 2025","x_an_ppre3355"],["80 %","des Français favorables à l'interdiction des organisations liées aux Frères musulmans","x_ifop_laicite"],["74 %","favorables à un délit d'« entrisme islamiste »","x_ifop_laicite"]],
 links:{se:["s2025-238"]},
 voices:[["retailleau","xfm_r","pour"],["lisnard","xfm_l","pour"],["philippe","xfm_p","pour"]]});

// ---- Audiovisuel public
S("x_ps_grandoral","Public Sénat, grand oral des candidats devant l'Association de la presse présidentielle","7 déc. 2026","https://www.publicsenat.fr/actualites/politique/en-direct-suivez-le-grand-oral-des-candidats-a-la-presidentielle-sur-la-liberte-dinformer");
S("x_finfo_grandoral","franceinfo, grand oral des candidats sur leur rapport à la presse","7 déc. 2026","https://www.franceinfo.fr/elections/direct-presidentielle-2027-les-principaux-candidats-dont-marine-le-pen-et-jean-luc-melenchon-passent-un-grand-oral-sur-leur-rapport-a-la-presse_8317764.html");
S("x_lepoint_l_f2","Le Point, « David Lisnard veut privatiser France 2 » (d'après son interview sur franceinfo du 6 mai 2026)","12 déc. 2026","https://www.lepoint.fr/economie/david-lisnard-veut-privatiser-france-2-le-service-public-reduit-a-deux-chaines-EZVSPPXKNRBATOUCUCGN3DVZ3A");
S("x_finfo_g_medias","franceinfo, journée « Nos services publics »","12 nov. 2026","https://www.franceinfo.fr/elections/presidentielle/presidentielle-2027-je-ne-veux-pas-d-une-societe-ou-les-grands-medias-sont-controles-par-quelques-oligarques-assure-raphael-glucksmann_8279636.html");
S("x_senat_mlic27","Sénat, commission des finances, « L'essentiel » sur la mission Médias, livre et industries culturelles (PLF 2027)","nov. 2026","https://senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/Essentiels/Essentiel_mission_MLIC_post_commission.pdf");
Q("xav_lp","lepen","x_ps_grandoral","une grande démocratie n'a pas besoin d'avoir un service audiovisuel public qui soit aussi pléthorique que celui que nous avons");
Q("xav_l","lisnard","x_lepoint_l_f2","Il y a des chaînes qui doivent être fermées, d'autres fusionnées, d'autres qui peuvent être vendues");
Q("xav_p","philippe","x_finfo_grandoral","Nous avons besoin, dans le débat public, d'un service public qui demeure, et on doit être exigeants avec lui");
Q("xav_g","glucksmann","x_finfo_g_medias","Je ne veux pas d'une société où les grands médias sont contrôlés par quelques oligarques et où l'on ne s'informe que par des plateformes contrôlées par les Américains ou les Chinois");
D({id:"audiovisuel", theme:"Médias", q:"Faut-il privatiser une partie de l'audiovisuel public (France Télévisions, Radio France) ?",
 ctx:"L'audiovisuel public (France Télévisions, Radio France, Arte, France Médias Monde, l'INA) est financé depuis la suppression de la redevance en 2022 par une part de TVA. Le RN propose de privatiser l'essentiel de France Télévisions et de Radio France, en ne gardant qu'un média pour les outre-mer, une chaîne internationale et une radio de crise ; David Lisnard veut vendre France 2. Le centre veut maintenir le service public en le rendant plus exigeant, et la gauche veut le renforcer et lutter contre la concentration des médias privés.",
 pour:"L'État n'a plus besoin de posséder des chaînes généralistes à l'heure des plateformes : privatiser ferait économiser des milliards et allégerait la dépense publique.",
 contre:"Un service public indépendant garantit une information de qualité et le pluralisme, face à des médias privés détenus par quelques milliardaires.",
 figs:[["3,82 Md€","de dotations publiques prévues pour l'audiovisuel public en 2027 (−46,8 M€ par rapport à 2026)","x_senat_mlic27"]],
 voices:[["lepen","xav_lp","pour"],["lisnard","xav_l","pour"],["philippe","xav_p","contre"],["glucksmann","xav_g","contre"]]});

// ---- Taxer l'IA
S("x_bfm_ia","BFMTV, débat des candidats sur l'intelligence artificielle (sommet Adopt AI, vidéo)","4 déc. 2026","https://youtube.com/watch?v=eXnkqbg4id0");
S("x_m_intro","Programme « L'Avenir en commun », introduction (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/introduction");
S("x_so_ia","Sud Ouest (AFP), « Ce qu'il faut retenir du débat sur l'intelligence artificielle »","4 déc. 2026","https://www.sudouest.fr/politique/presidentielle-2027-ce-qu-il-faut-retenir-du-debat-sur-l-intelligence-artificielle-entre-cinq-des-candidats-31788175.php");
Q("xia_g","glucksmann","x_bfm_ia","on doit étendre l'assiette de financement du modèle social","À 31 min 53 s de la vidéo");
Q("xia_a","attal","x_bfm_ia","ça conduirait tout simplement à amplifier le retard français en matière d'adoption de l'IA","À 35 min 48 s de la vidéo, à propos d'une taxe sur l'IA");
Q("xia_r","retailleau","x_bfm_ia","si on veut s'approprier l'IA, on peut pas taxer tout de suite","À 40 min 47 s de la vidéo");
Q("xia_m","melenchon","x_m_intro","Mais alors, il faudra organiser aussi la baisse du temps de travail à proportion !","Extrait de son programme, à propos des gains de l'IA");
D({id:"taxeia", theme:"Travail", q:"Faut-il taxer l'intelligence artificielle et les robots pour financer la protection sociale ?",
 ctx:"La protection sociale française est financée surtout par des cotisations sur les salaires. Si l'intelligence artificielle remplace une partie du travail humain, ces recettes pourraient baisser. Lors du premier débat présidentiel consacré à l'IA, le 4 décembre 2026, Raphaël Glucksmann a proposé d'élargir le financement du modèle social à l'IA et aux robots ; Gabriel Attal, Bruno Retailleau et Édouard Philippe s'y sont opposés, de peur d'aggraver le retard français. Jean-Luc Mélenchon veut que les gains de productivité se traduisent par une baisse du temps de travail.",
 pour:"Si les machines créent la richesse à la place des salariés, elles doivent contribuer au financement des retraites et de la santé.",
 contre:"Taxer l'IA avant même qu'elle soit adoptée freinerait les entreprises françaises face aux Américains et aux Chinois, et ferait fuir l'innovation.",
 figs:[["5","candidats au premier débat présidentiel sur l'IA, le 4 décembre 2026 (Mélenchon et Lisnard absents)","x_so_ia"]],
 voices:[["glucksmann","xia_g","pour"],["attal","xia_a","contre"],["retailleau","xia_r","contre"],["melenchon","xia_m","autre"]]});

// ---- Vote à 16 ans
S("x_pp_acte1_47","Place publique, « Les 42 chantiers du projet – Acte I », p. 47","2026","https://place-publique.eu/pages/6mRSwq5tuSrSi68Cw1IADX/l-acte-i");
S("x_so_vote16","Sud Ouest (AFP), « Le droit de vote à 16 ans s'invite dans les programmes »","7 déc. 2026","https://www.sudouest.fr/elections/presidentielle/presidentielle-2027-le-droit-de-vote-a-16-ans-s-invite-dans-les-programmes-mais-n-a-aucune-perspective-politique-a-court-terme-31826636.php");
Q("xv16_g","glucksmann","x_pp_acte1_47","Ouvrir le droit de vote à 16 ans et pour les étrangers extra-communautaires aux élections locales","Projet de Place publique, son parti");
Q("xv16_m","melenchon","x_m_6e","Donner le droit de vote à 16 ans","Extrait de son programme");
D({id:"vote16", theme:"Institutions", q:"Faut-il abaisser le droit de vote à 16 ans ?",
 ctx:"En France, on vote à 18 ans depuis 1974. L'Autriche, Malte, la Belgique (aux européennes) ou l'Allemagne (dans certains Länder) ont abaissé l'âge à 16 ans. En novembre 2026, des organisations lycéennes ont réclamé une réforme constitutionnelle. Jean-Luc Mélenchon propose le vote à 16 ans pour toutes les élections ; Raphaël Glucksmann pour les élections locales ; la plupart des autres candidats ne se prononcent pas. Changer l'âge du vote pour les élections nationales supposerait sans doute une révision de la Constitution.",
 pour:"À 16 ans, on peut travailler, payer des impôts et être jugé : voter tôt crée une habitude civique et donne du poids à la jeunesse.",
 contre:"La majorité civile est à 18 ans : dissocier le droit de vote de la majorité brouillerait les repères et exposerait des mineurs aux pressions partisanes.",
 figs:[["+1,5 million","d'électeurs supplémentaires si le vote était ouvert à 16 ans","x_so_vote16"]],
 voices:[["glucksmann","xv16_g","pour"],["melenchon","xv16_m","pour"]]});

// ---- TVA sociale
S("x_ee_tva","L'Essentiel de l'Éco, « TVA sociale : comment fonctionne le dispositif » (propos tenus au débat du Medef du 26 août 2026)","8 sept. 2026","https://lessentieldeleco.fr/8323-tva-sociale-comment-fonctionne-le-dispositif");
S("x_ps_tva","Public Sénat, « Présidentielle : le regain d'intérêt pour la TVA sociale »","2 sept. 2026","https://www.publicsenat.fr/actualites/emploi/presidentielle-le-regain-dinteret-pour-la-tva-sociale-idee-clivante-pour-augmenter-le-salaire-net");
Q("xtv_m","melenchon","x_ee_tva","Moi, la TVA sociale, jamais !");
Q("xtv_p","philippe","x_ps_tva","Élargir la base, faire en sorte que toute la population contribue au financement de la protection sociale, et pas seulement ceux qui travaillent, me paraît indispensable si on veut ramener le brut proche du net");
D({id:"tvasociale", theme:"Fiscalité", q:"Faut-il augmenter la TVA pour baisser les cotisations et augmenter les salaires nets (TVA sociale) ?",
 ctx:"La « TVA sociale » consiste à baisser des cotisations prélevées sur les salaires et à compenser la perte de recettes pour la Sécurité sociale par une hausse de la TVA. Le Medef la réclame ; François Hollande, Bruno Le Maire et, dans une autre version, Gabriel Attal l'ont remise dans le débat en 2026 ; Édouard Philippe veut que « toute la population » contribue au financement social. La gauche radicale et les syndicats la rejettent, jugeant la TVA injuste car elle pèse davantage sur les ménages modestes, qui consomment tout leur revenu.",
 pour:"Faire payer une partie de la protection sociale par la consommation, y compris des produits importés, allège le coût du travail et augmente le salaire net.",
 contre:"La TVA frappe tout le monde au même taux : elle pèse plus lourd sur les petits revenus, les retraités et les chômeurs, et risque de faire monter les prix.",
 figs:[["≈ 13 Md€","de recettes pour un point de TVA","x_ee_tva"],["57,9 Md€","de TVA déjà affectés à la Sécurité sociale en 2024","x_ee_tva"]],
 voices:[["melenchon","xtv_m","contre"],["philippe","xtv_p","pour"]]});

// ---- Schengen / frontières
S("x_rn_euro24","Rassemblement national, programme pour les élections européennes (PDF)","2024","https://rassemblementnational.fr/documents/202411-programme-europeennes.pdf");
S("x_r_quotas","avecretailleau.fr, « Faire fixer par la loi des quotas migratoires »","24 sept. 2026","https://avecretailleau.fr/projet/mesure/faire-fixer-par-la-loi-des-quotas-migratoires");
S("x_an_ppr3119","Assemblée nationale, proposition de résolution n° 3119 visant à refonder l'espace Schengen","10 sept. 2026","https://www.assemblee-nationale.fr/dyn/17/textes/l17b3119_proposition-resolution.pdf");
Q("xsg_lp","lepen","x_rn_euro24","Instaurer une double frontière, française et européenne : contrôler les frontières nationales et mettre en place une frontière aux portes de l'Europe en permettant à Frontex de renvoyer les migrants illégaux.","Programme du RN, son parti (européennes 2024)");
Q("xsg_r","retailleau","x_r_quotas","Cette maîtrise de l'entrée sur le territoire s'accompagnera de contrôles aux frontières intérieures sans limitation de temps.","Extrait de son projet");
D({id:"schengen", theme:"Immigration", q:"Faut-il rétablir des contrôles permanents aux frontières de la France avec ses voisins européens ?",
 ctx:"Dans l'espace Schengen (29 pays), on circule sans contrôle systématique aux frontières intérieures. Les États peuvent toutefois rétablir des contrôles temporaires en cas de menace grave : la France le fait sans interruption depuis les attentats de novembre 2015, en renouvelant la mesure tous les six mois. Le RN et LR veulent rendre ces contrôles permanents, le RN proposant une « double frontière » nationale et européenne sans quitter Schengen ; la gauche et le centre défendent la libre circulation et misent sur le renforcement des frontières extérieures de l'Union.",
 pour:"Contrôler durablement nos frontières permet de lutter contre l'immigration illégale, les trafics et le terrorisme, ce que la frontière extérieure de l'UE ne garantit pas.",
 contre:"Des contrôles permanents ralentiraient les travailleurs frontaliers et le commerce, et violeraient les règles de Schengen : c'est la frontière extérieure qu'il faut renforcer.",
 figs:[["depuis 2015","la France maintient des contrôles à ses frontières intérieures, renouvelés tous les six mois","x_an_ppr3119"],["12 sur 29","États de l'espace Schengen qui avaient réintroduit des contrôles en juin 2026","x_an_ppr3119"]],
 voices:[["lepen","xsg_lp","pour"],["retailleau","xsg_r","pour"]]});

// ---- Carburants
S("x_ici_lp_carbu","ICI Gironde","18 sept. 2026","https://www.ici.fr/nouvelle-aquitaine/gironde-33/bordeaux/presidentielle-il-faut-baisser-les-taxes-sur-le-carburant-il-n-y-a-que-ca-a-faire-plaide-marine-le-pen-sur-ici-9697129");
S("x_autoplus_carbu","Auto Plus, « Prix à la pompe : les solutions des candidats » (propos de Bruno Retailleau sur RMC et de David Lisnard sur X)","27 sept. 2026","https://www.autoplus.fr/actualite/prix-a-la-pompe-tva-blocage-aides-les-solutions-des-candidats-a-la-presidentielle-2027-1468368.html");
S("x_lacroix_carbu","La Croix, « Carburants : ce que proposent les candidats à la présidentielle »","17 sept. 2026","https://www.la-croix.com/politique/carburants-ce-que-proposent-les-candidats-a-la-presidentielle-pour-endiguer-la-flambee-de-prix-20260917");
Q("xca_lp","lepen","x_ici_lp_carbu","Il faut baisser les taxes sur le carburant, il n'y a que ça à faire");
Q("xca_r","retailleau","x_autoplus_carbu","Je serai clair, je supprimerai les certificats d'économie d'énergie.","Sur RMC");
Q("xca_l","lisnard","x_autoplus_carbu","Suspendre pendant six mois l'obligation des CEE sur les carburants est la meilleure solution, pour baisser pour tous le prix du carburant, pour les finances publiques, et sans sacrifier la rénovation énergétique","Sur X");
D({id:"carburants", theme:"Pouvoir d'achat", q:"Faut-il baisser fortement les taxes sur les carburants ?",
 ctx:"Avec la guerre au Moyen-Orient, le gazole a frôlé 2,40 € le litre en septembre 2026. Le prix comprend l'accise, la TVA et le coût des certificats d'économies d'énergie (CEE), répercuté à la pompe par les distributeurs. Le RN propose une TVA à 5,5 % sur les carburants et l'énergie, que le droit européen n'autorise pas en l'état ; LR et Nouvelle Énergie veulent supprimer ou suspendre les CEE ; LFI préfère bloquer les prix à 1,70 € ; le centre et une partie de la gauche défendent des aides ciblées pour ceux qui dépendent de leur voiture, financées par des économies ou une taxe sur les superprofits.",
 pour:"La voiture est indispensable pour des millions de Français : baisser les taxes rend immédiatement du pouvoir d'achat et soutient l'activité.",
 contre:"Une baisse générale coûte des milliards, profite surtout aux gros rouleurs et freine la transition : mieux vaut aider ceux qui en ont vraiment besoin.",
 figs:[["2,37 €","prix moyen du litre de gazole le 17 septembre 2026","x_lacroix_carbu"],["≈ 11 Md€","coût estimé par le RN de la TVA à 5,5 % sur les carburants","x_autoplus_carbu"],["15 %","taux plancher de TVA imposé par les règles européennes sur les produits énergétiques","x_lacroix_carbu"]],
 voices:[["lepen","xca_lp","pour"],["retailleau","xca_r","pour"],["lisnard","xca_l","pour"]]});

// ---- Écrans à l'école
S("x_lr_ecole","Les Républicains, propositions sur l'école (PDF)","sept. 2026","https://republicains.fr/wp-content/uploads/2026/09/LR_Ecole_vF.pdf");
S("x_p_ecoles","edouardphilippe.fr, questions-réponses « Écoles »","23 oct. 2026","https://edouardphilippe.fr/questions-reponses/ecoles");
Q("xec_r","retailleau","x_lr_ecole","Zéro écran au primaire, pas d'IA avant le lycée : penser d'abord, commander la machine ensuite.","Propositions des Républicains, son parti");
Q("xec_p","philippe","x_p_ecoles","Oui, strictement, à l'école primaire, au collège et au lycée : un téléphone sorti en classe ou dans la cour sera confisqué et rendu aux parents","Extrait de son programme");
D({id:"ecrans", theme:"École", q:"Faut-il bannir les écrans de l'école primaire et le téléphone jusqu'au lycée ?",
 ctx:"Le téléphone portable est interdit à l'école et au collège depuis 2018, et la « pause numérique » (téléphone rangé dans un casier) a été étendue aux collèges à partir de 2025. Les tablettes et ordinateurs restent utilisés en classe, et une formation à l'IA est prévue au collège et au lycée. Plusieurs études associent l'exposition précoce aux écrans à des troubles de l'attention et du sommeil. La droite veut supprimer les écrans au primaire et repousser l'IA ; le centre veut une interdiction stricte du téléphone jusqu'au lycée ; d'autres plaident pour un usage pédagogique encadré.",
 pour:"Les écrans nuisent à la concentration, à la lecture et au sommeil des enfants : l'école doit être un lieu protégé où l'on apprend d'abord à penser.",
 contre:"Le numérique fait partie du monde dans lequel les élèves vivront : mieux vaut leur apprendre à s'en servir avec esprit critique que l'interdire.",
 voices:[["retailleau","xec_r","pour"],["philippe","xec_p","pour"]]});

// ---- 1er mai
S("x_m_ch1s2","Programme « L'Avenir en commun », chap. « À chacun selon ses besoins » (melenchon2027.fr)","nov. 2026","https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1");
S("x_bdt_1mai","Banque des Territoires (Localtis), « Le Sénat adopte le projet de loi sur le travail le 1er mai »","17 juin 2026","https://www.banquedesterritoires.fr/le-senat-adopte-le-projet-de-loi-sur-le-travail-le-1er-mai");
Q("x1m_m","melenchon","x_m_ch1s2","Rétablir le 1er mai comme jour férié chômé payé pour tous les travailleurs","Extrait de son programme");
D({id:"premiermai", theme:"Travail", q:"Faut-il autoriser les boulangers et fleuristes à faire travailler leurs salariés volontaires le 1er mai ?",
 ctx:"Le 1er mai est le seul jour férié obligatoirement chômé en France, sauf dans les activités qui ne peuvent pas s'interrompre (hôpitaux, transports…). Après des contrôles et des amendes visant des boulangeries ouvertes ce jour-là, le gouvernement a déposé un projet de loi permettant aux artisans boulangers et fleuristes de faire travailler des salariés volontaires, payés double. Le Sénat l'a adopté le 16 juin 2026. Pour la gauche et les syndicats, c'est une brèche dans un acquis social historique, qui profiterait surtout aux chaînes franchisées ; LFI veut au contraire garantir le 1er mai chômé pour tous.",
 pour:"Vendre du pain ou du muguet le 1er mai est une tradition : il faut sécuriser des commerçants et des salariés volontaires qui veulent travailler, payés double.",
 contre:"Le 1er mai est la fête des travailleurs : chaque dérogation fragilise ce jour chômé, et le « volontariat » est souvent relatif face à un employeur.",
 figs:[["229 contre 110","vote du Sénat sur le projet de loi, le 16 juin 2026","x_bdt_1mai"]],
 links:{se:["s2025-312"]},
 voices:[["melenchon","x1m_m","contre"]]});

// ---- Liens vers les votes pour les débats d'origine
X("retraites65",{links:{an:["v3684"]}});
X("ukraine",{links:{an:["v988"],eu:["e184699"]}});
X("europe",{links:{an:["v977"]}});
X("35heures",{links:{an:["v30"]}});

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const css = `.ppd-figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:14px}
.ppd-fig{padding:14px 16px;border-radius:16px;border:1px solid color-mix(in srgb,currentColor 14%,transparent);background:color-mix(in srgb,currentColor 4%,transparent)}
.ppd-fig b{display:block;font:800 26px/1.1 Poppins,system-ui,sans-serif;letter-spacing:-.01em}
.ppd-fig span{display:block;margin-top:6px;font-size:14px;line-height:1.35;opacity:.86}
.ppd-fig a{display:inline-block;margin-top:8px;font-size:12px;opacity:.7;color:inherit}
.ppd-h{margin:22px 0 4px;font:700 13px/1.2 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
.ppd-links{display:flex;flex-direction:column;gap:8px;margin-top:10px}
.ppd-link{display:flex;gap:10px;align-items:center;padding:10px 14px;border-radius:14px;border:1px solid color-mix(in srgb,currentColor 14%,transparent);background:color-mix(in srgb,currentColor 3%,transparent);color:inherit;text-decoration:none}
.ppd-link:hover,.ppd-link:focus-visible{background:color-mix(in srgb,currentColor 9%,transparent)}
.ppd-ch{flex:none;font:700 11px/1 system-ui,sans-serif;padding:5px 8px;border-radius:999px;background:color-mix(in srgb,currentColor 11%,transparent);letter-spacing:.04em}
.ppd-link small{display:block;opacity:.7;margin-top:2px}
.ppd-ok{color:#1fae5e}.ppd-ko{color:#e8364f}`;
  const st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  const resCls = r => /adopt/i.test(r || '') ? 'ppd-ok' : 'ppd-ko';
  const fdate = ts => { if (!/^\d{4}-\d\d-\d\d$/.test(ts || '')) return ts || ''; const [y, m, d] = ts.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('fr-FR', {day:'numeric', month:'short', year:'numeric'}); };
  /* Bloc « chiffres clés + votes liés » inséré sous le contexte du débat */
  window.PPdeb = function (d) {
    if (!d) return '';
    let h = '';
    const figs = (d.figs || []).filter(f => P.src[f[2]]);
    if (figs.length) h += `<div class="ppd-h">Les chiffres clés</div><div class="ppd-figs">${figs.map(([v, l, s]) => `<div class="ppd-fig"><b>${esc(v)}</b><span>${esc(l)}</span><a href="${esc(P.src[s].u)}" target="_blank" rel="noopener">${esc(P.src[s].m)} · ${esc(P.src[s].d)} ↗</a></div>`).join('')}</div>`;
    const L = d.links || {}, rows = [];
    (L.an || []).forEach(id => { const s = (P.scrutins || []).find(x => x.id === id); if (s) rows.push(`<a class="ppd-link" href="#votes-${esc(id)}"><span class="ppd-ch">Assemblée</span><span><b>${esc(s.title)}</b><small>${esc(s.date)} · <span class="${resCls(s.res)}">${esc(s.res)}</span> · voir le vote des groupes</small></span></a>`); });
    (L.se || []).forEach(id => { const s = SE[id]; if (s) rows.push(`<a class="ppd-link" href="${esc(s[3])}" target="_blank" rel="noopener"><span class="ppd-ch">Sénat</span><span><b>${esc(s[0])}</b><small>${esc(s[1])} · <span class="${resCls(s[2])}">${esc(s[2])}</span> · scrutin sur senat.fr ↗</small></span></a>`); });
    (L.eu || []).forEach(id => { const s = EU[id]; if (s) rows.push(`<a class="ppd-link" href="${esc(s[3])}" target="_blank" rel="noopener"><span class="ppd-ch">Europe</span><span><b>${esc(s[0])}</b><small>${esc(fdate(s[1]))} · <span class="${resCls(s[2])}">${esc(s[2])}</span> · vote des eurodéputés ↗</small></span></a>`); });
    if (rows.length) h += `<div class="ppd-h">Ce qu'en ont voté les parlementaires</div><div class="ppd-links">${rows.join('')}</div>`;
    return h ? `<div class="ppd">${h}</div>` : '';
  };
})();
