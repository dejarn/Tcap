import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Bell, ChevronLeft, UserCircle } from 'lucide-react'
import { Logo } from '@commun/composants/Marque'
import { useStore } from '../store/Store'

interface Props {
  titre: string
  retour?: boolean
}

// En-tête blanc comme celui du site : logo Tcap’Club sur l'accueil (le titre reste lu par les lecteurs d'écran),
// titre de l'écran ailleurs, avec un bouton retour sur les écrans de détail.
export default function EnTete({ titre, retour = false }: Props) {
  const naviguer = useNavigate()
  const { pathname } = useLocation()
  const { etat } = useStore()
  const nonLues = etat.notifications.filter((n) => !n.lue).length
  const accueil = pathname === '/' && !retour
  return (
    <header className="flex min-h-14 shrink-0 items-center gap-1 border-b border-ligne bg-blanc px-2">
      {retour ? (
        <button
          type="button"
          onClick={() => naviguer(-1)}
          aria-label="Retour"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-pastille text-primaire"
        >
          <ChevronLeft size={24} aria-hidden />
        </button>
      ) : (
        <span className="w-2" />
      )}
      {accueil && <Logo taille="xs" />}
      <h1 className={accueil ? 'sr-only' : 'flex-1 truncate text-lg'}>{titre}</h1>
      {accueil && <span className="flex-1" />}
      <Link
        to="/notifications"
        aria-label={nonLues ? `Notifications, ${nonLues} non lues` : 'Notifications'}
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-pastille text-primaire"
      >
        <Bell size={22} aria-hidden />
        {nonLues > 0 && (
          <span aria-hidden className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-pastille bg-alerte px-1 text-xs font-bold text-blanc">
            {nonLues}
          </span>
        )}
      </Link>
      <Link to="/compte/profil" aria-label="Profil" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-pastille text-primaire">
        <UserCircle size={24} aria-hidden />
      </Link>
    </header>
  )
}
