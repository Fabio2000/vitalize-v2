/** Etapas da jornada do implante. `ate` = fim da etapa no progresso do scroll (0–1).
 *  Os limites coincidem com os trechos do vídeo (ver TRECHOS). */
export const ETAPAS = [
  { ate: 0.08, titulo: 'Dente', texto: 'A cárie chegou à raiz e o dente não pode mais ser recuperado.' },
  { ate: 0.3, titulo: 'Extração', texto: 'O dente sai e a gengiva e o osso ao redor são preservados.' },
  { ate: 0.58, titulo: 'Implante', texto: 'Um pino de titânio é fixado no osso e passa a fazer o papel da raiz.' },
  { ate: 0.76, titulo: 'Pilar', texto: 'Uma peça de conexão liga o implante à futura coroa.' },
  { ate: 1.01, titulo: 'Coroa', texto: 'A coroa de cerâmica devolve a forma e a função do dente.' },
] as const

export const etapaDoProgresso = (p: number) => ETAPAS.findIndex((e) => p < e.ate)

/**
 * Como o progresso do scroll vira posição no vídeo (0–1).
 * O vídeo tem 4 trechos iguais (extração, implante, pilar, coroa); entre eles
 * há pequenas pausas para o texto de cada etapa ser lido.
 */
const TRECHOS = [
  // [inicio do scroll, fim do scroll] -> [inicio do video, fim do video]
  { s: [0.08, 0.28], v: [0, 0.25] },
  { s: [0.3, 0.56], v: [0.25, 0.5] },
  { s: [0.58, 0.74], v: [0.5, 0.75] },
  { s: [0.76, 0.94], v: [0.75, 1] },
] as const

export function videoDoProgresso(p: number) {
  let v = 0
  for (const t of TRECHOS) {
    if (p <= t.s[0]) return v
    const f = Math.min(1, (p - t.s[0]) / (t.s[1] - t.s[0]))
    v = t.v[0] + (t.v[1] - t.v[0]) * f
    if (p < t.s[1]) return v
  }
  return v
}
