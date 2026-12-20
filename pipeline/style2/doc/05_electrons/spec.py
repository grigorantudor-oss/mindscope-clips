# Documentary Short 05: "What If Electrons Vanished for 5 Seconds?" (thought experiment, Ava, ~44.6 s). Storyboard order kept:
# 1 city at night, lights on -> 2 zoom to a hand -> 3 into the skin: 3D atom -> 4 electrons vanish -> 5 structure unstable (bonds break)
# -> 6 city: lights go out, screens die -> 7 cars and traffic lights, the city goes dark -> 8 back to the atomic level, chaos
# -> 9 five-second countdown -> 10 electrons return -> 11 the city returns, then the picture distorts and cuts.
CSS = '''
#bgw{background:#02040a}
#te{position:absolute;top:250px;left:50%;transform:translateX(-50%);font:800 30px Rubik,sans-serif;letter-spacing:5px;color:#ffb347;padding:12px 26px;border:3px solid #ffb347;border-radius:40px;background:rgba(10,8,20,.55);opacity:0;white-space:nowrap}
.cd{position:absolute;left:0;right:0;top:430px;text-align:center;font:900 520px Rubik,sans-serif;line-height:1;color:#fff;opacity:0;text-shadow:0 0 60px #58c8ff,0 0 20px #58c8ff}
#gl{position:absolute;inset:0;opacity:0;background:repeating-linear-gradient(0deg,rgba(255,0,80,.2) 0 6px,rgba(0,0,0,0) 6px 22px,rgba(0,255,255,.16) 22px 26px,rgba(0,0,0,0) 26px 60px);mix-blend-mode:screen}
#blk{position:absolute;inset:0;background:#000;opacity:0}
'''
HTML = '<div id="te">THOUGHT EXPERIMENT</div>' + ''.join(f'<div class="cd" id="cd{n}">{n}</div>' for n in range(5, 0, -1)) + '<div id="gl"></div><div id="blk"></div>'

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, ez = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, ez]);
  const cm = (p, l, f) => p.concat(l, [f]);
  const B = (x, y, z) => [60 + x, y, z];
  const stp = (k, pts) => { const a = [[0, pts[0][1]]]; for (let i = 1; i < pts.length; i++) { a.push([pts[i][0] - 0.001, pts[i - 1][1], 'l'], [pts[i][0], pts[i][1], 'l']); } a.push([END, pts[pts.length - 1][1]]); add(k, ...a); };
  const C1 = 2.2, C2 = s(2) - 0.06, C2b = 5.6, C3 = s(3) - 0.1, C4 = s(4) - 0.1, C5 = s(5) - 0.08, C6 = s(6) - 0.1, C7 = s(7) - 0.08, C8 = s(8) - 0.1, C9 = s(9) - 0.1, C10 = s(10) - 0.08, C11 = s(11) - 0.1, C12 = s(12) - 0.1, C13 = s(13) - 0.1, C14 = s(14) - 0.1, C15 = 40.5;
  shot(0, C1, cm([6.4, 1.75, 7.5], [-1, 6, -80], 52), cm([6.3, 1.72, 6.2], [-1, 5.5, -80], 50));
  shot(C1, C2, cm([0, 1, 0], [0, 1, -1], 44), cm([0, 1, 0], [0, 1, -1], 40));
  shot(C2, C2b, cm(B(3, 3.5, 8), B(0, 0.8, 0), 44), cm(B(1.4, 2.0, 3.2), B(0, 0.8, 0), 40), 'i');
  shot(C2b, C3, cm(B(1.2, 18.6, 5.2), B(0, 18, 0), 42), cm(B(0.9, 18.4, 4.2), B(0, 18, 0), 40));
  shot(C3, C4, cm(B(5, 31.5, 11), B(0, 30, 0), 44), cm(B(4, 31, 9), B(0, 30, 0), 42));
  shot(C4, C5, cm([4.2, 1.5, 3.3], [5.6, 1.1, 1.4], 44), cm([3.6, 1.7, 4.4], [5.6, 1.1, 1.4], 46));
  shot(C5, C6, cm(B(3, 50.8, 10), B(0, 50, 0), 46), cm(B(4, 51, 13), B(0, 50, 0), 48));
  shot(C6, C7, cm([3.0, 2.4, 9], [0, 9, -90], 52), cm([2.8, 2.6, 7.5], [0, 9, -90], 50));
  shot(C7, C8, cm([0, 1, 0], [0, 1, -1], 40), cm([0, 1, 0], [0, 1, -1], 38));
  shot(C8, C9, cm(B(2, 50.5, 13), B(0, 50, 0), 50), cm(B(-2, 51, 12), B(0, 50, 0), 48));
  shot(C9, C10, cm(B(0, 50, 16), B(0, 50, 0), 50), cm(B(0, 50, 15), B(0, 50, 0), 50));
  shot(C10, C11, cm(B(1.6, 18.8, 6), B(0, 18, 0), 42), cm(B(1.0, 18.5, 4.6), B(0, 18, 0), 40));
  shot(C11, C12, cm([3.0, 2.4, 9], [0, 9, -90], 52), cm([2.9, 2.5, 8.4], [0, 9, -90], 50));
  shot(C12, C13, cm([2.5, 3, 10], [0, 10, -90], 52), cm([1.5, 14, 14], [0, 12, -90], 54));
  shot(C13, C14, cm([1.5, 14, 14], [0, 12, -90], 54), cm([1.2, 15, 15], [0, 12, -90], 56));
  shot(C14, C15, cm(B(2.5, 50.4, 12), B(0, 50, 0), 48), cm(B(1, 50.2, 10), B(0, 50, 0), 46));
  shot(C15, END + 0.004, cm(B(4, 31, 10), B(0, 30, 0), 44), cm(B(7, 33, 18), B(0, 30, 0), 50));
  stp('set', [[0, 0], [C2, 1], [C4, 0], [C5, 1], [C6, 0], [C8, 1], [C11, 0], [C14, 1]]);
  stp('trk', [[0, 0], [C1, 1], [C2, 0], [C7, 1], [C8, 0]]);
  add('hoff', [0, [0.9, 0.5, 1.3]], [C1, [0.9, 0.5, 1.3]], [C2, [0.06, 0.04, 0.08], 'i'], [C7, [0.32, 0.2, 0.42]], [C8, [0.24, 0.15, 0.32]], [END, [0.24, 0.15, 0.32]]);
  add('hand', [0, 0.4], [END, 0.4]);
  add('eon', [0, 1], [wd(2, 'lose') + 0.1, 1], [s(3) - 0.5, 0, 's'], [wd(10, 'return') - 0.4, 0], [wd(10, 'return') + 0.25, 1, 'o'], [END, 1]);
  add('leon', [0, 1], [C3 + 0.3, 1], [wd(3, 'bonds') + 0.6, 0.05], [C15, 0.05], [C15 + 1.5, 0.35], [END, 0.35]);
  add('brk', [0, 0], [wd(3, 'bonds'), 0], [wd(3, 'disrupted') + 0.5, 0.9, 's'], [END, 0.9]);
  add('apart', [0, 0], [wd(3, 'disrupted'), 0], [C4, 0.35, 'o'], [END, 0.45]);
  add('dis', [0, 0], [C4, 0], [C5 - 0.1, 1, 's'], [END, 1]);
  add('boom', [0, 0], [C5 + 0.3, 0], [C6 - 0.2, 1, 'o'], [END, 1]);
  add('drift', [0, 0], [C8, 0], [C9, 1, 's'], [END, 1]);
  add('ret', [0, 0], [C14, 0], [C14 + 0.8, 1, 'o'], [END, 1]);
  add('pwave', [0, 0], [wd(6, 'no'), 0], [wd(6, 'normally') + 0.6, 1.2], [C11 - 0.001, 1.2], [C11, 0, 'l'], [END, 0]);
  add('power', [0, 1], [C11 - 0.001, 1], [C11, 0, 'l'], [C11 + 0.9, 1, 'i'], [END, 1]);
  add('flick', [0, 0], [C11, 0.6], [C11 + 1.4, 0.08], [C12 + 1.5, 0.18], [C13, 0.45], [C14, 0.6], [END, 0.6]);
  add('carstop', [0, wd(6, 'no') - 0.2], [END, wd(6, 'no') - 0.2]);
  add('phon', [0, 1], [wd(7, 'device') - 0.05, 1], [wd(7, 'device') + 0.25, 0, 's'], [C11, 0], [C11 + 1.2, 1], [END, 1]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const C1 = 2.2, C2 = s(2) - 0.06, C2b = 5.6, C3 = s(3) - 0.1, C4 = s(4) - 0.1, C5 = s(5) - 0.08, C6 = s(6) - 0.1, C7 = s(7) - 0.08, C8 = s(8) - 0.1, C9 = s(9) - 0.1, C10 = s(10) - 0.08, C11 = s(11) - 0.1, C12 = s(12) - 0.1, C13 = s(13) - 0.1, C14 = s(14) - 0.1, C15 = 40.5;
  tl.fromTo('#te', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.4); tl.to('#te', { opacity: 0, duration: 0.3 }, C2 - 0.4);
  zoomin(C2, 1.4, 0.2); flash(C2b, 0.15); flash(wd(2, 'lose') + 0.2, 0.2); dip(C3, 0.15, 0.03); flash(wd(3, 'disrupted'), 0.2); whip(C4, 1); streak(C5); shake(C5 + 0.4, 16, 0.4); dip(C6, 0.15, 0.03);
  flash(C7, 0.06); whip(C8, -1); dip(C9, 0.2, 0.05); flash(wd(10, 'return'), 0.7); punch(wd(10, 'return'), 1.1); flash(C11, 0.2); dip(C12, 0.12, 0.02);
  for (let k = 0; k < 5; k++) { const t0 = C9 + 0.12 + k * 0.37; tl.fromTo('#cd' + (5 - k), { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.12, ease: 'power3.out' }, t0); tl.to('#cd' + (5 - k), { opacity: 0, duration: 0.1 }, t0 + 0.27); }
  const G = wd(13, 'probably') - 0.05;
  for (let k = 0; k < 9; k++) { const t0 = G + k * 0.09; tl.set('#gl', { opacity: k % 2 ? 0.2 : 1, y: (k * 37) % 120 - 60 }, t0); tl.set('#w3wrap', { x: (k % 3 - 1) * 30, filter: `hue-rotate(${k * 40}deg) contrast(${1 + (k % 2) * 0.6})` }, t0); }
  tl.set('#gl', { opacity: 0 }, G + 0.85); tl.set('#w3wrap', { x: 0, filter: 'none' }, G + 0.85); tl.set('#blk', { opacity: 1 }, G + 0.85); tl.set('#blk', { opacity: 0 }, C14);
  for (let k = 0; k < 7; k++) { const t0 = END - 1.0 + k * 0.09; tl.set('#gl', { opacity: k % 2 ? 0.3 : 1, y: (k * 53) % 140 - 70 }, t0); tl.set('#w3wrap', { x: (k % 3 - 1) * 26, filter: `hue-rotate(${k * 50}deg)` }, t0); }
  tl.set('#blk', { opacity: 1 }, END - 0.35);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/doc/05_electrons/audio/words.json'))['words']
    def wd(line, w):
        for x in W:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    s = lambda i: c['L%d' % i]
    C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14 = s(2) - 0.06, s(3) - 0.1, s(4) - 0.1, s(5) - 0.08, s(6) - 0.1, s(7) - 0.08, s(8) - 0.1, s(9) - 0.1, s(10) - 0.08, s(11) - 0.1, s(12) - 0.1, s(13) - 0.1, s(14) - 0.1
    E = [dict(kind='engine', t=0, dur=C2, gain=0.05, f0=50, f1=70), dict(kind='hum', t=0, dur=C2, gain=0.05), dict(kind='beep', t=1.1, gain=0.04), dict(kind='whoosh', t=C2 - 0.4, dur=0.6, gain=0.16)]
    E += [dict(kind='neon', t=C2 + 0.9, dur=0.6, gain=0.08), dict(kind='powerdown', t=wd(2, 'lose') + 0.1, dur=1.6, gain=0.14), dict(kind='glitch', t=wd(2, 'lose') + 0.3, dur=0.5, gain=0.08)]
    E += [dict(kind='crackle', t=wd(3, 'bonds'), dur=2.0, gain=0.12), dict(kind='crunch', t=wd(3, 'disrupted'), gain=0.16), dict(kind='whoosh', t=C4 - 0.2, dur=0.4, gain=0.12)]
    E += [dict(kind='riser', t=C4, dur=1.8, gain=0.1), dict(kind='subhit', t=C5 + 0.35, gain=0.3), dict(kind='whoosh', t=C5 + 0.3, dur=1.4, gain=0.14)]
    E += [dict(kind='engine', t=C6, dur=wd(6, 'no') - C6, gain=0.05, f0=50, f1=70), dict(kind='powerdown', t=wd(6, 'no'), dur=1.6, gain=0.3), dict(kind='switch', t=wd(6, 'no') + 0.1, gain=0.12), dict(kind='switch', t=wd(6, 'no') + 0.45, gain=0.1)]
    E += [dict(kind='scaledown', t=wd(7, 'device'), gain=0.14), dict(kind='heartbeat', t=C8 + 0.3, gain=0.18), dict(kind='heartbeat', t=C8 + 1.3, gain=0.18), dict(kind='rumble', t=wd(8, 'chaos') - 0.3, dur=1.6, gain=0.16)]
    E += [dict(kind='tick', t=C9 + 0.12 + 0.37 * k, gain=0.14, f=2000) for k in range(5)]
    E += [dict(kind='riser', t=wd(10, 'return') - 1.0, dur=1.0, gain=0.16), dict(kind='subhit', t=wd(10, 'return'), gain=0.3), dict(kind='chime', t=wd(10, 'return') + 0.05, gain=0.1)]
    E += [dict(kind='neon', t=C11 + 0.1, dur=0.8, gain=0.12), dict(kind='switch', t=C11 + 0.2, gain=0.1), dict(kind='hum', t=C11, dur=C13 - C11, gain=0.05), dict(kind='engine', t=C11 + 0.5, dur=C13 - C11, gain=0.04, f0=40, f1=60)]
    E += [dict(kind='glitch', t=wd(13, 'probably') - 0.05, dur=0.9, gain=0.2), dict(kind='subhit', t=wd(13, 'probably') + 0.8, gain=0.22), dict(kind='rumble', t=C14, dur=3.5, gain=0.08), dict(kind='glitch', t=c['end'] - 1.0, dur=0.9, gain=0.18), dict(kind='powerdown', t=c['end'] - 0.6, dur=0.6, gain=0.14)]
    return E

SPEC = dict(
    slug='s2-doc5', title='What If Electrons Vanished for 5 Seconds?', scene='scene.js', template='template_doc.html',
    hot=['electron', 'universe', 'disappeared', 'five', 'seconds', 'atom', 'negatively', 'charged', 'chemical', 'bonds', 'disrupted', 'body', 'air', 'ground', 'electricity', 'electronic', 'fail', 'chaos', 'return', 'terrifying', 'normal', 'probably', 'destroy', 'chemistry', 'possible'],
    keys=KEYS, css=CSS, html=HTML, tl=TL, events=events, you='', nname='',
    music=dict(gen='docambient', bpm=64, seed=905, lufs=-29.0, dips=[], fx=0.9),
)
