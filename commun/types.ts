// Modèle partagé par le site et l'app (docs/frontend.md §3).

/** Échelle de confiance : un cran ne vaut pas plus qu'un autre. */
export type Niveau = 'plus' | 'plusplus' | 'plusplusplus'
export type ZoneId = 'primaire' | 'college' | 'lycee'

/** Position sur le plan, en unités du repère de `PLAN` (commun/donnees/zones.ts). */
export interface Point {
  x: number
  y: number
}

export interface Zone {
  id: ZoneId
  nom: string
  ages: string
  description: string
  rect: { x: number; y: number; l: number; h: number }
}

export interface Avis {
  auteur: string
  note: 1 | 2 | 3 | 4 | 5
  texte: string
  ilYaJours: number
}

export interface Attraction {
  id: string
  nom: string
  zone: ZoneId
  accroche: string
  description: string
  /** Défi proposé à chaque cran (vide pour un moment en famille seul). */
  defis: Partial<Record<Niveau, string>>
  momentFamille?: string
  /** Sensations globales de l'attraction, sur la même échelle. */
  sensations: Niveau
  restrictions: { ageMin?: number; tailleMin?: number; accompagne?: string }
  duree: string
  plan: Point
  attenteBase: number
  coupeFile: boolean
  avis: Avis[]
  /** Pose de la mascotte affichée sur la fiche (docs/design.md §3). */
  pose: string
}

export type CategorieLieu = 'attraction' | 'restaurant' | 'boutique' | 'toilettes' | 'secours' | 'service'

export interface Lieu {
  id: string
  nom: string
  categorie: CategorieLieu
  zone?: ZoneId
  plan: Point
  /** Lien vers la fiche, si elle existe. */
  vers?: string
}

export type TypeSpectacle = 'spectacle' | 'animation' | 'atelier'

export interface Spectacle {
  id: string
  nom: string
  type: TypeSpectacle
  description: string
  lieu: string
  zone?: ZoneId
  /** Heures de la journée, au format HH:mm. */
  horaires: string[]
  duree: number
  /** Les ateliers se réservent ; accès prioritaire pour les abonnés. */
  places?: number
  interets: string[]
}

export type Allergene = 'gluten' | 'lait' | 'oeuf' | 'arachide' | 'fruits-a-coque' | 'soja' | 'poisson' | 'celeri'

export interface Plat {
  id: string
  nom: string
  description: string
  prix: number
  allergenes: Allergene[]
  vegetarien?: boolean
}

export interface Restaurant {
  id: string
  nom: string
  zone?: ZoneId
  type: string
  description: string
  horaires: string
  table: boolean
  emporter: boolean
  menu: { categorie: string; plats: Plat[] }[]
}

export interface Produit {
  id: string
  nom: string
  description: string
  prix: number
  categorie: string
}

export type TypeBilletId = 'adulte' | 'enfant' | 'gratuit' | 'groupe' | 'vip'

export interface TypeBillet {
  id: TypeBilletId
  nom: string
  detail: string
  prix: number
  /** Le billet VIP inclut le coupe-file. */
  coupeFile?: boolean
}

export interface CodePromo {
  code: string
  libelle: string
  remise: number // en %
}

export interface Membre {
  id: string
  prenom: string
  age?: number
  role: 'parent' | 'enfant'
}

export interface Billet {
  id: string
  type: TypeBilletId
  titulaire: string
  date: string // ISO
  prix: number
  cadeau?: { pour: string; message: string }
  statut: 'valide' | 'annule'
  commandeId: string
}

export type SourcePanier = 'billets' | 'restaurant' | 'boutique' | 'service'

export interface ArticlePanier {
  id: string
  source: SourcePanier
  libelle: string
  detail?: string
  prixUnitaire: number
  quantite: number
  /** Données propres aux billets, pour les créer au paiement. */
  billet?: { type: TypeBilletId; date: string; titulaires: string[]; cadeau?: { pour: string; message: string } }
}

export interface Commande {
  id: string
  date: string
  libelle: string
  total: number
  remise: number
  articles: { libelle: string; quantite: number; prix: number }[]
  statut: 'payee' | 'remboursee' | 'partiellement remboursee'
}

export type TypeReservation = 'coupe-file' | 'creneau' | 'atelier' | 'table' | 'parking' | 'location'

export interface Reservation {
  id: string
  type: TypeReservation
  ref: string
  libelle: string
  heure: string
  detail?: string
}

export interface DefiReleve {
  id: string
  membreId: string
  attractionId: string
  niveau: Niveau | 'famille'
  date: string
}

export interface Badge {
  id: string
  nom: string
  pose: string
  condition: string
  attractionId?: string
  type: 'attraction' | 'cran' | 'famille'
}

export interface BadgeGagne {
  badgeId: string
  membreId: string
  date: string
}

export type TypeNotification = 'fermeture' | 'attente' | 'spectacle' | 'meteo' | 'promo' | 'reservation' | 'securite'

export interface Notification {
  id: string
  type: TypeNotification
  titre: string
  texte: string
  date: string
  lue: boolean
}

export interface Formule {
  id: 'mensuel' | 'annuel'
  nom: string
  prix: number
  periode: string
  detail: string
}
