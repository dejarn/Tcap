import { Lock } from 'lucide-react'
import { attractionParId } from '@commun/donnees/attractions'
import { badgeParId, badges } from '@commun/donnees/badges'
import Ecran from '../components/Ecran'
import Mascotte from '../components/Mascotte'
import { ZoneBadge } from '../components/Niveau'
import { Bouton, Carte, Couverture, Puces, Section } from '../components/ui'
import { membreParId, useStore } from '../store/Store'

/** Collection de badges d'un membre : pas de total comparé entre enfants (CLAUDE.md). */
export function Badges() {
  const { etat, dispatch } = useStore()
  const membre = membreParId(etat, etat.membreActif) ?? etat.famille[0]
  const gagnes = new Set(etat.badgesGagnes.filter((b) => b.membreId === membre.id).map((b) => b.badgeId))

  return (
    <Ecran titre="Badges de courage" retour>
      <p className="text-sm text-texte-doux">Un badge par zone, gagné dès qu’on essaie un atelier, quel que soit le cran.</p>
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
              <ZoneBadge zone={b.zone} />
              <span className="text-xs text-texte-doux">{obtenu ? 'Obtenu' : `À découvrir : ${b.condition}`}</span>
            </li>
          )
        })}
      </ul>
    </Ecran>
  )
}

/**
 * Récapitulatif de fin de visite. Les crans n'y apparaissent pas : on liste ce que chacun a osé,
 * sans rien qui permette de comparer les enfants entre eux.
 */
export function FinVisite() {
  const { etat } = useStore()
  const enfants = etat.famille.filter((m) => m.role === 'enfant')
  return (
    <Ecran titre="Fin de visite" retour>
      <Couverture surtitre="Fin de visite" titre="Quelle journée !" texte="Capy est fier de chacun de vos petits pas." pose="bienveillance" signature="Vous avez osé !" />
      {enfants.map((m) => {
        const osees = [...new Set(etat.defis.filter((d) => d.membreId === m.id).map((d) => d.attractionId))]
        const badgesDuJour = etat.badgesGagnes.filter((b) => b.membreId === m.id).map((b) => badgeParId(b.badgeId))
        return (
          <Section key={m.id} titre={m.prenom}>
            <Carte etiquette={osees.length > 0 ? 'bravo !' : 'premier pas'} className="gap-2">
              {osees.length === 0 ? (
                <p className="text-sm text-texte-doux">Aujourd’hui, {m.prenom} a découvert le parc. Regarder, c’est déjà un premier pas.</p>
              ) : (
                <>
                  <p className="text-sm font-semibold">{m.prenom} a osé :</p>
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                    {osees.map((id) => (
                      <li key={id}>{attractionParId(id)?.nom}</li>
                    ))}
                  </ul>
                </>
              )}
              {badgesDuJour.length > 0 && (
                <p className="text-sm font-semibold text-succes">Badges : {badgesDuJour.map((b) => b.nom).join(', ')}</p>
              )}
            </Carte>
          </Section>
        )
      })}
      <Carte ton="vive" titre="Le mot de Capy" pose="communaute">
        <p className="text-sm leading-relaxed">« Oser, ce n’est pas ne pas avoir peur. C’est faire un petit pas quand même. À très vite ! »</p>
      </Carte>
      <Bouton vers="/billets/acheter">Prévoir la prochaine visite</Bouton>
      <Bouton vers="/badges" variante="secondaire">
        Voir les badges
      </Bouton>
    </Ecran>
  )
}
