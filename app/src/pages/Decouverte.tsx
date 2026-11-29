import { useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Bath, Clock, Cross, Info, Map, ParkingCircle, Ruler, ShoppingBag, SlidersHorizontal, Star, Timer, Users, Utensils, Zap } from 'lucide-react'
import { attractionParId, attractions } from '@commun/donnees/attractions'
import { horaires, presentation } from '@commun/donnees/infos'
import { LIBELLES_NIVEAU, NIVEAUX, zones } from '@commun/donnees/zones'
import type { Avis, Niveau, ZoneId } from '@commun/types'
import Ecran from '../components/Ecran'
import { CarteAttraction, VisuelAttraction } from '../components/metier'
import { ICONES_ZONE, NiveauBadge, STYLES_ZONE, ZoneBadge } from '../components/Niveau'
import { Bouton, Carte, Champ, Couverture, LigneLien, Modale, Puces, Section } from '../components/ui'
import { coupeFileRestants } from '../store/calculs'
import { useStore, useToasts } from '../store/Store'
import { useAlerteTour, useTempsAttente } from '../store/simulations'

export function Parc() {
  return (
    <Ecran titre="Le parc" retour>
      <Couverture surtitre="Le parc" titre={presentation.titre} pose="accueil" />
      <p className="text-sm leading-relaxed">{presentation.texte}</p>
      <Carte className="flex items-center gap-3">
        <Clock size={22} aria-hidden />
        <div>
          <p className="font-semibold">
            Aujourd’hui : {horaires.ouverture} – {horaires.fermeture}
          </p>
          <p className="text-sm text-texte-doux">{horaires.jours}</p>
        </div>
      </Carte>
      <Section titre="Deux zones, une par âge">
        {zones.map((z) => {
          const Icone = ICONES_ZONE[z.id]
          return (
            <Carte key={z.id} vers={`/attractions?zone=${z.id}`} className="flex items-start gap-3">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-bouton ${STYLES_ZONE[z.id].pastille}`}>
                <Icone size={22} aria-hidden />
              </span>
              <div>
                <p className="font-semibold">
                  {z.nom} · {z.ages}
                </p>
                <p className="text-sm text-texte-doux">{z.description}</p>
              </div>
            </Carte>
          )
        })}
      </Section>
      <Section titre="L’échelle de confiance">
        <Carte className="flex flex-col gap-2 text-sm">
          <p>Chaque attraction se vit à trois crans. Chacun choisit le sien, et chaque cran vaut autant que les autres.</p>
          <div className="flex flex-wrap gap-2">
            {NIVEAUX.map((n) => (
              <NiveauBadge key={n} niveau={n} />
            ))}
          </div>
        </Carte>
      </Section>
      <Section titre="Sur place">
        <Carte className="flex flex-col divide-y divide-ligne py-1">
          <LigneLien icone={<Utensils size={20} aria-hidden />} titre="Restaurants" detail="3 restaurants, menus et allergènes" vers="/restaurants" />
          <LigneLien icone={<ShoppingBag size={20} aria-hidden />} titre="Boutiques" detail="Souvenirs de Paulo" vers="/boutique" />
          <LigneLien icone={<Bath size={20} aria-hidden />} titre="Toilettes" detail="Dans chaque zone" vers="/carte?categorie=toilettes" />
          <LigneLien icone={<Cross size={20} aria-hidden />} titre="Infirmerie et secours" detail="Au centre du parc" vers="/carte?categorie=secours" />
          <LigneLien icone={<ParkingCircle size={20} aria-hidden />} titre="Parking et accès" vers="/services" />
          <LigneLien icone={<Info size={20} aria-hidden />} titre="Tous les services" vers="/services" />
        </Carte>
      </Section>
    </Ecran>
  )
}

type FiltreZone = ZoneId | 'toutes'
type FiltreNiveau = Niveau | 'tous'

export function Attractions() {
  const [params] = useSearchParams()
  const [zone, setZone] = useState<FiltreZone>((params.get('zone') as ZoneId) ?? 'toutes')
  const [niveau, setNiveau] = useState<FiltreNiveau>('tous')
  const [taille, setTaille] = useState('')
  // Filtres repliés : la liste s'affiche tout de suite.
  const [filtresOuverts, setFiltresOuverts] = useState(false)
  const actifs = [zone !== 'toutes', niveau !== 'tous', taille !== ''].filter(Boolean).length
  const attentes = useTempsAttente()

  const liste = attractions.filter(
    (a) =>
      (zone === 'toutes' || a.zone === zone) &&
      (niveau === 'tous' || a.sensations === niveau) &&
      (!taille || !a.restrictions.tailleMin || Number(taille) >= a.restrictions.tailleMin),
  )

  return (
    <Ecran titre="Attractions" retour>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-texte-doux" aria-live="polite">
          {liste.length} attraction{liste.length > 1 ? 's' : ''}
        </p>
        <button
          type="button"
          aria-expanded={filtresOuverts}
          aria-controls="filtres-attractions"
          onClick={() => setFiltresOuverts((o) => !o)}
          className="flex min-h-11 items-center gap-2 rounded-bouton border-2 border-primaire bg-blanc px-4 text-sm font-bold text-primaire"
        >
          <SlidersHorizontal size={18} aria-hidden />
          Filtrer{actifs > 0 && ` (${actifs})`}
        </button>
      </div>
      {filtresOuverts && (
        <div id="filtres-attractions" className="flex flex-col gap-4">
          <Puces<FiltreZone>
            libelle="Zone"
            valeur={zone}
            onChange={setZone}
            options={[{ id: 'toutes', libelle: 'Toutes les zones' }, ...zones.map((z) => ({ id: z.id, libelle: z.nom }))]}
          />
          <Puces<FiltreNiveau>
            libelle="Sensations"
            valeur={niveau}
            onChange={setNiveau}
            options={[{ id: 'tous', libelle: 'Toutes sensations' }, ...NIVEAUX.map((n) => ({ id: n, libelle: LIBELLES_NIVEAU[n].long }))]}
          />
          <Champ libelle="Taille de l’enfant (cm), pour filtrer" valeur={taille} onChange={setTaille} type="number" placeholder="Ex. 125" />
        </div>
      )}
      {liste.map((a) => (
        <CarteAttraction key={a.id} attraction={a} attente={attentes[a.id]} />
      ))}
    </Ecran>
  )
}

function Etoiles({ note }: { note: number }) {
  return (
    <span className="flex" aria-label={`${note} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={14} aria-hidden className={i <= Math.round(note) ? 'fill-niveau-plusplus text-niveau-plusplus' : 'text-placeholder-fonce'} />
      ))}
    </span>
  )
}

export function FicheAttraction() {
  const { attractionId } = useParams()
  const attraction = attractionParId(attractionId ?? '')
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const alerteTour = useAlerteTour()
  const attentes = useTempsAttente()
  const [avisLocaux, setAvisLocaux] = useState<Avis[]>([])
  const [ecrireAvis, setEcrireAvis] = useState(false)
  const [note, setNote] = useState<Avis['note']>(5)
  const [texte, setTexte] = useState('')

  if (!attraction) {
    return (
      <Ecran titre="Attraction" retour>
        <p>Attraction introuvable.</p>
        <Bouton vers="/attractions">Toutes les attractions</Bouton>
      </Ecran>
    )
  }

  const avis = [...avisLocaux, ...attraction.avis]
  const moyenne = avis.reduce((s, a) => s + a.note, 0) / avis.length
  const restants = coupeFileRestants(etat)
  const dejaReserve = etat.reservations.some((r) => r.ref === attraction.id && r.type === 'coupe-file')
  const defisDuMembre = etat.defis.filter((d) => d.attractionId === attraction.id)

  const reserverCoupeFile = () => {
    dispatch({
      type: 'RESERVER',
      reservation: { type: 'coupe-file', ref: attraction.id, libelle: `Coupe-file · ${attraction.nom}`, heure: 'Dans 20 min' },
    })
    afficher('Coupe-file réservé', `${attraction.nom} : présentez-vous à l’entrée coupe-file.`)
    alerteTour(attraction.nom)
  }

  return (
    <Ecran titre={attraction.nom} retour pied={<Bouton vers={`/attractions/${attraction.id}/oser`}>J’ai osé !</Bouton>}>
      <VisuelAttraction attraction={attraction} hauteur="h-44" />
      <div className="flex flex-wrap gap-2">
        <ZoneBadge zone={attraction.zone} />
        <NiveauBadge niveau={attraction.sensations} />
      </div>
      <p>{attraction.description}</p>

      <div className="grid grid-cols-3 gap-2 text-center text-sm">
        <Carte className="flex flex-col items-center gap-1 p-3">
          <Timer size={18} aria-hidden />
          <span className="font-semibold">{attentes[attraction.id]} min</span>
          <span className="text-xs text-texte-doux">d’attente</span>
        </Carte>
        <Carte className="flex flex-col items-center gap-1 p-3">
          <Clock size={18} aria-hidden />
          <span className="font-semibold">{attraction.duree}</span>
          <span className="text-xs text-texte-doux">de durée</span>
        </Carte>
        <Carte className="flex flex-col items-center gap-1 p-3">
          <Star size={18} aria-hidden />
          <span className="font-semibold">{moyenne.toFixed(1)}</span>
          <span className="text-xs text-texte-doux">{avis.length} avis</span>
        </Carte>
      </div>

      <Section titre="Restrictions">
        <Carte className="flex flex-col gap-1 text-sm">
          {attraction.restrictions.ageMin && <p>À partir de {attraction.restrictions.ageMin} ans</p>}
          {attraction.restrictions.tailleMin && (
            <p className="flex items-center gap-1">
              <Ruler size={14} aria-hidden /> Taille minimum : {attraction.restrictions.tailleMin} cm
            </p>
          )}
          {attraction.restrictions.accompagne && <p>{attraction.restrictions.accompagne}</p>}
        </Carte>
      </Section>

      <Section titre={attraction.momentFamille ? 'Moment en famille' : 'Les défis, à chacun son cran'}>
        {attraction.momentFamille ? (
          <Carte className="flex items-center gap-3">
            <Users size={22} aria-hidden />
            <p className="text-sm">{attraction.momentFamille}</p>
          </Carte>
        ) : (
          NIVEAUX.filter((n) => attraction.defis[n]).map((n) => (
            <Carte key={n} className="flex items-center justify-between gap-3">
              <p className="text-sm">{attraction.defis[n]}</p>
              <NiveauBadge niveau={n} court />
            </Carte>
          ))
        )}
        {defisDuMembre.length > 0 && (
          <p className="text-sm text-succes">
            Déjà osé par {[...new Set(defisDuMembre.map((d) => etat.famille.find((m) => m.id === d.membreId)?.prenom))].join(', ')}.
          </p>
        )}
      </Section>

      {attraction.coupeFile && (
        <Carte className="flex flex-col gap-2">
          <p className="flex items-center gap-2 font-semibold">
            <Zap size={18} aria-hidden /> Coupe-file
          </p>
          {dejaReserve ? (
            <p className="text-sm text-succes">Réservé : présentez-vous à l’entrée coupe-file.</p>
          ) : restants === 0 ? (
            <>
              <p className="text-sm text-texte-doux">Réservé aux abonnés Paulo Pass et aux billets VIP.</p>
              <Bouton vers="/pass" variante="secondaire">
                Découvrir le Paulo Pass
              </Bouton>
            </>
          ) : (
            <Bouton onClick={reserverCoupeFile} variante="secondaire">
              Réserver un coupe-file ({restants === 'illimite' ? 'illimité' : `${restants} restant${restants > 1 ? 's' : ''}`})
            </Bouton>
          )}
        </Carte>
      )}

      <Bouton vers={`/carte?lieu=${attraction.id}`} variante="secondaire">
        <Map size={18} aria-hidden /> Voir sur la carte
      </Bouton>

      <Section titre="Avis des visiteurs">
        <div className="flex items-center gap-2">
          <Etoiles note={moyenne} />
          <span className="text-sm">{moyenne.toFixed(1)} / 5</span>
        </div>
        {avis.map((a, i) => (
          <Carte key={i} className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{a.auteur}</span>
              <Etoiles note={a.note} />
            </div>
            <p className="text-sm">{a.texte}</p>
            <p className="text-xs text-texte-doux">{a.ilYaJours === 0 ? 'Aujourd’hui' : `Il y a ${a.ilYaJours} jours`}</p>
          </Carte>
        ))}
        <Bouton variante="secondaire" onClick={() => setEcrireAvis(true)}>
          Donner mon avis
        </Bouton>
      </Section>

      <Modale titre="Votre avis" ouverte={ecrireAvis} onFermer={() => setEcrireAvis(false)}>
        <div role="radiogroup" aria-label="Note" className="flex gap-1">
          {([1, 2, 3, 4, 5] as const).map((n) => (
            <button key={n} type="button" role="radio" aria-checked={note === n} aria-label={`${n} sur 5`} onClick={() => setNote(n)} className="flex h-11 w-11 items-center justify-center">
              <Star size={28} aria-hidden className={n <= note ? 'fill-niveau-plusplus text-niveau-plusplus' : 'text-placeholder-fonce'} />
            </button>
          ))}
        </div>
        <Champ libelle="Votre commentaire" valeur={texte} onChange={setTexte} multiligne />
        <Bouton
          onClick={() => {
            setAvisLocaux([{ auteur: etat.utilisateur.prenom, note, texte: texte || 'Super moment en famille.', ilYaJours: 0 }, ...avisLocaux])
            setEcrireAvis(false)
            setTexte('')
            afficher('Merci pour votre avis !')
          }}
        >
          Publier
        </Bouton>
      </Modale>
    </Ecran>
  )
}
