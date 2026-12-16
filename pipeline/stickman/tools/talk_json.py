# Mouth envelopes for a stickman dialogue Short: src/clips/<slug>/talk.json = {"A": [...], "B": [...]}, one value per
# frame at 50 fps, 0..1 (95th percentile = 1), only inside that speaker's own lines (from audio/words.json).
import sys, json, numpy as np, soundfile as sf
slug = sys.argv[1]; ROOT = '/home/claude/stickman-video'; D = f'{ROOT}/clips/{slug}'; FPS = 50
x, sr = sf.read(f'{D}/audio/voice.wav')
if x.ndim > 1: x = x[:, 0]
W = json.load(open(f'{D}/audio/words.json'))
hop = sr / FPS; n = int(len(x) / hop) + 2
env = np.array([np.sqrt(np.mean(x[int(i * hop):int((i + 1) * hop)] ** 2)) if int(i * hop) < len(x) else 0.0 for i in range(n)])
env = np.clip(env / max(1e-9, np.percentile(env[env > 0], 95)), 0, 1)
who = [''] * n
for L in W['lines']:
    for f in range(int(L['start'] * FPS), min(n, int(L['end'] * FPS) + 1)): who[f] = L['who']
out = {k: [round(float(env[i]), 2) if who[i] == k else 0 for i in range(n)] for k in ('A', 'B')}
json.dump(out, open(f'{ROOT}/src/clips/{slug}/talk.json', 'w'))
print('talk.json', n, 'frames', {k: sum(1 for v in a if v > 0) for k, a in out.items()})
