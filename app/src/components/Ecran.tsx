import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import EnTete from './EnTete'

interface Props {
  titre: string
  retour?: boolean
  /** Barre d'action fixée en bas de l'écran (au-dessus des onglets). */
  pied?: ReactNode
  children: ReactNode
}

// Gabarit commun : en-tête + contenu défilant (+ action fixée). La barre d'onglets est dans App.
export default function Ecran({ titre, retour, pied, children }: Props) {
  const zone = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  useEffect(() => {
    zone.current?.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <EnTete titre={titre} retour={retour} />
      <main ref={zone} className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="flex flex-col gap-5 p-4">{children}</div>
      </main>
      {pied && <div className="shrink-0 border-t border-ligne bg-surface p-3">{pied}</div>}
    </>
  )
}
