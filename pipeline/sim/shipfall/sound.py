# Procedural sound design + mix: audio/voice.wav + cues.js -> audio/mix_raw.wav (48k stereo). Loudness is done by ffmpeg (two-pass loudnorm).
import json, re, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000
C = json.loads(re.search(r'= (.*);', open('cues.js').read()).group(1)); K, L, T = C['K'], C['L'], C['T']
n = int(round(T * SR)); t = np.arange(n) / SR; rng = np.random.default_rng(7)
S = lambda i: L[i - 1][0]
tF, tH, tStern, tLoop = K['hits'] - 2.04, K['hits'], K['minute'] + 0.5, S(14)
def bp(x, lo=None, hi=None, o=2):
    if lo and hi: return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
    if lo: return sosfilt(butter(o, lo, 'high', fs=SR, output='sos'), x)
    return sosfilt(butter(o, hi, 'low', fs=SR, output='sos'), x)
def env(pts):  # piecewise-linear envelope [(time, value), ...]
    a = np.array(pts); return np.interp(t, a[:, 0], a[:, 1])
def smooth(x, sec):
    k = max(1, int(sec * SR)); return np.convolve(x, np.ones(k) / k, 'same')
noise = lambda: rng.standard_normal(n)
st = lambda x, w=0.3: np.stack([x * (1 - w * 0.5), np.roll(x, int(0.011 * SR)) * (1 - w * 0.5)], 1)  # cheap width
rail = ((t < tF) | (t >= tLoop)).astype(float); rail = smooth(rail, 0.15)
under = ((t >= tH) & (t < S(4))).astype(float); under = smooth(under, 0.08); above = 1 - under
far = np.clip((t - tStern) / 20, 0, 1)
# ocean: swell-modulated surf noise, closer/louder in the water
sw = 0.6 + 0.4 * np.sin(2 * np.pi * t / 7.3) * np.sin(2 * np.pi * t / 3.1 + 1)
ocean = bp(noise(), 120, 1800) * sw * (0.06 * rail + 0.16 * (1 - rail)) + bp(noise(), 40, 300) * 0.08 * sw
# rain: dense high crackle + droplets
rain = bp(noise(), 2500, 12000) * 0.05 * (0.6 + 0.4 * rail)
drops = np.zeros(n); idx = rng.integers(0, n, 2500); drops[idx] = rng.uniform(-1, 1, len(idx)); rain += bp(drops, 1500, 6000) * 0.25 * (1 - rail)
# engine: low drone with Doppler + distance across the stern pass
dist = np.sqrt((10.3 * (t - tStern)) ** 2 + 6 ** 2); dist = np.where(t < tF, 4.0, dist); dist = np.where(t >= tLoop, 4.0, dist)
vr = np.gradient(dist, 1 / SR); f0 = 46 * 343 / (343 + vr)
ph = 2 * np.pi * np.cumsum(f0) / SR
eng = (np.sin(ph) + 0.5 * np.sin(2 * ph + 0.3) + 0.25 * np.sin(3.02 * ph)) * 0.25 + bp(noise(), 30, 220) * 0.6
eng = eng * np.clip(8 / dist, 0, 1.4) * 0.35 + bp(noise(), 300, 2500) * np.clip(6 / dist, 0, 1) ** 2 * 0.08  # prop wash near stern
# faint party music: 122 bpm four-on-floor + muffled chords, heard on deck and faintly across the water
bt = 60 / 122; tb = (t % bt); kick = np.sin(2 * np.pi * (50 + 80 * np.exp(-tb * 30)) * tb) * np.exp(-tb * 9)
ch = sum(np.sin(2 * np.pi * f * t) for f in (220, 277.2, 329.6)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * t / (bt * 8))))
party = bp(kick * 0.7 + ch * 0.12 * np.exp(-((t % (bt / 2)) * 4)), None, 900) * (0.07 * rail + 0.025 * np.clip(1 - far * 1.3, 0, 1) * (1 - rail))
# splash / impact at the water, whoosh during the fall
def burst(t0, dur, lo, hi, amp, dec):
    x = np.zeros(n); i0 = int(t0 * SR); m = min(n - i0, int(dur * SR)); tt = np.arange(m) / SR
    x[i0:i0 + m] = bp(rng.standard_normal(m), lo, hi)[:m] * np.exp(-tt * dec) * amp; return x
