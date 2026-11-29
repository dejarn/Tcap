import { Lock } from 'lucide-react'
import { attractionParId } from '@commun/donnees/attractions'
import { badges } from '@commun/donnees/badges'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import { NiveauBadge } from '../components/Niveau'
import { Bouton, Carte, Puces, Section } from '../components/ui'
import { membreParId, useStore } from '../store/Store'

/** Collection de badges d'un membre : pas de total comparé entre enfants (CLAUDE.md). */
export function Badges() {
  const { etat, dispatch } = useStore()
  const membre = membreParId(etat, etat.membreActif) ?? etat.famille[0]
  const gagnes = new Set(etat.badgesGagnes.filter((b) => b.membreId === membre.id).map((b) => b.badgeId))

  return (
    <Ecran titre="Badges de courage" retour>
      <Puces
        libelle="Membre de la famille"
        valeur={membre.id}
        onChange={(id) => dispatch({ type: 'CHOISIR_MEMBRE', id })}
        options={etat.famille.map((m) => ({ id: m.id, libelle: m.prenom }))}
      />
      <ul className="grid grid-cols-2 gap-3">
        {badges.map((b) => {
          const obtenu = gagnes.has(b.id)
          return (
            <li key={b.id} className={`flex flex-col items-center gap-2 rounded-carte p-3 text-center ${obtenu ? 'bg-surface shadow-carte' : 'bg-placeholder'}`}>
              {obtenu ? (
                <Mascotte pose={b.pose} taille="s" />
              ) : (
                <span className="flex h-16 w-16 items-center justify-center text-texte-doux">
                  <Lock size={28} aria-hidden />
                </span>
              )}
              <span className={`text-sm font-semibold ${obtenu ? '' : 'text-texte-doux'}`}>{b.nom}</span>
              <span className="text-xs text-texte-doux">{obtenu ? 'Obtenu' : `À découvrir : ${b.condition}`}</span>
            </li>
          )
        })}
      </ul>
    </Ecran>
  )
}

export function FinVisite() {
  const { etat } = useStore()
  const enfants = etat.famille.filter((m) => m.role === 'enfant')
  return (
    <Ecran titre="Fin de visite" retour>
      <div className="flex flex-col items-center gap-2 text-center">
        <Mascotte pose="bienveillance" taille="l" />
        <p className="font-titre text-xl font-black">Quelle journée !</p>
        <p className="text-sm text-texte-doux">Paulo est fier de chacun de vos petits pas.</p>
      </div>
      {enfants.map((m) => {
        const defis = etat.defis.filter((d) => d.membreId === m.id)
        const nbBadges = etat.badgesGagnes.filter((b) => b.membreId === m.id).length
        return (
          <Section key={m.id} titre={m.prenom}>
            <Carte className="flex flex-col gap-2">
              {defis.length === 0 ? (
                <p className="text-sm text-texte-doux">Aujourd’hui, {m.prenom} a découvert le parc. Regarder, c’est déjà un premier pas.</p>
              ) : (
                defis.map((d) => (
                  <div key={d.id} className="flex items-center justify-between gap-2 text-sm">
                    <span>{attractionParId(d.attractionId)?.nom}</span>
                    <NiveauBadge niveau={d.niveau} court />
                  </div>
                ))
              )}
              {nbBadges > 0 && <p className="text-sm font-semibold text-succes">Nouveaux badges : {nbBadges}</p>}
            </Carte>
          </Section>
        )
      })}
      <Carte className="text-sm">
        <p className="font-semibold">Le mot de Paulo</p>
        <p>« Oser, ce n’est pas ne pas avoir peur. C’est faire un petit pas quand même. À très vite ! »</p>
      </Carte>
      <Bouton vers={etat.abonnement ? '/billets/acheter' : '/pass'}>{etat.abonnement ? 'Prévoir la prochaine visite' : 'Revenir avec le Paulo Pass'}</Bouton>
      <Bouton vers="/badges" variante="secondaire">
        Voir les badges
      </Bouton>
    </Ecran>
  )
}
