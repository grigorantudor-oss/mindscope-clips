# Procedural warm lo-fi bed (no samples): soft Rhodes-like FM chords, brushed drums, vinyl crackle. 48 kHz mono.
import numpy as np
SR = 48000

def lofi(dur, bpm=110, seed=3, chords=None):
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 4 * beat
    chords = chords or [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]  # Fmaj7 Em7 Dm7 Cmaj7
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0: x = x[-i:]; i = 0
        if i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def rhodes(f, d, v):
        m = int(d * SR); t = np.arange(m) / SR
        mod = np.sin(2 * np.pi * f * 1.0 * t) * 1.6 * np.exp(-t * 3)
        x = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 1.1) + 0.25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4)
        a = np.minimum(1, t / 0.008) * np.minimum(1, (d - t) / 0.15)
        return (x * a * v).astype(np.float32)
    def kick():
        m = int(0.35 * SR); t = np.arange(m) / SR
        return (np.sin(2 * np.pi * (110 * np.exp(-t * 22) + 45) * t) * np.exp(-t * 9)).astype(np.float32) * 0.9
    def brush(d=0.18, g=0.35):
        m = int(d * SR); t = np.arange(m) / SR; x = rng.standard_normal(m).astype(np.float32)
        x = np.convolve(x, np.ones(6) / 6, mode='same')
        return (x * np.exp(-t * 18) * g).astype(np.float32)
    def hat(g=0.12):
        m = int(0.05 * SR); t = np.arange(m) / SR; x = rng.standard_normal(m).astype(np.float32)
        x = x - np.convolve(x, np.ones(4) / 4, mode='same')
        return (x * np.exp(-t * 80) * g).astype(np.float32)
    nb = int(dur / bar) + 2
    for b in range(nb):
        t0 = b * bar; ch = chords[b % len(chords)]
        for k, mn in enumerate(ch):  # slightly strummed
            add(int((t0 + 0.012 * k) * SR), rhodes(mtof(mn), bar * 0.98, 0.16))
        add(int((t0 + 2.5 * beat) * SR), rhodes(mtof(ch[-1] + 12), beat * 1.2, 0.07))
        add(int(t0 * SR), rhodes(mtof(ch[0] - 12), bar * 0.9, 0.2))
        for q in range(4):
            tq = t0 + q * beat
            if q in (0, 2): add(int(tq * SR), kick())
            if q == 2 and b % 2: add(int((tq + 0.75 * beat) * SR), kick() * 0.5)
            if q in (1, 3): add(int(tq * SR), brush())
            for e8 in (0, 1):
                sw = 0.58 if e8 else 0
                add(int((tq + sw * beat) * SR), hat(0.1 if e8 else 0.14))
    # vinyl crackle + warm low-pass
    cr = np.zeros(len(out), np.float32); idx = rng.integers(0, len(out), int(dur * 9)); cr[idx] = rng.standard_normal(len(idx)) * 0.25
    out += np.convolve(cr, np.exp(-np.arange(60) / 8), mode='same').astype(np.float32)
    out += rng.standard_normal(len(out)).astype(np.float32) * 0.004
    a = np.exp(-2 * np.pi * 3800 / SR); y = np.empty_like(out); s = 0.0
    from scipy.signal import lfilter
    y = lfilter([1 - a], [1, -a], out).astype(np.float32)
    return y[:n]

