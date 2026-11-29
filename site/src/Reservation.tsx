import { useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, useSearchParams } from 'react-router-dom'
import { format, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Download, Loader2, Minus, Plus, Zap } from 'lucide-react'
import QrFictif from '@commun/composants/QrFictif'
import { dans } from '@commun/donnees/dates'
import { horaires } from '@commun/donnees/infos'
import { avantagesPass, formules } from '@commun/donnees/pass'
import { CONDITIONS_ANNULATION, codesPromo, REMISE_PASS, typesBillet } from '@commun/donnees/tarifs'
import type { Formule, TypeBilletId } from '@commun/types'

type FormuleId = Formule['id']
import { Bouton, Logo, Manuscrit, Mascotte, Surtitre, URL_APP } from './ui'

// Parcours de réservation du site (docs/frontend.md §4) : tout se fait ici, sans passer par l'app.
// Date → billets → coordonnées → paiement fictif → confirmation avec billets et QR codes.

const ETAPES = ['Date', 'Billets', 'Coordonnées', 'Paiement']
const JOURS = Array.from({ length: 28 }, (_, i) => dans(i + 1))
const GROUPE_MIN = 10

const euros = (n: number) =>
  n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 === 0 ? 0 : 2 })
const jourVisite = (iso: string) => format(parseISO(iso), 'EEEE d MMMM', { locale: fr })
const arrondi = (n: number) => Math.round(n * 100) / 100

/** Famille de démo : remplit les coordonnées en un clic devant le jury. */
const DEMO = { prenom: 'Aurélie', nom: 'Guérin', email: 'aurelie.guerin@exemple.fr' }

type Quantites = Record<TypeBilletId, number>

