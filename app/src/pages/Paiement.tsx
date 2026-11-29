import Ecran from '../components/Ecran'
import { Bloc, Bouton, Section } from '../components/Placeholder'

// Paiement fictif : aucun champ de carte, aucun service branché (CLAUDE.md).
export default function Paiement() {
  return (
    <Ecran titre="Paiement" retour>
      <Section titre="Récapitulatif">
        <Bloc libelle="Récapitulatif de commande" hauteur="l" />
      </Section>
      <Bouton vers="/billets/confirmation">Payer (démo)</Bouton>
    </Ecran>
  )
}
