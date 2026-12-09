"""Limit Lab — interactive test Shorts, rendered entirely from code.

    python3 make.py spec.json out.mp4

Formats (spec["format"]):
  breath   — hold-your-breath challenge, ball travels past 4 stages (layout "line" or "ring")
  hearing  — rising tone 8 kHz -> 17 kHz, "when it disappears, that's your hearing age"
  stop     — stopwatch: pause the video at exactly the target time
  oddcolor — find the tile with a different shade, 6 levels getting harder (view_seconds may be a list)
  stare    — stare at the dot, the screen goes blank, the picture comes back as an afterimage
  cups     — shell game: follow the ball under 3 cups, 3 rounds getting faster
  stroop   — say the ink colour, not the word, 3 rounds getting faster
  whichcolor — 4 objects in black and white, which one is red? colours come back to reveal
  memory   — digit span: digits flash one by one, say them back, levels of 4..7 digits
  (stop also has a blind mode: "hide_after" seconds, the timer comes back at the target)

Voice: Kokoro (free, local). Fonts: Rubik. 1080x1920, 30 fps.
See ../SETUP.md for install and ../specs/*.json for examples.
"""
import colorsys
import json
import math
import os
import random
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = Path(__file__).resolve().parent
W, H, FPS, SR = 1080, 1920, 30, 44100
FONT_BOLD = str(HERE / "assets" / "Rubik-800.ttf")
FONT_CAP = str(HERE / "assets" / "Rubik-700.ttf")
KOKORO_DIR = Path(os.environ.get("KOKORO_DIR", "/home/claude/tts/models"))
_fonts = {}


def font(path, size):
    key = (path, size)
    if key not in _fonts:
        _fonts[key] = ImageFont.truetype(path, size)
    return _fonts[key]


# ------------------------------------------------------------------ themes
THEMES = {
    "forest": dict(stops=[(0, (34, 28, 18)), (.35, (120, 86, 42)), (.55, (214, 158, 78)), (.75, (120, 88, 44)), (1, (38, 30, 18))],
                   glow=(255, 228, 160), shapes="canopy", particles="dust", accent=(255, 40, 230), ball=(255, 236, 30)),
    "space": dict(stops=[(0, (6, 6, 20)), (.5, (24, 14, 54)), (1, (4, 4, 14))],
                  glow=(120, 80, 255), shapes="nebula", particles="stars", accent=(0, 209, 255), ball=(255, 236, 30)),
    "ocean": dict(stops=[(0, (4, 40, 60)), (.45, (8, 92, 120)), (1, (2, 14, 30))],
                  glow=(120, 230, 255), shapes="rays", particles="bubbles", accent=(255, 60, 160), ball=(255, 236, 30)),
    "sunset": dict(stops=[(0, (40, 12, 50)), (.4, (190, 60, 90)), (.62, (255, 150, 80)), (1, (60, 20, 40))],
                   glow=(255, 210, 150), shapes="hills", particles="dust", accent=(120, 40, 255), ball=(255, 245, 120)),
    "lab": dict(stops=[(0, (13, 10, 18)), (1, (13, 10, 18))],
                glow=(255, 40, 230), shapes="grid", particles="dust", accent=(255, 40, 230), ball=(255, 236, 30)),
}


def gradient(stops, w, h):
    t = np.linspace(0, 1, h)
    xs = [s[0] for s in stops]
    cols = np.stack([np.interp(t, xs, [s[1][c] for s in stops]) for c in range(3)], axis=1)
    return Image.fromarray(np.repeat(cols[:, None, :], w, axis=1).astype(np.uint8), "RGB")


def build_background(theme, seed):
    th = THEMES[theme]
    bw, bh = W + 200, H + 120
    bg = gradient(th["stops"], bw, bh)
    rnd = random.Random(seed)
    glow = Image.new("L", (bw, bh), 0)
    ImageDraw.Draw(glow).ellipse((bw // 2 - 260, 700, bw // 2 + 260, 1120), fill=255)
    glow = glow.filter(ImageFilter.GaussianBlur(150))
    strength = 1.0 if theme != "lab" else 0.18
    bg = Image.composite(Image.new("RGB", (bw, bh), th["glow"]), bg, glow.point(lambda v: int(v * strength)))
    m = Image.new("L", (bw, bh), 0)
    d = ImageDraw.Draw(m)
    kind = th["shapes"]
    if kind == "canopy":
        for _ in range(140):
            cx, cy, r = rnd.randint(-100, bw + 100), int(rnd.betavariate(1.2, 3.5) * bh * .75), rnd.randint(20, 110)
            d.ellipse((cx - r, cy - r * .7, cx + r, cy + r * .7), fill=rnd.randint(90, 200))
        for _ in range(9):
            x = rnd.randint(0, bw)
            d.rectangle((x, int(bh * .25), x + rnd.randint(18, 60), bh), fill=170)
        m = m.filter(ImageFilter.GaussianBlur(14))
        bg = Image.composite(Image.new("RGB", (bw, bh), (22, 16, 8)), bg, m)
    elif kind == "nebula":
        for _ in range(26):
            cx, cy, r = rnd.randint(0, bw), rnd.randint(0, bh), rnd.randint(120, 360)
            d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=rnd.randint(40, 110))
        m = m.filter(ImageFilter.GaussianBlur(90))
        bg = Image.composite(Image.new("RGB", (bw, bh), (150, 60, 200)), bg, m)
    elif kind == "rays":
        for _ in range(7):
            x = rnd.randint(0, bw)
            wdt = rnd.randint(40, 140)
            d.polygon([(x, 0), (x + wdt, 0), (x + wdt * 3 - 200, bh), (x - 200, bh)], fill=rnd.randint(30, 70))
        m = m.filter(ImageFilter.GaussianBlur(40))
        bg = Image.composite(Image.new("RGB", (bw, bh), (190, 245, 255)), bg, m)
    elif kind == "hills":
        for k, (base, col) in enumerate([(0.72, 120), (0.82, 200)]):
            pts = [(0, bh)]
            for x in range(0, bw + 80, 80):
                pts.append((x, int(bh * base + 60 * math.sin(x / 260 + k * 2 + rnd.random()))))
            pts.append((bw, bh))
            d.polygon(pts, fill=col)
        m = m.filter(ImageFilter.GaussianBlur(6))
        bg = Image.composite(Image.new("RGB", (bw, bh), (30, 10, 30)), bg, m)
    elif kind == "grid":
        gd = ImageDraw.Draw(bg)
        for x in range(0, bw, 80):
            gd.line((x, 0, x, bh), fill=(28, 24, 34), width=2)
        for y in range(0, bh, 80):
            gd.line((0, y, bw, y), fill=(28, 24, 34), width=2)
    return bg


def sprite_soft(r, color, alpha=0.55):
    s = int(r * 6)
    m = Image.new("L", (s, s), 0)
    ImageDraw.Draw(m).ellipse((s / 2 - r, s / 2 - r, s / 2 + r, s / 2 + r), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(r * 0.9))
    img = Image.new("RGBA", (s, s), color + (0,))
    img.putalpha(m.point(lambda v: int(v * alpha)))
    return img


class Background:
    def __init__(self, theme, seed, duration):
        self.theme, self.duration = theme, duration
        self.base = build_background(theme, seed)
        rnd = random.Random(seed + 1)
        kind = THEMES[theme]["particles"]
        col = {"dust": (255, 236, 190), "stars": (230, 240, 255), "bubbles": (200, 245, 255)}[kind]
        self.kind = kind
        self.parts = [dict(x=rnd.uniform(0, W), y=rnd.uniform(0, H),
                           vy=rnd.uniform(8, 30) * (3 if kind == "bubbles" else 1) * (0.15 if kind == "stars" else 1),
                           vx=rnd.uniform(-6, 6), ph=rnd.uniform(0, 6.28),
                           spr=sprite_soft(rnd.choice([3, 4, 6, 9]) * (0.6 if kind == "stars" else 1), col,
                                           0.8 if kind == "stars" else 0.55))
                      for _ in range(70 if kind == "stars" else 45)]

    def frame(self, t):
        p = t / self.duration
        ox, oy = int(40 + 120 * p), int(60 - 50 * p)
        fr = self.base.crop((ox, oy, ox + W, oy + H)).convert("RGBA")
        for d in self.parts:
            x = (d["x"] + d["vx"] * t + 14 * math.sin(t * .6 + d["ph"])) % W
            y = (d["y"] - d["vy"] * t) % H
            s = d["spr"]
            if self.kind == "stars" and math.sin(t * 2 + d["ph"] * 3) < -0.6:
                continue  # twinkle
            fr.alpha_composite(s, (int(x - s.width / 2), int(y - s.height / 2)))
        return fr


# ------------------------------------------------------------------ drawing helpers
def glow_layer(draw_fn, color, blur, strength=1.0, size=(W, H)):
    mask = Image.new("L", size, 0)
    draw_fn(ImageDraw.Draw(mask))
    g = mask.filter(ImageFilter.GaussianBlur(blur))
    layer = Image.new("RGBA", size, color + (0,))
    layer.putalpha(g.point(lambda v: min(255, int(v * strength))))
    return layer


def text_shadow(img, xy, text, fnt, fill, anchor="la", blur=10):
    sh = Image.new("RGBA", img.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).text(xy, text, font=fnt, fill=(0, 0, 0, 200), anchor=anchor)
    img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(blur)))
    ImageDraw.Draw(img).text(xy, text, font=fnt, fill=fill, anchor=anchor)