def marimba(dur, bpm=120, seed=5, chords=None):
    """Bright marimba + plucked bass + claps + shaker (sunny/outdoor clips)."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 4 * beat
    chords = chords or [[55, 59, 62], [52, 55, 59], [48, 52, 55], [50, 54, 57]]  # G Em C D
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0: x = x[-i:]; i = 0
        if i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def mar(f, v, d=0.5):
        m = int(d * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + 0.35 * np.sin(2 * np.pi * 3.98 * f * t) * np.exp(-t * 28) + 0.1 * np.sin(2 * np.pi * 9.9 * f * t) * np.exp(-t * 60)
        return (x * np.minimum(1, t / 0.002) * v).astype(np.float32)
    def bass(f, d, v):
        m = int(d * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * t + 0.8 * np.sin(2 * np.pi * f * t) * np.exp(-t * 6)) * np.exp(-t * 3.5)
        return (x * np.minimum(1, t / 0.004) * v).astype(np.float32)
    def clap():
        m = int(0.2 * SR); t = np.arange(m) / SR; x = rng.standard_normal(m).astype(np.float32)
        env = np.zeros(m)
        for o in (0, 0.009, 0.018, 0.026):
            k = int(o * SR); env[k:] += np.exp(-t[:m - k] * (60 if o < 0.02 else 18))
        x = x - np.convolve(x, np.ones(3) / 3, mode='same')
        return (x * env * 0.22).astype(np.float32)
    def shaker(g):
        m = int(0.07 * SR); t = np.arange(m) / SR; x = rng.standard_normal(m).astype(np.float32)
        x = x - np.convolve(x, np.ones(5) / 5, mode='same')
        return (x * np.sin(np.pi * t / t[-1]) * g).astype(np.float32)
    pat = [0, 2, 1, 2, 0, 1, 2, 1]  # 8th-note arpeggio over chord tones
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; ch = chords[b % len(chords)]
        for e in range(8):
            mn = ch[pat[e]] + (12 if e in (3, 6) else 0)
            add(int((t0 + e * beat / 2 + (0.02 if e % 2 else 0)) * SR), mar(mtof(mn + 12), 0.15 if e % 2 else 0.2))
        for q in range(4):
            tq = t0 + q * beat
            if q in (0, 2): add(int(tq * SR), bass(mtof(ch[0] - 24 + (7 if q == 2 else 0)), beat * 1.6, 0.35))
            if q in (1, 3): add(int(tq * SR), clap())
            for s16 in range(4): add(int((tq + s16 * beat / 4) * SR), shaker(0.07 if s16 % 2 else 0.04))
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * 6500 / SR)
    return lfilter([1 - a], [1, -a], out).astype(np.float32)[:n]

def pizz(dur, bpm=100, seed=7, chords=None):
    """Playful pizzicato strings + glockenspiel + finger snaps (clinic / curious clips)."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 4 * beat
    chords = chords or [[53, 57, 60], [50, 53, 57], [46, 50, 53], [48, 52, 55]]  # F Dm Bb C
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0: x = x[-i:]; i = 0
        if i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def pz(f, v):
        m = int(0.45 * SR); t = np.arange(m) / SR
        x = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 9) + 0.15 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 14)) * np.exp(-t * 6.5)
        x[:int(0.004 * SR)] += rng.standard_normal(int(0.004 * SR)) * 0.2
        return (x * np.minimum(1, t / 0.003) * v).astype(np.float32)
    def glock(f, v):
        m = int(1.2 * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * t) * np.exp(-t * 2.5) + 0.3 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 6) + 0.12 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t * 12)
        return (x * np.minimum(1, t / 0.002) * v).astype(np.float32)
    def snap():
        m = int(0.08 * SR); t = np.arange(m) / SR; x = rng.standard_normal(m).astype(np.float32)
        x = x - np.convolve(x, np.ones(6) / 6, mode='same')
        return (x * np.exp(-t * 70) * 0.25 + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 90) * 0.15).astype(np.float32)
    mel = [2, 1, 0, 1, 2, 2, 1, 0]
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; ch = chords[b % len(chords)]
        add(int(t0 * SR), pz(mtof(ch[0] - 12), 0.32)); add(int((t0 + 2 * beat) * SR), pz(mtof(ch[0] - 12 + 7), 0.26))
        for e in range(8):
            if e % 2: add(int((t0 + e * beat / 2) * SR), pz(mtof(ch[e % 3] + 12), 0.12))
        for q in range(4):
            if q in (1, 3): add(int((t0 + q * beat) * SR), snap())
        for k in range(2 if b % 2 else 3):
            add(int((t0 + (0.5 + 1.5 * k) * beat) * SR), glock(mtof(ch[mel[(b + k) % 8]] + 24), 0.06))
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * 7000 / SR)
    return lfilter([1 - a], [1, -a], out).astype(np.float32)[:n]

