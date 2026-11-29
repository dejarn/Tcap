// Paulo le capybara : toujours décoratif (alt="", aria-hidden). Poses : docs/design.md §3.
const POSES = import.meta.glob('../../../commun/assets/mascotte/*.webp', { eager: true, import: 'default' }) as Record<string, string>

const urlPose = (pose: string) =>
  Object.entries(POSES).find(([chemin]) => chemin.endsWith(`/${pose}.webp`))?.[1] ?? Object.values(POSES)[0]

const TAILLES = { s: 'h-16 w-16', m: 'h-28 w-28', l: 'h-44 w-44' }

export default function Mascotte({ pose, taille = 'm', className = '' }: { pose: string; taille?: keyof typeof TAILLES; className?: string }) {
  return <img src={urlPose(pose)} alt="" aria-hidden className={`object-contain ${TAILLES[taille]} ${className}`} />
}
