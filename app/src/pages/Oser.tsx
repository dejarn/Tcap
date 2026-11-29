import { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { CircleCheck, Loader2, ScanLine, Sparkles, Users } from 'lucide-react'
import { attractionParId } from '@commun/donnees/attractions'
import { LIBELLES_NIVEAU, MESSAGE_CRANS, NIVEAUX } from '@commun/donnees/zones'
import type { Niveau } from '@commun/types'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import { BadgeGagne } from '../components/metier'
import { NiveauBadge } from '../components/Niveau'
import { Bouton, Carte, Puces, Section } from '../components/ui'
import { badgesObtenus } from '../store/calculs'
import { enfantActif, enfantsDe, useStore } from '../store/Store'

/**
 * Valider un défi : enfant, cran (ou « j'ai essayé », ou moment d'équipe), scan du QR simulé, badge de la zone.
 * Depuis l'onglet « J'ai osé ! » (`?origine=scan` ou `choix`), l'attraction est déjà identifiée : pas de second scan.
 */
export default function Oser() {
  const { attractionId } = useParams()
  const attraction = attractionParId(attractionId ?? '')
  const { etat, dispatch } = useStore()
  const naviguer = useNavigate()
  const [params] = useSearchParams()
  const origine = params.get('origine')
  const identifiee = origine === 'scan' || origine === 'choix'
  const famille = attraction?.momentFamille !== undefined
  // Un cran, ou « j'ai essayé » : essayer suffit, rien ne ressemble à un échec.
  const [niveau, setNiveau] = useState<Niveau | 'essai' | null>(null)
  const [scan, setScan] = useState(false)
  const [gagnes, setGagnes] = useState<string[] | null>(null)

  if (!attraction) return null
  const membre = enfantActif(etat)
  if (!membre) return null
  const choix = famille ? 'famille' : niveau

  const valider = () => {
    if (!choix) return
    setScan(true)
    window.setTimeout(() => {
      // Le moment d'équipe compte pour chaque enfant de la famille (les parents encouragent).
      const membres = choix === 'famille' ? enfantsDe(etat) : [membre]
      const badges = badgesObtenus(etat, { membreId: membre.id, attractionId: attraction.id, niveau: choix })
      membres.forEach((m) => dispatch({ type: 'RELEVER_DEFI', membreId: m.id, attractionId: attraction.id, niveau: choix }))
      setScan(false)
      setGagnes(badges)
    }, identifiee ? 0 : 1500)
  }

  return (
    <Ecran titre="J’ai osé !" retour>
      <div className="flex items-center gap-3">
        <Mascotte pose={famille ? 'communaute' : 'encouragement'} taille="m" />
        <div>
          <p className="font-titre text-lg font-semibold">{attraction.nom}</p>
          {origine === 'scan' && (
            <p className="flex items-center gap-1 text-sm text-texte-doux">
              <CircleCheck size={16} aria-hidden /> QR code lu
            </p>
          )}
        </div>
      </div>

      {!famille && (
        <Section titre="Qui a osé ?">
          <Puces
            libelle="Enfant"
            valeur={membre.id}
            onChange={(id) => dispatch({ type: 'CHOISIR_MEMBRE', id })}
            options={enfantsDe(etat).map((m) => ({ id: m.id, libelle: m.prenom }))}
          />
        </Section>
      )}

      {famille ? (
        <Carte className="flex items-center gap-3">
          <Users size={24} aria-hidden />
          <div>
            <p className="font-semibold">Moment d’équipe</p>
            <p className="text-sm">{attraction.momentFamille}</p>
          </div>
        </Carte>
      ) : (
        <Section titre="À quel cran ?">
          <div role="radiogroup" aria-label="Cran relevé" className="flex flex-col gap-2">
            {NIVEAUX.filter((n) => attraction.defis[n]).map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={niveau === n}
                aria-label={`${LIBELLES_NIVEAU[n].long} : ${attraction.defis[n]}`}
                onClick={() => setNiveau(n)}
                className={`flex min-h-14 items-center justify-between gap-3 rounded-carte border-2 bg-surface px-4 py-3 text-left ${niveau === n ? 'border-primaire' : 'border-ligne'}`}
              >
                <span className="text-sm">{attraction.defis[n]}</span>
                <NiveauBadge niveau={n} court />
              </button>
            ))}
            <button
              type="button"
              role="radio"
              aria-checked={niveau === 'essai'}
              onClick={() => setNiveau('essai')}
              className={`flex min-h-14 items-center justify-between gap-3 rounded-carte border-2 bg-surface px-4 py-3 text-left ${niveau === 'essai' ? 'border-primaire' : 'border-ligne'}`}
            >
              <span className="text-sm">J’ai essayé, à ma façon</span>
              <Sparkles size={18} aria-hidden className="shrink-0 text-primaire" />
            </button>
          </div>
          <p className="text-sm text-texte-doux">{MESSAGE_CRANS}</p>
        </Section>
      )}

      {!identifiee && (
        <Section titre="Scanner le QR code de l’attraction">
          <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-carte border-2 border-dashed border-placeholder-fonce bg-placeholder text-texte-doux">
            {scan ? <Loader2 size={40} aria-hidden className="animate-spin" /> : <ScanLine size={40} aria-hidden />}
            <span className="text-sm">{scan ? 'Lecture du QR code…' : 'Le QR code est à la sortie de l’attraction'}</span>
          </div>
        </Section>
      )}
      <Bouton onClick={valider} desactive={!choix || scan}>
        {identifiee ? 'Valider le défi' : 'Scanner (démo)'}
      </Bouton>

      {gagnes && (
        <BadgeGagne
          badgeIds={gagnes}
          prenom={famille ? 'l’équipe' : membre.prenom}
          collectif={famille}
          onFermer={() => naviguer('/carte', { replace: true })}
        />
      )}
    </Ecran>
  )
}
