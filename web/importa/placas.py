"""Transforma desenhos de placas (PNG) em SVG nítido: python3 importa/placas.py PASTA_DOS_PNG
Origem: BR.zip de github.com/yopaseopor/traffic_signs_preset_JOSM (desenhos do Anexo II do CTB).
Cada cor vira uma camada traçada. Saída: src/conteudo/placas.json. Precisa de: pip install pillow numpy opencv-python-headless"""
import json, os, re, sys
import cv2, numpy as np
from PIL import Image
COR = {'w': '#fff', 'k': '#111', 'v': '#C8102E', 'a': '#FFC20E', 'b': '#0B6FD6', 'm': '#8E4D2C', 'g': '#1E9E57'}
REF = {'w': (255, 255, 255), 'k': (0, 0, 0), 'v': (255, 0, 0), 'a': (255, 235, 0), 'b': (0, 160, 255), 'm': (142, 77, 44), 'g': (30, 180, 60)}
def paleta(n):
    if n in ('R-1', 'R-2'): return 'v', 'w'
    if n == 'A-14': return 'a', 'kvg'
    if n == 'A-41': return 'a', 'kw'
    if n == 'S-5': return 'b', 'wv'
    return {'R': ('w', 'kv'), 'A': ('a', 'k'), 'S': ('b', 'wk'), 'T': ('m', 'wk')}[n[0]]
Z = 8
def traca(m, w, h):
    """Contorno da cor, simplificado: erro de no máximo 0,13% do tamanho da placa."""
    s = 100 / max(w, h); ox, oy = (100 - w * s) / 2, (100 - h * s) / 2; out = []
    for c in cv2.findContours(m.astype('uint8'), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)[0]:
        if cv2.contourArea(c) < 60: continue
        q = cv2.approxPolyDP(c, .13 / s * Z, True)[:, 0]; out.append('M' + 'L'.join(f'{x:.1f} {y:.1f}'.replace('.0', '') for x, y in (q + .5) / Z * s + (ox, oy)) + 'z')
    return ''.join(out)
TURISMO = ('TNA-05', 'TNA-06', 'THC-05', 'THC-11', 'TAR-03')
TARJA = 'R-3 R-4a R-4b R-5a R-5b R-6a R-6c R-7 R-8a R-8b R-9 R-10 R-11 R-12 R-13 R-20 R-29 R-37 R-38 R-40'.split()
S = {}
for a in sorted(os.listdir(sys.argv[1])):
    m = re.match(r'BR_((R|A|S|T[A-Z]+)-\d+\w?)\.png$', a)
    if not m or m[1] == 'R-19' or (m[2] not in 'RAS' and m[1] not in TURISMO): continue
    n = m[1]; im = Image.open(os.path.join(sys.argv[1], a)).convert('RGBA'); w, h = im.size
    if n == 'A-41': im = im.crop((0, 0, w, int(h * .72))); w, h = im.size
    base, cam = paleta(n); G = np.asarray(im.resize((w * Z, h * Z), Image.LANCZOS)).astype(int); rgb, alfa = G[..., :3], G[..., 3] > 127; P = base + cam
    dist = np.stack([((rgb - np.array(REF[c])) ** 2).sum(-1) for c in P]); quem = dist.argmin(0)
    S[n] = f'<path d="{traca(alfa, w, h)}" fill="{COR[base]}"/>' + ''.join(f'<path d="{d}" fill="{COR[c]}" fill-rule="evenodd"/>' for i, c in enumerate(cam, 1) if (d := traca((quem == i) & alfa, w, h)))
# Redondas: anel e tarja são formas exatas; só o desenho preto é traçado.
for n in S:
    if n[0] == 'R' and n not in ('R-1', 'R-2'):
        preto = ''.join(x + '/>' for x in S[n].split('/>') if '#111' in x); r = lambda d: f'<path d="{d}" stroke="{COR["v"]}" stroke-width="9.4"/>'
        S[n] = f'<circle cx="50" cy="50" r="46" fill="#fff"/>{preto}' + (r('M20 20L80 80') if n in TARJA else '') + (r('M80 20L20 80') if n == 'R-6c' else '') + f'<circle cx="50" cy="50" r="45" fill="none" stroke="{COR["v"]}" stroke-width="10"/>'
json.dump(S, open(os.path.join(os.path.dirname(__file__), '../src/conteudo/placas.json'), 'w'), indent=0)
print(len(S), 'placas,', sum(map(len, S.values())) // 1024, 'KB; maior:', sorted(((len(v), k) for k, v in S.items()))[-4:])
