# Build a portrait (9:16) Short from the long-form 3D engines (neuro3d.js / cardio3d.js).
# Usage: python3 lshort.py <short dir>   (dir holds script.json, audio/ from build_voice + align_lines, spec.py with SPEC)
import sys, os, json, shutil, importlib.util
sys.path.insert(0, '/home/claude/mindscope/tools')
from msbuild import Timing, finish
KIT = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects'; LIB = '/home/claude/mindscope/lib'; HERE = os.path.dirname(os.path.abspath(__file__))

def merge_words(ws):
    out = []
    for w in ws:
        if len(out) >= 3 and w['w'] in ('A', 'A.', 'A,') and [x['w'] for x in out[-3:]] == ['five', 'A', 'L']:
            a = out[-3]; out[-3:] = [dict(a, w='5-ALA' + w['w'][1:], end=w['end'])]; continue
        if out and out[-1]['w'].endswith('-') and out[-1]['line'] == w['line']:
            out[-1] = dict(out[-1], w=out[-1]['w'] + w['w'], end=w['end']); continue
        out.append(w)
    return out

def build(D):
    sp = importlib.util.spec_from_file_location('spec', f'{D}/spec.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); S = m.SPEC
    T = Timing(D)
    cue = {}
    for k, v in S['cues'].items():
        line, word = v[0], v[1]; n = v[2] if len(v) > 2 else 1
        cue[k] = T.s(line) if word is None else T.wd(word, line, n=n)
    for i in T.LN: cue[f'L{i}'] = T.s(i); cue[f'E{i}'] = T.e(i)
    cue['end'] = T.DUR
    T.WS = merge_words(T.WS)
    P = f"{KIT}/{S['slug']}"; os.makedirs(f'{P}/assets/fonts', exist_ok=True); os.makedirs(f'{P}/compositions', exist_ok=True)
    src = f'{KIT}/ear-pop'
    shutil.copy(f'{src}/hyperframes.json', P)
    open(f'{P}/meta.json', 'w').write(open(f'{src}/meta.json').read().replace('ear-pop', S['slug']))
    for f in ['gsap.min.js', 'three.min.js']: shutil.copy(f'{src}/assets/{f}', f'{P}/assets/')
    for f in os.listdir(f'{src}/assets/fonts'): shutil.copy(f'{src}/assets/fonts/{f}', f'{P}/assets/fonts/')
    finish(D, P, T, cue, S['events'](cue), extra=S.get('extra'))
    html = open(f'{HERE}/template.html').read()
    rep = {'__TITLE__': S['title'], '__DUR__': str(T.DUR), '__BG__': S.get('bg', '#101a2a 0%,#0a0c18 45%,#03060c 100%'), '__CSS__': S.get('css', ''), '__HTML__': S.get('html', ''),
           '__CTA1__': S.get('cta1', 'FULL VIDEO IN 3D'), '__CTA2__': S.get('cta2', 'linked right below'), '__KEYS__': S['keys'], '__TL__': S.get('tl', ''), '__ENGINE__': S['engine']}
    for a, b in rep.items(): html = html.replace(a, b)
    html = html.replace('/*BASE_CSS*/', open(f'{LIB}/base_org.css').read()).replace('/*BASE_TAIL*/', open(f'{LIB}/base_tail.css').read())
    html = html.replace(f'<script src="assets/{S["engine"]}"></script>', '<script>\n' + open(f'{LIB}/{S["engine"]}').read() + '\n</script>')
    open(f'{P}/index.html', 'w').write(html)
    print(S['slug'], 'dur', T.DUR, '->', P)
    return cue

if __name__ == '__main__':
    c = build(sys.argv[1])
    if '-c' in sys.argv: print({k: v for k, v in c.items() if not (k[0] in 'LE' and k[1:].isdigit())})
