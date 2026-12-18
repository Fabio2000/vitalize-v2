import Moldura from '../site/Moldura'
import Dente from '../site/Dente'
import Pele from '../site/Pele'
import Tons from '../site/Tons'
import Implante from '../components/Implante'
import { AberturaArea, Equipe, Roteiro, Servicos } from '../site/Secoes'
import { area, mensagemServico, type AreaId } from '../lib/dados'

const TITULO_EQUIPE: Record<AreaId, string> = {
  odontologia: 'Os dentistas',
  estetica: 'Quem cuida da estética',
  medicina: 'O médico',
}

export default function PaginaArea({ id }: { id: AreaId }) {
  return (
    <Moldura atual={id} mensagem={mensagemServico(area(id).assunto)}>
      <AberturaArea id={id} />
      {id === 'odontologia' && <Dente />}
      {id === 'estetica' && <Pele />}
      <Servicos id={id} />
      {id === 'odontologia' && (
        <>
          <Tons />
          <Implante mensagem={mensagemServico('implante')} pular="#equipe" />
        </>
      )}
      <Equipe areas={[id]} titulo={TITULO_EQUIPE[id]} />
      <Roteiro areas={[id]} />
    </Moldura>
  )
}
