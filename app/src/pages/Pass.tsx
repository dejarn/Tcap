import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { avantagesPass, formules } from '@commun/donnees/pass'
import type { Formule } from '@commun/types'
import Ecran from '../components/Ecran'
import QrFictif from '@commun/composants/QrFictif'
import { Bouton, Carte, Couverture, Section } from '../components/ui'
import { coupeFileRestants } from '../store/calculs'
import { useStore, useToasts } from '../store/Store'
import { dateCourte, euros } from '../format'

export default function Pass() {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const naviguer = useNavigate()
  const [params] = useSearchParams()
  const [formule, setFormule] = useState<Formule['id']>('annuel')

  const souscrire = () => {
    dispatch({ type: 'SOUSCRIRE_PASS', formule })
    afficher('Bienvenue dans le Paulo Pass !', 'Vos avantages sont actifs tout de suite.')
    if (etat.panier.length > 0 || params.get('retour')) naviguer(params.get('retour') ?? '/panier')
  }

  if (etat.abonnement) {
    const f = formules.find((x) => x.id === etat.abonnement!.formule)!
    const restants = coupeFileRestants(etat)
    return (
      <Ecran titre="Paulo Pass" retour>
        <Carte ton="vive" etiquette={f.nom} titre="Paulo Pass" pose="idee">
          <p className="text-sm">
            Famille {etat.utilisateur.nom} · membre depuis le {dateCourte(etat.abonnement.depuis)}
          </p>
          <div className="self-start rounded-petit bg-blanc p-2">
            <QrFictif valeur={`pass-${etat.utilisateur.nom}`} className="h-24 w-24" />
          </div>
        </Carte>
        <Section surtitre="Abonné" titre="Mes avantages">
          <Carte className="flex flex-col gap-2">
            <p className="font-titre font-semibold">Coupe-file restants : {restants === 'illimite' ? 'illimités' : restants}</p>
            <Bouton vers="/attente" variante="secondaire">
              Réserver un coupe-file
            </Bouton>
          </Carte>
          {avantagesPass.map((a) => (
            <p key={a.titre} className="flex items-start gap-2 text-sm">
              <Check size={18} aria-hidden className="shrink-0 text-succes" />
              <span>
                <strong>{a.titre}</strong> : {a.texte}
              </span>
            </p>
          ))}
        </Section>
        <Bouton
          variante="discret"
          onClick={() => {
            dispatch({ type: 'RESILIER_PASS' })
            afficher('Abonnement résilié', 'Vous pouvez revenir quand vous voulez.')
          }}
        >
          Résilier l’abonnement (démo)
        </Bouton>
      </Ecran>
    )
  }

  return (
    <Ecran titre="Paulo Pass" retour pied={<Bouton onClick={souscrire}>S’abonner · {euros(formules.find((f) => f.id === formule)!.prix)}</Bouton>}>
      <Couverture surtitre="Paulo Pass" titre="Revenez oser toute l’année." texte="En famille, avec des avantages à chaque visite." pose="idee" />
      <Section surtitre="Les avantages" titre="Ce que vous obtenez">
        {avantagesPass.map((a, i) => (
          <Carte key={a.titre} numero={i + 1} ton={i === 1 ? 'vive' : 'normale'} className="gap-1">
            <p className="font-titre font-semibold">{a.titre}</p>
            <p className="text-sm text-texte-doux">{a.texte}</p>
          </Carte>
        ))}
      </Section>
      <Section surtitre="À vous de choisir" titre="Formule">
        <div role="radiogroup" aria-label="Formule" className="grid grid-cols-2 gap-3">
          {formules.map((f) => (
            <button
              key={f.id}
              type="button"
              role="radio"
              aria-checked={formule === f.id}
              onClick={() => setFormule(f.id)}
              className={`flex flex-col items-start gap-1 rounded-carte border-2 bg-surface p-4 text-left ${formule === f.id ? 'border-primaire' : 'border-ligne'}`}
            >
              <span className="font-semibold">{f.nom}</span>
              <span className="font-titre text-xl font-semibold text-primaire">
                {euros(f.prix)} <span className="text-sm font-normal">{f.periode}</span>
              </span>
              <span className="text-xs text-texte-doux">{f.detail}</span>
            </button>
          ))}
        </div>
      </Section>
    </Ecran>
  )
}
