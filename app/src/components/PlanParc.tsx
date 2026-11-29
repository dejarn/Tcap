import { Bath, Cross, FerrisWheel, Info, ShoppingBag, Utensils, type LucideIcon } from 'lucide-react'
import imagePlan from '@commun/assets/plan-parc.jpg'
import { PLAN, zones } from '@commun/donnees/zones'
import type { CategorieLieu, Lieu, Point, Zone } from '@commun/types'
import { ICONES_ZONE, STYLES_ZONE } from './Niveau'

// Plan du parc : le fond est l'image commun/assets/plan-parc.jpg (contours et couleurs des zones),
// tout le reste (noms des zones, repères, itinéraire) est généré depuis les données (zones.ts, lieux.ts).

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
  boutique: 'fill-zone-rejoindre',
  toilettes: 'fill-secondaire',
  secours: 'fill-alerte',
  service: 'fill-info',
}

/** Allée centrale (zone blanche du plan) : l'itinéraire la suit avant d'entrer dans une zone. */
const ALLEE_X = 54
const ALLEE_HAUT = 28
const ALLEE_BAS = 62

function dansContour(p: Point, contour: Point[]) {
  let dedans = false
  for (let i = 0, j = contour.length - 1; i < contour.length; j = i++) {
    const a = contour[i]
    const b = contour[j]
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) dedans = !dedans
  }
  return dedans
}

const zoneDe = (p: Point): Zone | undefined => zones.find((z) => dansContour(p, z.contour))
const versAllee = (p: Point): Point => ({ x: ALLEE_X, y: Math.min(ALLEE_BAS, Math.max(ALLEE_HAUT, p.y)) })

export function itineraire(depart: Point, arrivee: Point): Point[] {
  const zoneDepart = zoneDe(depart)
  const zoneArrivee = zoneDe(arrivee)
  if (zoneDepart && zoneDepart === zoneArrivee) return [depart, arrivee]
  const sortie = zoneDepart ? [...zoneDepart.acces].reverse() : [versAllee(depart)]
  const entree = zoneArrivee ? zoneArrivee.acces : [versAllee(arrivee)]
  return [depart, ...sortie, ...entree, arrivee]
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
    <svg viewBox={`0 0 ${PLAN.largeur} ${PLAN.hauteur}`} className="w-full rounded-carte bg-blanc" role="group" aria-label="Plan du parc">
      <image href={imagePlan} x={0} y={0} width={PLAN.largeur} height={PLAN.hauteur} preserveAspectRatio="none" aria-hidden />
      {zones.map((z) => {
        const Icone = ICONES_ZONE[z.id]
        return (
          <g key={z.id}>
            <Icone x={z.etiquette.x} y={z.etiquette.y - 2.6} width={3} height={3} className={STYLES_ZONE[z.id].pastille} aria-hidden />
            <text x={z.etiquette.x + 3.6} y={z.etiquette.y} fontSize={2.6} className="fill-texte font-semibold">
              {z.nom}
            </text>
          </g>
        )
      })}
      <text x={PLAN.entree.x} y={PLAN.hauteur - 1.5} fontSize={2.4} textAnchor="middle" className="fill-texte-doux">
        Entrée
      </text>

      {trajet && (
        <polyline
          points={trajet.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          className="stroke-plan-vous"
          strokeWidth={0.8}
          strokeDasharray="1.6 1.1"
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
            <circle cx={l.plan.x} cy={l.plan.y} r={4.5} className="fill-transparent" />
            <circle
              cx={l.plan.x}
              cy={l.plan.y}
              r={actif ? 3.4 : 2.7}
              className={`anneau ${STYLES_POINT[l.categorie]} stroke-surface`}
              strokeWidth={actif ? 0.9 : 0.5}
            />
            <Icone x={l.plan.x - 1.6} y={l.plan.y - 1.6} width={3.2} height={3.2} className="text-blanc" aria-hidden />
          </g>
        )
      })}

      {position && (
        <g aria-label="Votre position">
          <circle cx={position.x} cy={position.y} r={4} className="fill-plan-vous opacity-20" />
          <circle cx={position.x} cy={position.y} r={1.8} className="fill-plan-vous stroke-surface" strokeWidth={0.7} />
        </g>
      )}
    </svg>
  )
}
