import type { Niveau, Zone, ZoneId } from '../types'

/** Repère du plan schématique (unités arbitraires, portrait). */
export const PLAN = { largeur: 100, hauteur: 140, entree: { x: 50, y: 133 } }

export const zones: Zone[] = [
  {
    id: 'primaire',
    nom: 'Zone Primaire',
    ages: '4 à 10 ans',
    description: 'Des premiers pas en douceur : ponts, tunnels et radeaux à vivre en famille.',
    rect: { x: 4, y: 74, l: 92, h: 50 },
  },
  {
    id: 'college',
    nom: 'Zone Collège',
    ages: '11 à 14 ans',
    description: 'Monter sur scène, grimper, se lancer : on choisit son cran et on ose.',
    rect: { x: 4, y: 6, l: 45, h: 62 },
  },
  {
    id: 'lycee',
    nom: 'Zone Lycée',
    ages: '15 à 18 ans',
    description: 'Prendre la parole, mener une équipe, lâcher prise en hauteur.',
    rect: { x: 51, y: 6, l: 45, h: 62 },
  },
]

export const zoneParId = (id: ZoneId) => zones.find((z) => z.id === id)!

export const NIVEAUX: Niveau[] = ['plus', 'plusplus', 'plusplusplus']

export const LIBELLES_NIVEAU: Record<Niveau, { court: string; long: string }> = {
  plus: { court: '+', long: 'Confiance +' },
  plusplus: { court: '++', long: 'Confiance ++' },
  plusplusplus: { court: '+++', long: 'Confiance +++' },
}
