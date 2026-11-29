import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { format, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'
import { Gift } from 'lucide-react'
import { dans } from '@commun/donnees/dates'
import { typesBillet } from '@commun/donnees/tarifs'
import type { ArticlePanier, TypeBilletId } from '@commun/types'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import { Bouton, Carte, Champ, Compteur, Interrupteur, Section } from '../components/ui'
import { useStore } from '../store/Store'
import { euros, jourVisite } from '../format'

const ETAPES = ['Date', 'Billets', 'Récapitulatif']
const JOURS = Array.from({ length: 21 }, (_, i) => dans(i + 1))

export default function Achat() {
  const { etat, dispatch } = useStore()
  const naviguer = useNavigate()
  const [etape, setEtape] = useState(0)
  const [date, setDate] = useState<string | null>(null)
  const [quantites, setQuantites] = useState<Record<TypeBilletId, number>>({ adulte: 0, enfant: 0, gratuit: 0, groupe: 0, vip: 0 })
  const [offrir, setOffrir] = useState(false)
  const [pour, setPour] = useState('')
  const [message, setMessage] = useState('')

  const nombre = Object.values(quantites).reduce((s, n) => s + n, 0)
  const groupeInvalide = quantites.groupe > 0 && quantites.groupe < 10

  /** Titulaires : d'abord les membres de la famille, puis des invités. */
  const articles = useMemo<Omit<ArticlePanier, 'id'>[]>(() => {
    const parents = etat.famille.filter((m) => m.role === 'parent').map((m) => m.prenom)
    const enfants = etat.famille.filter((m) => m.role === 'enfant').map((m) => m.prenom)
    let invite = 1
    const nommer = (liste: string[], i: number) => (offrir ? `Invité ${invite++}` : liste[i] ?? `Invité ${invite++}`)
    return typesBillet
      .filter((t) => quantites[t.id] > 0)
      .map((t) => {
        const source = t.id === 'adulte' ? parents : t.id === 'enfant' || t.id === 'gratuit' ? enfants : []
        const titulaires = Array.from({ length: quantites[t.id] }, (_, i) => nommer(source, i))
        return {
          source: 'billets' as const,
          libelle: `Billet ${t.nom}`,
          detail: date ? jourVisite(date) : undefined,
          prixUnitaire: t.prix,
          quantite: quantites[t.id],
          billet: { type: t.id, date: date!, titulaires, cadeau: offrir ? { pour: pour || 'Un proche', message } : undefined },
        }
      })
  }, [quantites, date, etat.famille, offrir, pour, message])

  const sousTotal = articles.reduce((s, a) => s + a.prixUnitaire * a.quantite, 0)

  const suivantPossible = etape === 0 ? date !== null : etape === 1 ? nombre > 0 && !groupeInvalide : true

  const valider = () => {
    dispatch({ type: 'AJOUTER_AU_PANIER', articles })
    naviguer('/panier')
  }

  return (
    <Ecran
      titre="Acheter des billets"
      retour
      pied={
        etape < 2 ? (
          <Bouton onClick={() => setEtape(etape + 1)} desactive={!suivantPossible}>
            Continuer
          </Bouton>
        ) : (
          <Bouton onClick={valider}>Ajouter au panier · {euros(sousTotal)}</Bouton>
        )
      }
    >
      <ol className="flex gap-2" aria-label="Étapes de l’achat">
        {ETAPES.map((e, i) => (
          <li key={e} className="flex flex-1 flex-col gap-1 text-xs" aria-current={i === etape ? 'step' : undefined}>
            <button type="button" onClick={() => i < etape && setEtape(i)} className="flex min-h-11 flex-col gap-1 text-left" disabled={i >= etape}>
              <span className={`h-1.5 w-full rounded-pastille ${i <= etape ? 'bg-primaire' : 'bg-placeholder'}`} />
              <span className={i === etape ? 'font-semibold' : 'text-texte-doux'}>
                {i + 1}. {e}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {etape === 0 && (
        <>
          <div className="flex items-center gap-3">
            <Mascotte pose="tablette" taille="s" />
            <p className="text-sm">Choisissez le jour de votre visite. Le parc est ouvert de 10 h à 19 h.</p>
          </div>
          <Section titre="Date de la visite">
            <div className="grid grid-cols-4 gap-2">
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
                    className={`flex min-h-16 flex-col items-center justify-center rounded-petit text-sm ${
                      choisi ? 'bg-primaire text-surface' : 'border border-ligne bg-surface'
                    }`}
                  >
                    <span className="text-xs first-letter:uppercase">{format(d, 'EEE', { locale: fr })}</span>
                    <span className="text-lg font-semibold">{format(d, 'd')}</span>
                    <span className="text-xs">{format(d, 'MMM', { locale: fr })}</span>
                  </button>
                )
              })}
            </div>
          </Section>
        </>
      )}

      {etape === 1 && (
        <>
          <Section titre="Types de billets">
            <Carte className="flex flex-col divide-y divide-ligne p-0">
              {typesBillet.map((t) => (
                <div key={t.id} className="flex items-center justify-between gap-2 px-4 py-3">
                  <div className="flex flex-col">
                    <span className="font-medium">{t.nom}</span>
                    <span className="text-sm text-texte-doux">{t.detail}</span>
                    <span className="text-sm font-semibold">{t.prix === 0 ? 'Gratuit' : euros(t.prix)}</span>
                  </div>
                  <Compteur libelle={t.nom} valeur={quantites[t.id]} onChange={(v) => setQuantites({ ...quantites, [t.id]: v })} max={t.id === 'groupe' ? 40 : 10} />
                </div>
              ))}
            </Carte>
            {groupeInvalide && <p className="text-sm text-alerte">Le tarif groupe s’applique à partir de 10 personnes.</p>}
          </Section>
          <Carte className="flex flex-col gap-3">
            <Interrupteur
              libelle="Offrir ces billets"
              detail="Billets cadeaux envoyés avec un message"
              actif={offrir}
              onChange={setOffrir}
            />
            {offrir && (
              <>
                <Champ libelle="Pour qui ?" valeur={pour} onChange={setPour} placeholder="Prénom de la personne" />
                <Champ libelle="Votre message" valeur={message} onChange={setMessage} multiligne placeholder="Un petit mot d’encouragement…" />
              </>
            )}
          </Carte>
        </>
      )}

      {etape === 2 && (
        <>
          <Section titre="Récapitulatif">
            <Carte className="flex flex-col gap-2">
              <p className="font-semibold first-letter:uppercase">{date && jourVisite(date)}</p>
              {articles.map((a) => (
                <div key={a.libelle} className="flex flex-col">
                  <div className="flex justify-between text-sm">
                    <span>
                      {a.quantite} × {a.libelle}
                    </span>
                    <span>{euros(a.prixUnitaire * a.quantite)}</span>
                  </div>
                  <span className="text-xs text-texte-doux">{a.billet!.titulaires.join(', ')}</span>
                </div>
              ))}
              {offrir && (
                <p className="flex items-center gap-2 text-sm">
                  <Gift size={16} aria-hidden /> Billets cadeaux pour {pour || 'un proche'}
                </p>
              )}
              <div className="flex justify-between border-t border-ligne pt-2 font-semibold">
                <span>Sous-total</span>
                <span>{euros(sousTotal)}</span>
              </div>
            </Carte>
          </Section>
          <p className="text-sm text-texte-doux">Code promo et Paulo Pass s’appliquent à l’étape suivante, dans le panier.</p>
        </>
      )}
    </Ecran>
  )
}
