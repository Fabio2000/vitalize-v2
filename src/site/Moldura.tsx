import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useSmoothScroll, useReveal } from '../lib/scroll'
import { url } from '../lib/base'
import { whatsappLink, WHATSAPP } from '../lib/contato'
import { AREAS, CLINICA, type AreaId } from '../lib/dados'
import { IconeFechar, IconeMapa, IconeMenu, IconeRede, IconeSeta, IconeTelefone, IconeWhatsapp } from './Icones'
import './site.css'

type Props = {
  atual?: AreaId | 'inicio'
  mensagem?: string
  children: ReactNode
}

/** Cabeçalho, rodapé e barra de agendamento, iguais em todas as páginas. */
export default function Moldura({ atual = 'inicio', mensagem = 'Olá! Vim pelo site e quero agendar uma avaliação na Vitalize Consulta.', children }: Props) {
  useSmoothScroll()
  useReveal()
  return (
    <>
      <a className="botao pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho atual={atual} mensagem={mensagem} />
      <main id="conteudo">{children}</main>
      <Visite />
      <Rodape />
      <a className="barra-agendar botao" href={whatsappLink(mensagem)} target="_blank" rel="noopener">
        <IconeWhatsapp />
        Agendar avaliação
      </a>
    </>
  )
}

function Cabecalho({ atual, mensagem }: { atual: string; mensagem: string }) {
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)
  const botao = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const aoRolar = () => setRolou(scrollY > 24)
    aoRolar()
    addEventListener('scroll', aoRolar, { passive: true })
    return () => removeEventListener('scroll', aoRolar)
  }, [])

  // fecha o menu com Esc e devolve o foco ao botão
  useEffect(() => {
    if (!aberto) return
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAberto(false)
        botao.current?.focus()
      }
    }
    addEventListener('keydown', tecla)
    document.documentElement.classList.add('menu-aberto')
    return () => {
      removeEventListener('keydown', tecla)
      document.documentElement.classList.remove('menu-aberto')
    }
  }, [aberto])

  const links = [{ id: 'inicio', nome: 'Início', href: url('') }, ...AREAS.map((a) => ({ id: a.id, nome: a.nome, href: a.pagina }))]

  return (
    <header className={`cabecalho ${rolou || aberto ? 'cabecalho--solido' : ''}`}>
      <a className="cabecalho__marca" href={url('')} aria-label="Vitalize Consulta, página inicial">
        <img src={url('media/marca/logo-128.webp')} alt="" width="40" height="34" />
        <span translate="no">Vitalize Consulta</span>
      </a>
      <nav id="menu" className={`cabecalho__nav ${aberto ? 'aberto' : ''}`} aria-label="Áreas da clínica">
        {links.map((l) => (
          <a key={l.id} href={l.href} aria-current={l.id === atual ? 'page' : undefined} onClick={() => setAberto(false)}>
            {l.nome}
          </a>
        ))}
        <a href="#visite" onClick={() => setAberto(false)}>Onde estamos</a>
      </nav>
      <a className="botao cabecalho__agendar" href={whatsappLink(mensagem)} target="_blank" rel="noopener">
        <IconeWhatsapp />
        <span>Agendar</span>
      </a>
      <button
        ref={botao}
        className="cabecalho__menu"
        aria-expanded={aberto}
        aria-controls="menu"
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setAberto((v) => !v)}
      >
        {aberto ? <IconeFechar /> : <IconeMenu />}
      </button>
    </header>
  )
}

function Visite() {
  return (
    <section id="visite" className="visite escuro" aria-labelledby="visite-titulo">
      <div className="conteiner visite__grade">
        <div>
          <h2 id="visite-titulo" className="titulo visite__titulo revelar">Venha conhecer a clínica</h2>
          <p className="visite__endereco revelar">
            {CLINICA.endereco}
            <br />
            {CLINICA.cidade}
          </p>
          <p className="apoio revelar">O horário de atendimento muda conforme a agenda de cada profissional. Pergunte pelo WhatsApp e a equipe encaixa você.</p>
        </div>
        <ul className="visite__acoes revelar">
          <li>
            <a href={whatsappLink('Olá! Vim pelo site e quero agendar uma avaliação na Vitalize Consulta.')} target="_blank" rel="noopener">
              <IconeWhatsapp /> <span>WhatsApp <small>{WHATSAPP[0].rotulo}</small></span> <IconeSeta className="visite__seta" />
            </a>
          </li>
          <li>
            <a href={`tel:+${WHATSAPP[0].numero}`}>
              <IconeTelefone /> <span>Ligar <small>{WHATSAPP[0].rotulo}</small></span> <IconeSeta className="visite__seta" />
            </a>
          </li>
          <li>
            <a href={CLINICA.mapa} target="_blank" rel="noopener">
              <IconeMapa /> <span>Como chegar <small>Abre o Google Maps</small></span> <IconeSeta className="visite__seta" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer className="rodape escuro">
      <div className="conteiner rodape__grade">
        <img className="rodape__logo" src={url('media/marca/logo-320.webp')} alt="Vitalize Consulta" width="160" height="135" loading="lazy" />
        <ul className="rodape__redes" aria-label="Redes sociais">
          {CLINICA.redes.map((r) => (
            <li key={r.nome}>
              <a href={r.href} target="_blank" rel="noopener" aria-label={r.nome}>
                <IconeRede nome={r.nome} />
              </a>
            </li>
          ))}
        </ul>
        <p className="nota rodape__lgpd">
          Este site não usa cookies nem guarda seus dados. Quando você toca em WhatsApp, a conversa segue direto com a equipe da clínica.
        </p>
        <p className="nota">© {new Date().getFullYear()} Vitalize Consulta · Odontologia, estética e medicina · Taguatinga, Brasília-DF</p>
      </div>
    </footer>
  )
}
