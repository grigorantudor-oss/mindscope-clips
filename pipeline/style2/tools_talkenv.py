# Per-speaker mouth envelopes for the dialogue Shorts: reads <dir>/audio/voice.wav + words.json and writes <dir>/talk.js
# with window.TALK_P (Leo) and window.TALK_N (Ava), 24 values per second, 0..1 (95th percentile = 1).
import sys, json, numpy as np, soundfile as sf
D = sys.argv[1]
x, sr = sf.read(f'{D}/audio/voice.wav')
if x.ndim > 1: x = x[:, 0]
W = json.load(open(f'{D}/audio/words.json'))
hop = sr // 24; n = len(x) // hop + 2
env = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) if i * hop < len(x) else 0.0 for i in range(n)])
env = np.clip(env / max(1e-9, np.percentile(env[env > 0], 95)), 0, 1)
who = [''] * n
for L in W['lines']:
    for f in range(int(L['start'] * 24), min(n, int(L['end'] * 24) + 1)): who[f] = L['who']
P = [round(float(env[i]), 2) if who[i] == 'P' else 0 for i in range(n)]
N = [round(float(env[i]), 2) if who[i] == 'N' else 0 for i in range(n)]
open(f'{D}/talk.js', 'w').write('window.TALK_P=' + json.dumps(P) + ';\nwindow.TALK_N=' + json.dumps(N) + ';\n')
print('talk.js', n, 'frames')
