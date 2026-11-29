import type { CodePromo, OffreSpeciale, TypeBillet } from '../types'

// Prix du pitch deck (docs/pitch.md §6), hypothèses de maquette.
// Entrée famille à la journée : le parc s'adresse aux enfants de 6 à 10 ans, les parents les accompagnent.
export const typesBillet: TypeBillet[] = [
  { id: 'enfant', nom: 'Entrée enfant', detail: 'De 6 à 10 ans, valable toute la journée', prix: 15 },
  { id: 'parent', nom: 'Entrée parent', detail: 'Accompagnateur, pour encourager', prix: 7 },
]

export const BILLET_ENFANT = typesBillet[0]
export const BILLET_PARENT = typesBillet[1]

export const typeBilletParId = (id: string) => typesBillet.find((t) => t.id === id)!

export const codesPromo: CodePromo[] = [
  { code: 'CAPY10', libelle: '10 % de bienvenue', remise: 10 },
  { code: 'FAMILLE', libelle: '15 % famille nombreuse', remise: 15 },
]

export const CONDITIONS_ANNULATION = [
  'Annulation gratuite jusqu’à 48 h avant la visite : remboursement intégral.',
  'Entre 48 h et 24 h avant : remboursement de 50 %.',
  'Moins de 24 h avant : billet non remboursable, mais échangeable une fois.',
]

/** Taux de remboursement selon le nombre d'heures avant la visite. */
export const tauxRemboursement = (heuresAvant: number) => (heuresAvant >= 48 ? 1 : heuresAvant >= 24 ? 0.5 : 0)

/**
 * Réservations spéciales (site, `/reserver?offre=…`) : anniversaires dès 28 € par enfant,
 * classes et centres de loisirs de 10 à 45 € par élève (docs/pitch.md §6).
 */
export const offresSpeciales: OffreSpeciale[] = [
  {
    id: 'anniversaire',
    nom: 'Anniversaire',
    accroche: 'Fêter son anniversaire en osant, entouré de ses copains.',
    participant: 'enfant',
    min: 6,
    max: 15,
    creneaux: ['10:30', '14:00', '15:30'],
    reglement: 'en-ligne',
    formules: [
      {
        id: 'anniv-capy',
        nom: 'Anniversaire Capy',
        prix: 28,
        inclus: ['Entrée à la journée', 'Un atelier animé rien que pour le groupe', 'Goûter et gâteau', 'Cartes d’invitation à imprimer'],
      },
      {
        id: 'anniv-grand-cap',
        nom: 'Anniversaire Grand Cap',
        prix: 35,
        inclus: ['Tout l’Anniversaire Capy', 'Passage sur la Scène du Capybara pour le héros du jour', 'Un Bocal des Fiertés pour chaque invité'],
      },
    ],
  },
  {
    id: 'classe',
    nom: 'Classes et centres de loisirs',
    accroche: 'Une sortie scolaire ou de centre de loisirs autour de la confiance en soi.',
    participant: 'élève',
    min: 10,
    max: 60,
    creneaux: ['09:30', '13:30'],
    reglement: 'demande',
    formules: [
      { id: 'classe-libre', nom: 'Visite libre', prix: 10, inclus: ['Accès aux 4 zones, encadrement par les accompagnateurs du groupe', 'Créneau réservé'] },
      { id: 'classe-demi', nom: 'Demi-journée animée', prix: 25, inclus: ['Deux ateliers animés par nos équipes', 'Livret pédagogique pour l’enseignant'] },
      { id: 'classe-journee', nom: 'Journée complète', prix: 45, inclus: ['Quatre ateliers animés, un par zone', 'Pique-nique encadré', 'Livret pédagogique et badges pour chaque élève'] },
    ],
  },
]

export const offreParId = (id: string) => offresSpeciales.find((o) => o.id === id)
