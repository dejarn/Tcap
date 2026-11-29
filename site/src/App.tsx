import { useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarDays,
  Footprints,
  Handshake,
  Heart,
  Map,
  Mic,
  Mountain,
  Phone,
  PartyPopper,
  Rocket,
  School,
  Sprout,
  Ticket,
  Timer,
  Users,
  Utensils,
  type LucideIcon,
} from 'lucide-react'
import { attractions } from '@commun/donnees/attractions'
import { badgeDeZone } from '@commun/donnees/badges'
import { acces, accessibilite, faq, horaires } from '@commun/donnees/infos'
import { spectacles } from '@commun/donnees/spectacles'
import { BILLET_ENTREE, offresSpeciales } from '@commun/donnees/tarifs'
import { LIBELLES_NIVEAU, MESSAGE_CRANS, NIVEAUX, zones } from '@commun/donnees/zones'
import type { Niveau, ZoneId } from '@commun/types'
import { Bouton, Carte, ListeCarte, Logo, Manuscrit, Mascotte, Pilule, Section, Surtitre, URL_APP } from './ui'

// Landing page du parc (docs/frontend.md §4) : une seule page, sections ancrées.
// Héros et sections « thème principal » = diapo 1 du deck ; sections de contenu = diapo 4 (docs/design.md §2).

/** Parcours de réservation du site (src/Reservation.tsx) : on réserve sans passer par l'app. */
const RESERVER = '/reserver'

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
const TITRES_NIVEAU: Record<Niveau, string> = {
  plus: 'Je me lance !',
  plusplus: 'Je vais plus loin !',
  plusplusplus: 'Je me surprends !',
}
const TEXTES_NIVEAU: Record<Niveau, string> = {
  plus: 'Le premier pas. On essaie, accompagné, à son rythme.',
  plusplus: 'On se lance un peu plus loin, quand on se sent prêt.',
  plusplusplus: 'Le grand saut, pour ceux qui veulent se surprendre.',
}
const POSES_NIVEAU: Record<Niveau, string> = { plus: 'encouragement', plusplus: 'idee', plusplusplus: 'reussite' }

const ICONES_ZONE: Record<ZoneId, LucideIcon> = { exprimer: Mic, agir: Mountain, aimer: Heart, rejoindre: Handshake }
const TEXTES_ZONE: Record<ZoneId, string> = {
  exprimer: 'bg-zone-exprimer-clair text-zone-exprimer',
  agir: 'bg-zone-agir-clair text-zone-agir',
  aimer: 'bg-zone-aimer-clair text-zone-aimer',
  rejoindre: 'bg-zone-rejoindre-clair text-zone-rejoindre',
}
const POSES_ZONE: Record<ZoneId, string> = { exprimer: 'dialogue', agir: 'reussite', aimer: 'bienveillance', rejoindre: 'communaute' }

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
    <header className="sticky top-0 z-20 border-b border-ligne bg-blanc/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <a href="#haut" className="flex min-h-11 items-center" aria-label="Tcap’Club, retour en haut">
          <Logo />
        </a>
        <nav aria-label="Sections" className="hidden gap-6 text-sm font-bold md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="flex min-h-11 items-center hover:text-primaire">
              {n.libelle}
            </a>
          ))}
        </nav>
        <Bouton href={RESERVER}>
          Réserver <ArrowRight size={18} aria-hidden />
        </Bouton>
      </div>
    </header>
  )
}

