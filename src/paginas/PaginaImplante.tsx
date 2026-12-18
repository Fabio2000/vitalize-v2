import Moldura from '../site/Moldura'
import Implante from '../components/Implante'
import { AberturaArea, Equipe } from '../site/Secoes'
import { url } from '../lib/base'

const MENSAGEM = 'Olá! Vi o site e quero agendar uma avaliação para implante.'

/** Página de destino dos anúncios de implante. */
export default function PaginaImplante() {
  return (
    <Moldura atual="odontologia" mensagem={MENSAGEM}>
      <AberturaArea
        id="odontologia"
        titulo="Implante dentário"
        apoio="Role a página e veja, passo a passo, como o implante substitui o dente perdido. O planejamento é feito na avaliação."
        foto={url('media/servicos/proc-04.webp')}
        mensagem={MENSAGEM}
      />
      <Implante mensagem={MENSAGEM} pular="#equipe" />
      <Equipe areas={['odontologia']} titulo="Quem faz o implante" />
    </Moldura>
  )
}
