import { useRef } from 'react'
import { url } from '../lib/base'
import { CLINICA } from '../lib/dados'
import { useQuadrosNoScroll } from '../lib/quadros'
import { IconeMapa } from './Icones'
import './Fachada.css'

const TOTAL = 74
const PASSOS = [
  { titulo: 'A clínica', texto: 'Fica na QNA 54, no Setor A de Taguatinga Norte.' },
  { titulo: 'Três áreas no mesmo endereço', texto: 'Odontologia, estética e medicina no mesmo lugar. Dá para cuidar de mais de uma coisa na mesma visita.' },
  { titulo: 'Venha nos visitar', texto: 'Abra o mapa para ver o caminho até a porta.' },
]

/** Vídeo real da fachada, avançando conforme a rolagem. */
export default function Fachada() {
  const secao = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const { progresso } = useQuadrosNoScroll(secao, canvas, {
    total: TOTAL,
    caminho: (i) => url(`media/fachada/f${String(i + 1).padStart(3, '0')}.webp`),
    modo: () => 'cobrir',
    fundo: '#122130',
    foco: [0.5, 0.4],
  })
  const atual = Math.min(PASSOS.length - 1, Math.floor(progresso * PASSOS.length))

  return (
    <section ref={secao} className="fachada escuro" aria-labelledby="fachada-titulo">
      <div className="fachada__palco">
        <div className="fachada__janela">
          <img className="fachada__poster" src={url('media/fachada/f001.webp')} alt="" aria-hidden="true" />
          <canvas ref={canvas} className="fachada__canvas" role="img" aria-label="Vídeo da fachada da Vitalize Consulta, com o letreiro Odontologia, Estética e Medicina" />
        </div>
        <div className="fachada__texto">
          <h2 id="fachada-titulo" className="sr-only">Onde fica a clínica</h2>
          <ol className="fachada__passos">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} className={i === atual ? 'atual' : ''} aria-hidden={i !== atual}>
                <p className="titulo fachada__titulo">{p.titulo}</p>
                <p className="fachada__apoio">{p.texto}</p>
                {i === PASSOS.length - 1 && (
                  <a className="botao botao--contorno" href={CLINICA.mapa} target="_blank" rel="noopener" tabIndex={i === atual ? 0 : -1}>
                    <IconeMapa />
                    Como chegar
                  </a>
                )}
              </li>
            ))}
          </ol>
          <div className="fachada__trilha" aria-hidden="true">
            <span style={{ transform: `scaleY(${progresso})` }} />
          </div>
        </div>
      </div>
    </section>
  )
}
