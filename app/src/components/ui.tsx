import { useEffect, useId, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'

// Briques d'interface de l'app. Couleurs et rayons uniquement via les jetons de commun/theme.ts.

const STYLES_BOUTON = {
  principal: 'bg-primaire text-surface',
  secondaire: 'border border-contour bg-surface text-texte',
  discret: 'text-primaire underline underline-offset-2',
  danger: 'border border-alerte bg-surface text-alerte',
}

interface PropsBouton {
  children: ReactNode
  vers?: string
  onClick?: () => void
  variante?: keyof typeof STYLES_BOUTON
  desactive?: boolean
  type?: 'button' | 'submit'
  pleineLargeur?: boolean
}

export function Bouton({ children, vers, onClick, variante = 'principal', desactive, type = 'button', pleineLargeur = true }: PropsBouton) {
  const classes = `flex min-h-12 items-center justify-center gap-2 rounded-bouton px-5 font-extrabold disabled:opacity-50 ${
    pleineLargeur ? 'w-full' : ''
  } ${STYLES_BOUTON[variante]}`
  if (vers && !desactive) {
    return (
      <Link to={vers} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }
  return (
    <button type={type} onClick={onClick} disabled={desactive} className={classes}>
      {children}
    </button>
  )
}

export function Carte({ children, vers, className = '' }: { children: ReactNode; vers?: string; className?: string }) {
  const classes = `block rounded-carte bg-surface p-4 shadow-carte ${className}`
  return vers ? (
    <Link to={vers} className={classes}>
      {children}
    </Link>
  ) : (
    <div className={classes}>{children}</div>
  )
}

export function Section({ titre, action, children }: { titre: string; action?: { libelle: string; vers: string }; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="font-titre text-lg font-black tracking-tight">{titre}</h2>
        {action && (
          <Link to={action.vers} className="flex min-h-11 items-center text-sm font-medium text-primaire underline-offset-2 hover:underline">
            {action.libelle}
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}

interface PropsChamp {
  libelle: string
  valeur: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
  multiligne?: boolean
  autoComplete?: string
}

export function Champ({ libelle, valeur, onChange, type = 'text', placeholder, multiligne, autoComplete }: PropsChamp) {
  const id = useId()
  const classes = 'w-full rounded-bouton border border-contour bg-surface px-4 py-3 text-base'
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {libelle}
      </label>
      {multiligne ? (
        <textarea id={id} value={valeur} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={4} className={classes} />
      ) : (
        <input
          id={id}
          type={type}
          value={valeur}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={classes}
        />
      )}
    </div>
  )
}

export function Interrupteur({ libelle, detail, actif, onChange }: { libelle: string; detail?: string; actif: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={actif}
      onClick={() => onChange(!actif)}
      className="flex min-h-14 w-full items-center justify-between gap-3 text-left"
    >
      <span className="flex flex-col">
        <span className="font-medium">{libelle}</span>
        {detail && <span className="text-sm text-texte-doux">{detail}</span>}
      </span>
      <span className={`flex h-7 w-12 shrink-0 items-center rounded-pastille p-1 ${actif ? 'bg-primaire' : 'bg-placeholder-fonce'}`}>
        <span className={`h-5 w-5 rounded-pastille bg-surface transition-transform ${actif ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  )
}

export function Compteur({ valeur, onChange, min = 0, max = 20, libelle }: { valeur: number; onChange: (v: number) => void; min?: number; max?: number; libelle: string }) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label={`Retirer : ${libelle}`}
        onClick={() => onChange(Math.max(min, valeur - 1))}
        disabled={valeur <= min}
        className="flex h-11 w-11 items-center justify-center rounded-pastille border border-ligne disabled:opacity-40"
      >
        <Minus size={18} aria-hidden />
      </button>
      <span className="w-7 text-center font-semibold" aria-live="polite">
        {valeur}
      </span>
      <button
        type="button"
        aria-label={`Ajouter : ${libelle}`}
        onClick={() => onChange(Math.min(max, valeur + 1))}
        disabled={valeur >= max}
        className="flex h-11 w-11 items-center justify-center rounded-pastille border border-ligne disabled:opacity-40"
      >
        <Plus size={18} aria-hidden />
      </button>
    </div>
  )
}

/** Puces de sélection (filtres, membre actif…). */
export function Puces<T extends string>({
  options,
  valeur,
  onChange,
  libelle,
}: {
  options: { id: T; libelle: ReactNode }[]
  valeur: T
  onChange: (v: T) => void
  libelle: string
}) {
  return (
    <div role="radiogroup" aria-label={libelle} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={o.id === valeur}
          onClick={() => onChange(o.id)}
          className={`flex min-h-11 shrink-0 items-center gap-1 rounded-pastille px-4 text-sm ${
            o.id === valeur ? 'bg-primaire font-bold text-surface' : 'border border-contour bg-surface font-bold'
          }`}
        >
          {o.libelle}
        </button>
      ))}
    </div>
  )
}

export function Modale({ titre, ouverte, onFermer, children }: { titre: string; ouverte: boolean; onFermer: () => void; children: ReactNode }) {
  useEffect(() => {
    if (!ouverte) return
    const echap = (e: KeyboardEvent) => e.key === 'Escape' && onFermer()
    window.addEventListener('keydown', echap)
    return () => window.removeEventListener('keydown', echap)
  }, [ouverte, onFermer])
  if (!ouverte) return null
  return (
    <div className="absolute inset-0 z-30 flex items-end bg-texte/40 pt-16" onClick={onFermer}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        className="max-h-full w-full overflow-y-auto rounded-t-carte bg-surface p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-titre text-xl font-black tracking-tight">{titre}</h2>
          <button type="button" onClick={onFermer} aria-label="Fermer" className="flex h-11 w-11 items-center justify-center rounded-pastille">
            <X size={22} aria-hidden />
          </button>
        </div>
        <div className="flex flex-col gap-3">{children}</div>
      </div>
    </div>
  )
}

const STYLES_PASTILLE = {
  neutre: 'bg-secondaire text-texte',
  succes: 'bg-succes-clair text-succes',
  alerte: 'bg-alerte-clair text-alerte',
  info: 'bg-info-clair text-info',
}

export function Pastille({ children, ton = 'neutre' }: { children: ReactNode; ton?: keyof typeof STYLES_PASTILLE }) {
  return <span className={`inline-flex items-center gap-1 rounded-pastille px-2.5 py-1 text-xs font-medium ${STYLES_PASTILLE[ton]}`}>{children}</span>
}

/** Ligne de liste cliquable : icône, titre, détail, chevron implicite. */
export function LigneLien({ icone, titre, detail, vers, onClick, fin }: { icone?: ReactNode; titre: ReactNode; detail?: ReactNode; vers?: string; onClick?: () => void; fin?: ReactNode }) {
  const contenu = (
    <>
      {icone && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-bouton bg-secondaire-clair text-primaire">{icone}</span>}
      <span className="flex flex-1 flex-col">
        <span className="font-medium">{titre}</span>
        {detail && <span className="text-sm text-texte-doux">{detail}</span>}
      </span>
      {fin}
    </>
  )
  const classes = 'flex min-h-14 w-full items-center gap-3 py-2 text-left'
  if (vers) return <Link to={vers} className={classes}>{contenu}</Link>
  if (onClick) return <button type="button" onClick={onClick} className={classes}>{contenu}</button>
  return <div className={classes}>{contenu}</div>
}

/** Surtitre de la maquette : petites capitales espacées, très grasses. */
export function Surtitre({ children }: { children: ReactNode }) {
  return <span className="text-xs font-black uppercase tracking-widest">{children}</span>
}

/** Autocollant rond et penché, orange cerclé d'encre (direction artistique, docs/design.md §2). */
export function Autocollant({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden className={`flex h-24 w-24 rotate-12 items-center justify-center rounded-pastille bg-accent p-2 text-center font-titre text-sm font-black uppercase leading-tight text-texte shadow-autocollant ${className}`}>
      {children}
    </span>
  )
}

/** Bandeau bleu défilant façon slogan. */
export function Bandeau({ mots }: { mots: string[] }) {
  const texte = Array.from({ length: 2 }, () => mots.join(' ✳ ')).join(' ✳ ')
  return (
    <p aria-label={mots.join(', ')} className="-mx-4 overflow-hidden whitespace-nowrap bg-primaire py-3 text-center text-sm font-black uppercase tracking-widest text-surface">
      <span aria-hidden>{texte}</span>
    </p>
  )
}
