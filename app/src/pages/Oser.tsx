import { useState } from 'react'
import Ecran from '../components/Ecran'
import { Bloc, Bouton, Puces, Section } from '../components/Placeholder'

export default function Oser() {
  const [valide, setValide] = useState(false)

  if (valide) {
    return (
      <Ecran titre="Bravo">
        <Bloc libelle="Récompense plein écran" hauteur="xl" />
        <Bouton vers="/visite">Continuer</Bouton>
      </Ecran>
    )
  }

  return (
    <Ecran titre="Validation" retour>
      <Section titre="Choix">
        <Puces libelles={['Option A', 'Option B', 'Option C']} />
      </Section>
      <Bloc libelle="Scanner" hauteur="xl" />
      <Bouton onClick={() => setValide(true)}>Scanner (démo)</Bouton>
    </Ecran>
  )
}
