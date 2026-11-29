// Design system Tcap’Club (docs/design.md §2), relevé dans le pitch deck « Pitchdeck V2 » :
// - diapo 1 (couverture) = thème principal : dégradé ciel, titre serif, touches manuscrites ;
// - diapo 4 (« La solution ») = contenu : fond ciel pâle, surtitre bleu, titre sans-serif,
//   cartes pâles à grands coins, numéros « 01 », titres de carte manuscrits, étiquettes orange.
// C'est le seul fichier à modifier quand la charte évolue (avec les polices des index.html).
const encre = '#15224B'

export const couleurs = {
  // Bleu roi du deck : surtitres, numéros, boutons, liens
  primaire: { DEFAULT: '#2F55B5', clair: '#DCEAFE', fonce: '#22408F' },
  // Ciel : carte mise en avant (carte « 02 » de la diapo 4), pastilles, encarts
  secondaire: { DEFAULT: '#DCEAFE', clair: '#EAF2FE' },
  // Orange pêche des étiquettes « badge « … » ». Décor uniquement ; en texte, `accent.texte` (contraste AA)
  accent: { DEFAULT: '#EC9B66', clair: '#FBE3D3', texte: '#A4561F' },
  // Fond des pages de contenu (diapo 4) et cartes (diapo 4)
  fond: '#F0F6FD',
  surface: '#F8FAFE',
  blanc: '#FFFFFF',
  texte: { DEFAULT: encre, doux: '#4A5A80' },
  // Dégradé de la couverture (diapo 1), du coin haut gauche vers le bas
  degrade: { debut: '#7DB5F8', milieu: '#C9DFFB', fin: '#F0F6FD' },
  ligne: '#DCE6F5',
  contour: encre,
  succes: { DEFAULT: '#1D6B45', clair: '#DDF3E6' },
  placeholder: { DEFAULT: '#E3ECF9', fonce: '#B9C6E0' },
  // Échelle de confiance et zones : toujours avec libellé et icône (CLAUDE.md)
  niveau: {
    plus: '#1D6B45', 'plus-clair': '#DDF3E6',
    plusplus: '#9A3B12', 'plusplus-clair': '#FBE3D3',
    plusplusplus: '#2F55B5', 'plusplusplus-clair': '#DCEAFE',
  },
  zone: {
    exprimer: '#7A5700', 'exprimer-clair': '#FFF0C2',
    agir: '#A23A1E', 'agir-clair': '#FDE2D8',
    aimer: '#A2275C', 'aimer-clair': '#FBE1EC',
    rejoindre: '#0F6466', 'rejoindre-clair': '#D5F1F0',
  },
  // Plan du parc
  plan: { sol: '#EAF2FE', allee: '#FFFFFF', eau: '#BFD4FF', vous: '#EC9B66' },
  alerte: { DEFAULT: '#B3261E', clair: '#FDE2DE' },
  info: { DEFAULT: '#2F55B5', clair: '#DCEAFE' },
}

// Polices (Google Fonts, chargées dans site/index.html et app/index.html).
// Le deck les affiche en tracés : ce sont les plus proches à l'œil.
export const polices = {
  // Titre de couverture (diapo 1) : « Agir ensemble, en confiance. »
  affiche: ['"Source Serif 4"', 'Georgia', 'serif'],
  // Titres de contenu (diapo 4) : « Parc ludo-éducatif de la confiance en soi »
  titre: ['Lexend', 'Arial', 'sans-serif'],
  // Surtitres, numéros, paragraphes
  texte: ['"Nunito Sans"', 'Arial', 'Helvetica', 'sans-serif'],
  // « Cap ou pas cap ? », « Oser s’exprimer ! », étiquettes « badge « … » »
  manuscrit: ['"Amatic SC"', '"Comic Sans MS"', 'cursive'],
}

// Cartes de la diapo 4 : coins d'environ 24 px
export const rayons = { carte: '1.5rem', bouton: '9999px', petit: '0.75rem', pastille: '9999px' }

export const ombres = {
  // Le deck n'a ni ombre ni contour : un filet à peine visible garde les cartes lisibles dans l'app
  carte: `0 0 0 1px ${couleurs.ligne}`,
  autocollant: '0 6px 16px rgba(21, 34, 75, 0.18)',
  telephone: '0 20px 60px rgba(21, 34, 75, 0.3)',
}

// Cadre de téléphone de la démo sur desktop (docs/frontend.md §1)
export const telephone = { largeur: '375px', hauteur: 'min(812px, calc(100vh - 2rem))', rayon: '2.5rem' }
