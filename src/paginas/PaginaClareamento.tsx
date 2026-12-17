import { useSmoothScroll, useReveal } from '../lib/scroll'
import Cabecalho from '../components/Cabecalho'
import Abertura from '../components/Abertura'
import Clareamento from '../components/Clareamento'
import Equipe from '../components/Equipe'
import Visite from '../components/Visite'
import Agende from '../components/Agende'
import { url } from '../lib/base'

const MENSAGEM = 'Olá! Vi o site e quero agendar uma avaliação para clareamento.'

const LINKS = [
  { href: '#clareamento', rotulo: 'Antes e depois' },
  { href: '#equipe', rotulo: 'Quem atende' },
  { href: '#visite', rotulo: 'Onde estamos' },
  { href: url('implante/'), rotulo: 'Implante' },
]

export default function PaginaClareamento() {
  useSmoothScroll()
  useReveal()
  return (
    <>
      <a className="botao pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho links={LINKS} mensagem={MENSAGEM} inicio={url('')} />
      <main id="conteudo">
        <Abertura
          linhas={['Clareamento dental', 'em Taguatinga Norte']}
          apoio="Com o Dr. Thiago Santana e o Dr. Dennys Matheus. Arraste a linha logo abaixo para comparar antes e depois."
          mensagem={MENSAGEM}
          secundario={{ href: '#clareamento', rotulo: 'Comparar antes e depois' }}
        />
        <Clareamento mensagem={MENSAGEM} />
        <Equipe soDentistas titulo="Quem faz o clareamento" />
        <Visite />
        <Agende mensagem={MENSAGEM} />
      </main>
    </>
  )
}