/** Couverture (diapo 1) : dégradé ciel, surtitre, titre serif, manuscrit, grand capybara. */
function Hero() {
  return (
    <div id="haut" className="bg-gradient-to-br from-degrade-debut via-degrade-milieu to-degrade-fin">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:px-12 md:py-24">
        <div className="flex flex-col gap-5">
          <Surtitre fonce>Parc ludo-éducatif · 4–14 ans et leurs parents</Surtitre>
          <h1 className="font-affiche text-5xl font-bold leading-tight md:text-7xl">
            Agir ensemble,
            <br />
            en confiance.
          </h1>
          <Manuscrit className="text-4xl md:text-5xl">Cap ou pas cap ?</Manuscrit>
          <p className="max-w-lg text-lg leading-relaxed md:text-xl">
            Le parc ludo-éducatif pour apprendre à oser, s’affirmer et croire en soi. Quatre zones, onze ateliers : chacun choisit son cran, et chaque petit pas compte.
          </p>
          <div className="flex flex-wrap gap-3">
            <Bouton href={RESERVER}>
              Réserver une journée <ArrowRight size={18} aria-hidden />
            </Bouton>
            <Bouton href="#concept" variante="secondaire">
              Découvrir le concept <ArrowDown size={18} aria-hidden />
            </Bouton>
          </div>
        </div>
        <div className="flex justify-center">
          <Mascotte pose="accueil" taille="xl" />
        </div>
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
      intro="Les parcs classiques misent sur les sensations fortes. Tcap’Club mise sur le défi choisi : chaque atelier se vit à trois crans de confiance. On choisit le sien, sans se comparer, et le badge se gagne en essayant."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {NIVEAUX.map((n, i) => (
          <Carte key={n} numero={i + 1} etiquette="même badge" titre={TITRES_NIVEAU[n]} pose={POSES_NIVEAU[n]}>
            <NiveauPastille niveau={n} />
            <p className="leading-relaxed">{TEXTES_NIVEAU[n]}</p>
          </Carte>
        ))}
      </div>
      <p className="mt-6 max-w-3xl leading-relaxed">
        Et si l’on n’ose pas tout de suite ? Essayer à sa façon compte aussi : le badge est le même. {MESSAGE_CRANS}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Pilule>Pas de classement</Pilule>
        <Pilule>Pas de score comparé</Pilule>
        <Pilule>Le badge se gagne en essayant</Pilule>
        <Pilule>Des défis à vivre en famille</Pilule>
      </div>
    </Section>
  )
}

function Zones() {
  return (
    <Section
      id="zones"
      surtitre="4 zones · 11 ateliers · 4 badges"
      titre="Quatre façons d’oser. Un badge pour chacune."
      intro="Le parc est organisé en quatre zones : s’exprimer, agir, s’aimer et rejoindre. Chacune a ses ateliers, ouverts aux enfants de 4 à 14 ans et à leurs parents, et son badge à gagner en essayant."
      fond="blanc"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {zones.map((z, i) => {
          const Icone = ICONES_ZONE[z.id]
          return (
            <Carte key={z.id} numero={i + 1} etiquette={`badge « ${badgeDeZone(z.id).nom} »`} titre={`${z.nom} !`} pose={POSES_ZONE[z.id]} ton={i === 1 || i === 2 ? 'vive' : 'normale'}>
              <span className={`inline-flex w-fit items-center gap-1 rounded-pastille px-3 py-1 text-xs font-bold ${TEXTES_ZONE[z.id]}`}>
                <Icone size={14} aria-hidden /> {z.nom}
              </span>
              <p className="leading-relaxed text-texte-doux">{z.description}</p>
              <ListeCarte
                items={attractions
                  .filter((a) => a.zone === z.id)
                  .map((a) => ({
                    nom: a.nom,
                    texte: a.accroche,
                    extra: a.momentFamille ? (
                      <span className="inline-flex items-center gap-1 rounded-pastille bg-blanc px-3 py-1 text-xs font-bold">
                        <Users size={14} aria-hidden /> Moment en famille
                      </span>
                    ) : (
                      <NiveauPastille niveau={a.sensations} />
                    ),
                  }))}
              />
            </Carte>
          )
        })}
      </div>
    </Section>
  )
}

const ETAPES: { titre: string; texte: string }[] = [
  { titre: 'Je choisis mon cran !', texte: '+, ++ ou +++ : personne ne choisit à ma place.' },
  { titre: 'J’ose !', texte: 'Un animateur accompagne, la famille encourage.' },
  { titre: 'Je scanne !', texte: 'Le QR code à la sortie de l’atelier valide le défi dans l’app.' },
  { titre: 'Je gagne un badge !', texte: 'Capy fête chaque essai, quel que soit le cran.' },
]

