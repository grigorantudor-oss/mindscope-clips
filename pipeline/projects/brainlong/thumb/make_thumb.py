from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
base = Image.open('base.png').convert('RGB').resize((1280, 720), Image.LANCZOS)
def font(sz, w=900):
    f = ImageFont.truetype('/root/.fonts/Rubik-VF.ttf', sz); f.set_variation_by_axes([w]); return f
def glow_text(img, xy, text, f, fill, glow, rad=14, stroke=0):
    lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.text(xy, text, font=f, fill=glow, stroke_width=stroke + 6, stroke_fill=glow)
    lay = lay.filter(ImageFilter.GaussianBlur(rad)); img.alpha_composite(lay)
    d = ImageDraw.Draw(img); d.text(xy, text, font=f, fill=fill, stroke_width=stroke, stroke_fill=(10, 12, 30))
def variant(lines, out, arrow=True):
    img = base.convert('RGBA')
    sh = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(sh)      # darken the left side for text
    for x in range(700):
        d.line([(x, 0), (x, 720)], fill=(4, 6, 22, int(170 * (1 - x / 700) ** 1.4)))
    img.alpha_composite(sh)
    y = 150
    for text, sz, col, gl in lines:
        f = font(sz); glow_text(img, (60, y), text, f, col, gl, stroke=3); y += int(sz * 1.08)
    if arrow:
        d = ImageDraw.Draw(img); x0, y0, x1, y1 = 612, 470, 712, 372
        lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); dl = ImageDraw.Draw(lay)
        dl.line([(x0, y0), (x1, y1)], fill=(255, 230, 120, 255), width=14)
        import math; a = math.atan2(y1 - y0, x1 - x0)
        pts = [(x1 + 18 * math.cos(a), y1 + 18 * math.sin(a)), (x1 - 36 * math.cos(a) + 26 * math.sin(a), y1 - 36 * math.sin(a) - 26 * math.cos(a)), (x1 - 36 * math.cos(a) - 26 * math.sin(a), y1 - 36 * math.sin(a) + 26 * math.cos(a))]
        dl.polygon(pts, fill=(255, 230, 120, 255))
        g = lay.filter(ImageFilter.GaussianBlur(10)); img.alpha_composite(g); img.alpha_composite(lay)
    img.convert('RGB').save(out, quality=92)
variant([('THE TUMOR', 104, (255, 255, 255), (120, 190, 255, 200)), ('GLOWS', 150, (255, 140, 220), (255, 80, 200, 230)), ('PINK?!', 150, (255, 140, 220), (255, 80, 200, 230))], 'thumb_A.jpg')
variant([('5 BRAIN', 128, (255, 255, 255), (120, 190, 255, 200)), ('SURGERIES', 112, (255, 255, 255), (120, 190, 255, 200)), ('IN 3D', 96, (255, 214, 90), (255, 180, 40, 220))], 'thumb_B.jpg', arrow=False)
