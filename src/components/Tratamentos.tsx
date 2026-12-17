import './Secoes.css'
import { url } from '../lib/base'

// Áreas e serviços conforme vitalizeconsulta.com.br (site oficial)
const AREAS = [
  {
    nome: 'Odontologia',
    texto: 'Avaliação, limpeza, clareamento, facetas e lentes, implantes, ortodontia, restaurações e cirurgia bucomaxilofacial.',
    quem: 'Dr. Thiago Santana e Dr. Dennys Matheus',
    links: [
      { href: url('implante/'), rotulo: 'Como é feito um implante' },
      { href: url('clareamento/'), rotulo: 'Clareamento' },
    ],
  },
  {
    nome: 'Estética',
    texto: 'Injetáveis, preenchimento, bioestimuladores, saúde capilar, protocolos faciais e corporais, laser e peelings.',
    quem: 'Dra. Amanda Putencio e Dra. Gleiciane Morais',
    links: [],
  },
  {
    nome: 'Saúde médica',
    texto: 'Consulta com retorno, acompanhamento metabólico, bioimpedância e estratégia individualizada.',
    quem: 'Dr. André Teixeira',
    links: [],
  },
]

export default function Tratamentos() {
  return (
    <section id="tratamentos" className="secao escuro tratamentos">
      <h2 className="titulo secao__titulo revelar">Tratamentos</h2>
      <ul className="tratamentos__lista">
        {AREAS.map((a) => (
          <li key={a.nome} className="tratamentos__item revelar">
            <h3 className="titulo tratamentos__nome">{a.nome}</h3>
            <div>
              <p>{a.texto}</p>
              {a.links.length > 0 && (
                <p className="tratamentos__links">
                  {a.links.map((l) => (
                    <a key={l.href} className="link" href={l.href}>{l.rotulo}</a>
                  ))}
                </p>
              )}
            </div>
            <p className="nota">{a.quem}</p>
          </li>
        ))}
      </ul>
      <p className="nota tratamentos__aviso revelar">Cada tratamento é indicado depois de uma avaliação individual.</p>
    </section>
  )
}