def jazz(dur, bpm=88, seed=11, chords=None):
    """Late-night library jazz: walking upright bass, vibraphone with tremolo, brushed snare swirls."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 4 * beat
    chords = chords or [[50, 53, 57, 60], [43, 47, 50, 53], [48, 52, 55, 59], [45, 49, 52, 55]]  # Dm7 G7 Cmaj7 A7
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0: x = x[-i:]; i = 0
        if i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def bass(f, v):
        m = int(beat * 1.1 * SR); t = np.arange(m) / SR
        x = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 5)) * np.exp(-t * 3.2)
        x[:int(0.01 * SR)] += rng.standard_normal(int(0.01 * SR)) * 0.08
        return (x * np.minimum(1, t / 0.006) * v).astype(np.float32)
    def vib(f, d, v):
        m = int(d * SR); t = np.arange(m) / SR
        x = (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 8)) * np.exp(-t * 1.2) * (1 + 0.25 * np.sin(2 * np.pi * 5.5 * t))
        return (x * np.minimum(1, t / 0.003) * v).astype(np.float32)
    def brush(d, g):
        m = int(d * SR); t = np.arange(m) / SR; x = rng.standard_normal(m).astype(np.float32)
        x = np.convolve(x, np.ones(8) / 8, mode='same')
        return (x * np.sin(np.pi * t / d) ** 2 * g).astype(np.float32)
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; ch = chords[b % len(chords)]
        walk = [ch[0] - 12, ch[1] - 12, ch[2] - 12, ch[3] - 12 + (1 if b % 2 else -2)]
        for q in range(4):
            add(int((t0 + q * beat) * SR), bass(mtof(walk[q]), 0.38))
            add(int((t0 + q * beat) * SR), brush(beat * 0.9, 0.05 if q % 2 == 0 else 0.08))
        for k, mn in enumerate(ch[1:]):
            add(int((t0 + 1.5 * beat + 0.015 * k) * SR), vib(mtof(mn + 12), beat * 1.6, 0.07))
        if b % 2: add(int((t0 + 3.5 * beat) * SR), vib(mtof(ch[3] + 24), beat, 0.05))
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * 5000 / SR)
    return lfilter([1 - a], [1, -a], out).astype(np.float32)[:n]

def musicbox(dur, bpm=84, seed=13, chords=None):
    """Kitchen-clock waltz in 3/4: music-box melody, soft felt-piano chords, pizzicato bass, a quiet tick-tock."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 3 * beat
    chords = chords or [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50]]  # C Am F G
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0: x = x[-i:]; i = 0
        if i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def box(f, v):  # music-box tine: bright partials, fast decay, tiny detune shimmer
        m = int(1.6 * SR); t = np.arange(m) / SR
        x = (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 4) + 0.2 * np.sin(2 * np.pi * f * 4.95 * t) * np.exp(-t * 9)
             + 0.3 * np.sin(2 * np.pi * f * 1.003 * t)) * np.exp(-t * 2.6)
        return (x * np.minimum(1, t / 0.002) * v).astype(np.float32)
    def felt(f, d, v):  # soft piano chord tone
        m = int(d * SR); t = np.arange(m) / SR
        x = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3)) * np.exp(-t * 1.8)
        return (x * np.minimum(1, t / 0.012) * np.minimum(1, (d - t) / 0.1) * v).astype(np.float32)
    def pizzb(f, v):
        m = int(0.5 * SR); t = np.arange(m) / SR
        x = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 8)) * np.exp(-t * 7)
        return (x * np.minimum(1, t / 0.004) * v).astype(np.float32)
    def tock(f, g):
        m = int(0.06 * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * t) * np.exp(-t * 90) + rng.standard_normal(m) * np.exp(-t * 200) * 0.15
        return (x * g).astype(np.float32)
    # 4-bar melody fragments (scale degrees over each chord), varied every 8 bars
    mel = [[67, 72, 76], [69, 72, 76], [65, 69, 72], [67, 71, 74]]
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; ch = chords[b % 4]
        add(int(t0 * SR), pizzb(mtof(ch[0] - 12), 0.34))
        for q in (1, 2):
            for k, mn in enumerate(ch): add(int((t0 + q * beat + 0.01 * k) * SR), felt(mtof(mn + 12), beat * 0.9, 0.045))
        for q in range(3): add(int((t0 + q * beat) * SR), tock(1900 if q == 0 else 1400, 0.03))
        line = mel[b % 4] if (b // 8) % 2 == 0 else mel[b % 4][::-1]
        for q, mn in enumerate(line):
            add(int((t0 + q * beat) * SR), box(mtof(mn + 12), 0.075 if q == 0 else 0.055))
        if b % 4 == 3: add(int((t0 + 2.5 * beat) * SR), box(mtof(line[-1] + 14), 0.04))
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * 7000 / SR)
    return lfilter([1 - a], [1, -a], out).astype(np.float32)[:n]

