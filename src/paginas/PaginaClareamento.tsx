import Moldura from '../site/Moldura'
import Tons from '../site/Tons'
import { AberturaArea, Equipe } from '../site/Secoes'
import { url } from '../lib/base'

const MENSAGEM = 'Olá! Vi o site e quero agendar uma avaliação para clareamento.'

/** Página de destino dos anúncios de clareamento. */
export default function PaginaClareamento() {
  return (
    <Moldura atual="odontologia" mensagem={MENSAGEM}>
      <AberturaArea
        id="odontologia"
        titulo="Clareamento dental"
        apoio="Na avaliação, o dentista confere a saúde dos dentes e da gengiva e indica o tipo de clareamento para o seu caso."
        foto={url('media/servicos/proc-03.webp')}
        mensagem={MENSAGEM}
      />
      <Tons />
      <Equipe areas={['odontologia']} titulo="Quem faz o clareamento" />
    </Moldura>
  )
}
