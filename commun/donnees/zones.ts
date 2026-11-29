import type { Niveau, Zone, ZoneId } from '../types'

/** Repère du plan schématique (unités arbitraires, portrait). */
export const PLAN = { largeur: 100, hauteur: 140, entree: { x: 50, y: 133 } }

// Les 4 zones du parc, une par façon d'oser, chacune avec son badge (docs/pitch.md §3).
// Pensées pour les 6-10 ans : les restrictions éventuelles sont portées par chaque atelier.
export const zones: Zone[] = [
  {
    id: 'exprimer',
    nom: 'Oser s’exprimer',
    badge: 'Grande Voix',
    description: 'Prendre la parole, sur scène ou au micro, devant un public qui applaudit à chaque fois.',
    rect: { x: 4, y: 6, l: 44, h: 62 },
  },
  {
    id: 'agir',
    nom: 'Oser agir',
    badge: 'Pas Cap ? Si !',
    description: 'Grimper, avancer dans le noir, se lancer : on part quand on l’a décidé.',
    rect: { x: 52, y: 6, l: 44, h: 62 },
  },
  {
    id: 'aimer',
    nom: 'Oser s’aimer',
    badge: 'Bien dans mes Pattes',
    description: 'Découvrir ses super-pouvoirs, recevoir des compliments et repartir avec ses fiertés.',
    rect: { x: 4, y: 74, l: 44, h: 48 },
  },
  {
    id: 'rejoindre',
    nom: 'Oser rejoindre',
    badge: 'Équipage',
    description: 'Jouer en équipe, construire ensemble et apprendre à dire non.',
    rect: { x: 52, y: 74, l: 44, h: 48 },
  },
]

export const zoneParId = (id: ZoneId) => zones.find((z) => z.id === id)!

export const NIVEAUX: Niveau[] = ['plus', 'plusplus', 'plusplusplus']

export const LIBELLES_NIVEAU: Record<Niveau, { court: string; long: string }> = {
  plus: { court: '+', long: 'Confiance +' },
  plusplus: { court: '++', long: 'Confiance ++' },
  plusplusplus: { court: '+++', long: 'Confiance +++' },
}

/** Rappel affiché partout où l'on choisit ou voit un cran : on ne se compare pas. */
export const MESSAGE_CRANS = 'Chaque cran vaut autant que les autres : on choisit le sien, sans se comparer. Essayer, c’est déjà gagné.'
