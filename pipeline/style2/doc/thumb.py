"""Vertical Shorts thumbnail (1080x1920) in the Mind Scope house style: a frame from the render, zoomed on the subject,
two lines of Rubik Black (white + glowing accent) with a dark outline, a yellow arrow to the subject, darkened edges.
usage: python3 thumb.py frame.jpg out.jpg --zoom 1.2 --cx 630 --cy 600 --l1 "YOUR TONGUE" --l2 "WILL STICK!" --col 7fd8ff --ty 1180 --ax 630 --ay 640"""
import argparse, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
p = argparse.ArgumentParser(); p.add_argument('src'); p.add_argument('out')
p.add_argument('--zoom', type=float, default=1.0); p.add_argument('--cx', type=float, default=540); p.add_argument('--cy', type=float, default=960)
p.add_argument('--l1', default=''); p.add_argument('--l2', default=''); p.add_argument('--col', default='ffb347'); p.add_argument('--ty', type=int, default=1180)
p.add_argument('--ax', type=float, default=-1); p.add_argument('--ay', type=float, default=-1); p.add_argument('--size', type=int, default=150)
a = p.parse_args()
W, H = 1080, 1920
FONT = '/home/claude/mindscope-clips/pipeline/assets/Rubik-VF.ttf'
def font(sz):
    f = ImageFont.truetype(FONT, sz)
    try: f.set_variation_by_axes([900])
    except Exception: pass
    return f
im = Image.open(a.src).convert('RGB').resize((W, H))
# smudge the burned-in caption band (Rubik captions sit at ~1215-1300 px)
cb = im.crop((0, 1120, W, 1390)).filter(ImageFilter.GaussianBlur(34)); cb = Image.eval(cb, lambda v: int(v * 0.6))
fm = Image.new('L', (W, 270), 0); dfm = ImageDraw.Draw(fm)
for y in range(270): dfm.line([(0, y), (W, y)], fill=int(255 * min(1, min(y, 269 - y) / 60)))
im.paste(cb, (0, 1120), fm)
z = a.zoom; cw, ch = W / z, H / z; x0 = min(max(a.cx - cw / 2, 0), W - cw); y0 = min(max(a.cy - ch / 2, 0), H - ch)
im = im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.LANCZOS)
tx = lambda x: (x - x0) * z; ty = lambda y: (y - y0) * z
# darken edges and the text band (also hides the burned-in caption)
sh = Image.new('L', (W, H), 0); d = ImageDraw.Draw(sh)
for i in range(60): d.rectangle([i * 6, i * 6, W - i * 6, H - i * 6], outline=int(150 * (1 - i / 60) ** 2), width=6)
band = Image.new('L', (W, H), 0); db = ImageDraw.Draw(band)
for y in range(a.ty - 260, a.ty + 520):
    k = 1 - abs((y - (a.ty + 130)) / 390); db.line([(0, y), (W, y)], fill=int(215 * max(0, min(1, k * 1.6))))
mask = Image.composite(Image.new('L', (W, H), 255), sh, band.point(lambda v: 255 if v > 200 else 0)) if False else Image.eval(Image.merge('L', [sh]), lambda v: v)
dark = Image.new('RGB', (W, H), (4, 5, 10))
im = Image.composite(dark, im, Image.eval(sh, lambda v: v)); im = Image.composite(dark, im, band)
col = tuple(int(a.col[i:i + 2], 16) for i in (0, 2, 4))
lines = [(a.l1, (255, 255, 255)), (a.l2, col)]
def fit(t, sz):
    while sz > 60 and font(sz).getlength(t) > W - 110: sz -= 6
    return sz
y = a.ty; boxes = []
for t, c in lines:
    if not t: continue
    sz = fit(t, a.size); f = font(sz); w = f.getlength(t); x = (W - w) / 2; boxes.append((t, c, f, x, y)); y += int(sz * 1.08)
glow = Image.new('RGB', (W, H), (0, 0, 0)); dg = ImageDraw.Draw(glow)
for t, c, f, x, yy in boxes: dg.text((x, yy), t, font=f, fill=c if c != (255, 255, 255) else (120, 120, 120), stroke_width=10, stroke_fill=c if c != (255, 255, 255) else (90, 90, 90))
glow = glow.filter(ImageFilter.GaussianBlur(26)); im = Image.blend(im, Image.eval(Image.merge('RGB', [Image.eval(ch_, lambda v: v) for ch_ in glow.split()]), lambda v: v), 0) if False else Image.fromarray(__import__('numpy').clip(__import__('numpy').asarray(im, dtype='int16') + __import__('numpy').asarray(glow, dtype='int16'), 0, 255).astype('uint8'))
dt = ImageDraw.Draw(im)
for t, c, f, x, yy in boxes: dt.text((x, yy), t, font=f, fill=c, stroke_width=9, stroke_fill=(12, 10, 24))
if a.ax >= 0:
    ax, ay = tx(a.ax), ty(a.ay); sx, sy = W * 0.5 + (ax - W * 0.5) * 0.25, a.ty - 40
    ang = math.atan2(ay - sy, ax - sx); L = math.hypot(ax - sx, ay - sy); ex, ey = sx + math.cos(ang) * (L - 40), sy + math.sin(ang) * (L - 40)
    for wdt, c in ((30, (12, 10, 24)), (18, (255, 216, 74))):
        dt.line([(sx, sy), (ex, ey)], fill=c, width=wdt)
        hx, hy = ex + math.cos(ang) * 34, ey + math.sin(ang) * 34; pa = ang + math.pi * 0.8; pb = ang - math.pi * 0.8; hl = 62 + (6 if wdt == 30 else 0)
        dt.polygon([(hx + math.cos(ang) * (6 if wdt == 30 else 0), hy + math.sin(ang) * (6 if wdt == 30 else 0)), (hx + math.cos(pa) * hl, hy + math.sin(pa) * hl), (hx + math.cos(pb) * hl, hy + math.sin(pb) * hl)], fill=c)
    r = 46; dt.ellipse([ax - r, ay - r, ax + r, ay + r], outline=(255, 216, 74), width=10)
im.save(a.out, quality=92); print('saved', a.out)
