import { createContext, useCallback, useContext, useEffect, useReducer, useRef, useState, type ReactNode } from 'react'
import type { Notification } from '@commun/types'
import { etatInitial, reducer } from './reducer'
import type { Action, Etat } from './types'

// Store de l'app : Context + reducer persisté (CLAUDE.md). Changer la clé si la forme de l'état change.
const CLE = 'tcap-v6'

function charger(): Etat {
  try {
    const brut = localStorage.getItem(CLE)
    if (brut) return { ...etatInitial(), ...JSON.parse(brut) }
  } catch {
    // état illisible : on repart de l'état de démo
  }
  return etatInitial()
}

const ContexteStore = createContext<{ etat: Etat; dispatch: (a: Action) => void } | null>(null)

export interface Toast {
  id: number
  titre: string
  texte?: string
}
const ContexteToast = createContext<{ toasts: Toast[]; afficher: (titre: string, texte?: string) => void; fermer: (id: number) => void } | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [etat, dispatch] = useReducer(reducer, undefined, charger)
  const [toasts, setToasts] = useState<Toast[]>([])
  const prochainId = useRef(0)

  useEffect(() => {
    localStorage.setItem(CLE, JSON.stringify(etat))
  }, [etat])

  const fermer = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const afficher = useCallback(
    (titre: string, texte?: string) => {
      const id = prochainId.current++
      setToasts((t) => [...t.slice(-2), { id, titre, texte }])
      window.setTimeout(() => fermer(id), 4500)
    },
    [fermer],
  )

  return (
    <ContexteStore.Provider value={{ etat, dispatch }}>
      <ContexteToast.Provider value={{ toasts, afficher, fermer }}>{children}</ContexteToast.Provider>
    </ContexteStore.Provider>
  )
}

export function useStore() {
  const ctx = useContext(ContexteStore)
  if (!ctx) throw new Error('useStore hors de StoreProvider')
  return ctx
}

export function useToasts() {
  const ctx = useContext(ContexteToast)
  if (!ctx) throw new Error('useToasts hors de StoreProvider')
  return ctx
}

/** Simule une notification push : ajoutée au centre de notifications et affichée en toast. */
export function useNotifier() {
  const { dispatch } = useStore()
  const { afficher } = useToasts()
  return useCallback(
    (notification: Omit<Notification, 'id' | 'date' | 'lue'>) => {
      dispatch({ type: 'POUSSER_NOTIFICATION', notification })
      afficher(notification.titre, notification.texte)
    },
    [dispatch, afficher],
  )
}

export const membreParId = (etat: Etat, id: string) => etat.famille.find((m) => m.id === id)

/** Les défis et les badges sont pour les enfants (6-10 ans) : les parents accompagnent et encouragent. */
export const enfantsDe = (etat: Etat) => etat.famille.filter((m) => m.role === 'enfant')

/** L'enfant actif, ou le premier enfant de la famille. */
export const enfantActif = (etat: Etat) => {
  const enfants = enfantsDe(etat)
  return enfants.find((m) => m.id === etat.membreActif) ?? enfants[0]
}
