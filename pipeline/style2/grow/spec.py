# "What If You Grew 1 cm Every Second?": five scale-worlds (door, giraffe, town, supertall tower, Everest). New:
# 'beanstalk' bed, tape-measure wipe, bonk / grow SFX, a TIME + HEIGHT readout. Times from audio/words.json (~37.1 s).
# Real numbers: +1 cm/s from 1.7 m: door (2.03 m) ~33 s, giraffe 5.5 m ~6 min, 30 min = 19.7 m, 1 day = 866 m, Everest ~10.2 days.
def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

TIMES = ['0 s', '30 s', '6 min', '30 min', '1 day', '10 days']
HEIGHTS = ['1.7 m', '2 m', '5.5 m', '20 m', '866 m', '8,849 m']

CSS = '''
.cg span .mk{background:#ffd34d}
.stk .in{background:#fffaf0;color:#2b2140}.stk .in.gr{background:#5fb85a;color:#fff}.stk .in.ylw{background:#ffd34d;color:#2b2140}
.stk .in.pk{background:#ff9ec2;color:#2b2140}.stk .in.dk{background:#2b2140;color:#ffd34d}
.stk .in small{display:block;font-size:.34em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#5fb85a;color:#fff}#nn{background:#ff9ec2}
#bgw{background:linear-gradient(180deg,#6fc3ff 0%,#a9dcff 50%,#e8f6ff 100%)}
#bgdots .d{opacity:.1}
#leak{background:radial-gradient(ellipse 55% 35% at 85% 6%,rgba(255,250,220,.55),transparent 70%)}
#vig{background:radial-gradient(ellipse 85% 70% at 50% 45%,transparent 60%,rgba(30,50,90,.3) 100%)}
#hud{position:absolute;left:640px;top:372px;width:380px;height:150px;border-radius:22px;background:#fffaf0;border:6px solid #2b2140;box-shadow:0 8px 0 #2b2140;transform:rotate(2deg)}
#hud .k{position:absolute;left:22px;font:800 24px Rubik,Arial;color:#5fb85a;letter-spacing:2px}
#hud .v{position:absolute;right:22px;font:900 50px Rubik,Arial;color:#2b2140;opacity:0;font-variant-numeric:tabular-nums}
#hud #t0,#hud #h0{opacity:1}
#wipe{position:absolute;left:0;top:0;width:2400px;height:1920px;transform:translateX(1080px);background:
  repeating-linear-gradient(90deg,#2b2140 0 5px,transparent 5px 60px) top/100% 120px no-repeat,
  repeating-linear-gradient(90deg,#2b2140 0 4px,transparent 4px 30px) top/100% 70px no-repeat,
  repeating-linear-gradient(90deg,#2b2140 0 5px,transparent 5px 60px) bottom/100% 120px no-repeat,
  repeating-linear-gradient(90deg,#2b2140 0 4px,transparent 4px 30px) bottom/100% 70px no-repeat,
  linear-gradient(90deg,#e0b020 0,#ffd34d 3%,#ffd34d 97%,#e0b020 100%)}
'''

