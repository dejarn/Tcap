// Infos pratiques fictives.
export const horaires = {
  ouverture: '10:00',
  fermeture: '19:00',
  jours: 'Ouvert tous les jours d’avril à novembre, les week-ends et vacances scolaires en hiver.',
}

export const presentation = {
  titre: 'Tcap’Club',
  texte:
    'Un parc où chaque attraction est un défi à oser, à son niveau. Deux zones par âge, primaire et collège, une échelle de confiance de + à +++, et Paulo le capybara pour encourager chaque petit pas.',
  adresse: '1 allée du Capybara, 44700 Orvault (adresse fictive)',
}

export const acces = [
  { mode: 'Voiture', texte: 'Périphérique nantais, sortie Orvault, parking de 800 places sur place.' },
  { mode: 'Train', texte: 'Gare de Nantes, puis navette gratuite toutes les 20 min.' },
  { mode: 'Tram et bus', texte: 'Tram ligne 3 jusqu’à Orvault, puis bus jusqu’à l’arrêt « Tcap’Club ».' },
  { mode: 'Vélo', texte: 'Piste cyclable depuis le centre-ville, abri vélos à l’entrée.' },
]

export const accessibilite = [
  'Toutes les allées sont accessibles en fauteuil roulant.',
  'Fauteuils roulants et poussettes en location à l’entrée.',
  'Casques anti-bruit prêtés gratuitement à l’accueil.',
  'Un espace calme dans chaque zone.',
  'Accès prioritaire aux attractions pour les visiteurs en situation de handicap et leurs accompagnants.',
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
  { q: 'Peut-on pique-niquer ?', r: 'Oui, des aires de pique-nique sont prévues dans chaque zone.' },
  { q: 'Les animaux sont-ils acceptés ?', r: 'Seuls les chiens d’assistance sont acceptés.' },
  { q: 'Comment fonctionne le coupe-file ?', r: 'Avec le billet VIP ou le Paulo Pass, réservez un créneau dans l’app et présentez-vous à l’entrée coupe-file.' },
]

export const reponsesAssistance = [
  'Bonjour, je suis Léo de l’équipe Tcap’Club. Comment puis-je vous aider ?',
  'Merci pour votre message ! Un membre de l’équipe vous répond en moins de 5 minutes pendant les heures d’ouverture.',
  'C’est noté. Vous pouvez aussi vous présenter à l’accueil, près de l’entrée.',
]
