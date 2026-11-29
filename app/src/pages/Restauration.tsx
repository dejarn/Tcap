import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Clock, Leaf, ShoppingBag, ShoppingCart, Utensils } from 'lucide-react'
import { produits } from '@commun/donnees/boutique'
import { LIBELLES_ALLERGENE, restaurantParId, restaurants } from '@commun/donnees/restaurants'
import type { Allergene } from '@commun/types'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import { ZoneBadge } from '../components/Niveau'
import { Bouton, Carte, Compteur, Modale, Pastille, Puces, Section } from '../components/ui'
import { REMISE_PASS_BOUTIQUE } from '../store/calculs'
import { useStore, useToasts } from '../store/Store'
import { euros } from '../format'

function PiedPanier() {
  const { etat } = useStore()
  const nombre = etat.panier.reduce((s, a) => s + a.quantite, 0)
  if (nombre === 0) return null
  return (
    <Bouton vers="/panier">
      <ShoppingCart size={18} aria-hidden /> Voir le panier ({nombre})
    </Bouton>
  )
}

export function Restaurants() {
  return (
    <Ecran titre="Restaurants" retour pied={<PiedPanier />}>
      {restaurants.map((r) => (
        <Carte key={r.id} vers={`/restaurants/${r.id}`} className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold">{r.nom}</p>
            <Utensils size={18} aria-hidden className="text-texte-doux" />
          </div>
          <p className="text-sm text-texte-doux">{r.description}</p>
          <div className="flex flex-wrap items-center gap-2">
            {r.zone && <ZoneBadge zone={r.zone} />}
            <Pastille>{r.type}</Pastille>
            <span className="flex items-center gap-1 text-xs text-texte-doux">
              <Clock size={12} aria-hidden /> {r.horaires}
            </span>
          </div>
        </Carte>
      ))}
    </Ecran>
  )
}

type FiltreAllergene = Allergene | 'aucun'

export function FicheRestaurant() {
  const { restaurantId } = useParams()
  const r = restaurantParId(restaurantId ?? '')
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const [sans, setSans] = useState<FiltreAllergene>('aucun')
  const [table, setTable] = useState(false)
  const [couverts, setCouverts] = useState(etat.famille.length)
  if (!r) return null

  const reserverTable = (heure: string) => {
    dispatch({ type: 'RESERVER', reservation: { type: 'table', ref: r.id, libelle: `Table · ${r.nom}`, heure, detail: `${couverts} couverts` } })
    afficher('Table réservée', `${r.nom}, ${couverts} couverts à ${heure}.`)
    setTable(false)
  }

  return (
    <Ecran titre={r.nom} retour pied={<PiedPanier />}>
      <p>{r.description}</p>
      <div className="flex flex-wrap gap-2">
        {r.zone && <ZoneBadge zone={r.zone} />}
        <Pastille>{r.horaires}</Pastille>
        {r.emporter && <Pastille ton="info">À emporter</Pastille>}
      </div>
      {r.table && (
        <Bouton variante="secondaire" onClick={() => setTable(true)}>
          Réserver une table
        </Bouton>
      )}
      {etat.abonnement && <p className="text-sm text-succes">Paulo Pass : -{REMISE_PASS_BOUTIQUE} % appliqués au paiement.</p>}

      <Puces<FiltreAllergene>
        libelle="Masquer les plats contenant"
        valeur={sans}
        onChange={setSans}
        options={[{ id: 'aucun', libelle: 'Tous les plats' }, ...(Object.keys(LIBELLES_ALLERGENE) as Allergene[]).map((a) => ({ id: a, libelle: `Sans ${LIBELLES_ALLERGENE[a].toLowerCase()}` }))]}
      />

      {r.menu.map((c) => {
        const plats = c.plats.filter((p) => sans === 'aucun' || !p.allergenes.includes(sans))
        if (plats.length === 0) return null
        return (
          <Section key={c.categorie} titre={c.categorie}>
            {plats.map((p) => (
              <Carte key={p.id} className="flex flex-col gap-2 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-1 font-semibold">
                      {p.nom}
                      {p.vegetarien && <Leaf size={14} aria-label="Végétarien" className="text-succes" />}
                    </p>
                    {p.description && <p className="text-sm text-texte-doux">{p.description}</p>}
                  </div>
                  <span className="font-semibold">{euros(p.prix)}</span>
                </div>
                <p className="text-xs text-texte-doux">
                  Allergènes : {p.allergenes.length ? p.allergenes.map((a) => LIBELLES_ALLERGENE[a]).join(', ') : 'aucun'}
                </p>
                {r.emporter && (
                  <Bouton
                    variante="secondaire"
                    onClick={() => {
                      dispatch({ type: 'AJOUTER_AU_PANIER', articles: [{ source: 'restaurant', libelle: p.nom, detail: `${r.nom} · à emporter`, prixUnitaire: p.prix, quantite: 1 }] })
                      afficher('Ajouté au panier', p.nom)
                    }}
                  >
                    Ajouter · à emporter
                  </Bouton>
                )}
              </Carte>
            ))}
          </Section>
        )
      })}

      <Modale titre="Réserver une table" ouverte={table} onFermer={() => setTable(false)}>
        <div className="flex items-center justify-between">
          <span>Couverts</span>
          <Compteur libelle="couverts" valeur={couverts} onChange={setCouverts} min={1} max={12} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['12:00', '12:30', '13:00', '13:30', '14:00', '19:00'].map((h) => (
            <button key={h} type="button" onClick={() => reserverTable(h)} className="min-h-11 rounded-bouton border border-ligne">
              {h}
            </button>
          ))}
        </div>
      </Modale>
    </Ecran>
  )
}

export function Boutique() {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const categories = ['Tout', ...new Set(produits.map((p) => p.categorie))]
  const [categorie, setCategorie] = useState('Tout')
  return (
    <Ecran titre="Boutique" retour pied={<PiedPanier />}>
      <div className="flex items-center gap-3 rounded-carte bg-secondaire p-4 shadow-carte">
        <Mascotte pose="accueil" taille="s" />
        <p className="text-sm">
          Commandez en ligne et récupérez vos souvenirs à la sortie, à la Boutique de Paulo.
          {etat.abonnement && ` Paulo Pass : -${REMISE_PASS_BOUTIQUE} %.`}
        </p>
      </div>
      <Puces libelle="Catégorie" valeur={categorie} onChange={setCategorie} options={categories.map((c) => ({ id: c, libelle: c }))} />
      <ul className="grid grid-cols-2 gap-3">
        {produits
          .filter((p) => categorie === 'Tout' || p.categorie === categorie)
          .map((p) => (
            <li key={p.id} className="flex flex-col gap-2 rounded-carte bg-surface p-3 shadow-carte">
              <div className="flex h-24 items-center justify-center rounded-petit bg-secondaire-clair">
                {p.categorie === 'Peluches' ? <Mascotte pose="accueil" taille="s" /> : <ShoppingBag size={32} aria-hidden className="text-texte-doux" />}
              </div>
              <p className="text-sm font-semibold">{p.nom}</p>
              <p className="text-xs text-texte-doux">{p.description}</p>
              <p className="font-semibold">{euros(p.prix)}</p>
              <Bouton
                variante="secondaire"
                onClick={() => {
                  dispatch({ type: 'AJOUTER_AU_PANIER', articles: [{ source: 'boutique', libelle: p.nom, prixUnitaire: p.prix, quantite: 1 }] })
                  afficher('Ajouté au panier', p.nom)
                }}
              >
                Ajouter
              </Bouton>
            </li>
          ))}
      </ul>
    </Ecran>
  )
}
