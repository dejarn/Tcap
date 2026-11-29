import type { Config } from 'tailwindcss'
import { couleurs, polices, rayons, ombres, telephone } from '../commun/theme'

export default {
  content: { relative: true, files: ['./index.html', './src/**/*.{ts,tsx}', '../commun/composants/**/*.tsx'] },
  theme: {
    extend: {
      colors: couleurs,
      fontFamily: polices,
      borderRadius: { ...rayons, telephone: telephone.rayon },
      boxShadow: ombres,
      width: { telephone: telephone.largeur },
      height: { telephone: telephone.hauteur },
    },
  },
  plugins: [],
} satisfies Config
