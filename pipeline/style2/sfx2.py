# SFX v2: softer, warmer, "toy" sound palette made in code (no samples). Mono float32 @ 48 kHz.
import numpy as np
import sys
sys.path.insert(0, '/home/claude/mindscope/tools')
import sfx as v1
SR = 48000
rng = np.random.default_rng(11)

def _t(d): n = int(d * SR); return n, np.arange(n) / SR
def env(n, a, d): return v1.env(n, a, d)
def lp(x, f): return v1.lp(x.astype(np.float32), f)
def hp(x, f): return v1.hp(x.astype(np.float32), f)
def noise(n): return rng.standard_normal(n).astype(np.float32)

def thump(gain=0.5):           # chest compression: soft low thud + cloth rustle
    n, t = _t(0.32)
    body = np.sin(2 * np.pi * (95 * np.exp(-t * 14) + 48) * t) * env(n, 0.004, 0.08)
    cloth = lp(hp(noise(n), 700), 2500) * env(n, 0.003, 0.03) * 0.35
    return ((body + cloth) * gain).astype(np.float32)

def crack(gain=0.6):           # bone crack: crackle cluster + knock + small sub
    n, t = _t(0.6); out = np.zeros(n, np.float32)
    for k in range(6):
        i = int((0.004 * k + 0.012 * rng.random()) * SR); m = int(0.03 * SR)
        b = hp(noise(m), 1800) * env(m, 0.0005, 0.006 + 0.004 * rng.random()) * (1 - k * 0.12)
        out[i:i + m] += b
    out += (np.sin(2 * np.pi * (420 * np.exp(-t * 40) + 140) * t) * env(n, 0.001, 0.04)).astype(np.float32) * 0.8
    out += (np.sin(2 * np.pi * 52 * t) * env(n, 0.004, 0.18)).astype(np.float32) * 0.7
    return out * gain

def bubble(gain=0.35, f0=520):  # sticker pop: rounded upward blip
    n, t = _t(0.16)
    f = f0 * (1 + 1.6 * (1 - np.exp(-t * 40)))
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.05) * gain).astype(np.float32)

def swish(dur=0.32, gain=0.4, up=True):  # whip transition
    return v1.whoosh(dur, up, gain)

def scribble(dur=0.5, gain=0.22):  # pencil drawing
    n, t = _t(dur)
    am = 0.5 + 0.5 * np.sin(2 * np.pi * (11 + 6 * np.sin(2 * np.pi * 1.3 * t)) * t) ** 2
    x = lp(hp(noise(n), 2500), 7000) * am * np.minimum(1, np.minimum(t / 0.03, (dur - t) / 0.06))
    return (x * gain).astype(np.float32)

def block(gain=0.3, f=1150):    # wood block / metronome tick
    n, t = _t(0.12)
    x = np.sin(2 * np.pi * f * t) * env(n, 0.0005, 0.018) + 0.5 * np.sin(2 * np.pi * f * 2.7 * t) * env(n, 0.0005, 0.006)
    return (x * gain).astype(np.float32)

def boing(gain=0.3):            # comic surprise (YOU lines)
    n, t = _t(0.55)
    f = 260 + 140 * np.exp(-t * 5) * np.cos(2 * np.pi * 9 * t)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.005, 0.22) * gain).astype(np.float32)

def chime(gain=0.25, notes=(784, 988, 1175, 1568)):  # payoff sparkle arpeggio
    n, t = _t(1.4); out = np.zeros(n, np.float32)
    for k, f in enumerate(notes):
        i = int(k * 0.07 * SR); m = n - i; tt = np.arange(m) / SR
        out[i:] += (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt)) * env(m, 0.002, 0.35).astype(np.float32) * 0.5
    return out * gain

def bwoop(gain=0.3):            # something stops: descending soft tone
    n, t = _t(0.9)
    f = 520 * np.exp(-t * 1.6)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.01, 0.5) * gain).astype(np.float32)

def riser(dur=0.8, gain=0.25):
    n, t = _t(dur)
    x = lp(noise(n), 1200) * (t / dur) ** 2.2 + v1.rise(dur, 0.6) * 0.5
    return (x * np.minimum(1, (dur - t) / 0.02) * gain).astype(np.float32)

def impact(gain=0.45):          # soft boom for big reveals
    n, t = _t(1.0)
    x = np.sin(2 * np.pi * (70 * np.exp(-t * 3) + 38) * t) * env(n, 0.003, 0.35) + lp(noise(n), 500) * env(n, 0.002, 0.12) * 0.5
    return (x * gain).astype(np.float32)

def tick(gain=0.2, f=2600): return v1.tick(gain, f)
def heartbeat(gain=0.45): return v1.heartbeat(gain)
def ding(gain=0.25): return v1.ding(gain)

LIB = dict(thump=thump, crack=crack, bubble=bubble, swish=swish, scribble=scribble, block=block, boing=boing, chime=chime,
           bwoop=bwoop, riser=riser, impact=impact, tick=tick, heartbeat=heartbeat, ding=ding)

def render(events, dur):
    out = np.zeros(int((dur + 2) * SR), np.float32)
    for e in events:
        kind, at = e['kind'], e['t']; kw = {k: v for k, v in e.items() if k not in ('kind', 't')}
        x = LIB[kind](**kw); i = int(at * SR)
        if i < 0: x = x[-i:]; i = 0
        out[i:i + len(x)] += x[: len(out) - i]
    return out[: int(dur * SR)]

# ---- water / outdoor set ----
def gulp(gain=0.4):              # swallow: low formant bloop + throat click
    n, t = _t(0.28)
    f = 180 + 260 * np.exp(-t * 18)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.006, 0.07)
    x += lp(noise(n), 900) * env(n, 0.002, 0.02) * 0.4
    return (x * gain).astype(np.float32)

