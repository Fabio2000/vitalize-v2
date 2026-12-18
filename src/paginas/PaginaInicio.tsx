import Moldura from '../site/Moldura'
import Fachada from '../site/Fachada'
import { AberturaInicio, Areas, Equipe, Experimente, Roteiro } from '../site/Secoes'

export default function PaginaInicio() {
  return (
    <Moldura atual="inicio">
      <AberturaInicio />
      <Fachada />
      <Areas />
      <Roteiro />
      <Experimente />
      <Equipe />
    </Moldura>
  )
}
