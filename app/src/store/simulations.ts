import { useEffect, useRef, useState } from 'react'
import { attractions } from '@commun/donnees/attractions'
import { notificationsJourJ } from '@commun/donnees/notifications'
import { useNotifier, useStore } from './Store'

/** Temps d'attente « en direct » : variation aléatoire autour de l'attente de base, toutes les 10 s. */
export function useTempsAttente(): Record<string, number> {
  const calculer = () =>
    Object.fromEntries(
      attractions.map((a) => {
        const variation = 0.7 + Math.random() * 0.6
        return [a.id, Math.max(5, Math.round((a.attenteBase * variation) / 5) * 5)]
      }),
    )
  const [temps, setTemps] = useState(calculer)
  useEffect(() => {
    const t = window.setInterval(() => setTemps(calculer()), 10_000)
    return () => window.clearInterval(t)
  }, [])
  return temps
}

const PREFERENCE_PAR_TYPE = { meteo: 'meteo', attente: 'attente', spectacle: 'spectacle', promo: 'promo' } as const

/** Le jour J, pousse les notifications de démo une par une (selon les préférences). */
export function useNotificationsJourJ() {
  const { etat } = useStore()
  const notifier = useNotifier()
  const prefs = useRef(etat.preferences.notifications)
  prefs.current = etat.preferences.notifications
  // Notifications déjà reçues : on ne les rejoue pas après un rechargement de la page.
  const recues = useRef(etat.notifications)
  recues.current = etat.notifications
  const ignorees = useRef(new Set<string>())

  useEffect(() => {
    if (!etat.jourJ) return
    const pousser = () => {
      const n = notificationsJourJ.find(
        (x) => !ignorees.current.has(x.titre) && !recues.current.some((r) => r.titre === x.titre && r.texte === x.texte),
      )
      if (!n) return
      const cle = PREFERENCE_PAR_TYPE[n.type as keyof typeof PREFERENCE_PAR_TYPE]
      if (!cle || prefs.current[cle]) notifier(n)
      else ignorees.current.add(n.titre)
    }
    const premier = window.setTimeout(pousser, 4000)
    const suite = window.setInterval(pousser, 45_000)
    return () => {
      window.clearTimeout(premier)
      window.clearInterval(suite)
    }
  }, [etat.jourJ, notifier])
}

/** Après une réservation de file, simule l'alerte « votre tour approche ». */
export function useAlerteTour() {
  const notifier = useNotifier()
  return (nomAttraction: string) =>
    window.setTimeout(
      () =>
        notifier({
          type: 'reservation',
          titre: 'Votre tour approche',
          texte: `${nomAttraction} : présentez-vous à l’entrée de l’atelier dans 10 min.`,
        }),
      8000,
    )
}