def frost(dur, bpm=72, seed=17, chords=None):
    """Winter tension: airy pad, glassy bell arpeggios, soft low pulse (heartbeat-like), sleigh-bell shimmer on bar starts."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 3, np.float32); beat = 60 / bpm; bar = 4 * beat
    chords = chords or [[50, 53, 57], [46, 50, 53], [41, 45, 48], [48, 52, 55]]  # Dm Bb F C
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0: x = x[-i:]; i = 0
        if i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def pad(fs, d, v):
        m = int(d * SR); t = np.arange(m) / SR; x = np.zeros(m)
        for f in fs:
            for dt in (-0.004, 0, 0.005): x += np.sin(2 * np.pi * f * (1 + dt) * t + rng.random() * 6) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * t))
        return (x * np.minimum(1, np.minimum(t / 0.8, (d - t) / 0.8)) * v).astype(np.float32)
    def glass(f, v):
        m = int(1.8 * SR); t = np.arange(m) / SR
        x = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 5) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 11)) * np.exp(-t * 2.2)
        return (x * np.minimum(1, t / 0.002) * v).astype(np.float32)
    def pulse(v):
        m = int(0.25 * SR); t = np.arange(m) / SR
        return (np.sin(2 * np.pi * (55 + 30 * np.exp(-t * 30)) * t) * np.exp(-t * 14) * v).astype(np.float32)
    def bells(v):
        m = int(0.5 * SR); t = np.arange(m) / SR; x = np.zeros(m)
        for k in range(6): x += np.sin(2 * np.pi * (5200 + 900 * k) * t + k) * np.exp(-t * (20 + 4 * k)) * (rng.random() * 0.5 + 0.5)
        return (x * v * 0.2).astype(np.float32)
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; ch = chords[b % 4]
        add(int(t0 * SR), pad([mtof(m) for m in ch], bar + 0.9, 0.03))
        add(int(t0 * SR), bells(0.35))
        for q in range(4):
            add(int((t0 + q * beat) * SR), pulse(0.22 if q in (0, 2) else 0.0))
            add(int((t0 + q * beat + beat * 0.33) * SR), pulse(0.11 if q in (0, 2) else 0.0))
        arp = [ch[0] + 24, ch[1] + 24, ch[2] + 24, ch[1] + 24 + 12]
        for q in range(8): add(int((t0 + q * beat / 2) * SR), glass(mtof(arp[q % 4]), 0.045 if q % 2 == 0 else 0.03))
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * 9000 / SR)
    return lfilter([1 - a], [1, -a], out).astype(np.float32)[:n]

def boogie(dur, bpm=128, seed=21, chords=None):
    """Diner rock'n'roll shuffle: walking boogie bass, piano stabs on the offbeats, brushed backbeat, swing 8ths."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 4 * beat
    roots = chords or [45, 45, 50, 45, 52, 50, 45, 52]  # A A D A E D A E (12-bar-ish, 8 bars)
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0: x = x[-i:]; i = 0
        if i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def bass(f, d, v):
        m = int(d * SR); t = np.arange(m) / SR
        x = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 5) * np.minimum(1, t / 0.005)
        return (x * v).astype(np.float32)
    def stab(fs, v):
        m = int(0.22 * SR); t = np.arange(m) / SR; x = np.zeros(m)
        for f in fs: x += (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t) + 0.15 * np.sin(2 * np.pi * 3 * f * t)) * np.exp(-t * 14)
        return (x * np.minimum(1, t / 0.003) * v).astype(np.float32)
    def snare(v):
        m = int(0.18 * SR); t = np.arange(m) / SR
        return ((rng.standard_normal(m) * 0.7 + np.sin(2 * np.pi * 190 * t) * 0.4) * np.exp(-t * 22) * v).astype(np.float32)
    def kickd(v):
        m = int(0.2 * SR); t = np.arange(m) / SR
        return (np.sin(2 * np.pi * (50 + 60 * np.exp(-t * 35)) * t) * np.exp(-t * 16) * v).astype(np.float32)
    def hat(v):
        m = int(0.05 * SR); t = np.arange(m) / SR
        return (rng.standard_normal(m) * np.exp(-t * 90) * v).astype(np.float32)
    walk = [0, 4, 7, 9, 10, 9, 7, 4]
    sw = beat * 2 / 3
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; r = roots[b % len(roots)]
        for q in range(4):
            for e, off in enumerate((0, sw)):
                add(int((t0 + q * beat + off) * SR), bass(mtof(r - 12 + walk[q * 2 + e]), beat * 0.5, 0.2))
                add(int((t0 + q * beat + off) * SR), hat(0.05 if e else 0.03))
            add(int((t0 + q * beat) * SR), kickd(0.3 if q in (0, 2) else 0.0))
            if q in (1, 3): add(int((t0 + q * beat) * SR), snare(0.16))
            add(int((t0 + q * beat + sw) * SR), stab([mtof(r + 12), mtof(r + 16), mtof(r + 19), mtof(r + 22)], 0.035))
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * 8000 / SR)
    return lfilter([1 - a], [1, -a], out).astype(np.float32)[:n]


