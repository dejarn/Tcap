import type { Niveau, Zone, ZoneId } from '../types'

/** Repère du plan (commun/assets/plan-parc.jpg, 1000 × 710 px) : 1 unité = 10 px. */
export const PLAN = { largeur: 100, hauteur: 71, entree: { x: 50, y: 66 } }

// Les 4 zones du parc, une par façon d'oser, chacune avec son badge (docs/pitch.md §3).
// Pensées pour les 6-10 ans : les restrictions éventuelles sont portées par chaque atelier.
export const zones: Zone[] = [
  {
    id: 'exprimer',
    nom: 'Oser s’exprimer',
    badge: 'Grande Voix',
    description: 'Prendre la parole, sur scène ou au micro, devant un public qui applaudit à chaque fois.',
    contour: [{ x: 2, y: 15 }, { x: 20.7, y: 4.8 }, { x: 32.5, y: 4.5 }, { x: 32.8, y: 1.8 }, { x: 40, y: 2.2 }, { x: 40, y: 29.5 }, { x: 13.2, y: 37.8 }, { x: 1.8, y: 20.5 }],
    acces: [{ x: 54, y: 28 }, { x: 41.7, y: 28 }, { x: 41.7, y: 20 }],
    etiquette: { x: 5, y: 21 },
  },
  {
    id: 'agir',
    nom: 'Oser agir',
    badge: 'Pas Cap ? Si !',
    description: 'Grimper, avancer dans le noir, se lancer : on part quand on l’a décidé.',
    contour: [{ x: 43.3, y: 2.3 }, { x: 97.8, y: 2.3 }, { x: 97.8, y: 25 }, { x: 43.5, y: 26 }],
    acces: [{ x: 54, y: 28 }, { x: 54, y: 23 }],
    etiquette: { x: 66, y: 6 },
  },
  {
    id: 'aimer',
    nom: 'Oser s’aimer',
    badge: 'Bien dans mes Pattes',
    description: 'Découvrir ses super-pouvoirs, recevoir des compliments et repartir avec ses fiertés.',
    contour: [{ x: 14.2, y: 39.5 }, { x: 35, y: 33.5 }, { x: 35, y: 43 }, { x: 45.8, y: 63.8 }, { x: 36.7, y: 63.8 }, { x: 30.2, y: 67 }],
    acces: [{ x: 54, y: 50 }, { x: 40, y: 50 }],
    etiquette: { x: 19, y: 46.5 },
  },
  {
    id: 'rejoindre',
    nom: 'Oser rejoindre',
    badge: 'Équipage',
    description: 'Jouer en équipe et construire ensemble.',
    contour: [{ x: 63.5, y: 25.5 }, { x: 97.8, y: 25 }, { x: 97.3, y: 64 }, { x: 82.5, y: 64 }, { x: 82.5, y: 51.7 }, { x: 64, y: 50.7 }],
    acces: [{ x: 54, y: 40 }, { x: 65, y: 40 }],
    etiquette: { x: 66, y: 29.5 },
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
