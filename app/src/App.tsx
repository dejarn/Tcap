import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import CadreTelephone from './components/CadreTelephone'
import BarreOnglets from './components/BarreOnglets'
import Toasts from './components/Toasts'
import Accueil from './pages/Accueil'
import Achat from './pages/Achat'
import Attente from './pages/Attente'
import { Badges, FinVisite } from './pages/Badges'
import { Billets, DetailBillet } from './pages/Billets'
import CarteParc from './pages/Carte'
import { Famille, Historique, MoyensPaiement, Preferences, Profil } from './pages/Compte'
import Connexion from './pages/Connexion'
import { Attractions, FicheAttraction, Parc } from './pages/Decouverte'
import Notifications from './pages/Notifications'
import Oser from './pages/Oser'
import { Confirmation, Paiement, Panier } from './pages/Paiement'
import Pass from './pages/Pass'
import Plus from './pages/Plus'
import { Planning, Programme } from './pages/Programme'
import { Boutique, FicheRestaurant, Restaurants } from './pages/Restauration'
import Scanner from './pages/Scanner'
import Services from './pages/Services'
import { useStore } from './store/Store'
import { useNotificationsJourJ } from './store/simulations'

const PUBLIQUES = ['/connexion', '/inscription']

// Routes : docs/frontend.md §5.
export default function App() {
  const { etat } = useStore()
  const { pathname } = useLocation()
  useNotificationsJourJ()

  const publique = PUBLIQUES.includes(pathname)
  if (!etat.connecte && !publique) return <Navigate to="/connexion" replace />

  return (
    <CadreTelephone>
      <Toasts />
      <Routes>
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Connexion inscription />} />
        <Route path="/" element={<Accueil />} />
        <Route path="/plus" element={<Plus />} />
        <Route path="/compte/profil" element={<Profil />} />
        <Route path="/compte/preferences" element={<Preferences />} />
        <Route path="/compte/famille" element={<Famille />} />
        <Route path="/compte/paiement" element={<MoyensPaiement />} />
        <Route path="/compte/historique" element={<Historique />} />
        <Route path="/billets" element={<Billets />} />
        <Route path="/billets/acheter" element={<Achat />} />
        <Route path="/billets/:billetId" element={<DetailBillet />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/paiement" element={<Paiement />} />
        <Route path="/paiement/confirmation" element={<Confirmation />} />
        <Route path="/parc" element={<Parc />} />
        <Route path="/attractions" element={<Attractions />} />
        <Route path="/attractions/:attractionId" element={<FicheAttraction />} />
        <Route path="/attractions/:attractionId/oser" element={<Oser />} />
        <Route path="/oser" element={<Scanner />} />
        <Route path="/carte" element={<CarteParc />} />
        <Route path="/attente" element={<Attente />} />
        <Route path="/programme" element={<Programme />} />
        <Route path="/programme/planning" element={<Planning />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/restaurants/:restaurantId" element={<FicheRestaurant />} />
        <Route path="/boutique" element={<Boutique />} />
        <Route path="/services" element={<Services />} />
        <Route path="/badges" element={<Badges />} />
        <Route path="/pass" element={<Pass />} />
        <Route path="/visite/fin" element={<FinVisite />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!publique && <BarreOnglets />}
    </CadreTelephone>
  )
}