def ragtime(dur, bpm=104, seed=31, chords=None):
    """Old-time apothecary ragtime: stride piano (bass note / chord oom-pah), a bouncy syncopated melody, slightly detuned honky-tonk strings, banjo plucks."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 4 * beat
    prog = chords or [(48, [0, 4, 7]), (48, [0, 4, 7]), (53, [0, 4, 9]), (48, [0, 4, 7]), (50, [0, 3, 7, 10]), (55, [0, 4, 7, 10]), (48, [0, 4, 7]), (55, [0, 4, 7, 10])]
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0: x = x[-i:]; i = 0
        if i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def piano(fs, d, v, bright=0.5):
        m = int(d * SR); t = np.arange(m) / SR; x = np.zeros(m)
        for f in fs:
            for det in (0.997, 1.003):  # honky-tonk detune
                ff = f * det; x += (np.sin(2 * np.pi * ff * t) + bright * 0.5 * np.sin(2 * np.pi * 2 * ff * t) + bright * 0.2 * np.sin(2 * np.pi * 3 * ff * t)) * np.exp(-t * (3 + ff / 600))
        return (x * np.minimum(1, t / 0.004) * v * 0.5).astype(np.float32)
    def banjo(f, v):
        m = int(0.35 * SR); t = np.arange(m) / SR
        x = np.sign(np.sin(2 * np.pi * f * t)) * 0.3 + np.sin(2 * np.pi * f * t)
        return (x * np.exp(-t * 18) * v).astype(np.float32)
    def tap(v):
        m = int(0.04 * SR); t = np.arange(m) / SR
        return (rng.standard_normal(m) * np.exp(-t * 120) * v).astype(np.float32)
    mel = [12, 16, 19, 16, 21, 19, 16, 14]
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; r, iv = prog[b % len(prog)]
        for q in range(4):
            tq = t0 + q * beat
            if q % 2 == 0: add(int(tq * SR), piano([mtof(r - 12 + (7 if q == 2 else 0))], beat * 0.9, 0.22, 0.3))
            else: add(int(tq * SR), piano([mtof(r + i) for i in iv], beat * 0.6, 0.09, 0.6))
            add(int(tq * SR), tap(0.03))
            # syncopated right hand: on the "and" of 1 and 3, plus beat 4
            if q in (0, 2):
                k = (b * 2 + q // 2) % len(mel); add(int((tq + beat * 0.5) * SR), piano([mtof(r + 12 + (mel[k] - 12) + 12 * 0)], beat * 0.7, 0.06, 0.8))
            if q == 3 and rng.random() < 0.7: add(int(tq * SR), banjo(mtof(r + 12 + iv[(b + q) % len(iv)]), 0.05))
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * 6500 / SR)
    y = lfilter([1 - a], [1, -a], out).astype(np.float32)[:n]
    # warm old-record crackle, very low
    cr = (rng.random(n) < 0.0006).astype(np.float32) * rng.standard_normal(n).astype(np.float32) * 0.05
    return y + cr


def jingle(dur, bpm=118, seed=41, chords=None):
    """Original festive bed: glockenspiel melody on a major pentatonic, sleigh-bell shaker on 8ths, pizzicato bass, soft pad. No borrowed tune."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 4 * beat
    prog = chords or [(60, [0, 4, 7]), (57, [0, 3, 7]), (65, [0, 4, 7]), (67, [0, 4, 7])]
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0 or i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def glock(f, v):
        m = int(1.2 * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 8) + 0.15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 16)
        return (x * np.exp(-t * 3.2) * np.minimum(1, t / 0.002) * v).astype(np.float32)
    def bells(v):
        m = int(0.12 * SR); t = np.arange(m) / SR; x = np.zeros(m)
        for f in (5200, 6900, 8300, 9700): x += np.sin(2 * np.pi * f * (1 + 0.01 * rng.standard_normal()) * t)
        x = x * 0.25 + rng.standard_normal(m) * 0.5
        return (x * np.exp(-t * 45) * v).astype(np.float32)
    def pizz(f, v):
        m = int(0.4 * SR); t = np.arange(m) / SR
        return ((np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 9) * v).astype(np.float32)
    def pad(fs, d, v):
        m = int(d * SR); t = np.arange(m) / SR; x = np.zeros(m)
        for f in fs: x += np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 1.003 * t)
        env = np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.4)
        return (x * env * v).astype(np.float32)
    penta = [0, 2, 4, 7, 9]
    motif = [int(rng.integers(0, 5)) for _ in range(8)]
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; r, iv = prog[b % len(prog)]
        add(int(t0 * SR), pad([mtof(r + i - 12) for i in iv], bar, 0.018))
        for q in range(4):
            add(int((t0 + q * beat) * SR), pizz(mtof(r - 24 + (0 if q % 2 == 0 else 7)), 0.11))
        for e in range(8):
            add(int((t0 + e * beat / 2) * SR), bells(0.022 if e % 2 else 0.035))
        if b % 4 != 3:
            for k in range(4 if b % 2 == 0 else 3):
                st = motif[(k + b) % 8]; nt = 72 + penta[st] + (0 if r == 60 else -3 if r == 57 else 5 if r == 65 else 7)
                add(int((t0 + k * beat * (1 if b % 2 == 0 else 1.333)) * SR), glock(mtof(nt), 0.07))
    from scipy.signal import lfilter
    a = np.exp(-2 * np.pi * 9000 / SR)
    return lfilter([1 - a], [1, -a], out).astype(np.float32)[:n]


