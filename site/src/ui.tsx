import type { ReactNode } from 'react'

// Briques de la DA provisoire (docs/design.md §2), version site vitrine.

/** URL de l'app (bouton « Réserver ») : CLAUDE.md, section Déploiement. */
export const URL_APP = (import.meta.env.VITE_URL_APP as string | undefined) ?? 'http://localhost:5174'

const POSES = import.meta.glob('../../commun/assets/mascotte/*.webp', { eager: true, import: 'default' }) as Record<string, string>
const urlPose = (pose: string) =>
  Object.entries(POSES).find(([chemin]) => chemin.endsWith(`/${pose}.webp`))?.[1] ?? Object.values(POSES)[0]

const TAILLES_MASCOTTE = { s: 'h-20 w-20', m: 'h-32 w-32', l: 'h-48 w-48', xl: 'h-64 w-64 md:h-80 md:w-80' }

/** Paulo le capybara : toujours décoratif. */
export function Mascotte({ pose, taille = 'm', className = '' }: { pose: string; taille?: keyof typeof TAILLES_MASCOTTE; className?: string }) {
  return <img src={urlPose(pose)} alt="" aria-hidden className={`object-contain ${TAILLES_MASCOTTE[taille]} ${className}`} />
}

const STYLES_BOUTON = {
  principal: 'bg-primaire text-surface',
  secondaire: 'border border-contour bg-surface text-texte',
  inverse: 'bg-surface text-primaire',
}

export function Bouton({ href, children, variante = 'principal', externe }: { href: string; children: ReactNode; variante?: keyof typeof STYLES_BOUTON; externe?: boolean }) {
  return (
    <a
      href={href}
      target={externe ? '_blank' : undefined}
      rel={externe ? 'noreferrer' : undefined}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-bouton px-6 font-extrabold ${STYLES_BOUTON[variante]}`}
    >
      {children}
    </a>
  )
}

export function Surtitre({ children }: { children: ReactNode }) {
  return <span className="text-xs font-black uppercase tracking-widest">{children}</span>
}

export function Autocollant({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden className={`flex h-28 w-28 rotate-12 items-center justify-center rounded-pastille bg-accent p-3 text-center font-titre text-base font-black uppercase leading-tight text-texte shadow-autocollant md:h-32 md:w-32 md:text-lg ${className}`}>
      {children}
    </span>
  )
}

export function Bandeau({ mots }: { mots: string[] }) {
  const texte = Array.from({ length: 4 }, () => mots.join(' ✳ ')).join(' ✳ ')
  return (
    <p aria-label={mots.join(', ')} className="overflow-hidden whitespace-nowrap bg-primaire py-4 text-center text-sm font-black uppercase tracking-widest text-surface md:text-xl">
      <span aria-hidden>{texte}</span>
    </p>
  )
}

export function Pilule({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-1 rounded-pastille border border-current px-4 py-2 text-sm font-bold">{children}</span>
}

/** Section de page : surtitre, grand titre, contenu. */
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
    <section id={id} className={`px-5 py-16 md:px-12 md:py-24 ${FONDS[fond]}`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-4">
        <Surtitre>{surtitre}</Surtitre>
        <h2 className="max-w-3xl text-4xl leading-none md:text-6xl">{titre}</h2>
        {intro && <p className="max-w-2xl text-lg leading-relaxed">{intro}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  )
}

const FONDS = {
  fond: 'bg-fond',
  jaune: 'bg-secondaire',
  bleu: 'bg-primaire text-surface',
  orange: 'bg-accent',
  blanc: 'bg-surface',
}
