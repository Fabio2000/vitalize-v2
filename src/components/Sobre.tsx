import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/scroll'
import './Sobre.css'
import { url } from '../lib/base'

const FRASE = 'A Vitalize abriu em 2025, em Taguatinga Norte, para cuidar de pessoas, não só de dentes'

export default function Sobre() {
  const raiz = useRef<HTMLElement>(null)

  // as palavras acendem uma a uma conforme a frase atravessa a tela
  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.sobre__palavra',
        { opacity: 0.16 },
        {
          opacity: 1, ease: 'none', stagger: 0.1,
          scrollTrigger: { trigger: '.sobre__frase', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
    }, raiz)
    return () => ctx.revert()
  }, [])

  return (
    <section id="sobre" ref={raiz} className="sobre">
      <p className="titulo sobre__frase" aria-label={FRASE}>
        {FRASE.split(' ').map((p, i) => (
          <span key={i} className="sobre__palavra" aria-hidden="true">{p} </span>
        ))}
      </p>
      <figure className="sobre__figura">
        <img
          src={url('media/images/equipe.jpeg')}
          alt="Dr. Thiago Santana e Dr. André Matos no consultório"
          loading="lazy"
        />
      </figure>
    </section>
  )
}
