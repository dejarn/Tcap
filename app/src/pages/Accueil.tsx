import { Link } from 'react-router-dom'
import { differenceInCalendarDays, format, parseISO } from 'date-fns'
import { CalendarDays, FerrisWheel, Flag, Footprints, LifeBuoy, PartyPopper, Ticket, Timer, Utensils, type LucideIcon } from 'lucide-react'
import { attractions } from '@commun/donnees/attractions'
import { badgeParId } from '@commun/donnees/badges'
import { horaires } from '@commun/donnees/infos'
import { spectacles } from '@commun/donnees/spectacles'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import { EncartPass } from '../components/metier'
import { Bouton, Carte, Couverture, Puces, Section } from '../components/ui'
import { minutesAPied } from '../store/calculs'
import { membreParId, useStore } from '../store/Store'
import { useTempsAttente } from '../store/simulations'
import { jourVisite, pluriel } from '../format'

const RACCOURCIS: { libelle: string; vers: string; icone: LucideIcon }[] = [
  { libelle: 'Attractions', vers: '/attractions', icone: FerrisWheel },
  { libelle: 'Temps d’attente', vers: '/attente', icone: Timer },
  { libelle: 'Programme', vers: '/programme', icone: CalendarDays },
  { libelle: 'Restaurants', vers: '/restaurants', icone: Utensils },
  { libelle: 'Mes billets', vers: '/billets', icone: Ticket },
  { libelle: 'Services', vers: '/services', icone: LifeBuoy },
]

function Raccourcis() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {RACCOURCIS.map(({ libelle, vers, icone: Icone }) => (
        <Link key={vers} to={vers} className="flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-carte bg-surface p-2 text-center text-xs font-bold shadow-carte">
          <span className="flex h-9 w-9 items-center justify-center rounded-pastille bg-secondaire text-primaire">
            <Icone size={20} aria-hidden />
          </span>
          {libelle}
        </Link>
      ))}
    </div>
  )
}

