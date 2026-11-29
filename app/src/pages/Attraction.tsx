import { useParams } from 'react-router-dom'
import Ecran from '../components/Ecran'
import { Bloc, Bouton, LignesTexte, Section } from '../components/Placeholder'

export default function Attraction() {
  const { attractionId } = useParams()
  return (
    <Ecran titre={`Détail (${attractionId})`} retour>
      <Bloc libelle="Image" hauteur="l" />
      <LignesTexte nombre={3} />
      <Section titre="Options">
        <Bloc libelle="Option A" hauteur="s" />
        <Bloc libelle="Option B" hauteur="s" />
        <Bloc libelle="Option C" hauteur="s" />
      </Section>
      <Bouton variante="secondaire">Action secondaire</Bouton>
      <Bouton vers={`/visite/${attractionId}/oser`}>Action principale</Bouton>
    </Ecran>
  )
}
