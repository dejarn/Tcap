import type { ReactNode } from 'react'

// Sur mobile : plein écran. Sur desktop : cadre de téléphone centré pour la démo (docs/frontend.md §1).
export default function CadreTelephone({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen sm:flex sm:items-center sm:justify-center sm:bg-primaire-clair sm:py-4">
      <div className="relative flex h-screen w-full flex-col overflow-hidden bg-fond sm:h-telephone sm:w-telephone sm:rounded-telephone sm:border-8 sm:border-primaire sm:shadow-telephone">
        {children}
      </div>
    </div>
  )
}