function BadgesRecents() {
  const { etat } = useStore()
  const recents = [...etat.badgesGagnes].reverse().slice(0, 4)
  if (recents.length === 0) return null
  return (
    <Section titre="Derniers badges" action={{ libelle: 'Tous les badges', vers: '/badges' }}>
      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
        {recents.map((b, i) => {
          const badge = badgeParId(b.badgeId)
          return (
            <div key={i} className="flex w-32 shrink-0 flex-col items-center gap-1 rounded-carte bg-surface p-3 text-center shadow-carte">
              <Mascotte pose={badge.pose} taille="s" />
              <span className="text-xs font-semibold">{badge.nom}</span>
              <span className="text-xs text-texte-doux">{membreParId(etat, b.membreId)?.prenom}</span>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

function JourJ() {
  const { etat, dispatch } = useStore()
  const attentes = useTempsAttente()
  const maintenant = format(new Date(), 'HH:mm')
  const prochain =
    spectacles
      .flatMap((s) => s.horaires.map((h) => ({ s, h })))
      .filter(({ h }) => h >= maintenant)
      .sort((a, b) => a.h.localeCompare(b.h))[0] ?? { s: spectacles[0], h: spectacles[0].horaires[0] }
  // Une fois localisé, on propose les attractions les plus proches ; sinon celles où l'on attend le moins.
  const position = etat.position
  const suggestions = [...attractions]
    .sort((a, b) => (position ? minutesAPied(position, a.plan) - minutesAPied(position, b.plan) : attentes[a.id] - attentes[b.id]))
    .slice(0, 3)

  return (
    <>
      <Couverture
        surtitre={`Bonjour ${etat.utilisateur.prenom}`}
        titre="C’est le grand jour !"
        texte={
          <span className="flex items-center gap-2">
            <PartyPopper size={18} aria-hidden className="shrink-0 text-primaire-fonce" />
            Parc ouvert de {horaires.ouverture} à {horaires.fermeture}
          </span>
        }
        pose="encouragement"
      />
      <Section titre="Qui ose aujourd’hui ?">
        <Puces
          libelle="Membre de la famille"
          valeur={etat.membreActif}
          onChange={(id) => dispatch({ type: 'CHOISIR_MEMBRE', id })}
          options={etat.famille.map((m) => ({ id: m.id, libelle: m.prenom }))}
        />
      </Section>
      <Section
        titre={position ? 'À oser près de vous' : 'Peu d’attente maintenant'}
        action={position ? { libelle: 'Toutes', vers: '/attractions' } : { libelle: 'Tout voir', vers: '/attente' }}
      >
        {suggestions.map((a) => (
          <Carte key={a.id} vers={`/attractions/${a.id}`} className="flex items-center justify-between gap-2 p-3">
            <span className="font-medium">{a.nom}</span>
            <span className="flex shrink-0 items-center gap-3 text-sm">
              {position && (
                <span className="flex items-center gap-1">
                  <Footprints size={14} aria-hidden /> {minutesAPied(position, a.plan)} min
                  <span className="sr-only">à pied</span>
                </span>
              )}
              <span className="flex items-center gap-1">
                <Timer size={14} aria-hidden /> {attentes[a.id]} min
                <span className="sr-only">d’attente</span>
              </span>
            </span>
          </Carte>
        ))}
      </Section>
      <Raccourcis />
      <Section titre="Prochain spectacle" action={{ libelle: 'Programme', vers: '/programme' }}>
        <Carte vers="/programme" className="flex items-center gap-3">
          <span className="font-titre text-xl font-semibold text-primaire">{prochain.h}</span>
          <div>
            <p className="font-semibold">{prochain.s.nom}</p>
            <p className="text-sm text-texte-doux">{prochain.s.lieu}</p>
          </div>
        </Carte>
      </Section>
      <BadgesRecents />
      <Bouton vers="/visite/fin" variante="secondaire">
        <Flag size={18} aria-hidden /> Terminer la visite
      </Bouton>
    </>
  )
}

export default function Accueil() {
  const { etat, dispatch } = useStore()
  const billets = etat.billets.filter((b) => b.statut === 'valide' && !b.cadeau)
  const prochaine = billets.map((b) => b.date).sort()[0]
  const jours = prochaine ? differenceInCalendarDays(parseISO(prochaine), new Date()) : null

  return (
    <Ecran titre={`Bonjour ${etat.utilisateur.prenom}`}>
      {etat.jourJ ? (
        <JourJ />
      ) : (
        <>
          <Couverture
            surtitre={`Bonjour ${etat.utilisateur.prenom}`}
            titre="Chacun ose à sa façon."
            texte="Deux zones, trois crans de confiance, et Paulo pour encourager chaque petit pas."
            pose="accueil"
          />

          {prochaine ? (
            <Section surtitre="Ma journée" titre="Prochaine visite" action={{ libelle: 'Mes billets', vers: '/billets' }}>
              <Carte numero={1} etiquette="à très vite !" className="gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-petit bg-secondaire text-primaire">
                    <span className="font-titre text-xl font-semibold">{jours}</span>
                    <span className="text-xs font-bold">{jours && jours > 1 ? 'jours' : 'jour'}</span>
                  </span>
                  <div>
                    <p className="font-semibold first-letter:uppercase">{jourVisite(prochaine)}</p>
                    <p className="text-sm text-texte-doux">{pluriel(billets.filter((b) => b.date === prochaine).length, 'billet')}</p>
                  </div>
                </div>
                <Bouton onClick={() => dispatch({ type: 'PASSER_JOUR_J' })} variante="secondaire">
                  Passer au jour de la visite (démo)
                </Bouton>
              </Carte>
            </Section>
          ) : (
            <Carte numero={1} etiquette="cap ?" titre="Prêts à oser ?" pose="tablette">
              <p className="flex items-center gap-2 text-sm text-texte-doux">
                <Ticket size={18} aria-hidden /> Pas encore de visite prévue
              </p>
              <Bouton vers="/billets/acheter">Réserver mes billets</Bouton>
            </Carte>
          )}

          <Raccourcis />
          {!etat.abonnement && <EncartPass />}
          <BadgesRecents />
        </>
      )}
    </Ecran>
  )
}