def pour(dur=0.8, gain=0.25):    # water pouring: bubbly filtered noise
    n, t = _t(dur); b = np.zeros(n, np.float32)
    for k in range(int(dur * 40)):
        i = int(rng.random() * n); m = int(0.03 * SR); tt = np.arange(m) / SR; f = 600 + 1400 * rng.random()
        seg = np.sin(2 * np.pi * (f + 2500 * tt) * tt) * np.exp(-tt * 90); b[i:i + m] += seg[: n - i].astype(np.float32) * 0.5
    x = lp(hp(noise(n), 400), 3000) * 0.4 + b
    return (x * np.minimum(1, np.minimum(t / 0.05, (dur - t) / 0.15)) * gain).astype(np.float32)

def slosh(gain=0.3):
    n, t = _t(0.5)
    x = lp(noise(n), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * t)) * env(n, 0.03, 0.2)
    return (x * gain).astype(np.float32)

def balloon(dur=0.6, gain=0.25, up=True):  # rubber stretch squeak
    n, t = _t(dur)
    f = (300 + 500 * (t / dur) if up else 800 - 400 * (t / dur)) * (1 + 0.04 * np.sin(2 * np.pi * 33 * t))
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3 + np.sin(2 * np.pi * np.cumsum(f) / SR)
    x = lp(x.astype(np.float32), 2500) * np.minimum(1, np.minimum(t / 0.03, (dur - t) / 0.08))
    return (x * gain).astype(np.float32)

def creak(dur=0.9, gain=0.25):   # pressure creak
    n, t = _t(dur); out = np.zeros(n, np.float32); p = 0.0
    while p < dur:
        i = int(p * SR); m = int(0.004 * SR); out[i:i + m] += (noise(m) * 0.8)[: max(0, n - i)]; p += 0.006 + 0.03 * (1 - t[min(i, n - 1)] / dur) * rng.random()
    return (lp(out, 1800) * env(n, 0.05, dur * 0.6) * gain).astype(np.float32)

def crowd(dur=3.0, gain=0.12):   # distant crowd bed
    n, t = _t(dur); x = np.zeros(n, np.float32)
    for k in range(14):
        f0 = 140 + 260 * rng.random(); ph = rng.random() * 6
        am = 0.5 + 0.5 * np.sin(2 * np.pi * (0.6 + rng.random() * 2) * t + ph)
        x += (np.sin(2 * np.pi * f0 * t + 3 * np.sin(2 * np.pi * 5 * t + ph)) * am * 0.08).astype(np.float32)
    x = lp(x + lp(noise(n), 1500) * 0.3, 2200) * np.minimum(1, np.minimum(t / 0.4, (dur - t) / 0.4))
    return (x * gain).astype(np.float32)

def whistle(gain=0.2):
    n, t = _t(0.55)
    f = 2800 * (1 + 0.03 * np.sign(np.sin(2 * np.pi * 28 * t)))
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.01, 0.35) * gain).astype(np.float32)

def drip(gain=0.22, f=1400):     # water drop plink
    n, t = _t(0.25)
    fr = f * (1 + 1.2 * np.exp(-t * 40))
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.001, 0.06) * gain).astype(np.float32)

def underwater(dur=0.9, gain=0.3):  # dive into the micro world
    n, t = _t(dur)
    x = lp(noise(n), 450) * (t / dur) ** 0.5 * np.minimum(1, (dur - t) / 0.2) + 0.4 * np.sin(2 * np.pi * (60 + 40 * t / dur) * t) * env(n, 0.3, 0.3)
    for k in range(10):
        i = int(rng.random() * n * 0.9); m = int(0.05 * SR); tt = np.arange(m) / SR
        x[i:i + m] += (np.sin(2 * np.pi * (300 + 900 * rng.random()) * (1 + 2 * tt) * tt) * np.exp(-tt * 50) * 0.3)[: n - i]
    return (x * gain).astype(np.float32)

LIB.update(gulp=gulp, pour=pour, slosh=slosh, balloon=balloon, creak=creak, crowd=crowd, whistle=whistle, drip=drip, underwater=underwater)

# ---- clinic / operating-room set ----
def beep(gain=0.06, f=1000):     # patient monitor beep
    n, t = _t(0.12)
    return (np.sin(2 * np.pi * f * t) * np.minimum(1, np.minimum(t / 0.005, (0.12 - t) / 0.02)) * gain).astype(np.float32)

def clink(gain=0.18):            # metal instrument on a tray
    n, t = _t(0.5); x = np.zeros(n, np.float32)
    for f, d in [(2350, 9), (3870, 14), (5210, 20), (7130, 28)]:
        x += (np.sin(2 * np.pi * f * (1 + 0.01 * rng.random()) * t) * np.exp(-t * d)).astype(np.float32)
    return (x * 0.3 * gain / 0.18 * 0.18).astype(np.float32)

def glove(gain=0.25):            # latex glove snap
    n, t = _t(0.15)
    x = hp(noise(n), 1200) * env(n, 0.0005, 0.01) + np.sin(2 * np.pi * 220 * t) * env(n, 0.001, 0.03) * 0.5
    return (x * gain).astype(np.float32)

def plop(gain=0.35):             # soft wet landing
    n, t = _t(0.35)
    f = 140 + 320 * np.exp(-t * 25)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.09) + lp(noise(n), 1500) * env(n, 0.001, 0.02) * 0.3
    return (x * gain).astype(np.float32)

def stitch(gain=0.2):            # thread pulled through: short zip
    n, t = _t(0.18)
    am = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 90 * t))
    x = hp(noise(n), 2500) * am * np.sin(np.pi * t / 0.18)
    return (x * gain).astype(np.float32)

def trickle(dur=1.2, gain=0.12):  # small stream
    n, t = _t(dur); x = np.zeros(n, np.float32)
    for k in range(int(dur * 60)):
        i = int(rng.random() * n); m = int(0.012 * SR); tt = np.arange(m) / SR
        x[i:i + m] += (np.sin(2 * np.pi * (1500 + 1800 * rng.random()) * tt) * np.exp(-tt * 300))[: n - i].astype(np.float32)
    x = x * 0.4 + lp(hp(noise(n), 1500), 5000) * 0.15
    return (x * np.minimum(1, np.minimum(t / 0.1, (dur - t) / 0.2)) * gain).astype(np.float32)

