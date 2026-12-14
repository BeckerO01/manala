# Imagens do Codex (fonte/) → versões web (WebP) em public/img/. Os PNG viram JPG q90 em fonte/.
#
# Peças (a lista de src/data/pecas.js, abaixo na mesma ordem): modelo, frente e costas.
#   1. O branco do estúdio não é 255 exato: a mediana da borda vai a 255 por canal (níveis).
#   2. Mesma escala entre peças: a roupa sozinha cabe em 80% do quadro (gorro: 58% da largura); no modelo, a pessoa
#      ocupa 88% da altura com o pé a 95%, centrada pelo corpo.
#   3. Branco puro: o que passa de 244 vira 255 numa rampa curta e uma faixa de 40 px nas bordas é levada a 255:
#      as três fotos se emendam na página da peça sem fio nenhum.
#   Saídas: public/img/peca/<slug>-<vista>.webp (1200 × 1500) e -800.webp (800 × 1000);
#           public/img/grade/<slug>-modelo.webp (720 × 900, 4:5, o modelo da cabeça até a coxa, como na grade da referência)
#           e <slug>-frente.webp (720 × 900, a peça sozinha, o hover da grade).
# Hero: hero-corpo e hero-perto → public/img/hero/corpo|perto.webp (1024 × 1536) e -m.webp (720 px).
# Feed: feed-01…12 → public/img/feed/feed-NN.webp (640 × 640).
# Uso (da pasta da template): python3 scripts/imagens.py   (precisa de Pillow e numpy)
import glob, os
import numpy as np
from PIL import Image

PECAS = ['blazer-alfaiataria-caramelo', 'camisa-seda-off-white', 'calca-alfaiataria-marinho', 'vestido-chemise-azul-claro']
W, H = 1200, 1500
for d in ('peca', 'grade', 'hero', 'feed'):
    os.makedirs(f'public/img/{d}', exist_ok=True)


def src(n):
    for ext in ('png', 'jpg'):
        p = f'fonte/{n}.{ext}'
        if os.path.exists(p): return p
    return None


def to_jpg(p):
    if p and p.endswith('.png'):
        Image.open(p).convert('RGB').save(p[:-4] + '.jpg', quality=90); os.remove(p)


def levels(a):
    edge = np.concatenate([a[:12].reshape(-1, 3), a[-12:].reshape(-1, 3), a[:, :12].reshape(-1, 3), a[:, -12:].reshape(-1, 3)])
    return np.clip(a * (255.0 / np.median(edge, axis=0)), 0, 255)


def bbox(a):
    mn, mx = a.min(axis=2), a.max(axis=2)
    m = (mn < 236) | ((mx - mn) > 14)
    rows = np.where(m.sum(axis=1) > 4)[0]; cols = np.where(m.sum(axis=0) > 4)[0]
    return cols[0], rows[0], cols[-1] + 1, rows[-1] + 1


def whiten(a, band=40):
    mn = a.min(axis=2, keepdims=True)
    t = np.clip((mn - 244.0) / 8.0, 0, 1)
    a = a * (1 - t) + 255.0 * t
    if not band: return a
    h, w = a.shape[:2]
    y = np.minimum(np.arange(h), np.arange(h)[::-1])[:, None]
    x = np.minimum(np.arange(w), np.arange(w)[::-1])[None, :]
    d = np.minimum(x, y).astype(np.float32)
    k = np.clip((band - d) / (band * 0.7), 0, 1)[..., None]
    return a * (1 - k) + 255.0 * k


def place(a, view, name):
    x0, y0, x1, y1 = bbox(a)
    bw, bh = x1 - x0, y1 - y0
    if view == 'modelo':
        s = 0.88 * H / bh
        ox = W / 2 - (x0 + x1) / 2 * s; oy = 0.95 * H - y1 * s
    else:
        fw = 0.58 if name.startswith('gorro') else 0.80
        s = min(fw * W / bw, 0.80 * H / bh)
        ox = W / 2 - (x0 + x1) / 2 * s; oy = H / 2 - (y0 + y1) / 2 * s
    im = Image.fromarray(a.round().astype(np.uint8))
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    out = Image.new('RGB', (W, H), (255, 255, 255))
    out.paste(im, (round(ox), round(oy)))
    return np.asarray(out).astype(np.float32)


