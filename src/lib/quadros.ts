import { useEffect, useRef, useState, type RefObject } from 'react'
import { ScrollTrigger } from './scroll'

/**
 * Sequência de quadros WebP controlada pelo scroll (fachada e pele).
 * Baixa em ordem progressiva (1 a cada 16, depois 8, 4, 2, 1) para já funcionar
 * enquanto o resto chega, e mistura dois quadros vizinhos para o movimento ficar contínuo.
 */
export type OpcoesQuadros = {
  total: number
  caminho: (i: number) => string
  /** 'cobrir' preenche o canvas; 'conter' mostra o quadro inteiro */
  modo: (largura: number, altura: number) => 'cobrir' | 'conter'
  fundo: string
  foco?: [number, number]
  /** zoom extra quando o modo é 'conter' (celular em pé) */
  zoomConter?: number
  /** progresso do scroll (0–1) para posição no vídeo (0–1) */
  mapa?: (p: number) => number
}

class Quadros {
  imgs: (HTMLImageElement | null)[]
  carregados = 0
  private cancelado = false

  constructor(private o: OpcoesQuadros, private aoCarregar: () => void) {
    this.imgs = new Array(o.total).fill(null)
  }

  async carregar() {
    const { total } = this.o
    const ordem: number[] = []
    const visto = new Set<number>()
    for (const passo of [16, 8, 4, 2, 1]) {
      for (let i = 0; i < total; i += passo) if (!visto.has(i)) (visto.add(i), ordem.push(i))
    }
    if (!visto.has(total - 1)) ordem.splice(1, 0, total - 1)
    let k = 0
    const trabalhador = async () => {
      while (!this.cancelado && k < ordem.length) {
        const i = ordem[k++]
        const img = new Image()
        img.decoding = 'async'
        img.src = this.o.caminho(i)
        try {
          await img.decode()
          this.imgs[i] = img
          this.carregados++
          this.aoCarregar()
        } catch {
          /* os vizinhos cobrem o quadro que falhou */
        }
      }
    }
    await Promise.all([trabalhador(), trabalhador(), trabalhador(), trabalhador()])
  }

  cancelar() {
    this.cancelado = true
  }

  private vizinho(i: number, dir: -1 | 1) {
    for (let j = i; j >= 0 && j < this.o.total; j += dir) if (this.imgs[j]) return j
    return -1
  }

  desenhar(ctx: CanvasRenderingContext2D, v: number) {
    const pos = v * (this.o.total - 1)
    let a = this.vizinho(Math.floor(pos), -1)
    let b = this.vizinho(Math.ceil(pos), 1)
    if (a < 0) a = b
    if (b < 0) b = a
    if (a < 0) return false
    const t = b === a ? 0 : (pos - a) / (b - a)
    const { width: W, height: H } = ctx.canvas
    const img = this.imgs[a]!
    const iw = img.naturalWidth
    const ih = img.naturalHeight
    const [fx, fy] = this.o.foco ?? [0.5, 0.5]
    const cobrir = this.o.modo(W, H) === 'cobrir'
    const escala = cobrir ? Math.max(W / iw, H / ih) : Math.min(W / iw, H / ih) * (this.o.zoomConter ?? 1)
    const w = iw * escala
    const h = ih * escala
    const x = (W - w) * fx
    const y = (H - h) * fy
    ctx.fillStyle = this.o.fundo
    ctx.fillRect(0, 0, W, H)
    ctx.globalAlpha = 1
    ctx.drawImage(img, x, y, w, h)
    if (t > 0.01) {
      ctx.globalAlpha = t
      ctx.drawImage(this.imgs[b]!, x, y, w, h)
      ctx.globalAlpha = 1
    }
    return true
  }
}

/**
 * Liga uma sequência de quadros a uma seção fixada (sticky): o progresso do scroll
 * dentro da seção escolhe o quadro. Devolve o progresso arredondado e quanto já carregou.
 */
export function useQuadrosNoScroll(
  secao: RefObject<HTMLElement | null>,
  canvas: RefObject<HTMLCanvasElement | null>,
  opcoes: OpcoesQuadros,
) {
  const progresso = useRef(0)
  const [passo, setPasso] = useState(0) // progresso em centésimos, para o texto
  const [carga, setCarga] = useState(0)
  const o = useRef(opcoes)

  useEffect(() => {
    const el = secao.current!
    const cv = canvas.current!
    const ctx = cv.getContext('2d')!
    let seq: Quadros | null = null
    let raf = 0
    let suave = 0
    let desenhado = -1

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(cv.clientWidth * dpr)
      cv.height = Math.round(cv.clientHeight * dpr)
      desenhado = -1
    }
    ajustar()
    const ro = new ResizeObserver(ajustar)
    ro.observe(cv)

    const laco = () => {
      suave += (progresso.current - suave) * 0.2
      if (Math.abs(progresso.current - suave) < 0.0005) suave = progresso.current
      const v = o.current.mapa ? o.current.mapa(suave) : suave
      if (seq && Math.abs(v - desenhado) > 0.0002 && seq.desenhar(ctx, v)) desenhado = v
      raf = requestAnimationFrame(laco)
    }

    // só baixa e anima quando a seção está perto da tela
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!seq) {
            seq = new Quadros(o.current, () => {
              desenhado = -1
              setCarga(seq!.carregados / o.current.total)
            })
            seq.carregar()
          }
          if (!raf) raf = requestAnimationFrame(laco)
        } else if (raf) {
          cancelAnimationFrame(raf)
          raf = 0
        }
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(el)

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        progresso.current = self.progress
        setPasso(Math.round(self.progress * 100))
      },
    })

    return () => {
      st.kill()
      io.disconnect()
      ro.disconnect()
      cancelAnimationFrame(raf)
      seq?.cancelar()
    }
  }, [secao, canvas])

  return { progresso: passo / 100, carga }
}