fall = bp(noise(), 300, 3000) * env([(tF, 0), (tH - 0.05, 0.35), (tH, 0), (T, 0)])
splash = burst(tH, 1.8, 200, 9000, 1.2, 3.5) + burst(tH, 0.4, 30, 200, 2.5, 8)
gasp1 = burst(S(4) + 0.05, 0.7, 500, 4000, 0.5, 2.5)
# breaths (cold shock gasps in S6, calming after "float"), heartbeat S6-S8
br = np.zeros(n)
for k in range(14):
    tt0 = S(6) + 0.05 + k * (0.42 if k < 9 else 0.9); br += burst(tt0, 0.35, 400, 3500, 0.32 if k < 9 else 0.18, 6)
hb = np.zeros(n); per = 0.55
for k in range(int((S(9) - S(6)) / per)):
    for d, a in ((0, 1), (0.16, 0.6)):
        i0 = int((S(6) + k * per + d) * SR); m = int(0.12 * SR); tt = np.arange(m) / SR
        if i0 + m < n: hb[i0:i0 + m] += np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 35) * a
per = np.linspace(0.55, 0.85, n); hb *= 0.5
# swim splashes S10, grab thud S11, searchlight whoosh into S14
sw10 = sum(burst(S(10) + 0.2 + k * 0.62, 0.4, 300, 5000, 0.35, 7) for k in range(int((K['kick'] - S(10)) / 0.62)))
grab = burst(K['arms'], 0.3, 80, 1200, 0.6, 12)
whoosh = bp(noise(), 400, 6000) * env([(0, 0), (tLoop - 0.8, 0), (tLoop, 0.5), (tLoop + 0.4, 0), (T, 0)])
# dark ambient pad (no melody): detuned low drones, slowly breathing
pad = sum(np.sin(2 * np.pi * f * t + p) for f, p in ((55, 0), (55.3, 1), (82.4, 2), (110.2, 0.5), (164.8, 1.3))) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 11)) * 0.05
pad = bp(pad + bp(noise(), 200, 900) * 0.01, None, 1200)
# assemble: world bed muffled underwater; dry voice on top with ducking
bed = ocean + rain + eng + party + fall
muff = bp(bed, None, 350, 4) * 1.6 + bp(noise(), 60, 400) * 0.06
bubbles = np.zeros(n); idx = rng.integers(int(tH * SR), int(S(4) * SR), 400)
for i in idx:
    m = int(0.03 * SR); tt = np.arange(m) / SR
    if i + m < n: bubbles[i:i + m] += np.sin(2 * np.pi * rng.uniform(500, 1600) * tt * (1 + tt * 30)) * np.exp(-tt * 120) * 0.15
world = bed * above + (muff + bubbles) * under + splash + gasp1 + br + hb + sw10 + grab + whoosh
v, vsr = sf.read('audio/voice.wav'); v = v if v.ndim == 1 else v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr)
voice = np.zeros(n); i0 = int(0.6 * SR); m = min(len(v), n - i0); voice[i0:i0 + m] = v[:m]
ve = smooth(np.abs(voice), 0.12); duck = 1 - 0.55 * np.clip(ve / (ve.max() * 0.25 + 1e-9), 0, 1)
vr_ = np.sqrt(np.mean(voice[voice != 0] ** 2)); voice *= 0.12 / vr_
mix = st(world * duck * 0.55 + pad * duck * 0.6) + st(voice, 0)
# loop: crossfade the tail into the head so the last sample leads into the first
X = int(0.35 * SR); fo = np.linspace(1, 0, X)[:, None]
mix[-X:] = mix[-X:] * fo + mix[:X] * (1 - fo)
mix /= np.abs(mix).max() * 1.1
sf.write('audio/mix_raw.wav', mix.astype(np.float32), SR)
print('ok', n / SR)
