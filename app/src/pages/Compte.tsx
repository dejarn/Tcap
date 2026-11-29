import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CreditCard, LogOut, Trash2, UserPlus } from 'lucide-react'
import { visitesPassees } from '@commun/donnees/famille'
import { INTERETS } from '@commun/donnees/spectacles'
import Ecran from '../components/Ecran'
import { Bouton, Carte, Champ, Compteur, Interrupteur, Modale, Pastille, Section } from '../components/ui'
import { useStore, useToasts } from '../store/Store'
import { dateCourte, euros, pluriel } from '../format'

export function Profil() {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const naviguer = useNavigate()
  const [u, setU] = useState(etat.utilisateur)
  const maj = (cle: keyof typeof u) => (v: string) => setU({ ...u, [cle]: v })

  return (
    <Ecran titre="Mon profil" retour>
      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          dispatch({ type: 'MAJ_PROFIL', utilisateur: u })
          afficher('Profil mis à jour')
        }}
      >
        <Champ libelle="Prénom" valeur={u.prenom} onChange={maj('prenom')} autoComplete="given-name" />
        <Champ libelle="Nom" valeur={u.nom} onChange={maj('nom')} autoComplete="family-name" />
        <Champ libelle="E-mail" type="email" valeur={u.email} onChange={maj('email')} autoComplete="email" />
        <Champ libelle="Téléphone" type="tel" valeur={u.telephone} onChange={maj('telephone')} autoComplete="tel" />
        <Champ libelle="Ville" valeur={u.ville} onChange={maj('ville')} autoComplete="address-level2" />
        <Bouton type="submit">Enregistrer</Bouton>
      </form>
      <Bouton
        variante="danger"
        onClick={() => {
          dispatch({ type: 'DECONNEXION' })
          naviguer('/connexion', { replace: true })
        }}
      >
        <LogOut size={18} aria-hidden /> Se déconnecter
      </Bouton>
    </Ecran>
  )
}

export function Preferences() {
  const { etat, dispatch } = useStore()
  const p = etat.preferences
  const majNotif = (cle: keyof typeof p.notifications) => (v: boolean) =>
    dispatch({ type: 'MAJ_PREFERENCES', preferences: { ...p, notifications: { ...p.notifications, [cle]: v } } })

  return (
    <Ecran titre="Préférences" retour>
      <Section titre="Notifications">
        <Carte className="flex flex-col divide-y divide-ligne py-1">
          <Interrupteur libelle="Temps d’attente" detail="Quand une attraction a peu d’attente" actif={p.notifications.attente} onChange={majNotif('attente')} />
          <Interrupteur libelle="Spectacles" detail="15 min avant vos favoris" actif={p.notifications.spectacle} onChange={majNotif('spectacle')} />
          <Interrupteur libelle="Météo" detail="Alertes pendant la visite" actif={p.notifications.meteo} onChange={majNotif('meteo')} />
          <Interrupteur libelle="Offres et promotions" actif={p.notifications.promo} onChange={majNotif('promo')} />
        </Carte>
        <p className="text-xs text-texte-doux">Les fermetures, réservations et consignes de sécurité sont toujours envoyées.</p>
      </Section>
      <Section titre="Centres d’intérêt">
        <p className="text-sm text-texte-doux">Pour vous suggérer des spectacles et des ateliers.</p>
        <div className="flex flex-wrap gap-2">
          {INTERETS.map((i) => {
            const actif = p.interets.includes(i.id)
            return (
              <button
                key={i.id}
                type="button"
                aria-pressed={actif}
                onClick={() =>
                  dispatch({
                    type: 'MAJ_PREFERENCES',
                    preferences: { ...p, interets: actif ? p.interets.filter((x) => x !== i.id) : [...p.interets, i.id] },
                  })
                }
                className={`min-h-11 rounded-pastille px-4 text-sm ${actif ? 'bg-primaire font-bold text-blanc' : 'bg-blanc shadow-carte'}`}
              >
                {i.libelle}
              </button>
            )
          })}
        </div>
      </Section>
      <Section titre="Accessibilité">
        <Carte className="py-1">
          <Interrupteur
            libelle="Besoins d’accessibilité"
            detail="Afficher les accès adaptés et l’accès prioritaire"
            actif={p.accessibilite}
            onChange={(v) => dispatch({ type: 'MAJ_PREFERENCES', preferences: { ...p, accessibilite: v } })}
          />
        </Carte>
      </Section>
    </Ecran>
  )
}

