import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Site com três páginas: início, /implante/ e /clareamento/ (páginas de destino dos anúncios).
// No build o site fica em /vitalize-v2/ (GitHub Pages); para domínio próprio, troque para '/'.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/vitalize-v2/' : '/',
  plugins: [react()],
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        inicio: 'index.html',
        implante: 'implante/index.html',
        clareamento: 'clareamento/index.html',
      },
    },
  },
}))
