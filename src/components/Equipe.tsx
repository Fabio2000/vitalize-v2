import './Secoes.css'
import { url } from '../lib/base'

// Equipe conforme vitalizeconsulta.com.br (site oficial)
export const PROFISSIONAIS = [
  {
    nome: 'Dr. Thiago Santana',
    area: 'Cirurgião-dentista',
    detalhe: 'Atua com o Dr. Dennys em todos os cuidados odontológicos, da prevenção à reabilitação do sorriso.',
    foto: url('media/equipe/thiago-santana.webp'),
    dentista: true,
  },
  {
    nome: 'Dr. Dennys Matheus',
    area: 'Cirurgião-dentista',
    detalhe: 'Responsável, com o Dr. Thiago, pela avaliação, planejamento e tratamentos odontológicos.',
    foto: url('media/equipe/dennys-matheus.webp'),
    dentista: true,
  },
  {
    nome: 'Dra. Amanda O. Queiroz Putencio',
    area: 'Enfermagem estética · COREN 1008236',
    detalhe: 'Estética, procedimentos injetáveis, suplementação e saúde capilar.',
    foto: url('media/equipe/amanda-putencio.webp'),
    dentista: false,
  },
  {
    nome: 'Dra. Gleiciane Morais',
    area: 'Estética facial e corporal',
    detalhe: 'Protocolos faciais e corporais para a qualidade da pele.',
    foto: url('media/equipe/gleiciane-morais.webp'),
    dentista: false,
  },
  {
    nome: 'Dr. André Teixeira',
    area: 'Saúde médica e performance',
    detalhe: 'Avaliação médica, acompanhamento metabólico e bioimpedância.',
    foto: url('media/equipe/andre-teixeira.webp'),
    dentista: false,
  },
]

type Props = { soDentistas?: boolean; titulo?: string }

export default function Equipe({ soDentistas = false, titulo = 'Quem atende' }: Props) {
  const lista = soDentistas ? PROFISSIONAIS.filter((p) => p.dentista) : PROFISSIONAIS
  return (
    <section id="equipe" className="secao equipe">
      <h2 className="titulo secao__titulo revelar">{titulo}</h2>
      <div className={`equipe__grade ${lista.length > 2 ? 'equipe__grade--muitos' : ''}`}>
        {lista.map((p) => (
          <article key={p.nome} className="equipe__pessoa revelar">
            <img src={p.foto} alt={p.nome} loading="lazy" />
            <h3 className="equipe__nome">{p.nome}</h3>
            <p>{p.area}</p>
            <p className="nota">{p.detalhe}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
