import type { Formule } from '../types'
import { REMISE_PASS } from './tarifs'

export const formules: Formule[] = [
  { id: 'mensuel', nom: 'Mensuel', prix: 9.9, periode: '/ mois', detail: 'Sans engagement, pour toute la famille' },
  { id: 'annuel', nom: 'Annuel', prix: 89, periode: '/ an', detail: 'Soit 2 mois offerts' },
]

export const avantagesPass = [
  { titre: 'Coupe-file', texte: '3 coupe-file par visite, à réserver dans l’app.' },
  { titre: `-${REMISE_PASS} % sur les billets`, texte: 'Pour toute la famille et pour vos amis.' },
  { titre: 'Accès prioritaire aux ateliers', texte: 'Réservez vos créneaux avant tout le monde.' },
  { titre: '-10 % en boutique et restauration', texte: 'Sur présentation de la carte de membre.' },
]

export const COUPE_FILE_PAR_VISITE = 3