function CommentCaMarche() {
  return (
    <Section id="defis" surtitre="Comment ça marche" titre="Un défi, quatre petits pas.">
      <ol className="grid gap-5 md:grid-cols-4">
        {ETAPES.map((e, i) => (
          <li key={e.titre} className="flex">
            <Carte numero={i + 1} titre={e.titre} className="w-full">
              <p className="leading-relaxed">{e.texte}</p>
            </Carte>
          </li>
        ))}
      </ol>
      <Carte ton="vive" etiquette="badge « Équipage »" titre="Les parents osent aussi !" pose="communaute" className="mt-5">
        <p className="max-w-2xl leading-relaxed">
          Les moments en famille, comme l’Escape game coopératif ou Construire ensemble, se vivent ensemble. L’enfant voit que tout le monde a le trac, et que l’on s’encourage.
        </p>
      </Carte>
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
      <Logo className="self-start !h-7" />
      <div className="flex flex-col gap-1 rounded-petit bg-secondaire p-3">
        <span className="text-xs font-bold uppercase tracking-wide text-primaire">C’est le grand jour</span>
        <span className="font-manuscrit text-3xl font-bold leading-none">Qui ose aujourd’hui ?</span>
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
          <p className="font-bold">Grande Voix</p>
          <p className="text-texte-doux">Badge de Lou</p>
        </div>
      </div>
      <span className="rounded-bouton bg-primaire py-3 text-center text-sm font-bold text-blanc">J’ai osé !</span>
    </div>
  )
}

