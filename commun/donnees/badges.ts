import type { Badge, ZoneId } from '../types'

// 4 badges, un par zone (docs/pitch.md §3) : ils se gagnent en essayant, quel que soit le cran.
export const badges: Badge[] = [
  { id: 'b-exprimer', nom: 'Grande Voix', pose: 'dialogue', condition: 'Essayer un atelier de la zone Oser s’exprimer', zone: 'exprimer' },
  { id: 'b-agir', nom: 'Pas Cap ? Si !', pose: 'reussite', condition: 'Essayer un atelier de la zone Oser agir', zone: 'agir' },
  { id: 'b-aimer', nom: 'Bien dans mes Pattes', pose: 'bienveillance', condition: 'Essayer un atelier de la zone Oser s’aimer', zone: 'aimer' },
  { id: 'b-rejoindre', nom: 'Équipage', pose: 'communaute', condition: 'Essayer un atelier de la zone Oser rejoindre', zone: 'rejoindre' },
]

export const badgeParId = (id: string) => badges.find((b) => b.id === id)!
export const badgeDeZone = (zone: ZoneId) => badges.find((b) => b.zone === zone)!
