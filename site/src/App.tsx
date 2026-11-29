import { useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Backpack,
  BookOpen,
  CalendarDays,
  Clock,
  Footprints,
  GraduationCap,
  Map,
  Phone,
  QrCode,
  Rocket,
  Sprout,
  Ticket,
  Timer,
  Users,
  Utensils,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import logo from '@commun/assets/logo-paulo.svg'
import { attractions } from '@commun/donnees/attractions'
import { acces, accessibilite, faq, horaires } from '@commun/donnees/infos'
import { avantagesPass, formules } from '@commun/donnees/pass'
import { spectacles } from '@commun/donnees/spectacles'
import { REMISE_PASS, typesBillet } from '@commun/donnees/tarifs'
import { LIBELLES_NIVEAU, NIVEAUX, zones } from '@commun/donnees/zones'
import type { Niveau, ZoneId } from '@commun/types'
import { Autocollant, Bandeau, Bouton, Mascotte, Pilule, Section, Surtitre, URL_APP } from './ui'

// Landing page du parc (docs/frontend.md §4) : une seule page, sections ancrées.

const RESERVER = `${URL_APP}/billets/acheter`

const euros = (n: number) =>
  n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 === 0 ? 0 : 2 })

const NAV = [
  { href: '#concept', libelle: 'Le concept' },
  { href: '#zones', libelle: 'Les zones' },
  { href: '#app', libelle: 'L’app' },
  { href: '#tarifs', libelle: 'Tarifs' },
  { href: '#mission', libelle: 'Notre mission' },
  { href: '#infos', libelle: 'Infos' },
]

const ICONES_NIVEAU: Record<Niveau, LucideIcon> = { plus: Sprout, plusplus: Footprints, plusplusplus: Rocket }
const STYLES_NIVEAU: Record<Niveau, string> = {
  plus: 'bg-niveau-plus-clair text-niveau-plus',
  plusplus: 'bg-niveau-plusplus-clair text-niveau-plusplus',
  plusplusplus: 'bg-niveau-plusplusplus-clair text-niveau-plusplusplus',
}
const TEXTES_NIVEAU: Record<Niveau, string> = {
  plus: 'Le premier pas. On essaie, accompagné, à son rythme.',
  plusplus: 'On se lance un peu plus loin, quand on se sent prêt.',
  plusplusplus: 'Le grand saut, pour ceux qui veulent se surprendre.',
}

const ICONES_ZONE: Record<ZoneId, LucideIcon> = { primaire: Backpack, college: BookOpen, lycee: GraduationCap }
const STYLES_ZONE: Record<ZoneId, string> = {
  primaire: 'bg-zone-primaire-clair',
  college: 'bg-zone-college-clair',
  lycee: 'bg-zone-lycee-clair',
}
const TEXTES_ZONE: Record<ZoneId, string> = {
  primaire: 'text-zone-primaire',
  college: 'text-zone-college',
  lycee: 'text-zone-lycee',
}

function NiveauPastille({ niveau }: { niveau: Niveau }) {
  const Icone = ICONES_NIVEAU[niveau]
  return (
    <span className={`inline-flex items-center gap-1 rounded-pastille px-3 py-1 text-xs font-bold ${STYLES_NIVEAU[niveau]}`}>
      <Icone size={14} aria-hidden />
      {LIBELLES_NIVEAU[niveau].long}
    </span>
  )
}

