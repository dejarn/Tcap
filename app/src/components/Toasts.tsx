import { Bell, X } from 'lucide-react'
import { useToasts } from '../store/Store'

/** Simule les notifications push : bandeaux en haut du téléphone. */
export default function Toasts() {
  const { toasts, fermer } = useToasts()
  return (
    <div aria-live="polite" className="pointer-events-none absolute inset-x-0 top-2 z-40 flex flex-col gap-2 px-3">
      {toasts.map((t) => (
        <div key={t.id} role="status" className="pointer-events-auto flex items-start gap-3 rounded-carte bg-primaire p-3 text-surface shadow-telephone">
          <Bell size={18} aria-hidden className="mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-semibold">{t.titre}</p>
            {t.texte && <p className="text-sm">{t.texte}</p>}
          </div>
          <button type="button" onClick={() => fermer(t.id)} aria-label="Fermer la notification" className="-m-2 flex h-11 w-11 shrink-0 items-center justify-center">
            <X size={18} aria-hidden />
          </button>
        </div>
      ))}
    </div>
  )
}
