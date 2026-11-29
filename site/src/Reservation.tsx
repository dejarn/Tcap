import { useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, useSearchParams } from 'react-router-dom'
import { format, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Download, Loader2, Minus, PartyPopper, Plus, School, Ticket, type LucideIcon } from 'lucide-react'
import QrFictif from '@commun/composants/QrFictif'
import { dans } from '@commun/donnees/dates'
import { horaires } from '@commun/donnees/infos'
import { CONDITIONS_ANNULATION, codesPromo, offreParId, typesBillet } from '@commun/donnees/tarifs'
import type { FormuleSpeciale, OffreSpeciale, TypeBilletId, TypeOffreSpeciale } from '@commun/types'
import { Bouton, Logo, Manuscrit, Mascotte, Surtitre, URL_APP } from './ui'

// Parcours de réservation du site (docs/frontend.md §4) : tout se fait ici, sans passer par l'app.
// Trois façons de venir : entrée famille à la journée (enfant 6-10 ans et parent), anniversaire (payé en ligne),
// classe ou centre de loisirs (demande de devis simulée). `?offre=anniversaire|classe` présélectionne.

type Mode = 'journee' | TypeOffreSpeciale

const MODES: { id: Mode; libelle: string; icone: LucideIcon }[] = [
  { id: 'journee', libelle: 'Une journée', icone: Ticket },
  { id: 'anniversaire', libelle: 'Un anniversaire', icone: PartyPopper },
  { id: 'classe', libelle: 'Une classe ou un centre de loisirs', icone: School },
]

const JOURS = Array.from({ length: 28 }, (_, i) => dans(i + 1))

const euros = (n: number) =>
  n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 === 0 ? 0 : 2 })
const jourVisite = (iso: string) => format(parseISO(iso), 'EEEE d MMMM', { locale: fr })
const arrondi = (n: number) => Math.round(n * 100) / 100

/** Entrée famille : nombre d'entrées enfant et parent. */
type Entrees = Record<TypeBilletId, number>
const prixEntrees = (e: Entrees) => typesBillet.reduce((s, t) => s + t.prix * e[t.id], 0)

/** Famille de démo : remplit les coordonnées en un clic devant le jury. */
const DEMO = { prenom: 'Aurélie', nom: 'Guérin', email: 'aurelie.guerin@exemple.fr', structure: 'École Jean-Moulin (fictive)', fete: 'Lou' }

function Compteur({ libelle, valeur, onChange, min = 0, max }: { libelle: string; valeur: number; onChange: (v: number) => void; min?: number; max: number }) {
  const bouton = 'flex h-11 w-11 items-center justify-center rounded-pastille border-2 border-primaire text-primaire disabled:border-ligne disabled:text-texte-doux'
  return (
    <div className="flex items-center gap-2">
      <button type="button" className={bouton} onClick={() => onChange(valeur - 1)} disabled={valeur <= min} aria-label={`Retirer : ${libelle}`}>
        <Minus size={18} aria-hidden />
      </button>
      <span className="w-8 text-center text-lg font-bold" aria-live="polite" aria-label={`${valeur} ${libelle}`}>
        {valeur}
      </span>
      <button type="button" className={bouton} onClick={() => onChange(valeur + 1)} disabled={valeur >= max} aria-label={`Ajouter : ${libelle}`}>
        <Plus size={18} aria-hidden />
      </button>
    </div>
  )
}

function Champ({ id, libelle, valeur, onChange, type = 'text', autoComplete }: { id: string; libelle: string; valeur: string; onChange: (v: string) => void; type?: string; autoComplete?: string }) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1 font-bold">
      {libelle}
      <input
        id={id}
        type={type}
        required
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        className="min-h-12 rounded-petit border border-ligne bg-blanc px-4 font-normal"
      />
    </label>
  )
}

function Bloc({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-carte bg-surface p-6 shadow-carte md:p-7">
      <h2 className="text-2xl">{titre}</h2>
      {children}
    </div>
  )
}

