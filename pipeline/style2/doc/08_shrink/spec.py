# Documentary Short 08: "What If You Shrunk 1 cm Every Second?" (sci-fi, proportional shrinking, Ava, ~45.5 s).
# Storyboard set kept; moments placed where the numbers are true (facts.md): 1 person full body in a room -> 2 starts shrinking, fixed camera
# -> 3 the phone on the table looks bigger -> 8 child height -> 4 climbing the chair -> 6 the cat as big as you -> 5 the giant glass of water
# -> 7 the floor becomes a landscape -> 10 next to a giant shoe -> 9 close-up: body, bones, organs -> 11 wide: the tiny human in the giant room.
CSS = '''
#bgw{background:#120c08}
#hgt{position:absolute;top:240px;left:50%;transform:translateX(-50%);font:900 96px Rubik,sans-serif;color:#fff;letter-spacing:2px;text-shadow:0 0 30px rgba(255,180,80,.6),0 4px 14px rgba(0,0,0,.9);white-space:nowrap}
#hgt small{font-size:48px;color:#ffb347;margin-left:10px}
#scifi{position:absolute;top:370px;left:50%;transform:translateX(-50%);font:800 26px Rubik,sans-serif;letter-spacing:5px;color:#ffb347;padding:10px 22px;border:3px solid #ffb347;border-radius:40px;background:rgba(10,8,20,.55);opacity:0;white-space:nowrap}
.lb{position:absolute;font:700 34px Rubik,sans-serif;letter-spacing:4px;color:#fff;opacity:0;white-space:nowrap;text-shadow:0 2px 12px rgba(0,0,0,.9);transform:translate(-9px,-50%)}
.lb::before{content:'';display:inline-block;width:14px;height:14px;border-radius:50%;background:#ffb347;box-shadow:0 0 14px #ffb347;margin-right:14px;vertical-align:middle;position:relative;top:-3px}
'''
HTML = ('<div id="hgt"><span id="hv">180</span><small>CM</small></div><div id="scifi">SCI-FI THOUGHT EXPERIMENT</div>'
        '<div class="lb" data-anchor="l_mus">MUSCLES</div><div class="lb" data-anchor="l_bone">BONES</div><div class="lb" data-anchor="l_org">ORGANS</div>')

