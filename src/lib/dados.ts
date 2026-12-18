import { url } from './base'

/** Conteúdo do site, conforme o site oficial e o mini site aprovado pelo cliente. */

export type AreaId = 'odontologia' | 'estetica' | 'medicina'

export type Profissional = {
  nome: string
  cargo: string
  detalhe: string
  foto: string
  area: AreaId
}

export type Servico = {
  nome: string
  texto: string
  foto?: string
  /** trecho usado na mensagem do WhatsApp: "quero agendar uma avaliação de ..." */
  assunto: string
}

export type Area = {
  id: AreaId
  nome: string
  /** como aparece na pílula e no roteiro */
  rotulo: string
  pagina: string
  resumo: string
  /** assunto da mensagem padrão do WhatsApp nesta área */
  assunto: string
  apoio: string
  foto: string
  servicos: Servico[]
  roteiro: string[]
}

export const PROFISSIONAIS: Profissional[] = [
  {
    nome: 'Dr. Thiago Santana',
    cargo: 'Cirurgião-dentista',
    detalhe: 'Atende com o Dr. Dennys em todos os cuidados odontológicos, da prevenção à reabilitação do sorriso.',
    foto: url('media/equipe/thiago-santana.webp'),
    area: 'odontologia',
  },
  {
    nome: 'Dr. Dennys Matheus',
    cargo: 'Cirurgião-dentista',
    detalhe: 'Responsável, com o Dr. Thiago, pela avaliação, pelo planejamento e pelos tratamentos odontológicos.',
    foto: url('media/equipe/dennys-matheus.webp'),
    area: 'odontologia',
  },
  {
    nome: 'Dra. Amanda O. Queiroz Putencio',
    cargo: 'Enfermagem estética · COREN 1008236',
    detalhe: 'Procedimentos injetáveis, suplementação e saúde capilar.',
    foto: url('media/equipe/amanda-putencio.webp'),
    area: 'estetica',
  },
  {
    nome: 'Dra. Gleiciane Morais',
    cargo: 'Estética facial e corporal',
    detalhe: 'Protocolos faciais e corporais para a qualidade da pele.',
    foto: url('media/equipe/gleiciane-morais.webp'),
    area: 'estetica',
  },
  {
    nome: 'Dr. André Teixeira',
    cargo: 'Médico · saúde e performance',
    detalhe: 'Avaliação médica, acompanhamento metabólico e bioimpedância.',
    foto: url('media/equipe/andre-teixeira.webp'),
    area: 'medicina',
  },
]

const foto = (nome: string) => url(`media/servicos/${nome}.webp`)

