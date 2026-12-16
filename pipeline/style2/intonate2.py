# Intonation v2: a statement ENDS FALLING, a question ENDS RISING. Each line's last word is measured; only lines whose
# ending is wrong (a statement that rises or stays flat, a question that does not rise) get their last word's pitch
# rewritten (WORLD vocoder, same timing), and only that tail is crossfaded in, so the rest of the line stays untouched.
# Lines ending in "..." or "," are continuations and are left alone.
# usage: python3 intonate2.py <dir> [--q 5] [--s 3.5] [--report]      (keeps the untouched take in audio/voice_flat.wav)
import sys, os, json, shutil, numpy as np, soundfile as sf, pyworld as pw

args = sys.argv[1:]; D = args[0]
Q = float(args[args.index('--q') + 1]) if '--q' in args else 5.0      # question: rise over the last word (semitones)
S = float(args[args.index('--s') + 1]) if '--s' in args else 3.5      # statement: fall below the line's middle pitch
REPORT = '--report' in args
src = f'{D}/audio/voice_flat.wav'
if not os.path.exists(src): shutil.copy(f'{D}/audio/voice.wav', src)
x, fs = sf.read(src, dtype='float64'); out = x.copy()
W = json.load(open(f'{D}/audio/words.json'))
st = lambda f, ref: 12 * np.log2(np.maximum(f, 1) / ref)

def kind_of(text):
    t = text.strip().rstrip('"\'”)')
    if t.endswith('?'): return 'q'
    if t.endswith('...') or t.endswith('…') or t.endswith(','): return 'c'
    return 's'

def measure(f0, t, w0):
    """(line median Hz, last-word start level st, end level st, slope st) on voiced frames."""
    v = f0 > 0
    if v.sum() < 6: return None
    med = np.median(f0[v])
    m = v & (t >= w0)
    idx = np.where(m)[0]
    if len(idx) < 4: return None
    k = max(2, len(idx) // 3)
    a = np.median(st(f0[idx[:k]], med)); b = np.median(st(f0[idx[-k:]], med))
    return med, a, b, b - a

print(f"{'line':>4} {'kind':>4}  {'start':>6} {'end':>6} {'slope':>6}   action   text")
for L in W['lines']:
    kind = kind_of(L['text'])
    ws = [w for w in W['words'] if w['line'] == L['i']]
    if not ws: continue
    a0, b0 = max(0, L['start'] - 0.05), min(len(x) / fs, L['end'] + 0.12)
    seg = x[int(a0 * fs):int(b0 * fs)]
    f0, sp, ap = pw.wav2world(seg, fs, frame_period=5.0)
    t = np.arange(len(f0)) * 0.005 + a0
    w0 = ws[-1]['start'] if len(ws[-1]['w']) > 2 or len(ws) < 2 else ws[-2]['start']  # a tiny last word ("it.") takes the word before
    r = measure(f0, t, w0)
    if r is None:
        print(f"{L['i']:>4} {kind:>4}  {'':>6} {'':>6} {'':>6}   unvoiced  {L['text'][:60]}"); continue
    med, s0, s1, slope = r
    if kind == 's' and min(s0, s1) <= -8:  # an octave-low reading = creak / octave error on the last word: not a contour to correct
        print(f"{L['i']:>4} {kind:>4}  {s0:+6.1f} {s1:+6.1f} {slope:+6.1f}   unreliable (kept)  {L['text'][:60]}"); continue
    need = (kind == 's' and (s1 > -1.5 or slope > -1.0)) or (kind == 'q' and slope < 3.0)
    action = 'keep'
    if need and not REPORT and kind in 'sq':
        f0n = f0.copy(); idx = np.where((t >= w0) & (f0 > 0))[0]
        u = np.clip((t[idx] - t[idx[0]]) / max(0.06, t[idx[-1]] - t[idx[0]]), 0, 1)
        kk = min(9, len(idx)); smooth = np.convolve(f0[idx], np.ones(kk) / kk, mode='same').clip(1)
        jit = np.clip(f0[idx] / smooth, 0.97, 1.03)                       # keep the voice's own micro-wobble
        if kind == 's':
            start = min(s0, 1.5)                                         # a statement's last word starts near the middle...
            target = start + (-S - start) * (1 - np.cos(np.pi * u)) / 2  # ...and glides down to S below it
        else:
            start = min(s0, 0.5); top = max(start + Q, 2.0)              # a question climbs at the end, above the middle
            target = start + (top - start) * u ** 1.6
        f0n[idx] = med * 2 ** (target / 12) * jit
        y = pw.synthesize(f0n, sp, ap, fs, frame_period=5.0)[:len(seg)]
        y = np.pad(y, (0, len(seg) - len(y)))
        # loudness of the rewritten tail matched to the original tail
        i0 = int((w0 - 0.03 - a0) * fs); i0 = max(0, i0)
        g = np.sqrt(np.mean(seg[i0:] ** 2) / max(1e-12, np.mean(y[i0:] ** 2))); y *= g
        n = int(0.025 * fs); wgt = np.zeros(len(seg)); wgt[i0:] = 1
        wgt[i0:i0 + n] = np.linspace(0, 1, len(wgt[i0:i0 + n]))
        i = int(a0 * fs); out[i:i + len(seg)] = out[i:i + len(seg)] * (1 - wgt) + y * wgt
        r2 = measure(f0n, t, w0); action = f"fixed -> end {r2[2]:+.1f} slope {r2[3]:+.1f}"
    elif need: action = 'WRONG'
    print(f"{L['i']:>4} {kind:>4}  {s0:+6.1f} {s1:+6.1f} {slope:+6.1f}   {action:<8} {L['text'][:60]}")
if not REPORT: sf.write(f'{D}/audio/voice.wav', out.astype(np.float32), fs)
