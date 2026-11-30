# Shared build helpers: word/line timing lookups, sound design render, -15 LUFS mix, data.js for the page.
import json, os, re, subprocess, numpy as np, soundfile as sf
import sfx
SR = 48000

class Timing:
    def __init__(self, D):
        self.W = json.load(open(f'{D}/audio/words.json'))
        self.LN = {l['i']: l for l in self.W['lines']}; self.WS = self.W['words']
        self.DUR = round(self.W['duration'] + 0.08, 2)
    @staticmethod
    def norm(s): return re.sub(r"[^a-z0-9']", '', s.lower())
    def s(self, i, o=0.0): return round(self.LN[i]['start'] + o, 3)
    def e(self, i, o=0.0): return round(self.LN[i]['end'] + o, 3)
    def wd(self, word, i, o=0.0, n=1):
        hits = [w for w in self.WS if w['line'] == i and self.norm(w['w']) == self.norm(word)]
        if len(hits) < n: raise SystemExit(f'no "{word}" #{n} in line {i}')
        return round(hits[n - 1]['start'] + o, 3)

def lufs(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return json.loads(r[r.rfind('{'):])

def finish(D, P, T, cue, events, music='/home/claude/videos/blood-clot/audio/music_src.mp3', music_lufs=-30.0, fx_gain=0.75, extra=None):
    DUR = T.DUR; n = int(DUR * SR)
    os.makedirs(f'{P}/assets', exist_ok=True)
    voice, _ = sf.read(f'{D}/audio/voice.wav', dtype='float32'); voice = np.pad(voice, (0, max(0, n - len(voice))))[:n]
    sf.write('/tmp/_v.wav', voice, SR); voice *= 10 ** ((-16.0 - float(lufs('/tmp/_v.wav')['input_i'])) / 20)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', music, '-t', str(DUR), '-ar', str(SR), '-ac', '1', '/tmp/_mus.wav'], check=True)
    mus, _ = sf.read('/tmp/_mus.wav', dtype='float32'); mus = np.pad(mus, (0, max(0, n - len(mus))))[:n]
    mus *= 10 ** ((music_lufs - float(lufs('/tmp/_mus.wav')['input_i'])) / 20)
    env = np.convolve(np.abs(voice), np.ones(int(0.25 * SR)) / int(0.25 * SR), mode='same')
    mus *= 1 - 0.45 * np.clip(env / (env.max() * 0.25), 0, 1)
    m = int(0.4 * SR); fade = np.ones(n, np.float32); fade[:m] = np.linspace(0.6, 1, m); fade[-m:] = np.linspace(1, 0.6, m)
    fx = sfx.render(events, DUR)
    mix = voice + mus * fade + fx * fx_gain
    sf.write('/tmp/_raw.wav', np.stack([mix, mix], 1), SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_raw.wav', '-af', 'alimiter=limit=0.5:attack=3:release=60:level=false', '/tmp/_lim.wav'], check=True)
    mm = lufs('/tmp/_lim.wav')
    af = (f"loudnorm=I=-15:TP=-1.5:LRA=11:measured_I={mm['input_i']}:measured_TP={mm['input_tp']}:measured_LRA={mm['input_lra']}"
          f":measured_thresh={mm['input_thresh']}:offset={mm['target_offset']}:linear=true")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_lim.wav', '-af', af, '-ar', str(SR), f'{P}/assets/mix.wav'], check=True)
    data = dict(dur=DUR, lines=T.W['lines'], words=T.WS, cue=cue)
    if extra: data.update(extra)
    open(f'{P}/assets/data.js', 'w').write('window.T = ' + json.dumps(data) + ';\n')
    out = lufs(f'{P}/assets/mix.wav'); print('DUR', DUR, 'mix', out['input_i'], 'LUFS', out['input_tp'], 'dBTP')
