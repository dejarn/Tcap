import Ecran from '../components/Ecran'
import { Bloc, Bouton, ElementListe, Section } from '../components/Placeholder'

export default function FinVisite() {
  return (
    <Ecran titre="Fin de visite" retour>
      <Bloc libelle="Illustration" hauteur="l" />
      <Section titre="Récapitulatif">
        <ElementListe titre="Membre 1" />
        <ElementListe titre="Membre 2" />
      </Section>
      <Bouton vers="/pass">Appel à l’action</Bouton>
    </Ecran>
  )
}
