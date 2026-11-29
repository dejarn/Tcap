import { Footprints, Handshake, Heart, Mic, Mountain, Rocket, Sparkles, Sprout, Users, type LucideIcon } from 'lucide-react'
import { LIBELLES_NIVEAU, zoneParId } from '@commun/donnees/zones'
import type { Niveau, Releve, ZoneId } from '@commun/types'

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

/** Libellés des relevés sans cran : un moment en famille ou un essai, qui valent autant qu'un cran. */
const AUTRES_RELEVES = {
  famille: { icone: Users, libelle: 'En famille' },
  essai: { icone: Sparkles, libelle: 'J’ai essayé' },
}

export function NiveauBadge({ niveau, court = false }: { niveau: Releve; court?: boolean }) {
  if (niveau === 'famille' || niveau === 'essai') {
    const { icone: Icone, libelle } = AUTRES_RELEVES[niveau]
    return (
      <span className="inline-flex items-center gap-1 rounded-pastille bg-secondaire-clair px-2.5 py-1 text-xs font-semibold text-texte">
        <Icone size={14} aria-hidden />
        {libelle}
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

export const STYLES_ZONE: Record<ZoneId, { pastille: string; fond: string; trait: string; visuel: string }> = {
  exprimer: { pastille: 'bg-zone-exprimer-clair text-zone-exprimer', fond: 'fill-zone-exprimer-clair', trait: 'stroke-zone-exprimer', visuel: 'bg-zone-exprimer-clair' },
  agir: { pastille: 'bg-zone-agir-clair text-zone-agir', fond: 'fill-zone-agir-clair', trait: 'stroke-zone-agir', visuel: 'bg-zone-agir-clair' },
  aimer: { pastille: 'bg-zone-aimer-clair text-zone-aimer', fond: 'fill-zone-aimer-clair', trait: 'stroke-zone-aimer', visuel: 'bg-zone-aimer-clair' },
  rejoindre: { pastille: 'bg-zone-rejoindre-clair text-zone-rejoindre', fond: 'fill-zone-rejoindre-clair', trait: 'stroke-zone-rejoindre', visuel: 'bg-zone-rejoindre-clair' },
}

export const ICONES_ZONE: Record<ZoneId, LucideIcon> = {
  exprimer: Mic,
  agir: Mountain,
  aimer: Heart,
  rejoindre: Handshake,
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
