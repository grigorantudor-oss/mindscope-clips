# Style 2.0 mix: warm voice chain, procedural lo-fi bed with ducking, SFX v2, limiter, -15 LUFS.
import os, subprocess, numpy as np, soundfile as sf
import sys
sys.path.insert(0, '/home/claude/mindscope/tools')
from msbuild import lufs
import sfx2, music
SR = 48000
WARM = ('highpass=f=75,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=1.5,equalizer=f=7500:t=q:w=1.5:g=-2.5,'
        'acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=3,aecho=0.9:0.6:18|31:0.10|0.06')

def finish(D, P, T, cue, events, mus_opt):
    DUR = T.DUR; n = int(DUR * SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/audio/voice.wav', '-af', WARM, '-ar', str(SR), '-ac', '1', '/tmp/_vw.wav'], check=True)
    voice, _ = sf.read('/tmp/_vw.wav', dtype='float32'); voice = np.pad(voice, (0, max(0, n - len(voice))))[:n]
    sf.write('/tmp/_v.wav', voice, SR); voice *= 10 ** ((-16.0 - float(lufs('/tmp/_v.wav')['input_i'])) / 20)
    gen = getattr(music, mus_opt.get('gen', 'lofi'))
    mus = gen(DUR + 0.5, bpm=mus_opt.get('bpm', 110), seed=mus_opt.get('seed', 3))[:n]
    sf.write('/tmp/_mus.wav', mus, SR); mus *= 10 ** ((mus_opt.get('lufs', -28.0) - float(lufs('/tmp/_mus.wav')['input_i'])) / 20)
    w = int(0.2 * SR); env = np.convolve(np.abs(voice), np.ones(w) / w, mode='same')
    mus *= 1 - 0.4 * np.clip(env / (env.max() * 0.25), 0, 1)
    for a, b in mus_opt.get('dips', []):  # music drops out for dramatic beats
        i, j = int(a * SR), int(b * SR); r = int(0.08 * SR)
        g = np.ones(n, np.float32); g[i:j] = 0.15; g[max(0, i - r):i] = np.linspace(1, 0.15, i - max(0, i - r)); g[j:j + r] = np.linspace(0.15, 1, len(g[j:j + r]))
        mus *= g
    m = int(0.3 * SR); fade = np.ones(n, np.float32); fade[:m] = np.linspace(0.7, 1, m); fade[-m:] = np.linspace(1, 0.7, m)
    fx = sfx2.render(events, DUR)
    room = np.convolve(np.random.default_rng(1).standard_normal(n).astype(np.float32), np.ones(40) / 40, mode='same') * 0.004
    mix = voice + mus * fade + fx * mus_opt.get('fx', 0.8) + room
    sf.write('/tmp/_raw.wav', np.stack([mix, mix], 1), SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_raw.wav', '-af', 'alimiter=limit=0.5:attack=3:release=60:level=false', '/tmp/_lim.wav'], check=True)
    mm = lufs('/tmp/_lim.wav')
    af = (f"loudnorm=I=-15:TP=-1.5:LRA=11:measured_I={mm['input_i']}:measured_TP={mm['input_tp']}:measured_LRA={mm['input_lra']}"
          f":measured_thresh={mm['input_thresh']}:offset={mm['target_offset']}:linear=true")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_lim.wav', '-af', af, '-ar', str(SR), f'{P}/assets/mix.wav'], check=True)
    out = lufs(f'{P}/assets/mix.wav'); print('DUR', DUR, 'mix', out['input_i'], 'LUFS', out['input_tp'], 'dBTP')
