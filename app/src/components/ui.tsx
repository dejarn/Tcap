import { useEffect, useId, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'
import { Etiquette, Manuscrit, Numero, Surtitre } from '@commun/composants/Marque'
import Mascotte from './Mascotte'

// Briques d'interface de l'app, sur le modèle du site (docs/design.md §2) : diapo 1 du deck pour la
// couverture (dégradé, titre serif, manuscrit), diapo 4 pour le contenu (surtitre, titre, cartes).
// Couleurs et rayons uniquement via les jetons de commun/theme.ts.
export { Autocollant, Etiquette, Logo, Manuscrit, Numero, Surtitre } from '@commun/composants/Marque'

const STYLES_BOUTON = {
  principal: 'bg-primaire text-blanc hover:bg-primaire-fonce',
  secondaire: 'border-2 border-primaire bg-blanc text-primaire hover:bg-secondaire-clair',
  discret: 'text-primaire underline underline-offset-2',
  danger: 'border-2 border-alerte bg-blanc text-alerte',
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
  const classes = `flex min-h-12 items-center justify-center gap-2 rounded-bouton px-5 font-bold transition-colors disabled:opacity-50 ${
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

const STYLES_CARTE = { normale: 'bg-surface', vive: 'bg-secondaire' }

interface PropsCarte {
  children?: ReactNode
  vers?: string
  className?: string
  /** Numéro « 01 » en haut à gauche (diapo 4). */
  numero?: number
  /** Étiquette manuscrite orange en haut à droite. */
  etiquette?: ReactNode
  /** Titre manuscrit de la carte. */
  titre?: ReactNode
  /** Pose de Paulo à droite du titre. */
  pose?: string
  /** `vive` : carte mise en avant (carte « 02 » de la diapo 4). */
  ton?: keyof typeof STYLES_CARTE
}

/** Carte de la diapo 4 : fond pâle, grands coins, en-tête « 01 » + étiquette, titre manuscrit avec Paulo. */
export function Carte({ children, vers, className = '', numero, etiquette, titre, pose, ton = 'normale' }: PropsCarte) {
  const anatomie = numero !== undefined || etiquette || titre || pose
  const classes = `rounded-carte p-4 shadow-carte ${STYLES_CARTE[ton]} ${anatomie ? 'flex flex-col gap-3' : 'block'} ${className}`
  const contenu = anatomie ? (
    <>
      {(numero !== undefined || etiquette) && (
        <div className="flex items-start justify-between gap-3">
          {numero !== undefined ? <Numero n={numero} /> : <span />}
          {etiquette && <Etiquette>{etiquette}</Etiquette>}
        </div>
      )}
      {(titre || pose) && (
        <div className="flex items-center justify-between gap-3">
          {titre && <h3 className="font-manuscrit text-3xl font-bold leading-none tracking-normal">{titre}</h3>}
          {pose && <Mascotte pose={pose} taille="s" className="shrink-0" />}
        </div>
      )}
      {children}
    </>
  ) : (
    children
  )
  return vers ? (
    <Link to={vers} className={classes}>
      {contenu}
    </Link>
  ) : (
    <div className={classes}>{contenu}</div>
  )
}

/** Section de contenu (diapo 4) : surtitre bleu facultatif, titre sans-serif, lien d'action. */
export function Section({ titre, surtitre, action, children }: { titre: string; surtitre?: string; action?: { libelle: string; vers: string }; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-end justify-between gap-2">
        <div className="flex flex-col">
          {surtitre && <Surtitre>{surtitre}</Surtitre>}
          <h2 className="text-lg">{titre}</h2>
        </div>
        {action && (
          <Link to={action.vers} className="flex min-h-11 shrink-0 items-center text-sm font-bold text-primaire underline-offset-2 hover:underline">
            {action.libelle}
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}

/**
 * Couverture mobile (diapo 1) : dégradé ciel pleine largeur en haut d'écran, surtitre foncé,
 * titre serif, « Cap ou pas cap ? » manuscrit et Paulo à droite.
 */
export function Couverture({
  surtitre,
  titre,
  texte,
  pose,
  signature = 'Cap ou pas cap ?',
  children,
}: {
  surtitre?: string
  titre: ReactNode
  texte?: ReactNode
  pose?: string
  signature?: string | null
  children?: ReactNode
}) {
  return (
    <div className="relative -mx-4 -mt-5 flex flex-col gap-2 overflow-hidden bg-gradient-to-br from-degrade-debut via-degrade-milieu to-degrade-fin px-4 pb-6 pt-6">
      {surtitre && <Surtitre fonce>{surtitre}</Surtitre>}
      <p className={`font-affiche text-4xl font-bold leading-tight ${pose ? 'max-w-56' : ''}`}>{titre}</p>
      {signature && <Manuscrit className="text-3xl">{signature}</Manuscrit>}
      {texte && <p className={`text-sm leading-relaxed ${pose ? 'max-w-52' : ''}`}>{texte}</p>}
      {pose && <Mascotte pose={pose} taille="m" className="absolute -right-2 bottom-0" />}
      {children && <div className="relative mt-2 flex flex-col gap-2">{children}</div>}
    </div>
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
  const classes = 'w-full rounded-petit border border-ligne bg-blanc px-4 py-3 text-base focus:border-primaire'
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-bold">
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
        <span className="font-semibold">{libelle}</span>
        {detail && <span className="text-sm text-texte-doux">{detail}</span>}
      </span>
      <span className={`flex h-7 w-12 shrink-0 items-center rounded-pastille p-1 ${actif ? 'bg-primaire' : 'bg-placeholder-fonce'}`}>
        <span className={`h-5 w-5 rounded-pastille bg-blanc transition-transform ${actif ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  )
}

export function Compteur({ valeur, onChange, min = 0, max = 20, libelle }: { valeur: number; onChange: (v: number) => void; min?: number; max?: number; libelle: string }) {
  const classesBouton = 'flex h-11 w-11 items-center justify-center rounded-pastille bg-blanc text-primaire shadow-carte disabled:opacity-40'
  return (
    <div className="flex items-center gap-1">
      <button type="button" aria-label={`Retirer : ${libelle}`} onClick={() => onChange(Math.max(min, valeur - 1))} disabled={valeur <= min} className={classesBouton}>
        <Minus size={18} aria-hidden />
      </button>
      <span className="w-7 text-center font-titre font-semibold" aria-live="polite">
        {valeur}
      </span>
      <button type="button" aria-label={`Ajouter : ${libelle}`} onClick={() => onChange(Math.min(max, valeur + 1))} disabled={valeur >= max} className={classesBouton}>
        <Plus size={18} aria-hidden />
      </button>
    </div>
  )
}

const STYLES_PUCE = {
  choisie: 'bg-primaire text-blanc',
  autre: 'bg-blanc text-texte shadow-carte',
}

/** Puces de sélection (filtres, membre actif…), en pilules comme sur le site. */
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
    <div role="radiogroup" aria-label={libelle} className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={o.id === valeur}
          onClick={() => onChange(o.id)}
          className={`flex min-h-11 shrink-0 items-center gap-1 rounded-pastille px-4 text-sm font-bold ${o.id === valeur ? STYLES_PUCE.choisie : STYLES_PUCE.autre}`}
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
        className="max-h-full w-full overflow-y-auto rounded-t-carte bg-fond p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl">{titre}</h2>
          <button type="button" onClick={onFermer} aria-label="Fermer" className="flex h-11 w-11 items-center justify-center rounded-pastille bg-blanc shadow-carte">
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
  return <span className={`inline-flex items-center gap-1 rounded-pastille px-2.5 py-1 text-xs font-bold ${STYLES_PASTILLE[ton]}`}>{children}</span>
}

/** Ligne de liste cliquable : icône, titre, détail, chevron implicite. */
export function LigneLien({ icone, titre, detail, vers, onClick, fin }: { icone?: ReactNode; titre: ReactNode; detail?: ReactNode; vers?: string; onClick?: () => void; fin?: ReactNode }) {
  const contenu = (
    <>
      {icone && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pastille bg-secondaire text-primaire">{icone}</span>}
      <span className="flex flex-1 flex-col">
        <span className="font-semibold">{titre}</span>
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
