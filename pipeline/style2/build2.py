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
    mt = open(f'{BASE}/meta.json').read().replace('SLUG', S['slug'])
    if S.get('landscape'): mt = mt.replace('"width": 1080', '"width": 1920').replace('"height": 1920', '"height": 1080')
    open(f'{P}/meta.json', 'w').write(mt)
    shutil.copy(f'{NM}/gsap/dist/gsap.min.js', f'{P}/assets/gsap.min.js')
    shutil.copy(f'{NM}/three/build/three.min.js', f'{P}/assets/three.min.js')
    shutil.copy('/home/claude/mindscope/assets/Rubik-VF.ttf', f'{P}/assets/fonts/Rubik-VF.ttf')
    if os.path.isdir(f'{D}/assets'):  # clip textures / images (loaded by THREE.TextureLoader; the renderer waits for them)
        for fn in os.listdir(f'{D}/assets'): shutil.copy(f'{D}/assets/{fn}', f'{P}/assets/{fn}')
    data = dict(dur=T.DUR, lines=T.W['lines'], words=T.WS, cue=cue, hot=S.get('hot', []), nn=S.get('nname'))
    open(f'{P}/assets/data.js', 'w').write('window.T = ' + json.dumps(data) + ';\n')
    if not look:
        import mix2
        mix2.finish(D, P, T, cue, S['events'](cue), S.get('music', {}))
    elif not os.path.exists(f'{P}/assets/mix.wav'):
        os.system(f'ffmpeg -v error -y -f lavfi -i anullsrc=r=48000:cl=stereo -t {T.DUR} {P}/assets/mix.wav')
    html = open(f"{LIB}/{S.get('template', 'template2.html')}").read()
    if S.get('landscape'):
        for x, y in [('width:1080px;height:1920px', 'width:1920px;height:1080px'), ('width="864" height="1536"', 'width="1536" height="864"'),
                     ('data-width="1080" data-height="1920"', 'data-width="1920" data-height="1080"'), ('(R(i) * 1080)', '(R(i) * 1920)'), ('(R(i + 40) * 1920)', '(R(i + 40) * 1080)'),
                     ('top:1190px;text-align:center;font-weight:900;font-size:72px', 'top:880px;text-align:center;font-weight:900;font-size:60px'),
                     ('#you{position:absolute;left:50%;top:1092px', '#you{position:absolute;left:50%;top:800px'), ('#cta{position:absolute;left:0;right:0;top:520px', '#cta{position:absolute;left:0;right:0;top:330px'),
                     ('.cg{position:absolute;left:70px;right:70px', '.cg{position:absolute;left:260px;right:260px')]:
            assert x in html, x
            html = html.replace(x, y)
        html = html.replace('<script src="assets/warm3d.js"></script>', '<script>window.KIT_SIZE={W:1920,H:1080,GW:1536,GH:864};</script>\n<script src="assets/warm3d.js"></script>')
    rep = {'__TITLE__': S['title'], '__DUR__': str(T.DUR), '__CSS__': S.get('css', ''), '__HTML__': S.get('html', ''),
           '__CTA1__': S.get('cta1', 'FOLLOW'), '<i></i>YOU</div>': f"<i></i>{S.get('you', 'YOU')}</div>", '__CTA2__': S.get('cta2', 'for more'), '__NN__': S.get('nname') or '', '__KEYS__': S['keys'], '__TL__': S.get('tl', '')}
    for a, b in rep.items(): html = html.replace(a, b)
    if S.get('scene'):  # kit mode: clip scene -> extra worlds -> kit, all inline and in this order
        talk = open(f'{D}/talk.js').read() + '\n' if os.path.exists(f'{D}/talk.js') else ''
        eng = talk + open(f"{D}/{S['scene']}").read() + '\n' + open(f'{LIB}/duo.js').read() + '\n' + open(f'{LIB}/mascot.js').read() + '\n' + open(f'{LIB}/bear.js').read() + '\n' + (open(f'{LIB}/doc.js').read() + '\n' if S.get('template') == 'template_doc.html' else '') + open(f'{LIB}/envs.js').read() + '\n' + open(f'{LIB}/kit3d.js').read()
    else:
        eng = open(f'{LIB}/warm3d.js').read()
    # inline: the render compiler hoists external scripts, so the engine must sit after the keys script
    html = html.replace('<script src="assets/warm3d.js"></script>', '<script>\n' + eng + '\n</script>')
    open(f'{P}/index.html', 'w').write(html)
    print(S['slug'], 'dur', T.DUR, '->', P)
    return cue, P

if __name__ == '__main__':
    c, P = build(sys.argv[1], look='--look' in sys.argv)
