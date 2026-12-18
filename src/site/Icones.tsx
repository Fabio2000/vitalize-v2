/* Ícones de uma cor, em traço, herdando a cor do texto. */
type P = { className?: string }
const base = { width: 20, height: 20, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false } as const

export const IconeWhatsapp = ({ className }: P) => (
  <svg {...base} className={className} fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z" />
  </svg>
)

const Traco = ({ className, d }: P & { d: string }) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

export const IconeSeta = (p: P) => <Traco {...p} d="M5 12h14M13 6l6 6-6 6" />
export const IconeCheck = (p: P) => <Traco {...p} d="m5 12.5 4.5 4.5L19 7.5" />
export const IconeMais = (p: P) => <Traco {...p} d="M12 5v14M5 12h14" />
export const IconeTelefone = (p: P) => (
  <Traco {...p} d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
)
export const IconeMapa = (p: P) => <Traco {...p} d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
export const IconeMenu = (p: P) => <Traco {...p} d="M4 7h16M4 12h16M4 17h16" />
export const IconeFechar = (p: P) => <Traco {...p} d="M6 6l12 12M18 6 6 18" />

export const IconeEstrela = ({ className }: P) => (
  <svg {...base} className={className} fill="currentColor">
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
  </svg>
)

export const IconeRede = ({ nome, className }: P & { nome: string }) => {
  if (nome === 'Instagram')
    return (
      <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth={1.6}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </svg>
    )
  if (nome === 'TikTok') return <Traco className={className} d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.6 2.2 4.3 5 4.5" />
  if (nome === 'YouTube')
    return (
      <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round">
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="m10 9.5 5 2.5-5 2.5Z" fill="currentColor" />
      </svg>
    )
  return <Traco className={className} d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" />
}
