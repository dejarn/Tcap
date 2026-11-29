import { fileURLToPath, URL } from 'node:url'

// Chemin explicite : la config est trouvée même si Vite est lancé depuis la racine du dépôt.
export default {
  plugins: {
    tailwindcss: { config: fileURLToPath(new URL('./tailwind.config.ts', import.meta.url)) },
    autoprefixer: {},
  },
}
