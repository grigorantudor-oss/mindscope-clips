from PIL import Image, ImageDraw, ImageFont, ImageFilter
base = Image.open('base.png').convert('RGB').resize((1280, 720), Image.LANCZOS)
def font(sz, w=900):
    f = ImageFont.truetype('/root/.fonts/Rubik-VF.ttf', sz); f.set_variation_by_axes([w]); return f
def glow_text(img, xy, text, f, fill, glow, rad=14, stroke=3):
    lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.text(xy, text, font=f, fill=glow, stroke_width=stroke + 6, stroke_fill=glow)
    img.alpha_composite(lay.filter(ImageFilter.GaussianBlur(rad))); ImageDraw.Draw(img).text(xy, text, font=f, fill=fill, stroke_width=stroke, stroke_fill=(10, 12, 30))
def shade(img):
    sh = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(sh)
    for x in range(720): d.line([(x, 0), (x, 720)], fill=(6, 4, 18, int(185 * (1 - x / 720) ** 1.3)))
    img.alpha_composite(sh)
def ecg(img, x0, y0, w, col, flat_from=0.55):
    lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); pts = []
    for i in range(201):
        u = i / 200; x = x0 + u * w; y = y0
        if u < flat_from:
            f = (u * 3.2) % 1
            y -= 70 * (1 if 0.48 < f < 0.52 else 0) - 18 * (1 if 0.53 < f < 0.56 else 0) + 12 * (1 if 0.3 < f < 0.38 else 0)
        pts.append((x, y))
    d.line(pts, fill=col, width=7, joint='curve'); g = lay.filter(ImageFilter.GaussianBlur(8)); img.alpha_composite(g); img.alpha_composite(lay)
def variant(lines, out, pulse=True):
    img = base.convert('RGBA'); shade(img); y = 150
    for text, sz, col, gl in lines:
        glow_text(img, (60, y), text, font(sz), col, gl); y += int(sz * 1.08)
    if pulse: ecg(img, 64, y + 60, 560, (255, 90, 110, 255))
    img.convert('RGB').save(out, quality=92)
variant([('THEY STOP', 132, (255, 255, 255), (120, 190, 255, 200)), ('YOUR HEART', 132, (255, 120, 140), (255, 60, 90, 230))], 'thumb_A.jpg')
variant([('4 HEART', 128, (255, 255, 255), (120, 190, 255, 200)), ('PROCEDURES', 108, (255, 255, 255), (120, 190, 255, 200)), ('IN 3D', 96, (255, 214, 90), (255, 180, 40, 220))], 'thumb_B.jpg', pulse=False)
