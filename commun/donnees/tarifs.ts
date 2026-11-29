import type { CodePromo, TypeBillet } from '../types'

// Prix hypothétiques (docs/vision.md §5).
export const typesBillet: TypeBillet[] = [
  { id: 'adulte', nom: 'Adulte', detail: '15 ans et plus', prix: 32 },
  { id: 'enfant', nom: 'Enfant', detail: '4 à 14 ans', prix: 26 },
  { id: 'gratuit', nom: 'Moins de 4 ans', detail: 'Gratuit, accompagné', prix: 0 },
  { id: 'groupe', nom: 'Groupe', detail: 'Par personne, à partir de 10', prix: 22 },
  { id: 'vip', nom: 'VIP coupe-file', detail: 'Adulte ou enfant, coupe-file illimité', prix: 49, coupeFile: true },
]

export const typeBilletParId = (id: string) => typesBillet.find((t) => t.id === id)!

export const codesPromo: CodePromo[] = [
  { code: 'PAULO10', libelle: '10 % de bienvenue', remise: 10 },
  { code: 'FAMILLE', libelle: '15 % famille nombreuse', remise: 15 },
]

/** Remise appliquée aux billets avec le Paulo Pass, en %. */
export const REMISE_PASS = 20

export const CONDITIONS_ANNULATION = [
  'Annulation gratuite jusqu’à 48 h avant la visite : remboursement intégral.',
  'Entre 48 h et 24 h avant : remboursement de 50 %.',
  'Moins de 24 h avant : billet non remboursable, mais échangeable une fois.',
]

/** Taux de remboursement selon le nombre d'heures avant la visite. */
export const tauxRemboursement = (heuresAvant: number) => (heuresAvant >= 48 ? 1 : heuresAvant >= 24 ? 0.5 : 0)
