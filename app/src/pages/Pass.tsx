import Ecran from '../components/Ecran'
import { Bloc, Bouton, ElementListe, Section } from '../components/Placeholder'

export default function Pass() {
  return (
    <Ecran titre="Offres">
      <Bloc libelle="Bannière" hauteur="l" />
      <Section titre="Avantages">
        <ElementListe titre="Avantage 1" />
        <ElementListe titre="Avantage 2" />
        <ElementListe titre="Avantage 3" />
      </Section>
      <Section titre="Formules">
        <div className="grid grid-cols-2 gap-3">
          <Bloc libelle="Formule A" />
          <Bloc libelle="Formule B" />
        </div>
      </Section>
      <Bouton>S’abonner</Bouton>
    </Ecran>
  )
}
