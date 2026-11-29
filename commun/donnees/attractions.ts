import type { Attraction } from '../types'

// Attractions fictives (docs/vision.md §3). Positions dans le repère PLAN (zones.ts).
export const attractions: Attraction[] = [
  // Zone Primaire
  {
    id: 'pont',
    nom: 'Le Pont qui tangue',
    zone: 'primaire',
    accroche: 'Traverser un pont suspendu au-dessus du bassin.',
    description:
      'Un pont de cordes qui bouge doucement au-dessus de l’eau. Chacun avance à son rythme, un animateur accompagne au départ et à l’arrivée.',
    defis: {
      plus: 'Traverser avec la main courante',
      plusplus: 'Traverser sans la main courante',
      plusplusplus: 'Sur le pont mobile, guidé par la voix d’un parent',
    },
    sensations: 'plus',
    restrictions: { ageMin: 4, accompagne: 'Moins de 6 ans accompagnés d’un adulte' },
    duree: '5 min',
    plan: { x: 22, y: 90 },
    attenteBase: 10,
    coupeFile: false,
    pose: 'encouragement',
    avis: [
      { auteur: 'Julie', note: 5, texte: 'Ma fille a tenu à refaire le tour sans la main courante !', ilYaJours: 3 },
      { auteur: 'Karim', note: 4, texte: 'Animateurs très patients, super pour les petits.', ilYaJours: 12 },
    ],
  },
  {
    id: 'tunnel',
    nom: 'Le Tunnel des bruits',
    zone: 'primaire',
    accroche: 'Avancer dans le noir au milieu des sons de la forêt.',
    description:
      'Un parcours couvert rempli de sons surprenants. On peut garder la lumière allumée ou tenter la traversée dans le noir.',
    defis: {
      plus: 'Tunnel éclairé',
      plusplus: 'Tunnel sombre',
      plusplusplus: 'Seul, sans lampe',
    },
    sensations: 'plusplus',
    restrictions: { ageMin: 5 },
    duree: '8 min',
    plan: { x: 50, y: 112 },
    attenteBase: 15,
    coupeFile: true,
    pose: 'ecoute',
    avis: [{ auteur: 'Sophie', note: 5, texte: 'Mon fils est ressorti tellement fier de lui.', ilYaJours: 6 }],
  },
  {
    id: 'radeaux',
    nom: 'La Rivière à radeaux',
    zone: 'primaire',
    accroche: 'Construire et piloter un radeau en famille.',
    description:
      'Cordes, planches et tonneaux : la famille construit son radeau puis traverse la rivière ensemble. Ici, les parents osent aussi !',
    defis: {},
    momentFamille: 'Construire le radeau ensemble et traverser la rivière en équipe',
    sensations: 'plus',
    restrictions: { ageMin: 4, accompagne: 'En famille, au moins un adulte par radeau' },
    duree: '25 min',
    plan: { x: 78, y: 94 },
    attenteBase: 20,
    coupeFile: true,
    pose: 'communaute',
    avis: [{ auteur: 'Marc', note: 5, texte: 'Notre meilleur moment de la journée, tous les quatre.', ilYaJours: 2 }],
  },
  // Zone Collège
  {
    id: 'scene',
    nom: 'La Grande Scène',
    zone: 'college',
    accroche: 'Prendre la parole devant un public bienveillant.',
    description:
      'Une vraie scène avec micro et lumières. Le public applaudit chaque passage, quel que soit le cran choisi.',
    defis: {
      plus: 'Dire son prénom au micro',
      plusplus: 'Raconter une blague',
      plusplusplus: 'Chanter un couplet',
    },
    sensations: 'plusplus',
    restrictions: { ageMin: 8 },
    duree: '10 min',
    plan: { x: 18, y: 22 },
    attenteBase: 25,
    coupeFile: true,
    pose: 'dialogue',
    avis: [
      { auteur: 'Nadia', note: 5, texte: 'Le public est adorable, tout le monde applaudit.', ilYaJours: 5 },
      { auteur: 'Thomas', note: 4, texte: 'Un peu d’attente l’après-midi, venez le matin.', ilYaJours: 9 },
    ],
  },
  {
    id: 'mur',
    nom: 'Le Mur des grimpeurs',
    zone: 'college',
    accroche: 'Escalader à la hauteur de son choix.',
    description: 'Un mur d’escalade avec plusieurs voies, encadré par des moniteurs diplômés. Baudrier fourni.',
    defis: {
      plus: 'Monter à 2 m',
      plusplus: 'Monter à 4 m',
      plusplusplus: 'Voie surplombante',
    },
    sensations: 'plusplus',
    restrictions: { ageMin: 8, tailleMin: 120 },
    duree: '15 min',
    plan: { x: 64, y: 46 },
    attenteBase: 30,
    coupeFile: true,
    pose: 'reussite',
    avis: [{ auteur: 'Léa', note: 4, texte: 'Moniteurs top, ils encouragent sans pousser.', ilYaJours: 4 }],
  },
  {
    id: 'tyrolienne',
    nom: 'La Tyrolienne de Paulo',
    zone: 'college',
    accroche: 'Se lancer dans le vide au-dessus du parc.',
    description:
      'Trois départs, trois hauteurs. Le plus dur, c’est le premier pas : ensuite, on vole au-dessus du parc.',
    defis: {
      plus: 'Petite tyrolienne',
      plusplus: 'Grande tyrolienne',
      plusplusplus: 'Départ en arrière',
    },
    sensations: 'plusplusplus',
    restrictions: { ageMin: 10, tailleMin: 130 },
    duree: '10 min',
    plan: { x: 80, y: 30 },
    attenteBase: 45,
    coupeFile: true,
    pose: 'idee',
    avis: [{ auteur: 'Hugo', note: 5, texte: 'Le départ en arrière, j’ai osé !', ilYaJours: 1 }],
  },
]

export const attractionParId = (id: string) => attractions.find((a) => a.id === id)
