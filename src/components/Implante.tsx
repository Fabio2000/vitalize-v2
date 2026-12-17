import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from '../lib/scroll'
import { whatsappLink } from '../lib/contato'
import { ETAPAS, etapaDoProgresso, videoDoProgresso } from './implante/etapas'
import { Sequencia, pastaQuadros, QUADROS_BAIXADOS } from './implante/sequencia'
import './Implante.css'
import { url } from '../lib/base'

type Props = { mensagem?: string; pular?: string }

export default function Implante({ mensagem = 'Olá! Gostaria de saber mais sobre implante dentário.', pular = '#tratamentos' }: Props) {
  const secao = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const progresso = useRef(0)
  const [etapa, setEtapa] = useState(0)
  const [carregado, setCarregado] = useState(0)

  // Começa a baixar os quadros quando o usuário se aproxima e desenha a cada frame
  useEffect(() => {
    const el = secao.current!
    const cv = canvas.current!
    const ctx = cv.getContext('2d')!
    let seq: Sequencia | null = null
    let raf = 0
    let suave = 0
    let desenhado = -1

    const ajustarTamanho = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(cv.clientWidth * dpr)
      cv.height = Math.round(cv.clientHeight * dpr)
      desenhado = -1
    }
    ajustarTamanho()
    const ro = new ResizeObserver(ajustarTamanho)
    ro.observe(cv)

    const loop = () => {
      // suaviza o scroll para a animação deslizar
      suave += (progresso.current - suave) * 0.18
      if (Math.abs(progresso.current - suave) < 0.0005) suave = progresso.current
      const v = videoDoProgresso(suave)
      if (seq && Math.abs(v - desenhado) > 0.0002) {
        if (seq.desenhar(ctx, v)) desenhado = v
      }
      raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || seq) return
        seq = new Sequencia(pastaQuadros(), () => {
          desenhado = -1
          setCarregado(seq!.carregados)
        })
        seq.carregar()
        raf = requestAnimationFrame(loop)
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      ro.disconnect()
      cancelAnimationFrame(raf)
      seq?.cancelar()
    }
  }, [])

  const trilha = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: secao.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress
        progresso.current = p
        setEtapa(Math.max(0, etapaDoProgresso(p)))
        // cada capítulo da barra enche conforme o trecho correspondente
        trilha.current?.querySelectorAll<HTMLElement>('li').forEach((li, i) => {
          const ini = i === 0 ? 0 : ETAPAS[i - 1].ate
          const fim = Math.min(ETAPAS[i].ate, 1)
          li.style.setProperty('--cheio', String(Math.min(1, Math.max(0, (p - ini) / (fim - ini)))))
        })
      },
    })
    return () => st.kill()
  }, [])

  const atual = ETAPAS[etapa]
  const final = etapa === ETAPAS.length - 1
  const pct = Math.round((carregado / QUADROS_BAIXADOS) * 100)

  return (
    <section id="implante" ref={secao} className="implante escuro" aria-labelledby="implante-titulo">
      <div className="implante__palco">
        <img className="implante__poster" src={url('media/implante/implante-inicio.jpg')} alt="" aria-hidden="true" />
        <canvas ref={canvas} className="implante__canvas" aria-hidden="true" />
        <div className="implante__sombra" aria-hidden="true" />

        <div className={`implante__topo ${etapa > 0 ? 'implante__topo--fora' : ''}`}>
          <h2 id="implante-titulo" className="titulo implante__titulo">Como é feito um implante</h2>
          <a className="link implante__pular" href={pular}>Pular animação</a>
        </div>

        <div className="implante__legenda" aria-live="polite">
          <p className="implante__texto" key={etapa}>{atual.texto}</p>
          {final && (
            <a className="botao" href={whatsappLink(mensagem)} target="_blank" rel="noopener">
              Agendar avaliação
            </a>
          )}
        </div>

        <ol ref={trilha} className="implante__capitulos" aria-hidden="true">
          {ETAPAS.map((e, i) => (
            <li key={e.titulo} className={i === etapa ? 'atual' : ''}>
              <span className="implante__barra" />
              {e.titulo}
            </li>
          ))}
        </ol>
        {pct > 0 && pct < 100 && <div className="implante__carga" aria-hidden="true" style={{ transform: `scaleX(${pct / 100})` }} />}
        <p className="nota implante__aviso">Animação ilustrativa. O tratamento é definido depois da avaliação.</p>
      </div>

      <ol className="sr-only">
        {ETAPAS.map((e) => (
          <li key={e.titulo}>{e.titulo}: {e.texto}</li>
        ))}
      </ol>
    </section>
  )
}
