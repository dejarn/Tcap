import { NavLink } from 'react-router-dom'
import { CalendarDays, Home, Map, Menu, Ticket, type LucideIcon } from 'lucide-react'

// Onglets du bas (docs/frontend.md §5).
const ONGLETS: { to: string; libelle: string; icone: LucideIcon }[] = [
  { to: '/', libelle: 'Accueil', icone: Home },
  { to: '/carte', libelle: 'Carte', icone: Map },
  { to: '/billets', libelle: 'Billets', icone: Ticket },
  { to: '/programme', libelle: 'Programme', icone: CalendarDays },
  { to: '/plus', libelle: 'Plus', icone: Menu },
]

const STYLES_ONGLET = {
  actif: 'bg-secondaire text-primaire font-bold',
  inactif: 'text-texte-doux font-semibold',
}

export default function BarreOnglets() {
  return (
    <nav aria-label="Navigation principale" className="shrink-0 border-t border-ligne bg-blanc px-2 py-1">
      <ul className="grid grid-cols-5">
        {ONGLETS.map(({ to, libelle, icone: Icone }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-carte py-1.5 text-xs ${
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
