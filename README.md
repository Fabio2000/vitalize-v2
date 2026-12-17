# Vitalize Consulta — V2

Site novo da clínica, com scroll interativo: simulador de clareamento e jornada 3D do implante.

## Rodar

```powershell
npm install
npm run dev
```

Build de produção em `dist/`: `npm run build` (hospedagem estática, ex.: Cloudflare Pages; regras de cache em `public/_headers`).

## Estrutura

| Caminho | O quê |
|---|---|
| `src/components/` | Seções em ordem: Cabecalho, Abertura, Sobre, Clareamento, Implante, Tratamentos, Equipe, Visite, Agende |
| `src/styles/global.css` + `font.css` | Sistema visual: Public Sans (licença em `public/media/fonts/PublicSans-OFL.txt`), tinta/papel/ouro, 6 tamanhos de texto, espaço em escala de 8 |
| `src/components/Clareamento.tsx` | Comparador antes/depois: `dentes-amarelos.jpg` ↔ `dentes-brancos.jpg`, linha arrastável e por teclado |
| `scripts/gerar_clareamento.py` | Gera as duas versões a partir de `sorriso.jpg` + `mascara-dentes.png` (cor em Lab, mantém a textura) |
| `src/components/Implante.tsx` + `implante/` | Seção "pinada" de 650vh; o scroll controla uma sequência de quadros (baixa 81 dos 161, um sim um não) (`implante/sequencia.ts`, `implante/etapas.ts`) |
| `public/media/implante/frames/1280` e `/640` | Quadros WebP (desktop ~9 MB / celular ~4 MB, carregados aos poucos) |
| `docs/implante-ia.mp4` | Vídeo original do implante (gerado com IA: GPT Image 2.5 + Kling 3.0, via Higgsfield) |
| `blender/` | Primeira versão em 3D procedural (substituída pelo vídeo; mantida só como histórico) |
| `docs/levantamento-requisitos.md` | Levantamento de requisitos |

## Trocar o vídeo do implante

Gere os quadros a partir de um novo vídeo (mesmo número de quadros, ou ajuste `TOTAL_QUADROS`):

```powershell
ffmpeg -i video.mp4 -vf "fps=8,scale=1280:-2" -c:v libwebp -quality 64 public/media/implante/frames/1280/f%03d.webp
ffmpeg -i video.mp4 -vf "fps=8,scale=640:-2" -c:v libwebp -quality 62 public/media/implante/frames/640/f%03d.webp
```

Os limites de cada etapa ficam em `src/components/implante/etapas.ts`.

## Trocar a foto do clareamento

A foto atual foi gerada com IA (sem direito de imagem de paciente). Para usar outra: troque `sorriso.jpg`,
crie `mascara-dentes.png` do mesmo tamanho (dentes em branco, resto em preto) e rode `python scripts/gerar_clareamento.py`.

## Design anterior

O código do layout anterior (antes do redesign inspirado na Avatr Vision) está em `docs/design-anterior/src`.

## Páginas

| Endereço | Arquivo | Para quê |
|---|---|---|
| `/` | `index.html` → `src/main.tsx` → `App.tsx` | Site completo |
| `/implante/` | `implante/index.html` → `src/main-implante.tsx` → `src/paginas/PaginaImplante.tsx` | Destino dos anúncios de implante |
| `/clareamento/` | `clareamento/index.html` → `src/main-clareamento.tsx` → `src/paginas/PaginaClareamento.tsx` | Destino dos anúncios de clareamento |

As páginas reaproveitam as seções de `src/components/` com textos, foto e mensagem de WhatsApp próprios (props). O `vite.config.ts` gera as três no build. O plano de anúncios está em `docs/funil-google-ads.md`.
