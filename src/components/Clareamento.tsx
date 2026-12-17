import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/scroll'
import { whatsappLink } from '../lib/contato'
import './Clareamento.css'
import { url } from '../lib/base'

const ANTES = url('media/clareamento/dentes-amarelos.jpg')
const DEPOIS = url('media/clareamento/dentes-brancos.jpg')

type Props = { mensagem?: string }

export default function Clareamento({ mensagem = 'Olá! Gostaria de saber mais sobre clareamento dental.' }: Props) {
  const palco = useRef<HTMLDivElement>(null)
  const pos = useRef({ v: 100 }) // % da foto mostrando o "antes"
  const [valor, setValor] = useState(100)
  const [erro, setErro] = useState(false)

  const desenhar = useCallback((v: number) => {
    pos.current.v = v
    palco.current?.style.setProperty('--pos', `${v}%`)
  }, [])

  const animarPara = useCallback(
    (v: number) => {
      gsap.to(pos.current, {
        v,
        duration: prefersReducedMotion() ? 0 : 0.9,
        ease: 'power3.inOut',
        onUpdate: () => desenhar(pos.current.v),
        onComplete: () => setValor(Math.round(v)),
      })
    },
    [desenhar],
  )

  // ao chegar na seção, a linha desliza do "antes" para o meio
  useEffect(() => {
    desenhar(100)
    const st = ScrollTrigger.create({ trigger: palco.current, start: 'top 60%', once: true, onEnter: () => animarPara(50) })
    return () => st.kill()
  }, [animarPara, desenhar])

  const arrastando = useRef(false)
  const moverPara = (x: number) => {
    const r = palco.current!.getBoundingClientRect()
    const v = Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100))
    gsap.killTweensOf(pos.current)
    desenhar(v)
    setValor(Math.round(v))
  }

  const onTeclado = (e: React.KeyboardEvent) => {
    const passo = e.shiftKey ? 10 : 2
    if (e.key === 'ArrowLeft') animarPara(Math.max(0, pos.current.v - passo))
    else if (e.key === 'ArrowRight') animarPara(Math.min(100, pos.current.v + passo))
    else if (e.key === 'Home') animarPara(0)
    else if (e.key === 'End') animarPara(100)
    else return
    e.preventDefault()
  }

  return (
    <section id="clareamento" className="clareamento">
      <div className="clareamento__topo">
        <h2 className="titulo clareamento__titulo revelar">Clareamento</h2>
        <p className="clareamento__instrucao revelar">Arraste a linha para comparar antes e depois.</p>
      </div>

      <div
        ref={palco}
        className="clareamento__palco revelar"
        onPointerDown={(e) => {
          arrastando.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          moverPara(e.clientX)
        }}
        onPointerMove={(e) => arrastando.current && moverPara(e.clientX)}
        onPointerUp={() => (arrastando.current = false)}
        onPointerCancel={() => (arrastando.current = false)}
      >
        <img className="clareamento__foto" src={DEPOIS} alt="" draggable={false} onError={() => setErro(true)} />
        <img className="clareamento__foto clareamento__foto--antes" src={ANTES} alt="" draggable={false} onError={() => setErro(true)} />
        <span className="clareamento__rotulo clareamento__rotulo--antes" aria-hidden="true">Antes</span>
        <span className="clareamento__rotulo clareamento__rotulo--depois" aria-hidden="true">Depois</span>
        <div
          className="clareamento__linha"
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes e depois do clareamento"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={100 - valor}
          aria-valuetext={`${100 - valor}% depois do clareamento`}
          onKeyDown={onTeclado}
        >
          <span className="clareamento__alca" />
        </div>
        {erro && <p className="clareamento__erro">Não foi possível carregar a foto. Recarregue a página para tentar de novo.</p>}
      </div>

      <div className="clareamento__base">
        <p className="nota">Simulação ilustrativa. O resultado varia de pessoa para pessoa.</p>
        <a className="link" href={whatsappLink(mensagem)} target="_blank" rel="noopener">
          Perguntar sobre clareamento
        </a>
      </div>
    </section>
  )
}