const choix = (actif: boolean) =>
  `flex min-h-14 items-center gap-3 rounded-petit border-2 px-4 py-3 text-left ${actif ? 'border-primaire bg-secondaire' : 'border-ligne bg-blanc'}`

const modeInitial = (offre: string | null): Mode => (offre === 'anniversaire' || offre === 'classe' ? offre : 'journee')

export default function Reservation() {
  const [params] = useSearchParams()
  const [mode, setMode] = useState<Mode>(modeInitial(params.get('offre')))
  const offre: OffreSpeciale | null = mode === 'journee' ? null : offreParId(mode) ?? null
  const [etape, setEtape] = useState(0)
  const [date, setDate] = useState<string | null>(null)
  const [entrees, setEntrees] = useState<Entrees>({ enfant: 0, parent: 0 })
  const [formuleId, setFormuleId] = useState<string | null>(null)
  const [participants, setParticipants] = useState(() => offre?.min ?? 0)
  const [creneau, setCreneau] = useState<string | null>(null)
  const [saisieCode, setSaisieCode] = useState('')
  const [code, setCode] = useState<string | null>(null)
  const [messageCode, setMessageCode] = useState('')
  const [contact, setContact] = useState({ prenom: '', nom: '', email: '', structure: '', fete: '' })
  const [enCours, setEnCours] = useState(false)
  const [commande, setCommande] = useState<string | null>(null)

  const formule = offre?.formules.find((f) => f.id === formuleId) ?? null
  const promo = mode === 'journee' ? codesPromo.find((c) => c.code === code) ?? null : null
  const etapes = ['Date', offre ? 'Formule' : 'Billets', 'Coordonnées', offre?.reglement === 'demande' ? 'Demande' : 'Paiement']

  const changerMode = (m: Mode) => {
    setMode(m)
    setEtape(0)
    setFormuleId(null)
    setCreneau(null)
    const o = m === 'journee' ? null : offreParId(m)
    setParticipants(o?.min ?? 0)
    setCode(null)
    setMessageCode('')
  }

  // Le code promo s'applique aux entrées à la journée ; les offres spéciales ont leur prix par participant.
  const totaux = useMemo(() => {
    const brut = offre ? (formule?.prix ?? 0) * participants : prixEntrees(entrees)
    const remisePromo = promo ? (brut * promo.remise) / 100 : 0
    return { brut: arrondi(brut), remisePromo: arrondi(remisePromo), total: arrondi(brut - remisePromo) }
  }, [offre, formule, participants, entrees, promo])

  const contactValide =
    contact.prenom.trim() !== '' &&
    contact.nom.trim() !== '' &&
    /\S+@\S+\.\S+/.test(contact.email) &&
    (mode !== 'classe' || contact.structure.trim() !== '') &&
    (mode !== 'anniversaire' || contact.fete.trim() !== '')
  const choixValide = offre ? formule !== null && creneau !== null && participants >= offre.min : entrees.enfant > 0
  const suivantPossible = [date !== null, choixValide, contactValide, true][etape]

  const appliquerCode = () => {
    const trouve = codesPromo.find((c) => c.code === saisieCode.trim().toUpperCase())
    setCode(trouve?.code ?? null)
    setMessageCode(trouve ? `Code ${trouve.code} appliqué : ${trouve.libelle}.` : 'Code inconnu : vérifiez l’orthographe.')
  }

  const finaliser = () => {
    setEnCours(true)
    window.setTimeout(() => {
      setCommande(`TC-${Date.now().toString(36).toUpperCase().slice(-6)}`)
      setEnCours(false)
      window.scrollTo({ top: 0 })
    }, 1200)
  }

  const allerA = (i: number) => {
    setEtape(i)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const titre = mode === 'journee' ? 'Réserver une journée' : mode === 'anniversaire' ? 'Réserver un anniversaire' : 'Venir avec sa classe'

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-ligne bg-blanc/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <Link to="/" className="flex min-h-11 items-center" aria-label="Tcap’Club, retour au site">
            <Logo />
          </Link>
          <Link to="/" className="flex min-h-11 items-center gap-2 font-bold text-primaire">
            <ArrowLeft size={18} aria-hidden /> Retour au site
          </Link>
        </div>
      </header>

      <main className="min-h-screen bg-gradient-to-b from-degrade-debut via-degrade-milieu to-degrade-fin px-5 py-10 md:px-12 md:py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          {commande ? (
            <Confirmation
              commande={commande}
              mode={mode}
              date={date!}
              entrees={entrees}
              offre={offre}
              formule={formule}
              participants={participants}
              creneau={creneau}
              contact={contact}
              total={totaux.total}
            />
          ) : (
            <>
              <div className="flex flex-col gap-3">
                <Surtitre fonce>Billetterie · {offre?.reglement === 'demande' ? 'demande fictive' : 'paiement fictif'}</Surtitre>
                <h1 className="font-affiche text-4xl font-bold leading-tight md:text-6xl">{titre}</h1>
                <Manuscrit className="text-3xl md:text-4xl">Cap ou pas cap ?</Manuscrit>
              </div>

              <div role="radiogroup" aria-label="Type de réservation" className="grid gap-2 sm:grid-cols-3">
                {MODES.map(({ id, libelle, icone: Icone }) => (
                  <button key={id} type="button" role="radio" aria-checked={mode === id} onClick={() => changerMode(id)} className={choix(mode === id)}>
                    <Icone size={22} aria-hidden className="shrink-0 text-primaire" />
                    <span className="font-bold">{libelle}</span>
                  </button>
                ))}
              </div>

              <ol className="grid grid-cols-4 gap-2" aria-label="Étapes de la réservation">
                {etapes.map((e, i) => (
                  <li key={e} aria-current={i === etape ? 'step' : undefined}>
                    <button type="button" onClick={() => i < etape && allerA(i)} disabled={i >= etape} className="flex min-h-11 w-full flex-col gap-1 text-left text-sm">
                      <span className={`h-1.5 w-full rounded-pastille ${i <= etape ? 'bg-primaire' : 'bg-blanc'}`} />
                      <span className={i === etape ? 'font-bold' : 'text-texte-doux'}>
                        {i < etape ? <Check size={14} aria-hidden className="mr-1 inline" /> : `${i + 1}. `}
                        {e}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              <div className="grid items-start gap-6 md:grid-cols-[1fr_22rem]">
                <div className="flex flex-col gap-6">
                  {etape === 0 && (
                    <Bloc titre={offre ? 'Quel jour ?' : 'Quel jour venez-vous ?'}>
                      <div className="flex items-center gap-3">
                        <Mascotte pose="calendrier" taille="s" />
                        <p>
                          Le parc est ouvert de {horaires.ouverture} à {horaires.fermeture}.{' '}
                          {offre ? 'L’heure d’arrivée se choisit à l’étape suivante.' : 'Les billets sont datés et valables toute la journée.'}
                        </p>
                      </div>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7" role="group" aria-label="Date de la visite">
                        {JOURS.map((j) => {
                          const d = parseISO(j)
                          const choisi = date === j
                          return (
                            <button
                              key={j}
                              type="button"
                              onClick={() => setDate(j)}
                              aria-pressed={choisi}
                              aria-label={jourVisite(j)}
                              className={`flex min-h-16 flex-col items-center justify-center rounded-petit text-sm ${choisi ? 'bg-primaire text-blanc' : 'border border-ligne bg-blanc hover:border-primaire'}`}
                            >
                              <span className="text-xs first-letter:uppercase">{format(d, 'EEE', { locale: fr })}</span>
                              <span className="text-lg font-bold">{format(d, 'd')}</span>
                              <span className="text-xs">{format(d, 'MMM', { locale: fr })}</span>
                            </button>
                          )
                        })}
                      </div>
                    </Bloc>
                  )}

                  {etape === 1 && !offre && (
                    <>
                      <Bloc titre="Combien êtes-vous ?">
                        <div className="flex flex-col gap-4">
                          {typesBillet.map((t) => (
                            <div key={t.id} className="flex flex-wrap items-center justify-between gap-3">
                              <div className="flex flex-col">
                                <span className="font-bold">{t.nom}</span>
                                <span className="text-sm text-texte-doux">{t.detail}</span>
                                <span className="text-sm font-bold">
                                  {euros(t.prix)} par {t.id}
                                </span>
                              </div>
                              <Compteur libelle={t.nom} valeur={entrees[t.id]} max={t.id === 'enfant' ? 10 : 4} onChange={(v) => setEntrees({ ...entrees, [t.id]: v })} />
                            </div>
                          ))}
                          <p className="text-sm text-texte-doux">Le parc est pensé pour les enfants de 6 à 10 ans : au moins une entrée enfant par réservation.</p>
                        </div>
                      </Bloc>

                      <Bloc titre="Un code promo ?">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                          <label htmlFor="code" className="flex flex-1 flex-col gap-1 font-bold">
                            Votre code
                            <input
                              id="code"
                              value={saisieCode}
                              onChange={(e) => setSaisieCode(e.target.value)}
                              placeholder="Ex. CAPY10"
                              className="min-h-12 rounded-petit border border-ligne bg-blanc px-4 font-normal uppercase"
                            />
                          </label>
                          <button type="button" onClick={appliquerCode} className="min-h-12 rounded-bouton border-2 border-primaire bg-blanc px-6 font-bold text-primaire hover:bg-secondaire">
                            Appliquer
                          </button>
                        </div>
                        <p role="status" className={`text-sm ${promo ? 'text-succes' : 'text-texte-doux'}`}>
                          {messageCode}
                        </p>
                      </Bloc>
                    </>
                  )}

                  {etape === 1 && offre && (
                    <>
                      <Bloc titre="Quelle formule ?">
                        <p className="text-texte-doux">{offre.accroche}</p>
                        <div role="radiogroup" aria-label="Formule" className="grid gap-3 sm:grid-cols-2">
                          {offre.formules.map((f) => (
                            <button key={f.id} type="button" role="radio" aria-checked={formuleId === f.id} onClick={() => setFormuleId(f.id)} className={`${choix(formuleId === f.id)} flex-col items-start`}>
                              <span className="font-bold">
                                {f.nom} · {euros(f.prix)} par {offre.participant}
                              </span>
                              <ul className="flex list-disc flex-col gap-0.5 pl-5 text-sm">
                                {f.inclus.map((x) => (
                                  <li key={x}>{x}</li>
                                ))}
                              </ul>
                            </button>
                          ))}
                        </div>
                      </Bloc>
                      <Bloc titre={`Combien d’${offre.participant}s ?`}>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-sm text-texte-doux">
                            De {offre.min} à {offre.max} {offre.participant}s.{mode === 'anniversaire' ? ' Le héros du jour compte dans le groupe.' : ' Les accompagnateurs du groupe entrent gratuitement.'}
                          </p>
                          <Compteur libelle={`${offre.participant}(s)`} valeur={participants} min={offre.min} max={offre.max} onChange={setParticipants} />
                        </div>
                      </Bloc>
                      <Bloc titre="Heure d’arrivée">
                        <div role="radiogroup" aria-label="Heure d’arrivée" className="flex flex-wrap gap-2">
                          {offre.creneaux.map((h) => (
                            <button key={h} type="button" role="radio" aria-checked={creneau === h} onClick={() => setCreneau(h)} className={`${choix(creneau === h)} font-bold`}>
                              {h}
                            </button>
                          ))}
                        </div>
                      </Bloc>
                    </>
                  )}

                  {etape === 2 && (
                    <Bloc titre="Vos coordonnées">
                      <p className="text-texte-doux">
                        {mode === 'classe' ? 'Pour vous envoyer le devis.' : 'Pour vous envoyer les billets.'} Maquette : rien n’est transmis ni enregistré.
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Champ id="prenom" libelle="Prénom" valeur={contact.prenom} onChange={(v) => setContact({ ...contact, prenom: v })} autoComplete="given-name" />
                        <Champ id="nom" libelle="Nom" valeur={contact.nom} onChange={(v) => setContact({ ...contact, nom: v })} autoComplete="family-name" />
                      </div>
                      <Champ id="email-resa" libelle="E-mail" type="email" valeur={contact.email} onChange={(v) => setContact({ ...contact, email: v })} autoComplete="email" />
                      {mode === 'anniversaire' && (
                        <Champ id="fete" libelle="Prénom de l’enfant qui fête son anniversaire" valeur={contact.fete} onChange={(v) => setContact({ ...contact, fete: v })} />
                      )}
                      {mode === 'classe' && (
                        <Champ id="structure" libelle="École ou centre de loisirs" valeur={contact.structure} onChange={(v) => setContact({ ...contact, structure: v })} autoComplete="organization" />
                      )}
                      <button type="button" onClick={() => setContact(DEMO)} className="min-h-11 w-fit font-bold text-primaire underline">
                        Remplir avec la famille de démo
                      </button>
                    </Bloc>
                  )}

                  {etape === 3 && (
                    <Bloc titre={offre?.reglement === 'demande' ? 'Envoyer la demande' : 'Paiement'}>
                      {offre?.reglement === 'demande' ? (
                        <p>
                          Demande au nom de <strong>{contact.prenom} {contact.nom}</strong> ({contact.structure}). Nous vous répondons sous 48 h avec un devis à{' '}
                          <strong>{contact.email}</strong>, à régler par l’établissement après la sortie.
                        </p>
                      ) : (
                        <>
                          <p>
                            Commande au nom de <strong>{contact.prenom} {contact.nom}</strong>, billets envoyés à <strong>{contact.email}</strong>.
                          </p>
                          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                            {CONDITIONS_ANNULATION.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        </>
                      )}
                      <p className="rounded-petit bg-info-clair p-3 text-sm text-info">
                        Maquette : {offre?.reglement === 'demande' ? 'aucune demande n’est réellement envoyée.' : 'aucun paiement réel n’est effectué et aucune donnée bancaire n’est demandée.'}
                      </p>
                      <button
                        type="button"
                        onClick={finaliser}
                        disabled={enCours}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-bouton bg-primaire px-6 font-bold text-blanc hover:bg-primaire-fonce disabled:opacity-70"
                      >
                        {enCours && <Loader2 size={20} aria-hidden className="animate-spin" />}
                        {enCours ? 'Envoi en cours…' : offre?.reglement === 'demande' ? 'Envoyer la demande (démo)' : `Payer ${euros(totaux.total)} (démo)`}
                      </button>
                    </Bloc>
                  )}

                  <div className="flex flex-wrap justify-between gap-3">
                    {etape > 0 ? (
                      <button type="button" onClick={() => allerA(etape - 1)} className="inline-flex min-h-12 items-center gap-2 rounded-bouton border-2 border-primaire bg-blanc px-6 font-bold text-primaire">
                        <ArrowLeft size={18} aria-hidden /> Retour
                      </button>
                    ) : (
                      <span />
                    )}
                    {etape < 3 && (
                      <button
                        type="button"
                        onClick={() => allerA(etape + 1)}
                        disabled={!suivantPossible}
                        className="inline-flex min-h-12 items-center gap-2 rounded-bouton bg-primaire px-6 font-bold text-blanc hover:bg-primaire-fonce disabled:bg-placeholder-fonce"
                      >
                        Continuer <ArrowRight size={18} aria-hidden />
                      </button>
                    )}
                  </div>
                </div>

                <Recapitulatif date={date} entrees={entrees} offre={offre} formule={formule} participants={participants} creneau={creneau} totaux={totaux} promo={promo} />
              </div>
            </>
          )}
        </div>
      </main>
    </>
  )
}

function Recapitulatif({
  date,
  entrees,
  offre,
  formule,
  participants,
  creneau,
  totaux,
  promo,
}: {
  date: string | null
  entrees: Entrees
  offre: OffreSpeciale | null
  formule: FormuleSpeciale | null
  participants: number
  creneau: string | null
  totaux: { brut: number; remisePromo: number; total: number }
  promo: (typeof codesPromo)[number] | null
}) {
  return (
    <aside aria-label="Récapitulatif" className="flex flex-col gap-3 rounded-carte bg-secondaire p-6 md:sticky md:top-24">
      <h2 className="font-manuscrit text-4xl font-bold leading-none tracking-normal">{offre ? offre.nom : 'Votre journée'}</h2>
      <p className="font-bold first-letter:uppercase">
        {date ? jourVisite(date) : 'Date à choisir'}
        {creneau && ` · ${creneau}`}
      </p>
      {offre ? (
        formule ? (
          <p className="flex justify-between gap-2 text-sm">
            <span>
              {participants} × {formule.nom}
            </span>
            <span>{euros(formule.prix * participants)}</span>
          </p>
        ) : (
          <p className="text-sm text-texte-doux">Formule à choisir.</p>
        )
      ) : entrees.enfant + entrees.parent === 0 ? (
        <p className="text-sm text-texte-doux">Aucun billet pour l’instant.</p>
      ) : (
        typesBillet
          .filter((t) => entrees[t.id] > 0)
          .map((t) => (
            <p key={t.id} className="flex justify-between gap-2 text-sm">
              <span>
                {entrees[t.id]} × {t.nom}
              </span>
              <span>{euros(t.prix * entrees[t.id])}</span>
            </p>
          ))
      )}
      {promo && totaux.remisePromo > 0 && (
        <p className="flex justify-between text-sm font-bold text-succes">
          <span>Code {promo.code}</span>
          <span>-{euros(totaux.remisePromo)}</span>
        </p>
      )}
      <p className="flex justify-between border-t border-primaire/30 pt-3 text-lg font-bold">
        <span>{offre?.reglement === 'demande' ? 'Estimation' : 'Total'}</span>
        <span>{euros(totaux.total)}</span>
      </p>
      <p className="text-xs text-texte-doux">Prix indicatifs (maquette).</p>
    </aside>
  )
}

function Confirmation({
  commande,
  mode,
  date,
  entrees,
  offre,
  formule,
  participants,
  creneau,
  contact,
  total,
}: {
  commande: string
  mode: Mode
  date: string
  entrees: Entrees
  offre: OffreSpeciale | null
  formule: FormuleSpeciale | null
  participants: number
  creneau: string | null
  contact: { prenom: string; nom: string; email: string; structure: string; fete: string }
  total: number
}) {
  // Entrées : un billet nominatif numéroté par personne. Anniversaire : un billet de groupe.
  const billets =
    mode === 'journee'
      ? typesBillet.flatMap((t) =>
          Array.from({ length: entrees[t.id] }, (_, i) => ({ id: `${commande}-${t.id}-${i + 1}`, libelle: `${t.nom} n° ${i + 1}` })),
        )
      : mode === 'anniversaire'
        ? [{ id: `${commande}-anniversaire`, libelle: `Anniversaire de ${contact.fete} · ${participants} enfants` }]
        : []

  if (mode === 'classe') {
    return (
      <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-3">
          <Surtitre fonce>Demande {commande} · envoyée</Surtitre>
          <h1 className="font-affiche text-4xl font-bold leading-tight md:text-6xl">Merci, {contact.prenom} !</h1>
          <p className="max-w-2xl text-lg">
            Votre demande pour <strong>{contact.structure}</strong> est bien partie : {formule?.nom}, {participants} élèves, le <strong>{jourVisite(date)}</strong> à {creneau}. Estimation : {euros(total)}.
            Nous vous répondons sous 48 h avec un devis à {contact.email} (démo : aucun e-mail n’est parti).
          </p>
          <Manuscrit className="text-3xl md:text-4xl">Cap ou pas cap ?</Manuscrit>
          <div>
            <Bouton href="/" variante="secondaire">
              Retour au site
            </Bouton>
          </div>
        </div>
        <Mascotte pose="calendrier" taille="l" />
      </div>
    )
  }

  return (
    <>
      <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-3">
          <Surtitre fonce>Commande {commande} · confirmée</Surtitre>
          <h1 className="font-affiche text-4xl font-bold leading-tight md:text-6xl">C’est réservé, {contact.prenom} !</h1>
          <p className="max-w-2xl text-lg">
            Rendez-vous le <strong>{jourVisite(date)}</strong> {creneau ? `à ${creneau}` : `dès ${horaires.ouverture}`}
            {offre && formule && ` pour l’${formule.nom}`}. Vos billets ont été envoyés à {contact.email} (démo : aucun e-mail n’est parti). Total payé : {euros(total)}.
          </p>
          <Manuscrit className="text-3xl md:text-4xl">{mode === 'anniversaire' ? `Joyeux anniversaire, ${contact.fete} !` : 'Prêts à oser ?'}</Manuscrit>
        </div>
        <Mascotte pose="reussite" taille="l" />
      </div>

      <section aria-labelledby="titre-billets" className="flex flex-col gap-4">
        <h2 id="titre-billets" className="text-2xl">
          {billets.length > 1 ? 'Vos billets' : 'Votre billet'}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {billets.map((b) => (
            <li key={b.id} className="flex items-center gap-4 rounded-carte bg-surface p-5 shadow-carte">
              <QrFictif valeur={b.id} className="h-24 w-24 shrink-0" />
              <div className="flex flex-col">
                <span className="font-bold">{b.libelle}</span>
                <span className="text-sm first-letter:uppercase text-texte-doux">{jourVisite(date)}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => window.print()} className="inline-flex min-h-12 items-center gap-2 rounded-bouton bg-primaire px-6 font-bold text-blanc hover:bg-primaire-fonce">
            <Download size={18} aria-hidden /> Télécharger en PDF
          </button>
          <Bouton href="/" variante="secondaire">
            Retour au site
          </Bouton>
        </div>
      </section>

      <div className="flex flex-col gap-3 rounded-carte bg-surface p-6 shadow-carte md:flex-row md:items-center md:justify-between md:p-7">
        <div>
          <p className="font-manuscrit text-3xl font-bold">Et le jour J ?</p>
          <p className="max-w-xl">L’app compagnon vous guide dans le parc : carte, temps d’attente, programme et badges de courage pour chaque enfant.</p>
        </div>
        <Bouton href={URL_APP} externe>
          Découvrir l’app (démo) <ArrowUpRight size={18} aria-hidden />
        </Bouton>
      </div>

      {/* Version imprimable (PDF via l'impression du navigateur) */}
      {createPortal(
        <div className="zone-impression hidden p-8 font-texte text-texte">
          <h1 className="text-2xl font-bold">Tcap’Club · Commande {commande}</h1>
          <p className="mt-2">
            {contact.prenom} {contact.nom} · {jourVisite(date)} · {creneau ?? `${horaires.ouverture} – ${horaires.fermeture}`}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6">
            {billets.map((b) => (
              <div key={b.id} className="flex items-center gap-4 border border-ligne p-4">
                <QrFictif valeur={b.id} className="h-32 w-32" />
                <p>{b.libelle}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm">Maquette : billets fictifs.</p>
        </div>,
        document.body,
      )}
    </>
  )
}

