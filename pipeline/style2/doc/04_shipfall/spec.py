# Documentary Short 04: "Falling Off a Ship – POV" (Ava, ~35.3 s). Storyboard order kept:
# 1 POV on the deck, ocean behind -> 2 losing balance, the railing rushes through the frame -> 3 falling, the ship above
# -> 4 impact, bubbles, muffled sound -> 5 underwater POV, giant hull above -> 6 hands swim to the surface -> 7 surface, big breath
# -> 8 POV: the ship moves away -> 9 wide: a tiny person in the ocean -> 10 big waves at water level -> 11 the distant ship; fade to black.
CSS = '''
#bgw{background:#02050a}
#uwt{position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse 80% 70% at 50% 35%,rgba(0,60,70,0) 30%,rgba(0,20,28,.75) 100%)}
'''
HTML = '<div id="uwt"></div>'

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const stp = (k, pts) => { const a = [[0, pts[0][1]]]; for (let i = 1; i < pts.length; i++) { a.push([pts[i][0] - 0.001, pts[i - 1][1], 'l'], [pts[i][0], pts[i][1], 'l']); } a.push([END, pts[pts.length - 1][1]]); add(k, ...a); };
  const SPL = wd(6, 'splash'), SURF = wd(9, 'surface') - 0.55, DR = wd(11, 'enormous') + 0.95, WV = s(12) - 0.1, FAR = s(13) - 0.1;
  const P = Math.PI;
  add('pv',
    [0, [120, 20.62, -0.85, -0.28, -0.36, 0, 55]], [s(2) - 0.3, [120, 20.62, -0.6, -0.2, -0.42, 0, 55], 's'],
    [s(2) + 0.6, [120, 20.72, 0.3, -1.4, -0.78, 0.04, 62], 's'], [s(3) + 0.1, [120, 20.75, 0.35, -1.3, -0.86, 0.06, 62]],
    [s(3) + 0.55, [120, 20.85, 0.8, 0.4, -1.45, 0.45, 64], 'i'], [s(3) + 1.25, [120, 19.4, 2.0, P - 0.6, 0.45, -0.5, 66], 's'], [s(4) - 0.1, [120, 17.8, 3.6, P - 0.2, 1.0, -0.2, 68], 'o'],
    [s(5), [120, 3.2, 6.5, P - 0.12, 1.12, -0.08, 68], 's'], [SPL - 0.05, [120, 0.4, 6.8, P - 0.1, 0.95, 0.0, 66]], [SPL + 0.12, [120, -0.7, 6.8, P - 0.1, 1.05, 0.1, 64], 'l'],
    [SPL + 0.8, [120, -2.7, 6.8, P - 0.1, 1.1, 0.05, 64], 'o'], [s(8) - 0.05, [120, -3.0, 6.8, P - 0.05, 1.02, 0, 64]], [SURF - 0.05, [120, -0.45, 6.8, P - 0.05, 0.75, 0, 62], 's'],
    [SURF, [120, -0.1, 40, -2.05, 0.2, 0, 56]], [SURF + 0.6, [120, 0.28, 40, -2.0, 0.1, 0, 54], 'o'], [s(10) - 0.1, [120, 0.25, 40, -2.25, 0.08, 0, 50], 's'],
    [s(11) - 0.1, [120, 0.25, 40, -2.1, 0.07, 0, 46], 's'], [DR - 0.001, [120, 0.25, 40, -2.3, 0.1, 0, 48], 's'],
    [WV, [120, 0.08, 40, -0.35, 0.05, 0, 46]], [FAR - 0.001, [120, 0.08, 40, -0.2, 0.07, 0, 46], 's'], [FAR, [120, 0.18, 40, -1.85, 0.03, 0, 30]], [END, [120, 0.2, 40, -1.82, 0.04, 0, 24], 's']);
  stp('trk', [[0, 1], [SURF, 2], [DR, 0], [WV, 2]]);
  add('cam', [0, [124, 3, 46, 120, 0, 40, 42]], [DR, [124, 3, 46, 120, 0, 40, 42], 'l'], [WV - 0.004, [175, 60, 115, 60, 0, 5, 52], 's'], [END, [175, 60, 115, 60, 0, 5, 52]]);
  add('hand', [0, 0.3], [END, 0.3]);
  add('splt', [0, SPL], [END, SPL]);
  add('amp', [0, 1], [WV, 1], [WV + 1.6, 2.1, 's'], [FAR, 1.6, 's'], [END, 1.5]);
  add('hands', [0, 0], [s(8) - 0.3, 0], [s(8) + 0.2, 1, 's'], [SURF + 0.9, 1], [SURF + 1.4, 0, 's'], [END, 0]);
  add('stroke', [0, 0], [s(8), 0], [SURF, 4.4, 'l'], [END, 4.4]);
  add('shk', [0, 0], [s(3) + 0.2, 0], [s(3) + 0.5, 1], [s(4), 0.2], [SPL, 0.3], [SPL + 0.2, 1], [SPL + 1.2, 0.2], [wd(8, 'panic') - 0.2, 0.2], [wd(8, 'panic') + 0.4, 0.8], [SURF, 0.9], [SURF + 0.8, 0.3], [s(11), 0.3], [s(11) + 0.3, 0.9], [s(11) + 1.4, 0.2], [END, 0.1]);
  stp('swv', [[0, 0], [DR, 1], [WV, 0]]); add('swg', [0, 0], [DR, 0], [DR + 1.2, 1], [END, 1]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const SPL = wd(6, 'splash'), SURF = wd(9, 'surface') - 0.55, DR = wd(11, 'enormous') + 0.95, WV = s(12) - 0.1, FAR = s(13) - 0.1;
  shake(s(3) + 0.35, 14, 0.5); flash(SPL, 0.6); shake(SPL, 26, 0.5); punch(SPL, 1.1);
  tl.fromTo('#uwt', { opacity: 0 }, { opacity: 1, duration: 0.3 }, SPL + 0.1); tl.to('#uwt', { opacity: 0, duration: 0.2 }, SURF);
  flash(SURF, 0.35); whip(DR, 1); dip(WV, 0.15, 0.03); flash(FAR, 0.08);
  tl.to('#dip', { opacity: 1, duration: 1.1, ease: 'power1.in' }, END - 1.25);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/doc/04_shipfall/audio/words.json'))['words']
    def wd(line, w):
        for x in W:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    SPL, SURF, DR, WV, FAR = wd(6, 'splash'), wd(9, 'surface') - 0.55, wd(11, 'enormous') + 0.95, c['L12'] - 0.1, c['L13'] - 0.1
    E = [dict(kind='wind', t=0, dur=SPL, gain=0.08), dict(kind='wave', t=0.2, dur=2.5, gain=0.08), dict(kind='engine', t=0, dur=SPL, gain=0.05, f0=45, f1=60), dict(kind='crowd', t=0, dur=3.0, gain=0.02)]
    E += [dict(kind='heartbeat', t=c['L2'] + 0.1, gain=0.22), dict(kind='heartbeat', t=c['L2'] + 0.85, gain=0.22), dict(kind='gasp', t=c['L3'] + 0.3, gain=0.2)]
    E += [dict(kind='whoosh', t=c['L3'] + 0.4, dur=1.0, gain=0.2), dict(kind='wind', t=c['L3'] + 0.6, dur=SPL - c['L3'] - 0.6, gain=0.14), dict(kind='riser', t=SPL - 1.5, dur=1.5, gain=0.12)]
    E += [dict(kind='splash', t=SPL, gain=0.55), dict(kind='subhit', t=SPL, gain=0.25), dict(kind='underwater', t=SPL + 0.1, dur=SURF - SPL - 0.1, gain=0.18)]
    E += [dict(kind='bubble', t=SPL + 0.2 + 0.23 * k, gain=0.12, f0=380 + 60 * k) for k in range(8)] + [dict(kind='heartbeat', t=c['L8'] + 0.8 * k, gain=0.2 + 0.03 * k) for k in range(6)]
    E += [dict(kind='splash', t=SURF, gain=0.3), dict(kind='gasp', t=SURF + 0.15, dur=0.8, gain=0.35), dict(kind='wave', t=SURF + 0.2, dur=c['end'] - SURF - 0.2, gain=0.1), dict(kind='wind', t=SURF, dur=c['end'] - SURF, gain=0.06)]
    E += [dict(kind='engine', t=SURF, dur=8.0, gain=0.04, f0=55, f1=42), dict(kind='gasp', t=wd(11, 'scream'), dur=0.7, gain=0.28), dict(kind='whoosh', t=DR - 0.2, dur=0.5, gain=0.1)]
    E += [dict(kind='wave', t=WV + 0.2, dur=2.0, gain=0.22), dict(kind='wave', t=WV + 1.4, dur=2.0, gain=0.2), dict(kind='heartbeat', t=FAR + 0.3, gain=0.18), dict(kind='heartbeat', t=FAR + 1.2, gain=0.18), dict(kind='heartbeat', t=FAR + 2.1, gain=0.16), dict(kind='tick', t=c['L14'] + 0.6, gain=0.06), dict(kind='tick', t=c['L14'] + 1.4, gain=0.06)]
    return E

SPEC = dict(
    slug='s2-doc4', title='Falling Off a Ship – POV', scene='scene.js', template='template_doc.html',
    hot=['cruise', 'ship', 'wrong', 'step', 'falling', 'massive', 'splash', 'underwater', 'heavy', 'panic', 'surface', 'moving', 'away', 'scream', 'enormous', 'tiny', 'hardest', 'realizing', 'gone', 'every', 'second', 'matters'],
    keys=KEYS, css=CSS, html=HTML, tl=TL, events=events, you='', nname='',
    music=dict(gen='docambient', bpm=60, seed=904, lufs=-29.0, dips=[], fx=0.9),
)