function Compteur({ libelle, valeur, onChange, max }: { libelle: string; valeur: number; onChange: (v: number) => void; max: number }) {
  const bouton = 'flex h-11 w-11 items-center justify-center rounded-pastille border-2 border-primaire text-primaire disabled:border-ligne disabled:text-texte-doux'
  return (
    <div className="flex items-center gap-2">
      <button type="button" className={bouton} onClick={() => onChange(valeur - 1)} disabled={valeur === 0} aria-label={`Retirer un billet ${libelle}`}>
        <Minus size={18} aria-hidden />
      </button>
      <span className="w-8 text-center text-lg font-bold" aria-live="polite" aria-label={`${valeur} billet(s) ${libelle}`}>
        {valeur}
      </span>
      <button type="button" className={bouton} onClick={() => onChange(valeur + 1)} disabled={valeur >= max} aria-label={`Ajouter un billet ${libelle}`}>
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

export default function Reservation() {
  const [params] = useSearchParams()
  const [etape, setEtape] = useState(0)
  const [date, setDate] = useState<string | null>(null)
  const [quantites, setQuantites] = useState<Quantites>({ adulte: 0, enfant: 0, gratuit: 0, groupe: 0, vip: 0 })
  const [pass, setPass] = useState<FormuleId | null>(params.get('pass') === 'annuel' || params.get('pass') === 'mensuel' ? (params.get('pass') as FormuleId) : null)
  const [saisieCode, setSaisieCode] = useState('')
  const [code, setCode] = useState<string | null>(null)
  const [messageCode, setMessageCode] = useState('')
  const [contact, setContact] = useState({ prenom: '', nom: '', email: '' })
  const [enCours, setEnCours] = useState(false)
  const [commande, setCommande] = useState<string | null>(null)

  const nombre = Object.values(quantites).reduce((s, n) => s + n, 0)
  const groupeInvalide = quantites.groupe > 0 && quantites.groupe < GROUPE_MIN
  const formule = formules.find((f) => f.id === pass) ?? null
  const promo = codesPromo.find((c) => c.code === code) ?? null

  // Mêmes règles que le panier de l'app : Paulo Pass (-20 % billets), puis code promo sur les billets.
  const totaux = useMemo(() => {
    const billets = typesBillet.reduce((s, t) => s + t.prix * quantites[t.id], 0)
    const remisePass = formule ? (billets * REMISE_PASS) / 100 : 0
    const remisePromo = promo ? ((billets - remisePass) * promo.remise) / 100 : 0
    const prixPass = formule?.prix ?? 0
    return {
      billets: arrondi(billets),
      remisePass: arrondi(remisePass),
      remisePromo: arrondi(remisePromo),
      prixPass,
      total: arrondi(billets - remisePass - remisePromo + prixPass),
      economiePass: arrondi((billets * REMISE_PASS) / 100),
    }
  }, [quantites, formule, promo])

  const contactValide = contact.prenom.trim() !== '' && contact.nom.trim() !== '' && /\S+@\S+\.\S+/.test(contact.email)
  const suivantPossible = [date !== null, nombre > 0 && !groupeInvalide, contactValide, true][etape]

  const appliquerCode = () => {
    const trouve = codesPromo.find((c) => c.code === saisieCode.trim().toUpperCase())
    setCode(trouve?.code ?? null)
    setMessageCode(trouve ? `Code ${trouve.code} appliqué : ${trouve.libelle}.` : 'Code inconnu : vérifiez l’orthographe.')
  }

  const payer = () => {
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

  /** Billets nominatifs numérotés, pour la confirmation et le PDF. */
  const billetsEmis = typesBillet.flatMap((t) =>
    Array.from({ length: quantites[t.id] }, (_, i) => ({ id: `${commande}-${t.id}-${i + 1}`, type: t, numero: i + 1 })),
  )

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
            <Confirmation commande={commande} date={date!} billets={billetsEmis} contact={contact} formule={formule} total={totaux.total} />
          ) : (
            <>
              <div className="flex flex-col gap-3">
                <Surtitre fonce>Billetterie · paiement fictif</Surtitre>
                <h1 className="font-affiche text-4xl font-bold leading-tight md:text-6xl">Réserver une journée</h1>
                <Manuscrit className="text-3xl md:text-4xl">Cap ou pas cap ?</Manuscrit>
              </div>

              <ol className="grid grid-cols-4 gap-2" aria-label="Étapes de la réservation">
                {ETAPES.map((e, i) => (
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
                    <Bloc titre="Quel jour venez-vous ?">
                      <div className="flex items-center gap-3">
                        <Mascotte pose="calendrier" taille="s" />
                        <p>
                          Le parc est ouvert de {horaires.ouverture} à {horaires.fermeture}. Les billets sont datés et valables toute la journée.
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

                  {etape === 1 && (
                    <>
                      <Bloc titre="Combien êtes-vous ?">
                        <ul className="flex flex-col divide-y divide-ligne">
                          {typesBillet.map((t) => (
                            <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                              <div className="flex flex-col">
                                <span className="flex items-center gap-2 font-bold">
                                  {t.nom}
                                  {t.coupeFile && (
                                    <span className="inline-flex items-center gap-1 rounded-pastille bg-secondaire px-2 py-0.5 text-xs text-primaire-fonce">
                                      <Zap size={12} aria-hidden /> Coupe-file
                                    </span>
                                  )}
                                </span>
                                <span className="text-sm text-texte-doux">{t.detail}</span>
                                <span className="text-sm font-bold">{t.prix === 0 ? 'Gratuit' : euros(t.prix)}</span>
                              </div>
                              <Compteur libelle={t.nom} valeur={quantites[t.id]} max={t.id === 'groupe' ? 40 : 10} onChange={(v) => setQuantites({ ...quantites, [t.id]: v })} />
                            </li>
                          ))}
                        </ul>
                        {groupeInvalide && (
                          <p role="alert" className="rounded-petit bg-alerte-clair p-3 text-sm text-alerte">
                            Le tarif groupe s’applique à partir de {GROUPE_MIN} personnes.
                          </p>
                        )}
                      </Bloc>

                      <Bloc titre="Paulo Pass : revenez oser toute l’année">
                        <p>
                          -{REMISE_PASS} % sur ces billets{totaux.economiePass > 0 && <> (soit <strong>{euros(totaux.economiePass)}</strong> d’économie aujourd’hui)</>}, coupe-file et accès prioritaire aux ateliers.
                        </p>
                        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                          {avantagesPass.map((a) => (
                            <li key={a.titre}>
                              <strong>{a.titre}</strong> : {a.texte}
                            </li>
                          ))}
                        </ul>
                        <div role="radiogroup" aria-label="Paulo Pass" className="grid gap-2 sm:grid-cols-3">
                          <button type="button" role="radio" aria-checked={pass === null} onClick={() => setPass(null)} className={choix(pass === null)}>
                            <span className="font-bold">Sans Pass</span>
                          </button>
                          {formules.map((f) => (
                            <button key={f.id} type="button" role="radio" aria-checked={pass === f.id} onClick={() => setPass(f.id)} className={choix(pass === f.id)}>
                              <span className="flex flex-col">
                                <span className="font-bold">
                                  {f.nom} · {euros(f.prix)} {f.periode}
                                </span>
                                <span className="text-sm text-texte-doux">{f.detail}</span>
                              </span>
                            </button>
                          ))}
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
                              placeholder="Ex. PAULO10"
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

                  {etape === 2 && (
                    <Bloc titre="Vos coordonnées">
                      <p className="text-texte-doux">Pour vous envoyer les billets. Maquette : rien n’est transmis ni enregistré.</p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Champ id="prenom" libelle="Prénom" valeur={contact.prenom} onChange={(v) => setContact({ ...contact, prenom: v })} autoComplete="given-name" />
                        <Champ id="nom" libelle="Nom" valeur={contact.nom} onChange={(v) => setContact({ ...contact, nom: v })} autoComplete="family-name" />
                      </div>
                      <Champ id="email-resa" libelle="E-mail" type="email" valeur={contact.email} onChange={(v) => setContact({ ...contact, email: v })} autoComplete="email" />
                      <button type="button" onClick={() => setContact(DEMO)} className="min-h-11 w-fit font-bold text-primaire underline">
                        Remplir avec la famille de démo
                      </button>
                    </Bloc>
                  )}

                  {etape === 3 && (
                    <Bloc titre="Paiement">
                      <p>
                        Commande au nom de <strong>{contact.prenom} {contact.nom}</strong>, billets envoyés à <strong>{contact.email}</strong>.
                      </p>
                      <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                        {CONDITIONS_ANNULATION.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                      <p className="rounded-petit bg-info-clair p-3 text-sm text-info">
                        Maquette : aucun paiement réel n’est effectué et aucune donnée bancaire n’est demandée.
                      </p>
                      <button
                        type="button"
                        onClick={payer}
                        disabled={enCours}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-bouton bg-primaire px-6 font-bold text-blanc hover:bg-primaire-fonce disabled:opacity-70"
                      >
                        {enCours && <Loader2 size={20} aria-hidden className="animate-spin" />}
                        {enCours ? 'Paiement en cours…' : `Payer ${euros(totaux.total)} (démo)`}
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

                <Recapitulatif date={date} quantites={quantites} totaux={totaux} formule={formule} promo={promo} />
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
  quantites,
  totaux,
  formule,
  promo,
}: {
  date: string | null
  quantites: Quantites
  totaux: { billets: number; remisePass: number; remisePromo: number; prixPass: number; total: number }
  formule: (typeof formules)[number] | null
  promo: (typeof codesPromo)[number] | null
}) {
  const lignes = typesBillet.filter((t) => quantites[t.id] > 0)
  return (
    <aside aria-label="Récapitulatif" className="flex flex-col gap-3 rounded-carte bg-secondaire p-6 md:sticky md:top-24">
      <h2 className="font-manuscrit text-4xl font-bold leading-none tracking-normal">Votre journée</h2>
      <p className="font-bold first-letter:uppercase">{date ? jourVisite(date) : 'Date à choisir'}</p>
      {lignes.length === 0 ? (
        <p className="text-sm text-texte-doux">Aucun billet pour l’instant.</p>
      ) : (
        <ul className="flex flex-col gap-1 text-sm">
          {lignes.map((t) => (
            <li key={t.id} className="flex justify-between gap-2">
              <span>
                {quantites[t.id]} × {t.nom}
              </span>
              <span>{t.prix === 0 ? 'Gratuit' : euros(t.prix * quantites[t.id])}</span>
            </li>
          ))}
        </ul>
      )}
      {totaux.remisePass > 0 && (
        <p className="flex justify-between text-sm font-bold text-succes">
          <span>Remise Paulo Pass</span>
          <span>-{euros(totaux.remisePass)}</span>
        </p>
      )}
      {promo && totaux.remisePromo > 0 && (
        <p className="flex justify-between text-sm font-bold text-succes">
          <span>Code {promo.code}</span>
          <span>-{euros(totaux.remisePromo)}</span>
        </p>
      )}
      {formule && (
        <p className="flex justify-between text-sm">
          <span>Paulo Pass {formule.nom.toLowerCase()}</span>
          <span>{euros(formule.prix)}</span>
        </p>
      )}
      <p className="flex justify-between border-t border-primaire/30 pt-3 text-lg font-bold">
        <span>Total</span>
        <span>{euros(totaux.total)}</span>
      </p>
      <p className="text-xs text-texte-doux">Prix indicatifs (maquette).</p>
    </aside>
  )
}

function Confirmation({
  commande,
  date,
  billets,
  contact,
  formule,
  total,
}: {
  commande: string
  date: string
  billets: { id: string; type: (typeof typesBillet)[number]; numero: number }[]
  contact: { prenom: string; nom: string; email: string }
  formule: (typeof formules)[number] | null
  total: number
}) {
  return (
    <>
      <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-3">
          <Surtitre fonce>Commande {commande} · confirmée</Surtitre>
          <h1 className="font-affiche text-4xl font-bold leading-tight md:text-6xl">C’est réservé, {contact.prenom} !</h1>
          <p className="max-w-2xl text-lg">
            Rendez-vous le <strong>{jourVisite(date)}</strong> dès {horaires.ouverture}. Vos billets ont été envoyés à {contact.email} (démo : aucun e-mail n’est parti).
            {formule && ` Votre Paulo Pass ${formule.nom.toLowerCase()} est actif.`} Total payé : {euros(total)}.
          </p>
          <Manuscrit className="text-3xl md:text-4xl">Prêts à oser ?</Manuscrit>
        </div>
        <Mascotte pose="reussite" taille="l" />
      </div>

      <section aria-labelledby="titre-billets" className="flex flex-col gap-4">
        <h2 id="titre-billets" className="text-2xl">
          Vos billets
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {billets.map((b) => (
            <li key={b.id} className="flex items-center gap-4 rounded-carte bg-surface p-5 shadow-carte">
              <QrFictif valeur={b.id} className="h-24 w-24 shrink-0" />
              <div className="flex flex-col">
                <span className="font-bold">
                  Billet {b.type.nom} n° {b.numero}
                </span>
                <span className="text-sm first-letter:uppercase text-texte-doux">{jourVisite(date)}</span>
                {b.type.coupeFile && (
                  <span className="mt-1 inline-flex w-fit items-center gap-1 rounded-pastille bg-secondaire px-2 py-0.5 text-xs text-primaire-fonce">
                    <Zap size={12} aria-hidden /> Coupe-file
                  </span>
                )}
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
            {contact.prenom} {contact.nom} · {jourVisite(date)} · {horaires.ouverture} – {horaires.fermeture}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6">
            {billets.map((b) => (
              <div key={b.id} className="flex items-center gap-4 border border-ligne p-4">
                <QrFictif valeur={b.id} className="h-32 w-32" />
                <p>
                  Billet {b.type.nom} n° {b.numero}
                </p>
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
