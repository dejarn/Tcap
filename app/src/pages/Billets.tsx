import Ecran from '../components/Ecran'
import { Bouton, ElementListe, Section } from '../components/Placeholder'

export default function Billets() {
  return (
    <Ecran titre="Mes billets">
      <Section titre="Billets">
        <ElementListe titre="Billet 1" />
        <ElementListe titre="Billet 2" />
        <ElementListe titre="Billet 3" />
      </Section>
      <Bouton vers="/billets/acheter">Acheter</Bouton>
    </Ecran>
  )
}
