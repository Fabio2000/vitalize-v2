import { useMemo, useState } from 'react'
import { url } from '../lib/base'
import { whatsappLink } from '../lib/contato'
import { AREAS, CLINICA, PROFISSIONAIS, area, mensagemServico, type AreaId } from '../lib/dados'
import { IconeCheck, IconeEstrela, IconeMais, IconeSeta, IconeWhatsapp } from './Icones'

/* ---------- Abertura da página inicial: logo oficial no centro ---------- */
export function AberturaInicio() {
  return (
    <section className="abertura escuro" aria-labelledby="abertura-titulo">
      <div className="abertura__centro">
        <img
          className="abertura__logo"
          src={url('media/marca/logo-640.webp')}
          srcSet={`${url('media/marca/logo-640.webp')} 640w, ${url('media/marca/logo-960.webp')} 960w`}
          sizes="(max-width: 600px) 62vw, 340px"
          alt="Vitalize Consulta"
          width="640"
          height="541"
          fetchPriority="high"
        />
        <p className="abertura__areas">Odontologia · Estética · Medicina</p>
        <h1 id="abertura-titulo" className="titulo abertura__titulo">
          Seu sorriso, sua pele e sua saúde, cuidados pela mesma equipe em Taguatinga.
        </h1>
        <div className="abertura__acoes">
          <a className="botao" href={whatsappLink('Olá! Vim pelo site e quero agendar uma avaliação na Vitalize Consulta.')} target="_blank" rel="noopener">
            <IconeWhatsapp />
            Agendar no WhatsApp
          </a>
          <a className="botao botao--contorno" href="#areas">Conhecer as áreas</a>
        </div>
        <a className="abertura__nota" href={CLINICA.mapa} target="_blank" rel="noopener">
          <span className="abertura__estrelas" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => <IconeEstrela key={i} />)}
          </span>
          {CLINICA.avaliacao.nota} no Google · {CLINICA.avaliacao.total} avaliações
        </a>
      </div>
    </section>
  )
}

/* ---------- Abertura de cada área ---------- */
export function AberturaArea({ id, titulo, apoio, foto, mensagem }: { id: AreaId; titulo?: string; apoio?: string; foto?: string; mensagem?: string }) {
  const a = area(id)
  const nomes = PROFISSIONAIS.filter((p) => p.area === id).map((p) => p.nome)
  return (
    <section className="abertura-area escuro" aria-labelledby="area-titulo">
      <div className="conteiner abertura-area__grade">
        <div className="abertura-area__texto">
          <p className="abertura__areas">{a.rotulo}</p>
          <h1 id="area-titulo" className="titulo abertura-area__titulo">{titulo ?? a.nome}</h1>
          <p className="apoio">{apoio ?? a.apoio}</p>
          <div className="abertura__acoes">
            <a className="botao" href={whatsappLink(mensagem ?? mensagemServico(a.assunto))} target="_blank" rel="noopener">
              <IconeWhatsapp />
              Agendar no WhatsApp
            </a>
          </div>
          <p className="nota abertura-area__equipe">Com {lista(nomes)}</p>
        </div>
        <img className="abertura-area__foto" src={foto ?? a.foto} alt="" width="900" height="600" fetchPriority="high" />
      </div>
    </section>
  )
}

