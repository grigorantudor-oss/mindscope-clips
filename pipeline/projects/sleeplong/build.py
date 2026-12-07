# Long-form builder: full mix (voice + looped music + SFX) and one HyperFrames project per segment.
import sys, os, json, re, shutil, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, '/home/claude/mindscope/tools'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sfx
from msbuild import lufs
import segdefs
D = os.path.dirname(os.path.abspath(__file__)); KIT = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects'; LIB = '/home/claude/mindscope/lib'
SR = 48000
W = json.load(open(f'{D}/audio/words.json')); SC = json.load(open(f'{D}/script.json'))['lines']
LN = W['lines']; WS = W['words']
ORDER = ['S0', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8']
SEGL = {s: [l for l, sc in zip(LN, SC) if sc['seg'] == s] for s in ORDER}
START, END = {}, {}
for k, s in enumerate(ORDER):
    START[s] = 0.0 if k == 0 else round(SEGL[ORDER[k - 1]][-1]['end'] + 0.25, 3)
for k, s in enumerate(ORDER):
    END[s] = START[ORDER[k + 1]] if k + 1 < len(ORDER) else round(LN[-1]['end'] + 12.0, 3)
TOTAL = END[ORDER[-1]]
norm = lambda x: re.sub(r"[^a-z0-9']", '', x.lower())

def cue_time(s, k, word, n=1):
    li = SEGL[s][k - 1]['i']
    if word is None: return SEGL[s][k - 1]['start']
    hits = [w for w in WS if w['line'] == li and norm(w['w']) == norm(word)]
    if len(hits) < n: raise SystemExit(f'{s}: no "{word}" #{n} in line {k}: {SEGL[s][k-1]["text"]}')
    return hits[n - 1]['start']

def seg_cues(s):
    spec = segdefs.SEG[s]['cues']; out = {}
    for name, v in spec.items():
        k, word, n = (v + (1,))[:3] if len(v) == 2 else v
        out[name] = round(cue_time(s, k, word, n) - START[s], 3)
    for k, l in enumerate(SEGL[s], 1):
        out[f'L{k}'] = round(l['start'] - START[s], 3); out[f'E{k}'] = round(l['end'] - START[s], 3)
    out['end'] = round(END[s] - START[s], 3)
    return out

def build_mix():
    # optional audio/vstart.json: actual start time of each rendered segment (frame rounding makes video drift a few
    # frames); zeros are inserted into the voice in the pause at each boundary and SFX follow, so A/V stays in sync.
    VS = json.load(open(f'{D}/audio/vstart.json')) if os.path.exists(f'{D}/audio/vstart.json') else {s: START[s] for s in ORDER}
    SH = {s: VS[s] - START[s] for s in ORDER}; TOT = TOTAL + SH[ORDER[-1]]
    n = int(TOT * SR)
    voice, _ = sf.read(f'{D}/audio/voice.wav', dtype='float32')
    parts, prev, done = [], 0, 0.0
    for s in ORDER[1:]:
        cut = int(START[s] * SR); parts += [voice[prev:cut], np.zeros(max(0, int(round((SH[s] - done) * SR))), np.float32)]; done = SH[s]; prev = cut
    parts.append(voice[prev:]); voice = np.concatenate(parts)
    voice = np.pad(voice, (0, max(0, n - len(voice))))[:n]
    sf.write('/tmp/_v.wav', voice, SR); voice *= 10 ** ((-16.0 - float(lufs('/tmp/_v.wav')['input_i'])) / 20)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-stream_loop', '-1', '-i', '/home/claude/videos/blood-clot/audio/music_src.mp3', '-t', str(TOT), '-ar', str(SR), '-ac', '1', '/tmp/_mus.wav'], check=True)
    mus, _ = sf.read('/tmp/_mus.wav', dtype='float32'); mus = np.pad(mus, (0, max(0, n - len(mus))))[:n]
    mus *= 10 ** ((-31.0 - float(lufs('/tmp/_mus.wav')['input_i'])) / 20)
    env = np.convolve(np.abs(voice), np.ones(int(0.25 * SR)) / int(0.25 * SR), mode='same')
    mus *= 1 - 0.45 * np.clip(env / (env.max() * 0.25), 0, 1)
    tail = int((TOTAL - LN[-1]['end']) * SR); fade = np.ones(n, np.float32); fade[:int(0.5 * SR)] = np.linspace(0.5, 1, int(0.5 * SR))
    fade[-int(2.5 * SR):] = np.linspace(1, 0, int(2.5 * SR)); fade[n - tail:n - int(2.5 * SR)] *= 1.6   # music lifts under the end screen
    events = []
    for s in ORDER:
        c = seg_cues(s)
        for e in segdefs.SEG[s].get('events', lambda c: [])(c):
            e = dict(e); e['t'] = e['t'] + VS[s]; events.append(e)
    fx = sfx.render(events, TOT); fx = np.pad(fx, (0, max(0, n - len(fx))))[:n]
    mix = voice + mus * fade + fx * 0.75
    sf.write('/tmp/_raw.wav', np.stack([mix, mix], 1), SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_raw.wav', '-af', 'alimiter=limit=0.5:attack=3:release=60:level=false', '/tmp/_lim.wav'], check=True)
    mm = lufs('/tmp/_lim.wav')
    af = (f"loudnorm=I=-15:TP=-1.5:LRA=11:measured_I={mm['input_i']}:measured_TP={mm['input_tp']}:measured_LRA={mm['input_lra']}"
          f":measured_thresh={mm['input_thresh']}:offset={mm['target_offset']}:linear=true")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_lim.wav', '-af', af, '-ar', str(SR), f'{D}/audio/mix_full.wav'], check=True)
    o = lufs(f'{D}/audio/mix_full.wav'); print('MIX', round(TOT, 2), 's', o['input_i'], 'LUFS', o['input_tp'], 'dBTP')

def build_seg(s):
    sd = segdefs.SEG[s]; P = f'{KIT}/sleeplong-{s.lower()}'
    os.makedirs(f'{P}/assets/fonts', exist_ok=True); os.makedirs(f'{P}/compositions', exist_ok=True)
    src = f'{KIT}/kidney-stone'
    for f in ['hyperframes.json']: shutil.copy(f'{src}/{f}', P)
    open(f'{P}/meta.json', 'w').write(open(f'{src}/meta.json').read().replace('kidney-stone', f'sleeplong-{s.lower()}'))
    for f in ['gsap.min.js', 'three.min.js']: shutil.copy(f'{src}/assets/{f}', f'{P}/assets/')
    for f in os.listdir(f'{src}/assets/fonts'): shutil.copy(f'{src}/assets/fonts/{f}', f'{P}/assets/fonts/')
    off = START[s]; dur = round(END[s] - START[s], 2)
    lines = [dict(l, start=round(l['start'] - off, 3), end=round(l['end'] - off, 3)) for l in SEGL[s]]
    ids = {l['i'] for l in SEGL[s]}
    words = [dict(w, start=round(w['start'] - off, 3), end=round(w['end'] - off, 3)) for w in WS if w['line'] in ids]
    mw = []                                   # display merges for captions: "five A L A" -> "5-ALA"
    for w in words:
        if mw and len(mw) >= 3 and w['w'] in ('A', 'A.', 'A,') and [x['w'] for x in mw[-3:]] == ['five', 'A', 'L'] :
            a = mw[-3]; mw[-3:] = [dict(a, w='5-ALA' + w['w'][1:], end=w['end'])]; continue
        if mw and mw[-1]['w'].endswith('-') and mw[-1]['line'] == w['line']:
            mw[-1] = dict(mw[-1], w=mw[-1]['w'] + w['w'], end=w['end']); continue
        mw.append(w)
    words = mw
    data = dict(dur=dur, lines=lines, words=words, cue=seg_cues(s), off=off, total=TOTAL, chapter=sd.get('chapter'), chapTitle=sd.get('title', ''),
                firstLine=lines[0]['start'])
    js = 'window.T = ' + json.dumps(data) + ';\n'
    if sd.get('dots'): js += 'window.SEG_DOTS = ' + json.dumps(sd['dots']) + ';\n'
    open(f'{P}/assets/data.js', 'w').write(js)
    html = open(f'{D}/template.html').read()
    html = (html.replace('__SEG__', s).replace('__DUR__', str(dur)).replace('/*BASE_LAND*/', open(f'{LIB}/base_land.css').read())
            .replace('__CSS__', sd.get('css', '')).replace('__HTML__', sd.get('html', '')).replace('__KEYS__', sd['keys']).replace('__TL__', sd.get('tl', '')))
    eng = open(f'{LIB}/sleep3d.js').read()
    html = html.replace('<script src="assets/sleep3d.js"></script>', '<script>\n' + eng + '\n</script>')
    open(f'{P}/index.html', 'w').write(html)
    print(s, 'dur', dur, 'off', off, '->', P)

if __name__ == '__main__':
    args = sys.argv[1:]
    if 'mix' in args: build_mix()
    for s in ORDER:
        if s in args or 'all' in args: build_seg(s)
    if 'info' in args:
        for s in ORDER: print(s, START[s], END[s], round(END[s] - START[s], 2))
        print('TOTAL', TOTAL)