def snore(gain=0.15):            # tiny "zzz" breath
    n, t = _t(0.9)
    x = lp(noise(n), 650) * np.sin(np.pi * t / 0.9) ** 2 * (1 + 0.6 * np.sin(2 * np.pi * 28 * t))
    return (x * gain).astype(np.float32)

def doors(gain=0.25):            # sliding hospital doors: pneumatic hiss
    n, t = _t(0.5)
    x = hp(lp(noise(n), 6000), 900) * np.minimum(1, t / 0.03) * np.exp(-t * 5) + 0.3 * np.sin(2 * np.pi * 80 * t) * env(n, 0.01, 0.1)
    return (x * gain).astype(np.float32)

def scanbeep(gain=0.15):         # scanner sweep: rising sine
    n, t = _t(0.4)
    return (np.sin(2 * np.pi * np.cumsum(700 + 1400 * t / 0.4) / SR) * np.sin(np.pi * t / 0.4) * gain).astype(np.float32)

LIB.update(beep=beep, clink=clink, glove=glove, plop=plop, stitch=stitch, trickle=trickle, snore=snore, doors=doors, scanbeep=scanbeep)

# ---- library / sneeze set ----
def page(gain=0.2):              # page flip
    n, t = _t(0.35)
    x = hp(noise(n), 1500) * (np.sin(np.pi * t / 0.35) ** 2) * (0.6 + 0.4 * np.sin(2 * np.pi * 18 * t))
    return (x * gain).astype(np.float32)

def shh(gain=0.18):
    n, t = _t(0.9)
    x = hp(lp(noise(n), 7000), 2200) * np.minimum(1, np.minimum(t / 0.08, (0.9 - t) / 0.3))
    return (x * gain).astype(np.float32)

def inhale(dur=0.9, gain=0.18):  # "ah... ah..." build-up before a sneeze
    n, t = _t(dur)
    x = lp(noise(n), 1800) * (t / dur) ** 1.5 * (1 + 0.5 * np.sin(2 * np.pi * 3 * t))
    return (x * np.minimum(1, (dur - t) / 0.05) * gain).astype(np.float32)

def muffled(gain=0.5):           # stifled sneeze: a thump behind closed lips
    n, t = _t(0.5)
    x = np.sin(2 * np.pi * (90 * np.exp(-t * 6) + 50) * t) * env(n, 0.003, 0.12) + lp(noise(n), 400) * env(n, 0.002, 0.08) * 0.8
    return (x * gain).astype(np.float32)

def rip(gain=0.35):              # tearing
    n, t = _t(0.45); x = np.zeros(n, np.float32); p = 0.0
    while p < 0.4:
        i = int(p * SR); m = int(0.006 * SR); x[i:i + m] += noise(m)[: max(0, n - i)] * (0.6 + 0.4 * rng.random()); p += 0.004 + 0.01 * rng.random()
    return (hp(x, 900) * env(n, 0.002, 0.2) * gain).astype(np.float32)

def pop2(gain=0.45):             # cork-like pop
    n, t = _t(0.25)
    x = np.sin(2 * np.pi * (600 * np.exp(-t * 30) + 180) * t) * env(n, 0.0005, 0.04) + hp(noise(n), 2000) * env(n, 0.0003, 0.004) * 0.8
    return (x * gain).astype(np.float32)

def crackle(dur=1.0, gain=0.25):  # tiny popping bubbles under the skin
    n, t = _t(dur); x = np.zeros(n, np.float32)
    for k in range(int(dur * 70)):
        i = int(rng.random() * n); m = int(0.003 * SR); x[i:i + m] += noise(m)[: n - i] * (0.3 + 0.7 * rng.random())
    return (hp(x, 1200) * np.minimum(1, np.minimum(t / 0.05, (dur - t) / 0.2)) * gain).astype(np.float32)

def achoo(gain=0.4):             # sneeze into the elbow (muffled by the sleeve)
    n, t = _t(0.7)
    x = lp(noise(n), 2500) * np.where(t < 0.25, (t / 0.25) ** 2 * 0.3, np.exp(-(t - 0.25) * 9)) + np.sin(2 * np.pi * 180 * t) * env(n, 0.25, 0.1) * 0.2
    return (x * gain).astype(np.float32)

def flick(gain=0.15):            # calendar page flick
    n, t = _t(0.08)
    return (hp(noise(n), 3000) * env(n, 0.0005, 0.02) * gain).astype(np.float32)

LIB.update(page=page, shh=shh, inhale=inhale, muffled=muffled, rip=rip, pop2=pop2, crackle=crackle, achoo=achoo, flick=flick)

# ---- kitchen / fasting set ----
from scipy.signal import lfilter as _lf
def _lp1(x, f):
    a = np.exp(-2 * np.pi * f / SR); return _lf([1 - a], [1, -a], x).astype(np.float32)
def _bp(x, f, q=6.0):
    w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q)
    b = [al, 0, -al]; a = [1 + al, -2 * np.cos(w), 1 - al]; return _lf(b, a, x).astype(np.float32)

def growl(dur=1.1, gain=0.35):   # stomach rumble: low gurgle with a wandering formant
    n, t = _t(dur)
    f = 70 + 35 * np.sin(2 * np.pi * 1.7 * t) + 20 * np.sin(2 * np.pi * 4.3 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)) + _bp(noise(n), 300, 3) * 2.5 * (0.5 + 0.5 * np.sin(2 * np.pi * 6.5 * t + 1))
    gl = np.zeros(n, np.float32)
    for k in range(9):
        i = int((0.1 + 0.85 * rng.random()) * n * 0.9); m = int(0.05 * SR); tt = np.arange(m) / SR
        gl[i:i + m] += (np.sin(2 * np.pi * (260 + 200 * rng.random()) * tt * (1 + 3 * tt)) * np.exp(-tt * 60))[: n - i]
    y = _lp1(x + 0.35 * gl, 900) * np.sin(np.pi * t / dur) ** 0.7
    return (y * gain).astype(np.float32)