def vignette():
    v = Image.new("L", (W, H), 90)
    ImageDraw.Draw(v).ellipse((-200, 200, W + 200, H - 100), fill=0)
    v = v.filter(ImageFilter.GaussianBlur(180))
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    lay.putalpha(v)
    return lay


def draw_title(ov, title, accent, ys=(250, 345), size=84):
    """title: list of lines, each a list of [text, highlighted]."""
    f = font(FONT_BOLD, size)
    for parts, y in zip(title, ys):
        total = sum(f.getlength(t) for t, _ in parts)
        x0 = W / 2 - total / 2
        for text, hi in parts:
            if hi:
                ov.alpha_composite(glow_layer(lambda d, x0=x0, text=text: d.text((x0, y), text, font=f, anchor="lm", fill=255),
                                              accent, 14))
            text_shadow(ov, (x0, y), text, f, accent + (255,) if hi else (255, 255, 255, 255), anchor="lm")
            x0 += f.getlength(text)


def ball_sprite(color, r=36):
    s = 200
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    m = Image.new("L", (s, s), 0)
    ImageDraw.Draw(m).ellipse((s / 2 - r - 14, s / 2 - r - 14, s / 2 + r + 14, s / 2 + r + 14), fill=255)
    g = Image.new("RGBA", (s, s), color + (0,))
    g.putalpha(m.filter(ImageFilter.GaussianBlur(18)))
    img.alpha_composite(g)
    ImageDraw.Draw(img).ellipse((s / 2 - r, s / 2 - r, s / 2 + r, s / 2 + r), fill=color + (255,))
    return img


