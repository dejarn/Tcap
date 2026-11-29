import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, UserCircle } from 'lucide-react'

interface Props {
  titre: string
  retour?: boolean
}

export default function EnTete({ titre, retour = false }: Props) {
  const naviguer = useNavigate()
  return (
    <header className="flex min-h-14 items-center gap-2 border-b border-ligne bg-surface px-2">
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
      <h1 className="flex-1 truncate font-titre text-lg font-semibold">{titre}</h1>
      <Link
        to="/profil"
        aria-label="Profil"
        className="flex h-11 w-11 items-center justify-center rounded-bouton text-texte-doux"
      >
        <UserCircle size={26} aria-hidden />
      </Link>
    </header>
  )
}