def fridge(dur=2.5, gain=0.08):   # fridge hum bed
    n, t = _t(dur)
    x = np.sin(2 * np.pi * 60 * t) + 0.5 * np.sin(2 * np.pi * 120 * t) + 0.2 * np.sin(2 * np.pi * 180 * t) + 0.3 * _lp1(noise(n), 300)
    return (x * np.minimum(1, np.minimum(t / 0.4, (dur - t) / 0.4)) * gain).astype(np.float32)

def fizz(dur=0.9, gain=0.2):     # ketones: soft fizzy sparkle
    n, t = _t(dur); x = np.zeros(n, np.float32)
    for k in range(int(dur * 120)):
        i = int(rng.random() * n); m = int(0.004 * SR); tt = np.arange(m) / SR
        x[i:i + m] += (np.sin(2 * np.pi * (2500 + 3500 * rng.random()) * tt) * np.exp(-tt * 900))[: n - i] * (0.3 + 0.7 * rng.random())
    x += hp(noise(n), 4000) * 0.15
    return (x * np.minimum(1, np.minimum(t / 0.08, (dur - t) / 0.3)) * gain).astype(np.float32)

def ratchet(dur=0.7, gain=0.18):  # clock hands spinning fast
    n, t = _t(dur); x = np.zeros(n, np.float32); p = 0.0; k = 0
    while p < dur - 0.02:
        i = int(p * SR); m = int(0.012 * SR); tt = np.arange(m) / SR
        x[i:i + m] += (np.sin(2 * np.pi * (2200 if k % 2 else 1700) * tt) * np.exp(-tt * 500))[: n - i]; p += 0.045 - 0.02 * (p / dur); k += 1
    return (x * np.minimum(1, (dur - t) / 0.1) * gain).astype(np.float32)

def scaledown(gain=0.12):          # digital scale: three falling beeps
    n, t = _t(0.62); x = np.zeros(n, np.float32)
    for k, f in enumerate((1568, 1319, 1047)):
        i = int(k * 0.19 * SR); m = int(0.12 * SR); tt = np.arange(m) / SR
        x[i:i + m] += (np.sign(np.sin(2 * np.pi * f * tt)) * 0.3 + np.sin(2 * np.pi * f * tt)) * np.minimum(1, (0.12 - tt) / 0.02)
    return (_lp1(x, 6000) * gain).astype(np.float32)

def splash(gain=0.3):            # water splash out of the scale
    n, t = _t(0.8)
    x = _lp1(noise(n), 3500) * np.exp(-t * 6) * np.minimum(1, t / 0.01)
    for k in range(10):
        i = int((0.05 + 0.6 * rng.random()) * SR); m = int(0.07 * SR); tt = np.arange(m) / SR
        x[i:i + m] += (np.sin(2 * np.pi * (700 + 900 * rng.random()) * (1 + 4 * tt) * tt) * np.exp(-tt * 45))[: n - i] * 0.4
    return (x * gain).astype(np.float32)

def chimeclock(gain=0.2):        # kitchen clock chime: two soft bell tones
    n, t = _t(1.4)
    x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((880, 2.5), (1320, 3.5), (2210, 6)))
    x = x + np.roll(x, int(0.35 * SR)) * 0.8 * (t > 0.35)
    return (x * np.minimum(1, t / 0.003) * gain * 0.4).astype(np.float32)

LIB.update(growl=growl, fridge=fridge, fizz=fizz, ratchet=ratchet, scaledown=scaledown, splash=splash, chimeclock=chimeclock)

# ---- winter / ice set ----
def gasp(dur=0.55, gain=0.35):     # sharp involuntary inhale
    n, t = _t(dur); env = np.minimum(1, t / 0.05) * np.exp(-np.maximum(0, t - 0.12) * 7)
    x = _bp(noise(n), 1400, 1.5) * 1.6 + _bp(noise(n), 3200, 2) * 0.8
    return (x * env * gain).astype(np.float32)

def pant(dur=2.4, rate=3.2, gain=0.22):  # fast shallow breaths
    n, t = _t(dur); ph = (t * rate) % 1.0
    env = np.where(ph < 0.45, np.sin(np.pi * ph / 0.45), 0.6 * np.sin(np.pi * np.clip((ph - 0.45) / 0.55, 0, 1)))
    x = np.where(ph < 0.45, _bp(noise(n), 1600, 1.8), _bp(noise(n), 900, 1.5))
    return (x * env * np.minimum(1, np.minimum(t / 0.1, (dur - t) / 0.2)) * gain).astype(np.float32)

def wind(dur=3.0, gain=0.12):
    n, t = _t(dur); g = 0.6 + 0.4 * np.sin(2 * np.pi * 0.31 * t + 1) * np.sin(2 * np.pi * 0.13 * t)
    x = _bp(noise(n), 500 + 250 * np.sin(t)[0], 1.2) + 0.4 * _lp1(noise(n), 250)
    return (x * g * np.minimum(1, np.minimum(t / 0.6, (dur - t) / 0.6)) * gain).astype(np.float32)

def icecrack(gain=0.35):           # ice cracking: bright ping + crackle + low boom
    n, t = _t(1.0)
    x = np.sin(2 * np.pi * 2400 * t * (1 - 0.35 * t)) * np.exp(-t * 9) * 0.5 + np.sin(2 * np.pi * 70 * t) * np.exp(-t * 6) * 0.8
    for k in range(25):
        i = int(rng.random() * 0.45 * SR); m = int(0.006 * SR); tt = np.arange(m) / SR
        x[i:i + m] += (np.sin(2 * np.pi * (1500 + 3000 * rng.random()) * tt) * np.exp(-tt * 700))[: n - i]
    return (x * gain).astype(np.float32)

def scrape(dur=0.8, gain=0.2):     # body sliding on ice
    n, t = _t(dur)
    x = _bp(noise(n), 2200, 3) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t)) + _lp1(noise(n), 500) * 0.5
    return (x * np.sin(np.pi * t / dur) * gain).astype(np.float32)

