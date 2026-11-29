import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, MapPin, Route, Sparkles, Star, Wand2, Zap } from 'lucide-react'
import { attractions } from '@commun/donnees/attractions'
import { spectacles } from '@commun/donnees/spectacles'
import { PLAN } from '@commun/donnees/zones'
import type { Spectacle, TypeSpectacle } from '@commun/types'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import { Bouton, Carte, Pastille, Puces, Section } from '../components/ui'
import { minutesAPied } from '../store/calculs'
import { useStore, useToasts } from '../store/Store'
import { useTempsAttente } from '../store/simulations'

type Filtre = TypeSpectacle | 'tout'

const LIBELLES_TYPE: Record<TypeSpectacle, string> = { spectacle: 'Spectacles', animation: 'Animations', atelier: 'Ateliers' }

/** Séances du jour, triées par heure. */
const seances = spectacles
  .flatMap((s) => s.horaires.map((h) => ({ spectacle: s, heure: h, cle: `${s.id}|${h}` })))
  .sort((a, b) => a.heure.localeCompare(b.heure))

function BoutonFavori({ cle, nom }: { cle: string; nom: string }) {
  const { etat, dispatch } = useStore()
  const actif = etat.favoris.includes(cle)
  return (
    <button
      type="button"
      aria-pressed={actif}
      aria-label={actif ? `Retirer ${nom} des favoris` : `Ajouter ${nom} aux favoris`}
      onClick={() => dispatch({ type: 'BASCULER_FAVORI', cle })}
      className="flex h-11 w-11 shrink-0 items-center justify-center"
    >
      <Star size={22} aria-hidden className={actif ? 'fill-niveau-plusplus text-niveau-plusplus' : 'text-texte-doux'} />
    </button>
  )
}

function BoutonAtelier({ spectacle, heure }: { spectacle: Spectacle; heure: string }) {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const deja = etat.reservations.some((r) => r.type === 'atelier' && r.ref === spectacle.id && r.heure === heure)
  const ouvert = etat.abonnement !== null || etat.jourJ
  if (deja) return <Pastille ton="succes">Réservé</Pastille>
  return (
    <div className="flex flex-col items-start gap-1">
      <Bouton
        pleineLargeur={false}
        variante="secondaire"
        desactive={!ouvert}
        onClick={() => {
          dispatch({ type: 'RESERVER', reservation: { type: 'atelier', ref: spectacle.id, libelle: spectacle.nom, heure, detail: spectacle.lieu } })
          afficher('Atelier réservé', `${spectacle.nom} à ${heure}, ${spectacle.lieu}.`)
        }}
      >
        Réserver
      </Bouton>
      {etat.abonnement ? (
        <span className="flex items-center gap-1 text-xs text-succes">
          <Zap size={12} aria-hidden /> Accès prioritaire
        </span>
      ) : (
        !etat.jourJ && (
          <span className="text-xs text-texte-doux">
            Ouvert à tous le jour J. <Link to="/pass" className="underline">En priorité avec le Pass</Link>
          </span>
        )
      )}
    </div>
  )
}

export function Programme() {
  const { etat } = useStore()
  const [filtre, setFiltre] = useState<Filtre>('tout')
  const liste = seances.filter((s) => filtre === 'tout' || s.spectacle.type === filtre)

  return (
    <Ecran titre="Programme du jour" pied={<Bouton vers="/programme/planning" variante="secondaire"><CalendarCheck size={18} aria-hidden /> Mon planning ({etat.favoris.length + etat.reservations.length})</Bouton>}>
      <Puces<Filtre>
        libelle="Type"
        valeur={filtre}
        onChange={setFiltre}
        options={[{ id: 'tout', libelle: 'Tout' }, ...(Object.keys(LIBELLES_TYPE) as TypeSpectacle[]).map((t) => ({ id: t, libelle: LIBELLES_TYPE[t] }))]}
      />
      <ol className="flex flex-col gap-2">
        {liste.map(({ spectacle: s, heure, cle }) => (
          <li key={cle}>
            <Carte className="flex gap-3 p-3">
              <span className="w-12 shrink-0 font-titre text-lg font-semibold text-primaire">{heure}</span>
              <div className="flex flex-1 flex-col gap-1">
                <span className="font-semibold">{s.nom}</span>
                <span className="text-sm text-texte-doux">{s.description}</span>
                <span className="flex items-center gap-1 text-xs text-texte-doux">
                  <MapPin size={12} aria-hidden /> {s.lieu} · {s.duree} min
                </span>
                {s.type === 'atelier' && <BoutonAtelier spectacle={s} heure={heure} />}
              </div>
              <BoutonFavori cle={cle} nom={s.nom} />
            </Carte>
          </li>
        ))}
      </ol>
    </Ecran>
  )
}

