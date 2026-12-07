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
    for x in range(760): d.line([(x, 0), (x, 720)], fill=(4, 6, 20, int(170 * (1 - x / 760) ** 1.3)))
    img.alpha_composite(sh)
def badge(img, xy, text):
    d = ImageDraw.Draw(img); f = font(40, 800); w = d.textlength(text, font=f)
    d.rounded_rectangle([xy[0], xy[1], xy[0] + w + 44, xy[1] + 64], 32, fill=(6, 16, 30, 230), outline=(127, 227, 255), width=3); d.text((xy[0] + 22, xy[1] + 8), text, font=f, fill=(233, 251, 255))
def variant(lines, out, b=None):
    img = base.convert('RGBA'); shade(img); y = 170
    if b: badge(img, (62, 80), b)
    for text, sz, col, gl in lines:
        glow_text(img, (60, y), text, font(sz), col, gl); y += int(sz * 1.08)
    img.convert('RGB').save(out, quality=92)
variant([('NO SLEEP', 132, (255, 255, 255), (120, 190, 255, 200)), ('FOR 72', 132, (255, 214, 90), (255, 170, 40, 220)), ('HOURS', 132, (255, 214, 90), (255, 170, 40, 220))], 'thumb_A.jpg')
variant([('DAY 3', 150, (255, 120, 170), (255, 60, 140, 230)), ('WITHOUT', 116, (255, 255, 255), (120, 190, 255, 200)), ('SLEEP', 116, (255, 255, 255), (120, 190, 255, 200))], 'thumb_B.jpg', b='HOUR BY HOUR')
