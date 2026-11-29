import type { Commande, Membre } from '../types'
import { ilYA } from './dates'

export const utilisateurDemo = {
  prenom: 'Aurélie',
  nom: 'Guérin',
  email: 'aurelie.guerin@exemple.fr',
  telephone: '06 00 00 00 00',
  ville: 'Orvault',
}

export const familleDemo: Membre[] = [
  { id: 'aurelie', prenom: 'Aurélie', role: 'parent' },
  { id: 'lou', prenom: 'Lou', age: 7, role: 'enfant' },
  { id: 'sacha', prenom: 'Sacha', age: 9, role: 'enfant' },
]

/** Visites passées fictives (historique). */
export const visitesPassees = [
  { date: ilYA(64), membres: 3, defis: 4, souvenir: 'Lou a osé le Parcours dans le noir, avec une lampe.' },
  { date: ilYA(180), membres: 2, defis: 2, souvenir: 'Première visite de Sacha.' },
]

export const commandesPassees: Commande[] = [
  {
    id: 'cmd-ancienne',
    date: ilYA(70),
    libelle: 'Billets : 3 entrées',
    total: 37,
    remise: 0,
    articles: [
      { libelle: 'Entrée enfant', quantite: 2, prix: 15 },
      { libelle: 'Entrée parent', quantite: 1, prix: 7 },
    ],
    statut: 'payee',
  },
]

export const moyensPaiementDemo = [{ id: 'mp-1', libelle: 'Carte de démo', fin: '4242', expire: '12/28' }]
