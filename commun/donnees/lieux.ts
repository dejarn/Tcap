import type { CategorieLieu, Lieu } from '../types'
import { attractions } from './attractions'

// Lieux du plan autres que les attractions. Les attractions sont ajoutées depuis attractions.ts.
const autres: Lieu[] = [
  { id: 'cantine', nom: 'La Cantine de Capy', categorie: 'restaurant', plan: { x: 22, y: 130 }, vers: '/restaurants/cantine' },
  { id: 'snack', nom: 'Le Snack des Audacieux', categorie: 'restaurant', zone: 'agir', plan: { x: 90, y: 62 }, vers: '/restaurants/snack' },
  { id: 'boutique', nom: 'La Boutique de Capy', categorie: 'boutique', plan: { x: 64, y: 128 }, vers: '/boutique' },
  { id: 'kiosque', nom: 'Le Kiosque à souvenirs', categorie: 'boutique', zone: 'exprimer', plan: { x: 40, y: 62 }, vers: '/boutique' },
  { id: 'wc-1', nom: 'Toilettes (Oser s’aimer)', categorie: 'toilettes', zone: 'aimer', plan: { x: 40, y: 116 } },
  { id: 'wc-2', nom: 'Toilettes (Oser s’exprimer)', categorie: 'toilettes', zone: 'exprimer', plan: { x: 8, y: 38 } },
  { id: 'infirmerie', nom: 'Infirmerie', categorie: 'secours', plan: { x: 50, y: 70 } },
  { id: 'accueil', nom: 'Accueil et objets trouvés', categorie: 'service', plan: { x: 36, y: 128 }, vers: '/services' },
  { id: 'poussettes', nom: 'Vestiaire et poussettes', categorie: 'service', plan: { x: 44, y: 136 }, vers: '/services' },
  { id: 'parking', nom: 'Parking visiteurs', categorie: 'service', plan: { x: 84, y: 134 }, vers: '/services' },
]

export const lieux: Lieu[] = [
  ...attractions.map<Lieu>((a) => ({
    id: a.id,
    nom: a.nom,
    categorie: 'attraction',
    zone: a.zone,
    plan: a.plan,
    vers: `/attractions/${a.id}`,
  })),
  ...autres,
]

export const LIBELLES_CATEGORIE: Record<CategorieLieu, string> = {
  attraction: 'Attractions',
  restaurant: 'Restaurants',
  boutique: 'Boutiques',
  toilettes: 'Toilettes',
  secours: 'Secours',
  service: 'Services',
}
