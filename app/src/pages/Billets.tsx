import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate, useParams } from 'react-router-dom'
import { differenceInHours, parseISO } from 'date-fns'
import { Download, Gift, Maximize2, Ticket, XCircle, Zap } from 'lucide-react'
import { CONDITIONS_ANNULATION, tauxRemboursement, typeBilletParId } from '@commun/donnees/tarifs'
import type { Billet } from '@commun/types'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import QrFictif from '@commun/composants/QrFictif'
import { EncartPass } from '../components/metier'
import { Bouton, Carte, Modale, Pastille, Section } from '../components/ui'
import { useStore, useToasts } from '../store/Store'
import { dateCourte, euros, jourVisite, pluriel } from '../format'

function CarteBillet({ billet }: { billet: Billet }) {
  const type = typeBilletParId(billet.type)
  return (
    <Carte vers={`/billets/${billet.id}`} className="flex items-center gap-3">
      <QrFictif valeur={billet.id} className="h-16 w-16 shrink-0" />
      <div className="flex flex-1 flex-col gap-0.5">
        <span className="font-semibold">{billet.titulaire}</span>
        <span className="text-sm">{type.nom}</span>
        <span className="text-sm first-letter:uppercase text-texte-doux">{jourVisite(billet.date)}</span>
      </div>
      <div className="flex flex-col items-end gap-1">
        {type.coupeFile && (
          <Pastille ton="info">
            <Zap size={12} aria-hidden /> Coupe-file
          </Pastille>
        )}
        {billet.cadeau && (
          <Pastille>
            <Gift size={12} aria-hidden /> Cadeau
          </Pastille>
        )}
      </div>
    </Carte>
  )
}

export function Billets() {
  const { etat } = useStore()
  const valides = etat.billets.filter((b) => b.statut === 'valide' && !b.cadeau)
  const cadeaux = etat.billets.filter((b) => b.statut === 'valide' && b.cadeau)
  const annules = etat.billets.filter((b) => b.statut === 'annule')
  const dates = [...new Set(valides.map((b) => b.date))].sort()

  return (
    <Ecran titre="Mes billets" pied={<Bouton vers="/billets/acheter">Acheter des billets</Bouton>}>
      {valides.length === 0 && cadeaux.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-6 text-center">
          <Mascotte pose="calendrier" taille="l" />
          <p className="font-semibold">Pas encore de billet</p>
          <p className="text-sm text-texte-doux">Choisissez votre date : Paulo vous attend au parc.</p>
        </div>
      ) : (
        dates.map((d) => (
          <Section key={d} titre={`Visite du ${jourVisite(d)}`}>
            {valides
              .filter((b) => b.date === d)
              .map((b) => (
                <CarteBillet key={b.id} billet={b} />
              ))}
          </Section>
        ))
      )}
      {cadeaux.length > 0 && (
        <Section titre="Billets offerts">
          {cadeaux.map((b) => (
            <CarteBillet key={b.id} billet={b} />
          ))}
        </Section>
      )}
      {!etat.abonnement && <EncartPass />}
      {annules.length > 0 && (
        <Section titre="Billets annulés">
          {annules.map((b) => (
            <p key={b.id} className="text-sm text-texte-doux">
              {b.titulaire} · {typeBilletParId(b.type).nom} · {dateCourte(b.date)}
            </p>
          ))}
        </Section>
      )}
    </Ecran>
  )
}

