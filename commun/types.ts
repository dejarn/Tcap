// Modèle partagé par le site et l'app (docs/frontend.md §3).

/** Échelle de confiance : un cran ne vaut pas plus qu'un autre. */
export type Niveau = 'plus' | 'plusplus' | 'plusplusplus'

/** Les 4 zones du parc, une par façon d'oser (docs/pitch.md §3). */
export type ZoneId = 'exprimer' | 'agir' | 'aimer' | 'rejoindre'

/** Position sur le plan, en unités du repère de `PLAN` (commun/donnees/zones.ts). */
export interface Point {
  x: number
  y: number
}

export interface Zone {
  id: ZoneId
  /** « Oser s’exprimer », etc. */
  nom: string
  /** Nom du badge de la zone. */
  badge: string
  description: string
  /** Contour de la zone sur le plan (commun/assets/plan-parc.jpg). */
  contour: Point[]
  /** Points de passage depuis l’allée centrale pour y entrer (itinéraire). */
  acces: Point[]
  /** Position du nom de la zone sur le plan. */
  etiquette: Point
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
  /** Sensations globales de l'atelier, sur la même échelle. */
  sensations: Niveau
  restrictions: { ageMin?: number; tailleMin?: number; accompagne?: string }
  duree: string
  plan: Point
  attenteBase: number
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
  /** Les ateliers encadrés se réservent. */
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

/** Entrée famille (docs/pitch.md §6) : un billet enfant (6-10 ans) et un billet parent accompagnateur. */
export type TypeBilletId = 'enfant' | 'parent'

export interface TypeBillet {
  id: TypeBilletId
  nom: string
  detail: string
  prix: number
}

/** Réservations spéciales du site : anniversaires, classes et centres de loisirs. */
export type TypeOffreSpeciale = 'anniversaire' | 'classe'

export interface FormuleSpeciale {
  id: string
  nom: string
  /** Prix par participant. */
  prix: number
  inclus: string[]
}

export interface OffreSpeciale {
  id: TypeOffreSpeciale
  nom: string
  accroche: string
  /** « enfant », « élève » : unité des participants. */
  participant: string
  min: number
  max: number
  /** Heures d'arrivée proposées. */
  creneaux: string[]
  /** Anniversaire payé en ligne ; classe sur demande (devis simulé). */
  reglement: 'en-ligne' | 'demande'
  formules: FormuleSpeciale[]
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

export type TypeReservation = 'creneau' | 'atelier' | 'table' | 'parking' | 'location'

export interface Reservation {
  id: string
  type: TypeReservation
  ref: string
  libelle: string
  heure: string
  detail?: string
}

/**
 * Ce que l'enfant a osé : un cran, un moment en famille, ou « j'ai essayé » (sans cran).
 * Essayer suffit à gagner le badge : rien ne ressemble à un échec.
 */
export type Releve = Niveau | 'famille' | 'essai'

export interface DefiReleve {
  id: string
  membreId: string
  attractionId: string
  niveau: Releve
  date: string
}

export interface Badge {
  id: string
  nom: string
  pose: string
  condition: string
  /** Un badge par zone, gagné en essayant n'importe quel atelier de la zone. */
  zone: ZoneId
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
