import { Backpack, BookOpen, Footprints, GraduationCap, Rocket, Sprout, Users, type LucideIcon } from 'lucide-react'
import { LIBELLES_NIVEAU, zoneParId } from '@commun/donnees/zones'
import type { Niveau, ZoneId } from '@commun/types'

// Échelle de confiance et zones : toujours libellé + icône, jamais la couleur seule (CLAUDE.md).

const STYLES_NIVEAU: Record<Niveau, string> = {
  plus: 'bg-niveau-plus-clair text-niveau-plus',
  plusplus: 'bg-niveau-plusplus-clair text-niveau-plusplus',
  plusplusplus: 'bg-niveau-plusplusplus-clair text-niveau-plusplusplus',
}

export const ICONES_NIVEAU: Record<Niveau, LucideIcon> = {
  plus: Sprout,
  plusplus: Footprints,
  plusplusplus: Rocket,
}

export function NiveauBadge({ niveau, court = false }: { niveau: Niveau | 'famille'; court?: boolean }) {
  if (niveau === 'famille') {
    return (
      <span className="inline-flex items-center gap-1 rounded-pastille bg-secondaire-clair px-2.5 py-1 text-xs font-semibold text-texte">
        <Users size={14} aria-hidden />
        En famille
      </span>
    )
  }
  const Icone = ICONES_NIVEAU[niveau]
  const libelle = LIBELLES_NIVEAU[niveau]
  return (
    <span className={`inline-flex items-center gap-1 rounded-pastille px-2.5 py-1 text-xs font-semibold ${STYLES_NIVEAU[niveau]}`}>
      <Icone size={14} aria-hidden />
      {court ? <span aria-label={libelle.long}>{libelle.court}</span> : libelle.long}
    </span>
  )
}

export const STYLES_ZONE: Record<ZoneId, { pastille: string; fond: string; trait: string }> = {
  primaire: { pastille: 'bg-zone-primaire-clair text-zone-primaire', fond: 'fill-zone-primaire-clair', trait: 'stroke-zone-primaire' },
  college: { pastille: 'bg-zone-college-clair text-zone-college', fond: 'fill-zone-college-clair', trait: 'stroke-zone-college' },
  lycee: { pastille: 'bg-zone-lycee-clair text-zone-lycee', fond: 'fill-zone-lycee-clair', trait: 'stroke-zone-lycee' },
}

export const ICONES_ZONE: Record<ZoneId, LucideIcon> = {
  primaire: Backpack,
  college: BookOpen,
  lycee: GraduationCap,
}

export function ZoneBadge({ zone }: { zone: ZoneId }) {
  const Icone = ICONES_ZONE[zone]
  return (
    <span className={`inline-flex items-center gap-1 rounded-pastille px-2.5 py-1 text-xs font-semibold ${STYLES_ZONE[zone].pastille}`}>
      <Icone size={14} aria-hidden />
      {zoneParId(zone).nom}
    </span>
  )
}