def kick(gain=0.25):               # water kick splash
    n, t = _t(0.35)
    x = _lp1(noise(n), 2500) * np.exp(-t * 14) + np.sin(2 * np.pi * 180 * t * (1 - t)) * np.exp(-t * 20) * 0.5
    return (x * gain).astype(np.float32)

LIB.update(gasp=gasp, pant=pant, wind=wind, icecrack=icecrack, scrape=scrape, kick=kick)

# ---- diner / allergy set ----
def crunch(gain=0.3):            # cookie bite
    n, t = _t(0.3); x = np.zeros(n, np.float32)
    for k in range(18):
        i = int(rng.random() * 0.2 * SR); m = int(0.01 * SR); tt = np.arange(m) / SR
        x[i:i + m] += (rng.standard_normal(m) * np.exp(-tt * 400))[: n - i]
    return (_bp(x, 2500, 1.2) * 2 * gain).astype(np.float32)

def wheeze(dur=1.2, gain=0.18):   # tight airway whistle on the inhale
    n, t = _t(dur); f = 900 + 250 * np.sin(np.pi * t / dur)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + _bp(noise(n), 1100, 8) * 2
    return (x * np.sin(np.pi * t / dur) ** 1.5 * gain).astype(np.float32)

def injector(gain=0.3):          # auto-injector: loud click + short hiss
    n, t = _t(0.6)
    x = np.zeros(n, np.float32); m = int(0.02 * SR); tt = np.arange(m) / SR
    x[:m] += np.sin(2 * np.pi * 2800 * tt) * np.exp(-tt * 300) + rng.standard_normal(m) * np.exp(-tt * 250) * 0.6
    x += hp(noise(n), 3000) * np.exp(-np.maximum(0, t - 0.05) * 6) * (t > 0.04) * 0.25
    return (x * gain).astype(np.float32)

def phone(gain=0.18):            # dialing beeps + ring
    n, t = _t(1.6); x = np.zeros(n, np.float32)
    for k, f in enumerate((1209, 1336, 1209)):
        i = int(k * 0.14 * SR); m = int(0.09 * SR); tt = np.arange(m) / SR; x[i:i + m] += np.sin(2 * np.pi * f * tt) + np.sin(2 * np.pi * 770 * tt)
    i = int(0.6 * SR); tt = np.arange(n - i) / SR
    x[i:] += (np.sin(2 * np.pi * 440 * tt) + np.sin(2 * np.pi * 480 * tt)) * 0.5 * (tt < 0.9) * np.minimum(1, tt / 0.02)
    return (x * gain * 0.5).astype(np.float32)

def neon(dur=0.5, gain=0.12):    # neon buzz flicker
    n, t = _t(dur); g = (np.sin(2 * np.pi * 9 * t) > -0.3).astype(np.float32)
    x = (np.sign(np.sin(2 * np.pi * 120 * t)) * 0.5 + np.sin(2 * np.pi * 240 * t)) * g
    return (_lp1(x, 3000) * np.minimum(1, (dur - t) / 0.05) * gain).astype(np.float32)

LIB.update(crunch=crunch, wheeze=wheeze, injector=injector, phone=phone, neon=neon)


# ---- apothecary set (ketchup): bottle cork pop, pill rattle, rubber stamp, paper flap, register bell, ketchup squirt ----
def cork(gain=0.22):              # cork pulled from a glass bottle
    n, t = _t(0.18); x = np.sin(2 * np.pi * (900 - 2500 * t) * t) * np.exp(-t * 40) + np.random.default_rng(3).standard_normal(n) * np.exp(-t * 90) * 0.3
    return (x * gain).astype(np.float32)

def rattle(dur=0.6, gain=0.18):   # pills shaken in a bottle
    n, t = _t(dur); r = np.random.default_rng(5); x = np.zeros(n, np.float32)
    for k in range(int(dur * 40)):
        i = int(r.random() * (n - 800)); m = 600; tt = np.arange(m) / SR
        x[i:i + m] += (np.sin(2 * np.pi * (2400 + 1500 * r.random()) * tt) * np.exp(-tt * 260) * (0.4 + 0.6 * r.random())).astype(np.float32)
    env = np.sin(np.pi * np.minimum(1, t / dur)) ** 0.5
    return (x * env * gain).astype(np.float32)

def stamp(gain=0.28):             # rubber stamp slam on paper
    n, t = _t(0.3); r = np.random.default_rng(9)
    x = np.sin(2 * np.pi * (70 + 90 * np.exp(-t * 40)) * t) * np.exp(-t * 22) + _lp1(r.standard_normal(n), 1800) * np.exp(-t * 35) * 0.8
    return (x * gain).astype(np.float32)

def paperflap(dur=0.35, gain=0.2):  # newspaper page flipping past
    n, t = _t(dur); r = np.random.default_rng(13)
    x = _lp1(r.standard_normal(n), 4000) * np.sin(np.pi * t / dur) ** 2 * (1 + 0.6 * np.sin(2 * np.pi * 23 * t))
    return (x * gain).astype(np.float32)

def register(gain=0.2):           # shop-counter bell, ding with a bright partial
    n, t = _t(1.0); x = (np.sin(2 * np.pi * 1975 * t) + 0.5 * np.sin(2 * np.pi * 2963 * t) + 0.3 * np.sin(2 * np.pi * 5270 * t)) * np.exp(-t * 4.5)
    return (x * np.minimum(1, t / 0.002) * gain).astype(np.float32)

def squirt(gain=0.22):            # squeeze-bottle ketchup splurt
    n, t = _t(0.45); r = np.random.default_rng(17)
    x = _lp1(r.standard_normal(n), 900) * (0.5 + 0.5 * np.sin(2 * np.pi * 14 * t)) * np.exp(-t * 6) + np.sin(2 * np.pi * (120 + 60 * np.sin(2 * np.pi * 9 * t)) * t) * np.exp(-t * 8) * 0.5
    return (x * gain).astype(np.float32)