HK = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const H = [[0, 1.8], [2.9, 1.8], [5.3, 1.775], [wd(3, 'ten', 2), 1.7], [s(4) - 0.1, 1.68], [wd(4, 'hundred'), 1.2], [s(5) + 2.6, 1.18], [s(6) - 0.1, 1.17], [wd(6, 'thirty'), 0.3], [s(7) - 0.1, 0.285], [wd(7, 'glass'), 0.1], [s(8) - 0.05, 0.092], [s(8) + 0.9, 0.05], [s(9), 0.04], [s(10), 0.033], [s(12), 0.02], [wd(12, 'gone'), 0.0], [END, 0.0]];
'''

KEYS = HK + r'''
  const shot = (t0, t1, a, b, ez = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, ez]);
  const cm = (p, l, f) => p.concat(l, [f]);
  const stp = (k, pts) => { const a = [[0, pts[0][1]]]; for (let i = 1; i < pts.length; i++) { a.push([pts[i][0] - 0.001, pts[i - 1][1], 'l'], [pts[i][0], pts[i][1], 'l']); } a.push([END, pts[pts.length - 1][1]]); add(k, ...a); };
  add('hgt', ...H.map(([t, h], i) => i ? [t, h, 's'] : [t, h]));
  const C1 = 3.1, C2 = s(3) - 0.06, C3 = s(4) - 0.1, C4 = s(5) - 0.08, C5 = s(6) - 0.1, C6 = s(7) - 0.06, C7 = s(8) - 0.08, C7b = wd(8, 'shoe') - 0.1, C8 = s(9) - 0.08, C9 = s(10) - 0.08, C10 = s(12) - 0.1, C11 = s(13) - 0.1;
  shot(0, C1, cm([1.4, 1.25, 1.9], [-0.6, 0.95, -1.0], 46), cm([1.35, 1.23, 1.8], [-0.6, 0.95, -1.0], 46));
  shot(C1, C2, cm([1.35, 1.23, 1.8], [-0.6, 0.95, -1.0], 46), cm([1.3, 1.2, 1.7], [-0.6, 0.93, -1.0], 46));
  shot(C2, C3, cm([0.25, 1.12, -0.28], [0.05, 0.77, -0.55], 45), cm([0.2, 1.02, -0.36], [0.05, 0.77, -0.55], 42));
  shot(C3, C4, cm([-0.05, 0.92, 0.95], [-0.55, 0.66, -0.65], 44), cm([0.0, 0.9, 0.85], [-0.55, 0.64, -0.65], 42));
  shot(C4, C5, cm([1.65, 0.85, 0.95], [0.82, 0.45, -0.18], 44), cm([1.55, 0.8, 0.85], [0.82, 0.45, -0.18], 42));
  shot(C5, C6, cm([-0.6, 0.2, 1.48], [-0.6, 0.2, 0.55], 44), cm([-0.6, 0.19, 1.38], [-0.6, 0.19, 0.55], 43));
  shot(C6, C7, cm([-0.17, 0.035, 1.3], [-0.3, 0.07, 0.95], 54), cm([-0.18, 0.033, 1.25], [-0.3, 0.072, 0.95], 54));
  shot(C7, C7b, cm([0.6, 0.014, 1.35], [0.2, 0.02, 0.5], 56), cm([0.36, 0.011, 0.8], [0.2, 0.018, 0.5], 56));
  shot(C7b, C8, cm([0.33, 0.032, 1.14], [0.52, 0.065, 0.84], 54), cm([0.32, 0.03, 1.1], [0.52, 0.07, 0.84], 54));
  shot(C8, C10, cm([0, 1, 0], [0, 0, 0], 40), cm([0, 1, 0], [0, 0, 0], 38));
  shot(C10, C11, cm([0.335, 0.016, 0.64], [0.3, 0.008, 0.6], 40), cm([0.33, 0.014, 0.63], [0.3, 0.006, 0.6], 40));
  shot(C11, END + 0.004, cm([0.33, 0.012, 0.67], [-0.2, 0.5, -1.2], 60), cm([0.34, 0.03, 0.72], [-0.2, 0.55, -1.2], 62));
  stp('trk', [[0, 0], [C8, 1], [C11, 0]]);
  add('poff', [0, [1.0, 0.6, 1.8, 0.6, 40]], [C8, [1.0, 0.6, 1.8, 0.6, 40]], [C9, [1.3, 0.6, 2.0, 0.62, 40]], [C10, [0.3, 0.55, 2.2, 0.6, 40], 's'], [END, [0.3, 0.55, 2.2, 0.6, 40]]);
  stp('ppos', [[0, [-0.85, 0, -1.2, 0.4]], [C2, [-0.62, 0, -0.65, 1.2]], [C4, [0.73, 0, 0.05, 2.64]], [C5, [-0.45, 0, 0.55, -1.5708]], [C6, [-0.25, 0, 0.94, -1.1]], [C7, [0.2, 0, 0.44, 0.4]], [C7b, [0.42, 0.008, 0.98, 0.9]], [C8, [0.3, 0, 0.4, 0.6]]]);
  add('climb', [0, 0], [C4 + 0.2, 0], [C4 + 1.4, 1, 's'], [C5 - 0.001, 1, 'l'], [C5, 0, 'l'], [END, 0]);
  add('plook', [0, 0.05], [C2, 0.25], [C3, 0.05], [C5, -0.25], [C6, -0.35], [C7, 0.0], [END, 0.0]);
  add('catlook', [0, 0.2], [C5, 0.0], [C6, 0.2], [END, 0.2]);
  add('inner', [0, 0], [s(11) - 0.2, 0], [s(11) + 0.4, 1], [C10, 1], [C10 + 0.4, 0], [END, 0]);
  add('spark', [0, 0], [wd(12, 'gone') - 0.3, 0], [wd(12, 'gone'), 1], [wd(12, 'gone') + 0.8, 0], [END, 0]);
  add('motes', [0, 0], [C7, 0], [C7 + 0.4, 1], [END, 1]);
  add('hand', [0, 0.25], [END, 0.25]);
