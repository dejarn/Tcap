import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarClock, Sparkles, Zap } from 'lucide-react'
import { attractions } from '@commun/donnees/attractions'
import { zones } from '@commun/donnees/zones'
import type { Attraction, ZoneId } from '@commun/types'
import Ecran from '../components/Ecran'
import { NiveauBadge, ZoneBadge } from '../components/Niveau'
import { Bouton, Carte, Modale, Pastille, Puces, Section } from '../components/ui'
import { coupeFileRestants } from '../store/calculs'
import { useStore, useToasts } from '../store/Store'
import { useAlerteTour, useTempsAttente } from '../store/simulations'

type Tri = 'attente' | 'nom'
type FiltreZone = ZoneId | 'toutes'

const CRENEAUX = ['11:00', '11:30', '13:30', '14:00', '15:30', '16:30']

const STYLES_ATTENTE = {
  court: 'bg-succes-clair text-succes',
  moyen: 'bg-niveau-plusplus-clair text-niveau-plusplus',
  long: 'bg-alerte-clair text-alerte',
}
const niveauAttente = (min: number) => (min <= 15 ? 'court' : min <= 30 ? 'moyen' : 'long')

export default function Attente() {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const alerteTour = useAlerteTour()
  const attentes = useTempsAttente()
  const [tri, setTri] = useState<Tri>('attente')
  const [zone, setZone] = useState<FiltreZone>('toutes')
  const [choix, setChoix] = useState<Attraction | null>(null)
  const restants = coupeFileRestants(etat)

  const liste = attractions
    .filter((a) => zone === 'toutes' || a.zone === zone)
    .sort((a, b) => (tri === 'attente' ? attentes[a.id] - attentes[b.id] : a.nom.localeCompare(b.nom)))
  const suggestions = [...attractions].sort((a, b) => attentes[a.id] - attentes[b.id]).slice(0, 3)

  const reserver = (a: Attraction, type: 'coupe-file' | 'creneau', heure: string) => {
    dispatch({
      type: 'RESERVER',
      reservation: { type, ref: a.id, libelle: `${type === 'coupe-file' ? 'Coupe-file' : 'Créneau'} · ${a.nom}`, heure },
    })
    afficher(type === 'coupe-file' ? 'Coupe-file réservé' : 'Créneau réservé', `${a.nom} à ${heure}. On vous prévient quand votre tour approche.`)
    alerteTour(a.nom)
    setChoix(null)
  }

  return (
    <Ecran titre="Temps d’attente" retour>
      <p className="flex items-center gap-2 text-sm text-texte-doux">
        <span className="h-2 w-2 animate-pulse rounded-pastille bg-succes" aria-hidden />
        Mis à jour en direct
      </p>

      <Section titre="Peu d’attente en ce moment">
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
          {suggestions.map((a) => (
            <Link key={a.id} to={`/attractions/${a.id}`} className="flex w-40 shrink-0 flex-col gap-1 rounded-carte bg-surface p-3 shadow-carte">
              <Sparkles size={18} aria-hidden className="text-succes" />
              <span className="text-sm font-semibold">{a.nom}</span>
              <span className="text-sm">{attentes[a.id]} min</span>
            </Link>
          ))}
        </div>
      </Section>

      <Puces<FiltreZone>
        libelle="Zone"
        valeur={zone}
        onChange={setZone}
        options={[{ id: 'toutes', libelle: 'Toutes' }, ...zones.map((z) => ({ id: z.id, libelle: z.nom }))]}
      />
      <Puces<Tri>
        libelle="Trier par"
        valeur={tri}
        onChange={setTri}
        options={[
          { id: 'attente', libelle: 'Moins d’attente' },
          { id: 'nom', libelle: 'Nom' },
        ]}
      />

      <div className="flex flex-col gap-2">
        {liste.map((a) => {
          const min = attentes[a.id]
          const reservee = etat.reservations.find((r) => r.ref === a.id && (r.type === 'coupe-file' || r.type === 'creneau'))
          return (
            <Carte key={a.id} className="flex items-center gap-3 p-3">
              <span className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-petit ${STYLES_ATTENTE[niveauAttente(min)]}`}>
                <span className="text-lg font-bold">{min}</span>
                <span className="text-xs">min</span>
              </span>
              <div className="flex flex-1 flex-col gap-1">
                <Link to={`/attractions/${a.id}`} className="font-semibold">
                  {a.nom}
                </Link>
                <div className="flex flex-wrap gap-1">
                  <ZoneBadge zone={a.zone} />
                  <NiveauBadge niveau={a.sensations} court />
                </div>
                {reservee && <Pastille ton="succes">{reservee.libelle.split(' · ')[0]} à {reservee.heure}</Pastille>}
              </div>
              {!reservee && (
                <button type="button" onClick={() => setChoix(a)} aria-label={`Réserver pour ${a.nom}`} className="flex h-11 w-11 items-center justify-center rounded-pastille border border-ligne">
                  <CalendarClock size={20} aria-hidden />
                </button>
              )}
            </Carte>
          )
        })}
      </div>

      <Modale titre={choix ? `Réserver · ${choix.nom}` : ''} ouverte={choix !== null} onFermer={() => setChoix(null)}>
        {choix && (
          <>
            <Section titre="Créneau horaire (gratuit)">
              <p className="text-sm text-texte-doux">Revenez à l’heure choisie, l’attente sera réduite.</p>
              <div className="grid grid-cols-3 gap-2">
                {CRENEAUX.map((h) => (
                  <button key={h} type="button" onClick={() => reserver(choix, 'creneau', h)} className="min-h-11 rounded-bouton border border-ligne">
                    {h}
                  </button>
                ))}
              </div>
            </Section>
            {choix.coupeFile && (
              <Section titre="Coupe-file">
                {restants === 0 ? (
                  <>
                    <p className="text-sm text-texte-doux">Avec le Paulo Pass ou un billet VIP, passez sans attendre.</p>
                    <Bouton vers="/pass" variante="secondaire">
                      Découvrir le Paulo Pass
                    </Bouton>
                  </>
                ) : (
                  <Bouton onClick={() => reserver(choix, 'coupe-file', 'dans 20 min')}>
                    <Zap size={18} aria-hidden /> Coupe-file ({restants === 'illimite' ? 'illimité' : `${restants} restant${restants > 1 ? 's' : ''}`})
                  </Bouton>
                )}
              </Section>
            )}
          </>
        )}
      </Modale>
    </Ecran>
  )
}