LIB.update(cork=cork, rattle=rattle, stamp=stamp, paperflap=paperflap, register=register, squirt=squirt)


# ---- whiteboard set (Bursel 3D): marker squeak, eraser rub, coin clink ----
def marker(dur=0.45, gain=0.12):   # felt marker writing: squeaky band-passed noise with strokes
    n, t = _t(dur); r = np.random.default_rng(21)
    x = _lp1(r.standard_normal(n), 5000) - _lp1(r.standard_normal(n), 1500)
    strokes = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 6 * t + 0.5))
    sq = np.sin(2 * np.pi * (1400 + 300 * np.sin(2 * np.pi * 6 * t)) * t) * 0.15
    return ((x + sq) * strokes * np.minimum(1, t / 0.02) * np.minimum(1, (dur - t) / 0.03) * gain).astype(np.float32)

def eraser(dur=0.45, gain=0.16):   # felt eraser sweep across the board
    n, t = _t(dur); r = np.random.default_rng(23)
    x = _lp1(r.standard_normal(n), 2200) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)) * np.sin(np.pi * t / dur)
    return (x * gain).astype(np.float32)

def coin(gain=0.16):               # single coin clink
    n, t = _t(0.5); x = (np.sin(2 * np.pi * 3150 * t) + 0.6 * np.sin(2 * np.pi * 4720 * t) + 0.4 * np.sin(2 * np.pi * 6900 * t)) * np.exp(-t * 11)
    return (x * np.minimum(1, t / 0.001) * gain).astype(np.float32)

LIB.update(marker=marker, eraser=eraser, coin=coin)


# ---- planet set (earthstop): ground rumble, wind roar, ocean wave, record scratch ----
def rumble(dur=1.5, gain=0.3):        # deep earthquake rumble with crackle
    n, t = _t(dur); r = np.random.default_rng(31)
    x = _lp1(r.standard_normal(n), 90) * 6 + _lp1(r.standard_normal(n), 400) * 0.6
    x *= np.minimum(1, t / 0.08) * np.exp(-np.maximum(0, t - dur * 0.6) * 4)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def roar(dur=2.0, gain=0.25):         # huge wind roar that swells
    n, t = _t(dur); r = np.random.default_rng(33)
    x = _lp1(r.standard_normal(n), 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.9 * t)) + _lp1(r.standard_normal(n), 2500) * 0.25
    env = np.sin(np.pi * np.minimum(1, t / dur)) ** 0.6
    return (x / max(1e-6, np.abs(x).max()) * env * gain).astype(np.float32)

def wave(dur=1.8, gain=0.3):          # an ocean wave building and crashing
    n, t = _t(dur); r = np.random.default_rng(35)
    build = np.clip(t / (dur * 0.55), 0, 1) ** 2; crash = np.exp(-np.maximum(0, t - dur * 0.55) * 3) * (t > dur * 0.55)
    x = _lp1(r.standard_normal(n), 900) * build * 0.6 + r.standard_normal(n) * crash * 0.8
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def scratch(gain=0.25):               # record scratch: the planet slams to a stop
    n, t = _t(0.55); r = np.random.default_rng(37)
    f = 900 * (1 - t / 0.55) ** 2 + 120
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.6 + _lp1(r.standard_normal(n), 3000) * 0.5
    return (x * np.exp(-t * 2.5) * gain).astype(np.float32)

LIB.update(rumble=rumble, roar=roar, wave=wave, scratch=scratch)