const lista = (n: string[]) => (n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} e ${n[n.length - 1]}`)

/* ---------- As três áreas (página inicial) ---------- */
export function Areas() {
  return (
    <section id="areas" className="areas" aria-labelledby="areas-titulo">
      <div className="conteiner">
        <h2 id="areas-titulo" className="titulo secao__titulo revelar">Três áreas, uma equipe</h2>
        <p className="apoio revelar">Dentistas, estética e médico trabalham juntos. Você pode cuidar de mais de uma coisa na mesma visita.</p>
        <ul className="areas__lista">
          {AREAS.map((a) => (
            <li key={a.id} className="revelar">
              <a className="area-cartao" href={a.pagina}>
                <img src={a.foto} alt="" width="900" height="600" loading="lazy" />
                <span className="area-cartao__texto">
                  <span className="titulo area-cartao__nome">{a.nome}</span>
                  <span className="area-cartao__resumo">{a.resumo}</span>
                  <span className="area-cartao__equipe">{lista(PROFISSIONAIS.filter((p) => p.area === a.id).map((p) => p.nome))}</span>
                </span>
                <IconeSeta className="area-cartao__seta" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Monte seu roteiro: escolhe itens e monta a mensagem do WhatsApp ---------- */
export function Roteiro({ areas = ['odontologia', 'estetica', 'medicina'] }: { areas?: AreaId[] }) {
  const [escolhidos, setEscolhidos] = useState<string[]>([])
  const grupos = areas.map(area)

  const mensagem = useMemo(() => {
    if (!escolhidos.length) return ''
    const partes = grupos
      .map((g) => ({ g, itens: g.roteiro.filter((r) => escolhidos.includes(`${g.id}:${r}`)) }))
      .filter((x) => x.itens.length)
      .map((x) => `${x.g.rotulo}: ${x.itens.join(', ')}`)
    return `Olá! Vim pelo site da Vitalize Consulta e quero agendar uma avaliação. Tenho interesse em:\n${partes.join('\n')}`
  }, [escolhidos, grupos])

  const alternar = (chave: string) =>
    setEscolhidos((atual) => (atual.includes(chave) ? atual.filter((c) => c !== chave) : [...atual, chave]))

  const total = escolhidos.length

  return (
    <section id="roteiro" className="roteiro escuro" aria-labelledby="roteiro-titulo">
      <div className="conteiner roteiro__grade">
        <div className="roteiro__cabeca">
          <h2 id="roteiro-titulo" className="titulo secao__titulo revelar">O que você quer cuidar?</h2>
          <p className="apoio revelar">Toque em tudo o que interessa. A mensagem fica pronta e a equipe responde sobre todos os itens de uma vez.</p>
        </div>
        <div className="roteiro__grupos">
          {grupos.map((g) => (
            <fieldset key={g.id} className="roteiro__grupo revelar">
              <legend>{g.rotulo}</legend>
              <div className="roteiro__itens">
                {g.roteiro.map((r) => {
                  const chave = `${g.id}:${r}`
                  const ativo = escolhidos.includes(chave)
                  return (
                    <button key={chave} type="button" className="chip" aria-pressed={ativo} onClick={() => alternar(chave)}>
                      {ativo ? <IconeCheck /> : <IconeMais />}
                      {r}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          ))}
          <div className="roteiro__envio">
            <p className="roteiro__contagem" aria-live="polite">
              {total ? `${total} ${total === 1 ? 'item escolhido' : 'itens escolhidos'}` : 'Escolha pelo menos um item'}
            </p>
            {total ? (
              <a className="botao roteiro__botao" href={whatsappLink(mensagem)} target="_blank" rel="noopener">
                <IconeWhatsapp />
                Enviar no WhatsApp
              </a>
            ) : (
              <button className="botao roteiro__botao" type="button" disabled>
                <IconeWhatsapp />
                Enviar no WhatsApp
              </button>
            )}
            {total > 0 && (
              <button type="button" className="roteiro__limpar" onClick={() => setEscolhidos([])}>
                Limpar
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Serviços de uma área ---------- */
export function Servicos({ id }: { id: AreaId }) {
  const a = area(id)
  return (
    <section id="servicos" className="servicos" aria-labelledby="servicos-titulo">
      <div className="conteiner">
        <h2 id="servicos-titulo" className="titulo secao__titulo revelar">O que fazemos</h2>
        <p className="apoio revelar">Toque no serviço para falar com a equipe. Cada tratamento é indicado depois de uma avaliação individual.</p>
        <ul className="servicos__lista">
          {a.servicos.map((s) => (
            <li key={s.nome} className={`servico revelar ${s.foto ? '' : 'servico--sem-foto'}`}>
              {s.foto && <img src={s.foto} alt="" width="640" height="420" loading="lazy" />}
              <div className="servico__texto">
                <h3 className="servico__nome">{s.nome}</h3>
                <p>{s.texto}</p>
                <a className="servico__link" href={whatsappLink(mensagemServico(s.assunto))} target="_blank" rel="noopener">
                  <IconeWhatsapp />
                  Agendar no WhatsApp
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Equipe ---------- */
export function Equipe({ areas, titulo = 'Quem cuida de você' }: { areas?: AreaId[]; titulo?: string }) {
  const pessoas = areas ? PROFISSIONAIS.filter((p) => areas.includes(p.area)) : PROFISSIONAIS
  return (
    <section id="equipe" className="equipe" aria-labelledby="equipe-titulo">
      <div className="conteiner">
        <h2 id="equipe-titulo" className="titulo secao__titulo revelar">{titulo}</h2>
        <ul className={`equipe__lista equipe__lista--${Math.min(pessoas.length, 3)}`}>
          {pessoas.map((p) => (
            <li key={p.nome} className="pessoa revelar">
              <img src={p.foto} alt={`Foto de ${p.nome}`} width="400" height="500" loading="lazy" />
              <h3 className="pessoa__nome">{p.nome}</h3>
              <p className="pessoa__cargo">{p.cargo}</p>
              <p className="pessoa__detalhe">{p.detalhe}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Atalhos para as partes interativas (página inicial) ---------- */
export function Experimente() {
  const itens = [
    { href: url('odontologia/#dente'), nome: 'Por dentro do dente', texto: 'Gire um dente em 3D e veja onde age cada tratamento.', foto: url('media/servicos/proc-01.webp') },
    { href: url('odontologia/#implante'), nome: 'Como é feito um implante', texto: 'Role a página e acompanhe o implante, da extração à coroa.', foto: url('media/implante/implante-final.jpg') },
    { href: url('estetica/#pele'), nome: 'Colágeno na pele', texto: 'Veja como os bioestimuladores agem nas camadas da pele.', foto: url('media/pele/cartao.webp') },
    { href: url('odontologia/#tons'), nome: 'Tons do clareamento', texto: 'Mude o tom de um sorriso e compare do mais amarelado ao mais claro.', foto: url('media/clareamento/dentes-brancos.jpg') },
  ]
  return (
    <section className="experimente" aria-labelledby="experimente-titulo">
      <div className="conteiner">
        <h2 id="experimente-titulo" className="titulo secao__titulo revelar">Entenda antes da consulta</h2>
        <p className="apoio revelar">Quatro jeitos rápidos de ver como funcionam alguns tratamentos.</p>
        <ul className="experimente__lista">
          {itens.map((i) => (
            <li key={i.href} className="revelar">
              <a className="experimente__cartao" href={i.href}>
                <img src={i.foto} alt="" width="640" height="400" loading="lazy" />
                <span className="experimente__nome">{i.nome}</span>
                <span className="experimente__texto">{i.texto}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
