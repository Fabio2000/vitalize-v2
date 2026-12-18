import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './site/fontes'
import './styles/global.css'
import PaginaClareamento from './paginas/PaginaClareamento'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaginaClareamento />
  </StrictMode>,
)
