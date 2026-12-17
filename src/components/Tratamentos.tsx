import './Secoes.css'
import { url } from '../lib/base'

const ITENS = [
  { nome: 'Implantes', texto: 'Para substituir dentes que não podem ser recuperados.', quem: 'Dr. Thiago Santana', pagina: url('implante/') },
  { nome: 'Próteses', texto: 'Coroas, pontes e próteses para dentes perdidos ou desgastados.', quem: 'Dr. André Matos', pagina: '' },
  { nome: 'Estética', texto: 'Clareamento e ajustes de forma e cor dos dentes.', quem: 'Dr. André Matos', pagina: url('clareamento/') },
]

export default function Tratamentos() {
  return (
    <section id="tratamentos" className="secao escuro tratamentos">
      <h2 className="titulo secao__titulo revelar">Tratamentos</h2>
      <ul className="tratamentos__lista">
        {ITENS.map((i) => (
          <li key={i.nome} className="tratamentos__item revelar">
            <h3 className="titulo tratamentos__nome">
              {i.pagina ? <a href={i.pagina}>{i.nome}</a> : i.nome}
            </h3>
            <p>{i.texto}</p>
            <p className="nota">{i.quem}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
