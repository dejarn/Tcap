import { useEffect, useState } from 'react'
import { AlertTriangle, CalendarCheck, CloudSun, Megaphone, Tag, Timer, XOctagon, type LucideIcon } from 'lucide-react'
import type { TypeNotification } from '@commun/types'
import Ecran from '../components/Ecran'
import { Bouton, Carte } from '../components/ui'
import { useNotifier, useStore } from '../store/Store'
import { notificationsJourJ } from '@commun/donnees/notifications'
import { dateCourte, heure } from '../format'

const ICONES: Record<TypeNotification, LucideIcon> = {
  fermeture: XOctagon,
  attente: Timer,
  spectacle: Megaphone,
  meteo: CloudSun,
  promo: Tag,
  reservation: CalendarCheck,
  securite: AlertTriangle,
}

const STYLES_TYPE: Record<TypeNotification, string> = {
  fermeture: 'bg-alerte-clair text-alerte',
  securite: 'bg-alerte-clair text-alerte',
  attente: 'bg-succes-clair text-succes',
  spectacle: 'bg-zone-rejoindre-clair text-zone-rejoindre',
  meteo: 'bg-info-clair text-info',
  promo: 'bg-niveau-plusplus-clair text-niveau-plusplus',
  reservation: 'bg-secondaire-clair text-primaire',
}

export default function Notifications() {
  const { etat, dispatch } = useStore()
  const notifier = useNotifier()
  const [nonLues] = useState(() => new Set(etat.notifications.filter((n) => !n.lue).map((n) => n.id)))

  // Ouvrir le centre marque tout comme lu (on garde la mise en avant pendant la visite de l'écran).
  useEffect(() => {
    dispatch({ type: 'LIRE_NOTIFICATIONS' })
  }, [dispatch])

  return (
    <Ecran titre="Notifications" retour>
      {etat.notifications.map((n) => {
        const Icone = ICONES[n.type]
        return (
          <Carte key={n.id} className={`flex gap-3 p-3 ${nonLues.has(n.id) ? 'border-l-4 border-primaire' : ''}`}>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-bouton ${STYLES_TYPE[n.type]}`}>
              <Icone size={20} aria-hidden />
            </span>
            <div className="flex-1">
              <p className="font-semibold">{n.titre}</p>
              <p className="text-sm">{n.texte}</p>
              <p className="text-xs text-texte-doux">
                {dateCourte(n.date)} · {heure(n.date)}
              </p>
            </div>
          </Carte>
        )
      })}
      <Bouton
        variante="secondaire"
        onClick={() => notifier(notificationsJourJ[Math.floor(Math.random() * notificationsJourJ.length)])}
      >
        Simuler une notification (démo)
      </Bouton>
      <Bouton variante="discret" vers="/compte/preferences">
        Gérer mes notifications
      </Bouton>
    </Ecran>
  )
}
