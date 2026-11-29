import Ecran from '../components/Ecran'
import { Bloc, Bouton, LignesTexte } from '../components/Placeholder'

export default function Confirmation() {
  return (
    <Ecran titre="Confirmation">
      <Bloc libelle="Illustration" hauteur="xl" />
      <LignesTexte nombre={2} />
      <Bouton vers="/billets">Voir mes billets</Bouton>
    </Ecran>
  )
}
