import { WHATSAPP, whatsappLink } from '../lib/contato'
import './Secoes.css'
import { url } from '../lib/base'

type Props = { mensagem?: string }

export default function Agende({ mensagem = 'Olá! Gostaria de agendar uma avaliação.' }: Props) {
  return (
    <section id="agende" className="secao escuro agende">
      <h2 className="titulo agende__titulo revelar">Agende uma avaliação</h2>
      <p className="agende__apoio revelar">Fale com a equipe pelo WhatsApp</p>
      <div className="agende__acoes revelar">
        {WHATSAPP.map((w, i) => (
          <a
            key={w.numero}
            className={`botao ${i ? 'botao--contorno' : ''}`}
            href={whatsappLink(mensagem, i)}
            target="_blank"
            rel="noopener"
          >
            {w.rotulo}
          </a>
        ))}
      </div>
      <footer className="rodape">
        <img src={url('media/images/logo-branco.png')} alt="Vitalize Consulta" width="40" height="40" loading="lazy" />
        <span className="nota">© {new Date().getFullYear()} Vitalize Consulta · Odontologia, estética e saúde médica · Taguatinga, Brasília-DF</span>
      </footer>
    </section>
  )
}
