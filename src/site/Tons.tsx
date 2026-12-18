import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/scroll'
import { url } from '../lib/base'
import { whatsappLink } from '../lib/contato'
import { mensagemServico } from '../lib/dados'
import { IconeWhatsapp } from './Icones'
import './Tons.css'

const AMARELO = url('media/clareamento/dentes-amarelos.jpg')
const CLARO = url('media/clareamento/dentes-brancos.jpg')

const descrever = (v: number) => (v < 20 ? 'tom mais amarelado' : v < 45 ? 'tom levemente amarelado' : v < 75 ? 'tom intermediário' : 'tom mais claro')

/** Um único sorriso com o tom controlado pela pessoa. Sem "antes e depois". */
export default function Tons() {
  const secao = useRef<HTMLElement>(null)
  const [valor, setValor] = useState(0)
  const [erro, setErro] = useState(false)
  const mexeu = useRef(false)

  // ao chegar na seção, o tom clareia sozinho até o meio para mostrar que dá para mexer
  useEffect(() => {
    if (prefersReducedMotion()) {
      setValor(50)
      return
    }
    const obj = { v: 0 }
    const st = ScrollTrigger.create({
      trigger: secao.current,
      start: 'top 55%',
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: 60,
          duration: 1.2,
          ease: 'power2.inOut',
          onUpdate: () => !mexeu.current && setValor(Math.round(obj.v)),
        }),
    })
    return () => st.kill()
  }, [])

  return (
    <section id="tons" ref={secao} className="tons" aria-labelledby="tons-titulo">
      <div className="conteiner tons__grade">
        <div className="tons__texto">
          <h2 id="tons-titulo" className="titulo secao__titulo revelar">Tons do clareamento</h2>
          <p className="apoio revelar">Arraste o controle e veja o mesmo sorriso em tons diferentes. Na consulta, o dentista mostra até onde o seu tom pode chegar com segurança.</p>
          <a className="botao revelar" href={whatsappLink(mensagemServico('clareamento dental'))} target="_blank" rel="noopener">
            <IconeWhatsapp />
            Perguntar sobre clareamento
          </a>
        </div>
        <figure className="tons__figura revelar">
          <div className="tons__foto">
            <img src={AMARELO} alt="" width="1024" height="688" loading="lazy" onError={() => setErro(true)} />
            <img src={CLARO} alt="" width="1024" height="688" loading="lazy" style={{ opacity: valor / 100 }} onError={() => setErro(true)} />
            {erro && <p className="tons__erro">Não foi possível carregar a foto. Recarregue a página para tentar de novo.</p>}
          </div>
          <label className="tons__controle">
            <span className="sr-only">Tom dos dentes</span>
            <input
              type="range"
              min={0}
              max={100}
              value={valor}
              aria-valuetext={descrever(valor)}
              style={{ ['--v' as string]: `${valor}%` }}
              onChange={(e) => {
                mexeu.current = true
                setValor(Number(e.target.value))
              }}
            />
          </label>
          <div className="tons__extremos" aria-hidden="true">
            <span>Mais amarelado</span>
            <span>Mais claro</span>
          </div>
          <figcaption className="nota">Imagem ilustrativa, criada para mostrar a variação de tom. Não é foto de paciente.</figcaption>
        </figure>
      </div>
    </section>
  )
}
