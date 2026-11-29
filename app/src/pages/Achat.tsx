import { useState } from 'react'
import Ecran from '../components/Ecran'
import { Bloc, Bouton, ElementListe, Section } from '../components/Placeholder'

const ETAPES = ['Étape 1', 'Étape 2', 'Étape 3']

export default function Achat() {
  const [etape, setEtape] = useState(0)
  const derniere = etape === ETAPES.length - 1

  return (
    <Ecran titre="Achat" retour>
      <ol className="flex gap-2" aria-label="Étapes">
        {ETAPES.map((e, i) => (
          <li key={e} className="flex flex-1 flex-col gap-1 text-xs" aria-current={i === etape ? 'step' : undefined}>
            <span className={`h-1.5 rounded-pastille ${i <= etape ? 'bg-primaire' : 'bg-placeholder'}`} />
            <span className={i === etape ? 'font-semibold' : 'text-texte-doux'}>{e}</span>
          </li>
        ))}
      </ol>

      {etape === 0 && (
        <Section titre="Choix de la date">
          <Bloc libelle="Calendrier" hauteur="xl" />
        </Section>
      )}
      {etape === 1 && (
        <Section titre="Participants">
          <ElementListe titre="Participant 1" />
          <ElementListe titre="Participant 2" />
          <ElementListe titre="Participant 3" />
        </Section>
      )}
      {etape === 2 && (
        <>
          <Section titre="Récapitulatif">
            <Bloc libelle="Récapitulatif" hauteur="l" />
          </Section>
          <Bloc libelle="Encart promotionnel" hauteur="s" />
        </>
      )}

      {derniere ? (
        <Bouton vers="/billets/paiement">Continuer</Bouton>
      ) : (
        <Bouton onClick={() => setEtape(etape + 1)}>Suivant</Bouton>
      )}
    </Ecran>
  )
}
