import Ecran from '../components/Ecran'
import { Bloc, Bouton, ElementListe, Puces, Section } from '../components/Placeholder'

export default function Visite() {
  return (
    <Ecran titre="Carte">
      <Puces libelles={['Membre 1', 'Membre 2', 'Membre 3']} />
      <Bloc libelle="Plan" hauteur="xl" />
      <Section titre="Liste">
        <ElementListe titre="Élément 1" vers="/visite/element-1" />
        <ElementListe titre="Élément 2" vers="/visite/element-2" />
        <ElementListe titre="Élément 3" vers="/visite/element-3" />
      </Section>
      <Bouton vers="/visite/fin" variante="secondaire">
        Fin de visite
      </Bouton>
    </Ecran>
  )
}