function App_() {
  return (
    <section id="app" className="bg-gradient-to-br from-degrade-debut via-degrade-milieu to-degrade-fin px-5 py-16 md:px-12 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Surtitre fonce>L’app compagnon</Surtitre>
          <h2 className="font-affiche text-4xl font-bold leading-tight md:text-5xl">Toute la journée dans la poche.</h2>
          <p className="max-w-xl text-lg leading-relaxed">
            Réservez vos billets, suivez les temps d’attente, composez votre planning et retrouvez les badges de chaque enfant. Le jour J, l’app vous guide d’un atelier à l’autre.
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
            <Bouton href={URL_APP} externe>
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
    <Section surtitre="Toujours une bonne raison de revenir" titre="Même parc. Nouvelles aventures." intro="Spectacles, animations et ateliers encadrés par des comédiens et des coachs, tous les jours." fond="blanc">
      <ul className="grid gap-4 md:grid-cols-2">
        {seances.map(({ s, h }) => (
          <li key={`${s.id}-${h}`} className="grid grid-cols-[4.5rem_1fr] items-start gap-4 rounded-carte bg-surface p-5 shadow-carte">
            <span className="font-titre text-xl font-semibold text-primaire">{h}</span>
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

function Tarifs() {
  const ICONES_OFFRE = { anniversaire: PartyPopper, classe: School }
  return (
    <Section id="tarifs" surtitre="Une journée, un anniversaire, une sortie de classe" titre="À chacun sa façon de venir.">
      <div className="grid gap-5 md:grid-cols-3">
        <Carte numero={1} etiquette="tarif unique" titre={`${BILLET_ENTREE.nom} à la journée`} ton="vive" pose="accueil">
          <p className="font-titre text-5xl font-semibold tracking-tight">{euros(BILLET_ENTREE.prix)}</p>
          <p className="leading-relaxed">Par personne, toute la journée : les 4 zones et les 11 ateliers, à son cran.</p>
          <div>
            <Bouton href={RESERVER}>
              Réserver <ArrowRight size={18} aria-hidden />
            </Bouton>
          </div>
        </Carte>
        {offresSpeciales.map((o, i) => {
          const Icone = ICONES_OFFRE[o.id]
          const prix = o.formules.map((f) => f.prix)
          const min = Math.min(...prix)
          const max = Math.max(...prix)
          return (
            <Carte key={o.id} numero={i + 2} etiquette={o.reglement === 'en-ligne' ? 'en ligne' : 'sur demande'} titre={o.nom}>
              <p className="flex items-baseline gap-2 font-titre text-3xl font-semibold tracking-tight">
                <Icone size={24} aria-hidden className="shrink-0 self-center text-primaire" />
                {o.id === 'anniversaire' ? `Dès ${euros(min)}` : `${euros(min)} à ${euros(max)}`}
              </p>
              <p className="text-sm font-bold">par {o.participant}, à partir de {o.min}</p>
              <p className="leading-relaxed">{o.accroche}</p>
              <div>
                <Bouton href={`${RESERVER}?offre=${o.id}`} variante="secondaire">
                  {o.reglement === 'en-ligne' ? 'Réserver un anniversaire' : 'Faire une demande'} <ArrowRight size={18} aria-hidden />
                </Bouton>
              </div>
            </Carte>
          )
        })}
      </div>
      <p className="mt-4 text-sm text-texte-doux">Prix indicatifs (maquette). Les tarifs des parents et accompagnateurs sont en cours de réflexion.</p>
    </Section>
  )
}

function Mission() {
  return (
    <Section id="mission" surtitre="Notre mission" titre="Donner confiance à tous les enfants, par le plaisir." fond="degrade">
      <div className="grid gap-10 md:grid-cols-[1fr_auto]">
        <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed">
          <p>
            Beaucoup d’enfants n’osent pas lever la main, essayer une activité ou dire non. Nous croyons que la confiance se construit en essayant, en étant encouragé et en voyant que les autres ont le trac aussi.
          </p>
          <p>
            Notre équipe vient de Paulo, un outil d’accompagnement face au harcèlement scolaire. Un élève ciblé perd souvent confiance en lui. Avec le Tcap’Club, nous prenons le sujet en amont et par le loisir : renforcer la confiance de tous les enfants, en famille, sans jamais les étiqueter.
          </p>
          <p className="text-base">Tcap’Club est un parc de loisirs, pas un lieu de soin.</p>
          <Carte className="mt-2">
            <p className="flex items-center gap-2 font-titre text-2xl font-semibold">
              <Phone size={24} aria-hidden /> Besoin d’aide ? Appelez le 3018
            </p>
            <p className="text-base">
              Le 3018 est le numéro national, gratuit et anonyme, contre le harcèlement et les violences numériques. Il est joignable 7 jours sur 7, et aussi sur l’application 3018.
            </p>
          </Carte>
        </div>
        <Mascotte pose="bienveillance" taille="l" className="hidden md:block" />
      </div>
    </Section>
  )
}

function Infos() {
  return (
    <Section id="infos" surtitre="Les questions des parents" titre="Bon à savoir." fond="blanc">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-5">
          <Carte numero={1} titre="Horaires">
            <p className="font-bold">
              {horaires.ouverture} – {horaires.fermeture}
            </p>
            <p>{horaires.jours}</p>
          </Carte>
          <Carte numero={2} titre="Accès">
            <ListeCarte items={acces.map((a) => ({ nom: a.mode, texte: a.texte }))} />
          </Carte>
          <Carte numero={3} titre="Accessibilité">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              {accessibilite.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Carte>
        </div>
        <div>
          {faq.map((f) => (
            <details key={f.q} className="border-t border-ligne py-5">
              <summary className="cursor-pointer text-lg font-bold">{f.q}</summary>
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
    <section className="bg-gradient-to-br from-degrade-debut via-degrade-milieu to-degrade-fin px-5 py-16 text-center md:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5">
        <Surtitre fonce>Bienvenue au Tcap’Club</Surtitre>
        <h2 className="font-affiche text-4xl font-bold leading-tight md:text-6xl">Prêts à oser ?</h2>
        <Manuscrit className="text-4xl">Cap ou pas cap ?</Manuscrit>
        <p className="text-lg">Réservez votre journée, ou laissez votre e-mail pour être prévenus de l’ouverture.</p>
        <Bouton href={RESERVER}>
          Réserver une journée <ArrowRight size={18} aria-hidden />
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
            className="min-h-12 flex-1 rounded-bouton border border-ligne bg-blanc px-5"
          />
          <button type="submit" className="min-h-12 rounded-bouton bg-texte px-6 font-bold text-blanc">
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
    <footer className="border-t border-ligne bg-blanc px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <span className="flex flex-col gap-2">
          <Logo className="w-fit" />
          <Manuscrit className="text-2xl">Cap ou pas cap ?</Manuscrit>
        </span>
        <nav aria-label="Pied de page" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="flex min-h-11 items-center underline hover:text-primaire">
              {n.libelle}
            </a>
          ))}
        </nav>
        <div className="flex gap-2 text-sm" aria-label="Télécharger l’app (boutons fictifs)">
          <a href={URL_APP} className="flex min-h-11 items-center rounded-bouton border-2 border-primaire px-4 font-bold text-primaire">App Store (démo)</a>
          <a href={URL_APP} className="flex min-h-11 items-center rounded-bouton border-2 border-primaire px-4 font-bold text-primaire">Google Play (démo)</a>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-6xl text-xs text-texte-doux">Maquette Startup Weekend · Données, prix et lieux fictifs · Capy le capybara</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#concept" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-30 focus:rounded-bouton focus:bg-blanc focus:px-4 focus:py-2">
        Aller au contenu
      </a>
      <EnTete />
      <main>
        <Hero />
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
