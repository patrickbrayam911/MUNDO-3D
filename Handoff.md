# Handoff — Mundo 3D

## Estado (12/12/2026)

Peça de portfólio pronta: demonstração de página 3D com voo de câmera no scroll, publicada pelo GitHub Pages em
https://patrickbrayam911.github.io/MUNDO-3D/ (deploy automático a cada push na `main`, `.github/workflows/pages.yml`).

## Histórico

1. A página nasceu como a nova página de vendas do Patrick, no repositório `patrick-borges` (branch
   `pagina-mundo-3d`, nunca publicada na `main`).
2. No mesmo dia, ele decidiu que ela vira peça de portfólio e que o site principal dele será refeito à parte.
   Ela veio para este repositório; o branch `pagina-mundo-3d` do `patrick-borges` é removido depois da publicação aqui.
3. Mudanças na conversão para portfólio:
   - saíram os preços, os pacotes, as dúvidas e a lista de projetos;
   - a última cena virou "Quer um site assim?", com o botão "Quero um site assim" para o WhatsApp;
   - entrou a seção "Como foi feito";
   - nova imagem de compartilhamento, sem preço;
   - o caminho base `/MUNDO-3D/` foi configurado para o GitHub Pages.

## Decisões

- **Visual:** neon noturno, ilhas isométricas de massinha. Avaliamos uma versão "sóbria" (cores apagadas por CSS), mas
  ela só esmaece o desenho (o foguete e as estrelas continuam). Para portfólio, o estilo lúdico ficou como está.
- **Fonte dos títulos:** Clash Display (Fontshare, licença ITF Free Font, uso comercial livre). Texto em
  Plus Jakarta Sans e detalhes em JetBrains Mono.
- **Favicon:** um "p" cuja barriga é um pino de mapa (`public/favicon.svg`, com PNGs de reserva).
- **Sem** contador "01 / 05", pontos laterais nem "role para voar" (escondidos no `styles.css`).
- **Destaque no título:** o motor escapa o HTML dos títulos. O campo `highlight` de cada cena é aplicado pelo
  `ScrollWorld.jsx` com nós de texto e um `<span class="hl">`, sem `innerHTML`.
- **Contato:** só WhatsApp (`wa.me/554187246128`), sempre em nova aba com `rel="noopener noreferrer"`.

## Alterações no motor copiado (`src/lib/scrub-engine.js`)

- Cenas sem vídeo próprio "respiram" (escala 1 → 1,035 → 1) em vez do zoom de 17%, para casar quadro a quadro com
  as transições.
- Exportação como módulo ES.

## Geração (detalhes em `prompts.md`)

- 5 imagens GPT Image 2 + 8 transições Kling 3.0 (`std`, 5 s), mais 2 tentativas perdidas com metamorfose:
  110 créditos do Higgsfield.
- Lição: com uma ilha sozinha no centro do quadro inicial e do final, a Kling faz metamorfose. Recortar todas as cenas
  do MESMO panorama, com a vizinha aparecendo na borda, resolve.
- Os originais pagos (imagens 2k, vídeos brutos, panorama) ficam fora do repositório, na pasta local
  `ferramentas/pagina-scroll-world/` do Patrick.

## Verificações

`npm run qa -- desktop` e `npm run qa -- mobile` na prévia de produção (`npm run build && npm run preview`):

- 4 vídeos como blob, totalmente buscáveis (5,04 s); no celular, os de 720×1280;
- nenhum erro de console, nenhuma requisição falhando e nenhuma rolagem horizontal;
- nenhum preço na página;
- 3 links de WhatsApp, todos em nova aba.

No celular, a linha acima do título do início ("Patrick Borges · desenvolvimento web") cabe numa linha só em 360, 375, 390 e 414 px.
