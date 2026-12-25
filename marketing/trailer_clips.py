#!/usr/bin/env python3
"""Tráiler de ~60 s a partir de grabaciones de pantalla del móvil (1280x2772, con barra del navegador).
Uso: python3 marketing/trailer_clips.py <dir_clips_con_c1..c5.mp4> <salida_dir>
Genera <salida>/trailer-vertical.mp4 (1080x1920) y trailer-horizontal.mp4 (1920x1080, vertical centrado sobre fondo difuminado)."""
import subprocess, sys, os
src, out = sys.argv[1], sys.argv[2]; root = os.path.dirname(os.path.abspath(__file__)) + '/..'
FB = '/usr/share/fonts/truetype/google-fonts/ofl/cardo/Cardo-Bold.ttf'
STD = 'crop=1280:2276:0:345'                       # quita barra de estado y del navegador
CIN = 'crop=1035:1840:122:560'                     # cinemáticas: quita bandas negras y el botón Saltar
# (clip, inicio, duración, recorte, texto)
S = [('c1', 10.5, 3.5, CIN, 'He keeps falling.'), ('c1', 16.5, 5.0, CIN, 'His brother is trapped<br>inside the clock.'),
     ('c1', 24.5, 5.0, CIN, 'Malakor feeds<br>on every fall.'), ('c1', 34.0, 4.5, CIN, 'This time,<br>he climbs.'),
     ('c1', 40.5, 4.0, CIN, 'Four heroes.<br>One tower.'), ('card', 0, 2.5, None, ''),
     ('c4', 0.2, 2.6, STD, 'Choose your path.'), ('c4', 6.0, 7.0, STD, 'Plan every turn.'),
     ('c4', 25.0, 5.5, STD, 'Mind the high ground.'), ('c4', 34.0, 6.0, STD, 'Burn them down.'),
     ('c3', 2.0, 5.0, STD, 'Recruit allies<br>with stories of their own.'), ('c1', 49.0, 3.5, STD, 'Prepare. Upgrade.<br>Survive.'),
     ('end', 0, 5.5, None, '')]
import tempfile
tmp = tempfile.mkdtemp(dir=out); segs = []
def run(cmd): subprocess.run(['ffmpeg', '-v', 'error', '-y'] + cmd, check=True)
for i, (c, ss, d, crop, txt) in enumerate(S):                       # un trozo cada vez (el fichero de móvil es enorme: en un solo filtro se agota la memoria)
    if c in ('card', 'end'):
        base = ['-loop', '1', '-t', str(d), '-i', root + '/img/cover-p-en.jpg']
        vf = 'scale=1080:1920,fps=30,setsar=1' + (f",zoompan=z='1+0.04*on/{int(d*30)}':d=1:s=1080x1920:fps=30" if c == 'card' else '')
    else:
        base = ['-ss', str(ss), '-t', str(d), '-i', f'{src}/{c}.mp4']; vf = f'{crop},scale=1080:1920,fps=30,setsar=1' if crop == CIN else f'{crop},scale=972:1728,pad=1080:1920:54:170:black,fps=30,setsar=1'   # gameplay: banda negra arriba para el rótulo
    for n, line in enumerate(txt.split('<br>') if txt else []):
        vf += f",drawtext=fontfile={FB}:text='{line}':fontsize=64:fontcolor=0xffe9b8:borderw=3:bordercolor=black@0.9:shadowcolor=0xff9a3c@0.6:shadowx=0:shadowy=4:x=(w-text_w)/2:y={(250 if c in ('c1',) and crop == CIN else 34) + n * 74}:alpha='min(1,min((t-0.3)/0.5,({d}-0.3-t)/0.5))'"
    if c == 'end': vf += f",drawtext=fontfile={FB}:text='PLAY FREE ON ITCH.IO':fontsize=58:fontcolor=white:borderw=3:bordercolor=black:x=(w-text_w)/2:y=1560:alpha='min(1,(t-0.8)/0.8)'"
    fi = 0.6 if i == 0 else 0.15; fo = 1.2 if c == 'end' else 0.15
    vf += f',fade=t=in:d={fi},fade=t=out:st={d-fo}:d={fo}'
    f = f'{tmp}/s{i:02d}.mp4'; run(base + ['-vf', vf, '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', f]); segs.append(f)
open(tmp + '/list.txt', 'w').write(''.join(f"file '{f}'\n" for f in segs))
total = sum(s[2] for s in S)
aud = f'[0:a]atrim=0:27,asetpts=PTS-STARTPTS[a1];[1:a]atrim=12:{12+total-27+2},asetpts=PTS-STARTPTS[a2];[a1][a2]acrossfade=d=2,afade=t=in:d=1.5,afade=t=out:st={total-3}:d=3,volume=0.95[aout]'
run(['-i', root + '/audio/music_intro.mp3', '-i', root + '/audio/music_battle.mp3', '-f', 'concat', '-safe', '0', '-i', tmp + '/list.txt', '-filter_complex', aud, '-map', '2:v', '-map', '[aout]', '-t', str(total), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', out + '/trailer-vertical.mp4'])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', out + '/trailer-vertical.mp4', '-filter_complex',
    '[0:v]split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,gblur=sigma=40,eq=brightness=-0.15[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0[v]',
    '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'copy', out + '/trailer-horizontal.mp4'], check=True)
print('listo', total, 's')
