import type { CategorieLieu, Lieu } from '../types'
import { attractions } from './attractions'

// Lieux du plan autres que les attractions. Les attractions sont ajoutées depuis attractions.ts.
const autres: Lieu[] = [
  { id: 'cantine', nom: 'La Cantine de Paulo', categorie: 'restaurant', zone: 'primaire', plan: { x: 36, y: 100 }, vers: '/restaurants/cantine' },
  { id: 'cafet', nom: 'Le Self du collège', categorie: 'restaurant', zone: 'college', plan: { x: 38, y: 14 }, vers: '/restaurants/self' },
  { id: 'food', nom: 'Le Foodtruck du lycée', categorie: 'restaurant', zone: 'lycee', plan: { x: 86, y: 14 }, vers: '/restaurants/foodtruck' },
  { id: 'boutique', nom: 'La Boutique de Paulo', categorie: 'boutique', plan: { x: 64, y: 126 }, vers: '/boutique' },
  { id: 'kiosque', nom: 'Le Kiosque à souvenirs', categorie: 'boutique', zone: 'college', plan: { x: 40, y: 62 }, vers: '/boutique' },
  { id: 'wc-1', nom: 'Toilettes Primaire', categorie: 'toilettes', zone: 'primaire', plan: { x: 10, y: 112 } },
  { id: 'wc-2', nom: 'Toilettes Collège', categorie: 'toilettes', zone: 'college', plan: { x: 8, y: 38 } },
  { id: 'wc-3', nom: 'Toilettes Lycée', categorie: 'toilettes', zone: 'lycee', plan: { x: 92, y: 62 } },
  { id: 'infirmerie', nom: 'Infirmerie', categorie: 'secours', plan: { x: 50, y: 70 } },
  { id: 'secours-1', nom: 'Point de secours Lycée', categorie: 'secours', zone: 'lycee', plan: { x: 56, y: 40 } },
  { id: 'accueil', nom: 'Accueil et objets trouvés', categorie: 'service', plan: { x: 36, y: 126 }, vers: '/services' },
  { id: 'poussettes', nom: 'Location poussettes et fauteuils', categorie: 'service', plan: { x: 44, y: 130 }, vers: '/services' },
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
