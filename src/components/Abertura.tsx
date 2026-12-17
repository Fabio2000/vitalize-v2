import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/scroll'
import { whatsappLink } from '../lib/contato'
import './Abertura.css'
import { url } from '../lib/base'

type Props = {
  linhas?: [string, string]
  apoio?: string
  foto?: { src: string; srcSet?: string; alt: string; largura: number; altura: number; posicao?: string }
  mensagem?: string
  secundario?: { href: string; rotulo: string }
}

export default function Abertura({
  linhas = ['Odontologia, estética', 'e saúde em Taguatinga'],
  apoio = 'Clínica Vitalize Consulta. Cinco profissionais e um plano de cuidado para você.',
  foto = {
    src: url('media/abertura/consultorio-1280.jpg'),
    srcSet: [768, 1280, 1920].map((w) => `${url(`media/abertura/consultorio-${w}.webp`)} ${w}w`).join(', '),
    alt: 'Consultório da clínica à noite, com a cadeira odontológica iluminada pelo refletor',
    largura: 1920,
    altura: 1038,
    posicao: '86% 50%',
  },
  mensagem = 'Olá! Gostaria de agendar uma avaliação.',
  secundario = { href: '#implante', rotulo: 'Ver o implante' },
}: Props) {
  const raiz = useRef<HTMLElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // uma entrada: o título sobe, o resto aparece logo depois
      gsap.from('.abertura__linha', { yPercent: 110, duration: 0.5, ease: 'expo.out', stagger: 0.05 })
      gsap.from('.abertura__rodape > *', { opacity: 0, y: 8, duration: 0.4, ease: 'expo.out', delay: 0.2, stagger: 0.05 })
    }, raiz)
    return () => ctx.revert()
  }, [])

  return (
    <section id="inicio" ref={raiz} className="abertura escuro">
      <img
        className="abertura__foto"
        src={foto.src}
        srcSet={foto.srcSet}
        sizes={foto.srcSet ? '100vw' : undefined}
        alt={foto.alt}
        width={foto.largura}
        height={foto.altura}
        style={foto.posicao ? { objectPosition: foto.posicao } : undefined}
        fetchPriority="high"
      />
      <div className="abertura__texto">
        <h1 className="titulo abertura__titulo">
          {linhas.map((l) => (
            <span key={l} className="abertura__mascara"><span className="abertura__linha">{l}</span></span>
          ))}
        </h1>
        <p className="abertura__apoio">{apoio}</p>
      </div>
      <div className="abertura__rodape">
        <a className="botao" href={whatsappLink(mensagem)} target="_blank" rel="noopener">
          Agendar avaliação
        </a>
        <a className="botao botao--contorno" href={secundario.href}>{secundario.rotulo}</a>
        <span className="abertura__rolar" aria-hidden="true">Role para ver</span>
      </div>
    </section>
  )
}
