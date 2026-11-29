#!/usr/bin/env python3
"""Convierte un NPC del pack Guild Hall (hoja 12 col x 4 filas de 32 px: frente, lado, lado, espalda) en atlas para el motor.
Uso: python3 tools/make_npc.py Citizen1_Idle_without_shadow.png nombre [alto en casillas, def. 1.0]  -> img/<nombre>.png y js/sheet_<nombre>.js"""
import sys, json
from PIL import Image
src, name = sys.argv[1], sys.argv[2]; alto = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
im = Image.open(src).convert('RGBA'); C = 32
def cell(r, c): return im.crop((c * C, r * C, (c + 1) * C, (r + 1) * C))
ROW = {'F': 0, 'FS': 0, 'S': 2, 'BS': 3, 'B': 3}
atlas = Image.new('RGBA', (C * 10, C), (0, 0, 0, 0)); fr = {}; k = 0
for d, r in ROW.items():
    for p, col in (('idle0', 0), ('idle1', 6)):
        atlas.paste(cell(r, col), (k * C, 0)); fr[p + d] = [k, 0]; k += 1
ys = [y for y in range(C) if any(cell(0, 0).getpixel((x, y))[3] for x in range(C))]
hgt = max(ys) - min(ys) + 1
atlas.save('img/%s.png' % name)
meta = {'cell': C, 'feet': max(ys) + 1, 'sc': round(alto / hgt, 5), 'por': [round(hgt * .58), round(hgt * .7), hgt + 1], 'n': {}, 'frames': fr}
open('js/sheet_%s.js' % name, 'w').write('window.TT = window.TT || {};\nTT.SheetData = TT.SheetData || {};\nTT.SheetData.%s = %s;\n// FIN DE ARCHIVO\n' % (name, json.dumps(meta, separators=(',', ':'))))
print(name, hgt)
