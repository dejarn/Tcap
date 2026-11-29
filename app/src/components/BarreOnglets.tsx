import { NavLink } from 'react-router-dom'
import { Home, Ticket, Map, Sparkles, Star, type LucideIcon } from 'lucide-react'

// Barre d'onglets du bas, comme la plupart des apps de parcs (accueil, billets, carte…).
const ONGLETS: { to: string; libelle: string; icone: LucideIcon }[] = [
  { to: '/', libelle: 'Accueil', icone: Home },
  { to: '/billets', libelle: 'Billets', icone: Ticket },
  { to: '/visite', libelle: 'Carte', icone: Map },
  { to: '/badges', libelle: 'Collection', icone: Sparkles },
  { to: '/pass', libelle: 'Offres', icone: Star },
]

const STYLES_ONGLET = {
  actif: 'text-primaire font-semibold',
  inactif: 'text-texte-doux',
}

export default function BarreOnglets() {
  return (
    <nav aria-label="Navigation principale" className="border-t border-ligne bg-surface">
      <ul className="grid grid-cols-5">
        {ONGLETS.map(({ to, libelle, icone: Icone }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex min-h-14 flex-col items-center justify-center gap-1 py-2 text-xs ${
                  isActive ? STYLES_ONGLET.actif : STYLES_ONGLET.inactif
                }`
              }
            >
              <Icone size={22} aria-hidden />
              {libelle}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
