import type { Produit } from '../types'

export const produits: Produit[] = [
  { id: 'peluche', nom: 'Peluche Paulo', description: 'Le capybara tout doux, 30 cm.', prix: 24, categorie: 'Peluches' },
  { id: 'peluche-mini', nom: 'Mini Paulo', description: 'Porte-clés capybara.', prix: 8, categorie: 'Peluches' },
  { id: 'carnet', nom: 'Carnet de défis', description: 'Pour noter ses petits pas à la maison.', prix: 12, categorie: 'Papeterie' },
  { id: 'gourde', nom: 'Gourde J’ai osé', description: 'Inox, 50 cl.', prix: 16, categorie: 'Accessoires' },
  { id: 'tshirt', nom: 'T-shirt Paulo-Land', description: 'Coton bio, du 4 ans au XL.', prix: 19, categorie: 'Vêtements' },
  { id: 'casquette', nom: 'Casquette Paulo', description: 'Taille réglable.', prix: 15, categorie: 'Vêtements' },
]
