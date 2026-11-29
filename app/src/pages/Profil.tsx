import Ecran from '../components/Ecran'
import { Bouton, ElementListe, Section } from '../components/Placeholder'

export default function Profil() {
  return (
    <Ecran titre="Profil" retour>
      <Section titre="Membres">
        <ElementListe titre="Membre 1" />
        <ElementListe titre="Membre 2" />
        <ElementListe titre="Membre 3" />
      </Section>
      <Section titre="Réglages">
        <ElementListe titre="Réglage 1" />
        <ElementListe titre="Réglage 2" />
      </Section>
      <Bouton variante="secondaire">Réinitialiser la démo</Bouton>
    </Ecran>
  )
}
