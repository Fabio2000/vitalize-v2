import { useSmoothScroll, useReveal } from '../lib/scroll'
import Cabecalho from '../components/Cabecalho'
import Abertura from '../components/Abertura'
import Implante from '../components/Implante'
import Equipe from '../components/Equipe'
import Visite from '../components/Visite'
import Agende from '../components/Agende'
import { url } from '../lib/base'

const MENSAGEM = 'Olá! Vi o site e quero agendar uma avaliação para implante.'

const LINKS = [
  { href: '#implante', rotulo: 'Como é feito' },
  { href: '#equipe', rotulo: 'Quem atende' },
  { href: '#visite', rotulo: 'Onde estamos' },
  { href: url('clareamento/'), rotulo: 'Clareamento' },
]

export default function PaginaImplante() {
  useSmoothScroll()
  useReveal()
  return (
    <>
      <a className="botao pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho links={LINKS} mensagem={MENSAGEM} inicio={url('')} />
      <main id="conteudo">
        <Abertura
          linhas={['Implante dentário', 'em Taguatinga Norte']}
          apoio="Com o Dr. Thiago Santana e o Dr. Dennys Matheus. Role para ver, passo a passo, como o implante substitui o dente."
          foto={{
            src: url('media/implante/implante-final.jpg'),
            alt: 'Ilustração de um implante com pilar e coroa de cerâmica no osso',
            largura: 1280,
            altura: 716,
            posicao: '40% 50%',
          }}
          mensagem={MENSAGEM}
          secundario={{ href: '#implante', rotulo: 'Ver como é feito' }}
        />
        <Implante mensagem={MENSAGEM} pular="#equipe" />
        <Equipe soDentistas titulo="Quem faz o implante" />
        <Visite />
        <Agende mensagem={MENSAGEM} />
      </main>
    </>
  )
}
