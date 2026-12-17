import { WHATSAPP } from '../lib/contato'
import './Secoes.css'

const MAPA = 'https://www.google.com/maps/place/Vitalize+Consulta/@-15.8174323,-48.0623732,17z/data=!4m8!3m7!1s0x935a3388b77bd961:0x1f469b7f9b3e57ae!8m2!3d-15.8174323!4d-48.0623732!9m1!1b1!16s%2Fg%2F11myv5h0js'

export default function Visite() {
  return (
    <section id="visite" className="secao visite">
      <h2 className="titulo secao__titulo revelar">Onde estamos</h2>
      <dl className="visite__dados">
        <div className="revelar">
          <dt className="nota">Endereço</dt>
          <dd>
            St. A Norte QNA 54<br />Taguatinga, Brasília-DF<br />CEP 72110-540
            <br />
            <a className="link" href={MAPA} target="_blank" rel="noopener">Abrir no mapa</a>
          </dd>
        </div>
        <div className="revelar">
          <dt className="nota">Horários</dt>
          <dd>Consulte a disponibilidade com a equipe pelo WhatsApp</dd>
        </div>
        <div className="revelar">
          <dt className="nota">Telefone</dt>
          <dd>
            <a className="link" href={`tel:+${WHATSAPP[0].numero}`}>{WHATSAPP[0].rotulo}</a>
            <br />
            <a className="link" href={MAPA} target="_blank" rel="noopener">Avaliações no Google</a>
          </dd>
        </div>
      </dl>
    </section>
  )
}
