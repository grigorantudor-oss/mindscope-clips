# Documentary Short 03: "Why Christmas Dinner Makes You Sleepy (It's Not the Turkey)" (Ava, ~44.5 s). Storyboard order kept:
# 1 Christmas table -> 2 eating, plate close-up -> 3 into the body, stomach fills -> 4 stomach expands -> 5 digestion, food moves
# -> 6 nutrients in the blood -> 7 brain: tryptophan, serotonin, melatonin -> 8 yawning at the table -> 9 couch, TV -> 10 asleep by the plate.
CSS = '''
#bgw{background:radial-gradient(ellipse 90% 60% at 50% 35%,#2a180c 0%,#120a06 55%,#050302 100%)}
.lb{position:absolute;font:700 34px Rubik,sans-serif;letter-spacing:4px;color:#fff;opacity:0;white-space:nowrap;text-shadow:0 2px 12px rgba(0,0,0,.9);transform:translate(-9px,-50%)}
.lb::before{content:'';display:inline-block;width:14px;height:14px;border-radius:50%;background:#ffb347;box-shadow:0 0 14px #ffb347;margin-right:14px;vertical-align:middle;position:relative;top:-3px}
.lb.c{transform:translate(-50%,-50%);font-size:52px;letter-spacing:6px}
.lb.c::before{display:none}
'''
HTML = ('<div class="lb" data-anchor="l_trpD">TRYPTOPHAN</div>'
        '<div class="lb c" id="m1" data-anchor="mol">TRYPTOPHAN</div><div class="lb c" id="m2" data-anchor="mol">SEROTONIN</div><div class="lb c" id="m3" data-anchor="mol">MELATONIN</div>')

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, ez = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, ez]);
  const cm = (p, l, f) => p.concat(l, [f]);
  const B = (x, y, z) => [60 + x, y, z], Dd = (x, y, z) => [180 + x, y, z], E = (x, y, z) => [240 + x, y, z];
  const stp = (k, pts) => { const a = [[0, pts[0][1]]]; for (let i = 1; i < pts.length; i++) { a.push([pts[i][0] - 0.001, pts[i - 1][1], 'l'], [pts[i][0], pts[i][1], 'l']); } a.push([END, pts[pts.length - 1][1]]); add(k, ...a); };
  const H1 = 1.75, C1 = s(2) - 0.08, C2 = s(3) - 0.1, D1 = wd(3, 'digestive') - 0.1, DV = 8.25, C3 = s(4) - 0.1, C4 = wd(4, 'releasing') - 0.1, C5 = s(5) - 0.1, C6 = wd(5, 'blood') - 0.1, C7 = s(6) - 0.1;
  const TR = wd(6, 'tryptophan'), C8 = TR - 0.3, C9 = s(7) - 0.1, SER = wd(7, 'serotonin'), MEL = wd(7, 'melatonin'), M2 = wd(7, 'chemicals') - 0.1, C10 = s(8) - 0.1, W2 = wd(8, 'warm') - 0.1, C11 = s(9) - 0.08, C12 = s(10) - 0.1, C13 = s(11) - 0.1;
  shot(0, H1, cm([0.5, 1.02, 0.42], [0.0, 0.88, -0.08], 32), cm([0.4, 0.98, 0.32], [0.0, 0.88, -0.07], 30));                  // S1 hook: glazed turkey macro
  shot(H1, C1, cm([0.0, 1.2, -0.95], [0, 1.08, 0.7], 36), cm([0.0, 1.18, -0.8], [0, 1.1, 0.7], 34));                              // S1b the diner nodding off
  shot(C1, C2, cm([-0.62, 1.12, 0.45], [0, 0.88, -0.06], 36), cm([0.5, 1.08, 0.52], [0, 0.9, -0.06], 34));                          // S2 orbit the turkey
  shot(C2, D1, cm([0.2, 1.05, -0.08], [0.02, 0.98, 0.5], 40), cm([0.18, 1.06, -0.02], [0.02, 1.0, 0.5], 38));                           // S3 plate, fork
  shot(D1, DV, cm([0.9, 0.86, 1.05], [0, 0.72, 0.82], 36), cm([0.35, 0.76, 0.88], [0, 0.72, 0.82], 30), 'i');                       // S4a into the belly
  shot(DV, C3, cm(B(1.2, 11.6, 9.0), B(1.0, 11.3, 0.4), 40), cm(B(1.1, 11.4, 5.4), B(1.0, 11.3, 0.4), 38), 'o');                   // S4b the stomach
  shot(C3, C4, cm(B(4.0, 12.3, 5.0), B(0.9, 11.4, 0.4), 36), cm(B(3.5, 12.0, 4.3), B(0.9, 11.4, 0.4), 34));                        // S5 stomach expands
  shot(C4, C5, cm(B(3.6, 12.6, 6.5), B(0.4, 12.8, 0.0), 40), cm(B(3.0, 17.4, 7.4), B(0.0, 17.9, 0.1), 42));                         // S6 signals up to the brain
  shot(C5, C6, cm(B(2.6, 9.4, 5.2), B(0.0, 9.4, 0.5), 40), cm(B(2.0, 9.5, 4.2), B(0.0, 9.45, 0.5), 38));                            // S7 intestines
  shot(C6, C8, cm([120, 0, 0], [130, 0, 0], 70), cm([120, 0, 0], [130, 0, 0], 70));                                                 // S8-S9 blood vessel fly-through
  shot(C8, C9, cm(Dd(5.2, 1.4, 6.4), Dd(0, -0.4, 0), 40), cm(Dd(4.4, 1.2, 5.6), Dd(0, -0.3, 0), 38));                              // S10 tryptophan into the brain
  shot(C9, M2, cm(E(0, 0.2, 10), E(0, 0, 0), 42), cm(E(0.4, 0.1, 8.8), E(0, 0, 0), 40));                                          // S11 molecules
  shot(M2, C10, cm(Dd(4.5, 1.2, 6.5), Dd(0, 0.2, -0.2), 38), cm(Dd(3.6, 0.9, 5.6), Dd(0, 0.2, -0.2), 36));                         // S12 brain at night
  shot(C10, W2, cm([0.52, 1.03, 0.76], [0.28, 0.93, 0.32], 32), cm([0.48, 1.01, 0.68], [0.28, 0.93, 0.32], 30));                      // S13 wine
  shot(W2, C11, cm([0.95, 1.38, 2.2], [0.12, 0.98, 0.2], 44), cm([0.85, 1.34, 1.95], [0.12, 0.98, 0.2], 42));                           // S14 warm room, hours pass
  shot(C11, C12, cm([0, 1, 0], [0, 1, 1], 26), cm([0, 1, 0], [0, 1, 1], 24));
  add('eoff', [0, [0.0, 0.01, 0.5]], [C11, [0.0, 0.01, 0.5]], [C12, [0.0, 0.0, 0.38]], [END, [0.0, 0.0, 0.38]]);                                                      // S15 eyes fighting (tracked)
  shot(C12, C13, cm([3.05, 1.12, -0.45], [3.1, 0.8, 1.65], 42), cm([3.1, 1.08, -0.25], [3.1, 0.8, 1.65], 40));                      // S16 couch, TV glow
  shot(C13, END + 0.004, cm([3.75, 1.0, 0.55], [3.32, 0.74, 1.55], 46), cm([3.45, 1.38, -0.65], [3.2, 0.82, 1.5], 50));             // S17 asleep by the plate, pull back
  stp('set', [[0, 0], [DV, 1], [C6, 2], [C8, 3], [C9, 4], [M2, 3], [C10, 0]]);
  stp('trk', [[0, 0], [C6, 1], [C8, 0], [C11, 2], [C12, 0]]);
  stp('pmode', [[0, 0], [C12, 1]]);
  add('hand', [0, 0.4], [END, 0.4]);
  add('fork', [0, 0], [C2 + 0.1, 0], [C2 + 0.8, 1, 's'], [C2 + 1.05, 1], [D1, 0.25, 's'], [END, 0]);
  stp('bite', [[0, 1], [C2 + 0.9, 0]]);
  add('nod', [0, 0], [H1, 0], [H1 + 0.6, 1, 's'], [C1, 0.4], [C2, 0], [END, 0]);
  add('lid', [0, 0.22], [H1, 0.22], [H1 + 0.6, 0.6, 's'], [C1 - 0.2, 0.25], [W2, 0.3], [C11 - 0.1, 0.62], [C11 + 0.5, 0.85, 's'], [C11 + 0.8, 0.3, 'o'], [C11 + 1.5, 0.9, 's'], [C11 + 1.8, 0.42, 'o'], [C11 + 2.4, 0.95, 's'], [C12 - 0.2, 1, 's'], [END, 1]);
  add('slump', [0, 0], [W2, 0], [C11 - 0.1, 1, 's'], [END, 1]);
  add('clk', [0, 0], [W2 + 0.2, 0], [C11 - 0.1, 3, 's'], [END, 3]);
  add('fill', [0, 0.15], [C3 - 0.1, 0.15], [wd(4, 'expands') + 0.5, 1, 'o'], [END, 1]);
  add('bol', [0, -0.3], [DV + 0.1, -0.3], [C3 + 0.6, 1.15, 'l'], [END, 1.15]);
  add('sig', [0, -1], [C4, -0.02, 'l'], [wd(4, 'full') + 0.05, 1.45, 'l'], [END, 1.45]);
  add('bglow', [0, 0], [wd(4, 'full') - 0.2, 0], [wd(4, 'full') + 0.2, 1, 'o'], [C5, 0.4], [END, 0.4]);
  add('nut', [0, 0], [C5, 0], [C5 + 0.8, 1], [END, 1]);
  add('vs', [0, 0.02], [C6, 0.02], [C8, 0.56, 'l'], [END, 0.56]);
  add('trp', [0, 0], [wd(6, 'carbohydrates'), 0], [TR - 0.6, 1], [END, 1]);
  add('trpin', [0, 0], [C8, 1], [END, 1]);
  add('mstate', [0, 0], [SER - 0.2, 0], [SER + 0.25, 1, 's'], [MEL - 0.2, 1], [MEL + 0.25, 2, 's'], [END, 2]);
  add('bop', [0, 1], [M2, 1], [M2 + 1.0, 0.35, 's'], [END, 0.35]);
  add('mel', [0, 0], [M2 + 0.3, 0], [wd(7, 'sleep') + 0.2, 1, 'o'], [END, 1]);
  add('sleepk', [0, 0], [M2 + 0.6, 0], [wd(7, 'sleep'), 1], [END, 1]);
  add('act', [0, 1], [M2, 1], [C10 - 0.2, 0.35], [END, 0.35]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const H1 = 1.75, C1 = s(2) - 0.08, C2 = s(3) - 0.1, D1 = wd(3, 'digestive') - 0.1, DV = 8.25, C3 = s(4) - 0.1, C4 = wd(4, 'releasing') - 0.1, C5 = s(5) - 0.1, C6 = wd(5, 'blood') - 0.1;
  const TR = wd(6, 'tryptophan'), C8 = TR - 0.3, C9 = s(7) - 0.1, SER = wd(7, 'serotonin'), MEL = wd(7, 'melatonin'), M2 = wd(7, 'chemicals') - 0.1, C10 = s(8) - 0.1, W2 = wd(8, 'warm') - 0.1, C11 = s(9) - 0.08, C12 = s(10) - 0.1, C13 = s(11) - 0.1;
  flash(H1, 0.1); whip(C1, 1); punch(wd(2, 'turkey'), 1.06); flash(C2, 0.1); zoomin(DV, 1.35, 0.2); flash(C3, 0.08); streak(C4); dip(C5, 0.15, 0.03);
  zoomin(C6, 1.3, 0.18); flash(C8, 0.12); dip(C9, 0.15, 0.03); flash(SER, 0.2); flash(MEL, 0.2); dip(M2, 0.15, 0.03); dip(C10, 0.2, 0.04); whip(W2, -1); flash(C11, 0.08); dip(C12, 0.25, 0.05); dip(C13, 0.15, 0.03);
  tl.fromTo('[data-anchor="l_trpD"]', { opacity: 0 }, { opacity: 1, duration: 0.25 }, TR - 0.1); tl.to('[data-anchor="l_trpD"]', { opacity: 0, duration: 0.2 }, C9 - 0.2);
  tl.fromTo('#m1', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3 }, C9 + 0.2); tl.to('#m1', { opacity: 0, duration: 0.15 }, SER - 0.15);
  tl.fromTo('#m2', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3 }, SER + 0.15); tl.to('#m2', { opacity: 0, duration: 0.15 }, MEL - 0.15);
  tl.fromTo('#m3', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3 }, MEL + 0.15); tl.to('#m3', { opacity: 0, duration: 0.2 }, M2 - 0.2);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/doc/03_christmas/audio/words.json'))['words']
    def wd(line, w):
        for x in W:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    C1, C2, D1, DV, C3, C4, C5, C6 = c['L2'] - 0.08, c['L3'] - 0.1, wd(3, 'digestive') - 0.1, 8.25, c['L4'] - 0.1, wd(4, 'releasing') - 0.1, c['L5'] - 0.1, wd(5, 'blood') - 0.1
    TR = wd(6, 'tryptophan'); C8, C9, SER, MEL, M2 = TR - 0.3, c['L7'] - 0.1, wd(7, 'serotonin'), wd(7, 'melatonin'), wd(7, 'chemicals') - 0.1
    C10, W2, C11, C12, C13 = c['L8'] - 0.1, wd(8, 'warm') - 0.1, c['L9'] - 0.08, c['L10'] - 0.1, c['L11'] - 0.1
    E = [dict(kind='crackle', t=0, dur=DV, gain=0.07), dict(kind='crowd', t=0, dur=DV, gain=0.035), dict(kind='chime', t=0.05, gain=0.08), dict(kind='whoosh', t=C1 - 0.2, dur=0.4, gain=0.1)]
    E += [dict(kind='clink', t=C2 + 0.15, gain=0.12), dict(kind='crunch', t=C2 + 0.95, gain=0.12), dict(kind='gulp', t=D1 - 0.2, gain=0.14)]
    E += [dict(kind='whoosh', t=DV - 0.25, dur=0.5, gain=0.16), dict(kind='underwater', t=DV, dur=C6 - DV, gain=0.06), dict(kind='gulp', t=DV + 0.6, gain=0.16), dict(kind='stretch', t=wd(4, 'expands'), dur=0.9, gain=0.14)]
    E += [dict(kind='riser', t=C4, dur=1.6, gain=0.1)] + [dict(kind='tick', t=C4 + 0.2 + k * 0.28, gain=0.06, f=1800 + 200 * k) for k in range(6)] + [dict(kind='chime', t=wd(4, 'full'), gain=0.1)]
    E += [dict(kind='slosh', t=C5 + 0.3, gain=0.12), dict(kind='bubble', t=C5 + 1.1, gain=0.1), dict(kind='heartbeat', t=C6 + 0.1, gain=0.16), dict(kind='heartbeat', t=C6 + 1.0, gain=0.16), dict(kind='whoosh', t=C6 - 0.2, dur=2.0, gain=0.08)]
    E += [dict(kind='heartbeat', t=C6 + 1.9 + k * 0.9, gain=0.14) for k in range(5)] + [dict(kind='scanbeep', t=TR - 0.55, gain=0.08)]
    E += [dict(kind='whoosh', t=C8 - 0.2, dur=0.4, gain=0.12), dict(kind='hum', t=C8, dur=C10 - C8, gain=0.04), dict(kind='ding', t=SER, gain=0.1), dict(kind='ding', t=MEL, gain=0.1)]
    E += [dict(kind='powerdown', t=M2 + 0.5, dur=2.0, gain=0.08), dict(kind='chimeclock', t=wd(7, 'sleep'), gain=0.08)]
    E += [dict(kind='crackle', t=C10, dur=c['end'] - C10, gain=0.07), dict(kind='pour', t=C10 + 0.05, dur=0.6, gain=0.08), dict(kind='clink', t=C10 + 0.7, gain=0.1)]
    E += [dict(kind='tick', t=W2 + 0.3 + k * 0.22, gain=0.07) for k in range(8)] + [dict(kind='inhale', t=C11 + 0.3, dur=1.2, gain=0.12)]
    E += [dict(kind='snore', t=C12 + 0.5, gain=0.12), dict(kind='snore', t=C12 + 2.1, gain=0.12), dict(kind='snore', t=C13 + 0.9, gain=0.1), dict(kind='chime', t=c['end'] - 1.6, gain=0.06)]
    return E

SPEC = dict(
    slug='s2-doc3', title="Why Christmas Dinner Makes You Sleepy (It's Not the Turkey)", scene='scene.js', template='template_doc.html',
    hot=['sleepy', 'christmas', 'dinner', 'turkey', 'huge', 'meal', 'digestive', 'stomach', 'expands', 'brain', 'full', 'blood', 'sugar', 'carbohydrates', 'tryptophan', 'serotonin', 'melatonin', 'sleep', 'alcohol', 'warm', 'sitting', 'eyes', 'asleep', 'couch', 'feast'],
    keys=KEYS, css=CSS, html=HTML, tl=TL, events=events, you='', nname='',
    music=dict(gen='docambient', bpm=66, seed=903, lufs=-30.0, dips=[], fx=0.9),
)
