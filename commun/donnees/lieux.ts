import type { CategorieLieu, Lieu } from '../types'
import { attractions } from './attractions'

// Lieux du plan autres que les attractions. Les attractions sont ajoutées depuis attractions.ts.
const autres: Lieu[] = [
  { id: 'cantine', nom: 'La Cantine de Capy', categorie: 'restaurant', zone: 'rejoindre', plan: { x: 90, y: 57 }, vers: '/restaurants/cantine' },
  { id: 'snack', nom: 'Le Snack des Audacieux', categorie: 'restaurant', zone: 'agir', plan: { x: 81, y: 11 }, vers: '/restaurants/snack' },
  { id: 'boutique', nom: 'La Boutique de Capy', categorie: 'boutique', plan: { x: 75, y: 58 }, vers: '/boutique' },
  { id: 'kiosque', nom: 'Le Kiosque à souvenirs', categorie: 'boutique', zone: 'exprimer', plan: { x: 33, y: 23 }, vers: '/boutique' },
  { id: 'wc-1', nom: 'Toilettes', categorie: 'toilettes', plan: { x: 58, y: 30 } },
  { id: 'infirmerie', nom: 'Infirmerie', categorie: 'secours', plan: { x: 50, y: 41 } },
  { id: 'accueil', nom: 'Accueil et objets trouvés', categorie: 'service', plan: { x: 58, y: 59 }, vers: '/services' },
  { id: 'poussettes', nom: 'Vestiaire et poussettes', categorie: 'service', plan: { x: 66, y: 60 }, vers: '/services' },
  { id: 'parking', nom: 'Parking visiteurs', categorie: 'service', plan: { x: 76, y: 67.5 }, vers: '/services' },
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
