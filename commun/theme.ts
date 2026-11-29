// Jetons de la direction artistique PROVISOIRE (docs/design.md §2), reprise de la maquette
// de référence docs/da/capi.html : encre marine, bleu vif, crème, jaune soleil, orange.
// C'est le seul fichier à modifier quand la charte définitive arrive.
const encre = '#17254B'

export const couleurs = {
  // Action principale (boutons pilule, liens, onglet actif)
  primaire: { DEFAULT: '#263ED8', clair: '#DCE1FF' },
  // Jaune soleil : bandeaux, encarts, pastilles d'icônes
  secondaire: { DEFAULT: '#FFE179', clair: '#FFF3C4' },
  // Orange : autocollants, mises en avant (texte en encre dessus, jamais en blanc)
  accent: { DEFAULT: '#FF7849', clair: '#FFC9B4' },
  fond: '#FFF9ED',
  surface: '#FFFFFF',
  texte: { DEFAULT: encre, doux: '#4A5577' },
  // Filets légers (séparateurs) ; les cartes ont un contour encre plein (ombre `carte`)
  ligne: '#D5D3CF',
  contour: encre,
  succes: { DEFAULT: '#1D6B45', clair: '#DDF3E6' },
  placeholder: { DEFAULT: '#F1EADA', fonce: '#CFC5AE' },
  // Échelle de confiance et zones : toujours avec libellé et icône (CLAUDE.md)
  niveau: {
    plus: '#1D6B45', 'plus-clair': '#DDF3E6',
    plusplus: '#9A3B12', 'plusplus-clair': '#FFE2D6',
    plusplusplus: '#263ED8', 'plusplusplus-clair': '#DCE1FF',
  },
  zone: {
    primaire: '#7A5700', 'primaire-clair': '#FFF0B8',
    college: '#263ED8', 'college-clair': '#DCE1FF',
    lycee: '#A23A10', 'lycee-clair': '#FFD9C9',
  },
  // Plan du parc
  plan: { sol: '#FFF3D6', allee: '#FFFFFF', eau: '#BFD4FF', vous: '#FF7849' },
  alerte: { DEFAULT: '#B3261E', clair: '#FDE2DE' },
  info: { DEFAULT: '#263ED8', clair: '#DCE1FF' },
}

// Typo de la maquette : Arial / Helvetica, titres très gras et serrés.
export const polices = {
  titre: ['"Arial Black"', 'Arial', 'Helvetica', 'sans-serif'],
  texte: ['Arial', 'Helvetica', 'sans-serif'],
}

export const rayons = { carte: '1.25rem', bouton: '9999px', petit: '0.75rem', pastille: '9999px' }

export const ombres = {
  // Pas d'ombre portée : un contour encre de 1 px, comme les cartes de la maquette
  carte: `0 0 0 1px ${encre}`,
  autocollant: `0 0 0 3px ${encre}`,
  telephone: '0 20px 60px rgba(23, 37, 75, 0.3)',
}

// Cadre de téléphone de la démo sur desktop (docs/frontend.md §1)
export const telephone = { largeur: '375px', hauteur: 'min(812px, calc(100vh - 2rem))', rayon: '2.5rem' }
