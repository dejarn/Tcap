import { NavLink } from 'react-router-dom'
import { CalendarDays, Home, Map, Menu, ScanLine, type LucideIcon } from 'lucide-react'

// Onglets du bas (docs/frontend.md §5). « J'ai osé ! », au centre, ouvre le scan du QR code
// en sortie d'attraction : c'est l'action principale de la visite. Les billets sont sur l'accueil et dans « Plus ».
const ONGLETS: { to: string; libelle: string; icone: LucideIcon; central?: boolean }[] = [
  { to: '/', libelle: 'Accueil', icone: Home },
  { to: '/carte', libelle: 'Carte', icone: Map },
  { to: '/oser', libelle: 'J’ai osé !', icone: ScanLine, central: true },
  { to: '/programme', libelle: 'Programme', icone: CalendarDays },
  { to: '/plus', libelle: 'Plus', icone: Menu },
]

const STYLES_ONGLET = {
  actif: 'bg-secondaire text-primaire font-bold',
  inactif: 'text-texte-doux font-semibold',
}

const STYLES_CENTRAL = {
  actif: 'bg-primaire-fonce text-blanc',
  inactif: 'bg-primaire text-blanc',
}

export default function BarreOnglets() {
  return (
    <nav aria-label="Navigation principale" className="shrink-0 border-t border-ligne bg-blanc px-2 py-1">
      <ul className="grid grid-cols-5">
        {ONGLETS.map(({ to, libelle, icone: Icone, central }) => (
          <li key={to}>
            {central ? (
              <NavLink to={to} className="flex min-h-14 flex-col items-center justify-end gap-0.5 py-1 text-xs font-bold text-primaire">
                {({ isActive }) => (
                  <>
                    <span
                      className={`-mt-6 flex h-14 w-14 items-center justify-center rounded-pastille shadow-carte ring-4 ring-blanc ${
                        isActive ? STYLES_CENTRAL.actif : STYLES_CENTRAL.inactif
                      }`}
                    >
                      <Icone size={26} aria-hidden />
                    </span>
                    {libelle}
                  </>
                )}
              </NavLink>
            ) : (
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
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
