# ACL Short: timing cues from the narration -> data.js for the page, sound design + final mix.
import json, os, re, subprocess, sys, numpy as np, soundfile as sf
sys.path.insert(0, '/home/claude/mindscope/tools'); import sfx
D = os.path.dirname(os.path.abspath(__file__))
P = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/acl-rebuild'
W = json.load(open(f'{D}/audio/words.json')); LN = {l['i']: l for l in W['lines']}; WS = W['words']
DUR = round(W['duration'] + 0.08, 2)
norm = lambda s: re.sub(r"[^a-z0-9']", '', s.lower())
def s(i, o=0.0): return round(LN[i]['start'] + o, 3)
def e(i, o=0.0): return round(LN[i]['end'] + o, 3)
def wd(word, i, o=0.0, n=1):
    hits = [w for w in WS if w['line'] == i and norm(w['w']) == norm(word)]
    if len(hits) < n: raise SystemExit(f'no "{word}" #{n} in line {i}')
    return round(hits[n - 1]['start'] + o, 3)

cue = dict(
    snap=wd('snaps', 1), legIn=s(2, -0.25), steal=wd('steal', 2), wait=s(3), legOut=s(4, -0.3),
    rope=wd('rope', 4), slide=wd('sliding', 4), tears=wd('tears', 5), fluid=wd('fluid', 5), clot=wd('clot', 5),
    forming=wd('forming', 5), shrink=wd('shrink', 5), buildIn=s(6, -0.2), ham=wd('hamstring', 6), kneecap=wd('kneecap', 6),
    buildOut=s(7, -0.3), cuts=wd('cuts', 7), camera=wd('camera', 7), drill0=s(8), shin=wd('shin', 8), thigh=wd('thigh', 8),
    pull=s(9), through=wd('through', 9), lock=wd('lock', 9), screws=wd('screws', 9), thatsit=s(10), next=s(11),
    year=wd('year', 11), ligament=wd('ligament', 11), months=s(12), nine=wd('nine', 12), follow=s(13), loopQ=s(14), end=DUR)

ev = [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='snap', t=cue['snap'] - 0.02, gain=0.6),
      dict(kind='heartbeat', t=cue['snap'] + 0.5, gain=0.35),
      dict(kind='whoosh', t=cue['legIn'] - 0.15, dur=0.55, gain=0.4), dict(kind='slice', t=cue['steal'] + 0.25, gain=0.3),
      dict(kind='pop', t=cue['wait'] + 0.02, gain=0.4), dict(kind='whoosh', t=cue['legOut'] - 0.15, dur=0.5, up=False, gain=0.35),
      dict(kind='tick', t=cue['rope'] + 0.1), dict(kind='tick', t=cue['slide'], f=1800), dict(kind='tick', t=cue['slide'] + 0.9, f=1800),
      dict(kind='snap', t=cue['tears'] - 0.02, gain=0.45), dict(kind='tick', t=cue['fluid'] + 0.1),
      dict(kind='pop', t=cue['forming'] + 0.05, gain=0.3), dict(kind='whoosh', t=cue['shrink'], dur=0.9, up=False, gain=0.25),
      dict(kind='whoosh', t=cue['buildIn'] - 0.15, dur=0.55, gain=0.4), dict(kind='pop', t=cue['ham'], gain=0.35), dict(kind='pop', t=cue['kneecap'], gain=0.35),
      dict(kind='whoosh', t=cue['buildOut'] - 0.1, dur=0.5, up=False, gain=0.35), dict(kind='slice', t=cue['cuts'] - 0.25, gain=0.4), dict(kind='slice', t=cue['cuts'] + 0.05, gain=0.4),
      dict(kind='whoosh', t=cue['camera'] - 0.1, dur=0.7, gain=0.25),
      dict(kind='drill', t=cue['drill0'] + 0.15, dur=cue['pull'] - cue['drill0'] - 0.25, gain=0.2),
      dict(kind='whoosh', t=cue['pull'] + 0.1, dur=1.2, gain=0.3), dict(kind='screw', t=cue['screws'] - 0.35, gain=0.35), dict(kind='screw', t=cue['screws'] + 0.3, gain=0.35),
      dict(kind='pop', t=cue['thatsit'], gain=0.3), dict(kind='rise', t=cue['ligament'] - 0.9, dur=0.9, gain=0.2), dict(kind='tick', t=cue['next'] + 0.4),
      dict(kind='whoosh', t=cue['months'] - 0.2, dur=0.5, gain=0.35), dict(kind='ding', t=cue['nine'] + 0.05, gain=0.25),
      dict(kind='whoosh', t=cue['follow'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=cue['follow'] + 0.1, gain=0.3),
      dict(kind='whoosh', t=cue['loopQ'] - 0.1, dur=0.7, up=False, gain=0.25)]
# months ticks on the recovery timeline
for k in range(13): ev.append(dict(kind='tick', t=cue['next'] + 0.6 + k * (cue['ligament'] + 0.4 - cue['next'] - 0.6) / 12, gain=0.12, f=2000 + 60 * k))

os.makedirs(f'{P}/assets', exist_ok=True)
SR = 48000
voice, _ = sf.read(f'{D}/audio/voice.wav', dtype='float32')
n = int(DUR * SR); voice = np.pad(voice, (0, max(0, n - len(voice))))[:n]
fx = sfx.render(ev, DUR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/home/claude/videos/blood-clot/audio/music_src.mp3', '-t', str(DUR), '-ar', str(SR), '-ac', '1', '/tmp/acl_music.wav'], check=True)
mus, _ = sf.read('/tmp/acl_music.wav', dtype='float32'); mus = np.pad(mus, (0, max(0, n - len(mus))))[:n]
# loudness-normalise stems
def lufs_gain(x, target):
    sf.write('/tmp/_m.wav', x, SR)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', '/tmp/_m.wav', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    il = float(json.loads(r[r.rfind('{'):])['input_i']); return 10 ** ((target - il) / 20)
voice *= lufs_gain(voice, -16.0)
# duck the music under speech
envv = np.abs(voice); k = int(0.25 * SR); envv = np.convolve(envv, np.ones(k) / k, mode='same')
duck = 1 - 0.45 * np.clip(envv / (envv.max() * 0.25), 0, 1)
mus *= lufs_gain(mus, -30.0) * duck
fade = np.ones(n, np.float32); m = int(0.4 * SR); fade[:m] = np.linspace(0.6, 1, m); fade[-m:] = np.linspace(1, 0.6, m)
mix = voice + mus * fade + fx * 0.75
sf.write('/tmp/_raw.wav', np.stack([mix, mix], 1), SR)
# limiter first, then two-pass linear loudnorm to -15 LUFS / -1.5 dBTP
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_raw.wav', '-af', 'alimiter=limit=0.5:attack=3:release=60:level=false', '/tmp/_lim.wav'], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', '/tmp/_lim.wav', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(r[r.rfind('{'):])
af = f"loudnorm=I=-15:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_lim.wav', '-af', af, '-ar', str(SR), f'{P}/assets/mix.wav'], check=True)
json.dump(dict(dur=DUR, lines=W['lines'], words=WS, cue=cue), open('/tmp/acl_T.json', 'w'))
open(f'{P}/assets/data.js', 'w').write('window.T = ' + json.dumps(dict(dur=DUR, lines=W['lines'], words=WS, cue=cue)) + ';\n')
print('DUR', DUR, 'cues', len(cue)); print(json.dumps(cue))
