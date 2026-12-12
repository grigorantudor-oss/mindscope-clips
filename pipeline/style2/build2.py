# Style 2.0 Short builder: warm clay 3D + illustrations + kinetic captions + SFX v2 + procedural music.
# Usage: python3 build2.py <short dir> [--look]   (dir holds audio/words.json, audio/voice.wav, spec.py with SPEC)
# Kit mode (spec has 'scene'): the clip scene, envs.js and kit3d.js are inlined in that order. Otherwise warm3d.js (CPR).
import sys, os, json, shutil, importlib.util
sys.path.insert(0, '/home/claude/mindscope/tools'); sys.path.insert(0, '/home/claude/style2')
from msbuild import Timing
KIT = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects'; LIB = '/home/claude/style2/lib'
BASE = '/home/claude/style2/base'   # hyperframes.json, meta.json, fonts (kept in the repo)
NM = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/node_modules'

def build(D, look=False):
    D = os.path.abspath(D)
    sp = importlib.util.spec_from_file_location('spec', f'{D}/spec.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); S = m.SPEC
    T = Timing(D)
    cue = {}
    for i in T.LN: cue[f'L{i}'] = T.s(i); cue[f'E{i}'] = T.e(i)
    cue['end'] = T.DUR
    P = f"{KIT}/{S['slug']}"; os.makedirs(f'{P}/assets/fonts', exist_ok=True)
    shutil.copy(f'{BASE}/hyperframes.json', P)
    open(f'{P}/meta.json', 'w').write(open(f'{BASE}/meta.json').read().replace('SLUG', S['slug']))
    shutil.copy(f'{NM}/gsap/dist/gsap.min.js', f'{P}/assets/gsap.min.js')
    shutil.copy(f'{NM}/three/build/three.min.js', f'{P}/assets/three.min.js')
    shutil.copy('/home/claude/mindscope/assets/Rubik-VF.ttf', f'{P}/assets/fonts/Rubik-VF.ttf')
    data = dict(dur=T.DUR, lines=T.W['lines'], words=T.WS, cue=cue, hot=S.get('hot', []))
    open(f'{P}/assets/data.js', 'w').write('window.T = ' + json.dumps(data) + ';\n')
    if not look:
        import mix2
        mix2.finish(D, P, T, cue, S['events'](cue), S.get('music', {}))
    elif not os.path.exists(f'{P}/assets/mix.wav'):
        os.system(f'ffmpeg -v error -y -f lavfi -i anullsrc=r=48000:cl=stereo -t {T.DUR} {P}/assets/mix.wav')
    html = open(f'{LIB}/template2.html').read()
    rep = {'__TITLE__': S['title'], '__DUR__': str(T.DUR), '__CSS__': S.get('css', ''), '__HTML__': S.get('html', ''),
           '__CTA1__': S.get('cta1', 'FOLLOW'), '__CTA2__': S.get('cta2', 'for more'), '__KEYS__': S['keys'], '__TL__': S.get('tl', '')}
    for a, b in rep.items(): html = html.replace(a, b)
    if S.get('scene'):  # kit mode: clip scene -> extra worlds -> kit, all inline and in this order
        eng = open(f"{D}/{S['scene']}").read() + '\n' + open(f'{LIB}/envs.js').read() + '\n' + open(f'{LIB}/kit3d.js').read()
    else:
        eng = open(f'{LIB}/warm3d.js').read()
    # inline: the render compiler hoists external scripts, so the engine must sit after the keys script
    html = html.replace('<script src="assets/warm3d.js"></script>', '<script>\n' + eng + '\n</script>')
    open(f'{P}/index.html', 'w').write(html)
    print(S['slug'], 'dur', T.DUR, '->', P)
    return cue, P

if __name__ == '__main__':
    c, P = build(sys.argv[1], look='--look' in sys.argv)
