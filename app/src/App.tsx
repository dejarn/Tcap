import { Navigate, Route, Routes } from 'react-router-dom'
import CadreTelephone from './components/CadreTelephone'
import BarreOnglets from './components/BarreOnglets'
import Accueil from './pages/Accueil'
import Billets from './pages/Billets'
import Achat from './pages/Achat'
import Paiement from './pages/Paiement'
import Confirmation from './pages/Confirmation'
import Visite from './pages/Visite'
import Attraction from './pages/Attraction'
import Oser from './pages/Oser'
import FinVisite from './pages/FinVisite'
import Badges from './pages/Badges'
import Pass from './pages/Pass'
import Ateliers from './pages/Ateliers'
import Profil from './pages/Profil'

// Routes : docs/frontend.md §5. Squelette : vues vides avec placeholders.
export default function App() {
  return (
    <CadreTelephone>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/billets" element={<Billets />} />
        <Route path="/billets/acheter" element={<Achat />} />
        <Route path="/billets/paiement" element={<Paiement />} />
        <Route path="/billets/confirmation" element={<Confirmation />} />
        <Route path="/visite" element={<Visite />} />
        <Route path="/visite/fin" element={<FinVisite />} />
        <Route path="/visite/:attractionId" element={<Attraction />} />
        <Route path="/visite/:attractionId/oser" element={<Oser />} />
        <Route path="/badges" element={<Badges />} />
        <Route path="/pass" element={<Pass />} />
        <Route path="/ateliers" element={<Ateliers />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BarreOnglets />
    </CadreTelephone>
  )
}