def img(a): return Image.fromarray(np.clip(a, 0, 255).round().astype(np.uint8))
def save(a, path, q): img(a).save(path, quality=q, method=6)
def resized(a, size): return np.asarray(img(a).resize(size, Image.LANCZOS)).astype(np.float32)


worst = 255
for name in PECAS:
    placed = {}
    for view in ('modelo', 'frente', 'costas'):
        p = src(f'{name}-{view}')
        if not p: print('falta', name, view); continue
        a = whiten(place(levels(np.asarray(Image.open(p).convert('RGB')).astype(np.float32)), view, name))
        placed[view] = a
        save(a, f'public/img/peca/{name}-{view}.webp', 84)
        save(whiten(resized(a, (800, 1000))), f'public/img/peca/{name}-{view}-800.webp', 82)
        for f in (f'public/img/peca/{name}-{view}.webp', f'public/img/peca/{name}-{view}-800.webp'):
            d = np.asarray(Image.open(f).convert('RGB'))
            border = np.concatenate([d[:6].reshape(-1, 3), d[-6:].reshape(-1, 3), d[:, :6].reshape(-1, 3), d[:, -6:].reshape(-1, 3)])
            worst = min(worst, int(border.min()))
        to_jpg(p)
    if 'modelo' in placed:
        # grade (4:5, mais baixa que o 3:4 da referência, a pedido do Victor): da cabeça até a coxa (corpo de 0,07H a 0,95H;
        # o corte vai de 4% acima da cabeça a 54% do corpo, com a mesma largura de antes, então a escala não muda);
        # nas calças, a mesma altura de corte da cintura ao sapato (a calça é o que se vende). Corte seco embaixo,
        # como na referência: o fundo fica branco puro, sem faixa nas bordas.
        top, body = 0.07 * H, 0.88 * H
        y0, y1 = (top + 0.44 * body, top + 1.02 * body) if name.startswith(('calca', 'saia')) else (top - 0.04 * body, top + 0.54 * body)
        ch = y1 - y0; cw = ch * 4 / 5
        crop = img(placed['modelo']).crop((round(W / 2 - cw / 2), round(y0), round(W / 2 + cw / 2), round(y1)))
        save(whiten(np.asarray(crop.resize((720, 900), Image.LANCZOS)).astype(np.float32), 0), f'public/img/grade/{name}-modelo.webp', 84)
    if 'frente' in placed:
        save(whiten(np.asarray(img(placed['frente']).resize((720, 900), Image.LANCZOS)).astype(np.float32), 24), f'public/img/grade/{name}-frente.webp', 84)
print('menor valor de borda nas fotos da página:', worst)

for n, out in (('hero-corpo', 'corpo'), ('hero-perto', 'perto')):
    p = src(n)
    if not p: print('falta', n); continue
    im = Image.open(p).convert('RGB')
    im.save(f'public/img/hero/{out}.webp', quality=86, method=6)
    im.resize((720, round(im.height * 720 / im.width)), Image.LANCZOS).save(f'public/img/hero/{out}-m.webp', quality=84, method=6)
    to_jpg(p)

for p in sorted(glob.glob('fonte/feed-*.png')) + sorted(glob.glob('fonte/feed-*.jpg')):
    n = os.path.basename(p).rsplit('.', 1)[0]
    im = Image.open(p).convert('RGB')
    s = min(im.size); im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2))
    im.resize((640, 640), Image.LANCZOS).save(f'public/img/feed/{n}.webp', quality=82, method=6)
    to_jpg(p)

tot = sum(os.path.getsize(f) for f in glob.glob('public/img/**/*.webp', recursive=True))
print(f'public/img: {tot / 1e6:.2f} MB')
