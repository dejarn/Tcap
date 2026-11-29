import type {
  ArticlePanier,
  BadgeGagne,
  Billet,
  Commande,
  DefiReleve,
  Formule,
  Membre,
  Niveau,
  Notification,
  Point,
  Reservation,
} from '@commun/types'

export interface MoyenPaiement {
  id: string
  libelle: string
  fin: string
  expire: string
}

export interface Preferences {
  notifications: { attente: boolean; spectacle: boolean; promo: boolean; meteo: boolean }
  interets: string[]
  accessibilite: boolean
}

export interface Utilisateur {
  prenom: string
  nom: string
  email: string
  telephone: string
  ville: string
}

export interface Etat {
  connecte: boolean
  utilisateur: Utilisateur
  famille: Membre[]
  membreActif: string
  preferences: Preferences
  moyensPaiement: MoyenPaiement[]
  billets: Billet[]
  commandes: Commande[]
  panier: ArticlePanier[]
  codePromo: string | null
  abonnement: { formule: Formule['id']; depuis: string } | null
  defis: DefiReleve[]
  badgesGagnes: BadgeGagne[]
  reservations: Reservation[]
  /** Clés `spectacleId|HH:mm`. */
  favoris: string[]
  notifications: Notification[]
  jourJ: boolean
  position: Point | null
  /** Lieu vers lequel la carte guide la famille : le scan simulé reconnaît cette attraction. */
  destination: string | null
}

export type Action =
  | { type: 'CONNEXION' }
  | { type: 'DECONNEXION' }
  | { type: 'MAJ_PROFIL'; utilisateur: Utilisateur }
  | { type: 'MAJ_PREFERENCES'; preferences: Preferences }
  | { type: 'AJOUTER_MEMBRE'; membre: Omit<Membre, 'id'> }
  | { type: 'RETIRER_MEMBRE'; id: string }
  | { type: 'AJOUTER_MOYEN_PAIEMENT' }
  | { type: 'AJOUTER_AU_PANIER'; articles: Omit<ArticlePanier, 'id'>[] }
  | { type: 'CHANGER_QUANTITE'; id: string; quantite: number }
  | { type: 'VIDER_PANIER' }
  | { type: 'APPLIQUER_CODE'; code: string | null }
  | { type: 'PAYER'; commandeId: string }
  | { type: 'ANNULER_BILLET'; id: string; taux: number }
  | { type: 'SOUSCRIRE_PASS'; formule: Formule['id'] }
  | { type: 'RESILIER_PASS' }
  | { type: 'RESERVER'; reservation: Omit<Reservation, 'id'> }
  | { type: 'ANNULER_RESERVATION'; id: string }
  | { type: 'RELEVER_DEFI'; membreId: string; attractionId: string; niveau: Niveau | 'famille' }
  | { type: 'CHOISIR_MEMBRE'; id: string }
  | { type: 'BASCULER_FAVORI'; cle: string }
  | { type: 'POUSSER_NOTIFICATION'; notification: Omit<Notification, 'id' | 'date' | 'lue'> }
  | { type: 'LIRE_NOTIFICATIONS' }
  | { type: 'PASSER_JOUR_J' }
  | { type: 'LOCALISER' }
  | { type: 'GUIDER'; lieuId: string | null }
  | { type: 'REINITIALISER_DEMO' }
