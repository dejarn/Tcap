import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Footprints, LocateFixed, Navigation, ScanLine, Search, X } from 'lucide-react'
import { lieux, LIBELLES_CATEGORIE } from '@commun/donnees/lieux'
import type { CategorieLieu } from '@commun/types'
import Ecran from '../components/Ecran'
import PlanParc, { ICONES_CATEGORIE } from '../components/PlanParc'
import { Bouton, Carte, LigneLien, Modale, Puces } from '../components/ui'
import { minutesAPied } from '../store/calculs'
import { useStore } from '../store/Store'
import { useTempsAttente } from '../store/simulations'

type Filtre = CategorieLieu | 'tout'
const CATEGORIES = Object.keys(LIBELLES_CATEGORIE) as CategorieLieu[]

export default function CarteParc() {
  const { etat, dispatch } = useStore()
  const [params] = useSearchParams()
  const [filtre, setFiltre] = useState<Filtre>((params.get('categorie') as CategorieLieu) ?? 'tout')
  const [recherche, setRecherche] = useState('')
  const [selection, setSelection] = useState<string | null>(params.get('lieu'))
  const [itineraire, setItineraire] = useState(false)
  const [autorisation, setAutorisation] = useState(false)
  const attentes = useTempsAttente()

  const visibles = useMemo(
    () =>
      lieux.filter(
        (l) => (filtre === 'tout' || l.categorie === filtre) && l.nom.toLowerCase().includes(recherche.trim().toLowerCase()),
      ),
    [filtre, recherche],
  )
  const lieu = lieux.find((l) => l.id === selection) ?? null

  const guider = () => {
    if (!etat.position) {
      setAutorisation(true)
      return
    }
    setItineraire(true)
    if (lieu) dispatch({ type: 'GUIDER', lieuId: lieu.id })
  }

  return (
    // La fiche du lieu choisi est épinglée en bas de l'écran (au-dessus des onglets) pour rester visible
    // dès qu'on touche un repère, avec le plan et l'itinéraire toujours au-dessus.
    <Ecran
      titre="Carte du parc"
      pied={
        lieu && (
          <section aria-live="polite" aria-label={`Lieu sélectionné : ${lieu.nom}`} className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-titre font-semibold">{lieu.nom}</p>
                <p className="text-sm text-texte-doux">
                  {LIBELLES_CATEGORIE[lieu.categorie]}
                  {lieu.categorie === 'attraction' && ` · ${attentes[lieu.id]} min d’attente`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelection(null)
                  setItineraire(false)
                }}
                aria-label="Fermer la fiche du lieu"
                className="-mr-1 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-pastille text-texte-doux"
              >
                <X size={20} aria-hidden />
              </button>
            </div>
            {itineraire && etat.position && (
              <p className="flex items-center gap-2 rounded-petit bg-info-clair px-3 py-2 text-sm text-info">
                <Footprints size={18} aria-hidden />
                {minutesAPied(etat.position, lieu.plan)} min à pied · suivez les pointillés
              </p>
            )}
            <div className="flex gap-2">
              <Bouton onClick={guider} variante={lieu.categorie === 'attraction' ? 'secondaire' : 'principal'}>
                <Navigation size={18} aria-hidden /> Y aller
              </Bouton>
              {lieu.vers && (
                <Bouton vers={lieu.vers} variante="secondaire">
                  Voir la fiche
                </Bouton>
              )}
            </div>
            {lieu.categorie === 'attraction' && (
              <Bouton vers={`/attractions/${lieu.id}/oser`}>
                <ScanLine size={18} aria-hidden /> J’ai osé !
              </Bouton>
            )}
          </section>
        )
      }
    >
      <div className="relative">
        <Search size={18} aria-hidden className="absolute left-3 top-1/2 -translate-y-1/2 text-texte-doux" />
        <input
          type="search"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher un lieu"
          aria-label="Rechercher un lieu"
          className="min-h-12 w-full rounded-bouton bg-blanc shadow-carte pl-10 pr-3"
        />
      </div>
      <Puces<Filtre>
        libelle="Catégorie"
        valeur={filtre}
        onChange={setFiltre}
        options={[
          { id: 'tout', libelle: 'Tout' },
          ...CATEGORIES.map((c) => {
            const Icone = ICONES_CATEGORIE[c]
            return { id: c, libelle: <><Icone size={16} aria-hidden /> {LIBELLES_CATEGORIE[c]}</> }
          }),
        ]}
      />

      <div className="relative">
        <PlanParc
          lieux={visibles}
          selection={selection}
          onSelection={(id) => {
            setSelection(id)
            setItineraire(false)
          }}
          position={etat.position}
          destination={itineraire && lieu ? lieu.plan : null}
        />
        <button
          type="button"
          onClick={() => (etat.position ? null : setAutorisation(true))}
          aria-label={etat.position ? 'Position affichée' : 'Me localiser'}
          className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-pastille bg-surface shadow-carte"
        >
          <LocateFixed size={22} aria-hidden className={etat.position ? 'text-plan-vous' : 'text-texte'} />
        </button>
      </div>

      <Carte className="flex flex-col divide-y divide-ligne py-1">
          {visibles.slice(0, 30).map((l) => {
            const Icone = ICONES_CATEGORIE[l.categorie]
            return (
              <LigneLien
                key={l.id}
                icone={<Icone size={20} aria-hidden />}
                titre={l.nom}
                detail={
                  l.categorie === 'attraction'
                    ? `${attentes[l.id]} min d’attente`
                    : etat.position
                      ? `${minutesAPied(etat.position, l.plan)} min à pied`
                      : LIBELLES_CATEGORIE[l.categorie]
                }
                onClick={() => setSelection(l.id)}
              />
            )
          })}
          {visibles.length === 0 && <p className="py-3 text-sm text-texte-doux">Aucun lieu ne correspond à votre recherche.</p>}
      </Carte>

      <Link to="/attente" className="text-center text-sm font-medium text-primaire underline underline-offset-2">
        Voir tous les temps d’attente
      </Link>

      <Modale titre="Autoriser la localisation ?" ouverte={autorisation} onFermer={() => setAutorisation(false)}>
        <p className="text-sm">
          Tcap’Club utilise votre position uniquement pendant la visite, pour vous guider dans le parc. Elle n’est ni stockée ni partagée.
        </p>
        <Bouton
          onClick={() => {
            dispatch({ type: 'LOCALISER' })
            setAutorisation(false)
            if (lieu) {
              setItineraire(true)
              dispatch({ type: 'GUIDER', lieuId: lieu.id })
            }
          }}
        >
          Autoriser (démo)
        </Bouton>
        <Bouton variante="secondaire" onClick={() => setAutorisation(false)}>
          Plus tard
        </Bouton>
      </Modale>
    </Ecran>
  )
}