'''

TL = HK + r'''
  const C2 = s(3) - 0.06, C3 = s(4) - 0.1, C4 = s(5) - 0.08, C5 = s(6) - 0.1, C6 = s(7) - 0.06, C7 = s(8) - 0.08, C7b = wd(8, 'shoe') - 0.1, C8 = s(9) - 0.08, C9 = s(10) - 0.08, C10 = s(12) - 0.1, C11 = s(13) - 0.1;
  const hv = document.getElementById('hv'), pr = { p: 0 }, ease = x => x * x * (3 - 2 * x);
  const hAt = tt => { for (let i = 1; i < H.length; i++) if (tt <= H[i][0]) { const a = H[i - 1], b = H[i], k = (tt - a[0]) / Math.max(1e-6, b[0] - a[0]); return a[1] + (b[1] - a[1]) * ease(Math.max(0, Math.min(1, k))); } return H[H.length - 1][1]; };
  tl.to(pr, { p: 1, duration: END, ease: 'none', onUpdate() { const cmv = hAt(pr.p * END) * 100; hv.textContent = cmv >= 10 ? Math.round(cmv) : cmv.toFixed(1); } }, 0);
  tl.fromTo('#scifi', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.3); tl.to('#scifi', { opacity: 0, duration: 0.3 }, C2 - 0.3);
  tl.to('#hgt', { opacity: 0, duration: 0.3 }, s(12) + 1.4);
  dip(C2, 0.12, 0.02); whip(C3, 1); flash(C3, 0.08); dip(C4, 0.12, 0.02); whip(C5, -1); dip(C6, 0.15, 0.03); zoomin(C7, 1.25, 0.18); flash(C7b, 0.1); dip(C8, 0.15, 0.03); flash(C9, 0.08); dip(C10, 0.2, 0.04); dip(C11, 0.3, 0.05);
  ['l_mus', 'l_bone', 'l_org'].forEach((k, i) => { tl.fromTo(`[data-anchor="${k}"]`, { opacity: 0 }, { opacity: 1, duration: 0.25 }, wd(11, ['muscles', 'bones', 'organs'][i]) - 0.05); tl.to(`[data-anchor="${k}"]`, { opacity: 0, duration: 0.25 }, C10 - 0.3); });
  tl.to('#dip', { opacity: 1, duration: 0.8 }, END - 0.85);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/doc/08_shrink/audio/words.json'))['words']
    def wd(line, w, n=1):
        k = 0
        for x in W:
            if x['line'] == line and x['w'].lower().startswith(w.lower()):
                k += 1
                if k == n: return x['start']
        raise KeyError(w)
    s = lambda i: c['L%d' % i]
    C2, C3, C4, C5, C6, C7, C7b, C8, C9, C10, C11 = s(3) - 0.06, s(4) - 0.1, s(5) - 0.08, s(6) - 0.1, s(7) - 0.06, s(8) - 0.08, wd(8, 'shoe') - 0.1, s(9) - 0.08, s(10) - 0.08, s(12) - 0.1, s(13) - 0.1
    E = [dict(kind='tick', t=1.0 + k, gain=0.05) for k in range(40)]
    E += [dict(kind='scaledown', t=3.0, gain=0.08), dict(kind='scaledown', t=wd(3, 'ten', 2) - 0.3, gain=0.1), dict(kind='scaledown', t=wd(4, 'hundred') - 0.5, gain=0.14), dict(kind='scaledown', t=wd(6, 'thirty') - 0.5, gain=0.14), dict(kind='scaledown', t=wd(7, 'glass') - 0.5, gain=0.12)]
    E += [dict(kind='swish', t=C3 - 0.15, gain=0.12), dict(kind='cloth', t=C4 + 0.4, gain=0.14), dict(kind='creak', t=C4 + 1.2, dur=0.8, gain=0.1), dict(kind='swish', t=C5 - 0.15, gain=0.12)]
    E += [dict(kind='growl', t=C5 + 1.6, gain=0.06), dict(kind='rumble', t=C6, dur=3.0, gain=0.06), dict(kind='drip', t=C6 + 1.0, gain=0.1), dict(kind='whoosh', t=C7 - 0.2, dur=0.5, gain=0.12), dict(kind='rumble', t=C7, dur=C8 - C7, gain=0.08)]
    E += [dict(kind='heartbeat', t=C9 + 0.3 + 0.9 * k, gain=0.16) for k in range(8)] + [dict(kind='scanbeep', t=wd(11, 'muscles'), gain=0.06), dict(kind='scanbeep', t=wd(11, 'bones'), gain=0.06), dict(kind='scanbeep', t=wd(11, 'organs'), gain=0.06)]
    E += [dict(kind='powerdown', t=wd(12, 'gone') - 0.6, dur=0.8, gain=0.12), dict(kind='chime', t=wd(12, 'gone'), gain=0.08), dict(kind='hum', t=C11, dur=c['end'] - C11, gain=0.04)]
    return E

SPEC = dict(
    slug='s2-doc8', title='What If You Shrunk 1 cm Every Second?', scene='scene.js', template='template_doc.html',
    hot=['shrunk', 'centimeter', 'second', 'notice', 'ten', 'phone', 'bigger', 'minute', 'hundred', 'twenty', 'child', 'chair', 'climb', 'thirty', 'cat', 'glass', 'taller', 'floor', 'landscape', 'shoe', 'building', 'crazy', 'muscles', 'bones', 'organs', 'gone', 'survive'],
    keys=KEYS, css=CSS, html=HTML, tl=TL, events=events, you='', nname='',
    music=dict(gen='docambient', bpm=70, seed=908, lufs=-29.0, dips=[], fx=0.9),
)
