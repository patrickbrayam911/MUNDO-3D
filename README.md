# Mundo 3D — página com voo de câmera no scroll

![Rolagem da página: a câmera voa por cinco ilhas em miniatura, do bairro de pequenos negócios até o celular com o site pronto](docs/screenshots/scroll.gif)

Demonstração de página 3D, feita como projeto de portfólio.
O conceito: **rolar a página é pilotar uma câmera** que voa, sem cortes, por cinco ilhas em miniatura à noite.
Elas contam a jornada de um site: o bairro de pequenos negócios, a oficina onde o site é feito, a vitrine de nichos,
o cliente que chama no WhatsApp e, por fim, o celular com o site no ar e o botão de contato.

**Ver online:** https://patrickbrayam911.github.io/MUNDO-3D/

| Oficina | Vitrine |
|---|---|
| ![Oficina de criação de sites, com robôs e um guindaste amarelo](docs/screenshots/oficina.jpg) | ![Rua de lojas com uma tela flutuante sobre cada uma](docs/screenshots/vitrine.jpg) |
| **Cliente** | **CTA final** |
| ![Praça com pessoas chamando no WhatsApp](docs/screenshots/cliente.jpg) | ![Celular gigante com o site pronto e o botão "Quero um site assim"](docs/screenshots/final.jpg) |

![Versão para celular, com as ilhas empilhadas e vídeos próprios em 9:16](docs/screenshots/mobile.jpg)

## Destaques

- **Um panorama, cinco cenas.** As cinco ilhas foram montadas num panorama único e cada cena é um recorte dele, com
  a ilha vizinha já aparecendo na borda. Sem isso, o modelo de vídeo transformava uma ilha na outra. Com isso, a
  transição vira um deslize de câmera de verdade. Veja o `prompts.md`.
- **Vídeo controlado pelo scroll, sem WebGL.** As quatro transições são vídeos que começam e terminam exatamente nas
  imagens das cenas. A rolagem só controla o `currentTime`, para a frente e para trás.
- **Celular com filme próprio.** No celular as ilhas ficam empilhadas e a câmera desce, com vídeos gerados em
  **9:16 retrato**. Não é um recorte da versão do computador.
- **Leve de decodificar.** Vídeos com quadro-chave frequente (GOP 8 no computador, 4 no celular), carregados como
  blob, então cada salto da rolagem decodifica poucos quadros e funciona em qualquer hospedagem estática.
- **Acessível**: com a opção do sistema "reduzir movimento", a página não carrega os vídeos e mostra só as imagens.
  Tem `h1`, link para pular o voo e tags Open Graph para o link aparecer com imagem quando é compartilhado.

## Números

| | Vídeos | Imagens | Erros de console | Rolagem horizontal |
|---|---|---|---|---|
| Computador (1440×900) | 10,1 MB (4 × 1280×720) | 0,6 MB | 0 | 0 |
| Celular (390×844) | 10,8 MB (4 × 720×1280) | 0,7 MB | 0 | 0 |

Medido com `npm run qa` (Chrome via Playwright): os 4 vídeos ficam totalmente buscáveis (5,04 s) e as emendas entre
imagem e vídeo foram conferidas por captura antes e depois de cada troca.

## Stack

- React + Vite, com o motor `scrub-engine.js` da skill [scroll-world](https://github.com/oso95/scroll-world) (MIT)
- Imagens das cenas com GPT Image 2 e transições com Kling 3.0 (Higgsfield), todas com o mesmo preâmbulo de estilo
- Python (Pillow) para o panorama · ffmpeg para codificar os vídeos
- QA com Playwright (`tools/qa.mjs`) · GitHub Actions → GitHub Pages

## Rodando localmente

```bash
npm ci
npm run dev                      # http://127.0.0.1:5173/MUNDO-3D/
npm run build && npm run preview # http://127.0.0.1:4173/MUNDO-3D/
npm run qa -- desktop            # QA na prévia: desktop | mobile   [pasta_saida] [url]
```

## Estrutura

```
src/
├─ App.jsx                 # cenas, textos, cores e a seção "Como foi feito"
├─ components/ScrollWorld.jsx
├─ lib/scrub-engine.js     # motor de scroll (blob, seek, transições, texto, celular)
└─ styles.css
public/mundo/              # imagens .webp das cenas e vid/*.mp4 (16:9 e -m.mp4 em 9:16)
tools/                     # panorama, geração no Higgsfield, codificação e QA
docs/screenshots/          # imagens deste README
prompts.md                 # roteiro de geração: todos os prompts e parâmetros, em ordem
Handoff.md                 # estado do projeto, decisões e histórico
```

## Créditos

Projeto de portfólio por **Patrick Borges**. Imagens e vídeos gerados com IA. O motor de rolagem é da skill
[scroll-world](https://github.com/oso95/scroll-world), licença MIT (`LICENSE.scroll-world.txt`), com ajustes
descritos no `Handoff.md`.
