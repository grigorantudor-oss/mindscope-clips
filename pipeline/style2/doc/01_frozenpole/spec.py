# Documentary Short 01: "What Happens If You Lick a Frozen Pole?" (Ava, ~36 s). Storyboard order kept:
# 1 tongue nears the frosted pole (macro) -> 2 touch + fast zoom -> 3 moisture on the tongue (macro) -> 4 heat leaves, ice forms
# -> 5 tries to pull back, stuck -> 6 slow-motion pull, stress (no gore) -> 7 tissue block, surface layer lit -> 8 warm water poured
# -> 9 tongue comes free -> 10 cinematic winter wide.
CSS = '''
#bgw{background:radial-gradient(ellipse 90% 60% at 50% 30%,#13243c 0%,#081221 55%,#03060c 100%)}
'''

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i], e = i => c['E' + i];
  const shot = (t0, t1, a, b, ez = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, ez]);
  const CT = [0, 1.43, 0.6];   // contact point (approx.) in the park set
  const M = (x, y, z) => [60 + x, y, z];
  const cm = (p, l, f) => p.concat(l, [f]);
  const TOUCH = wd(3, 'touches'), STUCK = wd(6, 'stuck'), DEL = wd(7, 'delicate'), BLEED = wd(7, 'bleeding'), POUR = wd(9, 'Pouring'), REL = wd(9, 'release');
  const C1 = TOUCH + 0.16, C2 = s(4) - 0.15, C3 = s(5) - 0.05, C4 = wd(5, 'turning') - 0.1, C5 = s(6) - 0.1, C6 = s(7) - 0.1, C7 = DEL - 0.12, C8 = s(8) - 0.08, C9 = s(9) - 0.05, C10 = wd(9, 'frozen'), C11 = s(10) - 0.1, C12 = s(11) - 0.1;
  // ---- shots ----
  shot(0, s(2) - 0.1, cm([0.98, 1.47, 0.44], [0.0, 1.44, 0.6], 24), cm([0.84, 1.46, 0.46], [0.0, 1.44, 0.6], 22), 'o');      // S1 close: tongue nears the frosted pole
  shot(s(2) - 0.1, TOUCH - 0.9, cm([1.75, 1.5, 1.15], [0, 1.25, 0.42], 34), cm([1.55, 1.52, 1.0], [0, 1.3, 0.45], 32));     // S2 glass human, tongue out
  shot(TOUCH - 0.9, C1, cm([0.62, 1.47, 0.5], [0, 1.44, 0.56], 26), cm([0.42, 1.45, 0.55], [0, 1.435, 0.58], 20), 'i');          // S3 close: touch
  shot(C1, C2, cm(M(9, 4.5, 15), M(0, 0.4, 0), 34), cm(M(7.5, 3.2, 12.5), M(0, 0.2, 0), 32), 'o');                          // S4 cut-away: tongue meets steel
  shot(C2, C3, cm(M(3, 0.15, 8.5), M(0, 0.15, 0), 30), cm(M(1.6, 0.1, 6.8), M(-0.5, 0.12, 0), 28));                                // S5 eye level in the gap: wet surface, droplets
  shot(C3, C4, cm(M(-10, 2.5, 13), M(0, -0.3, 0), 34), cm(M(-8.5, 1.6, 11), M(0, -0.4, 0), 32));                                    // S6 heat flows into steel
  shot(C4, C5, cm(M(6, 1.2, 9), M(0, 0.1, 0), 30), cm(M(4.2, 0.7, 7), M(0, 0.1, 0), 26), 'o');                           // S7 ice grows
  shot(C5, C6, cm([1.15, 1.55, 0.32], [0, 1.47, 0.5], 30), cm([1.05, 1.54, 0.36], [0, 1.47, 0.5], 28));                            // S8 stuck
  shot(C6, C7, cm([0.62, 1.5, 0.95], CT, 24), cm([0.58, 1.53, 0.18], CT, 22));                                                   // S9 slow-motion pull
  shot(C7, C8, cm([129, 5.5, 10], [120, -0.6, 0], 30), cm([126.5, 3.6, 8.2], [120, -0.4, 0], 28));                                // S10 tissue block
  shot(C8, C9, cm([1.9, 1.7, 1.45], [0, 1.35, 0.45], 34), cm([1.65, 1.68, 1.3], [0, 1.38, 0.5], 32));                            // S11 the weird part
  shot(C9, C10, cm([0.6, 1.62, 0.72], [0.03, 1.5, 0.57], 28), cm([0.52, 1.6, 0.68], [0.03, 1.49, 0.58], 26));                    // S12 pour (close)
  shot(C10, C11, cm(M(7, 3.5, 15), M(-1.5, 0.6, 0), 34), cm(M(6, 2.6, 13), M(-1, 0.6, 0), 32), 'o');                           // S13 cut-away: warm water, release
  shot(C11, C12, cm([1.6, 1.62, 1.5], [0, 1.38, 0.45], 32), cm([1.4, 1.6, 1.3], [0, 1.4, 0.45], 30));                        // S14 free
  shot(C12, END + 0.004, cm([2.4, 0.7, 3.4], [0, 1.2, 0.2], 36), cm([3.3, 3.5, 4.9], [-1.0, 2.6, -0.6], 42), 's');                // S15 crane up
  add('set', [0, 1], [s(2) - 0.11, 1, 'l'], [s(2) - 0.1, 0, 'l'], [C1 - 0.001, 0, 'l'], [C1, 1, 'l'], [C5 - 0.001, 1, 'l'], [C5, 0, 'l'], [C7 - 0.001, 0, 'l'], [C7, 1, 'l'],
      [C8 - 0.001, 1, 'l'], [C8, 0, 'l'], [C10 - 0.001, 0, 'l'], [C10, 1, 'l'], [C11 - 0.001, 1, 'l'], [C11, 0, 'l'], [END, 0]);
  add('hand', [0, 0.5], [END, 0.5]);
  // ---- park set: body ----
  add('lean', [0, 0.3], [s(2) - 0.1, 0.36, 'o'], [TOUCH - 0.3, 0.37], [TOUCH, 0.42, 'o'], [STUCK - 0.1, 0.42], [STUCK + 0.12, 0.33, 'o'], [STUCK + 0.4, 0.36, 's'], [C6, 0.35], [C7, 0.28, 's'],
      [C8, 0.38], [REL, 0.38], [REL + 0.5, 0.2, 's'], [END, 0.16]);
  add('look', [0, 0.25], [REL, 0.25], [REL + 0.6, 0.05], [END, 0.0]);
  add('stuck', [0, 0], [TOUCH - 0.002, 0, 'l'], [TOUCH, 1, 'l'], [REL - 0.002, 1, 'l'], [REL, 0, 'l'], [END, 0]);
  add('tout', [0, 1], [REL, 1], [REL + 0.5, 0.15, 's'], [END, 0.15]);
  add('red', [0, 0], [STUCK, 0], [C6 + 0.4, 0.55, 's'], [C7, 0.6], [C8, 0.2], [REL, 0.1], [REL + 0.6, 0], [END, 0]);
  add('stime', [0, 0], [C6, C6, 'l'], [C7, C6 + 0.55, 'l'], [END, C6 + 0.55 + (END - C7), 'l']);
  add('breath', [0, 0.8], [TOUCH, 0.3], [STUCK, 1], [C7, 0.6], [END, 0.8]);
  add('cupk', [0, 0], [s(8) + 0.1, 0], [s(8) + 1.1, 1, 's'], [END, 1]);
  add('tilt', [0, 0], [POUR - 0.2, 0], [POUR + 0.4, 1, 's'], [REL + 0.3, 1], [REL + 0.9, 0, 's'], [END, 0]);
  add('pour', [0, 0], [POUR + 0.15, 0], [POUR + 0.45, 1], [REL + 0.3, 1], [REL + 0.7, 0], [END, 0]);
  add('meltspot', [0, 0], [REL, 0], [REL + 0.4, 1], [END, 1]);
  // ---- macro set ----
  add('gap', [0, 1.6], [C1, 1.6], [C1 + 0.5, 0, 'o'], [REL - 0.05, 0], [REL + 0.9, 2.6, 's'], [END, 2.6]);
  add('coldg', [0, 0], [C1 + 0.4, 0], [C1 + 1.2, 1, 's'], [C10 + 0.4, 1], [REL + 0.5, 0, 's'], [END, 0]);
  add('warm', [0, 0.35], [C2, 0.4], [C2 + 0.5, 1, 's'], [C3 + 1.5, 0.8], [C4 + 0.8, 0.25, 's'], [C10, 0.3], [C10 + 0.6, 0.9, 's'], [END, 0.6]);
  add('heat', [0, 0], [C3 + 0.3, 0], [C3 + 0.9, 1, 's'], [C4 + 0.6, 1], [C5, 0.2], [END, 0]);
  add('frz', [0, 0], [C4, 0], [C4 + 0.9, 1, 's'], [C10 + 0.3, 1], [C10 + 1.2, 0, 's'], [END, 0]);
  add('ice', [0, 0], [C1 + 0.3, 0], [C1 + 2.0, 0.18, 's'], [C4, 0.25], [C4 + 1.2, 1, 'o'], [END, 1]);
  add('melt', [0, 0], [C10 + 0.2, 0], [REL + 0.1, 1, 's'], [END, 1]);
  add('wpour', [0, 0], [C10, 1, 'l'], [REL + 1.2, 1], [REL + 1.7, 0], [END, 0]);
  add('shock', [0, 0], [C1 + 0.15, 0, 'l'], [C1 + 1.0, 1, 'o'], [C1 + 1.01, 0, 'l'], [END, 0]);
  // ---- tissue block ----
  add('hl', [0, 0], [DEL, 0], [DEL + 0.35, 1, 'o'], [END, 1]);
  add('stress', [0, 0], [BLEED - 0.3, 0], [BLEED + 0.2, 1, 'o'], [END, 1]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const TOUCH = wd(3, 'touches'), STUCK = wd(6, 'stuck'), DEL = wd(7, 'delicate'), REL = wd(9, 'release');
  const C1 = TOUCH + 0.16, C2 = s(4) - 0.15, C3 = s(5) - 0.05, C4 = wd(5, 'turning') - 0.1, C5 = s(6) - 0.1, C6 = s(7) - 0.1, C7 = DEL - 0.12, C8 = s(8) - 0.08, C9 = s(9) - 0.05, C10 = wd(9, 'frozen'), C11 = s(10) - 0.1, C12 = s(11) - 0.1;
  flash(s(2) - 0.1, 0.18); zoomin(C1, 1.5, 0.18); flash(C1, 0.45); shake(TOUCH, 10, 0.3);
  flash(C2, 0.15); whip(C3, 1); zoomin(C4, 1.25, 0.16); whip(C5, -1); shake(STUCK, 16, 0.4); punch(STUCK, 1.05);
  dip(C6, 0.12, 0.02); dip(C7, 0.2, 0.05); streak(C8); flash(C9, 0.15); zoomin(C10, 1.35, 0.18); whip(C11, 1); dip(C12, 0.25, 0.05);
  tl.fromTo('#dip', { opacity: 0 }, { opacity: 0.0, duration: 0.01 }, 0);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/doc/01_frozenpole/audio/words.json'))['words']
    def wd(line, w):
        for x in W:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    TOUCH, STUCK, REL, POUR = wd(3, 'touches'), wd(6, 'stuck'), wd(9, 'release'), wd(9, 'Pouring')
    C1 = TOUCH + 0.16
    E = [dict(kind='wind', t=0, dur=c['end'], gain=0.05), dict(kind='freeze', t=0.2, dur=2.0, gain=0.07), dict(kind='whoosh', t=c['L2'] - 0.45, dur=0.6, gain=0.14)]
    E += [dict(kind='icecrack', t=TOUCH, gain=0.3), dict(kind='subhit', t=TOUCH, gain=0.28), dict(kind='whoosh', t=C1 - 0.2, dur=0.45, gain=0.18), dict(kind='freeze', t=C1 + 0.1, dur=1.2, gain=0.12)]
    E += [dict(kind='whoosh', t=c['L5'] - 0.4, dur=0.5, gain=0.12), dict(kind='riser', t=wd(5, 'turning') - 0.9, dur=1.0, gain=0.12), dict(kind='freeze', t=wd(5, 'turning'), dur=1.4, gain=0.3), dict(kind='icecrack', t=wd(5, 'ice'), gain=0.22)]
    E += [dict(kind='whoosh', t=c['L6'] - 0.4, dur=0.5, gain=0.16, up=False), dict(kind='subhit', t=STUCK, gain=0.32), dict(kind='stretch', t=STUCK + 0.02, gain=0.18)]
    E += [dict(kind='heartbeat', t=c['L7'] + k * 0.85, gain=0.32) for k in range(3)] + [dict(kind='heavybreath', t=c['L7'] + 0.2, dur=1.4, gain=0.16), dict(kind='subhit', t=wd(7, 'bleeding'), gain=0.2)]
    E += [dict(kind='whoosh', t=c['L8'] - 0.3, dur=0.6, gain=0.18), dict(kind='cloth', t=c['L8'] + 0.3, gain=0.12)]
    E += [dict(kind='pour', t=POUR + 0.35, dur=2.4, gain=0.24), dict(kind='trickle', t=POUR + 0.6, dur=2.2, gain=0.12), dict(kind='fizz', t=POUR + 0.8, dur=1.2, gain=0.1),
          dict(kind='whoosh', t=wd(9, 'frozen') - 0.25, dur=0.45, gain=0.14), dict(kind='crackle', t=wd(9, 'frozen') + 0.3, dur=1.0, gain=0.18), dict(kind='plop', t=REL + 0.05, gain=0.22)]
    E += [dict(kind='heavybreath', t=c['L10'] - 0.3, dur=1.0, gain=0.14), dict(kind='whoosh', t=c['L11'] - 0.4, dur=1.0, gain=0.12), dict(kind='wind', t=c['L11'] - 0.2, dur=3.8, gain=0.08)]
    return E

SPEC = dict(
    slug='s2-doc1', title='What Happens If You Lick a Frozen Pole?', scene='scene.js', template='template_doc.html',
    hot=['frozen', 'metal', 'pole', 'cold', 'dangerous', 'moisture', 'heat', 'ice', 'stuck', 'tear', 'bleeding', 'weird', 'warm', 'safely', 'never', 'force'],
    keys=KEYS, css=CSS, html='', tl=TL, events=events, you='', nname='',
    music=dict(gen='docambient', bpm=66, seed=901, lufs=-30.0, dips=[], fx=0.9),
)