export const AREAS: Area[] = [
  {
    id: 'odontologia',
    nome: 'Odontologia',
    rotulo: 'Odontologia',
    pagina: url('odontologia/'),
    assunto: 'odontologia',
    resumo: 'Da limpeza ao implante, com planejamento feito para o seu sorriso.',
    apoio: 'Avaliação, prevenção, clareamento, implantes e aparelho. Antes de qualquer tratamento, você entende o que vai ser feito e por quê.',
    foto: foto('proc-01'),
    servicos: [
      { nome: 'Avaliação e prevenção', texto: 'Consulta completa, limpeza e manutenção para manter o sorriso em dia.', foto: foto('proc-02'), assunto: 'avaliação odontológica' },
      { nome: 'Implantes e próteses', texto: 'Reabilitação para voltar a mastigar e sorrir com segurança.', foto: foto('proc-04'), assunto: 'implante ou prótese' },
      { nome: 'Estética dental', texto: 'Clareamento e facetas pensados para um sorriso natural, que combine com o seu rosto.', foto: foto('proc-03'), assunto: 'estética dental' },
      { nome: 'Aparelho ortodôntico', texto: 'Alinhamento dos dentes e da mordida, com acompanhamento a cada etapa.', foto: foto('proc-05'), assunto: 'aparelho ortodôntico' },
      { nome: 'Canal, restauração e siso', texto: 'Tratamentos para aliviar a dor e recuperar o dente sempre que for possível.', foto: foto('proc-01'), assunto: 'tratamento de canal, restauração ou extração' },
    ],
    roteiro: ['Clareamento', 'Implante', 'Prótese', 'Limpeza', 'Restauração', 'Facetas', 'Aparelho ortodôntico', 'Tratamento de canal', 'Extração / siso'],
  },
  {
    id: 'estetica',
    nome: 'Estética',
    rotulo: 'Estética avançada',
    pagina: url('estetica/'),
    assunto: 'estética',
    resumo: 'Pele, rosto, corpo e cabelo, com indicação e naturalidade.',
    apoio: 'Harmonização, bioestimuladores, tecnologias para a pele e saúde capilar. Cada protocolo começa por uma avaliação.',
    foto: foto('proc-08'),
    servicos: [
      { nome: 'Harmonização facial', texto: 'Procedimentos injetáveis com indicação e naturalidade, após avaliação.', foto: foto('proc-06'), assunto: 'harmonização facial' },
      { nome: 'Bioestimuladores de colágeno', texto: 'Estímulo do colágeno do próprio corpo para firmeza e qualidade da pele.', foto: foto('proc-08'), assunto: 'bioestimuladores de colágeno' },
      { nome: 'Dermatologia estética', texto: 'Cuidado com a pele e tecnologias para cada fase dela.', foto: foto('proc-07'), assunto: 'dermatologia estética' },
      { nome: 'Harmonização corporal', texto: 'Protocolos corporais para contorno e bem-estar, após avaliação.', foto: foto('proc-09'), assunto: 'harmonização corporal' },
      { nome: 'Tricologia e saúde capilar', texto: 'Avaliação do couro cabeludo e protocolos para a saúde dos fios.', foto: foto('proc-10'), assunto: 'tricologia' },
    ],
    roteiro: ['Botox', 'Preenchimento labial', 'Harmonização facial', 'Harmonização corporal', 'Skinbooster', 'Peeling', 'Bioestimulador de colágeno', 'Microagulhamento', 'Laser CO2', 'Fios de PDO', 'Limpeza de pele', 'Tricologia / capilar'],
  },
  {
    id: 'medicina',
    nome: 'Medicina',
    rotulo: 'Medicina',
    pagina: url('medicina/'),
    assunto: 'acompanhamento médico',
    resumo: 'Acompanhamento médico para emagrecimento, metabolismo e hormônios.',
    apoio: 'Consulta, exames e bioimpedância para entender o seu corpo e montar um acompanhamento com segurança.',
    foto: foto('emagrecimento'),
    servicos: [
      { nome: 'Emagrecimento', texto: 'Acompanhamento médico para emagrecer com segurança, sem fórmulas prontas.', foto: foto('emagrecimento'), assunto: 'emagrecimento' },
      { nome: 'Metabolismo e hormônios', texto: 'Avaliação endocrinológica, reposição hormonal quando indicada e bioimpedância.', assunto: 'reposição hormonal e acompanhamento metabólico' },
      { nome: 'Soroterapia e suplementação', texto: 'Suplementação injetável com indicação médica.', foto: foto('soroterapia'), assunto: 'soroterapia e suplementação' },
    ],
    roteiro: ['Emagrecimento', 'Endocrinologia', 'Acompanhamento metabólico', 'Reposição hormonal', 'Bioimpedância', 'Suplementação injetável', 'Soroterapia'],
  },
]

export const area = (id: AreaId) => AREAS.find((a) => a.id === id)!

export const CLINICA = {
  nome: 'Vitalize Consulta',
  endereco: 'St. A Norte QNA 54, Taguatinga',
  cidade: 'Brasília-DF · CEP 72110-540',
  mapa: 'https://www.google.com/maps/place/Vitalize+Consulta/@-15.8174323,-48.0623732,17z/data=!4m8!3m7!1s0x935a3388b77bd961:0x1f469b7f9b3e57ae!8m2!3d-15.8174323!4d-48.0623732!9m1!1b1!16s%2Fg%2F11myv5h0js',
  avaliacao: { nota: '5,0', total: 83 },
  redes: [
    { nome: 'Instagram', href: 'https://www.instagram.com/vitalizeconsulta' },
    { nome: 'TikTok', href: 'https://www.tiktok.com/@vitalizeconsulta' },
    { nome: 'YouTube', href: 'https://www.youtube.com/@Vitalizeconsulta' },
    { nome: 'Facebook', href: 'https://www.facebook.com/vitalizeconsulta' },
  ],
}

export const mensagemServico = (assunto: string) =>
  `Olá! Vim pelo site e quero agendar uma avaliação de ${assunto} na Vitalize Consulta.`
