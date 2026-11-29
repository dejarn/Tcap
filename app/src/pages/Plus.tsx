import { useNavigate } from 'react-router-dom'
import {
  Award,
  Bell,
  CreditCard,
  FerrisWheel,
  Flag,
  History,
  Info,
  LifeBuoy,
  RotateCcw,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Ticket,
  Timer,
  User,
  Users,
  Utensils,
  Zap,
} from 'lucide-react'
import Ecran from '../components/Ecran'
import { Carte, LigneLien, Section } from '../components/ui'
import { useStore, useToasts } from '../store/Store'

const ic = (Icone: typeof User) => <Icone size={20} aria-hidden />

export default function Plus() {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const naviguer = useNavigate()
  const panier = etat.panier.reduce((s, a) => s + a.quantite, 0)

  return (
    <Ecran titre="Plus">
      <Section titre="Ma visite">
        <Carte className="flex flex-col divide-y divide-ligne py-1">
          <LigneLien icone={ic(Ticket)} titre="Mes billets" detail="QR code pour l’entrée, billets cadeaux" vers="/billets" />
          <LigneLien icone={ic(Award)} titre="Badges de courage" vers="/badges" />
          <LigneLien icone={ic(Zap)} titre="Paulo Pass" detail={etat.abonnement ? 'Abonné' : 'Coupe-file, remises, ateliers'} vers="/pass" />
          <LigneLien icone={ic(Timer)} titre="Temps d’attente" vers="/attente" />
          <LigneLien icone={ic(Flag)} titre="Fin de visite" detail="Le récap de la journée" vers="/visite/fin" />
          <LigneLien icone={ic(ShoppingCart)} titre="Panier" detail={panier ? `${panier} article${panier > 1 ? 's' : ''}` : 'Vide'} vers="/panier" />
        </Carte>
      </Section>
      <Section titre="Le parc">
        <Carte className="flex flex-col divide-y divide-ligne py-1">
          <LigneLien icone={ic(Info)} titre="Présentation et horaires" vers="/parc" />
          <LigneLien icone={ic(FerrisWheel)} titre="Attractions" vers="/attractions" />
          <LigneLien icone={ic(Utensils)} titre="Restaurants" vers="/restaurants" />
          <LigneLien icone={ic(ShoppingBag)} titre="Boutique" vers="/boutique" />
          <LigneLien icone={ic(LifeBuoy)} titre="Services et aide" detail="Parking, accès, FAQ, contact" vers="/services" />
        </Carte>
      </Section>
      <Section titre="Mon compte">
        <Carte className="flex flex-col divide-y divide-ligne py-1">
          <LigneLien icone={ic(User)} titre="Profil" detail={`${etat.utilisateur.prenom} ${etat.utilisateur.nom}`} vers="/compte/profil" />
          <LigneLien icone={ic(Users)} titre="Famille et groupe" detail={etat.famille.map((m) => m.prenom).join(', ')} vers="/compte/famille" />
          <LigneLien icone={ic(Settings)} titre="Préférences" vers="/compte/preferences" />
          <LigneLien icone={ic(Bell)} titre="Notifications" vers="/notifications" />
          <LigneLien icone={ic(CreditCard)} titre="Moyens de paiement" vers="/compte/paiement" />
          <LigneLien icone={ic(History)} titre="Historique" detail="Visites et achats" vers="/compte/historique" />
        </Carte>
      </Section>
      <Section titre="Démo">
        <Carte className="py-1">
          <LigneLien
            icone={ic(RotateCcw)}
            titre="Réinitialiser la démo"
            detail="Famille Guérin, sans billet ni abonnement"
            onClick={() => {
              dispatch({ type: 'REINITIALISER_DEMO' })
              afficher('Démo réinitialisée')
              naviguer('/')
            }}
          />
        </Carte>
      </Section>
      <p className="text-center text-xs text-texte-doux">Maquette Tcap’Club · données fictives</p>
    </Ecran>
  )
}
