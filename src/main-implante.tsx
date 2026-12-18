import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './site/fontes'
import './styles/global.css'
import PaginaImplante from './paginas/PaginaImplante'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaginaImplante />
  </StrictMode>,
)
