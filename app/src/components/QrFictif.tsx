// QR code fictif : motif déterministe dérivé du texte, avec les trois repères de coin. Non scannable.
const TAILLE = 25

function hacher(texte: string) {
  let h = 2166136261
  for (let i = 0; i < texte.length; i++) h = Math.imul(h ^ texte.charCodeAt(i), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

const dansRepere = (x: number, y: number) => {
  const coins = [
    [0, 0],
    [TAILLE - 7, 0],
    [0, TAILLE - 7],
  ]
  return coins.find(([cx, cy]) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7)
}

export default function QrFictif({ valeur, className = '' }: { valeur: string; className?: string }) {
  const alea = hacher(valeur)
  const cases: { x: number; y: number }[] = []
  for (let y = 0; y < TAILLE; y++) {
    for (let x = 0; x < TAILLE; x++) {
      const coin = dansRepere(x, y)
      if (coin) {
        const [cx, cy] = coin
        const dx = x - cx
        const dy = y - cy
        const bord = dx === 0 || dy === 0 || dx === 6 || dy === 6
        const centre = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4
        if (bord || centre) cases.push({ x, y })
      } else if (alea() > 0.52) {
        cases.push({ x, y })
      }
    }
  }
  return (
    <svg viewBox={`-2 -2 ${TAILLE + 4} ${TAILLE + 4}`} role="img" aria-label={`QR code du billet ${valeur}`} className={`bg-surface ${className}`}>
      {cases.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} className="fill-texte" />
      ))}
    </svg>
  )
}
