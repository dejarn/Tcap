import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CreditCard, Loader2, ShoppingCart, Trash2 } from 'lucide-react'
import { REMISE_PASS } from '@commun/donnees/tarifs'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import { EncartPass } from '../components/metier'
import { Autocollant, Bouton, Carte, Champ, Compteur, Manuscrit, Section } from '../components/ui'
import { calculerPanier, trouverCode } from '../store/calculs'
import { useNotifier, useStore, useToasts } from '../store/Store'
import { nouvelId } from '../store/reducer'
import { euros } from '../format'

function Totaux() {
  const { etat } = useStore()
  const t = calculerPanier(etat.panier, etat.codePromo, etat.abonnement !== null)
  const code = trouverCode(etat.codePromo)
  return (
    <Carte className="flex flex-col gap-1 text-sm">
      <div className="flex justify-between">
        <span>Sous-total</span>
        <span>{euros(t.sousTotal)}</span>
      </div>
      {t.remisePass > 0 && (
        <div className="flex justify-between text-succes">
          <span>Remise Paulo Pass</span>
          <span>-{euros(t.remisePass)}</span>
        </div>
      )}
      {t.remisePromo > 0 && code && (
        <div className="flex justify-between text-succes">
          <span>Code {code.code}</span>
          <span>-{euros(t.remisePromo)}</span>
        </div>
      )}
      <div className="flex justify-between border-t border-ligne pt-2 text-base font-bold">
        <span>Total</span>
        <span>{euros(t.total)}</span>
      </div>
    </Carte>
  )
}

export function Panier() {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const [saisie, setSaisie] = useState(etat.codePromo ?? '')
  const abonne = etat.abonnement !== null
  const avecPass = calculerPanier(etat.panier, etat.codePromo, true)
  const sansPass = calculerPanier(etat.panier, etat.codePromo, false)
  const economie = sansPass.total - avecPass.total

  const appliquer = () => {
    const code = trouverCode(saisie)
    if (code) {
      dispatch({ type: 'APPLIQUER_CODE', code: code.code })
      afficher('Code appliqué', code.libelle)
    } else {
      afficher('Code inconnu', 'Vérifiez l’orthographe du code promo.')
    }
  }

  if (etat.panier.length === 0) {
    return (
      <Ecran titre="Panier" retour>
        <div className="flex flex-col items-center gap-3 py-8 text-center">
          <ShoppingCart size={40} aria-hidden className="text-texte-doux" />
          <p>Votre panier est vide.</p>
        </div>
        <Bouton vers="/billets/acheter">Acheter des billets</Bouton>
        <Bouton vers="/boutique" variante="secondaire">
          Voir la boutique
        </Bouton>
      </Ecran>
    )
  }

  return (
    <Ecran titre="Panier" retour pied={<Bouton vers="/paiement">Passer au paiement · {euros(calculerPanier(etat.panier, etat.codePromo, abonne).total)}</Bouton>}>
      <Section titre="Articles">
        <Carte className="flex flex-col divide-y divide-ligne p-0">
          {etat.panier.map((a) => (
            <div key={a.id} className="flex items-center gap-2 px-4 py-3">
              <div className="flex flex-1 flex-col">
                <span className="font-medium">{a.libelle}</span>
                {a.detail && <span className="text-sm first-letter:uppercase text-texte-doux">{a.detail}</span>}
                <span className="text-sm">{a.prixUnitaire === 0 ? 'Gratuit' : euros(a.prixUnitaire)}</span>
              </div>
              {a.source === 'billets' ? (
                <>
                  <span className="font-semibold">× {a.quantite}</span>
                  <button
                    type="button"
                    aria-label={`Retirer ${a.libelle}`}
                    onClick={() => dispatch({ type: 'CHANGER_QUANTITE', id: a.id, quantite: 0 })}
                    className="flex h-11 w-11 items-center justify-center text-texte-doux"
                  >
                    <Trash2 size={18} aria-hidden />
                  </button>
                </>
              ) : (
                <Compteur libelle={a.libelle} valeur={a.quantite} onChange={(q) => dispatch({ type: 'CHANGER_QUANTITE', id: a.id, quantite: q })} />
              )}
            </div>
          ))}
        </Carte>
      </Section>

      {!abonne && economie > 0 && (
        <EncartPass texte={`Avec le Paulo Pass, vous économisez ${euros(economie)} sur cette commande (-${REMISE_PASS} % sur les billets).`} />
      )}

      <Section titre="Code promo">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Champ libelle="Votre code" valeur={saisie} onChange={setSaisie} placeholder="Ex. PAULO10" />
          </div>
          <Bouton onClick={appliquer} variante="secondaire" pleineLargeur={false}>
            Appliquer
          </Bouton>
        </div>
      </Section>

      <Totaux />
    </Ecran>
  )
}

