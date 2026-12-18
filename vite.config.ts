import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Páginas: início, /odontologia/, /estetica/, /medicina/ e as páginas de anúncio /implante/ e /clareamento/.
// No build o site fica em /vitalize-v2/ (GitHub Pages); para domínio próprio, troque para '/'.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/vitalize-v2/' : '/',
  plugins: [react()],
  appType: 'mpa',
  build: {
    // o three.js (dente 3D) é carregado à parte, só na página de odontologia
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        inicio: 'index.html',
        odontologia: 'odontologia/index.html',
        estetica: 'estetica/index.html',
        medicina: 'medicina/index.html',
        implante: 'implante/index.html',
        clareamento: 'clareamento/index.html',
      },
    },
  },
}))