# ---- black hole set (Dec 2026) ----
def stretch(dur=0.8, gain=0.25):     # rubbery stretch: a rising, wobbling squeak with creaky clicks (spaghettification)
    n, t = _t(dur)
    f = 170 * (3.2 ** (t / dur)) * (1 + 0.035 * np.sin(2 * np.pi * 11 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = 0.6 * np.sin(ph) + 0.3 * np.sin(2 * ph + 0.4) + 0.15 * np.sign(np.sin(ph)) * 0.4
    clicks = (np.random.default_rng(5).random(n) < 0.0016).astype(np.float32) * 0.8
    clicks = np.convolve(clicks, np.exp(-np.arange(200) / 25.0), mode='same')
    env = np.minimum(1, t / 0.05) * np.minimum(1, (dur - t) / 0.08)
    return ((x + clicks) * env * gain).astype(np.float32)

def tapestop(dur=1.1, gain=0.25):    # a tape slowing to a stop: a chord whose pitch sinks to nothing (time freezing)
    n, t = _t(dur)
    k = (1 - t / dur) ** 2.2
    x = np.zeros(n)
    for f0, a in ((220, 1.0), (330, 0.6), (440, 0.4), (110, 0.7)):
        x += a * np.sin(2 * np.pi * np.cumsum(f0 * k) / SR)
    return (x * k ** 0.6 * np.minimum(1, t / 0.02) * gain * 0.4).astype(np.float32)

LIB.update(stretch=stretch, tapestop=tapestop)

# ---- rain set ----
def rainbed(dur=4.0, gain=0.12):      # steady rain on a roof: dense droplet hiss + soft ticks
    n, t = _t(dur); r = np.random.default_rng(57)
    x = _bp(r.standard_normal(n), 2500, 0.8) * 0.6 + _lp1(r.standard_normal(n), 900) * 0.4
    k = (r.random(n) < 0.0016).astype(np.float32) * r.uniform(0.3, 1, n).astype(np.float32)
    x = x + np.convolve(k, np.exp(-np.arange(200) / 25.0).astype(np.float32), mode='same') * 0.8
    x *= np.minimum(1, np.minimum(t / 0.4, (dur - t) / 0.4))
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def thunder(dur=2.6, gain=0.3):       # crack then a long rolling grumble
    n, t = _t(dur); r = np.random.default_rng(73)
    crackp = _bp(r.standard_normal(n), 1800, 0.6) * np.exp(-t * 18)
    roll = _lp1(r.standard_normal(n), 120) * 8 * (0.6 + 0.4 * np.sin(2 * np.pi * 1.3 * t) * np.sin(2 * np.pi * 0.7 * t + 1))
    roll *= np.minimum(1, t / 0.05) * np.exp(-t * 1.4)
    x = crackp * 0.6 + roll
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def fwump(gain=0.25):                 # umbrella snapping open
    n, t = _t(0.35); r = np.random.default_rng(91)
    x = _lp1(r.standard_normal(n), 700) * np.exp(-t * 14) * 3 + np.sin(2 * np.pi * (160 - 80 * t) * t) * np.exp(-t * 12)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

LIB.update(rainbed=rainbed, thunder=thunder, fwump=fwump)

# ---- oxygen set ----
def crumble(dur=1.6, gain=0.3):       # concrete falling apart: many small rock knocks over a dusty rumble
    n, t = _t(dur); r = np.random.default_rng(31); x = np.zeros(n, np.float32)
    for k in range(int(dur * 70)):
        i = int(r.random() ** 0.7 * n * 0.9); m = int(0.03 * SR); tt = np.arange(m) / SR
        f = 300 + 900 * r.random(); x[i:i + m] += (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 120) + r.standard_normal(m) * np.exp(-tt * 200) * 0.6)[: n - i] * (0.3 + 0.7 * r.random())
    x += _lp1(r.standard_normal(n), 220) * 6 * np.exp(-t * 1.2)
    x *= np.minimum(1, np.minimum(t / 0.02, (dur - t) / 0.4))
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def earpop(gain=0.3):                 # ears popping: a soft low thump with a short high ring
    n, t = _t(0.6)
    x = np.sin(2 * np.pi * (70 + 40 * np.exp(-t * 20)) * t) * np.exp(-t * 9) + 0.25 * np.sin(2 * np.pi * 2900 * t) * np.exp(-t * 7)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def rewind(dur=1.0, gain=0.25):       # tape rewind: chirpy noise sweeping up in pitch
    n, t = _t(dur); r = np.random.default_rng(5)
    f = 300 * (12 ** (t / dur)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sign(np.sin(ph)) * 0.3 + _bp(r.standard_normal(n), 3000, 0.7) * 0.5
    x *= 0.6 + 0.4 * np.sin(2 * np.pi * 17 * t)
    x *= np.minimum(1, np.minimum(t / 0.05, (dur - t) / 0.1))
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

LIB.update(crumble=crumble, earpop=earpop, rewind=rewind)

# ---- car set ----
def engine(dur=1.6, gain=0.3, f0=60, f1=240):  # engine revving up: buzzy harmonics gliding up
    n, t = _t(dur); f = f0 * (f1 / f0) ** (t / dur); ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(k * ph) / k for k in range(1, 9)) * (0.8 + 0.2 * np.sin(2 * np.pi * 31 * t))
    x *= np.minimum(1, np.minimum(t / 0.05, (dur - t) / 0.15))
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def screech(dur=0.9, gain=0.2):       # tire squeal
    n, t = _t(dur); r = np.random.default_rng(13)
    x = _bp(r.standard_normal(n), 2400, 12) * (1 + 0.4 * np.sin(2 * np.pi * 9 * t)) + 0.4 * np.sin(2 * np.pi * (2300 + 120 * np.sin(2 * np.pi * 7 * t)) * t)
    x *= np.minimum(1, np.minimum(t / 0.04, (dur - t) / 0.3))
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def sonicboom(gain=0.4):              # sonic boom: two sharp booms (N-wave) + rolling tail
    n, t = _t(2.0); r = np.random.default_rng(3)
    def boom(at):
        u = t - at; m = u >= 0
        return np.where(m, np.sin(2 * np.pi * (40 + 60 * np.exp(-np.abs(u) * 25)) * u) * np.exp(-np.abs(u) * 7), 0)
    x = boom(0.0) + 0.8 * boom(0.14) + _lp1(r.standard_normal(n), 160) * 5 * np.exp(-t * 1.8) * (t > 0.05)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

LIB.update(engine=engine, screech=screech, sonicboom=sonicboom)

# ---- grow set ----
def bonk(gain=0.35):                  # head hits the door frame: hollow wooden knock + cartoon ring
    n, t = _t(0.5)
    x = np.sin(2 * np.pi * 180 * t) * np.exp(-t * 30) + 0.5 * np.sin(2 * np.pi * 520 * t) * np.exp(-t * 45) + 0.25 * np.sin(2 * np.pi * (1400 - 600 * t) * t) * np.exp(-t * 8)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def growl_up(dur=1.2, gain=0.2):      # growing: a creaky rising stretch
    n, t = _t(dur); r = np.random.default_rng(8)
    f = 90 * (4 ** (t / dur)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + 0.5 * np.sin(2 * ph)) * (0.6 + 0.4 * (r.random(n) > 0.97)) + _bp(r.standard_normal(n), 700, 4) * 0.3
    x *= np.minimum(1, np.minimum(t / 0.05, (dur - t) / 0.2))
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

LIB.update(bonk=bonk, growl_up=growl_up)

# ---- last-light set ----
def crickets(dur=4.0, gain=0.06):     # night crickets: chirp trains
    n, t = _t(dur); r = np.random.default_rng(29); x = np.zeros(n)
    for c in range(3):
        f = 4200 + 600 * c; ph0 = r.random()
        chirp = (np.sin(2 * np.pi * (2.3 + 0.4 * c) * t + ph0 * 6) > 0.6).astype(float)
        x += np.sin(2 * np.pi * f * t) * chirp * (0.5 + 0.5 * np.sin(2 * np.pi * 30 * t))
    x *= np.minimum(1, np.minimum(t / 0.5, (dur - t) / 0.5))
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def powerdown(dur=1.2, gain=0.25):    # mains hum winding down + relay clunk
    n, t = _t(dur); f = 120 * (1 - 0.85 * (t / dur) ** 0.7); ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)) * (1 - t / dur)
    m = int(0.05 * SR); x[:m] += np.sin(2 * np.pi * 300 * np.arange(m) / SR) * np.exp(-np.arange(m) / SR * 80) * 1.5
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def switch(gain=0.3):                 # light switch click
    n, t = _t(0.12); r = np.random.default_rng(2)
    x = r.standard_normal(n) * np.exp(-t * 300) + 0.6 * np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 200)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def hum(dur=2.0, gain=0.08):          # soft electric glow hum
    n, t = _t(dur); x = np.sin(2 * np.pi * 110 * t) + 0.4 * np.sin(2 * np.pi * 220 * t) + 0.15 * np.sin(2 * np.pi * 880 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 3 * t))
    x *= np.minimum(1, np.minimum(t / 0.3, (dur - t) / 0.4))
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

