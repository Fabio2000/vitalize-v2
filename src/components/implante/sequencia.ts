import { url as raiz } from '../../lib/base'
/**
 * Sequência de quadros (WebP) controlada pelo scroll, no estilo das páginas da Apple.
 * Carrega de forma progressiva (1 a cada 16, depois 8, 4, 2, todos) para a animação
 * já funcionar enquanto o resto baixa; entre dois quadros faz uma mistura suave.
 */
export const TOTAL_QUADROS = 161
/** Quantos quadros são baixados (um sim, um não). */
export const QUADROS_BAIXADOS = Math.ceil(TOTAL_QUADROS / 2)

/** Proporção dos quadros (1280x716). */
const PROPORCAO = 1280 / 716

/** Em tela "em pé" (celular) o vídeo ocupa uma faixa, com zoom moderado. */
export const ZOOM_RETRATO = 1.9

/** Escolhe o menor conjunto de quadros com nitidez suficiente para a tela. */
export function pastaQuadros() {
  const W = window.innerWidth
  const H = window.innerHeight
  // no celular limita a densidade: 960px já fica nítido e economiza dados (~6 MB em vez de ~9 MB)
  const dpr = Math.min(window.devicePixelRatio || 1, W < H ? 1.5 : 2)
  const larguraDesenhada = W >= H ? Math.max(W, H * PROPORCAO) : W * ZOOM_RETRATO
  const precisa = larguraDesenhada * dpr * 0.75
  return precisa > 960 ? '1280' : precisa > 640 ? '960' : '640'
}

const FUNDO = '#0d0f13'

const url = (pasta: string, i: number) => raiz(`media/implante/frames/${pasta}/f${String(i + 1).padStart(3, '0')}.webp`)

export class Sequencia {
  quadros: (HTMLImageElement | null)[] = new Array(TOTAL_QUADROS).fill(null)
  carregados = 0
  private cancelado = false

  constructor(private pasta: string, private aoCarregar: () => void) {}

  async carregar() {
    const ordem: number[] = []
    const visto = new Set<number>()
    // para no passo 2: metade dos quadros, e a mistura entre vizinhos cobre o resto (metade do peso)
    for (const passo of [16, 8, 4, 2]) {
      for (let i = 0; i < TOTAL_QUADROS; i += passo) if (!visto.has(i)) (visto.add(i), ordem.push(i))
    }
    if (!visto.has(TOTAL_QUADROS - 1)) ordem.splice(1, 0, TOTAL_QUADROS - 1)
    // 4 downloads em paralelo
    let k = 0
    const trabalhador = async () => {
      while (!this.cancelado && k < ordem.length) {
        const i = ordem[k++]
        const img = new Image()
        img.decoding = 'async'
        img.src = url(this.pasta, i)
        try {
          await img.decode()
          this.quadros[i] = img
          this.carregados++
          this.aoCarregar()
        } catch {
          /* quadro com erro: os vizinhos cobrem */
        }
      }
    }
    await Promise.all([trabalhador(), trabalhador(), trabalhador(), trabalhador()])
  }

  cancelar() {
    this.cancelado = true
  }

  private vizinho(i: number, dir: -1 | 1) {
    for (let j = i; j >= 0 && j < TOTAL_QUADROS; j += dir) if (this.quadros[j]) return j
    return -1
  }

  /** Desenha a posição `v` (0–1 do vídeo) cobrindo o canvas, com foco em (fx, fy). */
  desenhar(ctx: CanvasRenderingContext2D, v: number, fx = 0.42, fy = 0.55) {
    const pos = v * (TOTAL_QUADROS - 1)
    let a = this.vizinho(Math.floor(pos), -1)
    let b = this.vizinho(Math.ceil(pos), 1)
    if (a < 0) a = b
    if (b < 0) b = a
    if (a < 0) return false
    const t = b === a ? 0 : (pos - a) / (b - a)
    const { width: W, height: H } = ctx.canvas
    const img = this.quadros[a]!
    const retrato = W < H
    let escala: number, x: number, y: number
    if (retrato) {
      // celular: faixa no terço superior, deixando espaço para o texto embaixo
      escala = (W * ZOOM_RETRATO) / img.naturalWidth
      x = (W - img.naturalWidth * escala) * fx
      y = H * 0.14
    } else {
      escala = Math.max(W / img.naturalWidth, H / img.naturalHeight)
      x = (W - img.naturalWidth * escala) * fx
      y = (H - img.naturalHeight * escala) * fy
    }
    const w = img.naturalWidth * escala
    const h = img.naturalHeight * escala
    if (retrato) {
      ctx.fillStyle = FUNDO
      ctx.fillRect(0, 0, W, H)
    }
    ctx.globalAlpha = 1
    ctx.drawImage(img, x, y, w, h)
    if (t > 0.01) {
      ctx.globalAlpha = t
      ctx.drawImage(this.quadros[b]!, x, y, w, h)
      ctx.globalAlpha = 1
    }
    if (retrato) {
      // funde as bordas de cima e de baixo da faixa com o fundo
      const borda = h * 0.22
      const cima = ctx.createLinearGradient(0, y, 0, y + borda)
      cima.addColorStop(0, FUNDO)
      cima.addColorStop(1, 'rgba(13,15,19,0)')
      ctx.fillStyle = cima
      ctx.fillRect(0, y - 1, W, borda)
      const baixo = ctx.createLinearGradient(0, y + h - borda, 0, y + h)
      baixo.addColorStop(0, 'rgba(13,15,19,0)')
      baixo.addColorStop(1, FUNDO)
      ctx.fillStyle = baixo
      ctx.fillRect(0, y + h - borda, W, borda + 1)
    }
    return true
  }
}
