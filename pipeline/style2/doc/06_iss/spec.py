# Documentary Short 06: "You Are Alive to Watch the Space Station Fall From the Sky" (Ava, ~43.2 s). Storyboard order kept:
# 1 Earth from space, camera approaches -> 2 the ISS in orbit (+ football-field overlay) -> 3 astronaut in the cupola looking at Earth
# -> 4 solar arrays and structure -> 5 schematic: the orbit lowers (labelled as the current plan, ~2030) -> 6 the ISS enters the atmosphere
# -> 7 glowing plasma around the structure -> 8 it breaks apart -> 9 fragments burn across the night sky -> 10 the ocean, fragments fade; fade out.
CSS = '''
#bgw{background:#000}
#plan{position:absolute;top:250px;left:50%;transform:translateX(-50%);font:800 32px Rubik,sans-serif;letter-spacing:4px;color:#ffb347;padding:12px 28px;border:3px solid #ffb347;border-radius:40px;background:rgba(10,8,20,.55);opacity:0;white-space:nowrap}
#ffl{position:absolute;top:300px;left:50%;transform:translateX(-50%);font:800 34px Rubik,sans-serif;letter-spacing:4px;color:#7dffa8;opacity:0;white-space:nowrap;text-shadow:0 2px 10px rgba(0,0,0,.9)}
'''
HTML = '<div id="plan">CURRENT PLAN: AROUND 2030</div><div id="ffl">109 M END TO END</div>'

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, ez = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, ez]);
  const cm = (p, l, f) => p.concat(l, [f]);
  const stp = (k, pts) => { const a = [[0, pts[0][1]]]; for (let i = 1; i < pts.length; i++) { a.push([pts[i][0] - 0.001, pts[i - 1][1], 'l'], [pts[i][0], pts[i][1], 'l']); } a.push([END, pts[pts.length - 1][1]]); add(k, ...a); };
  const C1 = s(2) - 0.12, FF = wd(2, 'football') - 0.15, C2 = s(3) - 0.05, C3 = s(4) - 0.1, C4a = wd(4, 'orbiting') - 0.3, C4b = wd(4, 'thousands') - 0.2, C5 = s(5) - 0.1, C6 = s(6) - 0.1, C7 = s(7) - 0.1, C7b = wd(7, 'heat') - 0.15, C8 = s(8) - 0.1, C8b = wd(8, 'burn') - 0.1, C9 = s(9) - 0.1, C10 = s(10) - 0.1, C11 = s(11) - 0.1;
  const E = (x, y, z) => [9000 + x, y, z];
  shot(0, C1, cm([0, -50, 300], [750, -150, -360], 46), cm([60, -52, 240], [810, -152, -420], 44));                        // S1 Earth limb + sunrise
  shot(C1, FF, cm([0, 1, 0], [0, 0, 0], 40), cm([0, 1, 0], [0, 0, 0], 38));                                              // S2 the ISS appears (chase)
  shot(FF, C2, cm([0, 1, 0], [0, 0, 0], 42), cm([0, 1, 0], [0, 0, 0], 40));                                              // S2b top view, football field
  shot(C2, C3, cm([0, 1, 0], [0, 0, 0], 38), cm([0, 1, 0], [0, 0, 0], 36));                                              // S3 hero
  shot(C3, C4a, cm([-9000 + 1.0, 0.45, 3.9], [-9000 - 0.25, -0.1, 0], 40), cm([-9000 + 0.75, 0.35, 3.3], [-9000 - 0.25, -0.15, 0], 38));   // S4 astronaut at the window
  shot(C4a, C4b, cm([0, 1, 0], [0, 0, 0], 40), cm([0, 1, 0], [0, 0, 0], 38));                                            // S5a solar arrays
  shot(C4b, C5, cm(E(10, 12, 30), E(0, 0, 0), 40), cm(E(8, 9, 26), E(0, 0, 0), 38));                                     // S5b orbits, schematic
  shot(C5, C6, cm([0, 1, 0], [0, 0, 0], 40), cm([0, 1, 0], [0, 0, 0], 38));                                              // S6 night side
  shot(C6, C7, cm(E(12, 10, 44), E(0, 0, 0), 38), cm(E(9, 8, 38), E(0, 0, 0), 38));                                        // S7 orbit lowers
  shot(C7, C7b, cm([0, 1, 0], [0, 0, 0], 44), cm([0, 1, 0], [0, 0, 0], 42));                                             // S8 entering the atmosphere
  shot(C7b, C8, cm([0, 1, 0], [0, 0, 0], 40), cm([0, 1, 0], [0, 0, 0], 38));                                             // S9 plasma
  shot(C8, C8b, cm([0, 1, 0], [0, 0, 0], 46), cm([0, 1, 0], [0, 0, 0], 50));                                             // S10 breaks apart
  shot(C8b, C10, cm([0, 1, 0], [0, 0, 0], 60), cm([0, 1, 0], [0, 0, 0], 60));                                            // S11-S12 the night sky over the ocean
  shot(C10, C11, cm([0, 1, 0], [0, 0, 0], 38), cm([0, 1, 0], [0, 0, 0], 40));                                            // S13 flashback: the ISS in sunlight
  shot(C11, END + 0.004, cm([0, 1, 0], [0, 0, 0], 56), cm([0, 1, 0], [0, 0, 0], 56));                                    // S14 the ocean, fade out
  stp('set', [[0, 0], [C3, 4], [C4a, 0], [C4b, 1], [C5, 0], [C6, 1], [C7, 0], [C8b, 3], [C10, 0], [C11, 3]]);
  stp('trk', [[0, 0], [C1, 1], [C3, 0], [C4a, 1], [C4b, 0], [C5, 1], [C6, 0], [C7, 1], [C8b, 3], [C10, 1], [C11, 3]]);
  add('coff', [0, [-130, 45, 170]], [C1, [-130, 45, 170]], [FF - 0.001, [-70, 28, 105], 's'], [FF, [6, 175, 40], 'l'], [C2 - 0.001, [4, 150, 30], 's'], [C2, [85, -12, 62], 'l'], [C3 - 0.001, [42, 14, 96], 's'],
    [C4a, [58, 7, 26], 'l'], [C4b - 0.001, [34, 10, 52], 's'], [C5, [-70, 12, 95], 'l'], [C6 - 0.001, [-55, 6, 80], 's'], [C7, [-30, -14, -125], 'l'], [C7b - 0.001, [-22, -10, -100], 's'], [C7b, [52, 12, 70], 'l'], [C8 - 0.001, [44, 9, 60], 's'],
    [C8, [70, 25, 110], 'l'], [C8b - 0.001, [95, 35, 150], 's'], [C10, [70, 22, 90], 'l'], [END, [40, 12, 70], 's']);
  add('clook', [0, [0, -5, 0]], [FF, [0, 0, -4]], [C2, [0, -3, 0]], [C4a, [40, 0, 10]], [C4b, [0, -3, 0]], [C7, [0, -3, 40]], [C7b, [0, -3, 0]], [END, [0, -3, 0]]);
  add('opv', [0, [0, 4, 0, -0.35, 62]], [C8b, [0, 4, 0, -0.35, 62]], [C10, [0, 4, 0, -0.1, 56], 's'], [C11, [0, 3, 0, 0.15, 52]], [END, [0, 3, 0, 0.2, 48]]);
  add('field', [0, 0], [FF + 0.25, 0], [FF + 0.6, 1, 'o'], [C2 - 0.3, 1], [C2, 0], [END, 0]);
  add('orbs', [0, 0], [C4b, 0], [C5 - 0.2, 1, 'o'], [END, 1]);
  add('lower', [0, 0], [wd(6, 'lowered') - 0.2, 0], [C7 - 0.4, 1, 's'], [END, 1]);
  add('night', [0, 0.35], [C5, 0.35], [C5 + 0.4, 1.6], [C6, 1.6], [C6 + 0.01, 0.4], [END, 0.4]);
  add('sunk', [0, 1], [C5, 1], [C5 + 0.4, 0.08], [C6, 0.08], [C6 + 0.01, 1], [C7, 1], [C7 + 0.4, 0.45], [C10 - 0.01, 0.45], [C10, 1], [END, 1]);
  add('ilights', [0, 0], [C5, 0], [C5 + 0.5, 1], [C6, 1], [C6 + 0.01, 0], [END, 0]);
  add('alt', [0, 0], [C7, 0], [C8, 0], [END, 0]);
  add('irx', [0, 0], [C7, 0], [C7 + 0.6, 0.12], [C8b, 0.3, 's'], [C10 - 0.01, 0.3], [C10, 0], [END, 0]);
  add('iry', [0, 0], [C1, 0], [C3, 0.35, 's'], [C3 + 0.01, 0], [END, 0]);
  add('plasma', [0, 0], [C7 + 0.3, 0], [C7b, 0.55, 's'], [C8, 1, 's'], [C10 - 0.01, 1], [C10, 0, 'l'], [END, 0]);
  add('frag', [0, 0], [wd(8, 'break') - 0.1, 0], [C8b - 0.05, 1, 'o'], [C10 - 0.01, 1], [C10, 0, 'l'], [END, 0]);
  add('fall', [0, 0], [C8b, 0.02], [C9, 0.45, 'l'], [C10, 1.0, 's'], [C11, 1.0], [END, 1.12]);
  add('elat', [0, 0.6], [END, 0.6]); add('elon', [0, 2.2], [END, 2.2]);
  add('hand', [0, 0.25], [END, 0.25]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const C1 = s(2) - 0.12, FF = wd(2, 'football') - 0.15, C2 = s(3) - 0.05, C3 = s(4) - 0.1, C4a = wd(4, 'orbiting') - 0.3, C4b = wd(4, 'thousands') - 0.2, C5 = s(5) - 0.1, C6 = s(6) - 0.1, C7 = s(7) - 0.1, C7b = wd(7, 'heat') - 0.15, C8 = s(8) - 0.1, C8b = wd(8, 'burn') - 0.1, C9 = s(9) - 0.1, C10 = s(10) - 0.1, C11 = s(11) - 0.1;
  zoomin(C1, 1.25, 0.18); flash(FF, 0.1); dip(C2, 0.12, 0.02); dip(C3, 0.15, 0.03); whip(C4a, 1); flash(C4b, 0.12); dip(C5, 0.25, 0.05); flash(C6, 0.08); dip(C7, 0.2, 0.04); flash(C7b, 0.2); shake(C7b + 0.2, 10, 1.2);
  flash(wd(8, 'break'), 0.45); shake(wd(8, 'break'), 22, 0.6); dip(C8b, 0.15, 0.03); dip(C10, 0.3, 0.05); dip(C11, 0.3, 0.05);
  tl.fromTo('#ffl', { opacity: 0 }, { opacity: 1, duration: 0.3 }, FF + 0.5); tl.to('#ffl', { opacity: 0, duration: 0.2 }, C2 - 0.25);
  tl.fromTo('#plan', { opacity: 0 }, { opacity: 1, duration: 0.3 }, C6 + 0.4); tl.to('#plan', { opacity: 0, duration: 0.25 }, C7 - 0.3);
  tl.to('#dip', { opacity: 1, duration: 1.3, ease: 'power1.in' }, END - 1.4);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/doc/06_iss/audio/words.json'))['words']
    def wd(line, w):
        for x in W:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    s = lambda i: c['L%d' % i]
    C1, FF, C3, C4a, C4b, C5, C6, C7, C7b, C8, C8b, C10, C11 = s(2) - 0.12, wd(2, 'football') - 0.15, s(4) - 0.1, wd(4, 'orbiting') - 0.3, wd(4, 'thousands') - 0.2, s(5) - 0.1, s(6) - 0.1, s(7) - 0.1, wd(7, 'heat') - 0.15, s(8) - 0.1, wd(8, 'burn') - 0.1, s(10) - 0.1, s(11) - 0.1
    E = [dict(kind='hum', t=0, dur=C7, gain=0.05), dict(kind='riser', t=0.2, dur=2.6, gain=0.08), dict(kind='whoosh', t=C1 - 0.3, dur=0.6, gain=0.12), dict(kind='scanbeep', t=FF + 0.5, gain=0.08)]
    E += [dict(kind='hum', t=C3, dur=C4a - C3, gain=0.06, ), dict(kind='beep', t=C3 + 1.2, gain=0.04), dict(kind='whoosh', t=C4a - 0.2, dur=0.4, gain=0.1), dict(kind='chime', t=C4b + 0.1, gain=0.06)]
    E += [dict(kind='powerdown', t=C5 + 0.1, dur=1.8, gain=0.08), dict(kind='tick', t=C6 + 0.6, gain=0.06), dict(kind='tick', t=C6 + 1.6, gain=0.06), dict(kind='riser', t=C7 - 1.2, dur=1.4, gain=0.1)]
    E += [dict(kind='rumble', t=C7, dur=C8b - C7, gain=0.22), dict(kind='wind', t=C7b, dur=C8b - C7b, gain=0.16), dict(kind='crackle', t=C7b + 0.4, dur=2.4, gain=0.18)]
    E += [dict(kind='impact', t=wd(8, 'break'), gain=0.3), dict(kind='subhit', t=wd(8, 'break'), gain=0.3), dict(kind='crack', t=wd(8, 'break') + 0.2, gain=0.2), dict(kind='crack', t=wd(8, 'apart') + 0.1, gain=0.16)]
    E += [dict(kind='wave', t=C8b, dur=c['end'] - C8b, gain=0.07), dict(kind='wind', t=C8b, dur=c['end'] - C8b, gain=0.05), dict(kind='rumble', t=C8b + 0.5, dur=3.0, gain=0.08), dict(kind='hum', t=C10, dur=C11 - C10, gain=0.05)]
    E += [dict(kind='thunder', t=s(9) + 2.0, dur=2.6, gain=0.08), dict(kind='chime', t=wd(10, 'stars'), gain=0.06), dict(kind='splash', t=wd(11, 'sea') - 0.1, gain=0.08)]
    return E

SPEC = dict(
    slug='s2-doc6', title='You Are Alive to Watch the Space Station Fall From the Sky', scene='scene.js', template='template_doc.html',
    hot=['alive', 'strangest', 'endings', 'giant', 'laboratory', 'football', 'field', 'earth', 'international', 'space', 'station', 'decades', 'astronauts', 'thousands', 'mission', 'end', 'lowered', 'final', 'journey', 'atmosphere', 'heat', 'destroy', 'break', 'apart', 'burn', 'shooting', 'stars', 'remote', 'ocean', 'humanity', 'disappear', 'sea'],
    keys=KEYS, css=CSS, html=HTML, tl=TL, events=events, you='', nname='',
    music=dict(gen='docambient', bpm=60, seed=906, lufs=-29.0, dips=[], fx=0.9),
)
