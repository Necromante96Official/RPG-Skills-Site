"""Copia os ícones do mod para o site: classes (assets/classes/*.webp) e Loja (assets/loja/*.png).

Os ícones do mod são pixel art de 32x32. As classes viram .webp 4x maior (128x128),
ampliadas ponto a ponto (sem borrar); os da Loja são copiados como estão.
Precisa do Pillow (pip install pillow); sem ele, avisa e mantém os ícones do site.
"""
import shutil
from pathlib import Path

from .caminhos import RAIZ

RECURSOS = 'modules/runtime/src/main/resources/assets'
CLASSES = RAIZ / 'assets' / 'classes'
LOJA = RAIZ / 'assets' / 'loja'
# Nome no site -> arquivo no mod (relativo a RECURSOS).
LOJA_DO_MOD = {'xp.png': 'xp_buff.png'}
ESCALA = 4


def gerar(pasta_mod):
    try:
        from PIL import Image
    except ImportError:
        return None
    origem = Path(pasta_mod) / RECURSOS
    mudaram = 0
    for png in sorted((origem / 'ui' / 'classes').glob('*.png')):
        destino = CLASSES / (png.stem + '.webp')
        img = Image.open(png).convert('RGBA')
        grande = img.resize((img.width * ESCALA, img.height * ESCALA), Image.NEAREST)
        if destino.exists() and _igual(Image.open(destino).convert('RGBA'), grande):
            continue
        grande.save(destino, 'WEBP', lossless=True, quality=100, method=6)
        mudaram += 1
    for site in sorted(p.name for p in LOJA.glob('*.png')):
        do_mod = origem / LOJA_DO_MOD.get(site, 'ui/shop/' + site)
        if do_mod.is_file() and do_mod.read_bytes() != (LOJA / site).read_bytes():
            shutil.copyfile(do_mod, LOJA / site)
            mudaram += 1
    return mudaram


def _igual(a, b):
    return a.size == b.size and a.tobytes() == b.tobytes()
