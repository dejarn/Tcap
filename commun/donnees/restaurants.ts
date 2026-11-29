import type { Allergene, Restaurant } from '../types'

export const restaurants: Restaurant[] = [
  {
    id: 'cantine',
    nom: 'La Cantine de Paulo',
    zone: 'primaire',
    type: 'Restaurant familial',
    description: 'Des plats simples et gourmands, des chaises hautes et un coin calme.',
    horaires: '11:30 – 15:00',
    table: true,
    emporter: true,
    menu: [
      {
        categorie: 'Plats',
        plats: [
          { id: 'nuggets', nom: 'Nuggets de poulet et frites', description: 'Avec ketchup', prix: 9.5, allergenes: ['gluten', 'oeuf'] },
          { id: 'pates', nom: 'Pâtes à la tomate', description: 'Parmesan à part', prix: 8, allergenes: ['gluten', 'lait'], vegetarien: true },
          { id: 'poisson', nom: 'Poisson pané et purée', description: 'Purée maison', prix: 10.5, allergenes: ['poisson', 'gluten', 'lait'] },
        ],
      },
      {
        categorie: 'Desserts',
        plats: [
          { id: 'compote', nom: 'Compote de pommes', description: 'Sans sucre ajouté', prix: 2.5, allergenes: [], vegetarien: true },
          { id: 'cookie', nom: 'Cookie Paulo', description: 'Chocolat et noisettes', prix: 3, allergenes: ['gluten', 'lait', 'oeuf', 'fruits-a-coque'], vegetarien: true },
        ],
      },
      {
        categorie: 'Menus',
        plats: [{ id: 'menu-enfant', nom: 'Menu enfant', description: 'Plat, dessert et boisson', prix: 11, allergenes: ['gluten'] }],
      },
    ],
  },
  {
    id: 'self',
    nom: 'Le Self du collège',
    zone: 'college',
    type: 'Self-service',
    description: 'On compose son plateau, on mange vite, on repart grimper.',
    horaires: '11:30 – 16:00',
    table: false,
    emporter: true,
    menu: [
      {
        categorie: 'Plats',
        plats: [
          { id: 'burger', nom: 'Burger du grimpeur', description: 'Bœuf, cheddar, salade', prix: 12, allergenes: ['gluten', 'lait', 'oeuf'] },
          { id: 'veggie', nom: 'Wrap végétarien', description: 'Falafels, crudités, sauce yaourt', prix: 10, allergenes: ['gluten', 'lait', 'celeri'], vegetarien: true },
          { id: 'salade', nom: 'Salade composée', description: 'Poulet, maïs, tomates', prix: 9, allergenes: ['oeuf'] },
        ],
      },
      {
        categorie: 'Boissons',
        plats: [
          { id: 'eau', nom: 'Eau 50 cl', description: '', prix: 2, allergenes: [] },
          { id: 'jus', nom: 'Jus de pomme', description: 'Bio', prix: 3, allergenes: [] },
        ],
      },
    ],
  },
]

export const restaurantParId = (id: string) => restaurants.find((r) => r.id === id)

export const LIBELLES_ALLERGENE: Record<Allergene, string> = {
  gluten: 'Gluten',
  lait: 'Lait',
  oeuf: 'Œuf',
  arachide: 'Arachide',
  'fruits-a-coque': 'Fruits à coque',
  soja: 'Soja',
  poisson: 'Poisson',
  celeri: 'Céleri',
}
