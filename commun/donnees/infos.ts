// Infos pratiques fictives.
export const horaires = {
  ouverture: '10:00',
  fermeture: '19:00',
  jours: 'Parc couvert, ouvert toute l’année : mercredi, week-end et tous les jours pendant les vacances scolaires.',
}

export const presentation = {
  titre: 'Tcap’Club',
  texte:
    'Le parc ludo-éducatif pour apprendre à oser, s’affirmer et croire en soi. Quatre zones (s’exprimer, agir, s’aimer, rejoindre), onze ateliers à vivre à son cran, quatre badges à gagner en essayant, et Capy le capybara pour encourager chaque petit pas.',
  adresse: 'Orvault Forum, 44700 Orvault (local pilote, adresse à confirmer)',
}

export const acces = [
  { mode: 'Voiture', texte: 'Périphérique nantais, sortie Orvault, stationnement sur place.' },
  { mode: 'Train', texte: 'Gare de Nantes, puis tram jusqu’à Orvault.' },
  { mode: 'Tram et bus', texte: 'Tram et bus à quelques minutes à pied du parc.' },
  { mode: 'Vélo', texte: 'Piste cyclable depuis le centre-ville, abri vélos à l’entrée.' },
]

export const accessibilite = [
  'Toutes les allées sont accessibles en fauteuil roulant.',
  'Fauteuils roulants et poussettes en location à l’entrée.',
  'Casques anti-bruit prêtés gratuitement à l’accueil.',
  'Un espace calme dans chaque zone.',
  'Accès prioritaire aux ateliers pour les visiteurs en situation de handicap et leurs accompagnants.',
]

export const locations = [
  { id: 'poussette', nom: 'Poussette', prix: 8 },
  { id: 'fauteuil', nom: 'Fauteuil roulant', prix: 0 },
  { id: 'casier', nom: 'Casier', prix: 4 },
]

export const parking = { prix: 10, prixSurPlace: 12 }

export const faq = [
  { q: 'Faut-il réserver sa date ?', r: 'Oui, les billets sont datés. Vous pouvez changer de date une fois gratuitement.' },
  { q: 'Mon enfant n’ose pas, que se passe-t-il ?', r: 'Rien du tout ! Chacun choisit son cran, et on peut revenir plus tard. Regarder, c’est déjà un premier pas.' },
  { q: 'Peut-on pique-niquer ?', r: 'Oui, un espace pique-nique est prévu près de la Cantine de Capy.' },
  { q: 'Les animaux sont-ils acceptés ?', r: 'Seuls les chiens d’assistance sont acceptés.' },
  { q: 'Combien coûte l’entrée ?', r: 'Pour l’instant, un tarif unique de 16 € par personne, valable toute la journée.' },
  { q: 'Peut-on fêter un anniversaire ou venir avec sa classe ?', r: 'Oui ! Les anniversaires se réservent en ligne dès 28 € par enfant. Pour les classes et centres de loisirs, de 10 à 45 € par élève, envoyez une demande depuis la page de réservation.' },
]

export const reponsesAssistance = [
  'Bonjour, je suis Léo de l’équipe Tcap’Club. Comment puis-je vous aider ?',
  'Merci pour votre message ! Un membre de l’équipe vous répond en moins de 5 minutes pendant les heures d’ouverture.',
  'C’est noté. Vous pouvez aussi vous présenter à l’accueil, près de l’entrée.',
]
