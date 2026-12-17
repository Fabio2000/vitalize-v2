import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/font.css'
import './styles/global.css'
import PaginaClareamento from './paginas/PaginaClareamento'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaginaClareamento />
  </StrictMode>,
)
