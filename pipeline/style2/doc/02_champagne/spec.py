# Documentary Short 02: "A Champagne Cork Hits Your Eye at 50 mph" (Ava, ~40.5 s). Storyboard order kept:
# 1 bottle aimed at you, cork under pressure -> 2 pop (real time), camera follows -> 3 slow-motion replay, spinning cork (bullet cam)
# -> 4 giant eye, cork approaching -> 5 impact (no gore) -> 6 eyeball deforms (replay) -> 7 eye cut in half: cornea, lens, retina
# -> 8 bleeding, retinal tear, rupture (stylised) -> 9 blurred POV -> 10 covering the eye -> 9b vision fades -> 11 safe opening, pointed away.
CSS = '''
#bgw{background:radial-gradient(ellipse 90% 60% at 50% 35%,#2a180c 0%,#120a06 55%,#050302 100%)}
#curtain{position:absolute;left:0;top:-1920px;width:1080px;height:1920px;background:linear-gradient(180deg,#000 0%,#000 80%,rgba(0,0,0,0) 100%);opacity:.94}
#redv{position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse 72% 62% at 50% 45%,rgba(80,0,0,0) 38%,rgba(95,0,0,.5) 78%,rgba(30,0,0,.92) 100%)}
#flo{position:absolute;inset:0;opacity:0}
#flo i{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(55,0,0,.8) 0%,rgba(40,0,0,.45) 42%,rgba(0,0,0,0) 70%);filter:blur(5px)}
.lb{position:absolute;font:700 34px Rubik,sans-serif;letter-spacing:4px;color:#fff;opacity:0;white-space:nowrap;text-shadow:0 2px 12px rgba(0,0,0,.9);transform:translate(-9px,-50%)}
.lb::before{content:'';display:inline-block;width:14px;height:14px;border-radius:50%;background:#ffb347;box-shadow:0 0 14px #ffb347;margin-right:14px;vertical-align:middle;position:relative;top:-3px}
.lb.r{transform:translate(calc(-100% + 9px),-50%)}
.lb.r::before{display:none}
.lb.r::after{content:'';display:inline-block;width:14px;height:14px;border-radius:50%;background:#ffb347;box-shadow:0 0 14px #ffb347;margin-left:14px;vertical-align:middle;position:relative;top:-3px}
'''
HTML = ('<div id="redv"></div><div id="flo">' + ''.join(f'<i style="left:{x}px;top:{y}px;width:{s}px;height:{s}px"></i>' for x, y, s in
        [(180, 520, 90), (640, 380, 54), (820, 760, 120), (300, 980, 70), (560, 640, 36), (120, 300, 44), (720, 1080, 80)]) + '</div><div id="curtain"></div>'
        '<div class="lb" data-anchor="l_cornea">CORNEA</div><div class="lb" data-anchor="l_lens">LENS</div>'
        '<div class="lb r" data-anchor="l_retina">RETINA</div><div class="lb" data-anchor="l_nerve">OPTIC NERVE</div>')

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, ez = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, ez]);
  const cm = (p, l, f) => p.concat(l, [f]);
  const M = (x, y, z) => [60 + x, y, z], N = (x, y, z) => [120 + x, y, z];
  const stp = (k, pts) => { const a = [[0, pts[0][1]]]; for (let i = 1; i < pts.length; i++) { a.push([pts[i][0] - 0.001, pts[i - 1][1], 'l'], [pts[i][0], pts[i][1], 'l']); } a.push([END, pts[pts.length - 1][1]]); add(k, ...a); };
  const F = wd(1, 'fifty') - 0.05, POP = wd(3, 'pops'), STR = wd(5, 'strikes'), BLD = wd(7, 'bleeding'), RET = wd(7, 'retina'), RUP = wd(7, 'rupture'), P2 = STR - 0.75;
  const C1 = s(2) - 0.08, C2 = s(3) - 0.1, C3 = s(4) - 0.08, C4 = s(5) - 0.08, C5 = s(6) - 0.1, C6 = s(7) - 0.08, C7 = wd(7, 'damage') - 0.1, C8 = s(8) - 0.1, C9 = s(9) - 0.08, C10 = s(10) - 0.08, C11 = s(11) - 0.1, C12 = s(12) - 0.1;
  shot(0, F, cm([0, 1.2, 0.5], [0, 1.2, 0], 30), cm([0, 1.2, 0.5], [0, 1.2, 0], 28));                                            // S1 barrel cam: the cork aimed at you
  shot(F, C1, cm([0.03, 1.26, 0.34], [-0.005, 1.2, 0.13], 26), cm([0.02, 1.245, 0.29], [-0.005, 1.2, 0.13], 24));                  // S1b macro: cage, cork pushing
  shot(C1, C2, cm([0, 1.2, 0.5], [0, 1.2, 0], 26), cm([0, 1.2, 0.5], [0, 1.2, 0], 23));                         // S2 over the friend's shoulder
  shot(C2, C3, cm([0.14, 1.31, 1.1], [-0.06, 1.2, 0.1], 38), cm([0.12, 1.29, 0.98], [-0.04, 1.2, 0.1], 36));                        // S3 the pop
  shot(C3, C4, cm([0, 1.2, 0.5], [0, 1.2, 0], 36), cm([0, 1.2, 0.5], [0, 1.2, 0], 36));                                            // S4 bullet cam (slow motion)
  shot(C4, P2, cm(M(4.6, 1.4, 11.5), M(0, 0.1, 1.6), 30), cm(M(3.8, 1.1, 9.8), M(0, 0.1, 1.9), 27));                               // S5a the eye, front 3/4
  shot(P2, STR, cm(M(15.0, 0.3, 3.8), M(0, 0, 3.8), 45), cm(M(14.2, 0.3, 3.7), M(0, 0, 3.7), 43), 'l');                          // S5b eye in profile (rolled), cork drops in                              // S5 giant eye, cork coming
  shot(STR, C5, cm(M(14.2, 0.3, 3.7), M(0, 0, 3.7), 43), cm(M(12.0, 0.3, 3.3), M(0, 0, 3.3), 39), 'o');
  shot(C5, C6, cm(M(10.5, 0.4, 3.6), M(0, 0, 3.2), 36), cm(M(9.6, 0.4, 3.4), M(0, 0, 3.1), 33));                                  // S6 profile replay, slow: the dent                                   // S6 side replay: the dent
  shot(C6, C7, cm(N(11.0, 0.2, 3.6), N(-0.4, -1.0, 0), 50), cm(N(10.2, 0.3, 3.0), N(-0.4, -0.9, 0), 49));                            // S7 cut-away eye with labels
  shot(C7, C8, cm(N(7.2, -1.0, 1.4), N(-1.0, -1.5, 0.5), 50), cm(N(6.4, -1.1, 1.2), N(-1.0, -1.6, 0.5), 48));                    // S8 retina tear, rupture
  shot(C8, C9, cm([0, 1.2, 0.5], [0, 1.2, 0], 50), cm([0, 1.2, 0.5], [0, 1.2, 0], 50));                                            // S9 POV
  shot(C9, C10, cm([0, 1.2, 0.5], [0, 1.2, 0], 34), cm([0, 1.2, 0.5], [0, 1.2, 0], 31));                        // S10 covering the eye
  shot(C10, C11, cm([0, 1.2, 0.5], [0, 1.2, 0], 52), cm([0, 1.2, 0.5], [0, 1.2, 0], 56));                                          // S11 POV, vision fades
  shot(C11, C12, cm([0, 1.2, 0.5], [0, 1.2, 0], 36), cm([0, 1.2, 0.5], [0, 1.2, 0], 33));                   // S12 the safe way
  shot(C12, END + 0.004, cm([0.9, 1.6, 2.4], [-0.3, 1.2, 0.0], 40), cm([1.4, 2.2, 3.2], [-0.3, 1.1, -0.1], 42));            // S13 wide, crane out
  stp('set', [[0, 0], [C4, 1], [C6, 2], [C8, 0]]);
  stp('trk', [[0, 3], [F, 0], [C1, 4], [C2, 0], [C3, 1], [C4, 0], [C8, 2], [C9, 5], [C10, 2], [C11, 6], [C12, 0]]);
  add('voff', [0, [-0.45, -0.2, 1.55]], [C9, [-0.45, -0.2, 1.55]], [C10, [-0.4, -0.18, 1.3]], [END, [-0.4, -0.18, 1.3]]);
  stp('roll', [[0, 0], [P2, 1.5708], [C6, 0]]);
  add('boff', [0, [0.62, 0.17, 0.72]], [C11, [0.62, 0.17, 0.72]], [C12, [0.52, 0.13, 0.6]], [END, [0.52, 0.13, 0.6]]);
  stp('vv', [[0, 1], [C8, 0], [C9, 1], [C10, 0], [C11, 1]]);
  stp('bsafe', [[0, 0], [C11, 1]]); stp('towelk', [[0, 0], [C11, 1]]); stp('popped', [[0, 0], [POP, 1], [C11, 0]]);
  add('hand', [0, 0.45], [END, 0.45]);
  add('bd', [0, 0.42], [F, 0.3, 's']);
  add('bulge', [0, 0.3], [POP - 0.05, 1, 'i'], [POP, 1], [POP + 0.01, 0, 'l'], [END, 0]);
  add('fly', [0, 0], [POP, 0, 'l'], [POP + 0.3, 0.5, 'o'], [C3 - 0.001, 0.5, 'l'], [C3, 0.06, 'l'], [C4, 0.6, 'l'], [C4 + 0.001, 1, 'l'], [END, 1]);
  add('orb', [0, -0.6], [C3, -0.6], [C4, 0.9, 'l'], [END, 0.9]);
  add('cover', [0, 0], [C9 + 0.1, 0], [C9 + 0.75, 1, 's'], [C11 - 0.001, 1, 'l'], [C11, 0, 'l'], [END, 0]);
  add('povt', [0, [-0.3, 1.32, 0.06]], [C8, [-0.3, 1.32, 0.06]], [C9, [-0.36, 1.26, 0.02]], [C10, [-0.4, 1.22, -0.2]], [C11, [-0.3, 1.0, -0.7]], [END, [-0.3, 1.0, -0.7]]);
  add('bspin', [0, 0], [C11 + 0.8, 0], [C12 + 0.6, 2.2, 's'], [END, 2.4]);
  add('mistk', [0, 0], [C12 + 0.3, 0], [C12 + 0.8, 1], [END, 0.6]);
  add('ap', [0, 0], [P2, 0, 'l'], [STR, 1, 'l'], [C5 - 0.001, 1, 'l'], [C5, 0.86, 'l'], [C5 + 0.9, 1, 'l'], [END, 1]);
  add('reb', [0, 0], [STR, 0, 'l'], [STR + 1.3, 1, 'o'], [C5 - 0.001, 1, 'l'], [C5, 0, 'l'], [C5 + 0.9, 0, 'l'], [C6, 0.55, 'o'], [END, 0.55]);
  add('dent', [0, 0], [STR - 0.005, 0, 'l'], [STR + 0.06, 1, 'o'], [STR + 0.55, 0.15, 'e'], [C5, 0.05], [C5 + 0.9, 0, 'l'], [C5 + 1.5, 1, 'o'], [C6 - 0.1, 0.25, 's'], [END, 0.2]);
  add('squash', [0, 0], [STR - 0.005, 0, 'l'], [STR + 0.06, 1, 'o'], [STR + 0.25, -0.5, 's'], [STR + 0.45, 0.3, 's'], [STR + 0.65, -0.12, 's'], [STR + 0.85, 0, 's'], [C5 + 0.9, 0, 'l'], [C5 + 1.3, 0.9, 'o'], [C5 + 1.7, -0.45, 's'], [C5 + 2.1, 0.25, 's'], [C6 - 0.05, 0, 's'], [END, 0]);
  add('shock', [0, 0], [STR, 0, 'l'], [STR + 0.9, 1, 'o'], [C5 + 0.899, 1, 'l'], [C5 + 0.9, 0, 'l'], [C5 + 2.0, 1, 'o'], [END, 1]);
  add('flashb', [0, 0], [STR - 0.01, 0, 'l'], [STR + 0.03, 1, 'l'], [STR + 0.45, 0], [END, 0]);
  add('pupil', [0, 1], [STR, 1], [STR + 0.3, 0.7, 'o'], [C5, 0.75], [C6, 0.8], [END, 0.8]);
  add('erot', [0, -0.25], [C6, -0.25], [C8, 0.2], [END, 0.2]);
  add('bleed', [0, 0], [BLD - 0.1, 0], [BLD + 1.8, 1, 'o'], [END, 1]);
  add('hyph', [0, 0], [BLD + 0.3, 0], [BLD + 2.0, 1, 'o'], [END, 1]);
  add('detach', [0, 0], [RET - 0.1, 0], [RET + 0.9, 1, 'o'], [END, 1]);
  add('crack', [0, 0], [RUP - 0.05, 0], [RUP + 0.45, 1, 'o'], [END, 1]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const F = wd(1, 'fifty') - 0.05, POP = wd(3, 'pops'), STR = wd(5, 'strikes'), COMP = wd(10, 'completely'), DIS = wd(10, 'disappear'), BLU = wd(10, 'blurry'), DST = wd(10, 'distorted');
  const C1 = s(2) - 0.08, C2 = s(3) - 0.1, C3 = s(4) - 0.08, C4 = s(5) - 0.08, C5 = s(6) - 0.1, C6 = s(7) - 0.08, C7 = wd(7, 'damage') - 0.1, C8 = s(8) - 0.1, C9 = s(9) - 0.08, C10 = s(10) - 0.08, C11 = s(11) - 0.1, C12 = s(12) - 0.1;
  whip(STR - 0.75, -1); zoomin(F, 1.15, 0.14); whip(C1, 1); flash(C2, 0.1); flash(POP, 0.3); shake(POP, 10, 0.3); punch(POP, 1.06); dip(C3, 0.12, 0.03); zoomin(C4, 1.3, 0.16);
  flash(STR, 0.3); shake(STR, 22, 0.5); punch(STR, 1.1); dip(C5, 0.12, 0.03); streak(C6); flash(C7, 0.12); dip(C8, 0.2, 0.05);
  // labels on the cut-away eye
  ['l_cornea', 'l_lens', 'l_retina', 'l_nerve'].forEach((k, i) => { tl.fromTo(`[data-anchor="${k}"]`, { opacity: 0 }, { opacity: 1, duration: 0.3 }, C6 + 0.35 + 0.22 * i); tl.to(`[data-anchor="${k}"]`, { opacity: 0, duration: 0.2 }, C7 - 0.2); });
  // POV 1: slight blur, red edges, floaters
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(2.5px)', duration: C9 - C8, ease: 'none' }, C8);
  tl.fromTo('#redv', { opacity: 0 }, { opacity: 0.55, duration: 0.6 }, C8); tl.set('#redv', { opacity: 0 }, C9);
  tl.fromTo('#flo', { opacity: 0, y: 0 }, { opacity: 0.85, y: 60, duration: C9 - C8, ease: 'none' }, C8); tl.set('#flo', { opacity: 0 }, C9);
  tl.set('#w3wrap', { filter: 'blur(0px)' }, C9);
  whip(C9, 1);
  // POV 2: blurry -> distorted -> disappears
  tl.set('#redv', { opacity: 0.6 }, C10); tl.set('#flo', { opacity: 0.9, y: 0 }, C10); tl.to('#flo', { y: 90, duration: C11 - C10, ease: 'none' }, C10);
  tl.fromTo('#w3wrap', { filter: 'blur(3px)' }, { filter: 'blur(14px)', duration: Math.max(0.3, DST - BLU + 0.4), ease: 'power1.in' }, BLU);
  tl.to('#w3wrap', { x: 18, scaleX: 1.04, duration: 0.18, yoyo: true, repeat: 5, ease: 'sine.inOut' }, DST);
  tl.fromTo('#curtain', { y: 0 }, { y: 1500, duration: COMP - DIS + 0.6, ease: 'power2.in' }, DIS);
  tl.to('#dip', { opacity: 1, duration: 0.5 }, COMP + 0.2);
  tl.set('#w3wrap', { filter: 'blur(0px)', x: 0, scaleX: 1 }, C11); tl.set('#curtain', { y: 0 }, C11); tl.set(['#redv', '#flo'], { opacity: 0 }, C11); tl.to('#dip', { opacity: 0, duration: 0.35 }, C11);
  flash(C12, 0.08);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/doc/02_champagne/audio/words.json'))['words']
    def wd(line, w):
        for x in W:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    POP, STR, F = wd(3, 'pops'), wd(5, 'strikes'), wd(1, 'fifty') - 0.05
    C3, C4, C5, C6, C8, C9, C10, C11, C12 = c['L4'] - 0.08, c['L5'] - 0.08, c['L6'] - 0.1, c['L7'] - 0.08, c['L8'] - 0.1, c['L9'] - 0.08, c['L10'] - 0.08, c['L11'] - 0.1, c['L12'] - 0.1
    E = [dict(kind='crowd', t=0, dur=C4, gain=0.07), dict(kind='creak', t=0.25, dur=1.1, gain=0.12), dict(kind='creak', t=1.7, dur=1.0, gain=0.1), dict(kind='creak', t=4.3, dur=1.2, gain=0.12)]
    E += [dict(kind='whoosh', t=F - 0.15, dur=0.3, gain=0.1), dict(kind='whoosh', t=c['L2'] - 0.25, dur=0.45, gain=0.12), dict(kind='heartbeat', t=c['L2'] + 0.4, gain=0.2)]
    E += [dict(kind='cork', t=POP, gain=0.45), dict(kind='subhit', t=POP, gain=0.22), dict(kind='fizz', t=POP + 0.05, dur=1.3, gain=0.18)]
    E += [dict(kind='tapestop', t=C3 - 0.1, gain=0.12), dict(kind='whoosh', t=C3, dur=3.2, gain=0.1), dict(kind='heartbeat', t=C3 + 0.6, gain=0.2), dict(kind='heartbeat', t=C3 + 1.9, gain=0.2)]
    E += [dict(kind='riser', t=STR - 1.4, dur=1.4, gain=0.16), dict(kind='whoosh', t=STR - 0.35, dur=0.4, gain=0.2), dict(kind='subhit', t=STR, gain=0.32), dict(kind='impact', t=STR, gain=0.28), dict(kind='thump', t=STR, gain=0.3), dict(kind='ring', t=STR + 0.1, dur=3.0, gain=0.07)]
    E += [dict(kind='whoosh', t=C5 - 0.2, dur=0.4, gain=0.12), dict(kind='subhit', t=C5 + 0.9, gain=0.2), dict(kind='thump', t=C5 + 0.9, gain=0.18)]
    E += [dict(kind='whoosh', t=C6 - 0.25, dur=0.5, gain=0.14), dict(kind='heartbeat', t=C6 + 0.4, gain=0.2), dict(kind='heartbeat', t=C6 + 1.3, gain=0.2), dict(kind='rumble', t=wd(7, 'bleeding'), dur=2.0, gain=0.1), dict(kind='crack', t=wd(7, 'rupture'), gain=0.18)]
    E += [dict(kind='heartbeat', t=C8 + k * 0.85, gain=0.24) for k in range(3)] + [dict(kind='ring', t=C8, dur=2.0, gain=0.05), dict(kind='crowd', t=C8, dur=C9 - C8, gain=0.025)]
    E += [dict(kind='gasp', t=C9 + 0.15, gain=0.12), dict(kind='cloth', t=C9 + 0.2, gain=0.12)]
    E += [dict(kind='ring', t=C10, dur=3.6, gain=0.06), dict(kind='crowd', t=C10, dur=C11 - C10, gain=0.02), dict(kind='subhit', t=wd(10, 'completely'), gain=0.22)]
    E += [dict(kind='cloth', t=C11 + 0.1, gain=0.14), dict(kind='crowd', t=C11, dur=c['end'] - C11, gain=0.06), dict(kind='creak', t=C11 + 1.2, dur=1.0, gain=0.1), dict(kind='fizz', t=C12 + 0.3, dur=1.0, gain=0.1), dict(kind='clink', t=C12 + 1.1, gain=0.14)]
    return E

SPEC = dict(
    slug='s2-doc2', title='A Champagne Cork Hits Your Eye at 50 mph', scene='scene.js', template='template_doc.html',
    hot=['champagne', 'cork', 'fifty', 'eye', 'pops', 'spinning', 'eyeball', 'delicate', 'bleeding', 'retina', 'rupture', 'terrifying', 'blurry', 'distorted', 'disappear', 'never', 'face', 'permanently', 'vision'],
    keys=KEYS, css=CSS, html=HTML, tl=TL, events=events, you='', nname='',
    music=dict(gen='docambient', bpm=72, seed=902, lufs=-30.0, dips=[], fx=0.9),
)
