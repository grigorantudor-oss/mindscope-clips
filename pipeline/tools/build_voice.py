# Multi-voice narration with local Kokoro. Usage: tts-python build_voice.py <project_dir>
# Reads <dir>/script.json: {"voices": {"N": {"mix": {"am_michael": .5, "am_fenrir": .5}, "speed": 1.05}, ...},
#                           "lines": [{"who": "N", "text": "...", "pause": 0.25}, ...]}
# Writes audio/voice.wav (48 kHz mono) and audio/lines.json (start/end per line).
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D = sys.argv[1]; S = json.load(open(f'{D}/script.json'))
k = Kokoro('/home/claude/tts/models/kokoro-v1.0.onnx', '/home/claude/tts/models/voices-v1.0.bin')
def style(v):
    return sum(w * k.get_voice_style(n) for n, w in v['mix'].items()) / sum(v['mix'].values())
def trim(a, sr, thr=0.012):
    idx = np.where(np.abs(a) > thr)[0]
    if not len(idx): return a
    s, e = max(0, idx[0] - int(.02 * sr)), min(len(a), idx[-1] + int(.06 * sr))
    return a[s:e]
out, lines, t, SR = [], [], 0.0, 24000
for i, L in enumerate(S['lines']):
    v = S['voices'][L['who']]
    a, sr = k.create(L['text'], voice=style(v), speed=v.get('speed', 1.0), lang=v.get('lang', 'en-us'))
    a = trim(a.astype(np.float32), sr) * v.get('gain', 1.0)
    lines.append(dict(i=i + 1, who=L['who'], text=L['text'], start=round(t, 3), end=round(t + len(a) / sr, 3)))
    out.append(a); t += len(a) / sr
    p = L.get('pause', 0.22); out.append(np.zeros(int(p * sr), np.float32)); t += p
y = np.concatenate(out)
os.makedirs(f'{D}/audio', exist_ok=True)
sf.write(f'{D}/audio/voice_24k.wav', y, SR)
os.system(f'ffmpeg -v error -y -i {D}/audio/voice_24k.wav -ar 48000 -ac 1 {D}/audio/voice.wav')
json.dump(dict(duration=round(t, 3), lines=lines), open(f'{D}/audio/lines.json', 'w'), indent=1)
print('duration', round(t, 2), 'lines', len(lines))
