import { Link } from 'react-router-dom'
import Ecran from '../components/Ecran'
import { Bloc, Bouton, LignesTexte, Section } from '../components/Placeholder'

const RACCOURCIS = [
  { libelle: 'Raccourci 1', vers: '/billets/acheter' },
  { libelle: 'Raccourci 2', vers: '/visite' },
  { libelle: 'Raccourci 3', vers: '/ateliers' },
  { libelle: 'Raccourci 4', vers: '/pass' },
]

export default function Accueil() {
  return (
    <Ecran titre="Bonjour [Prénom]">
      <Bloc libelle="Bannière / mascotte" hauteur="l" />
      <Section titre="Prochaine visite">
        <div className="rounded-carte bg-surface p-4 shadow-carte">
          <LignesTexte nombre={3} />
        </div>
      </Section>
      <Section titre="Raccourcis">
        <div className="grid grid-cols-2 gap-3">
          {RACCOURCIS.map((r) => (
            <Link
              key={r.libelle}
              to={r.vers}
              className="flex min-h-20 items-center justify-center rounded-carte bg-surface text-sm shadow-carte"
            >
              {r.libelle}
            </Link>
          ))}
        </div>
      </Section>
      <Section titre="Section">
        <Bloc libelle="Carrousel / actualités" />
      </Section>
      <Bouton vers="/visite" variante="secondaire">
        Action de démo
      </Bouton>
    </Ecran>
  )
}
