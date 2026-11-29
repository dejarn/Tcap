import type { ReactNode } from 'react'
import { Etiquette, Numero, Surtitre } from '@commun/composants/Marque'

// Logo, manuscrit, surtitre, numéro, étiquette et autocollant sont partagés avec l'app
export { Autocollant, Etiquette, Logo, Manuscrit, Numero, Surtitre } from '@commun/composants/Marque'

// Briques du design system (docs/design.md §2) : diapo 1 du deck pour le thème principal
// (dégradé, titre serif, manuscrit), diapo 4 pour le contenu (surtitre, titre, cartes).

/** URL de l'app (« Ouvrir l’app », boutons de store fictifs) : CLAUDE.md, section Déploiement. */
export const URL_APP = (import.meta.env.VITE_URL_APP as string | undefined) ?? 'http://localhost:5174'

const POSES = import.meta.glob('../../commun/assets/mascotte/*.webp', { eager: true, import: 'default' }) as Record<string, string>
const urlPose = (pose: string) =>
  Object.entries(POSES).find(([chemin]) => chemin.endsWith(`/${pose}.webp`))?.[1] ?? Object.values(POSES)[0]

const TAILLES_MASCOTTE = { s: 'h-14 w-14', m: 'h-20 w-20', l: 'h-40 w-40', xl: 'h-64 w-64 md:h-96 md:w-96' }

/** Capy le capybara : toujours décoratif. */
export function Mascotte({ pose, taille = 'm', className = '' }: { pose: string; taille?: keyof typeof TAILLES_MASCOTTE; className?: string }) {
  return <img src={urlPose(pose)} alt="" aria-hidden className={`object-contain ${TAILLES_MASCOTTE[taille]} ${className}`} />
}

const STYLES_BOUTON = {
  principal: 'bg-primaire text-blanc hover:bg-primaire-fonce',
  secondaire: 'border-2 border-primaire bg-blanc text-primaire hover:bg-secondaire',
}

export function Bouton({
  href,
  children,
  variante = 'principal',
  externe,
  onClick,
}: {
  href: string
  children: ReactNode
  variante?: keyof typeof STYLES_BOUTON
  externe?: boolean
  onClick?: () => void
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={externe ? '_blank' : undefined}
      rel={externe ? 'noreferrer' : undefined}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-bouton px-6 font-bold transition-colors ${STYLES_BOUTON[variante]}`}
    >
      {children}
    </a>
  )
}

const STYLES_CARTE = { normale: 'bg-surface', vive: 'bg-secondaire' }

/**
 * Carte de contenu de la diapo 4 : fond pâle (ou ciel pour la carte mise en avant), grands coins,
 * en-tête « 01 » + étiquette, titre manuscrit avec Capy à droite, puis le contenu.
 */
export function Carte({
  numero,
  etiquette,
  titre,
  pose,
  ton = 'normale',
  className = '',
  children,
}: {
  numero?: number
  etiquette?: ReactNode
  titre?: ReactNode
  pose?: string
  ton?: keyof typeof STYLES_CARTE
  className?: string
  children?: ReactNode
}) {
  return (
    <article className={`flex flex-col gap-3 rounded-carte p-6 shadow-carte md:p-7 ${STYLES_CARTE[ton]} ${className}`}>
      {(numero !== undefined || etiquette) && (
        <div className="flex items-start justify-between gap-3">
          {numero !== undefined ? <Numero n={numero} /> : <span />}
          {etiquette && <Etiquette>{etiquette}</Etiquette>}
        </div>
      )}
      {(titre || pose) && (
        <div className="flex items-center justify-between gap-3">
          {titre && <h3 className="font-manuscrit text-4xl font-bold leading-none tracking-normal">{titre}</h3>}
          {pose && <Mascotte pose={pose} taille="m" className="shrink-0" />}
        </div>
      )}
      {children}
    </article>
  )
}

/** Liste à puces de la diapo 4 : nom en gras, puis le texte. */
export function ListeCarte({ items }: { items: { nom: ReactNode; texte: ReactNode; extra?: ReactNode }[] }) {
  return (
    <ul className="flex list-disc flex-col gap-4 pl-5 marker:text-texte">
      {items.map((it, i) => (
        <li key={i} className="leading-relaxed">
          <strong>{it.nom}</strong> : {it.texte}
          {it.extra && <div className="mt-2">{it.extra}</div>}
        </li>
      ))}
    </ul>
  )
}

export function Pilule({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-pastille bg-blanc px-4 py-2 text-sm font-bold text-texte shadow-carte">{children}</span>
}

const FONDS = {
  fond: 'bg-fond',
  blanc: 'bg-blanc',
  degrade: 'bg-gradient-to-b from-degrade-debut via-degrade-milieu to-degrade-fin',
}

/** Section de contenu (diapo 4) : surtitre bleu, titre sans-serif, intro, contenu. */
export function Section({
  id,
  surtitre,
  titre,
  intro,
  fond = 'fond',
  children,
}: {
  id?: string
  surtitre: string
  titre: ReactNode
  intro?: ReactNode
  fond?: keyof typeof FONDS
  children?: ReactNode
}) {
  return (
    <section id={id} className={`px-5 py-16 md:px-12 md:py-20 ${FONDS[fond]}`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-3">
        <Surtitre fonce={fond === 'degrade'}>{surtitre}</Surtitre>
        {/* Sections « thème principal » (dégradé, diapo 1) : titre serif ; sections de contenu (diapo 4) : sans-serif */}
        <h2 className={`max-w-4xl text-3xl leading-tight md:text-5xl ${fond === 'degrade' ? 'font-affiche font-bold' : ''}`}>{titre}</h2>
        {intro && <p className={`max-w-2xl text-lg leading-relaxed ${fond === 'degrade' ? '' : 'text-texte-doux'}`}>{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
