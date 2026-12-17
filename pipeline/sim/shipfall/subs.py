# words.json -> audio/subs.ass : 1-3 word chunks, Rubik Bold 46px, key words amber, shown 2 frames early
import json, re
OFF, FPS, EARLY = 0.6, 60, 2 / 60
W = json.load(open('audio/words.json'))['words']
KEY = ['forty-five', 'gasp', 'six hundred', 'cold', 'float', 'ten minutes', 'head', 'light', 'smoke', 'ring', 'one in five', 'shout', 'pointing']
# merge hyphen splits ("forty-" + "five")
ws = []
for x in W:
    if ws and ws[-1]['w'].endswith('-'): ws[-1] = dict(ws[-1], w=ws[-1]['w'] + x['w'], end=x['end'])
    else: ws.append(dict(x))
chunks, cur = [], []
for x in ws:
    cur.append(x)
    if len(cur) == 3 or re.search(r'[.,?!:]$', x['w']) or (len(cur) == 2 and len(' '.join(c['w'] for c in cur)) > 14):
        chunks.append(cur); cur = []
if cur: chunks.append(cur)
ts = lambda s: f"{int(s // 3600)}:{int(s % 3600 // 60):02d}:{s % 60:05.2f}"
ev = []
for i, c in enumerate(chunks):
    a = max(0, c[0]['start'] + OFF - EARLY); b = (chunks[i + 1][0]['start'] + OFF - EARLY) if i + 1 < len(chunks) else c[-1]['end'] + OFF + 0.3
    b = min(b, c[-1]['end'] + OFF + 0.6)
    txt = ' '.join(x['w'] for x in c)
    low = txt.lower()
    for k in sorted(KEY, key=len, reverse=True):
        m = re.search(r'\b' + re.escape(k) + r'\b', low)
        if m and '{' not in txt[:m.start()]:
            txt = txt[:m.start()] + '{\\c&H47B3FF&}' + txt[m.start():m.end()] + '{\\c&HFFFFFF&}' + txt[m.end():]; low = txt.lower(); break
    ev.append(f"Dialogue: 0,{ts(a)},{ts(b)},S,,0,0,0,,{{\\pos(540,1229)}}{txt}")
hdr = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: S,Rubik,46,&H00FFFFFF,&H00FFFFFF,&H00101010,&H80000000,-1,0,0,0,100,100,0,0,1,3,1.5,5,40,40,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
open('audio/subs.ass', 'w').write(hdr + '\n'.join(ev) + '\n')
print(len(ev), 'events')
