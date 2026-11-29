// Jetons de charte PROVISOIRES (docs/design.md §2) : palette neutre en attendant le designer.
// C'est le seul fichier à modifier quand la charte arrive.
export const couleurs = {
  primaire: { DEFAULT: '#3F3A36', clair: '#E9E4DF' },
  secondaire: { DEFAULT: '#7A6F66', clair: '#F2EEEA' },
  fond: '#F7F5F3',
  surface: '#FFFFFF',
  texte: { DEFAULT: '#26221F', doux: '#5E5650' },
  ligne: '#DDD6CF',
  succes: { DEFAULT: '#2F6B4A', clair: '#E1F0E7' },
  // Blocs gris des maquettes en fil de fer
  placeholder: { DEFAULT: '#E6E1DC', fonce: '#CFC7BF' },
  // Échelle de confiance et zones : toujours avec libellé et icône (CLAUDE.md)
  niveau: {
    plus: '#2F6B4A', 'plus-clair': '#E1F0E7',
    plusplus: '#8A5A12', 'plusplus-clair': '#F6EBD9',
    plusplusplus: '#8E2F3C', 'plusplusplus-clair': '#F6E1E4',
  },
  zone: {
    primaire: '#2C6A8A', 'primaire-clair': '#DDEEF6',
    college: '#6A4C93', 'college-clair': '#ECE4F6',
    lycee: '#9A4E1C', 'lycee-clair': '#F7E6DA',
  },
  // Plan du parc
  plan: { sol: '#EFEAE4', allee: '#FFFFFF', eau: '#CFE3EC', vous: '#1F5FBF' },
  alerte: { DEFAULT: '#A3342B', clair: '#F8E1DE' },
  info: { DEFAULT: '#1F5FBF', clair: '#E2ECFA' },
}

export const polices = {
  titre: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
  texte: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
}

export const rayons = { carte: '1rem', bouton: '0.75rem', pastille: '9999px' }

export const ombres = {
  carte: '0 1px 3px rgba(38, 34, 31, 0.08)',
  telephone: '0 20px 60px rgba(38, 34, 31, 0.25)',
}

// Cadre de téléphone de la démo sur desktop (docs/frontend.md §1)
export const telephone = { largeur: '375px', hauteur: 'min(812px, calc(100vh - 2rem))', rayon: '2.5rem' }
