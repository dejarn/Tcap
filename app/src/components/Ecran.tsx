import type { ReactNode } from 'react'
import EnTete from './EnTete'

interface Props {
  titre: string
  retour?: boolean
  children: ReactNode
}

// Gabarit commun : en-tête + contenu défilant (la barre d'onglets est dans App).
export default function Ecran({ titre, retour, children }: Props) {
  return (
    <>
      <EnTete titre={titre} retour={retour} />
      <main className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-4 p-4">{children}</div>
      </main>
    </>
  )
}
