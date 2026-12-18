import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './site/fontes'
import './styles/global.css'
import PaginaArea from './paginas/PaginaArea'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaginaArea id="odontologia" />
  </StrictMode>,
)
