import { attractionParId, attractions } from '@commun/donnees/attractions'
import { badgeDeZone } from '@commun/donnees/badges'
import { codesPromo } from '@commun/donnees/tarifs'
import type { ArticlePanier, Attraction, DefiReleve } from '@commun/types'
import type { Etat } from './types'

export const euros = (n: number) =>
  n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 === 0 ? 0 : 2 })

export const trouverCode = (code: string | null) =>
  code ? codesPromo.find((c) => c.code === code.trim().toUpperCase()) ?? null : null

export interface Totaux {
  sousTotal: number
  remisePromo: number
  total: number
}

/** Totaux du panier : le code promo s'applique aux billets. */
export function calculerPanier(panier: ArticlePanier[], codePromo: string | null): Totaux {
  const montant = (a: ArticlePanier) => a.prixUnitaire * a.quantite
  const billets = panier.filter((a) => a.source === 'billets').reduce((s, a) => s + montant(a), 0)
  const autres = panier.filter((a) => a.source !== 'billets').reduce((s, a) => s + montant(a), 0)
  const promo = trouverCode(codePromo)
  const remisePromo = promo ? (billets * promo.remise) / 100 : 0
  const arrondi = (n: number) => Math.round(n * 100) / 100
  return {
    sousTotal: arrondi(billets + autres),
    remisePromo: arrondi(remisePromo),
    total: arrondi(billets + autres - remisePromo),
  }
}

/**
 * Badges qu'un nouveau défi fait gagner au membre (sans doublon) : le badge de la zone de l'atelier,
 * dès le premier essai, quel que soit le cran (docs/pitch.md §3).
 */
export function badgesObtenus(etat: Etat, defi: Omit<DefiReleve, 'id' | 'date'>): string[] {
  const attraction = attractionParId(defi.attractionId)
  if (!attraction) return []
  const badge = badgeDeZone(attraction.zone)
  const deja = etat.badgesGagnes.some((b) => b.membreId === defi.membreId && b.badgeId === badge.id)
  return deja ? [] : [badge.id]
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
