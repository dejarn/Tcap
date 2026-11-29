import { commandesPassees, familleDemo, moyensPaiementDemo, utilisateurDemo } from '@commun/donnees/famille'
import { notificationsDemo } from '@commun/donnees/notifications'
import { PLAN } from '@commun/donnees/zones'
import type { Billet, Commande } from '@commun/types'
import { badgesObtenus, calculerPanier } from './calculs'
import type { Action, Etat } from './types'

let compteur = 0
export const nouvelId = (prefixe: string) => `${prefixe}-${Date.now().toString(36)}-${(compteur++).toString(36)}`

export const etatInitial = (): Etat => ({
  connecte: true,
  utilisateur: { ...utilisateurDemo },
  famille: familleDemo,
  membreActif: 'lou',
  preferences: {
    notifications: { attente: true, spectacle: true, promo: true, meteo: true },
    interets: ['scene', 'famille'],
    accessibilite: false,
  },
  moyensPaiement: moyensPaiementDemo,
  billets: [],
  commandes: commandesPassees,
  panier: [],
  codePromo: null,
  abonnement: null,
  defis: [],
  badgesGagnes: [],
  reservations: [],
  favoris: [],
  notifications: notificationsDemo,
  jourJ: false,
  position: null,
  destination: null,
})

export function reducer(etat: Etat, action: Action): Etat {
  const maintenant = new Date().toISOString()
  switch (action.type) {
    case 'CONNEXION':
      return { ...etat, connecte: true }
    case 'DECONNEXION':
      return { ...etat, connecte: false }
    case 'MAJ_PROFIL':
      return { ...etat, utilisateur: action.utilisateur }
    case 'MAJ_PREFERENCES':
      return { ...etat, preferences: action.preferences }
    case 'AJOUTER_MEMBRE':
      return { ...etat, famille: [...etat.famille, { ...action.membre, id: nouvelId('membre') }] }
    case 'RETIRER_MEMBRE':
      return {
        ...etat,
        famille: etat.famille.filter((m) => m.id !== action.id),
        membreActif: etat.membreActif === action.id ? etat.famille[0].id : etat.membreActif,
      }
    case 'AJOUTER_MOYEN_PAIEMENT':
      return {
        ...etat,
        moyensPaiement: [
          ...etat.moyensPaiement,
          { id: nouvelId('mp'), libelle: 'Carte de démo', fin: String(1000 + etat.moyensPaiement.length * 1111).slice(-4), expire: '06/29' },
        ],
      }
    case 'AJOUTER_AU_PANIER': {
      // Un nouvel achat de billets remplace les billets déjà dans le panier ; le reste se cumule.
      let panier = action.articles.some((a) => a.source === 'billets')
        ? etat.panier.filter((a) => a.source !== 'billets')
        : etat.panier
      for (const article of action.articles) {
        const existant = panier.find((a) => a.source !== 'billets' && a.libelle === article.libelle)
        panier = existant
          ? panier.map((a) => (a === existant ? { ...a, quantite: a.quantite + article.quantite } : a))
          : [...panier, { ...article, id: nouvelId('art') }]
      }
      return { ...etat, panier }
    }
    case 'CHANGER_QUANTITE':
      return {
        ...etat,
        panier: etat.panier
          .map((a) => (a.id === action.id ? { ...a, quantite: action.quantite } : a))
          .filter((a) => a.quantite > 0),
      }
    case 'VIDER_PANIER':
      return { ...etat, panier: [], codePromo: null }
    case 'APPLIQUER_CODE':
      return { ...etat, codePromo: action.code }
    case 'PAYER': {
      if (etat.panier.length === 0) return etat
      const totaux = calculerPanier(etat.panier, etat.codePromo, etat.abonnement !== null)
      const billets: Billet[] = etat.panier.flatMap((a) =>
        a.billet
          ? a.billet.titulaires.map((titulaire) => ({
              id: nouvelId('billet'),
              type: a.billet!.type,
              titulaire,
              date: a.billet!.date,
              prix: a.prixUnitaire,
              cadeau: a.billet!.cadeau,
              statut: 'valide' as const,
              commandeId: action.commandeId,
            }))
          : [],
      )
      const sources = new Set(etat.panier.map((a) => a.source))
      const libelle =
        sources.size > 1
          ? 'Commande groupée'
          : sources.has('billets')
            ? `Billets : ${billets.length} billet${billets.length > 1 ? 's' : ''}`
            : sources.has('restaurant')
              ? 'Repas à emporter'
              : sources.has('boutique')
                ? 'Boutique'
                : 'Services'
      const commande: Commande = {
        id: action.commandeId,
        date: maintenant,
        libelle,
        total: totaux.total,
        remise: totaux.remisePass + totaux.remisePromo,
        articles: etat.panier.map((a) => ({ libelle: a.libelle, quantite: a.quantite, prix: a.prixUnitaire })),
        statut: 'payee',
      }
      const reservations = etat.panier
        .filter((a) => a.source === 'service')
        .map((a) => ({
          id: nouvelId('resa'),
          type: (a.libelle.startsWith('Parking') ? 'parking' : 'location') as 'parking' | 'location',
          ref: a.id,
          libelle: a.libelle,
          heure: 'Jour de la visite',
          detail: a.detail,
        }))
      return {
        ...etat,
        billets: [...etat.billets, ...billets],
        commandes: [commande, ...etat.commandes],
        reservations: [...etat.reservations, ...reservations],
        panier: [],
        codePromo: null,
      }
    }
    case 'ANNULER_BILLET': {
      const billet = etat.billets.find((b) => b.id === action.id)
      if (!billet) return etat
      return {
        ...etat,
        billets: etat.billets.map((b) => (b.id === action.id ? { ...b, statut: 'annule' } : b)),
        commandes: etat.commandes.map((c) =>
          c.id === billet.commandeId && action.taux > 0 ? { ...c, statut: 'partiellement remboursee' } : c,
        ),
      }
    }
    case 'SOUSCRIRE_PASS':
      return { ...etat, abonnement: { formule: action.formule, depuis: maintenant } }
    case 'RESILIER_PASS':
      return { ...etat, abonnement: null }
    case 'RESERVER':
      return { ...etat, reservations: [...etat.reservations, { ...action.reservation, id: nouvelId('resa') }] }
    case 'ANNULER_RESERVATION':
      return { ...etat, reservations: etat.reservations.filter((r) => r.id !== action.id) }
    case 'RELEVER_DEFI': {
      const { membreId, attractionId, niveau } = action
      const gagnes = badgesObtenus(etat, { membreId, attractionId, niveau })
      return {
        ...etat,
        defis: [...etat.defis, { id: nouvelId('defi'), membreId, attractionId, niveau, date: maintenant }],
        badgesGagnes: [...etat.badgesGagnes, ...gagnes.map((badgeId) => ({ badgeId, membreId, date: maintenant }))],
      }
    }
    case 'CHOISIR_MEMBRE':
      return { ...etat, membreActif: action.id }
    case 'BASCULER_FAVORI':
      return {
        ...etat,
        favoris: etat.favoris.includes(action.cle)
          ? etat.favoris.filter((f) => f !== action.cle)
          : [...etat.favoris, action.cle],
      }
    case 'POUSSER_NOTIFICATION':
      return {
        ...etat,
        notifications: [{ ...action.notification, id: nouvelId('notif'), date: maintenant, lue: false }, ...etat.notifications],
      }
    case 'LIRE_NOTIFICATIONS':
      return { ...etat, notifications: etat.notifications.map((n) => ({ ...n, lue: true })) }
    case 'PASSER_JOUR_J':
      return { ...etat, jourJ: true }
    case 'LOCALISER':
      return { ...etat, position: { x: PLAN.entree.x, y: PLAN.entree.y - 8 } }
    case 'GUIDER':
      return { ...etat, destination: action.lieuId }
    case 'REINITIALISER_DEMO':
      return etatInitial()
  }
}
