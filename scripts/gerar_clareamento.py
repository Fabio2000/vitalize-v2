"""Gera as duas versões do simulador de clareamento a partir de UMA foto + máscara.

    python scripts/gerar_clareamento.py

Entrada (public/media/clareamento/):
    sorriso.jpg          foto original (dentes no tom natural/amarelado)
    mascara-dentes.png   máscara: branco = dente, preto = resto
Saída:
    dentes-amarelos.jpg  = a foto original (tom "antes")
    dentes-brancos.jpg   = dentes clareados (tom "depois")

O clareamento é feito no espaço Lab: os dentes ganham luminosidade (L) e perdem
amarelo (b), preservando a textura real de cada dente (a variação local é mantida).
Ajuste ALVO_L / ALVO_B para um branco mais ou menos intenso.
"""
import os
import numpy as np
from PIL import Image

BASE = os.path.join(os.path.dirname(__file__), '..', 'public', 'media', 'clareamento')
ALVO_L = 75.0   # luminosidade média dos dentes clareados (0-100)
ALVO_B = 8.0    # amarelo médio (b*) dos dentes clareados; ~0 = neutro, <0 = azulado
AMARELO_EXTRA = 1.0  # >1 deixa o "antes" ainda mais amarelado

M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])
Mi = np.linalg.inv(M)
WP = np.array([0.95047, 1.0, 1.08883])


def srgb2lin(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def lin2srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def _f(t):
    d = 6 / 29
    return np.where(t > d ** 3, np.cbrt(t), t / (3 * d * d) + 4 / 29)


def _fi(t):
    d = 6 / 29
    return np.where(t > d, t ** 3, 3 * d * d * (t - 4 / 29))


def rgb2lab(rgb):
    xyz = srgb2lin(rgb) @ M.T / WP
    fx, fy, fz = _f(xyz[..., 0]), _f(xyz[..., 1]), _f(xyz[..., 2])
    return np.stack([116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)], -1)


def lab2rgb(lab):
    fy = (lab[..., 0] + 16) / 116
    fx = fy + lab[..., 1] / 500
    fz = fy - lab[..., 2] / 200
    return lin2srgb(np.stack([_fi(fx), _fi(fy), _fi(fz)], -1) * WP @ Mi.T)


img = np.asarray(Image.open(os.path.join(BASE, 'sorriso.jpg')).convert('RGB')).astype(np.float64) / 255
mask = np.asarray(Image.open(os.path.join(BASE, 'mascara-dentes.png')).convert('L')).astype(np.float64) / 255
lab = rgb2lab(img)
sel = mask > 0.6
mL, mA, mB = lab[sel].mean(0)
print(f'dentes originais: L={mL:.1f} a={mA:.1f} b={mB:.1f}')

# Clareado: desloca a média, comprime levemente o amarelo, mantém a textura de luminosidade
branco = lab.copy()
branco[..., 0] = lab[..., 0] + (ALVO_L - mL) * (1 - 0.35 * (lab[..., 0] / 100) ** 2)  # protege brilhos
branco[..., 1] = (lab[..., 1] - mA) * 0.6 + mA * 0.35
branco[..., 2] = (lab[..., 2] - mB) * 0.45 + ALVO_B

amarelo = lab.copy()
amarelo[..., 2] = mB + (lab[..., 2] - mB) + (AMARELO_EXTRA - 1) * mB

a = mask[..., None]
for nome, alvo in (('dentes-brancos.jpg', branco), ('dentes-amarelos.jpg', amarelo)):
    out = img * (1 - a) + lab2rgb(alvo) * a
    Image.fromarray((out * 255).round().astype(np.uint8)).save(os.path.join(BASE, nome), quality=90)
    print('gerado', nome)
