# Procedural sound design (no samples, no credits). Each function returns a mono float32 array at 48 kHz.
import numpy as np
SR = 48000
rng = np.random.default_rng(7)

def env(n, a, d, sus=0.0):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / max(d, 1e-4))
    return (e * (1 - sus) + sus).astype(np.float32)

def lp(x, cutoff):
    # one-pole low-pass
    a = np.exp(-2 * np.pi * cutoff / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y

def hp(x, cutoff): return x - lp(x, cutoff)

def snap(gain=1.0):
    n = int(0.45 * SR); t = np.arange(n) / SR
    crack = rng.standard_normal(n).astype(np.float32) * env(n, 0.001, 0.025)
    body = np.sin(2 * np.pi * (180 * np.exp(-t * 18) + 60) * t).astype(np.float32) * env(n, 0.002, 0.09)
    thump = np.sin(2 * np.pi * 55 * t).astype(np.float32) * env(n, 0.003, 0.16)
    return (hp(crack, 900) * 0.9 + body * 0.7 + thump * 0.8) * gain

def whoosh(dur=0.5, up=True, gain=0.5):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    shape = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2
    # sweep a band by mixing two low-passes
    out = np.zeros(n, np.float32); seg = 1200
    for i in range(0, n, seg):
        f = (400 + 3600 * (i / n)) if up else (4000 - 3600 * (i / n))
        out[i:i + seg] = lp(noise[i:i + seg], f) - lp(noise[i:i + seg], f * 0.35)
    return out * shape.astype(np.float32) * gain * 3

def tick(gain=0.25, f=2400):
    n = int(0.06 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) * env(n, 0.001, 0.012)).astype(np.float32) * gain

def pop(gain=0.35):
    n = int(0.18 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (900 * np.exp(-t * 30) + 300) * t) * env(n, 0.001, 0.05)).astype(np.float32) * gain

def drill(dur, gain=0.22):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 210 + 25 * np.sin(2 * np.pi * 3 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sign(np.sin(ph)) * 0.4 + np.sin(2 * ph) * 0.3 + np.sin(3.01 * ph) * 0.2
    grit = hp(rng.standard_normal(n).astype(np.float32), 2500) * 0.35
    fade = np.minimum(1, np.minimum(t / 0.08, (dur - t) / 0.12))
    return ((tone + grit) * fade).astype(np.float32) * gain

def screw(gain=0.3):
    n = int(0.55 * SR); out = np.zeros(n, np.float32)
    for k in range(7):
        i = int(k * 0.07 * SR); c = tick(0.5, 1500 + 120 * k)
        out[i:i + len(c)] += c[: n - i]
    t = np.arange(n) / SR
    out += (np.sin(2 * np.pi * 95 * t) * env(n, 0.42, 0.06) * (t > 0.42)).astype(np.float32) * 0.6
    return out * gain

def rise(dur=0.9, gain=0.25):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 220 * (2 ** (t / dur * 1.5)); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * (t / dur) ** 2 * np.minimum(1, (dur - t) / 0.03)).astype(np.float32) * gain

def ding(gain=0.3):
    n = int(1.2 * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t) * a for f, a in [(880, 1), (1320, .5), (1760, .3), (2640, .15)])
    return (s * env(n, 0.002, 0.35)).astype(np.float32) * gain

def slice_(gain=0.35):
    n = int(0.25 * SR); t = np.arange(n) / SR
    return (hp(rng.standard_normal(n).astype(np.float32), 3000) * env(n, 0.002, 0.05)).astype(np.float32) * gain

def heartbeat(gain=0.5):
    n = int(0.6 * SR); t = np.arange(n) / SR
    b = lambda d: np.sin(2 * np.pi * 50 * (t - d)) * env(n, 0.005, 0.08) * (t >= d)
    return (b(0) + 0.7 * np.roll(b(0), int(0.22 * SR))).astype(np.float32) * gain

LIB = dict(snap=snap, whoosh=whoosh, tick=tick, pop=pop, drill=drill, screw=screw, rise=rise, ding=ding, slice=slice_, heartbeat=heartbeat)

def render(events, dur):
    out = np.zeros(int((dur + 2) * SR), np.float32)
    for e in events:
        kind, at = e['kind'], e['t']; kw = {k: v for k, v in e.items() if k not in ('kind', 't')}
        x = LIB[kind](**kw); i = int(at * SR)
        if i < 0: x = x[-i:]; i = 0
        out[i:i + len(x)] += x[: len(out) - i]
    return out[: int(dur * SR)]