HTML = '\n'.join([
    STK('s1', "WHAT IF YOU GREW 1 CM<br>TALLER EVERY SECOND?", 60, 160, 'gr', 62, 'and never stopped'),
    STK('s1b', "WHAT IF YOU GREW 1 CM<br>TALLER EVERY SECOND?", 60, 160, 'gr', 62, 'and never stopped'),
    '<div id="hud"><div class="k" style="top:26px">TIME</div><div class="k" style="top:90px">HEIGHT</div>'
    + ''.join(f'<div class="v" id="t{i}" style="top:6px">{v}</div>' for i, v in enumerate(TIMES))
    + ''.join(f'<div class="v" id="h{i}" style="top:72px">{v}</div>' for i, v in enumerate(HEIGHTS)) + '</div>',
    STK('st1', 'BONK!', 330, 600, 'ylw', 150),
    STK('st2', 'GIRAFFE SIZE', 170, 580, 'gr', 110, '5.5 metres'),
    STK('st3', 'CRACK!', 300, 600, 'dk', 150, 'bones can\'t hold you'),
    STK('st4', '2x TALL = 8x HEAVY', 60, 170, 'pk', 84, 'bones only get 4x stronger'),
    STK('st5', '866 METRES', 150, 580, 'gr', 110, 'tallest building: 828 m'),
    STK('st6', '1/3 THE OXYGEN', 110, 580, 'ylw', 96, 'up at Everest height'),
    LAB('lgir', 'giraffe', 'giraffe', 160, -120),
    LAB('lbld', 'bldg', '6 stories', -170, -120),
    LAB('ltow', 'tower', 'tallest building', 150, -110),
    LAB('leve', 'everest', 'Mount Everest', -170, -110),
    '<div id="wipe"></div>',
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const A_W = [0.45, 1.2, 5.0, 0.45, 1.0, -0.4, 40], A_W2 = [0.55, 1.18, 4.6, 0.45, 1.0, -0.4, 39];
  shot(0, s(2), A_W, A_W2, 'o');
  shot(s(2), s(3), [0.25, 1.35, 3.6, 0.1, 1.2, -0.4, 40], [0.2, 1.4, 3.3, 0.05, 1.3, -0.4, 39]);
  shot(s(3), s(4), [0.3, 1.55, 3.4, 0, 1.4, -0.4, 36], [0.25, 1.53, 3.15, 0, 1.4, -0.4, 35], 'o');
  shot(s(4), s(5), [0.3, 1.9, 8.6, -0.5, 1.6, -0.4, 40], [0.4, 1.95, 8.0, -0.5, 1.65, -0.4, 39]);
  shot(s(5), s(6), [1.0, 2.75, 4.7, 0.3, 2.55, 0.2, 38], [0.95, 2.73, 4.4, 0.3, 2.55, 0.2, 37], 'o');
  shot(s(6), s(7), [0.4, 2.0, 9.0, 0.5, 1.7, -0.5, 40], [0.5, 1.95, 8.3, 0.5, 1.7, -0.5, 39]);
  shot(s(7), s(8), [1.3, 0.17, 2.15, 0.35, 0.95, 0.5, 56], [1.22, 0.16, 1.98, 0.35, 1.0, 0.5, 56], 'o');
  shot(s(8), s(9), [-0.9, 1.6, 4.8, -1.15, 1.1, 1.4, 40], [-0.88, 1.55, 4.4, -1.15, 1.1, 1.4, 39]);
  shot(s(9), s(10), [0.45, 2.95, 4.6, -0.2, 2.8, 0.3, 38], [0.4, 2.93, 4.3, -0.2, 2.8, 0.3, 37], 'o');
  shot(s(10), s(11), [0.4, 1.9, 8.7, 0.3, 1.7, -0.5, 42], [0.5, 1.95, 8.1, 0.3, 1.75, -0.5, 41]);
  shot(s(11), s(12), [0.0, 2.95, 4.7, -0.6, 2.8, 0.6, 38], [-0.05, 2.93, 4.4, -0.6, 2.8, 0.6, 37], 'o');
  shot(s(12), s(13), [0.5, 2.1, 9.6, 0.3, 1.8, -0.6, 42], [0.6, 2.2, 8.9, 0.3, 1.9, -0.6, 41]);
  shot(s(13), END + 0.004, [0.15, 1.5, 2.6, 0, 1.3, -0.4, 36], A_W, 's');
  add('set', [0, 0], [s(4) - 0.002, 0, 'l'], [s(4), 1, 'l'], [s(6) - 0.002, 1, 'l'], [s(6), 2, 'l'], [s(10) - 0.002, 2, 'l'], [s(10), 3, 'l'],
      [s(12) - 0.002, 3, 'l'], [s(12), 4, 'l'], [s(13) - 0.002, 4, 'l'], [s(13), 0, 'l'], [END, 0]);
  add('hm', [0, 1.7], [wd(2, 'thirty') - 0.1, 1.7, 'l'], [wd(2, 'door') + 0.12, 2.06, 's'], [wd(4, 'six') - 0.2, 2.06, 'l'], [wd(4, 'giraffe') + 0.25, 5.6, 's'],
      [s(6) + 0.6, 5.6, 'l'], [wd(6, 'stories') + 0.3, 19.7, 's'], [s(10) + 0.2, 19.7, 'l'], [wd(10, 'tallest') + 0.3, 866, 'i'],
      [s(12) + 0.2, 866, 'l'], [wd(12, 'Everest') + 0.3, 8849, 's'], [s(13) - 0.002, 8849, 'l'], [s(13), 1.7, 'l'], [END, 1.7]);
  const BK = wd(2, 'door') + 0.1;
  add('ouch', [0, 0], [BK - 0.01, 0, 'l'], [BK, 1, 'l'], [BK + 0.9, 1, 'l'], [BK + 0.91, 0, 'l'], [END, 0]);
  add('crack', [0, 0], [wd(6, 'break') - 0.01, 0, 'l'], [wd(6, 'break'), 1, 'l'], [s(9), 1], [s(10) - 0.01, 0, 'l'], [END, 0]);
  add('cubes', [0, 0], [s(8) - 0.05, 0, 'l'], [s(8) + 0.4, 1, 'b'], [s(9) - 0.02, 1], [s(9), 0, 'l'], [END, 0]);
  add('breath', [0, 0], [wd(12, 'air') - 0.2, 0, 'l'], [wd(12, 'air') + 0.3, 1], [s(13) - 0.01, 1], [s(13), 0, 'l'], [END, 0]);
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('a_point', [0, 0], [wd(4, 'taller') - 0.3, 0], [wd(4, 'taller'), 1], [c.E4, 1], [c.E4 + 0.3, 0], [END, 0]);
  add('l_wow', [0, 0], [s(3) - 0.01, 0, 'l'], [s(3), 1, 'l'], [c.E3 + 0.2, 1, 'l'], [c.E3 + 0.21, 0, 'l'], [s(11) - 0.01, 0, 'l'], [s(11), 1, 'l'], [c.E11 + 0.2, 1, 'l'], [c.E11 + 0.21, 0, 'l'], [END, 0]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // tape-measure wipe: a yellow measuring tape is pulled across the frame at each cut
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13].forEach(t => {
    tl.fromTo('#wipe', { x: 1080 }, { x: -2400, duration: 0.4, ease: 'none', immediateRender: false }, t - 0.2);
  });
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.3);
  stk('#s1b', END - 1.05, END + 1, -3);
  const swap = (p, steps) => { let pv = 0; steps.forEach(([t, v]) => { tl.to('#' + p + pv, { opacity: 0, duration: 0.08 }, t);
    tl.fromTo('#' + p + v, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.25, ease: 'back.out(3)', immediateRender: false }, t); pv = v; }); };
  swap('t', [[wd(2, 'thirty'), 1], [wd(4, 'six'), 2], [wd(6, 'half'), 3], [wd(10, 'one'), 4], [wd(12, 'ten'), 5], [c.L13 + 0.3, 0]]);
  swap('h', [[wd(2, 'door'), 1], [wd(4, 'giraffe'), 2], [wd(6, 'stories'), 3], [wd(10, 'tallest'), 4], [wd(12, 'Everest'), 5], [c.L13 + 0.3, 0]]);
  stk('#st1', wd(2, 'door') + 0.08, c.L3 - 0.1, -6);
  lab('#lgir', c.L4 + 0.3, wd(4, 'giraffe') - 0.1);
  stk('#st2', wd(4, 'giraffe') - 0.05, c.L5 + 0.6, 3);
  lab('#lbld', c.L6 + 0.4, wd(6, 'stories') + 0.6);
  stk('#st3', wd(6, 'break') - 0.03, c.L7 + 0.4, -4);
  stk('#st4', wd(8, 'eight') - 0.05, c.L9 - 0.1, 2);
  lab('#ltow', c.L10 + 0.3, wd(10, 'tallest') - 0.1);
  stk('#st5', wd(10, 'tallest') - 0.05, c.L11 - 0.1, -3);
  lab('#leve', c.L12 + 0.3, wd(12, 'Everest') + 0.6);
  stk('#st6', wd(12, 'third') - 0.05, c.L13 - 0.1, 3);
  shake(wd(2, 'door') + 0.1, 12, 0.35); shake(wd(6, 'break'), 14, 0.4);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/grow/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='block', t=0.1, gain=0.12)]
    E += [dict(kind='growl_up', t=wd(2, 'thirty') - 0.1, dur=wd(2, 'door') - wd(2, 'thirty') + 0.2, gain=0.12), dict(kind='bonk', t=wd(2, 'door') + 0.1, gain=0.36)]
    E += [dict(kind='growl_up', t=wd(4, 'six') - 0.2, dur=wd(4, 'giraffe') - wd(4, 'six') + 0.4, gain=0.15), dict(kind='bubble', t=wd(4, 'giraffe'), gain=0.12)]
    E += [dict(kind='growl_up', t=c['L6'] + 0.6, dur=wd(6, 'stories') - c['L6'] - 0.3, gain=0.16), dict(kind='crack', t=wd(6, 'break'), gain=0.4), dict(kind='creak', t=wd(6, 'break') + 0.2, dur=0.8, gain=0.12)]
    E += [dict(kind='block', t=c['L8'] + 0.1, gain=0.14), dict(kind='block', t=wd(8, 'eight'), gain=0.18, f=900), dict(kind='stamp', t=wd(8, 'eight'), gain=0.12)]
    E += [dict(kind='growl_up', t=c['L10'] + 0.2, dur=wd(10, 'tallest') - c['L10'] + 0.2, gain=0.18), dict(kind='chime', t=wd(10, 'tallest'), gain=0.1)]
    E += [dict(kind='growl_up', t=c['L12'] + 0.2, dur=wd(12, 'Everest') - c['L12'] + 0.1, gain=0.18), dict(kind='wind', t=c['L12'] + 0.3, dur=4.0, gain=0.14), dict(kind='pant', t=wd(12, 'oxygen') - 0.3, dur=1.0, gain=0.1)]
    E += [dict(kind='scaledown', t=c['L13'] + 0.05, gain=0.12), dict(kind='pop2', t=c['end'] - 1.05, gain=0.12)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='ratchet', t=c[k] - 0.2, dur=0.4, gain=0.1))
    return E

SPEC = dict(
    slug='s2-grow', title="What If You Grew 1 cm Every Second?", scene='scene.js',
    hot=['centimeter', 'second', 'thirty', 'door', 'six', 'giraffe', 'stories', 'break', 'eight', 'heavier', 'four', 'tallest', 'ten', 'everest', 'third', 'oxygen'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='beanstalk', bpm=104, seed=55, lufs=-30.0, dips=[], fx=0.85),
)