def orbit(dur, bpm=100, seed=51, chords=None):
    """Spacey but light: a plucked-synth arpeggio over a soft pad, a sub pulse on the beat, airy sparkle hats. Original."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 4 * beat
    prog = chords or [(57, [0, 3, 7, 10]), (53, [0, 4, 7, 11]), (60, [0, 4, 7, 9]), (55, [0, 4, 7, 10])]
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0 or i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def pluck(f, v, d=0.5):
        m = int(d * SR); t = np.arange(m) / SR
        x = np.sign(np.sin(2 * np.pi * f * t)) * 0.25 + np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)
        from scipy.signal import lfilter
        a = np.exp(-2 * np.pi * (1800 + 2500 * np.exp(-t[0] * 10)) / SR)
        x = lfilter([1 - a], [1, -a], x)
        return (x * np.exp(-t * 7) * np.minimum(1, t / 0.003) * v).astype(np.float32)
    def pad(fs, d, v):
        m = int(d * SR); t = np.arange(m) / SR; x = np.zeros(m)
        for f in fs:
            for det in (0.996, 1.0, 1.004): x += np.sin(2 * np.pi * f * det * t + det * 7)
        env = np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.6)
        return (x * env * v).astype(np.float32)
    def sub(f, v):
        m = int(0.35 * SR); t = np.arange(m) / SR
        return (np.sin(2 * np.pi * f * t) * np.exp(-t * 8) * v).astype(np.float32)
    def hat(v):
        m = int(0.05 * SR); t = np.arange(m) / SR
        x = rng.standard_normal(m); x = x - np.convolve(x, np.ones(6) / 6, mode='same')
        return (x * np.exp(-t * 90) * v).astype(np.float32)
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; r, iv = prog[b % len(prog)]
        add(int(t0 * SR), pad([mtof(r + i - 12) for i in iv[:3]], bar, 0.012))
        for q in range(4): add(int((t0 + q * beat) * SR), sub(mtof(r - 24), 0.12))
        for e in range(8):
            k = [0, 1, 2, 3, 2, 1, 3, 2][(e + b) % 8]; oc = 12 if e % 4 == 3 else 0
            add(int((t0 + e * beat / 2) * SR), pluck(mtof(r + iv[k % len(iv)] + oc), 0.05))
            add(int((t0 + e * beat / 2 + beat / 4) * SR), hat(0.012 if e % 2 else 0.02))
    return out[:n].astype(np.float32)


def void(dur, bpm=92, seed=61, chords=None):
    """Curious space-mystery bed (original): a low sub drone, a celesta motif that plays and stops, a soft clock tick
    on 2 and 4, and a reverse swell every four bars. Light enough for comedy, dark enough for a black hole."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 3, np.float32); beat = 60 / bpm; bar = 4 * beat
    prog = chords or [(57, [0, 3, 7, 14]), (53, [0, 4, 7, 11]), (50, [0, 3, 7, 14]), (52, [0, 5, 7, 10])]
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0 or i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def celesta(f, v, d=0.9):
        m = int(d * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2.0 * f * t) * np.exp(-t * 6) + 0.18 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-t * 11)
        return (x * np.exp(-t * 4.2) * np.minimum(1, t / 0.002) * v).astype(np.float32)
    def drone(f, d, v):
        m = int(d * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t + 0.7) + 0.12 * np.sin(2 * np.pi * 3.003 * f * t)
        env = np.minimum(1, t / 0.9) * np.minimum(1, (d - t) / 0.9) * (0.85 + 0.15 * np.sin(2 * np.pi * 0.25 * t))
        return (x * env * v).astype(np.float32)
    def tick(v):
        m = int(0.03 * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * 1250 * t) * np.exp(-t * 260) + 0.4 * rng.standard_normal(m) * np.exp(-t * 600)
        return (x * v).astype(np.float32)
    def swell(d, v):
        m = int(d * SR); t = np.arange(m) / SR
        x = rng.standard_normal(m); k = 1 + (t / d) * 30
        y = np.zeros(m); acc = 0.0; a = np.exp(-2 * np.pi * (300 + 3500 * (t / d) ** 2) / SR)
        for i in range(0, m, 64):  # piecewise one-pole low-pass that opens up as it rises
            seg = x[i:i + 64]; aa = a[i]; o = np.empty(len(seg))
            for j, s in enumerate(seg): acc = aa * acc + (1 - aa) * s; o[j] = acc
            y[i:i + 64] = o
        return (y * (t / d) ** 2.5 * v).astype(np.float32)
    motifs = [[0, 2, None, 1, 3, None, 2, None], [1, None, 3, 2, None, 0, None, None], [2, 3, None, 1, None, 2, 0, None], [3, None, 2, None, 1, None, None, None]]
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; r, iv = prog[b % len(prog)]
        add(int(t0 * SR), drone(mtof(r - 24), bar * 1.05, 0.1))
        for e, k in enumerate(motifs[(b + seed) % len(motifs)]):
            if k is None: continue
            add(int((t0 + e * beat / 2) * SR), celesta(mtof(r + 12 + iv[k]), 0.07 if e % 2 == 0 else 0.05))
        for q in (1, 3): add(int((t0 + q * beat) * SR), tick(0.05))
        if b % 4 == 3: add(int((t0 + 2 * beat) * SR), swell(2 * beat, 0.05))
    return out[:n].astype(np.float32)


