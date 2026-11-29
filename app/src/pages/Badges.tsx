import Ecran from '../components/Ecran'
import { Puces, Section } from '../components/Placeholder'

export default function Badges() {
  return (
    <Ecran titre="Collection">
      <Puces libelles={['Membre 1', 'Membre 2', 'Membre 3']} />
      <Section titre="Section">
        <ul className="grid grid-cols-3 gap-3">
          {Array.from({ length: 9 }, (_, i) => (
            <li
              key={i}
              className="flex aspect-square items-center justify-center rounded-carte bg-placeholder text-xs text-texte-doux"
            >
              Élément {i + 1}
            </li>
          ))}
        </ul>
      </Section>
    </Ecran>
  )
}
