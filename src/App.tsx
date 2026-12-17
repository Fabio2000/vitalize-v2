import { useSmoothScroll, useReveal } from './lib/scroll'
import Cabecalho from './components/Cabecalho'
import Abertura from './components/Abertura'
import Sobre from './components/Sobre'
import Clareamento from './components/Clareamento'
import Implante from './components/Implante'
import Tratamentos from './components/Tratamentos'
import Equipe from './components/Equipe'
import Visite from './components/Visite'
import Agende from './components/Agende'

export default function App() {
  useSmoothScroll()
  useReveal()
  return (
    <>
      <a className="botao pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo">
        <Abertura />
        <Sobre />
        <Clareamento />
        <Implante />
        <Tratamentos />
        <Equipe />
        <Visite />
        <Agende />
      </main>
    </>
  )
}
