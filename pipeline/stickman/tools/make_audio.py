# Voice + music + SFX for a stickman Short.  usage: python3 tools/make_audio.py <slug> [--voice]
# clips/<slug>/script.json  (same format as the Mind Scope Shorts: voices N/P, lines {who, text, pause})
# clips/<slug>/sound.py     MUSIC = dict(gen=..., bpm=..., seed=..., lufs=..., dips=[...], fx=...);  def events(L): -> [dict(kind, t, ...)]
#                            L = {'s': line starts, 'e': line ends, 'w': word lookup} from words.json
# out: clips/<slug>/audio/{voice.wav, words.json}, src/clips/<slug>/words.json, public/<slug>/assets/mix.wav
import sys, os, json, subprocess, shutil, importlib.util
sys.path.insert(0, '/home/claude/style2')
import mix2, soundfile as sf
slug = sys.argv[1]; ROOT = '/home/claude/stickman-video'; D = f'{ROOT}/clips/{slug}'
if '--voice' in sys.argv or not os.path.exists(f'{D}/audio/words.json'):
    subprocess.run(['/home/claude/tts/bin/python', '/home/claude/mindscope/tools/build_voice.py', D], check=True)
    subprocess.run(['python3', '/home/claude/mindscope/tools/align_lines.py', D], check=True)
    subprocess.run(['python3', '/home/claude/style2/intonate2.py', D], check=True)
W = json.load(open(f'{D}/audio/words.json'))
os.makedirs(f'{ROOT}/src/clips/{slug}', exist_ok=True); shutil.copy(f'{D}/audio/words.json', f'{ROOT}/src/clips/{slug}/words.json')
spec = importlib.util.spec_from_file_location('sound', f'{D}/sound.py'); snd = importlib.util.module_from_spec(spec); spec.loader.exec_module(snd)
lines = W['lines']; words = W['words']
def wd(i, word, nth=1):
    c = 0
    for w in words:
        if w['line'] == i and word.lower() in w['w'].lower():
            c += 1
            if c == nth: return w['start']
    raise KeyError((i, word))
L = dict(s={l['i']: l['start'] for l in lines}, e={l['i']: l['end'] for l in lines}, w=wd)
class T: DUR = round(sf.info(f'{D}/audio/voice.wav').duration + getattr(snd, 'TAIL', 0.35), 3)
os.makedirs(f'{ROOT}/public/{slug}/assets', exist_ok=True)
mix2.finish(D, f'{ROOT}/public/{slug}', T, {}, snd.events(L), snd.MUSIC)
json.dump(dict(dur=T.DUR), open(f'{ROOT}/src/clips/{slug}/meta.json', 'w'))
print('ok', slug, T.DUR)
