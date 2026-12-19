// Politique+ — Vidéothèque : extraits de discours, d'interviews et de débats des 7 candidats.
// Chaque extrait = une vidéo publique (YouTube) + un horodatage + la transcription du passage.
// Règle : rien n'est inventé. Vidéos et horodatages relevés sur les transcriptions horodatées publiées par Polyfact
// (polyfact.com/videos/<id YouTube>, transcription automatique), recoupées avec la page YouTube (titre, chaîne, date).
// « […] » marque une coupe dans la transcription. approx: 1 = le passage se trouve dans la séquence indiquée (début approximatif).
(() => {
const D = window.PP; if (!D) return;
const C = Object.fromEntries(D.candidates.map(c => [c.id, c]));
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const sec = t => t.split(':').reduce((a, x) => a * 60 + +x, 0);
const hms = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };

// Vidéos sources. k : meeting | debat | interview
const V = {
  '3jM21BgsATw': {t: "Meeting d'Orléans : le discours en intégralité", ch: "Marine Le Pen (chaîne officielle)", d: "25 oct. 2026", k: 'meeting'},
  '5Df-5eY6Xtc': {t: "Le grand débat LCI aux Restos du Cœur", ch: "LCI, rediffusé sur la chaîne de Jean-Luc Mélenchon", d: "15 nov. 2026", k: 'debat'},
  'HwHevlkDyHw': {t: "Le grand débat de LCI aux Restos du Cœur, en intégralité", ch: "LCI, rediffusé sur la chaîne de Marine Le Pen", d: "15 nov. 2026", k: 'debat'},
  'vPZdCClg92c': {t: "Grand meeting du Bourget : notre programme de gouvernement", ch: "Jean-Luc Mélenchon (chaîne officielle)", d: "7 nov. 2026", k: 'meeting'},
  'bZfori3hMI4': {t: "Édouard Philippe : « Je traverse une campagne difficile »", ch: "franceinfo", d: "5 déc. 2026", k: 'interview'},
  '47nyySxqwb8': {t: "Le meeting de lancement d'Édouard Philippe, en intégralité", ch: "BFMTV", d: "4 juil. 2026", k: 'meeting'},
  'Z5tzjcjNuP8': {t: "Débat Édouard Philippe – François Hollande", ch: "Édouard Philippe (chaîne officielle)", d: "28 août 2026", k: 'debat'},
  'JZoJXZhEatg': {t: "« Je ne serai jamais pessimiste », aux Rencontres de l'Avenir", ch: "Édouard Philippe (chaîne officielle)", d: "7 nov. 2026", k: 'interview'},
  'sTKtjtsBs5U': {t: "Raphaël Glucksmann lance sa campagne avec un premier grand meeting", ch: "FRANCE 24", d: "7 déc. 2026", k: 'meeting'},
  'iJRfHqoBFaI': {t: "David Lisnard : « Il y a eu beaucoup de mensonges à mon sujet »", ch: "franceinfo (L'Heure de vérité)", d: "9 déc. 2026", k: 'interview'},
  '4cDUZhGyyG4': {t: "Lisnard en meeting à Lyon (direct)", ch: "AFP", d: "13 déc. 2026", k: 'meeting'},
  'uKSY9abA0Ds': {t: "Grand Oral 2027 : David Lisnard", ch: "émission en direct, YouTube", d: "22 nov. 2026", k: 'interview'},
  'A6aVDgt6QVQ': {t: "Bruno Retailleau face à Darius Rochebin", ch: "LCI", d: "8 déc. 2026", k: 'interview'},
  'W95BdEaUWjM': {t: "Retailleau : son premier discours de campagne (intégral)", ch: "AFP", d: "20 juin 2026", k: 'meeting'},
};
const K = {meeting: 'Meeting', debat: 'Débat', interview: 'Interview'};

// Extraits. c : candidat · w : autre candidat du face-à-face · v : vidéo · s/e : début/fin · q : texte, ou [[candidat, texte], …] pour un échange
const X = [
  {id: 'lp-jeanne', c: 'lepen', v: '3jM21BgsATw', s: '2:39', e: '3:45', th: 'Nation', t: "« Aucune défaite n'est définitive »",
   q: "Il est des villes, vous savez, qui portent en elles le symbole d'une histoire. Orléans, où nous sommes, est de celles-là. Dans cette cité, mes amis, qui a connu l'épreuve, la peur, l'encerclement, l'histoire nous enseigne une leçon qui traverse les siècles : aucune défaite n'est définitive tant qu'un peuple refuse de s'y résigner. […] Mais avant de libérer la ville de la menace étrangère, il a fallu à Jeanne, notre héroïne nationale, accomplir une première conquête : libérer les esprits de l'idée invalidante de l'impossibilité de la victoire."},
  {id: 'lp-fatalite', c: 'lepen', v: '3jM21BgsATw', s: '3:50', e: '5:31', th: 'Campagne', t: "« Il n'y a pas de fatalité »",
   q: "Il n'y a que les faibles, les sots ou les lâches qui voudraient que les autres leur ressemblent. […] Pour ceux dont nous sommes, qui avons la volonté d'agir, il n'y a pas de fatalité. Il n'y a pas d'impossibilité, il y a un grand projet fédérateur et ambitieux, il y a une belle aventure humaine et politique à partager. Il y a une histoire à écrire, un destin à réaliser."},
  {id: 'lp-alternance', c: 'lepen', v: '3jM21BgsATw', s: '7:35', e: '8:38', th: 'Institutions', t: "« Une vraie alternance »",
   q: "Mes amis, nous croyons en l'homme, nous croyons en notre peuple, nous croyons en la France et donc nous croyons en l'avenir. Notre objectif, c'est d'offrir au pays une grande alternance, une vraie alternance, ce qui constitue non pas un acte révolutionnaire, mais une respiration normale de la démocratie […] Dites-vous, mes amis, que la France n'est pas dans cet état à cause de son peuple, mais à cause de ses dirigeants."},
  {id: 'lp-tva', c: 'lepen', v: '5Df-5eY6Xtc', s: '7:24', e: '9:47', th: "Pouvoir d'achat", t: "TVA à 0 % sur les produits de première nécessité",
   q: "L'inflation, elle a été de 33 % sur l'alimentation dans les 10 dernières années et de 62 % sur l'énergie. […] C'est la raison pour laquelle moi je propose une TVA à 0 % sur les produits de première nécessité. […] nous proposons de baisser de 20 à 5,5 % la TVA sur le carburant, sur le fioul qui permet de se chauffer, particulièrement dans la ruralité, sur l'électricité et sur le gaz. Et cette bouffée d'oxygène, elle sera immédiate."},

  {id: 'jlm-toutchanger', c: 'melenchon', v: 'vPZdCClg92c', s: '1:15:50', e: '1:17:30', th: 'Programme', t: "« Il faut tout changer »",
   q: "Car à présent je n'ai qu'une chose raisonnable à vous proposer et finalement assez modérée, une seule chose, il faut tout changer ! Car à présent, se superposent les crises les unes sur les autres : géopolitique, financière, et celle de tout le vivant. Humains, animaux, végétaux, tout est menacé par ce système."},
  {id: 'jlm-prix', c: 'melenchon', v: 'vPZdCClg92c', s: '1:32:52', e: '1:34:06', th: "Pouvoir d'achat", t: "Bloquer les prix, augmenter le Smic",
   q: "Aujourd'hui, par exemple, si l'on était soucieux du grand nombre, il faudrait immédiatement bloquer les prix, augmenter le Smic, indexer les salaires sur l'inflation, rétablir l'accès aux ressources vitales. Je n'accepterais pas un jour de plus qu'on laisse la population de la Guadeloupe sans solution au problème de l'eau courante qui n'existe plus. Nous ne laisserons pas Mayotte dans l'état de dénuement."},
  {id: 'jlm-desarmement', c: 'melenchon', v: 'vPZdCClg92c', s: '1:39:01', e: '1:40:44', th: 'International', t: "Remettre le désarmement nucléaire à l'ordre du jour",
   q: "Et il faut remettre à l'ordre du jour le désarmement nucléaire de la planète région par région. Pas d'arme atomique pour personne au Moyen-Orient. […] Eh bien, ceux-là d'abord doivent désarmer. Et vous autres, vous n'avez pas connu ça, mais du temps de la soi-disant guerre froide, on était plus en sécurité qu'aujourd'hui parce qu'à l'époque, on discutait du désarmement nucléaire."},
  {id: 'jlm-pauvrete', c: 'melenchon', v: '5Df-5eY6Xtc', s: '3:00', e: '6:01', th: 'Pauvreté', t: "« La pauvreté, c'est de la faute des pauvres » : non",
   q: "Maman solo : une sur trois est pauvre. […] Donc il y a au moins une chose qu'on n'entendra pas dire ce soir, c'est que la pauvreté, c'est de la faute des pauvres et que parce que personne ne peut croire qu'il y a 10 millions de tire-au-flanc ou de malchanceux. Donc on est devant un problème qui est le résultat de décisions politiques et de l'organisation d'un système économique. […] D'abord, comme vous, priorité aux gosses. Donc la cantine gratuite et la cantine bio."},
  {id: 'jlm-conclusion', c: 'melenchon', v: '5Df-5eY6Xtc', s: '2:44:25', e: '2:45:54', th: 'Retraites', t: "« Mon but, c'est d'abolir la pauvreté »",
   q: "Faire travailler des gens jusqu'à 65, 67 ans est une folie qui n'est pas tenable, pour ne traiter que cela. […] Mon but c'est d'abolir la pauvreté, puisque on m'a demandé ce soir de venir parler ici de pauvreté. […] Mais fixons une règle de conduite : c'est évidemment la solidarité et c'est évidemment le fait qu'on n'abandonne personne."},
  {id: 'face-apprentissage', c: 'melenchon', w: 'retailleau', v: 'HwHevlkDyHw', s: '1:35:30', e: '1:36:10', th: 'Éducation', t: "Face-à-face : « Vous venez d'inventer l'eau chaude »",
   q: [['melenchon', "Monsieur, j'ai été ministre de ça, je peux vous dire que ça fonctionne pas, ce que vous racontez."],
       ['retailleau', "Le travail… Mais je vais vous dire, je vais vous dire, il faudra et moi, mon projet, c'est de confier aux régions et aux branches professionnelles l'apprentissage et la formation professionnelle et vous verrez, ça marchera beaucoup, beaucoup mieux."],
       ['melenchon', "C'est déjà le cas, monsieur, qui venez d'inventer l'eau chaude. C'est les régions qui dirigent le plan de développement des formations professionnelles."],
       ['retailleau', "Mais vous voulez rire ! J'ai été président de région et depuis 2018, les régions, on leur a enlevé la compétence justement d'apprentissage."]]},

  {id: 'ep-campagne', c: 'philippe', v: 'bZfori3hMI4', s: '0:19', e: '1:15', th: 'Campagne', t: "« Une campagne présidentielle, c'est difficile »",
   q: "Disons qu'une campagne présidentielle, c'est difficile. J'ai jamais pensé que ce serait facile et les gens qui pensent que c'est facile, vraiment, ils ont pas compris comment ça marchait. […] Ce que je traverse, c'est aujourd'hui des sondages qui ne sont pas très bons. Bon bah, je les commentais pas quand ils étaient bons, je vais pas les commenter quand ils sont moins bons. […] Je suis endurant, résolu et déterminé."},
  {id: 'ep-pouvoir', c: 'philippe', v: '47nyySxqwb8', s: '3:28', e: '7:43', th: 'Campagne', t: "« Nous allons prendre le pouvoir »",
   q: "Nous allons, mes amis, prendre le pouvoir. Nous allons prendre le pouvoir démocratiquement, ça va sans dire mais ça va mieux en le disant, pacifiquement, ça va sans dire mais ça va encore mieux en le disant, résolument, pour trancher, pour faire, pour réparer quand il faut, pour avancer quand c'est nécessaire, pour que la France cesse de subir et recommence à choisir."},
  {id: 'ep-dette', c: 'philippe', v: 'Z5tzjcjNuP8', s: '3:23', e: '4:39', th: 'Dette publique', t: "« Soit le lent étranglement, soit le choc brutal »",
   q: "Ce sera soit le lent étranglement, soit le choc brutal. Je n'espère évidemment ni l'un ni l'autre, mais je redoute l'un et l'autre. Le choc brutal, c'est l'hypothèse grecque […] La vérité, c'est que quand on cesse d'inspirer la confiance à ceux qui vous prêtent, lorsqu'on n'est plus capable de financer sa dette, on peut se retrouver dans une situation de choc et de choc assez brutal."},
  {id: 'ep-vision', c: 'philippe', v: 'JZoJXZhEatg', s: '47:52', e: '50:53', th: 'Europe', t: "« Une France qui ne se mente pas à elle-même »",
   q: "J'aimerais que la France dans laquelle vont grandir mes petits-enfants quand ils seront là, soit une France qui ne se mente pas à elle-même, une France capable de regarder la réalité en face, ses forces et ses faiblesses et d'y apporter des réponses rationnelles. J'aimerais que ce soit une France fière d'elle-même. La fierté d'une nation, c'est pas l'arrogance d'une nation. […] Voilà, donc je veux une France plus fière, plus forte, plus libre, plus confiante, plus influente."},

  {id: 'rg-mamans', c: 'glucksmann', v: '5Df-5eY6Xtc', s: '16:40', e: '19:30', th: "Pouvoir d'achat", t: "Un statut pour les mamans solos",
   q: "C'est typique d'une réalité sociale qui a explosé, celle des mamans solos, 2 millions de femmes, 1/3 sous le seuil de pauvreté. […] Et donc ce nouveau statut pour les mamans solos, pour les familles monoparentales, ça vous donnera droit à des horaires de garde aménagés, à des places privilégiées en crèche. […] Cette mesure, et bien c'est la CSG progressive […] Et comment je la finance ? Et bien en taxant les méga-héritages, les 1 % des héritiers les plus massifs de ce pays."},
  {id: 'rg-sru', c: 'glucksmann', v: '5Df-5eY6Xtc', s: '55:22', e: '57:49', th: 'Logement', t: "« Face-à-face et jamais côte à côte »",
   q: "Madame Le Pen, ce que vous proposez donc, c'est le tri dans le logement social. C'est le tri entre les Français et les étrangers […] Vous proposez l'abolition de la loi SRU. […] Ce que vous proposez, c'est une politique de ségrégation spatiale, géographique, qu'on vive séparés les uns des autres, face-à-face et jamais côte à côte."},
  {id: 'rg-retraites', c: 'glucksmann', v: '5Df-5eY6Xtc', s: '2:17:51', e: '2:21:19', th: 'Retraites', t: "« Ceux qui ont le dos brisé à 60 ans »",
   q: "Les femmes touchent 39 % de moins que les hommes à la retraite. Pourquoi ? Parce que elles ont eu souvent des carrières hachées et que ces carrières hachées ne sont pas bien prises en compte. […] Moi, je ne suis pas d'accord quand on explique que le système de retraite par répartition est condamné. […] Nous, on peut travailler plus longtemps, honnêtement. Mais ceux qui ont le dos brisé à 60 ans, comment on peut leur demander de travailler plus longtemps ?"},
  {id: 'rg-jupiter', c: 'glucksmann', v: 'sTKtjtsBs5U', s: '2:12', e: '2:56', th: 'Institutions', t: "« Jupiter, c'est fini »", ctx: "Passage du meeting de La Villette (6 déc. 2026) diffusé dans le reportage de FRANCE 24.",
   q: "Je serai un président démocrate. Ni dieu, ni César, ni tribun. Les Français n'ont besoin ni d'un roi, ni d'un prophète, ni d'un dieu romain, ni d'un petit père du peuple. Je ne suis pas candidat moi pour soigner je ne sais quelle blessure narcissique et je ne serai pas directeur de cabinet de tous les ministres ou maire de tous les villages. Jupiter, c'est fini."},

  {id: 'dl-quelquechose', c: 'lisnard', v: 'iJRfHqoBFaI', s: '0:19', e: '1:29', th: 'Campagne', t: "« Il se passe quelque chose »",
   q: "C'est peut-être un paramètre, mais ce quelque chose qu'il se passe, c'est bien plus profond que ça. Ce sont des centaines de personnes qui, en ce moment même d'ailleurs, se réunissent autour d'un projet qui porte la liberté comme source émancipatrice, qui veulent le retour à l'ordre qui s'articule avec la liberté, qui veulent voir le redressement de l'école […] Ce qui est paradoxal, c'est que le bocal, le microcosme m'a découvert récemment, mais dans la réalité, moi, ça fait des années que je parcours notre pays."},
  {id: 'dl-etatperf', c: 'lisnard', v: '4cDUZhGyyG4', s: '0:05', e: '0:20', th: 'État', t: "« Vive l'État performance ! »", ctx: "Extrait de discours diffusé en ouverture du direct.",
   q: "L'État providence est mort, mes chers amis. Vive l'État performance ! Il est temps d'enclencher une nouvelle spirale de la prospérité. Ce sont nous les libéraux qui allons rétablir l'autorité de l'État, le prestige de l'État, la grandeur de la France."},
  {id: 'dl-selection', c: 'lisnard', v: 'uKSY9abA0Ds', s: '3:12', e: '3:49', th: 'Campagne', t: "Une sélection avant le premier tour",
   q: "Je dis depuis la dissolution que la situation qu'on connaît aujourd'hui, voilà, je l'annonçais. C'est-à-dire qu'il y a une dispersion des candidatures et un risque, effectivement, vu la polarisation de la société française et de la vie politique […] autour de Jean-Luc Mélenchon, qui est organisée, qui est structurée […] et Marine Le Pen qui a un socle solide, etc. Et donc, je préconisais une sélection avant le premier tour de la présidentielle."},
  {id: 'dl-capitalisation', c: 'lisnard', v: 'uKSY9abA0Ds', s: '45:17', e: '45:32', th: 'Retraites', t: "« De la capitalisation pour tous »",
   q: "C'est-à-dire d'arriver à de la capitalisation pour tous, parce que on voit bien que dans la durée, malgré les krachs des marchés financiers, ça rapporte bien plus, c'est démontré, c'est objectif, que la répartition."},

  {id: 'ga-csg', c: 'attal', v: '5Df-5eY6Xtc', s: '10:46', e: '13:29', th: "Pouvoir d'achat", t: "La ligne CSG de la feuille de paie",
   q: "Moi, je pense que le sujet central, c'est le salaire et qu'il faut que les salaires puissent augmenter. Je suis venu avec un seul papier ce soir, c'est une feuille de paye. […] prenez votre feuille de paie, vous allez à la ligne CSG, je propose de supprimer cette ligne. […] ça permettra un gain jusqu'à 270 € net par mois pour les personnes qui travaillent. Pour moi, c'est la politique sociale la plus puissante."},
  {id: 'ga-logement', c: 'attal', v: '5Df-5eY6Xtc', s: '52:26', e: '54:42', th: 'Logement', t: "Logement social : le travail plutôt que la nationalité",
   q: "Dans la région où on est là, Île-de-France, il y a 10 % des soignants à l'hôpital public, notamment des aides-soignantes, qui sont des personnes étrangères régulièrement en France. […] pour moi, la distinction dans l'attribution, ça doit avant tout être fondé sur le travail plutôt que sur la nationalité. […] Il y a un dispositif aujourd'hui qui existe, qui s'appelle la garantie Visale. […] Je propose d'étendre ce dispositif, qui est limité à certains Français aujourd'hui, à tous les Français."},
  {id: 'ga-retraites', c: 'attal', v: '5Df-5eY6Xtc', s: '2:10:49', e: '2:12:56', th: 'Retraites', t: "« On change de système »",
   q: "Il y avait quatre personnes qui travaillaient pour financer la pension d'un retraité il y a une cinquantaine d'années. Aujourd'hui, on est en train de tendre vers le un pour un […] Ça ne peut plus fonctionner. […] Un nouveau système, on change de système. Un, universel, les mêmes règles pour tout le monde […] Deux, je propose qu'on en finisse avec l'âge légal de départ. […] Et puis trois, qu'on ait un vrai pilier de capitalisation dans notre système de retraite."},

  {id: 'br-promesses', c: 'retailleau', v: '5Df-5eY6Xtc', s: '13:34', e: '15:44', th: "Pouvoir d'achat", t: "« Pas venu les poches pleines de fausses promesses »",
   q: "Et moi, ce soir, je ne suis pas venu dans ce débat les poches pleines de fausses promesses. J'entends la distribution par madame Le Pen par milliards de baisse de TVA, il n'y a plus de sous dans les caisses. […] Ce que je propose précisément, c'est qu'en travaillant un petit peu plus, on puisse gagner par mois jusqu'à 300 € net de plus par mois. […] J'annule, j'allège les charges, j'allège les charges à partir de la première heure et à partir de la 35e heure pour les entreprises mais aussi pour les salariés, et c'est 300 €."},
  {id: 'face-blocage', c: 'retailleau', w: 'melenchon', v: '5Df-5eY6Xtc', s: '43:41', e: '44:39', th: "Pouvoir d'achat", t: "Face-à-face sur le blocage des prix",
   q: [['retailleau', "Dans l'histoire, le blocage des prix, dans l'histoire, le blocage des prix, ça conduit en réalité à la pénurie. […] La solution de Monsieur Mélenchon, c'est la solution de Monsieur Chavez, de gens qui ont appauvri leur peuple."],
       ['melenchon', "Ah non mais attendez. Non non, monsieur, il y a toutes sortes de pays qui s'en sont sortis […] Non non non, mais je n'ai pas proposé de faire de collectiviser toute la production."]]},
  {id: 'br-retraites', c: 'retailleau', v: '5Df-5eY6Xtc', s: '2:14:19', e: '2:17:34', th: 'Retraites', t: "Le taux plein à 65 ans",
   q: "On l'a dit, quand je suis né, moi, 4 cotisants pour un retraité, et désormais 1,6. Le système explosera. […] Eh bien, aujourd'hui, pour que il y ait un taux plein, un départ avec un taux plein, sans décote, il faut 67 ans. Eh bien, moi, ce sera 65 ans. […] on ne pourra pas partir avant 63 ans, mais on pourra partir à 63 ans avec une retraite un peu moins importante."},
  {id: 'br-bluff', c: 'retailleau', v: 'A6aVDgt6QVQ', s: '0:52', e: '1:35', th: 'Budget', t: "« Je pense que c'est du bluff »",
   q: "Je ne sais pas, je doute d'ailleurs que Marine Le Pen le fasse tomber parce que elle sait parfaitement que d'abord ce budget, en réalité, ne sera pas appliqué, puisque quel que soit le président de la République, et moi à l'Élysée, je vous l'annonce ce soir, je ferai ce qu'on appelle un collectif budgétaire au mois de juillet 2027. Donc à quoi bon prendre ce risque qui pourrait être celui de déclencher une vraie crise financière, voilà. Donc je pense que c'est du bluff."},
  {id: 'br-endroit', c: 'retailleau', v: 'W95BdEaUWjM', s: '11:41', e: '15:47', approx: 1, th: 'Campagne', t: "« Remettre la France à l'endroit »",
   q: "Ça sert à quoi de faire voter une réforme des retraites et quelques années après de l'abandonner ? […] Ils pensent de travers, ils marchent de travers, ils ont mis la France à l'envers. Eh bien moi je vous propose demain, président de la République, de remettre la France à l'endroit."},
  {id: 'br-immigration', c: 'retailleau', v: 'W95BdEaUWjM', s: '18:31', e: '21:35', approx: 1, th: 'Immigration', t: "« Choisir ceux que nous voulons accueillir »",
   q: "Citez-moi depuis un demi-siècle, citez-moi un seul phénomène social qui ait autant bouleversé la société française sans que jamais les Français n'aient eu à en délibérer. C'est l'immigration. Je ne suis pas pour l'immigration zéro, il n'y a sans doute qu'en Corée du Nord que ça fonctionne. Mais ce que je veux, c'est que nous puissions choisir ceux que nous voulons accueillir."},
];
X.forEach(x => { x.S = sec(x.s); x.E = sec(x.e); x.V = V[x.v]; });
const XI = Object.fromEntries(X.map(x => [x.id, x]));
const TH = [...new Set(X.map(x => x.th))].sort((a, b) => a.localeCompare(b, 'fr'));

// Ordre du jour : on alterne les candidats (tourniquet), pour que l'extrait du jour change de voix chaque jour.
const ORDER = (() => { const by = {}; X.forEach(x => (by[x.c] ||= []).push(x)); const ids = D.candidates.map(c => c.id).filter(k => by[k]); const out = []; for (let i = 0; out.length < X.length; i++) ids.forEach(k => by[k][i] && out.push(by[k][i])); return out; })();
const dayN = () => { if (window.PPX && Number.isFinite(PPX.today)) return PPX.today; const t = new Date(); return Math.floor((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - new Date(2026, 11, 14)) / 864e5); };
const ofDay = () => ORDER[((dayN() % ORDER.length) + ORDER.length) % ORDER.length];

// Lecture intégrée seulement quand la page est ouverte en direct (site déployé). Dans un cadre (aperçu Claude), les iframes
// d'autres sites sont bloquées : on propose alors d'ouvrir YouTube au bon moment.
const top = (() => { try { return window.top === window.self; } catch { return false; } })();
const ytUrl = x => `https://www.youtube.com/watch?v=${x.v}&t=${x.S}s`;
const pfUrl = x => `https://www.polyfact.com/videos/${x.v}?t=${x.S}`;
const embed = x => `https://www.youtube-nocookie.com/embed/${x.v}?start=${x.S}${x.approx ? '' : '&end=' + x.E}&autoplay=1&rel=0&modestbranding=1&playsinline=1`;

let fC = 'all', fT = 'all', fK = 'all', q = '', cur = null, playing = false;
const LS = 'politiqueplus.videos.v1';
const seen = (() => { try { return new Set(JSON.parse(localStorage.getItem(LS) || '[]')); } catch { return new Set(); } })();
const markSeen = id => { seen.add(id); try { localStorage.setItem(LS, JSON.stringify([...seen])); } catch {} };

const av = c => `<span class="av${c.ini.length > 2 ? ' s3' : ''}" style="--c:${c.color}">${esc(c.ini)}</span>`;
const range = x => x.approx ? `séquence ${hms(x.S)} – ${hms(x.E)}` : `${hms(x.S)} – ${hms(x.E)}`;
const dur = x => { const s = x.E - x.S; return s < 60 ? s + ' s' : Math.round(s / 60) + ' min'; };
const quoteHtml = x => Array.isArray(x.q)
  ? `<div class="vx-dia">${x.q.map(([k, t]) => `<p style="--c:${C[k].color}"><b>${esc(C[k].short)}</b>« ${esc(t)} »</p>`).join('')}</div>`
  : `<blockquote class="vx-q">« ${esc(x.q)} »</blockquote>`;

function player(x) {
  const c = C[x.c];
  if (playing && top) return `<div class="vx-frame"><iframe src="${embed(x)}" title="${esc(x.V.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
  const body = `<span class="vx-wm" aria-hidden="true">${esc(c.ini)}</span><span class="vx-pbtn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>
    <span class="vx-pt"><b>${top ? 'Lire l’extrait' : 'Regarder sur YouTube'}</b><small>${x.approx ? 'à partir de ' + hms(x.S) : hms(x.S) + ' → ' + hms(x.E) + ' · ' + dur(x)}</small></span>
    <img alt="" loading="lazy" src="https://i.ytimg.com/vi/${x.v}/hqdefault.jpg" onerror="this.remove()">`;
  return top
    ? `<button class="vx-face" data-vplay style="--c:${c.color}" aria-label="Lire l’extrait : ${esc(x.t)}">${body}</button>`
    : `<a class="vx-face" href="${ytUrl(x)}" target="_blank" rel="noopener" style="--c:${c.color}" aria-label="Regarder sur YouTube à ${hms(x.S)} : ${esc(x.t)}">${body}</a>`;
}

function feature(x, label) {
  const c = C[x.c], w = x.w && C[x.w];
  return `<article class="glass vx-feat" id="vxf" style="--c:${c.color}" tabindex="-1">
    <div class="vx-pl">${player(x)}</div>
    <div class="vx-fb">
      <div class="eyebrow"><b>${esc(label)}</b><span class="pill">${K[x.V.k]}</span><span class="pill">${esc(x.th)}</span></div>
      <h2 class="vx-h">${esc(x.t)}</h2>
      <div class="row" style="flex-wrap:nowrap;gap:12px;margin:4px 0 14px">${av(c)}${w ? av(w) : ''}<div><b>${esc(c.name)}${w ? ' · ' + esc(w.name) : ''}</b><div class="src" style="margin-top:3px">${esc(x.V.t)}</div></div></div>
      ${x.ctx ? `<p class="src" style="margin:0 0 10px">${esc(x.ctx)}</p>` : ''}
      ${quoteHtml(x)}
      <div class="src vx-meta"><span>${esc(x.V.ch)} · ${esc(x.V.d)} · ${range(x)}</span><a href="${ytUrl(x)}" target="_blank" rel="noopener">YouTube ↗</a><a href="${pfUrl(x)}" target="_blank" rel="noopener">Transcription horodatée ↗</a></div>
      <div class="row" style="margin-top:14px"><button class="btn" data-vstep="-1" aria-label="Extrait précédent">←</button><button class="btn" data-vrand>Au hasard</button><button class="btn" data-vstep="1" aria-label="Extrait suivant">→</button><button class="btn" data-vcopy>Copier le lien</button><a class="btn" href="#c-${x.c}">Fiche ${esc(c.short)}</a></div>
    </div>
  </article>`;
}

function card(x, i) {
  const c = C[x.c], w = x.w && C[x.w];
  return `<button class="glass vx-card rv${cur && cur.id === x.id ? ' on' : ''}" data-vid="${x.id}" style="--c:${c.color};--d:${Math.min(i, 12)}">
    <span class="vx-ct"><span class="vx-mini" aria-hidden="true">▶</span><span>${esc(hms(x.S))}${x.approx ? ' env.' : ''} · ${dur(x)}</span>${seen.has(x.id) ? '<span class="vx-seen">vu</span>' : ''}</span>
    <b>${esc(x.t)}</b>
    <span class="vx-cw">${av(c)}${w ? av(w) : ''}<span>${esc(c.short)}${w ? ' · ' + esc(w.short) : ''}<small>${K[x.V.k]} · ${esc(x.th)} · ${esc(x.V.d)}</small></span></span>
  </button>`;
}

function list() {
  const n = q.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  return X.filter(x => (fC === 'all' || x.c === fC || x.w === fC) && (fT === 'all' || x.th === fT) && (fK === 'all' || x.V.k === fK)
    && (!n || (x.t + ' ' + (Array.isArray(x.q) ? x.q.map(y => y[1]).join(' ') : x.q) + ' ' + x.V.t + ' ' + C[x.c].name).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(n)));
}

function view(h) {
  const id = (h || '').replace(/^videos-?/, '');
  const today = ofDay();
  if (id && XI[id]) { if (!cur || cur.id !== id) playing = false; cur = XI[id]; } else if (!cur) cur = today;
  const L = list(), isToday = cur.id === today.id;
  const nC = Object.fromEntries(D.candidates.map(c => [c.id, X.filter(x => x.c === c.id || x.w === c.id).length]));
  return `<div class="view vx">
    <section>
      <div class="sh"><div><h2>Vidéothèque</h2><p>${X.length} extraits de discours, de débats et d'interviews des ${D.candidates.length} candidats, avec le passage exact et sa transcription.</p></div>
        <div class="row"><a class="btn" href="#extraits">Citations</a><a class="btn solid" href="#videos-${today.id}">Extrait du jour</a></div></div>
      ${feature(cur, isToday ? 'Extrait du jour' : 'Extrait')}
    </section>
    <section style="margin-top:34px">
      <div class="vx-f">
        <div class="chips" role="group" aria-label="Candidat"><button data-vc="all" aria-pressed="${fC === 'all'}">Tous</button>${D.candidates.map(c => `<button data-vc="${c.id}" aria-pressed="${fC === c.id}">${esc(c.short)} <small>${nC[c.id]}</small></button>`).join('')}</div>
        <div class="chips" role="group" aria-label="Thème"><button data-vt="all" aria-pressed="${fT === 'all'}">Tous les thèmes</button>${TH.map(t => `<button data-vt="${esc(t)}" aria-pressed="${fT === t}">${esc(t)}</button>`).join('')}</div>
        <div class="row vx-fr"><div class="chips" role="group" aria-label="Type"><button data-vk="all" aria-pressed="${fK === 'all'}">Tout</button>${Object.entries(K).map(([k, l]) => `<button data-vk="${k}" aria-pressed="${fK === k}">${l}s</button>`).join('')}</div>
          <label class="vx-s"><span class="sr">Rechercher dans les transcriptions</span><input id="vxq" type="search" placeholder="Rechercher un mot, un thème…" value="${esc(q)}" autocomplete="off"></label></div>
      </div>
      <p class="src" id="vxn" role="status" style="margin:14px 0 10px">${L.length} extrait${L.length > 1 ? 's' : ''}${seen.size ? ` · ${[...seen].filter(k => XI[k]).length} déjà vu${seen.size > 1 ? 's' : ''}` : ''}</p>
      <div class="vx-grid" id="vxg">${L.map(card).join('') || '<p class="src">Aucun extrait ne correspond.</p>'}</div>
      <details class="vx-how"><summary>D'où viennent ces extraits ?</summary>
        <p>Chaque extrait renvoie à une vidéo publique sur YouTube (chaîne officielle du candidat ou média). Le début et la fin du passage, ainsi que le texte, viennent de la transcription horodatée publiée par Polyfact pour cette vidéo : c'est une transcription automatique, qui peut contenir de petites erreurs, et l'horodatage peut décaler de quelques secondes selon la version de la vidéo. « […] » signale une coupe. Quand un extrait porte la mention « env. », le passage se trouve dans la séquence indiquée, sans début exact. Les titres et thèmes sont un classement éditorial.</p>
        <p>${top ? 'La lecture se fait dans la page via le lecteur YouTube sans cookies publicitaires (youtube-nocookie).' : 'Dans cet aperçu, la lecture intégrée n’est pas disponible : chaque extrait s’ouvre sur YouTube au bon moment.'}</p>
      </details>
    </section>
  </div>`;
}

function rerender(keepScroll = true) { const y = scrollY, app = document.getElementById('app'); app.innerHTML = view(location.hash.slice(1)); app.querySelectorAll('.rv').forEach(el => el.classList.add('in')); if (keepScroll) scrollTo(0, y); }
function refreshGrid() {
  const L = list(), g = document.getElementById('vxg'), n = document.getElementById('vxn'); if (!g) return;
  g.innerHTML = L.map(card).join('') || '<p class="src">Aucun extrait ne correspond.</p>';
  g.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
  n.textContent = `${L.length} extrait${L.length > 1 ? 's' : ''}`;
}
function go(x, play) { cur = x; playing = !!play && top; if (play) markSeen(x.id); const want = '#videos-' + x.id; if (location.hash !== want) history.replaceState(null, '', want); rerender(false); const f = document.getElementById('vxf'); if (f) { f.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); f.focus({preventScroll: true}); } }

document.addEventListener('click', e => {
  if (!location.hash.startsWith('#videos')) return;
  const b = e.target.closest('[data-vid],[data-vplay],[data-vstep],[data-vrand],[data-vcopy],[data-vc],[data-vt],[data-vk],a.vx-face'); if (!b) return;
  if (b.matches('a.vx-face')) { markSeen(cur.id); return; }
  if (b.dataset.vid) return go(XI[b.dataset.vid], false);
  if (b.hasAttribute('data-vplay')) { playing = true; markSeen(cur.id); const p = b.closest('.vx-pl'); if (p) p.innerHTML = player(cur); return; }
  const L = list().length ? list() : X;
  if (b.dataset.vstep) { const i = L.findIndex(x => x.id === cur.id); return go(L[((i < 0 ? 0 : i + +b.dataset.vstep) + L.length) % L.length], false); }
  if (b.hasAttribute('data-vrand')) { let x; do x = L[Math.floor(Math.random() * L.length)]; while (L.length > 1 && x.id === cur.id); return go(x, false); }
  if (b.hasAttribute('data-vcopy')) { const u = location.href.split('#')[0] + '#videos-' + cur.id, t = `${cur.t} — ${C[cur.c].name} (${cur.V.ch}, ${cur.V.d}) ▶ ${ytUrl(cur)}\n${u}`;
    const ok = () => { const el = document.getElementById('toast'); if (el) { el.textContent = 'Lien copié'; el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 1800); } };
    try { navigator.clipboard.writeText(t).then(ok, () => {}); } catch {} return; }
  if (b.dataset.vc) { fC = b.dataset.vc; return rerender(); }
  if (b.dataset.vt) { fT = b.dataset.vt; return rerender(); }
  if (b.dataset.vk) { fK = b.dataset.vk; return rerender(); }
});
document.addEventListener('input', e => { if (e.target.id === 'vxq') { q = e.target.value; refreshGrid(); } });
document.addEventListener('keydown', e => {
  if (!location.hash.startsWith('#videos') || e.target.closest('input,textarea,select') || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const L = list().length ? list() : X, i = L.findIndex(x => x.id === cur.id); e.preventDefault(); go(L[((i < 0 ? 0 : i + (e.key === 'ArrowRight' ? 1 : -1)) + L.length) % L.length], false); }
});

// Petite carte « Extrait vidéo du jour » réutilisable (page Citations, fiches candidats).
function teaser(x = ofDay()) {
  const c = C[x.c];
  return `<a class="glass vx-tz" href="#videos-${x.id}" style="--c:${c.color}"><span class="vx-mini" aria-hidden="true">▶</span><span><small>Extrait vidéo du jour · ${esc(c.short)}</small><b>${esc(x.t)}</b></span></a>`;
}
function forCand(id) {
  const L = X.filter(x => x.c === id || x.w === id); if (!L.length) return '';
  return `<div class="vx-fc"><h4>Extraits horodatés dans la vidéothèque</h4>${L.map(x => `<a class="glass vx-tz" href="#videos-${x.id}" style="--c:${C[x.c].color}"><span class="vx-mini" aria-hidden="true">▶</span><span><small>${esc(x.V.ch)} · ${esc(x.V.d)} · ${hms(x.S)}${x.approx ? ' env.' : ''}</small><b>${esc(x.t)}</b></span></a>`).join('')}</div>`;
}

const css = `
.vx .sh .row{gap:8px}
.vx-feat{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:0;border-color:color-mix(in srgb,var(--c) 45%,var(--edge))}
.vx-feat:focus{outline:none}
.vx-pl{position:relative;min-height:260px;background:radial-gradient(120% 90% at 20% 10%,color-mix(in srgb,var(--c) 55%,#05071a),#05071a 75%)}
.vx-face{all:unset;box-sizing:border-box;cursor:pointer;position:absolute;inset:0;display:flex;align-items:flex-end;gap:14px;padding:22px;color:#fff;overflow:hidden}
.vx-face img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55;z-index:0;transition:opacity .3s,transform .6s}
.vx-face:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(5,7,26,.85));z-index:0}
.vx-face:hover img{opacity:.7;transform:scale(1.03)}
.vx-face:focus-visible{outline:3px solid #fff;outline-offset:-6px}
.vx-pbtn,.vx-pt{position:relative;z-index:1}
.vx-wm{position:absolute;top:10px;left:18px;font:900 clamp(90px,14vw,170px)/1 Poppins,sans-serif;color:var(--c);opacity:.35;letter-spacing:-.04em;z-index:0;pointer-events:none}
.vx-pbtn{width:68px;height:68px;border-radius:50%;display:grid;place-items:center;background:var(--c);box-shadow:0 0 0 6px color-mix(in srgb,var(--c) 30%,transparent),0 18px 40px -10px var(--c)}
.vx-pbtn svg{width:30px;height:30px;margin-left:4px}
.vx-pt b{display:block;font:800 19px/1.2 Poppins,sans-serif}.vx-pt small{color:rgba(255,255,255,.8);font-size:14px}
.vx-frame{position:absolute;inset:0}.vx-frame iframe{width:100%;height:100%;border:0;display:block}
.vx-fb{padding:24px 26px}
.vx-h{font:800 clamp(24px,3vw,34px)/1.1 Poppins,sans-serif;margin:12px 0 14px}
.vx-q{margin:0;font-size:17px;line-height:1.6;border-left:3px solid var(--c);padding:2px 0 2px 16px;max-height:15.5em;overflow:auto}
.vx-dia{display:grid;gap:10px}.vx-dia p{margin:0;padding-left:14px;border-left:3px solid var(--c);font-size:16px;line-height:1.55}.vx-dia b{display:block;font-size:13px;color:var(--c);filter:brightness(1.6)}
.vx-meta{margin-top:12px}
.vx-f{display:grid;gap:10px}
.vx-fr{justify-content:space-between;gap:10px}
.vx-s input{min-height:44px;width:min(320px,100%);padding:0 16px;border-radius:99px;border:1px solid var(--edge);background:var(--glass);color:inherit;font-size:16px}
.vx-s input:focus-visible{outline:2px solid #fff;outline-offset:2px}
.vx .chips small{opacity:.6;font-weight:700;margin-left:2px}
.vx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.vx-card{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:10px;padding:16px 18px;border-radius:22px;background:var(--glass);border:1px solid var(--edge);transition:transform .2s,border-color .2s}
.vx-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--c) 60%,var(--edge))}
.vx-card:focus-visible{outline:2px solid #fff;outline-offset:2px}
.vx-card.on{border-color:var(--c);box-shadow:0 0 0 1px var(--c) inset}
.vx-card>b{font:700 17px/1.25 Poppins,sans-serif}
.vx-ct{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mute)}
.vx-mini{width:26px;height:26px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#fff;font-size:11px}
.vx-seen{margin-left:auto;font-size:12px;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.08)}
.vx-cw{display:flex;align-items:center;gap:8px;margin-top:auto}.vx-cw .av{width:30px;height:30px;font-size:11px}.vx-cw .av+.av{margin-left:-14px}
.vx-cw>span:last-child{font-weight:600;font-size:14px}.vx-cw small{display:block;color:var(--mute);font-weight:500;font-size:13px}
.vx-feat .row .av+.av{margin-left:-18px}
.vx-how{margin-top:22px;color:var(--mute);font-size:14px}.vx-how summary{cursor:pointer;font-weight:600}
.vx-tz{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:18px;text-decoration:none;color:inherit;margin-top:10px}
.vx-tz small{display:block;color:var(--mute);font-size:13px}.vx-tz b{font-size:15px}
.vx-fc h4{margin:22px 0 4px;font-size:15px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media(max-width:820px){.vx-feat{grid-template-columns:1fr}.vx-pl{min-height:0;aspect-ratio:16/9}.vx-fb{padding:18px}}
@media(prefers-reduced-motion:reduce){.vx-card,.vx-face img{transition:none}}
`;
const sty = document.createElement('style'); sty.textContent = css; document.head.appendChild(sty);

window.PPV = {view, teaser, forCand, today: ofDay, list: X, videos: V};
})();
