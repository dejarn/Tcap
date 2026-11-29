import type { Attraction } from '../types'

// Les 10 ateliers du pitch deck (docs/pitch.md §3), répartis dans les 4 zones.
// Pensés pour les 6-10 ans : chaque atelier se vit à trois crans (ou en équipe) ; « j'ai essayé » compte toujours.
// Seules les restrictions plus strictes que la cible (âge, taille) sont indiquées.
// Positions dans le repère PLAN (zones.ts), calées sur commun/assets/plan-parc.jpg.
export const attractions: Attraction[] = [
  // Oser s’exprimer
  {
    id: 'scene',
    nom: 'La Scène du Capybara',
    zone: 'exprimer',
    accroche: '30 secondes sur scène, applaudi à chaque fois.',
    description:
      'Une vraie scène avec micro et lumières. Le public applaudit chaque passage, quel que soit le cran choisi : ici, personne ne note personne.',
    defis: {
      plus: 'Dire son prénom au micro',
      plusplus: 'Raconter une blague',
      plusplusplus: 'Chanter ou mimer pendant 30 secondes',
    },
    sensations: 'plusplus',
    restrictions: {},
    duree: '10 min',
    plan: { x: 19, y: 27 },
    attenteBase: 20,
    pose: 'dialogue',
    avis: [
      { auteur: 'Nadia', note: 5, texte: 'Le public est adorable, tout le monde applaudit.', ilYaJours: 5 },
      { auteur: 'Thomas', note: 4, texte: 'Un peu d’attente l’après-midi, venez le matin.', ilYaJours: 9 },
    ],
  },
  {
    id: 'radio',
    nom: 'Le Studio Radio',
    zone: 'exprimer',
    accroche: 'Parler au micro, sans être regardé.',
    description:
      'Un vrai studio insonorisé, casque sur les oreilles. On parle au micro sans public : parfait pour entendre sa propre voix en confiance.',
    defis: {
      plus: 'Lire la météo du parc',
      plusplus: 'Interviewer un animateur',
      plusplusplus: 'Animer sa propre chronique d’une minute',
    },
    sensations: 'plus',
    restrictions: {},
    duree: '10 min',
    plan: { x: 30, y: 12 },
    attenteBase: 10,
    pose: 'ecoute',
    avis: [{ auteur: 'Julie', note: 5, texte: 'Ma fille a réécouté sa chronique dix fois dans la voiture !', ilYaJours: 3 }],
  },
  // Oser agir
  {
    id: 'mur',
    nom: 'Le Mur des Audacieux',
    zone: 'agir',
    accroche: 'Escalade : chacun choisit sa voie et son sommet.',
    description: 'Un mur d’escalade avec plusieurs voies, encadré par des moniteurs diplômés. Baudrier fourni, et on redescend quand on veut.',
    defis: {
      plus: 'Monter à 2 m',
      plusplus: 'Monter à 4 m',
      plusplusplus: 'Toucher la cloche du sommet',
    },
    sensations: 'plusplus',
    restrictions: { tailleMin: 115 },
    duree: '15 min',
    plan: { x: 92, y: 15 },
    attenteBase: 25,
    pose: 'reussite',
    avis: [{ auteur: 'Léa', note: 4, texte: 'Moniteurs top, ils encouragent sans pousser.', ilYaJours: 4 }],
  },
  {
    id: 'noir',
    nom: 'Le Parcours dans le noir',
    zone: 'agir',
    accroche: 'Avancer guidé par le toucher et le son.',
    description:
      'Un couloir plongé dans le noir, rempli de matières et de sons doux. On peut garder une lampe, tenir une main ou suivre la corde.',
    defis: {
      plus: 'Avec une lampe et une main tenue',
      plusplus: 'Dans le noir, guidé par la corde',
      plusplusplus: 'Seul, guidé par le son',
    },
    sensations: 'plusplus',
    restrictions: { accompagne: 'À 6 ans, on peut tenir la main d’un animateur' },
    duree: '8 min',
    plan: { x: 64, y: 17 },
    attenteBase: 15,
    pose: 'recherche',
    avis: [{ auteur: 'Sophie', note: 5, texte: 'Mon fils est ressorti tellement fier de lui.', ilYaJours: 6 }],
  },
  {
    id: 'tyrolienne',
    nom: 'Le Défi de la Tyrolienne',
    zone: 'agir',
    accroche: 'On part quand on l’a décidé.',
    description:
      'Trois départs, trois hauteurs. Personne ne compte à rebours : on s’élance quand on se sent prêt, et on peut aussi redescendre par l’escalier.',
    defis: {
      plus: 'Petite tyrolienne',
      plusplus: 'Grande tyrolienne',
      plusplusplus: 'Départ en arrière',
    },
    sensations: 'plusplusplus',
    restrictions: { ageMin: 7, tailleMin: 125 },
    duree: '10 min',
    plan: { x: 51, y: 8 },
    attenteBase: 35,
    pose: 'idee',
    avis: [{ auteur: 'Hugo', note: 5, texte: 'J’ai attendu d’être prêt, et je suis parti tout seul !', ilYaJours: 1 }],
  },
  // Oser s’aimer
  {
    id: 'superpouvoirs',
    nom: 'L’Atelier Super-Pouvoirs',
    zone: 'aimer',
    accroche: 'Fabriquer sa carte de super-héros.',
    description:
      'Feutres, paillettes et tampons : chacun crée sa carte de super-héros avec ses vrais super-pouvoirs (faire rire, aider, inventer…). On la garde !',
    defis: {
      plus: 'Dessiner son super-héros',
      plusplus: 'Écrire trois super-pouvoirs',
      plusplusplus: 'Présenter sa carte à quelqu’un',
    },
    sensations: 'plus',
    restrictions: {},
    duree: '20 min',
    plan: { x: 37, y: 58 },
    attenteBase: 10,
    pose: 'idee',
    avis: [{ auteur: 'Karim', note: 5, texte: 'La carte est accrochée au frigo depuis.', ilYaJours: 12 }],
  },
  {
    id: 'miroir',
    nom: 'Le Miroir Magique',
    zone: 'aimer',
    accroche: 'Des compliments sur mon portrait.',
    description:
      'On se fait tirer le portrait devant un grand miroir, et les copains y accrochent des compliments. Rien que du positif.',
    defis: {
      plus: 'Écouter les compliments reçus',
      plusplus: 'En lire un à voix haute',
      plusplusplus: 'Se faire un compliment devant le miroir',
    },
    sensations: 'plusplus',
    restrictions: {},
    duree: '10 min',
    plan: { x: 30, y: 40 },
    attenteBase: 10,
    pose: 'bienveillance',
    avis: [{ auteur: 'Claire', note: 5, texte: 'J’ai découvert ce que sa sœur pensait d’elle : très émouvant.', ilYaJours: 7 }],
  },
  {
    id: 'bocal',
    nom: 'Le Bocal des Fiertés',
    zone: 'aimer',
    accroche: 'Mes réussites, à rapporter à la maison.',
    description:
      'On écrit ou dessine ses fiertés de la journée (et d’avant !) sur des petits papiers, puis on les glisse dans un bocal à décorer et à emporter.',
    defis: {
      plus: 'Écrire une fierté',
      plusplus: 'Écrire trois fiertés',
      plusplusplus: 'En raconter une à sa famille',
    },
    sensations: 'plus',
    restrictions: {},
    duree: '15 min',
    plan: { x: 28, y: 52 },
    attenteBase: 5,
    pose: 'lecture',
    avis: [{ auteur: 'Marc', note: 4, texte: 'Un joli souvenir à ouvrir les jours où l’on doute.', ilYaJours: 15 }],
  },
  // Oser rejoindre
  {
    id: 'escape',
    nom: 'L’Escape game coopératif',
    zone: 'rejoindre',
    accroche: 'On ne sort que si chacun participe.',
    description:
      'Chaque joueur reçoit un indice que lui seul possède : pour ouvrir la porte, tout le monde doit parler et s’écouter.',
    defis: {},
    momentFamille: 'Sortir de la salle en équipe : chacun partage son indice',
    sensations: 'plusplus',
    restrictions: { accompagne: 'En équipe d’enfants, à partir de 3 joueurs' },
    duree: '30 min',
    plan: { x: 89, y: 44 },
    attenteBase: 20,
    pose: 'communaute',
    avis: [{ auteur: 'Inès', note: 5, texte: 'Mon fils a donné la solution finale, il était aux anges.', ilYaJours: 2 }],
  },
  {
    id: 'cabane',
    nom: 'Construire ensemble',
    zone: 'rejoindre',
    accroche: 'Une cabane géante, un rôle pour chacun.',
    description:
      'Planches en mousse, cordes et grandes toiles : les enfants construisent une cabane géante, et chacun choisit son rôle (architecte, bâtisseur, décorateur).',
    defis: {},
    momentFamille: 'Bâtir la cabane ensemble, un rôle pour chacun',
    sensations: 'plus',
    restrictions: { accompagne: 'En équipe d’enfants, un animateur par équipe' },
    duree: '25 min',
    plan: { x: 75, y: 35 },
    attenteBase: 15,
    pose: 'prise',
    avis: [{ auteur: 'Paul', note: 5, texte: 'Mes deux enfants ont bâti la cabane avec des copains rencontrés sur place.', ilYaJours: 8 }],
  },
]

export const attractionParId = (id: string) => attractions.find((a) => a.id === id)
