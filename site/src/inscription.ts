// Inscription « Se tenir informé » : seul formulaire du site qui transmet de vraies données.
// Pas de back-end : le navigateur envoie directement les réponses à un Google Form (liste d'attente),
// dont les réponses arrivent dans Google Forms (et dans un Google Sheet si on l'y relie).
// Les envois réels ne partent que du site en production : en local (`npm run dev`), mode démo.

export type Interet = 'journee' | 'anniversaire' | 'classe'

/**
 * Formulaire Google. Tiré du « lien prérempli » du formulaire :
 * https://docs.google.com/forms/d/e/<id>/viewform?entry.111=…&entry.222=…
 * → `url` = la même adresse avec `formResponse` à la place de `viewform`, sans les paramètres.
 */
const FORMULAIRE_GOOGLE = {
  url: 'https://docs.google.com/forms/d/e/1FAIpQLSecf7meJPxlkWH-Fks348EfvwdU-36nWqGBKwzjlc9teoqH8g/formResponse',
  /** Question « Adresse e-mail » (réponse courte). */
  email: 'entry.401997758',
  /** Question « Ce qui vous intéresse » (cases à cocher, libellés identiques à INTERETS_GOOGLE). */
  interets: 'entry.1016803702',
}

/** Libellés exacts des cases à cocher du Google Form. */
const INTERETS_GOOGLE: Record<Interet, string> = {
  journee: 'Une journée en famille',
  anniversaire: 'Un anniversaire',
  classe: 'Une sortie de classe',
}

/** Vrai quand les inscriptions partent vraiment (formulaire renseigné et site en production). */
export const ENVOI_REEL = import.meta.env.PROD && FORMULAIRE_GOOGLE.url !== ''

/**
 * Envoie l'inscription. Google ne renvoie pas d'en-têtes CORS : la réponse est opaque (`no-cors`),
 * on ne détecte donc que les échecs réseau.
 */
export async function inscrire(email: string, interets: Interet[]): Promise<void> {
  if (!ENVOI_REEL) {
    await new Promise((r) => setTimeout(r, 600))
    return
  }
  const corps = new URLSearchParams()
  corps.append(FORMULAIRE_GOOGLE.email, email)
  for (const i of interets) corps.append(FORMULAIRE_GOOGLE.interets, INTERETS_GOOGLE[i])
  await fetch(FORMULAIRE_GOOGLE.url, { method: 'POST', body: corps, mode: 'no-cors' })
}

/** Adresse de contact pour faire supprimer ses données (pied de page). Vide : la phrase de contact est masquée. */
export const CONTACT_DONNEES: string = ''
