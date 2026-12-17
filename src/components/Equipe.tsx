import './Secoes.css'
import { url } from '../lib/base'

const DENTISTAS = [
  {
    nome: 'Dr. André Matos',
    area: 'Prótese dentária e estética',
    detalhe: 'Formado pela Universidade Evangélica de Anápolis.',
    foto: url('media/images/dr-andre.jpeg'),
  },
  {
    nome: 'Dr. Thiago Santana',
    area: 'Implantodontia',
    detalhe: 'Especialista em implantodontia e reabilitação oral.',
    foto: url('media/images/dr-thiago.jpeg'),
  },
]

type Props = { so?: string; titulo?: string }

export default function Equipe({ so, titulo = 'Quem atende' }: Props) {
  const lista = so ? DENTISTAS.filter((d) => d.nome === so) : DENTISTAS
  return (
    <section id="equipe" className="secao equipe">
      <h2 className="titulo secao__titulo revelar">{titulo}</h2>
      <div className={`equipe__grade ${lista.length === 1 ? 'equipe__grade--um' : ''}`}>
        {lista.map((d) => (
          <article key={d.nome} className="equipe__pessoa revelar">
            <img src={d.foto} alt={d.nome} loading="lazy" />
            <h3 className="equipe__nome">{d.nome}</h3>
            <p>{d.area}</p>
            <p className="nota">{d.detalhe}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
