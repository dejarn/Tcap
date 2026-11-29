import { useState, type ReactNode } from 'react'
import { Accessibility, Baby, Bus, ChevronDown, HelpCircle, MessageCircle, MessageSquareWarning, ParkingCircle, PackageSearch, Send } from 'lucide-react'
import { acces, accessibilite, faq, locations, parking, reponsesAssistance } from '@commun/donnees/infos'
import Ecran from '../components/Ecran'
import { Bouton, Carte, Champ, Compteur, Modale } from '../components/ui'
import { useStore, useToasts } from '../store/Store'
import { euros } from '../format'

/** Rubrique dépliable. */
function Rubrique({ icone, titre, children, ouverte = false }: { icone: ReactNode; titre: string; children: ReactNode; ouverte?: boolean }) {
  const [ouvert, setOuvert] = useState(ouverte)
  return (
    <Carte className="p-0">
      <button type="button" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)} className="flex min-h-14 w-full items-center gap-3 px-4 text-left">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-bouton bg-secondaire-clair text-primaire">{icone}</span>
        <span className="flex-1 font-semibold">{titre}</span>
        <ChevronDown size={20} aria-hidden className={ouvert ? 'rotate-180' : ''} />
      </button>
      {ouvert && <div className="flex flex-col gap-3 px-4 pb-4 text-sm">{children}</div>}
    </Carte>
  )
}

function Formulaire({ champs, envoyer, libelle }: { champs: { libelle: string; multiligne?: boolean }[]; envoyer: string; libelle: string }) {
  const { afficher } = useToasts()
  const [valeurs, setValeurs] = useState<string[]>(champs.map(() => ''))
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        afficher(libelle, 'Notre équipe revient vers vous sous 48 h.')
        setValeurs(champs.map(() => ''))
      }}
    >
      {champs.map((c, i) => (
        <Champ key={c.libelle} libelle={c.libelle} multiligne={c.multiligne} valeur={valeurs[i]} onChange={(v) => setValeurs(valeurs.map((x, j) => (j === i ? v : x)))} />
      ))}
      <Bouton type="submit">{envoyer}</Bouton>
    </form>
  )
}

function Chat({ ouvert, onFermer }: { ouvert: boolean; onFermer: () => void }) {
  const [messages, setMessages] = useState<{ de: 'equipe' | 'moi'; texte: string }[]>([{ de: 'equipe', texte: reponsesAssistance[0] }])
  const [saisie, setSaisie] = useState('')
  const envoyer = () => {
    if (!saisie.trim()) return
    const n = messages.filter((m) => m.de === 'moi').length
    setMessages((m) => [...m, { de: 'moi', texte: saisie }])
    setSaisie('')
    window.setTimeout(() => setMessages((m) => [...m, { de: 'equipe', texte: reponsesAssistance[Math.min(n + 1, reponsesAssistance.length - 1)] }]), 1200)
  }
  return (
    <Modale titre="Assistance" ouverte={ouvert} onFermer={onFermer}>
      <div className="flex flex-col gap-2" aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={`max-w-xs rounded-carte p-3 text-sm ${m.de === 'moi' ? 'self-end bg-primaire text-surface' : 'self-start bg-secondaire-clair'}`}>
            {m.texte}
          </p>
        ))}
      </div>
      <form
        className="flex items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          envoyer()
        }}
      >
        <div className="flex-1">
          <Champ libelle="Votre message" valeur={saisie} onChange={setSaisie} />
        </div>
        <button type="submit" aria-label="Envoyer" className="flex h-12 w-12 items-center justify-center rounded-bouton bg-primaire text-surface">
          <Send size={20} aria-hidden />
        </button>
      </form>
    </Modale>
  )
}

export default function Services() {
  const { dispatch } = useStore()
  const { afficher } = useToasts()
  const [chat, setChat] = useState(false)
  const [nbLocations, setNbLocations] = useState<Record<string, number>>({})

  const ajouter = (libelle: string, prix: number, quantite = 1, detail?: string) => {
    dispatch({ type: 'AJOUTER_AU_PANIER', articles: [{ source: 'service', libelle, prixUnitaire: prix, quantite, detail }] })
    afficher('Ajouté au panier', libelle)
  }

  return (
    <Ecran titre="Services" retour>
      <Bouton onClick={() => setChat(true)}>
        <MessageCircle size={18} aria-hidden /> Contacter l’équipe
      </Bouton>

      <Rubrique icone={<ParkingCircle size={20} aria-hidden />} titre="Parking">
        <p>
          {euros(parking.prix)} la journée en réservant dans l’app, au lieu de {euros(parking.prixSurPlace)} sur place.
        </p>
        <Bouton variante="secondaire" onClick={() => ajouter('Parking journée', parking.prix, 1, 'Jour de la visite')}>
          Réserver le parking
        </Bouton>
      </Rubrique>

      <Rubrique icone={<Bus size={20} aria-hidden />} titre="Accès et transports">
        {acces.map((a) => (
          <p key={a.mode}>
            <strong>{a.mode}</strong> : {a.texte}
          </p>
        ))}
      </Rubrique>

      <Rubrique icone={<Baby size={20} aria-hidden />} titre="Location poussettes et fauteuils">
        {locations.map((l) => (
          <div key={l.id} className="flex items-center justify-between gap-2">
            <span>
              {l.nom} · {l.prix === 0 ? 'Gratuit' : euros(l.prix)}
            </span>
            <Compteur libelle={l.nom} valeur={nbLocations[l.id] ?? 0} onChange={(v) => setNbLocations({ ...nbLocations, [l.id]: v })} max={5} />
          </div>
        ))}
        <Bouton
          variante="secondaire"
          desactive={!Object.values(nbLocations).some(Boolean)}
          onClick={() => {
            locations.filter((l) => nbLocations[l.id]).forEach((l) => ajouter(`Location ${l.nom.toLowerCase()}`, l.prix, nbLocations[l.id], 'À retirer à l’entrée'))
            setNbLocations({})
          }}
        >
          Réserver
        </Bouton>
      </Rubrique>

      <Rubrique icone={<Accessibility size={20} aria-hidden />} titre="Accessibilité">
        <ul className="list-disc pl-5">
          {accessibilite.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </Rubrique>

      <Rubrique icone={<PackageSearch size={20} aria-hidden />} titre="Objets perdus et trouvés">
        <p>Décrivez l’objet perdu : nous vous prévenons dès qu’il est retrouvé.</p>
        <Formulaire libelle="Déclaration envoyée" envoyer="Déclarer la perte" champs={[{ libelle: 'Objet perdu' }, { libelle: 'Où et quand ?', multiligne: true }]} />
      </Rubrique>

      <Rubrique icone={<MessageSquareWarning size={20} aria-hidden />} titre="Réclamation">
        <Formulaire libelle="Réclamation envoyée" envoyer="Envoyer la réclamation" champs={[{ libelle: 'Objet' }, { libelle: 'Votre message', multiligne: true }]} />
      </Rubrique>

      <Rubrique icone={<HelpCircle size={20} aria-hidden />} titre="FAQ et centre d’aide" ouverte>
        {faq.map((f) => (
          <details key={f.q} className="rounded-petit bg-fond p-3">
            <summary className="min-h-6 cursor-pointer font-medium">{f.q}</summary>
            <p className="mt-2">{f.r}</p>
          </details>
        ))}
      </Rubrique>

      <Chat ouvert={chat} onFermer={() => setChat(false)} />
    </Ecran>
  )
}
