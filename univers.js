/* Xperium — LA LISTE DES UNIVERS (maquette du 02/12/2026).
   Un univers = une fiche ci-dessous. Pour en ajouter un : copier une fiche, changer ses textes, et (si l'image d'accueil
   le montre) donner la place de son médaillon dans l'image. L'accueil et la page d'univers se fabriquent seuls d'après cette liste.
   - id      : le nom court, utilisé dans l'adresse (univers.html?u=jeux)
   - nom     : le titre affiché
   - phrase  : la phrase validée
   - etat    : "disponible", "preparation" ou "bientot"
   - couleur : la couleur du médaillon
   - grand   : true pour les grands univers
   - rond    : le médaillon dans l'image d'accueil (1672 × 941 px) : centre x, y et rayon r, en pixels de l'image
   - blocs   : les 3 blocs de la page (textes de la maquette, à relire avant toute publication)
   - action  : un lien vers l'extérieur (facultatif) */
window.XP_UNIVERS = [
  { id: "logiciels", nom: "Logiciels", grand: true, couleur: "#3DA5FF", etat: "preparation",
    phrase: "Des logiciels pensés sur les chantiers, par un menuisier peintre, pour ceux qui rénovent.",
    rond: { x: 330, y: 465, r: 150 },
    blocs: [
      { titre: "Nés sur les chantiers", texte: "Chaque idée part d’un besoin réel, vécu sur un chantier de rénovation." },
      { titre: "Un premier logiciel en préparation", texte: "Il sera présenté ici quand il sera prêt, avec de vraies images." },
      { titre: "D’autres à suivre", texte: "D’autres logiciels viendront ensuite, un à la fois." }
    ] },
  { id: "jeux", nom: "Jeux", grand: true, couleur: "#F1C66B", etat: "disponible",
    phrase: "Des guides détaillés et des conseils pour jouer, et bientôt des gaming rooms sur mesure.",
    rond: { x: 1345, y: 465, r: 150 },
    blocs: [
      { titre: "Les guides Manor Lords", texte: "Des guides illustrés et gratuits, en français, à lire en ligne ou à télécharger." },
      { titre: "Des conseils pour jouer", texte: "Quoi faire, dans quel ordre, et pourquoi : expliqué simplement." },
      { titre: "Bientôt : les gaming rooms", texte: "Des espaces de jeu pensés sur mesure.", bientot: true }
    ],
    action: { texte: "Ouvrir le site des guides", lien: "https://hitmano-guides.github.io/" } },
  { id: "projets", nom: "Projets", couleur: "#A97BFF", etat: "bientot",
    phrase: "Des idées en chantier : boîtiers d’ordinateur sur mesure, maison connectée.",
    rond: { x: 575, y: 265, r: 95 },
    blocs: [
      { titre: "Boîtiers d’ordinateur sur mesure", texte: "Des boîtiers imaginés pour un ordinateur, une pièce, un usage." },
      { titre: "Maison connectée", texte: "Des idées pour une maison plus pratique au quotidien." },
      { titre: "Des idées en chantier", texte: "Ce sont des projets en cours, pas des produits à vendre. Ils seront montrés ici au fil du temps." }
    ] },
  { id: "equipes-ia", nom: "Équipes IA", couleur: "#4FE0A0", etat: "preparation",
    phrase: "Des équipes d’agents IA, chacune sur son thème, au service de nos projets.",
    rond: { x: 837, y: 235, r: 95 },
    blocs: [
      { titre: "Une équipe par thème", texte: "Chaque équipe d’agents IA travaille sur un seul sujet." },
      { titre: "Les jeux, pour commencer", texte: "Une équipe prépare les guides de jeux." },
      { titre: "D’autres équipes à venir", texte: "Elles seront présentées ici, une à la fois." }
    ] },
  { id: "histoire", nom: "Notre histoire", couleur: "#F3DFB0", etat: "preparation",
    phrase: "Un ouvrier passionné, un hobby d’informatique qui ne l’a jamais quitté, et l’IA. Par Hitmano.",
    rond: { x: 1097, y: 265, r: 95 },
    blocs: [
      { titre: "Le terrain", texte: "Un menuisier peintre, passionné par son métier et par la rénovation." },
      { titre: "L’informatique", texte: "Un hobby qui ne l’a jamais quitté." },
      { titre: "L’IA", texte: "Un nouvel outil pour donner vie aux idées." }
    ] }
];
window.XP_IMAGE = { l: 1672, h: 941, src: "images/accueil-arbre-de-vie.png" };
window.XP_ETATS = { disponible: "Disponible", preparation: "En préparation", bientot: "Bientôt" };