function EnTete() {
  return (
    <header className="sticky top-0 z-20 border-b border-ligne bg-fond/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <a href="#haut" className="flex items-center gap-2" aria-label="Tcap, retour en haut">
          <img src={logo} alt="" className="h-7 md:h-9" />
          <span className="font-titre text-lg font-black tracking-tighter md:text-2xl">Land</span>
        </a>
        <nav aria-label="Sections" className="hidden gap-6 text-sm font-bold md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="flex min-h-11 items-center hover:underline">
              {n.libelle}
            </a>
          ))}
        </nav>
        <Bouton href={RESERVER}>
          Réserver <ArrowUpRight size={18} aria-hidden />
        </Bouton>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <div id="haut" className="grid bg-secondaire md:grid-cols-2">
      <div className="flex flex-col gap-6 px-5 py-14 md:py-24 md:pl-12 lg:pl-24">
        <Surtitre>Parc d’attraction · 4–18 ans et leurs parents</Surtitre>
        <h1 className="text-5xl leading-none tracking-tighter md:text-6xl lg:text-7xl">
          Ici, chacun ose à sa façon<span className="text-primaire">.</span>
        </h1>
        <p className="max-w-md text-lg leading-relaxed md:text-xl">
          Tcap, c’est le parc où chaque attraction est un défi à oser, à son niveau. Pas de course aux sensations : chacun choisit son cran, et chaque petit pas compte.
        </p>
        <div className="flex flex-wrap gap-3">
          <Bouton href={RESERVER}>
            Réserver une journée <ArrowUpRight size={18} aria-hidden />
          </Bouton>
          <Bouton href="#concept" variante="secondaire">
            Découvrir le concept <ArrowDown size={18} aria-hidden />
          </Bouton>
        </div>
      </div>
      <div className="relative flex min-h-80 items-center justify-center overflow-hidden bg-primaire py-10">
        <span aria-hidden className="absolute -left-10 top-10 h-48 w-48 rounded-pastille bg-primaire-clair opacity-20" />
        <span aria-hidden className="absolute -right-16 bottom-24 h-64 w-64 rounded-pastille bg-secondaire opacity-30" />
        <Mascotte pose="accueil" taille="xl" className="relative" />
        <Autocollant className="absolute bottom-8 right-8">Bravo, tu as osé !</Autocollant>
      </div>
    </div>
  )
}

function Concept() {
  return (
    <Section
      id="concept"
      surtitre="Le concept"
      titre="Pas besoin d’être le plus fort pour être fier de soi."
      intro="Les parcs classiques misent sur les sensations fortes. Tcap mise sur le défi choisi : chaque attraction se vit à trois crans de confiance. On choisit le sien, on peut revenir monter d’un cran, et aucun cran ne vaut plus qu’un autre."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {NIVEAUX.map((n) => {
          const Icone = ICONES_NIVEAU[n]
          return (
            <article key={n} className="flex flex-col gap-3 rounded-carte bg-surface p-7 shadow-carte">
              <span className={`flex h-14 w-14 items-center justify-center rounded-pastille ${STYLES_NIVEAU[n]}`}>
                <Icone size={28} aria-hidden />
              </span>
              <h3 className="text-3xl">{LIBELLES_NIVEAU[n].long}</h3>
              <p className="leading-relaxed">{TEXTES_NIVEAU[n]}</p>
            </article>
          )
        })}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Pilule>Pas de classement</Pilule>
        <Pilule>Pas de score comparé</Pilule>
        <Pilule>Des badges pour avoir osé</Pilule>
        <Pilule>Des défis à vivre en famille</Pilule>
      </div>
    </Section>
  )
}

