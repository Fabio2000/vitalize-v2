import './Secoes.css'

export default function Visite() {
  return (
    <section id="visite" className="secao visite">
      <h2 className="titulo secao__titulo revelar">Onde estamos</h2>
      <dl className="visite__dados">
        <div className="revelar">
          <dt className="nota">Endereço</dt>
          <dd>
            St. A Norte QNA 54<br />Taguatinga Norte, Brasília-DF
            <br />
            <a className="link" href="https://maps.app.goo.gl/N11SYqvGAENKns987" target="_blank" rel="noopener">Abrir no mapa</a>
          </dd>
        </div>
        <div className="revelar">
          <dt className="nota">Horário</dt>
          <dd>Segunda a sexta, 8h às 18h<br />Sábado, 8h às 13h<br />Domingo, fechado</dd>
        </div>
        <div className="revelar">
          <dt className="nota">Instagram</dt>
          <dd><a className="link" href="https://www.instagram.com/vitalizeconsulta" target="_blank" rel="noopener">@vitalizeconsulta</a></dd>
        </div>
      </dl>
    </section>
  )
}
