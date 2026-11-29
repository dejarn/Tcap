import { Link } from 'react-router-dom'
import { Clock, Sparkles, Zap } from 'lucide-react'
import { badgeParId } from '@commun/donnees/badges'
import { REMISE_PASS } from '@commun/donnees/tarifs'
import type { Attraction } from '@commun/types'
import Mascotte from './Mascotte'
import { NiveauBadge, ZoneBadge } from './Niveau'
import { Autocollant, Bouton } from './ui'

/** Visuel d'attraction : la pose de Paulo sur un fond de zone (en attendant les photos). */
const FONDS_ZONE = {
  primaire: 'bg-zone-primaire-clair',
  college: 'bg-zone-college-clair',
  lycee: 'bg-zone-lycee-clair',
}

export function VisuelAttraction({ attraction, hauteur = 'h-28' }: { attraction: Attraction; hauteur?: 'h-28' | 'h-44' }) {
  return (
    <div className={`flex items-end justify-center overflow-hidden rounded-carte ${FONDS_ZONE[attraction.zone]} ${hauteur}`}>
      <Mascotte pose={attraction.pose} taille={hauteur === 'h-44' ? 'l' : 'm'} />
    </div>
  )
}

export function CarteAttraction({ attraction, attente }: { attraction: Attraction; attente?: number }) {
  return (
    <Link to={`/attractions/${attraction.id}`} className="flex gap-3 rounded-carte bg-surface p-3 shadow-carte">
      <div className={`flex h-20 w-20 shrink-0 items-end justify-center overflow-hidden rounded-petit ${FONDS_ZONE[attraction.zone]}`}>
        <Mascotte pose={attraction.pose} taille="s" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="font-semibold">{attraction.nom}</span>
        <span className="line-clamp-2 text-sm text-texte-doux">{attraction.accroche}</span>
        <div className="flex flex-wrap items-center gap-1">
          <ZoneBadge zone={attraction.zone} />
          <NiveauBadge niveau={attraction.sensations} court />
          {attente !== undefined && (
            <span className="inline-flex items-center gap-1 text-xs text-texte-doux">
              <Clock size={14} aria-hidden />
              {attente} min
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export function EncartPass({ texte }: { texte?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-carte bg-secondaire p-4 shadow-carte">
      <Zap size={28} aria-hidden className="shrink-0 text-primaire" />
      <div className="flex flex-1 flex-col gap-1">
        <p className="font-titre font-black tracking-tight">Paulo Pass</p>
        <p className="text-sm">{texte ?? `-${REMISE_PASS} % sur les billets, coupe-file et ateliers en priorité.`}</p>
      </div>
      <Link to="/pass" className="flex min-h-11 items-center rounded-bouton bg-primaire px-4 text-sm font-extrabold text-surface">
        Voir
      </Link>
    </div>
  )
}

/** Célébration plein écran d'un ou plusieurs badges gagnés. */
export function BadgeGagne({ badgeIds, prenom, onFermer }: { badgeIds: string[]; prenom: string; onFermer: () => void }) {
  const liste = badgeIds.map(badgeParId)
  return (
    <div role="dialog" aria-modal="true" aria-label="Badge gagné" className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-secondaire p-6 text-center">
      <div className="relative">
        <Mascotte pose="reussite" taille="l" />
        <Autocollant className="absolute -right-10 -top-2">Tu as osé !</Autocollant>
      </div>
      <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primaire">
        <Sparkles size={18} aria-hidden />
        Bravo {prenom}, tu as osé !
      </p>
      {liste.length > 0 ? (
        <div className="flex flex-col gap-2">
          {liste.map((b) => (
            <div key={b.id} className="rounded-carte bg-surface p-4 shadow-carte">
              <p className="font-titre text-2xl font-black tracking-tight">{b.nom}</p>
              <p className="text-sm text-texte-doux">{b.condition}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-texte-doux">Encore un petit pas de plus. Chaque fois compte !</p>
      )}
      <p className="text-sm">Paulo est fier de toi.</p>
      <div className="w-full">
        <Bouton onClick={onFermer}>Continuer</Bouton>
      </div>
    </div>
  )
}
