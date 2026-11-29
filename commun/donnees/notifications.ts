import type { Notification } from '../types'
import { ilYA } from './dates'

export const notificationsDemo: Notification[] = [
  {
    id: 'n-promo',
    type: 'promo',
    titre: 'Offre d’automne',
    texte: '-15 % sur les billets famille avec le code FAMILLE jusqu’à la fin du mois.',
    date: ilYA(1),
    lue: false,
  },
  {
    id: 'n-bienvenue',
    type: 'reservation',
    titre: 'Bienvenue dans l’app !',
    texte: 'Retrouvez vos billets, le plan du parc et les défis de la famille.',
    date: ilYA(3),
    lue: true,
  },
]

/** Notifications poussées pendant le jour J de la démo (toasts). */
export const notificationsJourJ: Omit<Notification, 'id' | 'date' | 'lue'>[] = [
  { type: 'meteo', titre: 'Météo', texte: 'Il pleut dehors, mais tout le parc est couvert : bonne journée au sec !' },
  { type: 'fermeture', titre: 'Fermeture temporaire', texte: 'Le Défi de la Tyrolienne est fermé 30 min pour maintenance.' },
  { type: 'attente', titre: 'Peu d’attente', texte: 'Le Studio Radio : 5 min d’attente en ce moment.' },
  { type: 'spectacle', titre: 'Bientôt', texte: 'La Parade de Capy commence dans 15 min, allée centrale.' },
  { type: 'securite', titre: 'Consigne de sécurité', texte: 'En cas d’alarme, suivez les animateurs vers les sorties indiquées sur la carte.' },
]
