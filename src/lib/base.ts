// Endereço base do site: '/' no dev e '/vitalize-v2/' no GitHub Pages (vite.config.ts)
export const BASE = import.meta.env.BASE_URL

/** Monta um caminho a partir da raiz do site, ex.: url('media/x.jpg') */
export const url = (caminho: string) => BASE + caminho.replace(/^\//, '')