def wrap(text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for w_ in words:
        trial = (cur + " " + w_).strip()
        if fnt.getlength(trial) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = w_
    lines.append(cur)
    return lines


_cap_cache = {}


def caption_layer(text, size=46):
    key = (text, size)
    if key in _cap_cache:
        return _cap_cache[key]
    fnt = font(FONT_CAP, size)
    lines = wrap(text, fnt, 860)
    lh = int(size * 1.3)
    hgt = lh * len(lines) + 40
    lay = Image.new("RGBA", (W, hgt), (0, 0, 0, 0))
    sh = Image.new("RGBA", (W, hgt), (0, 0, 0, 0))
    for i, ln in enumerate(lines):
        ImageDraw.Draw(sh).text((W // 2, 20 + lh * i + lh / 2), ln, font=fnt, fill=(0, 0, 0, 230), anchor="mm")
    lay.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)))
    d = ImageDraw.Draw(lay)
    for i, ln in enumerate(lines):
        d.text((W // 2, 20 + lh * i + lh / 2), ln, font=fnt, fill=(255, 255, 255, 255), anchor="mm",
               stroke_width=3, stroke_fill=(0, 0, 0, 255))
    _cap_cache[key] = lay
    return lay


# ------------------------------------------------------------------ voice + audio
class Voice:
    def __init__(self, voice="af_heart", speed=1.05):
        from kokoro_onnx import Kokoro
        self.k = Kokoro(str(KOKORO_DIR / "kokoro-v1.0.int8.onnx") if (KOKORO_DIR / "kokoro-v1.0.int8.onnx").exists()
                        else str(KOKORO_DIR / "kokoro.onnx") if (KOKORO_DIR / "kokoro.onnx").exists()
                        else str(KOKORO_DIR / "kokoro-v1.0.onnx"),
                        str(KOKORO_DIR / ("voices-v1.0.bin" if (KOKORO_DIR / "voices-v1.0.bin").exists() else "voices.bin")))
        self.voice, self.speed, self.cache = voice, speed, {}

    def say(self, text):
        if text in self.cache:
            return self.cache[text]
        from scipy.signal import resample_poly
        s, sr = self.k.create(text, voice=self.voice, speed=self.speed, lang="en-us")
        s = np.asarray(s, dtype=np.float32)
        s = resample_poly(s, 147, 80).astype(np.float32) if sr == 24000 else s
        # trim leading/trailing silence
        thr = 0.01 * np.abs(s).max()
        idx = np.where(np.abs(s) > thr)[0]
        if len(idx):
            s = s[max(0, idx[0] - 400): idx[-1] + 2000]
        s = s / (np.abs(s).max() + 1e-9) * 0.85
        self.cache[text] = s
        return s


class Mix:
    def __init__(self, duration):
        self.a = np.zeros(int(duration * SR) + SR, dtype=np.float32)

    def add(self, snd, t, gain=1.0):
        s = int(t * SR)
        if s >= len(self.a):
            return
        e = min(len(self.a), s + len(snd))
        self.a[s:e] += snd[: e - s] * gain

    def write(self, path, duration):
        a = self.a[: int(duration * SR)]
        peak = np.abs(a).max()
        if peak > 0.97:
            a = a * (0.97 / peak)
        with wave.open(path, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((a * 32767).astype(np.int16).tobytes())


def sfx_thump(freq, dur, amp):
    t = np.arange(int(dur * SR)) / SR
    return (np.sin(2 * np.pi * freq * t) * np.exp(-t * 18) * amp).astype(np.float32)


def sfx_chime(amp=0.12):
    t = np.arange(int(1.2 * SR)) / SR
    return ((np.sin(2 * np.pi * 1046 * t) + .5 * np.sin(2 * np.pi * 1568 * t)) * np.exp(-t * 4) * amp).astype(np.float32)


def sfx_tick(amp=0.18):
    t = np.arange(int(0.05 * SR)) / SR
    return (np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 120) * amp).astype(np.float32)


def sfx_whoosh(amp=0.08):
    n = int(0.45 * SR)
    noise = np.random.default_rng(1).normal(0, 1, n).astype(np.float32)
    env = np.sin(np.linspace(0, np.pi, n)) ** 2
    from scipy.signal import lfilter
    y = lfilter([0.05], [1, -0.95], noise) * env
    return (y / (np.abs(y).max() + 1e-9) * amp).astype(np.float32)


def heartbeat(mix, t0, t1, bpm0=70, bpm1=105):
    lub, dub = sfx_thump(58, .25, .30), sfx_thump(46, .25, .22)
    t = t0
    while t < t1:
        p = (t - t0) / max(1e-6, t1 - t0)
        mix.add(lub, t)
        mix.add(dub, t + .22)
        t += 60.0 / (bpm0 + (bpm1 - bpm0) * p)


# ------------------------------------------------------------------ base clip
class Clip:
    """A format fills self.duration, self.lines [(t, text, caption)], self.captions,
    and implements static() and draw(frame, t)."""

    def __init__(self, spec, voice):
        self.spec, self.voice = spec, voice
        self.theme = spec.get("theme", "lab")
        self.th = THEMES[self.theme]
        self.accent = tuple(spec.get("accent", self.th["accent"]))
        self.ballc = tuple(spec.get("ball", self.th["ball"]))
        self.seed = int(spec.get("seed", 1))
        self.lines = []        # (start, text, show_caption)
        self.extra_caps = []   # (start, end, text)
        self.duration = 10.0
        self.mix = None

    def speak(self, t, text, caption=True):
        snd = self.voice.say(text)
        self.lines.append((t, text, caption, len(snd) / SR))
        return t + len(snd) / SR

    def captions(self):
        caps = []
        ls = sorted(self.lines)
        for i, (t, text, show, dur) in enumerate(ls):
            if not show:
                continue
            end = t + dur + 0.8
            if i + 1 < len(ls):
                end = min(end, ls[i + 1][0])
            caps.append((t, end, text))
        return sorted(caps + self.extra_caps)

    def audio(self):
        self.mix = Mix(self.duration)
        for t, text, _, _ in self.lines:
            self.mix.add(self.voice.say(text), t, 0.9)
        self.sfx(self.mix)
        return self.mix

    def sfx(self, mix):
        pass


# ------------------------------------------------------------------ format: breath
class Breath(Clip):
    def __init__(self, spec, voice):
        super().__init__(spec, voice)
        s = spec
        self.layout = s.get("layout", "line")
        L = s["lines"]
        t = self.speak(0.25, L["intro"])
        t = self.speak(t + 0.45, L["deep"])
        t += 0.45
        nums = L.get("countdown", ["Three.", "Two.", "One."])
        self.count_marks = []
        for n, word in zip(["3", "2", "1"], nums):
            self.speak(t, word, caption=False)
            self.count_marks.append((t, n))
            t += 0.95
        self.release = t
        self.speak(t, L["hold"])
        self.count_marks.append((t, None))
        gaps = s.get("gaps", [11.5, 11.0, 10.0, 8.0])
        self.stage_times = [self.release + 0.7]
        tt = self.release
        for i, (g, line) in enumerate(zip(gaps, L["stages"])):
            tt = max(tt + g, (self.lines[-1][0] + self.lines[-1][3] + 1.0) if i else tt + g)
            self.stage_times.append(tt)
            self.speak(tt, line)
        last_end = self.lines[-1][0] + self.lines[-1][3]
        self.hb = (self.release, self.stage_times[-1])
        self.loop_back = last_end + 1.4
        self.duration = round(self.loop_back + 0.6, 2)
        self.labels = s.get("labels", ["80 YEARS", "60 YEARS", "40 YEARS", "20 YEARS"])
        self.top_label = s.get("top_label", "HOLD YOUR BREATH")
        self.ball = ball_sprite(self.ballc)
        if self.layout == "ring":
            self.CX, self.CY, self.R = 540, 900, 270
            self.angles = [0, 72, 144, 216, 288]
        else:
            self.tx, self.top, self.bot = 450, 470, 1370
            self.ys = [610, 800, 990, 1180, 1360]
            self.start_y = 505

    def caption_y(self):
        return 1340 if self.layout == "ring" else 1470

    # positions
    def pos_ring(self, ang, rad=None):
        a = math.radians(ang - 90)
        r = self.R if rad is None else rad
        return self.CX + r * math.cos(a), self.CY + r * math.sin(a)

    def progress(self, t):
        """returns ball position (x, y) and ring angle (ring only)."""
        if self.layout == "ring":
            keys = [(self.release, 0.0)] + [(st, float(a)) for st, a in zip(self.stage_times[1:], self.angles[1:])] + [(self.loop_back, 360.0)]
            if t <= self.release:
                ang = 0.0
            elif t >= self.loop_back:
                ang = 360.0
            else:
                ang = 360.0
                for (t0, a0), (t1, a1) in zip(keys, keys[1:]):
                    if t0 <= t <= t1:
                        k = (t - t0) / (t1 - t0)
                        if t1 == self.loop_back:
                            k = .5 - .5 * math.cos(math.pi * k)
                        ang = a0 + (a1 - a0) * k
                        break
            x, y = self.pos_ring(ang)
            return x, y, ang
        keys = [(0, self.start_y), (self.release, self.start_y)] + list(zip(self.stage_times, self.ys)) + [(self.loop_back, self.ys[-1]), (self.duration, self.start_y)]
        y = self.start_y
        for (t0, y0), (t1, y1) in zip(keys, keys[1:]):
            if t0 <= t <= t1:
                k = (t - t0) / (t1 - t0) if t1 > t0 else 1
                if t0 == self.release or t0 == self.loop_back:
                    k = .5 - .5 * math.cos(math.pi * k)
                y = y0 + (y1 - y0) * k
                break
        return self.tx, y, None

    def static(self):
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ov.alpha_composite(vignette())
        A = self.accent
        white = (255, 255, 255, 255)
        if self.layout == "ring":
            CX, CY, R = self.CX, self.CY, self.R
            disc = Image.new("L", (W, H), 0)
            ImageDraw.Draw(disc).ellipse((CX - R + 30, CY - R + 30, CX + R - 30, CY + R - 30), fill=110)
            dl = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            dl.putalpha(disc.filter(ImageFilter.GaussianBlur(40)))
            ov.alpha_composite(dl)
            nodes = [self.pos_ring(a) for a in self.angles]

            def shapes(d, width, r):
                d.ellipse((CX - R, CY - R, CX + R, CY + R), outline=255, width=width)
                for x, y in nodes:
                    d.ellipse((x - r, y - r, x + r, y + r), fill=255)
            ov.alpha_composite(glow_layer(lambda d: shapes(d, 30, 44), A, 22))
            big = Image.new("L", (W * 2, H * 2), 0)
            db = ImageDraw.Draw(big)
            db.ellipse((2 * (CX - R) + 7, 2 * (CY - R) + 7, 2 * (CX + R) - 7, 2 * (CY + R) - 7), outline=255, width=28)
            for x, y in nodes:
                db.ellipse((2 * x - 60, 2 * y - 60, 2 * x + 60, 2 * y + 60), fill=255)
            tint = Image.new("RGBA", (W, H), A + (255,))
            tint.putalpha(big.resize((W, H), Image.LANCZOS))
            ov.alpha_composite(tint)
            x, y = self.pos_ring(0, R + 58)
            text_shadow(ov, (x, y), self.top_label, font(FONT_BOLD, 36), white, anchor="mm")
            for lab, ang in zip(self.labels, self.angles[1:]):
                x, y = self.pos_ring(ang, R + 56)
                right = math.sin(math.radians(ang)) > 0
                parts = lab.split(" ", 1)
                if len(parts) == 2 and parts[0].isdigit():
                    text_shadow(ov, (x, y + 8), parts[0], font(FONT_BOLD, 58), white, anchor="ls" if right else "rs")
                    text_shadow(ov, (x + (2 if right else -2), y + 14), parts[1], font(FONT_BOLD, 26), (255, 255, 255, 220),
                                anchor="lt" if right else "rt")
                else:
                    text_shadow(ov, (x, y), lab, font(FONT_BOLD, 34), white, anchor="lm" if right else "rm")
        else:
            x = self.tx
            nodes = self.ys

            def shapes(d, width, r):
                d.rounded_rectangle((x - width // 2, self.top, x + width // 2, self.bot), radius=width // 2, fill=255)
                for y in nodes:
                    d.ellipse((x - r, y - r, x + r, y + r), fill=255)
            ov.alpha_composite(glow_layer(lambda d: shapes(d, 30, 44), A, 22))
            m = Image.new("L", (W, H), 0)
            shapes(ImageDraw.Draw(m), 14, 30)
            tint = Image.new("RGBA", (W, H), A + (255,))
            tint.putalpha(m)
            ov.alpha_composite(tint)
            for text, y in zip([self.top_label] + self.labels, nodes):
                text_shadow(ov, (x + 58, y), text, font(FONT_BOLD, 40), white, anchor="lm")
        draw_title(ov, self.spec["title"], A)
        return ov

    def arc_layer(self, angle, alpha):
        pad, s = 40, 2
        box = 2 * (self.R + pad)
        m = Image.new("L", (box * s, box * s), 0)
        inset = pad * s + 6
        ImageDraw.Draw(m).arc((inset, inset, box * s - inset, box * s - inset), start=-90, end=-90 + angle, fill=255, width=16)
        m = m.resize((box, box), Image.LANCZOS)
        lay = Image.new("RGBA", (box, box), self.ballc + (0,))
        lay.putalpha(Image.eval(m.filter(ImageFilter.GaussianBlur(8)), lambda v: min(255, int(v * .8 * alpha))))
        top = Image.new("RGBA", (box, box), self.ballc + (0,))
        top.putalpha(Image.eval(m, lambda v: int(v * alpha)))
        lay.alpha_composite(top)
        return lay, (self.CX - self.R - pad, self.CY - self.R - pad)

    def draw(self, fr, t):
        x, y, ang = self.progress(t)
        fade = min(1.0, max(0.0, (self.duration - 0.15 - t) / 1.5))
        if self.layout == "ring" and ang and ang > 0.5 and fade > 0:
            lay, xy = self.arc_layer(min(ang, 359.5), fade)
            fr.alpha_composite(lay, xy)
        d = ImageDraw.Draw(fr)
        node_pos = ([self.pos_ring(a) for a in self.angles] if self.layout == "ring"
                    else [(self.tx, yy) for yy in self.ys])
        node_t = [self.release if self.layout == "ring" else self.stage_times[0]] + self.stage_times[1:]
        for (nx, ny), st in zip(node_pos, node_t):
            dt = t - st
            if 0 <= dt < .7:
                r = 34 + 60 * dt
                d.ellipse((nx - r, ny - r, nx + r, ny + r), outline=(255, 255, 255, int(255 * (1 - dt / .7))), width=6)
        fr.alpha_composite(self.ball, (int(x - 100), int(y - 100)))
        if self.layout == "ring":
            centre = None
            for (t0, n), nxt in zip(self.count_marks, self.count_marks[1:] + [(1e9, None)]):
                if n and t0 <= t < nxt[0]:
                    centre = (n, "", 190)
            if t >= self.release:
                centre = (str(int(min(t, self.stage_times[-1]) - self.release)), "SECONDS", 170)
            if centre and fade > 0:
                lay = centre_number(*centre)
                if fade < 1:
                    lay = lay.copy()
                    lay.putalpha(Image.eval(lay.getchannel("A"), lambda v: int(v * fade)))
                fr.alpha_composite(lay, (self.CX - lay.width // 2, self.CY - 150))

    def sfx(self, mix):
        heartbeat(mix, *self.hb)
        for st in ([self.release] if self.layout == "ring" else [self.stage_times[0]]) + self.stage_times[1:]:
            mix.add(sfx_chime(), st)


_centre_cache = {}


def centre_number(text, sub, size):
    key = (text, sub, size)
    if key in _centre_cache:
        return _centre_cache[key]
    lay = Image.new("RGBA", (520, 300), (0, 0, 0, 0))
    f = font(FONT_BOLD, size)
    sh = Image.new("RGBA", lay.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).text((260, 140), text, font=f, fill=(0, 0, 0, 200), anchor="mm")
    lay.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)))
    ImageDraw.Draw(lay).text((260, 140), text, font=f, fill=(255, 255, 255, 255), anchor="mm")
    if sub:
        ImageDraw.Draw(lay).text((260, 225), sub, font=font(FONT_CAP, 30), fill=(255, 255, 255, 190), anchor="mm")
    _centre_cache[key] = lay
    return lay


# ------------------------------------------------------------------ format: hearing
class Hearing(Clip):
    BANDS = [(8000, "ALL AGES"), (12000, "UNDER 50"), (15000, "UNDER 40"), (16000, "UNDER 30"), (17000, "UNDER 24")]

    def __init__(self, spec, voice):
        super().__init__(spec, voice)
        L = spec["lines"]
        t = self.speak(0.25, L["intro"])
        t = self.speak(t + 0.35, L["rule"])
        t = self.speak(t + 0.35, L["go"])
        self.s0 = t + 0.5
        self.sweep = float(spec.get("sweep_seconds", 26))
        self.s1 = self.s0 + self.sweep
        self.f0, self.f1 = float(self.BANDS[0][0]), float(self.BANDS[-1][0])
        t = self.speak(self.s1 + 0.6, L["outro"])
        self.duration = round(t + 1.4, 2)
        self.extra_caps.append((self.s0, self.s1, None))  # placeholder, band captions drawn in draw()
        self.extra_caps = []
        self.ball = ball_sprite(self.ballc, 32)
        self.mx, self.mtop, self.mbot = 220, 560, 1300
        self.disclaimer = spec.get("disclaimer", "For fun only, not a medical test. Keep the volume low.")

    # the sweep spends the same time in every band, so the ladder nodes are evenly spaced
    def seg(self, t):
        k = min(1.0, max(0.0, (t - self.s0) / self.sweep))
        nb = len(self.BANDS) - 1
        i = min(nb - 1, int(k * nb))
        return i, k * nb - i

    def freq(self, t):
        i, u = self.seg(t)
        f0, f1 = self.BANDS[i][0], self.BANDS[i + 1][0]
        return f0 + (f1 - f0) * u

    def y_node(self, i):
        nb = len(self.BANDS) - 1
        return self.mbot - i / nb * (self.mbot - self.mtop)

    def y_at(self, t):
        i, u = self.seg(t)
        return self.y_node(i) + (self.y_node(i + 1) - self.y_node(i)) * u

    def caption_y(self):
        return 1470

    def static(self):
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ov.alpha_composite(vignette())
        A, x = self.accent, self.mx
        ys = [self.y_node(i) for i in range(len(self.BANDS))]

        def shapes(d, width, r):
            d.rounded_rectangle((x - width // 2, self.mtop, x + width // 2, self.mbot), radius=width // 2, fill=255)
            for y in ys:
                d.ellipse((x - r, y - r, x + r, y + r), fill=255)
        ov.alpha_composite(glow_layer(lambda d: shapes(d, 30, 40), A, 22))
        m = Image.new("L", (W, H), 0)
        shapes(ImageDraw.Draw(m), 14, 26)
        tint = Image.new("RGBA", (W, H), A + (255,))
        tint.putalpha(m)
        ov.alpha_composite(tint)
        for (f, lab), y in zip(self.BANDS, ys):
            text_shadow(ov, (x + 54, y - 4), f"{f:,} Hz", font(FONT_BOLD, 40), (255, 255, 255, 255), anchor="ls")
            text_shadow(ov, (x + 56, y + 6), lab, font(FONT_BOLD, 28), (255, 255, 255, 210), anchor="lt")
        draw_title(ov, self.spec["title"], A)
        f = font(FONT_CAP, 28)
        text_shadow(ov, (W // 2, 1610), self.disclaimer, f, (255, 255, 255, 170), anchor="mm", blur=6)
        return ov

    def draw(self, fr, t):
        f = self.freq(t)
        y = self.y_at(t)
        if t > self.s1:  # slide back to the bottom for the loop
            k = min(1.0, (t - self.s1 - 0.5) / max(0.5, self.duration - self.s1 - 0.8))
            k = max(0.0, k)
            y = self.mtop + (self.mbot - self.mtop) * (.5 - .5 * math.cos(math.pi * k))
        fr.alpha_composite(self.ball, (int(self.mx - 100), int(y - 100)))
        # big live readout + wave
        active = self.s0 <= t <= self.s1
        if active:
            # sine wave whose density grows with frequency
            d = ImageDraw.Draw(fr)
            k = (f - self.f0) / (self.f1 - self.f0)
            cycles = 3 + 9 * k
            pts = []
            for i in range(0, 361):
                xx = 560 + i
                yy = 760 + 90 * math.sin(2 * math.pi * (i / 360 * cycles) - t * 12)
                pts.append((xx - 30, yy))
            d.line(pts, fill=self.ballc + (230,), width=6, joint="curve")
            lay = centre_number(f"{int(round(f, -2)):,}", "HERTZ", 120)
            fr.alpha_composite(lay, (740 - lay.width // 2, 980))
            band = [lab for fz, lab in self.BANDS if f >= fz - 1][-1]
            cap = caption_layer(f"Still hearing it? {band.lower().capitalize()}", 44)
            fr.alpha_composite(cap, (0, 1420))

    def sfx(self, mix):
        n = int(self.sweep * SR)
        tt = np.arange(n) / SR + self.s0
        freqs = np.array([self.freq(x) for x in tt[::64]], dtype=np.float64)
        freqs = np.interp(np.arange(n), np.arange(0, n, 64)[:len(freqs)], freqs)
        phase = 2 * np.pi * np.cumsum(freqs) / SR
        tone = np.sin(phase).astype(np.float32)
        env = np.ones(n, dtype=np.float32)
        fi = int(0.4 * SR)
        env[:fi] = np.linspace(0, 1, fi)
        env[-fi:] = np.linspace(1, 0, fi)
        mix.add(tone * env, self.s0, 0.10)
        mix.add(sfx_chime(0.10), self.s1 + 0.1)


# ------------------------------------------------------------------ format: stop
class Stop(Clip):
    def __init__(self, spec, voice):
        super().__init__(spec, voice)
        L = spec["lines"]
        self.target = float(spec.get("target", 10.0))
        t = self.speak(0.25, L["intro"])
        t = self.speak(t + 0.35, L["ready"])
        self.go = t + 0.4
        self.speak(self.go, L["go"])
        self.run = self.target + float(spec.get("overrun", 2.5))
        self.t_end = self.go + self.run
        self.hide = spec.get("hide_after")          # blind mode: timer vanishes, comes back at the target
        self.t_target = self.go + self.target
        if self.hide is not None and L.get("now"):
            self.speak(self.t_target, L["now"])
        t = self.speak(self.t_end + 0.8, L["outro"])
        self.duration = round(t + 1.5, 2)
        self.CX, self.CY, self.R = 540, 930, 330

    def caption_y(self):
        return 1460

    def value(self, t):
        if t < self.go:
            return 0.0
        if t <= self.t_end:
            return t - self.go
        if t > self.duration - 0.9:
            return 0.0
        return self.run

    def static(self):
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ov.alpha_composite(vignette())
        A = self.accent
        CX, CY, R = self.CX, self.CY, self.R
        disc = Image.new("L", (W, H), 0)
        ImageDraw.Draw(disc).ellipse((CX - R + 20, CY - R + 20, CX + R - 20, CY + R - 20), fill=120)
        dl = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        dl.putalpha(disc.filter(ImageFilter.GaussianBlur(40)))
        ov.alpha_composite(dl)
        ov.alpha_composite(glow_layer(lambda d: d.ellipse((CX - R, CY - R, CX + R, CY + R), outline=255, width=26), A, 20))
        big = Image.new("L", (W * 2, H * 2), 0)
        db = ImageDraw.Draw(big)
        db.ellipse((2 * (CX - R) + 6, 2 * (CY - R) + 6, 2 * (CX + R) - 6, 2 * (CY + R) - 6), outline=255, width=24)
        for i in range(60):
            a = math.radians(i * 6 - 90)
            r1 = 2 * (R - 34) if i % 5 == 0 else 2 * (R - 24)
            db.line((2 * CX + r1 * math.cos(a), 2 * CY + r1 * math.sin(a),
                     2 * CX + 2 * (R - 12) * math.cos(a), 2 * CY + 2 * (R - 12) * math.sin(a)), fill=255, width=6 if i % 5 == 0 else 3)
        tint = Image.new("RGBA", (W, H), A + (255,))
        tint.putalpha(big.resize((W, H), Image.LANCZOS))
        ov.alpha_composite(tint)
        draw_title(ov, self.spec["title"], A)
        text_shadow(ov, (CX, CY + 150), self.spec.get("subtitle", "PAUSE THE VIDEO!"), font(FONT_BOLD, 36), (255, 255, 255, 220), anchor="mm")
        return ov

    def hidden(self, t):
        return self.hide is not None and self.go + float(self.hide) <= t < self.t_target

    def draw(self, fr, t):
        v = self.value(t)
        CX, CY, R = self.CX, self.CY, self.R
        hidden = self.hidden(t)
        # sweeping hand: one full turn per target seconds
        a = math.radians((v / self.target) * 360 - 90)
        hx, hy = CX + (R - 52) * math.cos(a), CY + (R - 52) * math.sin(a)
        if not hidden:
            fr.alpha_composite(self.ball_small, (int(hx - 100), int(hy - 100)))
        txt = "??.??" if hidden else f"{v:05.2f}"
        f = font(FONT_BOLD, 200)
        flash = self.t_end <= t <= self.t_end + 0.6 and int((t - self.t_end) * 8) % 2 == 0
        if self.hide is not None:
            flash = self.t_target <= t <= self.t_target + 0.8 and int((t - self.t_target) * 8) % 2 == 0
        col = self.ballc + (255,) if flash else (255, 255, 255, 255)
        lay = Image.new("RGBA", (760, 260), (0, 0, 0, 0))
        sh = Image.new("RGBA", lay.size, (0, 0, 0, 0))
        ImageDraw.Draw(sh).text((380, 130), txt, font=f, fill=(0, 0, 0, 210), anchor="mm")
        lay.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)))
        ImageDraw.Draw(lay).text((380, 130), txt, font=f, fill=col, anchor="mm")
        fr.alpha_composite(lay, (CX - 380, CY - 150))

    @property
    def ball_small(self):
        if not hasattr(self, "_bs"):
            self._bs = ball_sprite(self.ballc, 22)
        return self._bs

    def sfx(self, mix):
        s = 1
        last = self.run if self.hide is None else float(self.hide)
        while s <= last + 1e-6:
            mix.add(sfx_tick(), self.go + s)
            s += 1
        mix.add(sfx_chime(0.14), self.t_end if self.hide is None else self.t_target)


# ------------------------------------------------------------------ format: oddcolor
class OddColor(Clip):
    GRIDS = [3, 4, 5, 5, 6, 7]
    DELTAS = [0.16, 0.12, 0.09, 0.07, 0.05, 0.035]

    def __init__(self, spec, voice):
        super().__init__(spec, voice)
        L = spec["lines"]
        rnd = random.Random(self.seed)
        vs = spec.get("view_seconds", 3.2)
        self.views = [float(x) for x in vs] if isinstance(vs, list) else [float(vs)] * 6
        self.view = self.views[0]
        self.reveal = 1.0
        t = self.speak(0.25, L["intro"])
        t += 0.4
        self.levels = []
        for i, line in enumerate(L["levels"][:6]):
            n = self.GRIDS[i]
            hue = rnd.random()
            sat = rnd.uniform(0.55, 0.8)
            val = rnd.uniform(0.55, 0.75)
            odd = rnd.randrange(n * n)
            base = tuple(int(c * 255) for c in colorsys.hsv_to_rgb(hue, sat, val))
            oddc = tuple(int(c * 255) for c in colorsys.hsv_to_rgb(hue, sat * (1 - self.DELTAS[i] * .6), min(1, val + self.DELTAS[i])))
            end_line = self.speak(t, line)
            v0 = t
            view = self.views[min(i, len(self.views) - 1)]
            self.levels.append(dict(n=n, base=base, odd=odd, oddc=oddc, t0=v0, t1=v0 + view, t2=v0 + view + self.reveal, view=view))
            t = max(v0 + view + self.reveal, end_line + 0.3)
        t = self.speak(t + 0.2, L["outro"])
        self.duration = round(t + 1.3, 2)
        self.GX, self.GY, self.GS = 110, 560, 860
        self._tiles = {}

    def caption_y(self):
        return 1530

    def static(self):
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ov.alpha_composite(vignette())
        draw_title(ov, self.spec["title"], self.accent)
        d = ImageDraw.Draw(ov)
        g = 18
        d.rounded_rectangle((self.GX - g, self.GY - g, self.GX + self.GS + g, self.GY + self.GS + g), radius=36,
                            fill=(10, 8, 14, 170), outline=self.accent + (255,), width=6)
        return ov

    def tiles(self, li, reveal):
        key = (li, reveal)
        if key in self._tiles:
            return self._tiles[key]
        L = self.levels[li]
        n, gap = L["n"], 12
        size = (self.GS - gap * (n - 1)) / n
        lay = Image.new("RGBA", (self.GS, self.GS), (0, 0, 0, 0))
        d = ImageDraw.Draw(lay)
        for k in range(n * n):
            r, c = divmod(k, n)
            x0, y0 = c * (size + gap), r * (size + gap)
            col = L["oddc"] if k == L["odd"] else L["base"]
            if reveal and k != L["odd"]:
                col = tuple(int(v * 0.45) for v in col)
            d.rounded_rectangle((x0, y0, x0 + size, y0 + size), radius=int(size * 0.14), fill=col + (255,))
            if reveal and k == L["odd"]:
                d.rounded_rectangle((x0 - 8, y0 - 8, x0 + size + 8, y0 + size + 8), radius=int(size * 0.18),
                                    outline=(255, 255, 255, 255), width=10)
        self._tiles[key] = lay
        return lay

    def draw(self, fr, t):
        cur = None
        for i, L in enumerate(self.levels):
            if L["t0"] <= t < L["t2"]:
                cur = i
        if cur is None:
            return
        L = self.levels[cur]
        reveal = t >= L["t1"]
        fr.alpha_composite(self.tiles(cur, reveal), (self.GX, self.GY))
        d = ImageDraw.Draw(fr)
        # level badge + countdown bar
        fr.alpha_composite(self.badge(cur), (0, 440))
        bx0, bx1, by = self.GX, self.GX + self.GS, self.GY + self.GS + 60
        d.rounded_rectangle((bx0, by - 9, bx1, by + 9), radius=9, fill=(255, 255, 255, 60))
        k = 1 - min(1, (t - L["t0"]) / L["view"]) if not reveal else 0
        if k > 0:
            d.rounded_rectangle((bx0, by - 9, bx0 + (bx1 - bx0) * k, by + 9), radius=9, fill=self.ballc + (255,))

    def badge(self, i):
        if not hasattr(self, "_badges"):
            self._badges = {}
        if i not in self._badges:
            lay = Image.new("RGBA", (W, 80), (0, 0, 0, 0))
            text_shadow(lay, (W // 2, 40), f"LEVEL {i + 1}", font(FONT_BOLD, 44), (255, 255, 255, 255), anchor="mm", blur=6)
            self._badges[i] = lay
        return self._badges[i]

    def sfx(self, mix):
        for L in self.levels:
            mix.add(sfx_whoosh(), L["t0"] - 0.1)
            s = L["t0"] + 1
            while s < L["t1"] - 0.01:
                mix.add(sfx_tick(0.12), s)
                s += 1
            mix.add(sfx_chime(0.10), L["t1"])


# ------------------------------------------------------------------ shared helpers for the newer formats
def ease(k):
    k = min(1.0, max(0.0, k))
    return .5 - .5 * math.cos(math.pi * k)


def lift_env(t, a, b, ramp=0.3):
    """0 outside [a, b], eased up/down over `ramp` seconds at the edges."""
    if t < a or t > b:
        return 0.0
    return min(ease((t - a) / ramp), ease((b - t) / ramp))


_badge_cache = {}


def badge_layer(text, size=44):
    key = (text, size)
    if key not in _badge_cache:
        lay = Image.new("RGBA", (W, 90), (0, 0, 0, 0))
        text_shadow(lay, (W // 2, 45), text, font(FONT_BOLD, size), (255, 255, 255, 255), anchor="mm", blur=6)
        _badge_cache[key] = lay
    return _badge_cache[key]


_label_cache = {}


def label_layer(text, size, fill, blur=6):
    """small cached text sprite with a soft shadow, centred on its own canvas."""
    key = (text, size, tuple(fill), blur)
    if key not in _label_cache:
        f = font(FONT_BOLD, size)
        w_, h_ = int(f.getlength(text)) + 4 * blur + 20, int(size * 1.4) + 4 * blur
        lay = Image.new("RGBA", (w_, h_), (0, 0, 0, 0))
        text_shadow(lay, (w_ // 2, h_ // 2), text, f, tuple(fill), anchor="mm", blur=blur)
        _label_cache[key] = lay
    return _label_cache[key]


def put(fr, lay, cx, cy):
    fr.alpha_composite(lay, (int(cx - lay.width / 2), int(cy - lay.height / 2)))


def bar(fr, x0, x1, y, k, color):
    d = ImageDraw.Draw(fr, "RGBA")
    d.rounded_rectangle((x0, y - 9, x1, y + 9), radius=9, fill=(255, 255, 255, 60))
    if k > 0:
        d.rounded_rectangle((x0, y - 9, x0 + (x1 - x0) * k, y + 9), radius=9, fill=tuple(color) + (255,))


def panel(ov, box, accent, fill=(10, 8, 14, 170)):
    ImageDraw.Draw(ov).rounded_rectangle(box, radius=36, fill=fill, outline=tuple(accent) + (255,), width=6)


NUM_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]


# ------------------------------------------------------------------ format: stare (afterimage)
class Stare(Clip):
    """Stare at the dot for N seconds, then the screen goes blank and the picture comes back as an afterimage.
    picture "scene": a landscape drawn in inverted colours (the afterimage shows it in natural colours).
    picture "orb": one big saturated disc on grey (the afterimage shows the complementary colour)."""
    PX, PY, PS = 110, 470, 860

    def __init__(self, spec, voice):
        super().__init__(spec, voice)
        L = spec["lines"]
        self.picture = spec.get("picture", "scene")
        self.stare_s = float(spec.get("stare_seconds", 20))
        self.blank_s = float(spec.get("blank_seconds", 9))
        self.blank_col = tuple(spec.get("blank", (232, 232, 232)))
        t = self.speak(0.25, L["intro"])
        t = self.speak(t + 0.3, L["start"])
        self.s0 = t + 0.2
        self.s1 = self.s0 + self.stare_s
        last = t
        for off, text in L.get("during", []):
            last = self.speak(max(self.s0 + off, last + 0.4), text)
        self.speak(self.s1 + 0.15, L["switch"])
        last = self.lines[-1][0] + self.lines[-1][3]
        for off, text in L.get("blank_lines", []):
            last = self.speak(max(self.s1 + off, last + 0.4), text)
        self.b1 = max(self.s1 + self.blank_s, last + 0.5)
        t = self.speak(self.b1 + 0.4, L["outro"])
        self.duration = round(t + 1.3, 2)
        self.pic = self.make_picture(random.Random(self.seed))
        self.dot = (self.PX + self.PS // 2, self.PY + self.PS // 2)

    def make_picture(self, rnd):
        S = self.PS
        if self.picture == "orb":
            img = Image.new("RGB", (S, S), self.blank_col)
            col = tuple(self.spec.get("orb_color", (235, 30, 45)))
            r = S * 0.36
            ImageDraw.Draw(img).ellipse((S / 2 - r, S / 2 - r, S / 2 + r, S / 2 + r), fill=col)
        else:
            from PIL import ImageOps
            img = gradient([(0, (20, 90, 215)), (.62, (140, 200, 255)), (1, (170, 215, 255))], S, S)
            d = ImageDraw.Draw(img)
            sx, sy, sr = S * rnd.uniform(.62, .78), S * rnd.uniform(.2, .3), S * .1
            d.ellipse((sx - sr, sy - sr, sx + sr, sy + sr), fill=(255, 214, 30))
            for base, amp, col in [(.62, .07, (70, 175, 70)), (.76, .05, (25, 120, 40))]:
                ph = rnd.uniform(0, 6.28)
                pts = [(0, S)] + [(x, S * base + S * amp * math.sin(x / S * 5 + ph)) for x in range(0, S + 20, 20)] + [(S, S)]
                d.polygon(pts, fill=col)
            tx = S * rnd.choice([.2, .26])
            d.rectangle((tx - S * .025, S * .5, tx + S * .025, S * .74), fill=(110, 65, 25))
            for ox, oy, r in [(0, .38, .13), (-.08, .46, .1), (.08, .46, .1)]:
                d.ellipse((tx + S * (ox - r), S * (oy - r), tx + S * (ox + r), S * (oy + r)), fill=(30, 150, 45))
            for _ in range(5):
                fx, fy = S * rnd.uniform(.45, .95), S * rnd.uniform(.82, .95)
                d.ellipse((fx - S * .022, fy - S * .022, fx + S * .022, fy + S * .022), fill=(235, 30, 40))
            img = ImageOps.invert(img)
        m = Image.new("L", (S, S), 0)
        ImageDraw.Draw(m).rounded_rectangle((0, 0, S - 1, S - 1), radius=36, fill=255)
        lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        lay.paste(img, (0, 0), m)
        return lay

    def caption_y(self):
        return 1520

    def static(self):
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ov.alpha_composite(vignette())
        draw_title(ov, self.spec["title"], self.accent)
        return ov

    def draw_dot(self, fr):
        d = ImageDraw.Draw(fr)
        x, y = self.dot
        d.ellipse((x - 15, y - 15, x + 15, y + 15), fill=(255, 255, 255, 255))
        d.ellipse((x - 10, y - 10, x + 10, y + 10), fill=(0, 0, 0, 255))

    def draw(self, fr, t):
        if self.s1 <= t < self.b1:
            fr.paste(self.blank_col + (255,), (0, 0, W, H))
            self.draw_dot(fr)
            return
        if t >= self.b1 and t < self.b1 + 0.6:  # fade back in from the blank screen
            fr.alpha_composite(self.pic, (self.PX, self.PY))
            self.draw_dot(fr)
            blank = Image.new("RGBA", (W, H), self.blank_col + (int(255 * (1 - (t - self.b1) / 0.6)),))
            fr.alpha_composite(blank)
            return
        fr.alpha_composite(self.pic, (self.PX, self.PY))
        self.draw_dot(fr)
        if self.s0 <= t < self.s1:
            k = 1 - (t - self.s0) / self.stare_s
            bar(fr, self.PX, self.PX + self.PS - 110, self.PY + self.PS + 55, k, self.ballc)
            left = int(math.ceil(self.s1 - t))
            put(fr, label_layer(str(left), 54, (255, 255, 255, 255)), self.PX + self.PS - 40, self.PY + self.PS + 55)

    def sfx(self, mix):
        s = self.s0 + 1
        while s < self.s1 - 0.01:
            mix.add(sfx_tick(0.07), s)
            s += 1
        mix.add(sfx_chime(0.12), self.s1)


# ------------------------------------------------------------------ format: cups (shell game)
def cup_sprite(color, w=260, h=290):
    S = 3
    m = Image.new("L", (w * S, h * S), 0)
    d = ImageDraw.Draw(m)
    tw, bw = 150, 236
    d.polygon([((w - tw) / 2 * S, 26 * S), ((w + tw) / 2 * S, 26 * S), ((w + bw) / 2 * S, 272 * S), ((w - bw) / 2 * S, 272 * S)], fill=255)
    d.ellipse(((w - tw) / 2 * S, 8 * S, (w + tw) / 2 * S, 44 * S), fill=255)
    d.ellipse(((w - bw) / 2 * S, 256 * S, (w + bw) / 2 * S, 288 * S), fill=255)
    m = m.resize((w, h), Image.LANCZOS)
    xs = np.linspace(0, 1, w)
    f = 0.55 + 0.4 * np.clip(1 - np.abs(xs - 0.5) * 1.7, 0, 1) + 0.45 * np.exp(-((xs - 0.35) / 0.05) ** 2)
    arr = np.zeros((h, w, 4), np.float32)
    for c in range(3):
        arr[..., c] = color[c] * f[None, :]
    arr[252:, :, :3] *= 0.72
    arr[:30, :, :3] *= 0.85
    arr[..., :3] = np.clip(arr[..., :3], 0, 255)
    arr[..., 3] = np.array(m)
    return Image.fromarray(arr.astype(np.uint8), "RGBA")


class Cups(Clip):
    SLOTS = [230, 540, 850]
    BASE = 1160      # y of the cup rims (table)
    LIFT = 230

    def __init__(self, spec, voice):
        super().__init__(spec, voice)
        L = spec["lines"]
        rnd = random.Random(self.seed)
        rounds = spec.get("rounds", [[4, .62], [6, .46], [9, .33]])
        self.pick_s = float(spec.get("pick_seconds", 2.6))
        t = self.speak(0.25, L["intro"])
        slots = [0, 1, 2]                  # slots[cup] = slot index
        self.ball_cup = rnd.randrange(3)
        self.rounds = []
        prev = None
        for i, (n, d) in enumerate(rounds):
            t0 = t + 0.4
            end = self.speak(t0, L["rounds"][i])
            show0, show1 = t0 + 0.2, t0 + 2.0
            tt = max(show1 + 0.25, end + 0.1)
            swaps, states = [], [list(slots)]
            for _ in range(n):
                while True:
                    a, b = rnd.sample(range(3), 2)
                    if tuple(sorted((a, b))) != prev or rnd.random() < .25:
                        break
                prev = tuple(sorted((a, b)))
                swaps.append((tt, tt + d, a, b))
                slots = [b if s == a else a if s == b else s for s in slots]
                states.append(list(slots))
                tt += d + 0.05
            sw1 = tt
            pend = self.speak(sw1 + 0.15, L["pick"][i % len(L["pick"])])
            reveal = max(sw1 + 0.15 + self.pick_s, pend + 0.35)
            where = slots[self.ball_cup] + 1
            rline = L.get("reveal", "Cup {n}!").format(n=NUM_WORDS[where])
            rend = self.speak(reveal + 0.15, rline)
            r1 = max(reveal + 1.9, rend + 0.3)
            self.rounds.append(dict(t0=t0, show0=show0, show1=show1, swaps=swaps, states=states, sw1=sw1,
                                    reveal=reveal, r1=r1, where=where))
            t = r1
        t = self.speak(t + 0.3, L["outro"])
        self.duration = round(t + 1.3, 2)
        self.cup = cup_sprite(tuple(spec.get("cup", self.accent)))
        self.ball = ball_sprite(self.ballc, 40)
        sh = Image.new("L", (300, 80), 0)
        ImageDraw.Draw(sh).ellipse((20, 15, 280, 65), fill=150)
        self.shadow = Image.new("RGBA", (300, 80), (0, 0, 0, 0))
        self.shadow.putalpha(sh.filter(ImageFilter.GaussianBlur(10)))

    def caption_y(self):
        return 1500

    def static(self):
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ov.alpha_composite(vignette())
        draw_title(ov, self.spec["title"], self.accent)
        g = Image.new("L", (W, H), 0)
        ImageDraw.Draw(g).ellipse((40, self.BASE - 60, W - 40, self.BASE + 110), fill=120)
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        lay.putalpha(g.filter(ImageFilter.GaussianBlur(30)))
        ov.alpha_composite(lay)
        return ov

    def state(self, t):
        R = self.rounds[0]
        for r in self.rounds:
            if t >= r["t0"] - 0.3:
                R = r
        SL = self.SLOTS
        slots = R["states"][0]
        pos = [[SL[slots[c]], 0.0] for c in range(3)]
        front = [False] * 3
        for k, (a0, a1, sa, sb) in enumerate(R["swaps"]):
            if t >= a1:
                slots = R["states"][k + 1]
                pos = [[SL[slots[c]], 0.0] for c in range(3)]
            elif t >= a0:
                u = ease((t - a0) / (a1 - a0))
                for c in range(3):
                    if slots[c] == sa:
                        pos[c] = [SL[sa] + (SL[sb] - SL[sa]) * u, -110 * math.sin(math.pi * u)]
                    elif slots[c] == sb:
                        pos[c] = [SL[sb] + (SL[sa] - SL[sb]) * u, 40 * math.sin(math.pi * u)]
                        front[c] = True
                break
            else:
                break
        lift = [0.0] * 3
        lift[self.ball_cup] = lift_env(t, R["show0"], R["show1"])
        rv = lift_env(t, R["reveal"], R["r1"])
        lift = [max(l, rv) for l in lift]
        return R, pos, lift, front

    def draw(self, fr, t):
        R, pos, lift, front = self.state(t)
        for c in range(3):
            x = pos[c][0]
            fr.alpha_composite(self.shadow, (int(x - 150), self.BASE - 30))
        bx = pos[self.ball_cup][0]
        if lift[self.ball_cup] > 0.02:
            fr.alpha_composite(self.ball, (int(bx - 100), self.BASE - 46 - 100))
        order = sorted(range(3), key=lambda c: front[c])
        for c in order:
            x, dy = pos[c]
            y = self.BASE + dy - self.LIFT * lift[c]
            fr.alpha_composite(self.cup, (int(x - self.cup.width / 2), int(y - 280)))
        picking = R["sw1"] <= t < R["reveal"]
        for i, x in enumerate(self.SLOTS):
            hot = picking or (R["reveal"] <= t < R["r1"] and i + 1 == R["where"])
            col = self.ballc + (255,) if hot else (255, 255, 255, 150)
            put(fr, label_layer(str(i + 1), 76 if hot else 60, col), x, self.BASE + 95)
        if picking:
            k = 1 - (t - R["sw1"]) / max(0.1, R["reveal"] - R["sw1"])
            bar(fr, 140, W - 140, self.BASE + 190, k, self.ballc)
        ri = self.rounds.index(R)
        if t >= R["t0"] - 0.3:
            fr.alpha_composite(badge_layer(f"ROUND {ri + 1}"), (0, 470))

    def sfx(self, mix):
        for R in self.rounds:
            mix.add(sfx_whoosh(0.06), R["show0"])
            for a0, a1, _, _ in R["swaps"]:
                mix.add(sfx_thump(180, .12, .10), a1 - 0.02)
            s = R["sw1"] + 1
            while s < R["reveal"] - 0.01:
                mix.add(sfx_tick(0.12), s)
                s += 1
            mix.add(sfx_chime(0.11), R["reveal"])


# ------------------------------------------------------------------ format: stroop (say the colour, not the word)
STROOP_COLORS = {"RED": (240, 50, 50), "BLUE": (50, 120, 255), "GREEN": (40, 205, 85), "YELLOW": (255, 220, 0),
                 "PURPLE": (175, 85, 255), "ORANGE": (255, 140, 25), "PINK": (255, 105, 205)}


class Stroop(Clip):
    PANEL = (110, 560, 970, 1260)

    def __init__(self, spec, voice):
        super().__init__(spec, voice)
        L = spec["lines"]
        rnd = random.Random(self.seed)
        names = spec.get("colors", ["RED", "BLUE", "GREEN", "YELLOW", "PURPLE", "ORANGE"])
        rounds = spec.get("rounds", [[6, 1.6], [8, 1.1], [10, 0.75]])
        self.hint = spec.get("hint", "SAY THE COLOR")
        t = self.speak(0.25, L["intro"])
        self.rounds, self.words = [], []
        pw = pi = None
        for i, (n, d) in enumerate(rounds):
            end = self.speak(t + 0.4, L["rounds"][i])
            s = end + 0.35
            for k in range(n):
                while True:
                    w_, ink = rnd.sample(names, 2)
                    if w_ != pw and ink != pi:
                        break
                pw, pi = w_, ink
                self.words.append(dict(t0=s, t1=s + d - 0.08, word=w_, ink=ink, round=i, k=k, n=n))
                s += d
            self.rounds.append(dict(t0=end - 0.3, t1=s))
            t = s + 0.3
        t = self.speak(t + 0.2, L["outro"])
        self.duration = round(t + 1.3, 2)
        self._wl = {}

    def caption_y(self):
        return 1500

    def static(self):
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ov.alpha_composite(vignette())
        draw_title(ov, self.spec["title"], self.accent)
        panel(ov, self.PANEL, self.accent, fill=(16, 14, 22, 225))
        text_shadow(ov, (W // 2, self.PANEL[1] + 70), self.hint, font(FONT_BOLD, 36), (255, 255, 255, 140), anchor="mm", blur=4)
        return ov

    def word_layer(self, word, ink):
        key = (word, ink)
        if key not in self._wl:
            lay = Image.new("RGBA", (860, 300), (0, 0, 0, 0))
            ImageDraw.Draw(lay).text((430, 150), word, font=font(FONT_BOLD, 160), fill=STROOP_COLORS[ink] + (255,), anchor="mm")
            self._wl[key] = lay
        return self._wl[key]

    def draw(self, fr, t):
        cur = None
        for w_ in self.words:
            if w_["t0"] <= t < w_["t1"]:
                cur = w_
        rnd_i = None
        for i, r in enumerate(self.rounds):
            if r["t0"] <= t < r["t1"] + 0.3:
                rnd_i = i
        if rnd_i is not None:
            fr.alpha_composite(badge_layer(f"ROUND {rnd_i + 1}"), (0, 450))
        if cur:
            lay = self.word_layer(cur["word"], cur["ink"])
            k = min(1.0, (t - cur["t0"]) / 0.12)
            if k < 1:
                s = 0.85 + 0.15 * k
                lay = lay.resize((int(860 * s), int(300 * s)), Image.BILINEAR)
            cx, cy = W // 2, (self.PANEL[1] + self.PANEL[3]) // 2 + 20
            fr.alpha_composite(lay, (cx - lay.width // 2, cy - lay.height // 2))
            d = ImageDraw.Draw(fr, "RGBA")
            n = cur["n"]
            gap = min(60, 760 // max(1, n - 1))
            x0 = W // 2 - gap * (n - 1) / 2
            for j in range(n):
                x, y = x0 + j * gap, self.PANEL[3] - 60
                r = 10 if j == cur["k"] else 8
                fill = self.ballc + (255,) if j <= cur["k"] else (255, 255, 255, 70)
                d.ellipse((x - r, y - r, x + r, y + r), fill=fill)

    def sfx(self, mix):
        for w_ in self.words:
            mix.add(sfx_tick(0.10), w_["t0"])


# ------------------------------------------------------------------ format: whichcolor (find the red one in black and white)
def _lum(c):
    return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]


def colour_at_lum(h, s, target):
    best = None
    for s_ in [s, s * .8, s * .6]:
        for i in range(0, 1001):
            v = i / 1000
            c = tuple(int(round(x * 255)) for x in colorsys.hsv_to_rgb(h, s_, v))
            e = abs(_lum(c) - target)
            if best is None or e < best[0]:
                best = (e, c)
        if best[0] < 1.5:
            break
    return best[1]


def shape_mask(kind, size):
    S = 3
    s = size * S
    m = Image.new("L", (s, s), 0)
    d = ImageDraw.Draw(m)
    if kind == "heart":
        pts = []
        for i in range(240):
            a = 2 * math.pi * i / 240
            x = 16 * math.sin(a) ** 3
            y = 13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)
            pts.append((s / 2 + x / 17 * s * .48, s * .46 - y / 17 * s * .48))
        d.polygon(pts, fill=255)
    elif kind == "star":
        pts = []
        for k in range(10):
            r = .49 if k % 2 == 0 else .21
            a = math.radians(-90 + 36 * k)
            pts.append((s / 2 + r * s * math.cos(a), s * .54 + r * s * math.sin(a)))
        d.polygon(pts, fill=255)
    elif kind == "balloon":
        d.ellipse((s * .2, s * .02, s * .8, s * .76), fill=255)
        d.polygon([(s * .45, s * .8), (s * .55, s * .8), (s * .5, s * .72)], fill=255)
        d.line([(s * .5, s * .8), (s * .46, s * .88), (s * .54, s * .97)], fill=255, width=4 * S)
    else:  # ball
        d.ellipse((s * .06, s * .06, s * .94, s * .94), fill=255)
    return m.resize((size, size), Image.LANCZOS)


def shaded_object(color, mask):
    size = mask.size[0]
    yy, xx = np.mgrid[0:size, 0:size] / size
    dark = np.clip((xx + yy - 0.95) * 0.5, 0, 0.4)
    hl = np.exp(-(((xx - 0.37) ** 2 + (yy - 0.3) ** 2) / 0.01)) * 0.5
    arr = np.zeros((size, size, 4), np.float32)
    for c in range(3):
        v = color[c] * (1 - dark)
        arr[..., c] = v + (255 - v) * hl
    arr[..., 3] = np.array(mask)
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")


class WhichColor(Clip):
    PX, PY, PS = 110, 520, 860
    TARGETS = {"RED": (0.0, .82, 1.0), "GREEN": (.36, .85, .75), "BLUE": (.62, .85, 1.0)}
    DECOY_HUES = [.08, .14, .33, .5, .58, .66, .75, .83, .92]

    def __init__(self, spec, voice):
        super().__init__(spec, voice)
        L = spec["lines"]
        rnd = random.Random(self.seed)
        self.view = float(spec.get("view_seconds", 4.0))
        t = self.speak(0.25, L["intro"])
        self.rounds = []
        for i, R in enumerate(spec["rounds"]):
            tgt = R.get("target", "RED")
            h, s, v = self.TARGETS[tgt]
            tc = tuple(int(x * 255) for x in colorsys.hsv_to_rgb(h, s, v))
            lt = _lum(tc)
            hues = [x for x in self.DECOY_HUES if min(abs(x - h), 1 - abs(x - h)) > .1]
            while True:
                pick = rnd.sample(hues, 3)
                if all(min(abs(a - b), 1 - abs(a - b)) >= .15 for a in pick for b in pick if a != b):
                    break
            cols = [colour_at_lum(hh, rnd.uniform(.7, .9), lt + rnd.uniform(-9, 9)) for hh in pick]
            where = rnd.randrange(4)
            cols.insert(where, tc)
            t0 = t + 0.35
            end = self.speak(t0, L["rounds"][i])
            v1 = max(t0 + self.view, end + 0.3) + 1.2
            reveal = v1
            rend = self.speak(reveal + 0.2, L.get("reveal", "Number {n}!").format(n=NUM_WORDS[where + 1]))
            r1 = max(reveal + 2.0, rend + 0.4)
            gray, colour = self.make_panels(R.get("shape", "heart"), cols, where)
            self.rounds.append(dict(t0=t0, vstart=end + 0.1, reveal=reveal, r1=r1, where=where, gray=gray, colour=colour))
            t = r1
        t = self.speak(t + 0.3, L["outro"])
        self.duration = round(t + 1.3, 2)

    def make_panels(self, shape, cols, where):
        S, cell, osz = self.PS, self.PS // 2, 300
        mask = shape_mask(shape, osz)
        colour = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        for i, c in enumerate(cols):
            r, k = divmod(i, 2)
            obj = shaded_object(c, mask)
            colour.alpha_composite(obj, (k * cell + (cell - osz) // 2, r * cell + (cell - osz) // 2 + 10))
        g = colour.convert("LA").convert("RGBA")
        out = []
        for img in (g, colour):
            lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
            d = ImageDraw.Draw(lay)
            d.rounded_rectangle((0, 0, S - 1, S - 1), radius=36, fill=(222, 222, 226, 255))
            d.line((S // 2, 30, S // 2, S - 30), fill=(190, 190, 196, 255), width=4)
            d.line((30, S // 2, S - 30, S // 2), fill=(190, 190, 196, 255), width=4)
            lay.alpha_composite(img)
            d = ImageDraw.Draw(lay)
            for i in range(4):
                r, k = divmod(i, 2)
                x, y = k * cell + 52, r * cell + 52
                d.ellipse((x - 32, y - 32, x + 32, y + 32), fill=(30, 30, 36, 255))
                d.text((x, y + 2), str(i + 1), font=font(FONT_BOLD, 40), fill=(255, 255, 255, 255), anchor="mm")
            out.append(lay)
        return out

    def caption_y(self):
        return 1540

    def static(self):
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ov.alpha_composite(vignette())
        draw_title(ov, self.spec["title"], self.accent)
        return ov

    def draw(self, fr, t):
        R = self.rounds[0]
        for r in self.rounds:
            if t >= r["t0"] - 0.3:
                R = r
        if t > self.rounds[-1]["r1"] + 0.4:
            R = self.rounds[0]          # loop back to the opening picture
            k = 0.0
        else:
            k = min(1.0, max(0.0, (t - R["reveal"]) / 0.7))
        img = R["gray"] if k <= 0 else R["colour"] if k >= 1 else Image.blend(R["gray"], R["colour"], k)
        fr.alpha_composite(img, (self.PX, self.PY))
        if k >= 1:
            cell = self.PS // 2
            r, c = divmod(R["where"], 2)
            x0, y0 = self.PX + c * cell, self.PY + r * cell
            d = ImageDraw.Draw(fr)
            d.rounded_rectangle((x0 + 8, y0 + 8, x0 + cell - 8, y0 + cell - 8), radius=30, outline=self.ballc + (255,), width=12)
        if R["vstart"] <= t < R["reveal"]:
            kk = 1 - (t - R["vstart"]) / max(0.1, R["reveal"] - R["vstart"])
            bar(fr, self.PX, self.PX + self.PS, self.PY + self.PS + 60, kk, self.ballc)
        i = self.rounds.index(R)
        if t <= self.rounds[-1]["r1"] + 0.4:
            fr.alpha_composite(badge_layer(f"ROUND {i + 1}"), (0, 420))

    def sfx(self, mix):
        for R in self.rounds:
            mix.add(sfx_whoosh(0.06), R["t0"] - 0.1)
            s = R["vstart"] + 1
            while s < R["reveal"] - 0.01:
                mix.add(sfx_tick(0.12), s)
                s += 1
            mix.add(sfx_chime(0.12), R["reveal"])


# ------------------------------------------------------------------ format: memory (digit span)
class Memory(Clip):
    PANEL = (110, 540, 970, 1260)

    def __init__(self, spec, voice):
        super().__init__(spec, voice)
        L = spec["lines"]
        rnd = random.Random(self.seed)
        sizes = spec.get("levels", [4, 5, 6, 7])
        dt = float(spec.get("digit_seconds", 0.8))
        self.recall_s = float(spec.get("recall_seconds", 3.0))
        t = self.speak(0.25, L["intro"])
        self.levels = []
        for i, n in enumerate(sizes):
            t0 = t + 0.35
            end = self.speak(t0, L["levels"][i])
            digits = []
            while len(digits) < n:
                x = rnd.randrange(10)
                if not digits or x != digits[-1]:
                    digits.append(x)
            s = end + 0.4
            shows = [(s + k * dt, s + (k + 1) * dt - 0.14) for k in range(n)]
            r0 = s + n * dt + 0.1
            if i == 0 and L.get("recall"):
                rend = self.speak(r0, L["recall"])
                r1 = max(r0 + self.recall_s, rend + 0.5)
            else:
                r1 = r0 + self.recall_s
            rv1 = r1 + 2.2
            self.levels.append(dict(t0=t0, digits=digits, shows=shows, r0=r0, r1=r1, rv1=rv1))
            t = rv1
        t = self.speak(t + 0.3, L["outro"])
        self.duration = round(t + 1.3, 2)

    def caption_y(self):
        return 1500

    def static(self):
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ov.alpha_composite(vignette())
        draw_title(ov, self.spec["title"], self.accent)
        panel(ov, self.PANEL, self.accent)
        return ov

    def boxes(self, fr, digits, reveal):
        n = len(digits)
        gap = 14
        bw = min(130, (800 - gap * (n - 1)) / n)
        x0 = W / 2 - (bw * n + gap * (n - 1)) / 2
        cy = (self.PANEL[1] + self.PANEL[3]) / 2
        lay = Image.new("RGBA", (W, 400), (0, 0, 0, 0))
        oy = int(cy) - 200
        cy = 200
        d = ImageDraw.Draw(lay)
        f = font(FONT_BOLD, int(bw * 0.72))
        for k, dg in enumerate(digits):
            x = x0 + k * (bw + gap)
            d.rounded_rectangle((x, cy - bw * .7, x + bw, cy + bw * .7), radius=18,
                                fill=(255, 255, 255, 30), outline=(self.ballc if reveal else (255, 255, 255)) + (255,), width=5)
            d.text((x + bw / 2, cy), str(dg) if reveal else "?", font=f,
                   fill=(self.ballc + (255,)) if reveal else (255, 255, 255, 170), anchor="mm")
        fr.alpha_composite(lay, (0, oy))

    def draw(self, fr, t):
        Lv = None
        for i, l in enumerate(self.levels):
            if l["t0"] - 0.3 <= t < l["rv1"]:
                Lv = (i, l)
        if Lv is None:
            return
        i, l = Lv
        n = len(l["digits"])
        fr.alpha_composite(badge_layer(f"LEVEL {i + 1}  ·  {n} DIGITS", 40), (0, 445))
        cx, cy = W // 2, (self.PANEL[1] + self.PANEL[3]) // 2
        for k, (a, b) in enumerate(l["shows"]):
            if a <= t < b:
                s = min(1.0, (t - a) / 0.1)
                put(fr, label_layer(str(l["digits"][k]), int(300 + 60 * round(s, 1)), (255, 255, 255, 255), 8), cx, cy)
                d = ImageDraw.Draw(fr, "RGBA")
                for j in range(n):
                    x = cx + (j - (n - 1) / 2) * 44
                    d.ellipse((x - 9, self.PANEL[3] - 69, x + 9, self.PANEL[3] - 51),
                              fill=(self.ballc + (255,)) if j <= k else (255, 255, 255, 70))
        if l["r0"] <= t < l["r1"]:
            self.boxes(fr, l["digits"], False)
            k = 1 - (t - l["r0"]) / (l["r1"] - l["r0"])
            bar(fr, self.PANEL[0] + 60, self.PANEL[2] - 60, self.PANEL[3] - 60, k, self.ballc)
        elif l["r1"] <= t < l["rv1"]:
            self.boxes(fr, l["digits"], True)

    def sfx(self, mix):
        for l in self.levels:
            for a, _ in l["shows"]:
                mix.add(sfx_tick(0.12), a)
            s = l["r0"] + 1
            while s < l["r1"] - 0.01:
                mix.add(sfx_tick(0.08), s)
                s += 1
            mix.add(sfx_chime(0.11), l["r1"])


FORMATS = {"breath": Breath, "hearing": Hearing, "stop": Stop, "oddcolor": OddColor,
           "stare": Stare, "cups": Cups, "stroop": Stroop, "whichcolor": WhichColor, "memory": Memory}


# ------------------------------------------------------------------ render
def render(spec, out):
    voice = Voice(spec.get("voice", "af_heart"), float(spec.get("speed", 1.05)))
    clip = FORMATS[spec["format"]](spec, voice)
    bg = Background(clip.theme, clip.seed, clip.duration)
    overlay = clip.static()
    caps = clip.captions()
    mix = clip.audio()
    wav = str(Path(out).with_suffix("")) + "_audio.wav"
    mix.write(wav, clip.duration)
    cy = clip.caption_y()
    n = int(clip.duration * FPS)
    ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                           "-i", "-", "-i", wav, "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
                           "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", out], stdin=subprocess.PIPE)
    for i in range(n):
        t = i / FPS
        fr = bg.frame(t)
        fr.alpha_composite(overlay)
        clip.draw(fr, t)
        for a, b, text in caps:
            if text and a <= t < b:
                fr.alpha_composite(caption_layer(text), (0, int(cy - 50)))
                break
        ff.stdin.write(fr.convert("RGB").tobytes())
    ff.stdin.close()
    ff.wait()
    os.remove(wav)
    info = dict(out=out, duration=clip.duration, format=spec["format"], captions=[c for c in caps if c[2]])
    print(json.dumps(info))
    return info


if __name__ == "__main__":
    spec = json.load(open(sys.argv[1]))
    render(spec, sys.argv[2])
