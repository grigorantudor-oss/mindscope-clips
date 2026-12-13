"""Render a still (thumbnail or character sheet) from a 3D scene + HTML overlay.
usage: python3 thumb.py <dir> [W H]   (dir has scene.js and overlay.html; writes thumb.png and thumb.jpg 1280x720)"""
import sys, os, asyncio
from playwright.async_api import async_playwright
D = os.path.abspath(sys.argv[1]); W = int(sys.argv[2]) if len(sys.argv) > 2 else 1920; H = int(sys.argv[3]) if len(sys.argv) > 3 else 1080
LIB = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')
THREE = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/node_modules/three/build/three.min.js'
FONT = '/home/claude/mindscope/assets/Rubik-VF.ttf'
rd = lambda p: open(p).read()
ov = rd(os.path.join(D, 'overlay.html')) if os.path.exists(os.path.join(D, 'overlay.html')) else ''
html = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Rubik;src:url("file://{FONT}");font-weight:300 900}}
html,body{{margin:0;width:{W}px;height:{H}px;overflow:hidden;background:#000;font-family:Rubik,sans-serif}}
#st{{position:relative;width:{W}px;height:{H}px;overflow:hidden}}
#w3,#w3glow{{position:absolute;left:0;top:0;width:{W}px;height:{H}px}}
#w3glow{{filter:blur(34px) saturate(1.3);opacity:.45}}
</style></head><body><div id="st"><canvas id="w3glow" width="{W//4}" height="{H//4}"></canvas><canvas id="w3"></canvas>{ov}</div>
<script>window.W3={{keys:{{}}}};window.KIT_SIZE={{W:{W},H:{H},GW:{W},GH:{H}}};</script>
<script>{rd(THREE)}</script><script>{rd(os.path.join(D,'scene.js'))}</script><script>{rd(os.path.join(LIB,'mascot.js'))}</script>
<script>{rd(os.path.join(LIB,'envs.js'))}</script><script>{rd(os.path.join(LIB,'kit3d.js'))}</script>
</body></html>'''
open(os.path.join(D, '_page.html'), 'w').write(html)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': W, 'height': H})
        msgs = []; pg.on('console', lambda m: msgs.append(m.text)); pg.on('pageerror', lambda e: msgs.append('ERR ' + str(e)))
        await pg.goto('file://' + os.path.join(D, '_page.html')); await pg.wait_for_timeout(1500)
        await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=os.path.join(D, 'thumb.png'))
        for m in msgs[:8]: print('console:', m[:200])
        await b.close()
asyncio.run(main())
from PIL import Image
im = Image.open(os.path.join(D, 'thumb.png')).convert('RGB')
if W / H > 1.7: im.resize((1280, 720), Image.LANCZOS).save(os.path.join(D, 'thumb.jpg'), quality=92)
else: im.save(os.path.join(D, 'thumb.jpg'), quality=92)
print('ok', D)