export function Paiement() {
  const { etat, dispatch } = useStore()
  const naviguer = useNavigate()
  const [moyen, setMoyen] = useState(etat.moyensPaiement[0]?.id)
  const [enCours, setEnCours] = useState(false)

  const payer = () => {
    setEnCours(true)
    const commandeId = nouvelId('cmd')
    const avecBillets = etat.panier.some((a) => a.source === 'billets')
    window.setTimeout(() => {
      dispatch({ type: 'PAYER', commandeId })
      naviguer(`/paiement/confirmation?type=${avecBillets ? 'billets' : 'commande'}`, { replace: true })
    }, 1200)
  }

  if (etat.panier.length === 0) {
    return (
      <Ecran titre="Paiement" retour>
        <p>Rien à payer pour le moment.</p>
        <Bouton vers="/">Retour à l’accueil</Bouton>
      </Ecran>
    )
  }

  return (
    <Ecran
      titre="Paiement"
      retour
      pied={
        <Bouton onClick={payer} desactive={enCours || !moyen}>
          {enCours ? <Loader2 size={20} aria-hidden className="animate-spin" /> : null}
          {enCours ? 'Paiement en cours…' : 'Payer (démo)'}
        </Bouton>
      }
    >
      <Totaux />
      <Section titre="Moyen de paiement" action={{ libelle: 'Gérer', vers: '/compte/paiement' }}>
        <div role="radiogroup" aria-label="Moyen de paiement" className="flex flex-col gap-2">
          {etat.moyensPaiement.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={moyen === m.id}
              onClick={() => setMoyen(m.id)}
              className={`flex min-h-14 items-center gap-3 rounded-carte border bg-surface px-4 ${moyen === m.id ? 'border-primaire' : 'border-ligne'}`}
            >
              <CreditCard size={22} aria-hidden />
              <span className="flex-1 text-left">
                {m.libelle} •••• {m.fin}
              </span>
              <span className="text-sm text-texte-doux">{m.expire}</span>
            </button>
          ))}
        </div>
      </Section>
      <p className="rounded-carte bg-info-clair p-3 text-sm text-info">
        Maquette : aucun paiement réel n’est effectué et aucune donnée bancaire n’est demandée.
      </p>
    </Ecran>
  )
}

export function Confirmation() {
  const [params] = useSearchParams()
  const billets = params.get('type') === 'billets'
  const notifier = useNotifier()
  // Commande de repas ou de boutique : on simule l'alerte « prête » quelques secondes plus tard.
  useEffect(() => {
    if (billets) return
    const t = window.setTimeout(
      () => notifier({ type: 'reservation', titre: 'Commande prête', texte: 'Votre commande vous attend au comptoir de retrait.' }),
      8000,
    )
    return () => window.clearTimeout(t)
  }, [billets, notifier])
  return (
    <Ecran titre="Merci !">
      <div className="-mx-4 -mt-5 flex flex-col items-center gap-3 bg-gradient-to-b from-degrade-debut via-degrade-milieu to-degrade-fin px-4 pb-6 pt-8 text-center">
        <div className="relative">
          <Mascotte pose="reussite" taille="l" />
          <Autocollant taille="s" className="absolute -right-12 top-0">{billets ? 'À très vite !' : 'C’est noté !'}</Autocollant>
        </div>
        <h2 className="font-affiche text-3xl font-bold">{billets ? 'C’est réservé !' : 'Commande confirmée'}</h2>
        {billets && <Manuscrit className="text-3xl">Cap ou pas cap ?</Manuscrit>}
        <p>
          {billets
            ? 'Vos billets sont dans l’app. Paulo a hâte de vous voir oser !'
            : 'Votre commande est payée. Vous recevrez une notification quand elle sera prête.'}
        </p>
      </div>
      <Bouton vers={billets ? '/billets' : '/compte/historique'}>{billets ? 'Voir mes billets' : 'Voir mes commandes'}</Bouton>
      {billets && (
        <Bouton vers="/programme" variante="secondaire">
          Réserver un atelier
        </Bouton>
      )}
    </Ecran>
  )
}
