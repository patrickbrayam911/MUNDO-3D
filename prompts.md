# Roteiro de geração

Todos os prompts e parâmetros usados para gerar o mundo, na ordem em que foram rodados.
Gerado com o Higgsfield CLI (`higgsfield generate create`), plano Starter.

## 1. Imagens das cenas (GPT Image 2)

Parâmetros: `gpt_image_2`, 16:9, resolução 2k, qualidade high (2688×1520), 7 créditos por imagem.
Script: `tools/gen_still.sh`.

Todas as cenas começam com o mesmo preâmbulo de estilo, para o mundo ficar coerente:

```text
Isometric low-poly 3D miniature diorama at night, floating as a small rounded island in the center of a plain solid #07070b near-black background, nothing else in the background. Soft matte clay 3D render, rounded toy-model shapes, warm amber light glowing from windows and lamps, small neon accents in electric cyan and soft violet, moody rim light, slightly wet reflective ground on the island, tilt-shift miniature look. Cohesive color palette of near-black #07070b, deep navy #10101c, electric cyan #00d4ff, soft violet #c084fc, warm amber #ffb547 and pale lavender white #eef0ff. Highly detailed, the whole island fully visible and centered with generous empty dark space around it, absolutely no text, no letters, no numbers, no logos.
```

### Bairro (início)

```text
Subject: a cozy neighborhood block of small local businesses around a tiny plaza: a barbershop with a striped barber pole, a small burger joint with an awning, a pet shop with a paw-shaped neon icon, and a beauty studio with a flower-shaped neon icon. Above the plaza floats a large glowing cyan map-pin icon. Tiny people stroll along the sidewalks holding softly glowing smartphones. String lights over the plaza, a couple of little trees and benches.
```

### Oficina (como funciona)

```text
Subject: a tiny web design workshop with an open roof so we see inside: a developer desk with two glowing monitors showing abstract code lines and colorful website wireframes made of blocks, a small chair and a coffee mug; on a workbench, friendly little robots and a tiny yellow crane assemble giant website building blocks (a header bar, an image card, a rounded button) like construction pieces; a small conveyor belt carries finished page blocks out the side door. Cables, a desk lamp and a potted plant.
```

### Vitrine

```text
Subject: a short showroom street of six miniature shopfronts, each a different small business, each with a small glowing website card made of abstract colorful blocks hovering above it: a barbershop, a burger restaurant, a law office with stone columns, a beauty studio, a house with solar panels on the roof, and a little car showroom with a shiny car in the window. Warm street lamps along the sidewalk.
```

### Cliente (resultado)

```text
Subject: a small town square at night where tiny people hold glowing smartphones; thin glowing cyan light trails flow from each phone across the ground and converge at the open front door of a cozy little shop with warm light inside, where a smiling shopkeeper waits behind the counter. Above the shop floats a big rounded green chat-bubble icon with no letters, plus a few small glowing star and heart icons.
```

### Final (contato)

```text
Subject: a small round platform island with an oversized smartphone standing upright on it like a monument, its screen glowing with an abstract colorful website layout and a big green rounded button; around the phone orbit a tiny rocket with a cyan flame, a green chat bubble, a small shopping bag and a few golden stars. Little people at the base of the phone look up at it.
```

## 2. Panorama único (o segredo das transições)

Na primeira tentativa, cada transição ia de uma ilha sozinha no centro do quadro até a próxima, também sozinha.
O modelo de vídeo fez metamorfose: uma ilha virava a outra. Mudar o prompt para "câmera desliza para a direita"
não resolveu (15 créditos perdidos em 2 tentativas).

A solução foi o `tools/panorama.py`: ele recorta cada ilha do fundo, monta as 5 num panorama único e recorta
uma cena por ilha, de modo que a ilha vizinha já aparece na borda do quadro. Com a geografia coerente, a transição
vira um deslize de câmera de verdade.

- Computador: ilhas lado a lado, quadros 2688×1512, a câmera desliza para a direita.
- Celular: ilhas empilhadas, quadros 1080×1920, a câmera desce.

```bash
python -I tools/panorama.py <pasta> bairro oficina vitrine cliente final
```

## 3. Transições (Kling 3.0)

Parâmetros: `kling3_0`, modo `std` (o `pro` exige plano Pro ou Ultimate), 5 s, sem som,
imagem inicial = cena atual e imagem final = próxima cena. 7,5 créditos por vídeo.
Script: `tools/gen_conn.sh`. No máximo 4 gerações ao mesmo tempo no plano Starter.

### Computador (16:9, a câmera desliza para a direita)

**Transição 1** (bairro → oficina)

```text
Single continuous camera move, no cuts, no morphing. One connected miniature world of floating islands in the dark night sky. The camera glides smoothly to the right, from the neighborhood island of small shops around a little plaza toward the web design workshop island with the little robots and the yellow crane, which is already peeking in at the right edge of the frame. The neighborhood island of small shops around a little plaza slides out to the left as the camera travels, and the web design workshop island with the little robots and the yellow crane glides into place and settles exactly as in the final image. Gentle parallax; every island keeps its exact shape, nothing transforms. Isometric low-poly miniature at night, soft matte clay render, warm amber window lights, electric cyan and soft violet neon accents, tilt-shift look, plain near-black background. Smooth graceful slow motion. No text, no captions.
```

**Transição 2** (oficina → vitrine)

