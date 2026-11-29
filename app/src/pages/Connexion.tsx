import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '@commun/assets/logo-paulo.svg'
import Mascotte from '../components/Mascotte'
import { Bouton, Champ } from '../components/ui'
import { useStore, useToasts } from '../store/Store'

// Connexion simulée : tous les boutons connectent la famille de démo (CLAUDE.md).
const FOURNISSEURS = ['Google', 'Apple', 'Facebook']

export default function Connexion({ inscription = false }: { inscription?: boolean }) {
  const { dispatch } = useStore()
  const { afficher } = useToasts()
  const naviguer = useNavigate()
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [prenom, setPrenom] = useState('')

  const connecter = (via?: string) => {
    dispatch({ type: 'CONNEXION' })
    afficher(inscription ? 'Compte créé !' : 'Bon retour parmi nous !', via ? `Connexion avec ${via} (démo)` : undefined)
    naviguer('/', { replace: true })
  }

  return (
    <main className="flex flex-1 flex-col gap-5 overflow-y-auto bg-secondaire p-6">
      <div className="flex flex-col items-center gap-2 pt-4 text-center">
        <img src={logo} alt="Paulo" className="h-10" />
        <Mascotte pose="accueil" taille="m" />
        <h1 className="font-titre text-2xl font-black">{inscription ? 'Créer un compte' : 'Bienvenue au Tcap’Club'}</h1>
        <p className="text-sm text-texte-doux">Billets, carte du parc et défis de la famille, au même endroit.</p>
      </div>

      <div className="flex flex-col gap-2">
        {FOURNISSEURS.map((f) => (
          <Bouton key={f} variante="secondaire" onClick={() => connecter(f)}>
            Continuer avec {f}
          </Bouton>
        ))}
      </div>

      <div className="flex items-center gap-3 text-sm text-texte-doux">
        <span className="h-px flex-1 bg-ligne" />
        ou
        <span className="h-px flex-1 bg-ligne" />
      </div>

      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          connecter()
        }}
      >
        {inscription && <Champ libelle="Prénom" valeur={prenom} onChange={setPrenom} autoComplete="given-name" />}
        <Champ libelle="E-mail" type="email" valeur={email} onChange={setEmail} autoComplete="email" placeholder="vous@exemple.fr" />
        <Champ libelle="Mot de passe" type="password" valeur={motDePasse} onChange={setMotDePasse} autoComplete={inscription ? 'new-password' : 'current-password'} />
        <Bouton type="submit">{inscription ? 'Créer mon compte' : 'Se connecter'}</Bouton>
      </form>

      <p className="text-center text-sm">
        {inscription ? 'Déjà un compte ? ' : 'Pas encore de compte ? '}
        <Link to={inscription ? '/connexion' : '/inscription'} className="font-semibold text-primaire underline underline-offset-2">
          {inscription ? 'Se connecter' : 'Créer un compte'}
        </Link>
      </p>
      <p className="text-center text-xs text-texte-doux">Maquette : la connexion est simulée, rien n’est envoyé.</p>
    </main>
  )
}
