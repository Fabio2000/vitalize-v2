# Vitalize Consulta — V2

Site da clínica no visual do mini site aprovado pelo cliente (azul-marinho, creme e dourado; Cormorant Garamond e Archivo),
com uma página inicial que reúne as três áreas e uma página para cada uma.

> Prévia para aprovação. Não publicar no domínio oficial sem aprovação do Dennys.

## Rodar

```powershell
npm install
npm run dev
```

Build em `dist/`: `npm run build`. A cada push na `main`, o GitHub Actions publica a prévia no GitHub Pages.

## Páginas

| Endereço | O que tem |
|---|---|
| `/` | Logo oficial no centro, vídeo real da fachada com a rolagem, as três áreas, "O que você quer cuidar?" (monta a mensagem do WhatsApp), atalhos para as partes interativas e a equipe |
| `/odontologia/` | Dente 3D por camadas (esmalte, dentina, polpa, raiz), serviços, simulador de tons do clareamento, jornada do implante, dentistas |
| `/estetica/` | Animação do colágeno na pele com a rolagem, serviços, profissionais |
| `/medicina/` | Serviços e o médico |
| `/implante/` e `/clareamento/` | Páginas de destino dos anúncios |

Cada página tem o seu `index.html` e o seu `src/main-*.tsx`; todas usam `src/paginas/` e as seções de `src/site/`.

## Onde mexer

| Caminho | O quê |
|---|---|
| `src/lib/dados.ts` | Textos das áreas, serviços, itens do roteiro, profissionais, endereço e redes |
| `src/lib/contato.ts` | WhatsApp da clínica, (61) 99635-6348 — o único número público |
| `src/styles/global.css` | Cores, tipos, espaços e movimento |
| `src/site/site.css` | Estilo das seções |
| `src/site/Fachada.tsx` | Vídeo da fachada (74 quadros em `public/media/fachada`) |
| `src/site/Pele.tsx` | Colágeno na pele (120 quadros em `public/media/pele`, vídeo gerado no Gemini) |
| `src/site/dente/cena.ts` | Dente 3D feito em código com three.js, carregado só quando a seção se aproxima |
| `src/site/Tons.tsx` | Um sorriso com controle de tom, sem "antes e depois" |
| `src/components/Implante.tsx` | Jornada do implante (161 quadros em `public/media/implante/frames`) |
| `src/lib/quadros.ts` | Sequência de quadros controlada pela rolagem (fachada e pele) |

## Trocar um vídeo de rolagem

```powershell
ffmpeg -i fachada.mp4 -vf "fps=12,scale=540:-2" -c:v libwebp -quality 68 public/media/fachada/f%03d.webp
```

Se o número de quadros mudar, ajuste `TOTAL` no componente.

## Regras do cliente

Nome completo Vitalize Consulta; a terceira área aparece como Medicina; logo oficial completa e centralizada no início;
sem preços, sem promessa de resultado, sem antes/depois e sem destaque para lentes; só o WhatsApp da clínica.

## Privacidade

O site não usa cookies, rastreadores nem fontes de terceiros (as fontes são servidas pelo próprio site), por isso não precisa de aviso de cookies.
Se forem adicionados Google Analytics, Meta Pixel ou Google Ads, inclua um aviso de consentimento (LGPD) antes de ativá-los.