```text
Single continuous camera move, no cuts, no morphing. One connected miniature world of floating islands in the dark night sky. The camera glides smoothly to the right, from the web design workshop island with the little robots and the yellow crane toward the showroom street island with glowing website cards above six shopfronts, which is already peeking in at the right edge of the frame. The web design workshop island with the little robots and the yellow crane slides out to the left as the camera travels, and the showroom street island with glowing website cards above six shopfronts glides into place and settles exactly as in the final image. Gentle parallax; every island keeps its exact shape, nothing transforms. Isometric low-poly miniature at night, soft matte clay render, warm amber window lights, electric cyan and soft violet neon accents, tilt-shift look, plain near-black background. Smooth graceful slow motion. No text, no captions.
```

**Transição 3** (vitrine → cliente)

```text
Single continuous camera move, no cuts, no morphing. One connected miniature world of floating islands in the dark night sky. The camera glides smoothly to the right, from the showroom street island with glowing website cards above six shopfronts toward the town square island where glowing light trails lead to the little shop, which is already peeking in at the right edge of the frame. The showroom street island with glowing website cards above six shopfronts slides out to the left as the camera travels, and the town square island where glowing light trails lead to the little shop glides into place and settles exactly as in the final image. Gentle parallax; every island keeps its exact shape, nothing transforms. Isometric low-poly miniature at night, soft matte clay render, warm amber window lights, electric cyan and soft violet neon accents, tilt-shift look, plain near-black background. Smooth graceful slow motion. No text, no captions.
```

**Transição 4** (cliente → final)

```text
Single continuous camera move, no cuts, no morphing. One connected miniature world of floating islands in the dark night sky. The camera glides smoothly to the right, from the town square island where glowing light trails lead to the little shop toward the island with the giant glowing smartphone monument, which is already peeking in at the right edge of the frame. The town square island where glowing light trails lead to the little shop slides out to the left as the camera travels, and the island with the giant glowing smartphone monument glides into place and settles exactly as in the final image. Gentle parallax; every island keeps its exact shape, nothing transforms. Isometric low-poly miniature at night, soft matte clay render, warm amber window lights, electric cyan and soft violet neon accents, tilt-shift look, plain near-black background. Smooth graceful slow motion. No text, no captions.
```

### Celular (9:16, a câmera desce)

**Transição 1** (bairro → oficina)

```text
Vertical portrait composition. Single continuous camera move, no cuts, no morphing. One connected miniature world of floating islands stacked in the dark night sky. The camera glides smoothly downward, from the neighborhood island of small shops around a little plaza toward the web design workshop island with the little robots and the yellow crane, which is already visible below it. The neighborhood island of small shops around a little plaza slides up and out of the top of the frame as the camera descends, and the web design workshop island with the little robots and the yellow crane rises into place and settles exactly as in the final image. Gentle parallax; every island keeps its exact shape, nothing transforms. Isometric low-poly miniature at night, soft matte clay render, warm amber window lights, electric cyan and soft violet neon accents, tilt-shift look, plain near-black background. Smooth graceful slow motion. No text, no captions.
```

**Transição 2** (oficina → vitrine)

```text
Vertical portrait composition. Single continuous camera move, no cuts, no morphing. One connected miniature world of floating islands stacked in the dark night sky. The camera glides smoothly downward, from the web design workshop island with the little robots and the yellow crane toward the showroom street island with glowing website cards above six shopfronts, which is already visible below it. The web design workshop island with the little robots and the yellow crane slides up and out of the top of the frame as the camera descends, and the showroom street island with glowing website cards above six shopfronts rises into place and settles exactly as in the final image. Gentle parallax; every island keeps its exact shape, nothing transforms. Isometric low-poly miniature at night, soft matte clay render, warm amber window lights, electric cyan and soft violet neon accents, tilt-shift look, plain near-black background. Smooth graceful slow motion. No text, no captions.
```

**Transição 3** (vitrine → cliente)

```text
Vertical portrait composition. Single continuous camera move, no cuts, no morphing. One connected miniature world of floating islands stacked in the dark night sky. The camera glides smoothly downward, from the showroom street island with glowing website cards above six shopfronts toward the town square island where glowing light trails lead to the little shop, which is already visible below it. The showroom street island with glowing website cards above six shopfronts slides up and out of the top of the frame as the camera descends, and the town square island where glowing light trails lead to the little shop rises into place and settles exactly as in the final image. Gentle parallax; every island keeps its exact shape, nothing transforms. Isometric low-poly miniature at night, soft matte clay render, warm amber window lights, electric cyan and soft violet neon accents, tilt-shift look, plain near-black background. Smooth graceful slow motion. No text, no captions.
```

**Transição 4** (cliente → final)

```text
Vertical portrait composition. Single continuous camera move, no cuts, no morphing. One connected miniature world of floating islands stacked in the dark night sky. The camera glides smoothly downward, from the town square island where glowing light trails lead to the little shop toward the island with the giant glowing smartphone monument, which is already visible below it. The town square island where glowing light trails lead to the little shop slides up and out of the top of the frame as the camera descends, and the island with the giant glowing smartphone monument rises into place and settles exactly as in the final image. Gentle parallax; every island keeps its exact shape, nothing transforms. Isometric low-poly miniature at night, soft matte clay render, warm amber window lights, electric cyan and soft violet neon accents, tilt-shift look, plain near-black background. Smooth graceful slow motion. No text, no captions.
```

## 4. Codificação para a página

`tools/encode.sh` deixa os vídeos prontos para a rolagem: sem áudio, nitidez leve, `faststart` e quadro-chave
frequente (GOP 8 no computador e 4 no celular), para cada salto da rolagem decodificar poucos quadros.
No celular o vídeo é reduzido para 720 px de largura.

## Custo total

5 imagens + 8 transições finais + 2 tentativas com metamorfose = **110 créditos** do Higgsfield.
