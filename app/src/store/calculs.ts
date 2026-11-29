import { attractions } from '@commun/donnees/attractions'
import { badges } from '@commun/donnees/badges'
import { codesPromo, REMISE_PASS } from '@commun/donnees/tarifs'
import { NIVEAUX } from '@commun/donnees/zones'
import type { ArticlePanier, Attraction, DefiReleve, Niveau } from '@commun/types'
import type { Etat } from './types'

/** Remise des abonnés en boutique et restauration, en %. */
export const REMISE_PASS_BOUTIQUE = 10

export const euros = (n: number) =>
  n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 === 0 ? 0 : 2 })

export const trouverCode = (code: string | null) =>
  code ? codesPromo.find((c) => c.code === code.trim().toUpperCase()) ?? null : null

export interface Totaux {
  sousTotal: number
  remisePass: number
  remisePromo: number
  total: number
}

/** Totaux du panier : Paulo Pass (-20 % billets, -10 % le reste) puis code promo (sur les billets). */
export function calculerPanier(panier: ArticlePanier[], codePromo: string | null, abonne: boolean): Totaux {
  const montant = (a: ArticlePanier) => a.prixUnitaire * a.quantite
  const billets = panier.filter((a) => a.source === 'billets').reduce((s, a) => s + montant(a), 0)
  const autres = panier.filter((a) => a.source !== 'billets').reduce((s, a) => s + montant(a), 0)
  const remisePass = abonne ? (billets * REMISE_PASS) / 100 + (autres * REMISE_PASS_BOUTIQUE) / 100 : 0
  const promo = trouverCode(codePromo)
  const baseBillets = abonne ? billets * (1 - REMISE_PASS / 100) : billets
  const remisePromo = promo ? (baseBillets * promo.remise) / 100 : 0
  const arrondi = (n: number) => Math.round(n * 100) / 100
  return {
    sousTotal: arrondi(billets + autres),
    remisePass: arrondi(remisePass),
    remisePromo: arrondi(remisePromo),
    total: arrondi(billets + autres - remisePass - remisePromo),
  }
}

/** Badges qu'un nouveau défi fait gagner au membre (sans doublon). */
export function badgesObtenus(etat: Etat, defi: Omit<DefiReleve, 'id' | 'date'>): string[] {
  const deja = new Set(etat.badgesGagnes.filter((b) => b.membreId === defi.membreId).map((b) => b.badgeId))
  const gagnes: string[] = []
  const badgeAttraction = badges.find((b) => b.attractionId === defi.attractionId)
  if (badgeAttraction && !deja.has(badgeAttraction.id)) gagnes.push(badgeAttraction.id)

  if (defi.niveau !== 'famille' && !deja.has('b-cran')) {
    const rang = (n: Niveau) => NIVEAUX.indexOf(n)
    const avant = etat.defis.filter(
      (d) => d.membreId === defi.membreId && d.attractionId === defi.attractionId && d.niveau !== 'famille',
    )
    if (avant.some((d) => rang(d.niveau as Niveau) < rang(defi.niveau as Niveau))) gagnes.push('b-cran')
  }
  return gagnes
}

/** Coupe-file restants : illimité avec un billet VIP, 3 par visite avec le Pass. */
export function coupeFileRestants(etat: Etat): number | 'illimite' {
  if (etat.billets.some((b) => b.type === 'vip' && b.statut === 'valide')) return 'illimite'
  if (!etat.abonnement) return 0
  return Math.max(0, 3 - etat.reservations.filter((r) => r.type === 'coupe-file').length)
}

/** Durée de marche estimée entre deux points du plan (1 unité ≈ 8 m, 70 m/min). */
export const minutesAPied = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  Math.max(1, Math.round((Math.hypot(a.x - b.x, a.y - b.y) * 8) / 70))

/**
 * Attraction « lue » par le scan simulé : celle vers laquelle la carte guide la famille,
 * sinon la plus proche de la position, sinon la première du parc.
 */
export function attractionScannee(etat: Etat): Attraction {
  const guidee = attractions.find((a) => a.id === etat.destination)
  if (guidee) return guidee
  const position = etat.position
  if (!position) return attractions[0]
  const distance = (a: Attraction) => Math.hypot(a.plan.x - position.x, a.plan.y - position.y)
  return attractions.reduce((proche, a) => (distance(a) < distance(proche) ? a : proche))
}