export function Famille() {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  const [ajout, setAjout] = useState(false)
  const [prenom, setPrenom] = useState('')
  const [age, setAge] = useState(8)
  const [enfant, setEnfant] = useState(true)

  return (
    <Ecran titre="Famille et groupe" retour pied={<Bouton onClick={() => setAjout(true)}><UserPlus size={18} aria-hidden /> Ajouter un membre</Bouton>}>
      <Carte className="flex flex-col divide-y divide-ligne py-1">
        {etat.famille.map((m) => (
          <div key={m.id} className="flex min-h-14 items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-pastille bg-secondaire-clair font-semibold">{m.prenom[0]}</span>
            <div className="flex-1">
              <p className="font-medium">{m.prenom}</p>
              <p className="text-sm text-texte-doux">{m.role === 'parent' ? 'Parent accompagnateur' : `${m.age} ans`}</p>
            </div>
            {etat.famille.length > 1 && m.id !== 'aurelie' && (
              <button
                type="button"
                aria-label={`Retirer ${m.prenom}`}
                onClick={() => {
                  dispatch({ type: 'RETIRER_MEMBRE', id: m.id })
                  afficher(`${m.prenom} retiré du groupe`)
                }}
                className="flex h-11 w-11 items-center justify-center text-texte-doux"
              >
                <Trash2 size={18} aria-hidden />
              </button>
            )}
          </div>
        ))}
      </Carte>
      <p className="text-sm text-texte-doux">Les membres servent à nommer les billets. Les défis et les badges se suivent pour chaque enfant.</p>

      <Modale titre="Nouveau membre" ouverte={ajout} onFermer={() => setAjout(false)}>
        <Champ libelle="Prénom" valeur={prenom} onChange={setPrenom} />
        <Interrupteur libelle="Enfant" detail="De 6 à 10 ans : les défis et les badges sont pour les enfants" actif={enfant} onChange={setEnfant} />
        {enfant && (
          <div className="flex items-center justify-between">
            <span>Âge</span>
            <Compteur libelle="âge" valeur={age} onChange={setAge} min={6} max={10} />
          </div>
        )}
        <Bouton
          desactive={!prenom.trim()}
          onClick={() => {
            dispatch({ type: 'AJOUTER_MEMBRE', membre: { prenom: prenom.trim(), role: enfant ? 'enfant' : 'parent', age: enfant ? age : undefined } })
            afficher(`${prenom.trim()} ajouté`)
            setPrenom('')
            setAjout(false)
          }}
        >
          Ajouter
        </Bouton>
      </Modale>
    </Ecran>
  )
}

export function MoyensPaiement() {
  const { etat, dispatch } = useStore()
  const { afficher } = useToasts()
  return (
    <Ecran titre="Moyens de paiement" retour>
      {etat.moyensPaiement.map((m) => (
        <Carte key={m.id} className="flex items-center gap-3">
          <CreditCard size={24} aria-hidden />
          <div className="flex-1">
            <p className="font-medium">
              {m.libelle} •••• {m.fin}
            </p>
            <p className="text-sm text-texte-doux">Expire fin {m.expire}</p>
          </div>
        </Carte>
      ))}
      <Bouton
        variante="secondaire"
        onClick={() => {
          dispatch({ type: 'AJOUTER_MOYEN_PAIEMENT' })
          afficher('Carte de démo ajoutée')
        }}
      >
        Ajouter (démo)
      </Bouton>
      <p className="rounded-carte bg-info-clair p-3 text-sm text-info">Maquette : aucune donnée bancaire n’est saisie ni enregistrée.</p>
    </Ecran>
  )
}

const TONS_STATUT = { payee: 'succes', remboursee: 'info', 'partiellement remboursee': 'info' } as const

export function Historique() {
  const { etat } = useStore()
  return (
    <Ecran titre="Historique" retour>
      <Section titre="Mes achats">
        {etat.commandes.map((c) => (
          <Carte key={c.id} className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold">{c.libelle}</span>
              <span className="font-semibold">{euros(c.total)}</span>
            </div>
            <p className="text-sm text-texte-doux">
              {dateCourte(c.date)} · {c.articles.map((a) => `${a.quantite} × ${a.libelle}`).join(', ')}
            </p>
            <div className="flex gap-2">
              <Pastille ton={TONS_STATUT[c.statut]}>{c.statut === 'payee' ? 'Payée' : c.statut === 'remboursee' ? 'Remboursée' : 'Remboursement partiel'}</Pastille>
              {c.remise > 0 && <Pastille>Économie {euros(c.remise)}</Pastille>}
            </div>
          </Carte>
        ))}
      </Section>
      <Section titre="Mes visites">
        {visitesPassees.map((v) => (
          <Carte key={v.date} className="flex flex-col gap-1">
            <p className="font-semibold">Visite du {dateCourte(v.date)}</p>
            <p className="text-sm text-texte-doux">
              {pluriel(v.membres, 'personne')} · {pluriel(v.defis, 'défi osé', 'défis osés')}
            </p>
            <p className="text-sm">{v.souvenir}</p>
          </Carte>
        ))}
      </Section>
    </Ecran>
  )
}
