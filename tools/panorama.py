"""Monta o "mundo conectado": as 5 ilhas num panorama único e recorta uma cena por ilha.

Por quê: quando o quadro inicial e o final da transição mostram cada um uma ilha
isolada no centro, o modelo de vídeo transforma uma ilha na outra (metamorfose).
Recortando todas as cenas do MESMO panorama, a vizinha já aparece na borda do
quadro, a geografia fica coerente e a transição vira um deslize de câmera.

Computador: ilhas lado a lado (a câmera desliza para a direita), quadros 2688x1512.
Celular:    ilhas empilhadas (a câmera desce), quadros 1080x1920.

uso: python -I panorama.py <pasta_src> nome1 nome2 ...   (na ordem do voo)
     lê  still_<nome>.png ; grava scene_<nome>.png e scene_<nome>-m.png
"""
import sys
from PIL import Image, ImageChops, ImageFilter

THRESH, MARGIN, FEATHER = 28, 48, 36

# computador
F, H = 2688, 1512
D_W, D_H = 0.56, 0.78      # ilha ocupa no máx. 56% da largura / 78% da altura do quadro
D_X, D_Y = 0.58, 0.50      # centro da ilha dentro do quadro (à direita do texto)
D_GAP = 0.02               # espaço escuro entre ilhas (fração da largura do quadro)

# celular
CW, CH = 1080, 1920
M_W, M_H = 0.84, 0.40
M_Y = 0.34                 # ilha no terço de cima; o texto fica embaixo
M_GAP = 0.05


def bg_color(im):
    w, h = im.size
    pts = [(4, 4), (w - 5, 4), (4, h - 5), (w - 5, h - 5), (w // 2, 4), (w // 2, h - 5)]
    px = im.load()
    return tuple(sum(px[p][i] for p in pts) // len(pts) for i in range(3))


def island(im):
    bg = bg_color(im)
    diff = ImageChops.difference(im, Image.new("RGB", im.size, bg)).convert("L")
    mask = diff.point(lambda v: 255 if v > THRESH else 0).filter(ImageFilter.MedianFilter(5))
    x0, y0, x1, y1 = mask.getbbox()
    box = (max(0, x0 - MARGIN), max(0, y0 - MARGIN), min(im.width, x1 + MARGIN), min(im.height, y1 + MARGIN))
    return im.crop(box), bg


def scaled(crop, max_w, max_h):
    s = min(max_w / crop.width, max_h / crop.height)
    im = crop.resize((round(crop.width * s), round(crop.height * s)), Image.LANCZOS)
    a = Image.new("L", im.size, 0)
    a.paste(255, (FEATHER, FEATHER, im.width - FEATHER, im.height - FEATHER))
    return im, a.filter(ImageFilter.GaussianBlur(FEATHER / 2))


def main():
    src, names = sys.argv[1], sys.argv[2:]
    crops = []
    bgs = []
    for n in names:
        c, bg = island(Image.open(f"{src}/still_{n}.png").convert("RGB"))
        crops.append(c); bgs.append(bg)
    bg = tuple(sum(b[i] for b in bgs) // len(bgs) for i in range(3))

    # --- computador: panorama horizontal ---
    isl = [scaled(c, D_W * F, D_H * H) for c in crops]
    cx = [D_X * F]
    for i in range(1, len(isl)):
        cx.append(cx[-1] + isl[i - 1][0].width / 2 + D_GAP * F + isl[i][0].width / 2)
    pano = Image.new("RGB", (round(cx[-1] + (1 - D_X) * F), H), bg)
    for (im, a), x in zip(isl, cx):
        pano.paste(im, (round(x - im.width / 2), round(D_Y * H - im.height / 2)), a)
    pano.save(f"{src}/panorama.png")
    for n, x in zip(names, cx):
        left = round(x - D_X * F)
        pano.crop((left, 0, left + F, H)).save(f"{src}/scene_{n}.png")

    # --- celular: panorama vertical ---
    isl = [scaled(c, M_W * CW, M_H * CH) for c in crops]
    cy = [M_Y * CH]
    for i in range(1, len(isl)):
        cy.append(cy[-1] + isl[i - 1][0].height / 2 + M_GAP * CH + isl[i][0].height / 2)
    pano = Image.new("RGB", (CW, round(cy[-1] + (1 - M_Y) * CH)), bg)
    for (im, a), y in zip(isl, cy):
        pano.paste(im, (round(CW / 2 - im.width / 2), round(y - im.height / 2)), a)
    pano.save(f"{src}/panorama-m.png")
    for n, y in zip(names, cy):
        top = round(y - M_Y * CH)
        pano.crop((0, top, CW, top + CH)).save(f"{src}/scene_{n}-m.png")
    print("bg", bg, "| desktop centros", [round(x) for x in cx], "| mobile centros", [round(y) for y in cy])


if __name__ == "__main__":
    main()
