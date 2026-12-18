import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './site/fontes'
import './styles/global.css'
import PaginaInicio from './paginas/PaginaInicio'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaginaInicio />
  </StrictMode>,
)
