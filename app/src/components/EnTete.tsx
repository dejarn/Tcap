import { Link, useNavigate } from 'react-router-dom'
import { Bell, ChevronLeft, UserCircle } from 'lucide-react'
import { useStore } from '../store/Store'

interface Props {
  titre: string
  retour?: boolean
}

export default function EnTete({ titre, retour = false }: Props) {
  const naviguer = useNavigate()
  const { etat } = useStore()
  const nonLues = etat.notifications.filter((n) => !n.lue).length
  return (
    <header className="flex min-h-14 shrink-0 items-center gap-1 border-b border-ligne bg-surface px-2">
      {retour ? (
        <button
          type="button"
          onClick={() => naviguer(-1)}
          aria-label="Retour"
          className="flex h-11 w-11 items-center justify-center rounded-bouton text-texte"
        >
          <ChevronLeft size={24} aria-hidden />
        </button>
      ) : (
        <span className="w-2" />
      )}
      <h1 className="flex-1 truncate font-titre text-xl font-black tracking-tight">{titre}</h1>
      <Link
        to="/notifications"
        aria-label={nonLues ? `Notifications, ${nonLues} non lues` : 'Notifications'}
        className="relative flex h-11 w-11 items-center justify-center rounded-bouton text-texte-doux"
      >
        <Bell size={22} aria-hidden />
        {nonLues > 0 && (
          <span aria-hidden className="absolute right-1.5 top-1.5 flex h-5 min-w-5 items-center justify-center rounded-pastille bg-alerte px-1 text-xs font-bold text-surface">
            {nonLues}
          </span>
        )}
      </Link>
      <Link to="/compte/profil" aria-label="Profil" className="flex h-11 w-11 items-center justify-center rounded-bouton text-texte-doux">
        <UserCircle size={24} aria-hidden />
      </Link>
    </header>
  )
}