def arcade(dur, bpm=118, seed=73, chords=None):
    """Bouncy 8-bit space arcade (original): square-wave arpeggios, a pulse bass, a noise snare, little coin blips."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 2, np.float32); beat = 60 / bpm; bar = 4 * beat
    prog = chords or [(60, [0, 4, 7, 12]), (57, [0, 3, 7, 12]), (53, [0, 4, 7, 12]), (55, [0, 4, 7, 10])]
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0 or i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def sq(f, d, v, duty=0.5):
        m = int(d * SR); t = np.arange(m) / SR; ph = (f * t) % 1.0
        x = np.where(ph < duty, 1.0, -1.0); x = np.convolve(x, np.ones(6) / 6, mode='same')
        return (x * np.exp(-t * 6) * np.minimum(1, t / 0.002) * v).astype(np.float32)
    def tri(f, d, v):
        m = int(d * SR); t = np.arange(m) / SR; ph = (f * t) % 1.0
        return ((2 * np.abs(2 * ph - 1) - 1) * np.minimum(1, (d - t) / 0.02) * v).astype(np.float32)
    def snare(v):
        m = int(0.12 * SR); t = np.arange(m) / SR; x = rng.standard_normal(m)
        return (x * np.exp(-t * 30) * v).astype(np.float32)
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; r, iv = prog[b % len(prog)]
        for e in range(16):
            k = [0, 1, 2, 3, 2, 1, 2, 3][e % 8]
            add(int((t0 + e * beat / 4) * SR), sq(mtof(r + 12 + iv[k]), beat / 4 * 0.9, 0.03, 0.25 if b % 2 else 0.5))
        for q in range(4):
            add(int((t0 + q * beat) * SR), tri(mtof(r - 12 + (7 if q % 2 else 0)), beat * 0.45, 0.14))
            if q % 2: add(int((t0 + q * beat) * SR), snare(0.05))
        if b % 2 == 1: add(int((t0 + 3.5 * beat) * SR), sq(mtof(r + 31), 0.12, 0.025, 0.125))
    return out[:n].astype(np.float32)


def dawn(dur, bpm=96, seed=81, chords=None):
    """Warm 'time-lapse' bed (original): a soft FM-piano arpeggio climbing through each chord, a woody clock tick on every
    beat, a low pad, and a bell on each bar's first beat."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 3, np.float32); beat = 60 / bpm; bar = 4 * beat
    prog = chords or [(62, [0, 4, 7, 11, 14]), (59, [0, 3, 7, 10, 14]), (55, [0, 4, 7, 11, 14]), (57, [0, 4, 7, 9, 14])]
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0 or i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def piano(f, v, d=1.2):
        m = int(d * SR); t = np.arange(m) / SR
        mod = np.sin(2 * np.pi * f * 2 * t) * 1.1 * np.exp(-t * 5)
        x = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 2.6) + 0.2 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 7)
        return (x * np.minimum(1, t / 0.004) * v).astype(np.float32)
    def wood(v, f=900):
        m = int(0.06 * SR); t = np.arange(m) / SR
        return ((np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * 2.7 * f * t)) * np.exp(-t * 90) * v).astype(np.float32)
    def pad(fs, d, v):
        m = int(d * SR); t = np.arange(m) / SR; x = np.zeros(m)
        for f in fs: x += np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t + 1)
        return (x * np.minimum(1, t / 0.5) * np.minimum(1, (d - t) / 0.5) * v).astype(np.float32)
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; r, iv = prog[b % len(prog)]
        add(int(t0 * SR), pad([mtof(r - 12), mtof(r - 5)], bar, 0.02))
        add(int(t0 * SR), piano(mtof(r + 24), 0.025, 2.0))
        for e in range(8):
            add(int((t0 + e * beat / 2) * SR), piano(mtof(r + iv[e % len(iv)] + (12 if e >= 5 else 0)), 0.045))
        for q in range(4): add(int((t0 + q * beat) * SR), wood(0.05 if q % 2 else 0.07, 900 if q % 2 else 1200))
    return out[:n].astype(np.float32)


