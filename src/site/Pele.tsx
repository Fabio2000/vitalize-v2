import { useRef } from 'react'
import { url } from '../lib/base'
import { whatsappLink } from '../lib/contato'
import { mensagemServico } from '../lib/dados'
import { useQuadrosNoScroll } from '../lib/quadros'
import { IconeWhatsapp } from './Icones'
import './Pele.css'

const TOTAL = 120
const PASSOS = [
  { ate: 0.25, nome: 'Camadas', titulo: 'As camadas da pele', texto: 'Por cima fica a epiderme. No meio, a derme, onde está o colágeno. Embaixo, a gordura.' },
  { ate: 0.5, nome: 'Colágeno', titulo: 'Com o tempo, o colágeno diminui', texto: 'A derme perde parte das fibras que dão sustentação, e a pele fica mais fina.' },
  { ate: 0.8, nome: 'Estímulo', titulo: 'O bioestimulador age na derme', texto: 'Ele estimula o próprio corpo a produzir colágeno novo, aos poucos, ao longo de semanas.' },
  { ate: 1.01, nome: 'Sustentação', titulo: 'Mais sustentação', texto: 'A pele tende a ganhar firmeza e qualidade. A resposta varia de pessoa para pessoa.' },
]

/** Animação das camadas da pele (vídeo gerado com IA), controlada pela rolagem. */
export default function Pele() {
  const secao = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const { progresso, carga } = useQuadrosNoScroll(secao, canvas, {
    total: TOTAL,
    caminho: (i) => {
      const grande = Math.min(innerWidth, 1400) * Math.min(devicePixelRatio || 1, 2) > 900
      return url(`media/pele/${grande ? 1080 : 640}/f${String(i + 1).padStart(3, '0')}.webp`)
    },
    modo: (w, h) => (w < h ? 'conter' : 'cobrir'),
    fundo: '#0b141b',
    foco: [0.5, 0.2],
    zoomConter: 1.4,
  })
  const atual = Math.max(0, PASSOS.findIndex((p) => progresso < p.ate))
  const passo = PASSOS[atual]

  return (
    <section id="pele" ref={secao} className="pele" aria-labelledby="pele-titulo">
      <div className="pele__palco">
        <img className="pele__poster" src={url('media/pele/poster.webp')} alt="" aria-hidden="true" />
        <canvas ref={canvas} className="pele__canvas" aria-hidden="true" />
        <div className="pele__sombra" aria-hidden="true" />
        <h2 id="pele-titulo" className="pele__rotulo">Colágeno na pele</h2>
        <div className="pele__legenda" aria-live="polite">
          <p className="titulo pele__titulo" key={`t${atual}`}>{passo.titulo}</p>
          <p className="pele__texto" key={`x${atual}`}>{passo.texto}</p>
          {atual === PASSOS.length - 1 && (
            <a className="botao" href={whatsappLink(mensagemServico('bioestimuladores de colágeno'))} target="_blank" rel="noopener">
              <IconeWhatsapp />
              Perguntar sobre bioestimuladores
            </a>
          )}
        </div>
        <ol className="capitulos pele__capitulos" aria-hidden="true">
          {PASSOS.map((p, i) => {
            const ini = i === 0 ? 0 : PASSOS[i - 1].ate
            const cheio = Math.min(1, Math.max(0, (progresso - ini) / (Math.min(p.ate, 1) - ini)))
            return (
              <li key={p.nome} className={i === atual ? 'atual' : ''}>
                <span className="capitulos__barra" style={{ ['--cheio' as string]: cheio }} />
                {p.nome}
              </li>
            )
          })}
        </ol>
        {carga > 0 && carga < 1 && <div className="pele__carga" aria-hidden="true" style={{ transform: `scaleX(${carga})` }} />}
        <p className="nota pele__aviso">Animação ilustrativa. O protocolo é definido na avaliação.</p>
      </div>
      <ol className="sr-only">
        {PASSOS.map((p) => (
          <li key={p.nome}>{p.titulo}: {p.texto}</li>
        ))}
      </ol>
    </section>
  )
}