LIB.update(crickets=crickets, powerdown=powerdown, switch=switch, hum=hum)

# ---- tsunami set ----
def gull(gain=0.12):                  # seagull cry
    n, t = _t(0.7); f = 1700 - 700 * (t / 0.7) + 200 * np.sin(2 * np.pi * 9 * t)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    x *= np.minimum(1, t / 0.03) * np.exp(-t * 3)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def jetby(dur=2.4, gain=0.25):        # jet flyover: broadband roar sweeping past (doppler)
    n, t = _t(dur); r = np.random.default_rng(17); u = t / dur
    x = _bp(r.standard_normal(n), 900, 0.8) * 0.7 + _lp1(r.standard_normal(n), 260) * 2.5
    x *= np.exp(-((u - 0.45) / 0.22) ** 2)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def recede(dur=2.0, gain=0.2):        # sea draining away: hiss of water over sand, fading
    n, t = _t(dur); r = np.random.default_rng(23)
    x = _bp(r.standard_normal(n), 2200, 1.2) * (1 - t / dur) ** 1.5 * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * t))
    x *= np.minimum(1, t / 0.15)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

LIB.update(gull=gull, jetby=jetby, recede=recede)

# ---- quake set ----
def gong(dur=2.5, gain=0.25):         # the planet ringing like a bell
    n, t = _t(dur)
    x = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in [(110, 1, 1.2), (176, 0.6, 1.6), (262, 0.4, 2.2), (393, 0.25, 3.0), (531, 0.15, 3.8)])
    x *= (1 + 0.1 * np.sin(2 * np.pi * 3 * t)) * np.minimum(1, t / 0.01)
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

def grind(dur=1.2, gain=0.25):        # rock grinding / fault slipping
    n, t = _t(dur); r = np.random.default_rng(41)
    x = _lp1(r.standard_normal(n), 400) * 4 * (0.5 + 0.5 * (r.random(n) > 0.85)) + _bp(r.standard_normal(n), 1200, 3) * 0.4
    x *= np.minimum(1, np.minimum(t / 0.06, (dur - t) / 0.3))
    return (x / max(1e-6, np.abs(x).max()) * gain).astype(np.float32)

LIB.update(gong=gong, grind=grind)


# ---------- documentary set (Dec 2026) ----------
def whoosh(dur=0.7, gain=0.3, up=True):   # cinematic air whoosh: band-passed noise sweep + low body
    n, t = _t(dur); x = noise(n); e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.6
    f = np.linspace(300, 2400, n) if up else np.linspace(2400, 300, n); y = np.zeros(n, np.float32)
    for k in range(0, n, 960):
        seg = x[k:k + 960]; y[k:k + 960] = _bp(seg, float(f[min(k, n - 1)]), 1.4)
    body = lp(noise(n), 180) * 2.0
    return ((y * 1.6 + body) * e * gain).astype(np.float32)

def subhit(gain=0.5):                      # deep trailer hit: sub drop + transient + short tail
    n, t = _t(1.6); f = 38 + 50 * np.exp(-t * 9)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6)
    tr = hp(noise(n), 1500) * np.exp(-t * 60) * 0.5
    return ((x + tr) * gain).astype(np.float32)

def freeze(dur=1.0, gain=0.22):            # ice forming: dense glassy crackle + rising shimmer
    rr = np.random.default_rng(7); n, t = _t(dur); y = np.zeros(n, np.float32)
    for k in range(int(70 * dur)):
        i = int(rr.uniform(0, 0.95) * n); m = int(0.012 * SR); tt = np.arange(m) / SR; f = rr.uniform(2500, 7000)
        y[i:i + m] += (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 400) * rr.uniform(0.2, 1)).astype(np.float32)[: n - i]
    sh = np.sin(2 * np.pi * np.cumsum(np.linspace(1800, 3200, n)) / SR) * 0.08 * np.minimum(1, t / dur)
    return ((y + sh) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.5 * gain).astype(np.float32)

def ring(dur=2.0, gain=0.12, f=4200):      # ear ring after an impact
    n, t = _t(dur); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 1.4) * np.minimum(1, t / 0.05) * gain).astype(np.float32)

def glitch(dur=0.5, gain=0.25):            # digital dropout: bit-crushed buzz bursts
    rr = np.random.default_rng(3); n, t = _t(dur); x = np.sign(np.sin(2 * np.pi * 120 * t)) * 0.4 + noise(n) * 0.6
    gate = (rr.uniform(0, 1, n // 480 + 1) > 0.45).repeat(480)[:n]
    return (np.round(x * 4) / 4 * gate * gain).astype(np.float32)

def heavybreath(dur=1.2, gain=0.2):        # one gasp in
    n, t = _t(dur); x = _bp(noise(n), 900, 1.0) + _bp(noise(n), 2200, 2.0) * 0.5
    e = np.minimum(1, t / (dur * 0.35)) * np.exp(-np.maximum(0, t - dur * 0.35) * 4)
    return (x * e * gain).astype(np.float32)

def cloth(gain=0.15):                      # fabric rustle
    n, t = _t(0.35); return (hp(noise(n), 2500) * np.exp(-t * 12) * gain).astype(np.float32)

LIB.update(whoosh=whoosh, subhit=subhit, freeze=freeze, ring=ring, glitch=glitch, heavybreath=heavybreath, cloth=cloth)