def desert(dur, bpm=88, seed=97, chords=None):
    """Lonely 'Mars western' bed (original): plucked Karplus-Strong guitar picking, a slow tom heartbeat, a wind-like
    pad. Sparse and dusty, a little funny."""
    from scipy.signal import lfilter
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 3, np.float32); beat = 60 / bpm; bar = 4 * beat
    prog = chords or [(52, [0, 7, 12, 15, 19]), (50, [0, 7, 12, 15, 19]), (48, [0, 7, 12, 16, 19]), (47, [0, 7, 12, 15, 18])]
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0 or i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def pluck(f, v, d=1.6):
        N = max(2, int(SR / f)); m = int(d * SR)
        x = np.zeros(m); x[:N] = rng.uniform(-1, 1, N)
        a = np.zeros(N + 2); a[0] = 1; a[N] = -0.497; a[N + 1] = -0.497
        y = lfilter([1.0], a, x)
        return (y * v).astype(np.float32)
    def tom(v):
        m = int(0.4 * SR); t = np.arange(m) / SR
        return (np.sin(2 * np.pi * (90 * np.exp(-t * 6) + 55) * t) * np.exp(-t * 7) * v).astype(np.float32)
    def air(d, v):
        m = int(d * SR); x = rng.standard_normal(m); x = np.convolve(x, np.ones(60) / 60, mode='same')
        t = np.arange(m) / SR
        return (x * np.minimum(1, t / 1.0) * np.minimum(1, (d - t) / 1.0) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.2 * t)) * v).astype(np.float32)
    pat = [0, 2, 1, 3, 2, 4, 3, 2]
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; r, iv = prog[b % len(prog)]
        add(int(t0 * SR), air(bar, 0.25))
        for e in range(8):
            if e in (5,) and b % 2: continue
            add(int((t0 + e * beat / 2) * SR), pluck(mtof(r + iv[pat[e]]), 0.12 if e % 2 == 0 else 0.08))
        for q in (0, 2): add(int((t0 + q * beat) * SR), tom(0.14 if q == 0 else 0.09))
    return out[:n].astype(np.float32)


def puddle(dur, bpm=78, seed=123, chords=None):
    """Rainy-window bed (original): soft kalimba tines in a lazy syncopated pattern, a round upright-bass pulse,
    brushed rim clicks and a faint rain hiss underneath. Cosy, a little wistful."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR); out = np.zeros(n + SR * 3, np.float32); beat = 60 / bpm; bar = 4 * beat
    prog = chords or [(57, [0, 3, 7, 10, 12]), (53, [0, 4, 7, 11, 12]), (55, [0, 4, 7, 9, 14]), (52, [0, 3, 7, 10, 12])]
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    def add(i, x):
        if i < 0 or i >= len(out): return
        x = x[: len(out) - i]; out[i:i + len(x)] += x
    def kal(f, v, d=1.1):
        m = int(d * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 30) + 0.12 * np.sin(2 * np.pi * f * 2.01 * t)
        return (x * np.exp(-t * 3.2) * np.minimum(1, t / 0.002) * v).astype(np.float32)
    def bass(f, v, d=0.6):
        m = int(d * SR); t = np.arange(m) / SR
        x = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)
        return (x * np.exp(-t * 4.5) * np.minimum(1, t / 0.01) * v).astype(np.float32)
    def rim(v):
        m = int(0.05 * SR); t = np.arange(m) / SR
        x = rng.standard_normal(m) * np.exp(-t * 120) + 0.5 * np.sin(2 * np.pi * 1700 * t) * np.exp(-t * 90)
        return (x * v).astype(np.float32)
    # faint rain hiss for the whole bed
    h = rng.standard_normal(len(out)).astype(np.float32); h = np.convolve(h, np.ones(6) / 6, mode='same') - np.convolve(h, np.ones(80) / 80, mode='same')
    out += h * 0.05
    pat = [(0, 0), (0.75, 2), (1.5, 1), (2, 3), (2.75, 4), (3.5, 2)]
    for b in range(int(dur / bar) + 2):
        t0 = b * bar; r, iv = prog[b % len(prog)]
        for (q, k) in pat:
            if b % 4 == 3 and q == 3.5: continue
            add(int((t0 + q * beat) * SR), kal(mtof(r + 12 + iv[k]), 0.10 if q in (0, 2) else 0.07))
        add(int(t0 * SR), bass(mtof(r - 12), 0.22)); add(int((t0 + 2.5 * beat) * SR), bass(mtof(r - 12 + 7), 0.15))
        for q in (1, 3): add(int((t0 + q * beat) * SR), rim(0.05))
    return out[:n].astype(np.float32)
