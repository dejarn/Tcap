import type { ReactNode } from 'react'
import logoTcapClub from '../assets/logo-tcapclub.png'

// Briques de marque du design system (docs/design.md §2), partagées par le site et l'app :
// logo de la couverture, écriture manuscrite, surtitre bleu, numéro « 01 », étiquette orange, autocollant.

const TAILLES_LOGO = { xs: 'h-7', s: 'h-9 md:h-10', m: 'h-12 md:h-14' }

/** Logo de la couverture du deck (capybara + « Tcap’Club », liseré blanc). */
export function Logo({ taille = 's', className = '' }: { taille?: keyof typeof TAILLES_LOGO; className?: string }) {
  return <img src={logoTcapClub} alt="Tcap’Club" className={`w-auto ${TAILLES_LOGO[taille]} ${className}`} />
}

/** Écriture manuscrite (« Cap ou pas cap ? »). Jamais pour un paragraphe. */
export function Manuscrit({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`font-manuscrit font-bold leading-tight ${className}`}>{children}</span>
}

/** Surtitre bleu en capitales (« LA SOLUTION »). Prop `fonce` sur le dégradé (contraste AA). */
export function Surtitre({ children, fonce }: { children: ReactNode; fonce?: boolean }) {
  return <span className={`text-sm font-bold uppercase tracking-wide ${fonce ? 'text-primaire-fonce' : 'text-primaire'}`}>{children}</span>
}

/** Numéro de carte « 01 », « 02 »… en bleu (diapo 4). */
export function Numero({ n }: { n: number }) {
  return <span className="text-lg font-bold text-primaire">{String(n).padStart(2, '0')}</span>
}

/** Étiquette manuscrite orange en haut à droite des cartes (« badge « Grande Voix » »). */
export function Etiquette({ children }: { children: ReactNode }) {
  return <span className="font-manuscrit text-xl font-bold leading-none text-accent-texte">{children}</span>
}

const TAILLES_AUTOCOLLANT = {
  s: 'h-24 w-24 text-2xl',
  m: 'h-28 w-28 text-2xl md:h-32 md:w-32 md:text-3xl',
}

/** Autocollant rond et penché, orange, en écriture manuscrite. Décoratif. */
export function Autocollant({ children, taille = 'm', className = '' }: { children: ReactNode; taille?: keyof typeof TAILLES_AUTOCOLLANT; className?: string }) {
  return (
    <span
      aria-hidden
      className={`flex rotate-12 items-center justify-center rounded-pastille bg-accent p-3 text-center font-manuscrit font-bold leading-none text-texte shadow-autocollant ${TAILLES_AUTOCOLLANT[taille]} ${className}`}
    >
      {children}
    </span>
  )
}
