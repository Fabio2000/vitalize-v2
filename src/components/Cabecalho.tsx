import { useEffect, useRef } from 'react'
import { whatsappLink } from '../lib/contato'
import './Cabecalho.css'
import { url } from '../lib/base'

type Link = { href: string; rotulo: string }

const LINKS_INICIO: Link[] = [
  { href: '#clareamento', rotulo: 'Clareamento' },
  { href: '#implante', rotulo: 'Implante' },
  { href: '#equipe', rotulo: 'Equipe' },
  { href: '#visite', rotulo: 'Onde estamos' },
]

type Props = { links?: Link[]; mensagem?: string; inicio?: string }

export default function Cabecalho({
  links = LINKS_INICIO,
  mensagem = 'Olá! Gostaria de agendar uma avaliação.',
  inicio = '#inicio',
}: Props) {
  const barra = useRef<HTMLSpanElement>(null)
  const raiz = useRef<HTMLElement>(null)

  // linha fina no topo que mostra quanto da página já foi lido
  useEffect(() => {
    let raf = 0
    const atualizar = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      barra.current?.style.setProperty('--lido', String(max > 0 ? scrollY / max : 0))
      // troca as cores conforme a seção que passa por baixo do cabeçalho
      const h = raiz.current
      if (h) {
        h.style.pointerEvents = 'none'
        const abaixo = document.elementFromPoint(innerWidth / 2, h.offsetHeight / 2)
        h.style.pointerEvents = ''
        const claro = !!abaixo && !abaixo.closest('.escuro')
        h.classList.toggle('cabecalho--claro', claro)
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(atualizar) }
    atualizar()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header ref={raiz} className="cabecalho">
      <span ref={barra} className="cabecalho__lido" aria-hidden="true" />
      <a className="cabecalho__marca" href={inicio} rel="home" aria-label="Vitalize Consulta, início">
        <img src={url('media/images/logo-branco.png')} alt="" width="32" height="32" />
        <span>Vitalize</span>
      </a>
      <nav className="cabecalho__nav" aria-label="Seções">
        {links.map((l) => (
          <a key={l.href} href={l.href}>{l.rotulo}</a>
        ))}
      </nav>
      <a className="botao cabecalho__agendar" href={whatsappLink(mensagem)} target="_blank" rel="noopener">
        Agendar
      </a>
    </header>
  )
}
