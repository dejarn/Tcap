import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FerrisWheel, Loader2, ScanLine } from 'lucide-react'
import { attractions } from '@commun/donnees/attractions'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import { Bouton, Carte, LigneLien, Section } from '../components/ui'
import { attractionScannee } from '../store/calculs'
import { useStore } from '../store/Store'

/**
 * « J'ai osé ! » depuis la barre d'onglets : on scanne d'abord, le QR code identifie l'attraction,
 * puis on choisit qui a osé et à quel cran (docs/frontend.md §5). Le scan est simulé.
 */
export default function Scanner() {
  const { etat } = useStore()
  const naviguer = useNavigate()
  const [lecture, setLecture] = useState(false)
  const [manuel, setManuel] = useState(false)
  const minuteur = useRef<number>()
  useEffect(() => () => window.clearTimeout(minuteur.current), [])

  const scanner = () => {
    setLecture(true)
    minuteur.current = window.setTimeout(() => {
      naviguer(`/attractions/${attractionScannee(etat).id}/oser?origine=scan`)
    }, 1500)
  }

  return (
    <Ecran titre="J’ai osé !">
      <div className="flex items-center gap-3">
        <Mascotte pose="encouragement" taille="m" />
        <p className="text-sm">Bravo ! Scannez le QR code à la sortie de l’attraction : l’app retrouve le défi toute seule.</p>
      </div>

      <div
        aria-live="polite"
        className="flex h-64 flex-col items-center justify-center gap-3 rounded-carte border-2 border-dashed border-placeholder-fonce bg-placeholder text-texte-doux"
      >
        {lecture ? <Loader2 size={48} aria-hidden className="animate-spin" /> : <ScanLine size={48} aria-hidden />}
        <span className="text-sm">{lecture ? 'Lecture du QR code…' : 'Visez le QR code de l’attraction'}</span>
      </div>
      <Bouton onClick={scanner} desactive={lecture}>
        <ScanLine size={18} aria-hidden /> Scanner (démo)
      </Bouton>

      {manuel ? (
        <Section titre="Choisir l’attraction">
          <Carte className="flex flex-col divide-y divide-ligne py-1">
            {attractions.map((a) => (
              <LigneLien key={a.id} icone={<FerrisWheel size={20} aria-hidden />} titre={a.nom} vers={`/attractions/${a.id}/oser?origine=choix`} />
            ))}
          </Carte>
        </Section>
      ) : (
        <Bouton variante="discret" onClick={() => setManuel(true)}>
          Pas de QR code ? Choisir l’attraction
        </Bouton>
      )}
    </Ecran>
  )
}
