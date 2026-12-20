# Documentary Short 07: "What If Every Asteroid Hit Earth at Once?" (extreme hypothetical, Ava, ~44.7 s). Storyboard order kept:
# 1 Earth from space, calm -> 2 the first asteroid appears -> 3 dozens around the planet -> 4 the atmosphere starts to glow -> 5 many burn up
# -> 6 a massive asteroid hits the ocean -> 7 waves and shockwaves -> 8 another hits land, a huge dust cloud -> 9 Earth wrapped in dust
# -> 10 a dark Earth: dead vegetation, ash -> 11 the dark globe, final text.
CSS = '''
#bgw{background:#000}
#hyp{position:absolute;top:250px;left:50%;transform:translateX(-50%);font:800 30px Rubik,sans-serif;letter-spacing:5px;color:#ffb347;padding:12px 26px;border:3px solid #ffb347;border-radius:40px;background:rgba(10,8,20,.55);opacity:0;white-space:nowrap}
.fin{position:absolute;left:0;right:0;text-align:center;font:900 92px Rubik,sans-serif;line-height:1.05;color:#fff;opacity:0;text-shadow:0 0 40px rgba(255,140,60,.6),0 4px 18px rgba(0,0,0,.9)}
#f1{top:520px} #f2{top:520px;color:#ffb347}
'''
HTML = '<div id="hyp">EXTREME HYPOTHETICAL</div><div class="fin" id="f1">EARTH<br>MIGHT SURVIVE</div><div class="fin" id="f2">THE WORLD<br>WE KNOW<br>PROBABLY<br>WOULDN\'T</div>'

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, ez = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, ez]);
  const cm = (p, l, f) => p.concat(l, [f]);
  const B = (x, y, z) => [600 + x, y, z], O = (x, y, z) => [1400 + x, y, z];
  const stp = (k, pts) => { const a = [[0, pts[0][1]]]; for (let i = 1; i < pts.length; i++) { a.push([pts[i][0] - 0.001, pts[i - 1][1], 'l'], [pts[i][0], pts[i][1], 'l']); } a.push([END, pts[pts.length - 1][1]]); add(k, ...a); };
  const C1 = 1.9, C2 = s(2) - 0.08, C3 = s(3) - 0.08, C4 = s(5) - 0.1, C5 = s(6) - 0.1, C6 = s(8) - 0.08, IMP = wd(9, 'ground'), C7 = s(10) - 0.08, C8 = wd(10, 'shockwaves') - 0.15, C9 = s(10) + 4.82, C10 = s(11) - 0.1, C11 = s(12) - 0.08, C12 = s(14) - 0.1, C13 = s(15) - 0.1;
  shot(0, C1, cm([6, 4, 34], [0, 0, 0], 36), cm([5, 3.5, 30], [0, 0, 0], 36));
  shot(C1, C2, cm([0, 0, 1], [0, 0, 0], 40), cm([0, 0, 1], [0, 0, 0], 40));
  shot(C2, C3, cm([14, 8, 30], [0, 0, 0], 40), cm([12, 7, 26], [0, 0, 0], 40));
  shot(C3, C4, cm([0, 0, 1], [0, 0, 0], 44), cm([0, 0, 1], [0, 0, 0], 46));
  shot(C4, C5, cm([26, 4, 12], [0, 2, 0], 38), cm([24, 4.5, 13], [0, 2.2, 0], 38));
  shot(C5, C6, cm(B(0, 8, 60), B(0, 600, -2400), 58), cm(B(0, 8, 50), B(-100, 650, -2400), 58));
  add('cam', [C6, cm(O(200, 12, 800), O(0, 1500, -3000), 52), 'l'], [IMP, cm(O(180, 13, 750), O(0, 450, -3000), 54), 's'], [C7 - 0.004, cm(O(160, 14, 700), O(0, 500, -3000), 54), 's']);
  shot(C7, C8, cm(O(100, 26, 400), O(0, 120, -2000), 54), cm(O(100, 30, 300), O(0, 140, -2000), 56));
  shot(C8, C9, cm([9, 6, 26], [0, 0, 0], 38), cm([7, 5, 24], [0, 0, 0], 38));
  shot(C9, C10, cm(B(0, 30, 400), B(300, 400, -2600), 54), cm(B(0, 32, 340), B(300, 600, -2600), 56));
  shot(C10, C11, cm([-8, 5, 27], [0, 0, 0], 38), cm([-6, 4, 24], [0, 0, 0], 38));
  shot(C11, C12, cm(B(0, 7, 40), B(0, 5, -100), 46), cm(B(-6, 6, 22), B(0, 5, -100), 44));
  shot(C12, C13, cm([3, 4, 48], [0, 0, 0], 36), cm([2, 3, 40], [0, 0, 0], 36));
  shot(C13, END + 0.004, cm([2, 3, 40], [0, 0, 0], 36), cm([1.5, 2.5, 44], [0, 0, 0], 38));
  stp('set', [[0, 0], [C5, 1], [C6, 2], [C8, 0], [C9, 1], [C10, 0], [C11, 1], [C12, 0]]);
  stp('trk', [[0, 0], [C1, 1], [C2, 0], [C3, 1], [C4, 0]]);
  add('leadd', [0, 46], [C1, 46], [C2, 30, 'l'], [C3, 24], [C4, 9, 'i'], [C4 + 0.3, 6], [END, 6]); add('roff', [0, [3.2, 0.9, 1.2]], [C1, [3.2, 0.9, 1.2]], [C2, [2.4, 0.7, 0.9]], [C3, [3.4, 0.9, 1.6]], [C4, [2.6, 0.7, 1.2]], [END, [2.6, 0.7, 1.2]]);
  add('swarm', [0, 0], [C2 - 0.4, 0], [C2 + 1.2, 1, 's'], [C10, 1], [C11, 0.3], [END, 0.2]);
  add('atmglow', [0, 0], [C3, 0], [C4, 0.6], [C5, 1], [C8, 0.8], [C10, 0.3], [END, 0.2]);
  stp('mets', [[0, 0], [C5, 1], [C6, 0]]); add('burst', [0, wd(7, 'explode') - 0.1], [END, wd(7, 'explode') - 0.1]);
  add('dive', [0, 0], [C6 + 0.1, 0], [IMP, 1, 'i'], [END, 1]); add('impt', [0, IMP], [END, IMP]); add('domek', [0, 0], [IMP, 0], [C8, 1, 'o'], [END, 1]);
  add('mush', [0, 0], [C9 + 0.15, 0], [C10, 1, 'o'], [C11 - 0.001, 1, 'l'], [C11, 0, 'l'], [END, 0]);
  add('dust', [0, 0], [C8, 0.08], [C10, 0.3], [C11, 0.85, 's'], [END, 0.92]); add('dark', [0, 0], [C10, 0.2], [C11, 0.6], [END, 0.8]);
  stp('dead', [[0, 0], [C11, 1]]);
  add('hand', [0, 0.35], [END, 0.35]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const C1 = 1.9, C2 = s(2) - 0.08, C3 = s(3) - 0.08, C4 = s(5) - 0.1, C5 = s(6) - 0.1, C6 = s(8) - 0.08, IMP = wd(9, 'ground'), C7 = s(10) - 0.08, C8 = wd(10, 'shockwaves') - 0.15, C9 = s(10) + 4.82, C10 = s(11) - 0.1, C11 = s(12) - 0.08, C12 = s(14) - 0.1, C13 = s(15) - 0.1;
  tl.fromTo('#hyp', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.3); tl.to('#hyp', { opacity: 0, duration: 0.3 }, C2 - 0.3);
  whip(C1, 1); flash(C2, 0.1); zoomin(C3, 1.2, 0.15); punch(wd(4, 'bigger'), 1.08); dip(C4, 0.15, 0.03); dip(C5, 0.15, 0.03); dip(C6, 0.15, 0.03);
  flash(IMP, 1); shake(IMP + 0.05, 34, 1.2); punch(IMP, 1.12); dip(C7, 0.12, 0.02); shake(C8 - 1.0, 20, 0.9); whip(C8, -1); flash(C9 + 0.2, 0.6); shake(C9 + 0.25, 18, 0.7); dip(C10, 0.2, 0.04); dip(C11, 0.25, 0.05); dip(C12, 0.3, 0.05);
  tl.fromTo('#f1', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }, C13 + 0.05); tl.to('#f1', { opacity: 0, duration: 0.25 }, s(16) - 0.25);
  tl.fromTo('#f2', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }, s(16)); tl.to('#dip', { opacity: 1, duration: 0.6 }, END - 0.6);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/doc/07_asteroids/audio/words.json'))['words']
    def wd(line, w):
        for x in W:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    s = lambda i: c['L%d' % i]
    C1, C2, C3, C4, C5, C6, IMP, C7, C8 = 1.9, s(2) - 0.08, s(3) - 0.08, s(5) - 0.1, s(6) - 0.1, s(8) - 0.08, wd(9, 'ground'), s(10) - 0.08, wd(10, 'shockwaves') - 0.15
    C9, C10, C11, C12, C13 = s(10) + 4.82, s(11) - 0.1, s(12) - 0.08, s(14) - 0.1, s(15) - 0.1
    E = [dict(kind='hum', t=0, dur=C5, gain=0.04), dict(kind='whoosh', t=C1 - 0.1, dur=1.4, gain=0.14), dict(kind='rumble', t=C1, dur=2.0, gain=0.08)]
    E += [dict(kind='whoosh', t=C3 + 0.2 + 0.5 * k, dur=0.5, gain=0.08) for k in range(5)] + [dict(kind='riser', t=C3, dur=2.8, gain=0.1), dict(kind='crackle', t=C4, dur=3.6, gain=0.12)]
    E += [dict(kind='wind', t=C5, dur=C6 - C5, gain=0.06), dict(kind='whoosh', t=C5 + 0.3, dur=0.6, gain=0.1), dict(kind='thunder', t=wd(7, 'explode'), dur=2.0, gain=0.3), dict(kind='subhit', t=wd(7, 'explode'), gain=0.22)]
    E += [dict(kind='riser', t=IMP - 1.6, dur=1.6, gain=0.18), dict(kind='whoosh', t=IMP - 0.6, dur=0.6, gain=0.2), dict(kind='impact', t=IMP, gain=0.45), dict(kind='subhit', t=IMP, gain=0.45), dict(kind='rumble', t=IMP + 0.1, dur=3.0, gain=0.4), dict(kind='ring', t=IMP + 0.1, dur=2.0, gain=0.05)]
    E += [dict(kind='wave', t=C7, dur=C8 - C7, gain=0.3), dict(kind='rumble', t=C8, dur=2.6, gain=0.2), dict(kind='thunder', t=C9 + 0.2, dur=2.6, gain=0.35), dict(kind='subhit', t=C9 + 0.2, gain=0.3)]
    E += [dict(kind='wind', t=C10, dur=c['end'] - C10, gain=0.08), dict(kind='powerdown', t=C10 + 0.3, dur=2.0, gain=0.08), dict(kind='heartbeat', t=C12 + 0.5, gain=0.14), dict(kind='heartbeat', t=C12 + 1.5, gain=0.14), dict(kind='gong', t=C13, dur=3.0, gain=0.1)]
    return E

SPEC = dict(
    slug='s2-doc7', title='What If Every Asteroid Hit Earth at Once?', scene='scene.js', template='template_doc.html',
    hot=['asteroid', 'solar', 'system', 'earth', 'meteor', 'shower', 'bigger', 'thousands', 'atmosphere', 'burn', 'explode', 'largest', 'slam', 'unimaginable', 'energy', 'oceans', 'shockwaves', 'continents', 'dust', 'sunlight', 'blocked', 'years', 'plants', 'collapse', 'extinction', 'catastrophe', 'survive', 'wouldn\u2019t', "wouldn't"],
    keys=KEYS, css=CSS, html=HTML, tl=TL, events=events, you='', nname='',
    music=dict(gen='docambient', bpm=60, seed=907, lufs=-29.0, dips=[], fx=0.9),
)