export function Planning() {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const attentes = useTempsAttente()
  const [parcours, setParcours] = useState<string[] | null>(null)

  const elements = [
    ...seances.filter((s) => etat.favoris.includes(s.cle)).map((s) => ({ cle: s.cle, heure: s.heure, titre: s.spectacle.nom, detail: s.spectacle.lieu, type: 'Favori' })),
    ...etat.reservations.map((r) => ({ cle: r.id, heure: /^\d\d:\d\d$/.test(r.heure) ? r.heure : '—', titre: r.libelle, detail: r.detail ?? r.heure, type: 'Réservé' })),
  ].sort((a, b) => a.heure.localeCompare(b.heure))

  const suggestions = spectacles.filter(
    (s) => s.interets.some((i) => etat.preferences.interets.includes(i)) && !etat.favoris.some((f) => f.startsWith(`${s.id}|`)),
  )

  /** Parcours conseillé : attractions adaptées aux âges de la famille, au plus proche, en évitant l'attente. */
  const optimiser = () => {
    const ages = etat.famille.filter((m) => m.age).map((m) => m.age!)
    const candidates = attractions.filter((a) => ages.some((age) => !a.restrictions.ageMin || age >= a.restrictions.ageMin) && attentes[a.id] <= 30)
    const ordre: string[] = []
    let ici = etat.position ?? PLAN.entree
    const reste = [...candidates]
    while (reste.length) {
      reste.sort((a, b) => minutesAPied(ici, a.plan) + attentes[a.id] / 3 - (minutesAPied(ici, b.plan) + attentes[b.id] / 3))
      const suivante = reste.shift()!
      ordre.push(suivante.id)
      ici = suivante.plan
    }
    setParcours(ordre)
    afficher('Parcours optimisé', `${ordre.length} attractions dans l’ordre le plus court, en évitant les grosses files.`)
  }

  return (
    <Ecran titre="Mon planning" retour>
      {elements.length === 0 ? (
        <div className="flex flex-col items-center gap-2 text-center">
          <Mascotte pose="calendrier" taille="m" />
          <p className="text-sm text-texte-doux">Ajoutez des spectacles en favoris (étoile) ou réservez un atelier pour composer votre journée.</p>
        </div>
      ) : (
        <ol className="relative flex flex-col gap-3 border-l-2 border-ligne pl-4">
          {elements.map((e) => (
            <li key={e.cle} className="relative">
              <span className="absolute -left-6 top-1.5 h-3 w-3 rounded-pastille bg-primaire" aria-hidden />
              <p className="text-sm font-bold">{e.heure}</p>
              <p className="font-semibold">{e.titre}</p>
              <p className="text-sm text-texte-doux">
                {e.type} · {e.detail}
              </p>
            </li>
          ))}
        </ol>
      )}

      <Bouton onClick={optimiser}>
        <Wand2 size={18} aria-hidden /> Optimiser mon parcours
      </Bouton>

      {parcours && (
        <Section titre="Parcours conseillé">
          <Carte className="flex flex-col gap-2">
            {parcours.map((id, i) => {
              const a = attractions.find((x) => x.id === id)!
              return (
                <Link key={id} to={`/attractions/${id}`} className="flex min-h-11 items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-pastille bg-primaire text-sm font-bold text-blanc">{i + 1}</span>
                  <span className="flex-1">{a.nom}</span>
                  <span className="text-sm text-texte-doux">{attentes[id]} min</span>
                </Link>
              )
            })}
            <p className="flex items-center gap-1 text-xs text-texte-doux">
              <Route size={12} aria-hidden /> Calculé selon les âges de la famille, la distance et l’attente actuelle.
            </p>
          </Carte>
        </Section>
      )}

      {suggestions.length > 0 && (
        <Section titre="Suggestions pour vous" action={{ libelle: 'Mes centres d’intérêt', vers: '/compte/preferences' }}>
          {suggestions.slice(0, 3).map((s) => (
            <Carte key={s.id} className="flex items-center gap-3 p-3">
              <Sparkles size={20} aria-hidden className="shrink-0 text-primaire" />
              <div className="flex-1">
                <p className="font-semibold">{s.nom}</p>
                <p className="text-sm text-texte-doux">
                  {s.horaires.join(', ')} · {s.lieu}
                </p>
              </div>
              <Bouton
                pleineLargeur={false}
                variante="secondaire"
                onClick={() => {
                  dispatch({ type: 'BASCULER_FAVORI', cle: `${s.id}|${s.horaires[0]}` })
                  afficher('Ajouté au planning', `${s.nom} à ${s.horaires[0]}. Rappel 15 min avant.`)
                }}
              >
                Ajouter
              </Bouton>
            </Carte>
          ))}
        </Section>
      )}
    </Ecran>
  )
}
