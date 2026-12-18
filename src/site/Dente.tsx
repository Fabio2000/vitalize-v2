import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from '../lib/scroll'
import type { Cena } from './dente/cena'
import './Dente.css'

const PASSOS = [
  { ate: 0.25, nome: 'Esmalte', titulo: 'Esmalte', texto: 'A camada de fora, a mais dura do corpo. É nela que agem o clareamento e a limpeza.', link: { href: '#tons', rotulo: 'Ver os tons do clareamento' } },
  { ate: 0.5, nome: 'Dentina', titulo: 'Dentina', texto: 'Fica logo abaixo do esmalte e dá a cor de fundo do dente. Restaurações e facetas devolvem a forma dessa parte.' },
  { ate: 0.75, nome: 'Polpa', titulo: 'Polpa', texto: 'O centro do dente, com nervos e vasos. Quando a cárie chega aqui, o tratamento de canal limpa e fecha esse espaço.' },
  { ate: 1.01, nome: 'Raiz', titulo: 'Raiz', texto: 'Prende o dente ao osso. Quando o dente é perdido, o implante faz o papel da raiz.', link: { href: '#implante', rotulo: 'Ver como é feito o implante' } },
]

/** Dente em 3D que gira com a rolagem e mostra uma camada por vez. */
export default function Dente() {
  const secao = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [progresso, setProgresso] = useState(0)
  const [estado, setEstado] = useState<'esperando' | 'pronto' | 'sem3d'>('esperando')
  const alvo = useRef(0)

  useEffect(() => {
    const el = secao.current!
    let cena: Cena | null = null
    let raf = 0
    let suave = 0
    let vivo = true
    let ro: ResizeObserver | null = null

    const laco = () => {
      suave += (alvo.current - suave) * 0.14
      if (Math.abs(alvo.current - suave) < 0.0005) suave = alvo.current
      cena?.definir(suave)
      raf = requestAnimationFrame(laco)
    }

    // carrega o three.js só quando a seção se aproxima
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) {
          cancelAnimationFrame(raf)
          raf = 0
          return
        }
        if (!cena) {
          try {
            const { criarCena } = await import('./dente/cena')
            if (!vivo) return
            cena = criarCena(canvas.current!)
            ro = new ResizeObserver(() => cena?.ajustar())
            ro.observe(canvas.current!)
            setEstado('pronto')
          } catch {
            setEstado('sem3d')
            return
          }
        }
        if (!raf) raf = requestAnimationFrame(laco)
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        alvo.current = self.progress
        setProgresso(Math.round(self.progress * 100) / 100)
      },
    })

    return () => {
      vivo = false
      st.kill()
      io.disconnect()
      ro?.disconnect()
      cancelAnimationFrame(raf)
      cena?.destruir()
    }
  }, [])

  const atual = Math.max(0, PASSOS.findIndex((p) => progresso < p.ate))

  return (
    <section id="dente" ref={secao} className={`dente escuro dente--${estado}`} aria-labelledby="dente-titulo">
      <div className="dente__palco">
        <canvas ref={canvas} className="dente__canvas" aria-hidden="true" />
        <h2 id="dente-titulo" className="dente__rotulo">Por dentro do dente</h2>
        <div className="dente__texto">
          <ol className="dente__passos">
            {PASSOS.map((p, i) => (
              <li key={p.nome} className={i === atual ? 'atual' : ''}>
                <p className="titulo dente__titulo">{p.titulo}</p>
                <p className="dente__apoio">{p.texto}</p>
                {p.link && (
                  <a className="link" href={p.link.href} tabIndex={i === atual ? 0 : -1}>
                    {p.link.rotulo}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
        <ol className="capitulos dente__capitulos" aria-hidden="true">
          {PASSOS.map((p, i) => {
            const ini = i === 0 ? 0 : PASSOS[i - 1].ate
            const cheio = Math.min(1, Math.max(0, (progresso - ini) / (Math.min(p.ate, 1) - ini)))
            return (
              <li key={p.nome} className={i === atual ? 'atual' : ''}>
                <span className="capitulos__barra" style={{ ['--cheio' as string]: cheio }} />
                {p.nome}
              </li>
            )
          })}
        </ol>
        <p className="nota dente__aviso">Modelo ilustrativo de um molar.</p>
      </div>
    </section>
  )
}