export function DetailBillet() {
  const { billetId } = useParams()
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const naviguer = useNavigate()
  const [pleinEcran, setPleinEcran] = useState(false)
  const [annulation, setAnnulation] = useState(false)
  const billet = etat.billets.find((b) => b.id === billetId)

  if (!billet) {
    return (
      <Ecran titre="Billet" retour>
        <p>Ce billet n’existe plus.</p>
        <Bouton vers="/billets">Mes billets</Bouton>
      </Ecran>
    )
  }

  const type = typeBilletParId(billet.type)
  const heuresAvant = differenceInHours(parseISO(billet.date), new Date())
  const taux = tauxRemboursement(heuresAvant)
  const annuler = () => {
    dispatch({ type: 'ANNULER_BILLET', id: billet.id, taux })
    afficher('Billet annulé', taux > 0 ? `Remboursement de ${euros(billet.prix * taux)} sous 5 jours.` : 'Ce billet n’était plus remboursable.')
    naviguer('/billets', { replace: true })
  }

  return (
    <Ecran titre="Billet" retour>
      <Carte className="flex flex-col items-center gap-3 text-center">
        <QrFictif valeur={billet.id} className="h-48 w-48" />
        <div>
          <p className="font-titre text-xl font-semibold">{billet.titulaire}</p>
          <p>{type.nom}</p>
          <p className="first-letter:uppercase text-texte-doux">{jourVisite(billet.date)}</p>
        </div>
        {billet.cadeau && (
          <p className="rounded-petit bg-secondaire-clair p-3 text-sm">
            <Gift size={14} aria-hidden className="mr-1 inline" />
            Pour {billet.cadeau.pour} {billet.cadeau.message && `: « ${billet.cadeau.message} »`}
          </p>
        )}
        <p className="text-xs text-texte-doux">N° {billet.id.toUpperCase()}</p>
      </Carte>

      <Bouton onClick={() => setPleinEcran(true)}>
        <Maximize2 size={18} aria-hidden /> Présenter à l’entrée
      </Bouton>
      <Bouton onClick={() => window.print()} variante="secondaire">
        <Download size={18} aria-hidden /> Télécharger en PDF
      </Bouton>
      {billet.statut === 'valide' && (
        <Bouton onClick={() => setAnnulation(true)} variante="danger">
          <XCircle size={18} aria-hidden /> Annuler ce billet
        </Bouton>
      )}

      {pleinEcran && (
        <div role="dialog" aria-modal="true" aria-label="Billet plein écran" className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-surface p-6 text-center">
          <Ticket size={28} aria-hidden />
          <QrFictif valeur={billet.id} className="w-full" />
          <p className="font-titre text-xl font-semibold">{billet.titulaire}</p>
          <p className="text-sm text-texte-doux">Montrez ce code au contrôle, luminosité au maximum.</p>
          <Bouton onClick={() => setPleinEcran(false)} variante="secondaire">
            Fermer
          </Bouton>
        </div>
      )}

      <Modale titre="Annuler le billet" ouverte={annulation} onFermer={() => setAnnulation(false)}>
        <ul className="list-disc pl-5 text-sm">
          {CONDITIONS_ANNULATION.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p className="rounded-petit bg-secondaire-clair p-3 text-sm">
          Visite dans {pluriel(Math.max(0, heuresAvant), 'heure')} :{' '}
          <strong>{taux > 0 ? `remboursement de ${euros(billet.prix * taux)}` : 'non remboursable'}</strong>.
        </p>
        <Bouton onClick={annuler} variante="danger">
          Confirmer l’annulation
        </Bouton>
        <Bouton onClick={() => setAnnulation(false)} variante="secondaire">
          Garder mon billet
        </Bouton>
      </Modale>

      {/* Version imprimable (PDF via l'impression du navigateur) */}
      {createPortal(
        <div className="zone-impression hidden p-8 font-texte text-texte">
          <h1 className="text-2xl font-bold">Tcap’Club · Billet</h1>
          <p className="mt-2">
            {billet.titulaire} · {type.nom} · {jourVisite(billet.date)}
          </p>
          <QrFictif valeur={billet.id} className="mt-4 h-64 w-64" />
          <p className="mt-2 text-sm">N° {billet.id.toUpperCase()} · Maquette : billet fictif</p>
        </div>,
        document.body,
      )}
    </Ecran>
  )
}
