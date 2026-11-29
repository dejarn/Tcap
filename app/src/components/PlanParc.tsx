import { Bath, Cross, FerrisWheel, Info, ShoppingBag, Utensils, type LucideIcon } from 'lucide-react'
import { PLAN, zones } from '@commun/donnees/zones'
import type { CategorieLieu, Lieu, Point } from '@commun/types'
import { ICONES_ZONE, STYLES_ZONE } from './Niveau'

// Plan schématique généré depuis les données (zones.ts, lieux.ts) : rien n'est codé en dur ici.

export const ICONES_CATEGORIE: Record<CategorieLieu, LucideIcon> = {
  attraction: FerrisWheel,
  restaurant: Utensils,
  boutique: ShoppingBag,
  toilettes: Bath,
  secours: Cross,
  service: Info,
}

const STYLES_POINT: Record<CategorieLieu, string> = {
  attraction: 'fill-primaire',
  restaurant: 'fill-niveau-plusplus',
  boutique: 'fill-zone-college',
  toilettes: 'fill-secondaire',
  secours: 'fill-alerte',
  service: 'fill-info',
}

/** Allée centrale verticale et allée transversale : l'itinéraire les suit. */
const ALLEE_X = PLAN.largeur / 2
const ALLEE_Y = 71

export function itineraire(depart: Point, arrivee: Point): Point[] {
  const memeZoneHaute = depart.y < ALLEE_Y && arrivee.y < ALLEE_Y
  const pivotY = memeZoneHaute ? Math.min(depart.y, arrivee.y) : arrivee.y < ALLEE_Y ? ALLEE_Y : arrivee.y
  return [depart, { x: ALLEE_X, y: depart.y }, { x: ALLEE_X, y: pivotY }, { x: arrivee.x, y: pivotY }, arrivee]
}

interface Props {
  lieux: Lieu[]
  selection?: string | null
  onSelection?: (id: string) => void
  position?: Point | null
  destination?: Point | null
}

export default function PlanParc({ lieux, selection, onSelection, position, destination }: Props) {
  const trajet = position && destination ? itineraire(position, destination) : null
  return (
    <svg viewBox={`0 0 ${PLAN.largeur} ${PLAN.hauteur}`} className="w-full rounded-carte bg-plan-sol" role="group" aria-label="Plan du parc">
      {zones.map((z) => {
        const Icone = ICONES_ZONE[z.id]
        return (
          <g key={z.id}>
            <rect x={z.rect.x} y={z.rect.y} width={z.rect.l} height={z.rect.h} rx={3} className={`${STYLES_ZONE[z.id].fond} ${STYLES_ZONE[z.id].trait}`} strokeWidth={0.4} />
            <Icone x={z.rect.x + 2} y={z.rect.y + 1.6} width={3.4} height={3.4} className={STYLES_ZONE[z.id].pastille} aria-hidden />
            <text x={z.rect.x + 6.5} y={z.rect.y + 4.4} fontSize={3} className="fill-texte font-semibold">
              {z.nom}
            </text>
          </g>
        )
      })}
      {/* Allées */}
      <path d={`M${ALLEE_X} 6 V${PLAN.hauteur} M4 ${ALLEE_Y} H96`} className="stroke-plan-allee" strokeWidth={2.6} fill="none" />
      <ellipse cx={78} cy={104} rx={12} ry={6} className="fill-plan-eau" aria-hidden />
      <text x={ALLEE_X + 2} y={PLAN.hauteur - 2} fontSize={2.6} className="fill-texte-doux">
        Entrée
      </text>

      {trajet && (
        <polyline
          points={trajet.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          className="stroke-plan-vous"
          strokeWidth={1}
          strokeDasharray="2 1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {lieux.map((l) => {
        const Icone = ICONES_CATEGORIE[l.categorie]
        const actif = selection === l.id
        return (
          <g
            key={l.id}
            role="button"
            tabIndex={0}
            aria-label={l.nom}
            aria-pressed={actif}
            onClick={() => onSelection?.(l.id)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelection?.(l.id)}
            className="cursor-pointer focus:outline-none [&:focus-visible>circle.anneau]:stroke-plan-vous"
          >
            <circle cx={l.plan.x} cy={l.plan.y} r={5.5} className="fill-transparent" />
            <circle
              cx={l.plan.x}
              cy={l.plan.y}
              r={actif ? 4 : 3.2}
              className={`anneau ${STYLES_POINT[l.categorie]} stroke-surface`}
              strokeWidth={actif ? 1 : 0.6}
            />
            <Icone x={l.plan.x - 1.9} y={l.plan.y - 1.9} width={3.8} height={3.8} className="text-surface" aria-hidden />
          </g>
        )
      })}

      {position && (
        <g aria-label="Votre position">
          <circle cx={position.x} cy={position.y} r={5} className="fill-plan-vous opacity-20" />
          <circle cx={position.x} cy={position.y} r={2.2} className="fill-plan-vous stroke-surface" strokeWidth={0.8} />
        </g>
      )}
    </svg>
  )
}
