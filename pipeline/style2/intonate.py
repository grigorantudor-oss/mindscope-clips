# Give question lines a real question intonation (pitch rise on the last word), same timing.
# Usage: python3 intonate.py <short dir> [semitones]   (edits audio/voice.wav, keeps audio/voice_flat.wav)
import sys, os, json, shutil, numpy as np, soundfile as sf, pyworld as pw
D = sys.argv[1]; ST = float(sys.argv[2]) if len(sys.argv) > 2 else 6.0
src = f'{D}/audio/voice_flat.wav'
if not os.path.exists(src): shutil.copy(f'{D}/audio/voice.wav', src)
x, fs = sf.read(src, dtype='float64'); out = x.copy()
W = json.load(open(f'{D}/audio/words.json'))
for L in W['lines']:
    if not L['text'].strip().endswith('?'): continue
    ws = [w for w in W['words'] if w['line'] == L['i']]
    a, b = max(0, L['start'] - 0.05), min(len(x) / fs, L['end'] + 0.12)
    seg = x[int(a * fs):int(b * fs)]
    f0, sp, ap = pw.wav2world(seg, fs, frame_period=5.0)
    t = np.arange(len(f0)) * 0.005 + a
    w0 = ws[-1]['start']; w1 = L['end']
    f0n = f0 * 2 ** (0.8 / 12)
    m = (t >= w0) & (f0 > 0)
    if m.any():  # replace the falling end with a rising question contour
        idx = np.where(m)[0]; base = np.median(f0[idx[: max(3, len(idx) // 4)]]) * 2 ** (0.8 / 12)
        r = np.clip((t - w0) / max(0.05, w1 - w0), 0, 1)
        kk = min(9, len(idx)); jit = f0[idx] / np.convolve(f0[idx], np.ones(kk) / kk, mode="same").clip(1)
        f0n[idx] = base * 2 ** (ST * r[idx] ** 1.3 / 12) * np.clip(jit, 0.97, 1.03)
    y = pw.synthesize(f0n, sp, ap, fs, frame_period=5.0)[:len(seg)]
    y = np.pad(y, (0, len(seg) - len(y)))
    y *= np.sqrt(np.mean(seg ** 2) / max(1e-12, np.mean(y ** 2)))
    n = int(0.02 * fs); fade = np.ones(len(seg)); fade[:n] = np.linspace(0, 1, n); fade[-n:] = np.linspace(1, 0, n)
    i = int(a * fs); out[i:i + len(seg)] = out[i:i + len(seg)] * (1 - fade) + y * fade
    v = f0[(t >= w0) & (f0 > 0)]; vn = f0n[(t >= w0) & (f0n > 0)]
    print(f"line {L['i']} '{L['text']}': last word f0 {v[0]:.0f}->{v[-1]:.0f} Hz  now {vn[0]:.0f}->{vn[-1]:.0f} Hz" if len(v) else f"line {L['i']}: unvoiced end")
sf.write(f'{D}/audio/voice.wav', out.astype(np.float32), fs)