function Zones() {
  return (
    <Section
      id="zones"
      surtitre="Trois zones, une par âge"
      titre="Neuf défis. Mille façons de les vivre."
      intro="Le parc est organisé en trois zones, de la primaire au lycée. Chaque zone a ses attractions, son restaurant et ses coins calmes."
      fond="blanc"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {zones.map((z, i) => {
          const Icone = ICONES_ZONE[z.id]
          return (
            <article key={z.id} className="flex flex-col overflow-hidden rounded-carte bg-surface shadow-carte">
              <div className={`flex h-48 items-end justify-center ${STYLES_ZONE[z.id]}`}>
                <Mascotte pose={['encouragement', 'dialogue', 'recherche'][i]} taille="l" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <span className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest ${TEXTES_ZONE[z.id]}`}>
                  <Icone size={16} aria-hidden /> 0{i + 1} / {z.ages}
                </span>
                <h3 className="text-3xl">{z.nom}</h3>
                <p className="leading-relaxed">{z.description}</p>
                <ul className="mt-2 flex flex-col divide-y divide-ligne border-t border-ligne">
                  {attractions
                    .filter((a) => a.zone === z.id)
                    .map((a) => (
                      <li key={a.id} className="flex flex-col gap-1 py-3">
                        <span className="font-bold">{a.nom}</span>
                        <span className="text-sm text-texte-doux">{a.accroche}</span>
                        {a.momentFamille ? (
                          <span className="inline-flex w-fit items-center gap-1 rounded-pastille bg-secondaire px-3 py-1 text-xs font-bold">
                            <Users size={14} aria-hidden /> Moment en famille
                          </span>
                        ) : (
                          <span className="flex flex-col items-start gap-1">
                            <NiveauPastille niveau={a.sensations} />
                            <span className="text-xs text-texte-doux">Trois crans : {NIVEAUX.map((n) => a.defis[n]).filter(Boolean).join(' · ')}</span>
                          </span>
                        )}
                      </li>
                    ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

const ETAPES: { icone: LucideIcon; titre: string; texte: string }[] = [
  { icone: Sprout, titre: 'Je choisis mon cran', texte: '+, ++ ou +++ : personne ne choisit à ma place.' },
  { icone: Rocket, titre: 'J’ose', texte: 'Un animateur accompagne, la famille encourage.' },
  { icone: QrCode, titre: 'Je scanne', texte: 'Le QR code à la sortie de l’attraction valide le défi dans l’app.' },
  { icone: Award, titre: 'Je gagne un badge', texte: 'Paulo fête chaque défi, quel que soit le cran.' },
]

function CommentCaMarche() {
  return (
    <Section id="defis" surtitre="Comment ça marche" titre="Un défi, quatre petits pas." fond="jaune">
      <ol className="grid gap-5 md:grid-cols-4">
        {ETAPES.map((e, i) => (
          <li key={e.titre} className="flex flex-col gap-3 rounded-carte bg-surface p-6 shadow-carte">
            <span className="font-titre text-5xl font-black text-primaire">{i + 1}</span>
            <e.icone size={28} aria-hidden />
            <h3 className="text-2xl">{e.titre}</h3>
            <p>{e.texte}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col items-start gap-4 rounded-carte bg-surface p-6 shadow-carte md:flex-row md:items-center">
        <Mascotte pose="communaute" taille="m" />
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl">Les parents osent aussi.</h3>
          <p className="max-w-2xl leading-relaxed">
            Les moments en famille, comme la Rivière à radeaux, se vivent ensemble. L’enfant voit que tout le monde a le trac, et que l’on s’encourage.
          </p>
        </div>
      </div>
    </Section>
  )
}

const FONCTIONS_APP: { icone: LucideIcon; libelle: string }[] = [
  { icone: Ticket, libelle: 'Billets et QR code' },
  { icone: Map, libelle: 'Carte interactive' },
  { icone: Timer, libelle: 'Temps d’attente en direct' },
  { icone: CalendarDays, libelle: 'Programme et planning' },
  { icone: Award, libelle: 'Badges de courage' },
  { icone: Utensils, libelle: 'Repas à emporter' },
]

function TelephoneApercu() {
  return (
    <div aria-hidden className="mx-auto flex w-72 flex-col gap-3 rounded-telephone border-8 border-contour bg-fond p-4 text-texte shadow-telephone">
      <p className="font-titre text-lg font-black">Bonjour Camille</p>
      <div className="flex flex-col gap-1 rounded-petit bg-secondaire p-3">
        <span className="text-xs font-black uppercase tracking-widest">C’est le grand jour</span>
        <span className="font-titre text-xl font-black leading-none">Qui ose aujourd’hui ?</span>
      </div>
      {attractions.slice(0, 3).map((a, i) => (
        <div key={a.id} className="flex items-center justify-between rounded-petit bg-surface p-3 text-sm shadow-carte">
          <span className="font-bold">{a.nom}</span>
          <span className="flex items-center gap-1">
            <Timer size={14} /> {[10, 15, 20][i]} min
          </span>
        </div>
      ))}
      <div className="flex items-center gap-3 rounded-petit bg-surface p-3 shadow-carte">
        <Mascotte pose="reussite" taille="s" />
        <div className="text-sm">
          <p className="font-bold">Premier pas sur le pont</p>
          <p className="text-texte-doux">Badge de Lou</p>
        </div>
      </div>
      <span className="rounded-bouton bg-primaire py-3 text-center text-sm font-extrabold text-surface">J’ai osé !</span>
    </div>
  )
}

function App_() {
  return (
    <section id="app" className="bg-primaire px-5 py-16 text-surface md:px-12 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Surtitre>L’app compagnon</Surtitre>
          <h2 className="text-4xl leading-none md:text-6xl">Toute la journée dans la poche.</h2>
          <p className="max-w-xl text-lg leading-relaxed">
            Réservez vos billets, suivez les temps d’attente, composez votre planning et retrouvez les badges de chaque enfant. Le jour J, l’app vous guide d’une attraction à l’autre.
          </p>
          <ul className="mt-2 flex flex-wrap gap-3">
            {FONCTIONS_APP.map(({ icone: Icone, libelle }) => (
              <li key={libelle}>
                <Pilule>
                  <Icone size={16} aria-hidden /> {libelle}
                </Pilule>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <Bouton href={URL_APP} variante="inverse" externe>
              Ouvrir l’app (démo) <ArrowUpRight size={18} aria-hidden />
            </Bouton>
          </div>
        </div>
        <TelephoneApercu />
      </div>
    </section>
  )
}

function Programme() {
  const seances = spectacles
    .flatMap((s) => s.horaires.map((h) => ({ s, h })))
    .sort((a, b) => a.h.localeCompare(b.h))
    .slice(0, 6)
  return (
    <Section surtitre="Toujours une bonne raison de revenir" titre="Même parc. Nouvelles aventures." intro="Spectacles, animations et ateliers encadrés par des comédiens et des coachs, tous les jours." fond="fond">
      <ul className="max-w-3xl">
        {seances.map(({ s, h }) => (
          <li key={`${s.id}-${h}`} className="grid grid-cols-[5rem_1fr] gap-4 border-t border-contour/30 py-5 md:grid-cols-[7rem_1fr]">
            <span className="font-titre text-xl font-black">{h}</span>
            <div>
              <p className="text-lg font-bold">
                {s.nom}
                {s.type === 'atelier' && <span className="ml-2 rounded-pastille bg-secondaire px-2 py-0.5 text-xs">Atelier</span>}
              </p>
              <p className="text-texte-doux">{s.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

const TUILES_TARIF = ['bg-secondaire', 'bg-primaire-clair', 'bg-accent-clair']

function Tarifs() {
  const billets = typesBillet.filter((t) => t.id !== 'groupe' && t.id !== 'gratuit')
  return (
    <Section id="tarifs" surtitre="Venez une fois. Revenez quand vous voulez." titre="À chacun sa formule." fond="blanc">
      <div className="grid gap-5 md:grid-cols-3">
        {billets.map((t, i) => (
          <article key={t.id} className={`flex flex-col gap-3 rounded-carte p-7 shadow-carte ${TUILES_TARIF[i]}`}>
            <h3 className="text-3xl">Billet {t.nom}</h3>
            <p className="font-titre text-5xl font-black tracking-tighter">{euros(t.prix)}</p>
            <p>{t.detail}. Billet daté, valable la journée.</p>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm text-texte-doux">
        Gratuit pour les moins de 4 ans · Tarif groupe {euros(typesBillet.find((t) => t.id === 'groupe')!.prix)} par personne à partir de 10 · Prix indicatifs (maquette).
      </p>

      <div className="mt-10 grid items-center gap-8 rounded-carte bg-primaire p-8 text-surface md:grid-cols-[1fr_auto] md:p-12">
        <div className="flex flex-col gap-4">
          <span className="flex items-center gap-2 text-xs font-black uppercase tracking-widest">
            <Zap size={16} aria-hidden /> Paulo Pass
          </span>
          <h3 className="text-4xl leading-none md:text-5xl">Revenez oser toute l’année, en famille.</h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {avantagesPass.map((a) => (
              <li key={a.titre}>
                <p className="font-bold">{a.titre}</p>
                <p className="text-sm">{a.texte}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            {formules.map((f) => (
              <span key={f.id} className="rounded-pastille bg-surface px-5 py-3 font-bold text-texte">
                {f.nom} · {euros(f.prix)} {f.periode}
              </span>
            ))}
          </div>
          <div>
            <Bouton href={`${URL_APP}/pass`} variante="inverse">
              S’abonner dans l’app <ArrowUpRight size={18} aria-hidden />
            </Bouton>
          </div>
        </div>
        <div className="relative hidden md:block">
          <Mascotte pose="idee" taille="l" />
          <Autocollant className="absolute -right-4 -top-4">-{REMISE_PASS} % billets</Autocollant>
        </div>
      </div>
    </Section>
  )
}

function Mission() {
  return (
    <Section
      id="mission"
      surtitre="Notre mission"
      titre="Donner confiance à tous les enfants, par le plaisir."
      fond="jaune"
    >
      <div className="grid gap-10 md:grid-cols-[1fr_auto]">
        <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed">
          <p>
            Beaucoup d’enfants n’osent pas lever la main, essayer une activité ou dire non. Nous croyons que la confiance se construit en essayant, en étant encouragé et en voyant que les autres ont le trac aussi.
          </p>
          <p>
            Notre équipe vient de Paulo, un outil d’accompagnement face au harcèlement scolaire. Un élève ciblé perd souvent confiance en lui. Avec Tcap, nous prenons le sujet en amont et par le loisir : renforcer la confiance de tous les enfants, en famille, sans jamais les étiqueter.
          </p>
          <p className="text-base">Tcap est un parc de loisirs, pas un lieu de soin.</p>
          <div className="mt-2 flex flex-col gap-2 rounded-carte bg-surface p-6 shadow-carte">
            <p className="flex items-center gap-2 font-titre text-2xl font-black">
              <Phone size={24} aria-hidden /> Besoin d’aide ? Appelez le 3018
            </p>
            <p className="text-base">
              Le 3018 est le numéro national, gratuit et anonyme, contre le harcèlement et les violences numériques. Il est joignable 7 jours sur 7, et aussi sur l’application 3018.
            </p>
          </div>
        </div>
        <Mascotte pose="bienveillance" taille="l" className="hidden md:block" />
      </div>
    </Section>
  )
}

function Infos() {
  return (
    <Section id="infos" surtitre="Les questions des parents" titre="Bon à savoir." fond="fond">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="rounded-carte bg-surface p-6 shadow-carte">
            <h3 className="flex items-center gap-2 text-2xl">
              <Clock size={22} aria-hidden /> Horaires
            </h3>
            <p className="mt-2 font-bold">
              {horaires.ouverture} – {horaires.fermeture}
            </p>
            <p>{horaires.jours}</p>
          </div>
          <div className="rounded-carte bg-surface p-6 shadow-carte">
            <h3 className="text-2xl">Accès</h3>
            <ul className="mt-2 flex flex-col gap-1">
              {acces.map((a) => (
                <li key={a.mode}>
                  <strong>{a.mode}</strong> : {a.texte}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-carte bg-surface p-6 shadow-carte">
            <h3 className="text-2xl">Accessibilité</h3>
            <ul className="mt-2 list-disc pl-5">
              {accessibilite.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          {faq.map((f) => (
            <details key={f.q} className="border-t border-contour/30 py-5">
              <summary className="cursor-pointer text-lg font-extrabold">{f.q}</summary>
              <p className="mt-3 leading-relaxed">{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Inscription() {
  const [envoye, setEnvoye] = useState(false)
  const [email, setEmail] = useState('')
  const envoyer = (e: FormEvent) => {
    e.preventDefault()
    setEnvoye(true)
    setEmail('')
  }
  return (
    <section className="bg-accent px-5 py-16 text-center md:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5">
        <Surtitre>Bienvenue à Tcap</Surtitre>
        <h2 className="text-4xl leading-none md:text-6xl">Prêts à oser ?</h2>
        <p className="text-lg">Réservez votre journée, ou laissez votre e-mail pour être prévenus de l’ouverture.</p>
        <Bouton href={RESERVER}>
          Réserver une journée <ArrowUpRight size={18} aria-hidden />
        </Bouton>
        <form onSubmit={envoyer} className="mt-4 flex w-full flex-col gap-3 sm:flex-row">
          <label htmlFor="email" className="sr-only">
            Adresse e-mail
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre adresse e-mail"
            autoComplete="email"
            className="min-h-12 flex-1 rounded-bouton border border-contour bg-surface px-5"
          />
          <button type="submit" className="min-h-12 rounded-bouton bg-texte px-6 font-extrabold text-surface">
            Me prévenir
          </button>
        </form>
        <p role="status" className="text-sm">
          {envoye ? 'Merci ! (démo : aucune donnée n’a été envoyée)' : 'Formulaire de démonstration : aucune donnée n’est transmise.'}
        </p>
      </div>
    </section>
  )
}

function PiedDePage() {
  return (
    <footer className="bg-texte px-5 py-10 text-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <span className="-rotate-3 font-titre text-2xl font-black leading-none tracking-tighter">
          PAULO
          <br />
          LAND ✳
        </span>
        <nav aria-label="Pied de page" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="flex min-h-11 items-center underline">
              {n.libelle}
            </a>
          ))}
        </nav>
        <div className="flex gap-2 text-sm" aria-label="Télécharger l’app (boutons fictifs)">
          <a href={URL_APP} className="flex min-h-11 items-center rounded-bouton border border-surface px-4 font-bold">App Store (démo)</a>
          <a href={URL_APP} className="flex min-h-11 items-center rounded-bouton border border-surface px-4 font-bold">Google Play (démo)</a>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-6xl text-xs">Maquette Startup Weekend · Données, prix et lieux fictifs · Paulo le capybara</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#concept" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-30 focus:rounded-bouton focus:bg-surface focus:px-4 focus:py-2">
        Aller au contenu
      </a>
      <EnTete />
      <main>
        <Hero />
        <Bandeau mots={['Oser', 'Grandir', 'Ensemble']} />
        <Concept />
        <Zones />
        <CommentCaMarche />
        <App_ />
        <Programme />
        <Tarifs />
        <Mission />
        <Infos />
        <Inscription />
      </main>
      <PiedDePage />
    </>
  )
}
