import Ecran from '../components/Ecran'
import { ElementListe, Puces, Section } from '../components/Placeholder'

export default function Ateliers() {
  return (
    <Ecran titre="Activités" retour>
      <Puces libelles={['Filtre 1', 'Filtre 2', 'Filtre 3']} />
      <Section titre="Créneaux du jour">
        <ElementListe titre="Créneau 1" />
        <ElementListe titre="Créneau 2" />
        <ElementListe titre="Créneau 3" />
        <ElementListe titre="Créneau 4" />
      </Section>
    </Ecran>
  )
}
