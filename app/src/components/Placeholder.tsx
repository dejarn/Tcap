import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

// Briques de maquette en fil de fer : blocs gris et libellés génériques, à remplacer par le vrai contenu.

const HAUTEURS = { s: 'h-16', m: 'h-28', l: 'h-44', xl: 'h-72' }

export function Bloc({ libelle = 'Bloc', hauteur = 'm' }: { libelle?: string; hauteur?: keyof typeof HAUTEURS }) {
  return (
    <div
      className={`flex items-center justify-center rounded-carte border border-dashed border-placeholder-fonce bg-placeholder text-sm text-texte-doux ${HAUTEURS[hauteur]}`}
    >
      {libelle}
    </div>
  )
}

export function Section({ titre = 'Titre de section', children }: { titre?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-titre text-base font-semibold">{titre}</h2>
      {children}
    </section>
  )
}

export function LignesTexte({ nombre = 2 }: { nombre?: number }) {
  const largeurs = ['w-full', 'w-5/6', 'w-2/3', 'w-3/4']
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      {Array.from({ length: nombre }, (_, i) => (
        <div key={i} className={`h-3 rounded-pastille bg-placeholder ${largeurs[i % largeurs.length]}`} />
      ))}
    </div>
  )
}

/** Élément de liste : vignette, deux lignes, éventuellement cliquable. */
export function ElementListe({ titre = 'Élément', vers }: { titre?: string; vers?: string }) {
  const contenu = (
    <>
      <div className="h-12 w-12 shrink-0 rounded-bouton bg-placeholder" aria-hidden />
      <div className="flex flex-1 flex-col gap-1">
        <span className="text-sm font-medium">{titre}</span>
        <div className="h-2.5 w-2/3 rounded-pastille bg-placeholder" aria-hidden />
      </div>
    </>
  )
  const classes = 'flex min-h-16 items-center gap-3 rounded-carte bg-surface p-3 shadow-carte'
  return vers ? (
    <Link to={vers} className={classes}>
      {contenu}
    </Link>
  ) : (
    <div className={classes}>{contenu}</div>
  )
}

const STYLES_BOUTON = {
  principal: 'bg-primaire text-surface',
  secondaire: 'border border-ligne bg-surface text-texte',
}

interface PropsBouton {
  children: ReactNode
  vers?: string
  onClick?: () => void
  variante?: keyof typeof STYLES_BOUTON
}

export function Bouton({ children, vers, onClick, variante = 'principal' }: PropsBouton) {
  const classes = `flex min-h-12 w-full items-center justify-center rounded-bouton px-4 font-semibold ${STYLES_BOUTON[variante]}`
  return vers ? (
    <Link to={vers} className={classes}>
      {children}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

/** Puces horizontales (filtres, sélecteur de membre…). */
export function Puces({ libelles, actif = 0 }: { libelles: string[]; actif?: number }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {libelles.map((l, i) => (
        <span
          key={l}
          className={`flex min-h-11 shrink-0 items-center rounded-pastille px-4 text-sm ${
            i === actif ? 'bg-primaire text-surface' : 'border border-ligne bg-surface'
          }`}
        >
          {l}
        </span>
      ))}
    </div>
  )
}
