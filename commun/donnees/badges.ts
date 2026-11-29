import type { Badge } from '../types'

// Un badge par attraction (quel que soit le cran), un badge de progression, un badge famille.
export const badges: Badge[] = [
  { id: 'b-pont', nom: 'Premier pas sur le pont', pose: 'encouragement', condition: 'Traverser Le Pont qui tangue', attractionId: 'pont', type: 'attraction' },
  { id: 'b-tunnel', nom: 'Explorateur du tunnel', pose: 'ecoute', condition: 'Traverser Le Tunnel des bruits', attractionId: 'tunnel', type: 'attraction' },
  { id: 'b-scene', nom: 'Voix de la Grande Scène', pose: 'dialogue', condition: 'Passer sur La Grande Scène', attractionId: 'scene', type: 'attraction' },
  { id: 'b-mur', nom: 'Grimpeur courageux', pose: 'reussite', condition: 'Grimper Le Mur des grimpeurs', attractionId: 'mur', type: 'attraction' },
  { id: 'b-tyrolienne', nom: 'Envol de Paulo', pose: 'idee', condition: 'Se lancer sur La Tyrolienne', attractionId: 'tyrolienne', type: 'attraction' },
  { id: 'b-grand-oral', nom: 'Parole libérée', pose: 'dialogue', condition: 'Passer Le Grand Oral', attractionId: 'grand-oral', type: 'attraction' },
  { id: 'b-tour', nom: 'Lâcher-prise', pose: 'protection', condition: 'Sauter de La Tour de la chute', attractionId: 'tour', type: 'attraction' },
  { id: 'b-phare', nom: 'Gardien du phare', pose: 'recherche', condition: 'Sortir du phare', attractionId: 'phare', type: 'attraction' },
  { id: 'b-radeaux', nom: 'Équipage soudé', pose: 'communaute', condition: 'Moment en famille sur La Rivière à radeaux', attractionId: 'radeaux', type: 'famille' },
  { id: 'b-cran', nom: 'J’ai monté d’un cran', pose: 'reussite', condition: 'Refaire une attraction au cran au-dessus', type: 'cran' },
]

export const badgeParId = (id: string) => badges.find((b) => b.id === id)!
