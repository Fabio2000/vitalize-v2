export const WHATSAPP = [
  { numero: '5561996356348', rotulo: '(61) 99635-6348' },
  { numero: '5561998667306', rotulo: '(61) 99866-7306' },
]

export const whatsappLink = (mensagem: string, i = 0) =>
  `https://wa.me/${WHATSAPP[i].numero}?text=${encodeURIComponent(mensagem)}`
