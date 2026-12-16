# "What If It Didn't Stop Raining for 10 Years?": Leo & Ava on a flooded-town rooftop under a patio umbrella, a giant rain
# gauge, a fat grey cloud. New: the 'puddle' kalimba bed, a falling water-curtain wipe on every cut, rain/thunder SFX.
# Times from audio/words.json (~36.6 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#7fc8ff}
.stk .in{background:#fff3d6;color:#2b2140}.stk .in.rn{background:#2f6fb8;color:#fff}.stk .in.ylw{background:#ffd34d;color:#2b2140}
.stk .in.dn{background:#6fbf6a;color:#1d2a14}.stk .in.num{font-variant-numeric:tabular-nums}
.stk .in small{display:block;font-size:.34em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#ffd34d}#nn{background:#5fb0ff}
#bgw{background:radial-gradient(ellipse 90% 60% at 50% 30%,#b3bfcf 0%,#8593a8 55%,#5a677e 100%)}
#bgdots .d{opacity:.12}
#leak{background:radial-gradient(ellipse 60% 40% at 15% 8%,rgba(220,235,255,.35),transparent 70%),radial-gradient(ellipse 50% 35% at 90% 92%,rgba(120,160,255,.22),transparent 70%)}
#vig{background:radial-gradient(ellipse 80% 64% at 50% 44%,transparent 55%,rgba(20,28,45,.55) 100%)}
#wipe{position:absolute;left:0;top:0;width:1080px;height:3000px;transform:translateY(-3000px);
  background:repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0 7px,transparent 7px 70px),
    linear-gradient(180deg,rgba(127,178,230,0) 0,#86b8ea 7%,#4f88c6 50%,#86b8ea 93%,rgba(127,178,230,0) 100%)}
'''

HTML = '\n'.join([
    STK('s1', "WHAT IF IT DIDN'T STOP<br>RAINING FOR 10 YEARS?", 70, 160, 'rn', 62, 'not one dry day'),
    STK('s1b', "WHAT IF IT DIDN'T STOP<br>RAINING FOR 10 YEARS?", 70, 160, 'rn', 62, 'not one dry day'),
    STK('st1', '1 INCH', 300, 220, 'ylw', 128, 'all the water in the sky'),
    STK('st2', '9 DAYS', 290, 220, 'rn', 128, 'then it falls back down'),
    STK('st3', 'REFILL', 300, 200, 'ylw', 120, 'the ocean tops up the sky'),
    STK('st4', '<span id="st4n">0</span>', 150, 200, 'ylw num', 112, 'years ago'),
    STK('st5', '1-2 MILLION', 140, 200, 'rn', 104, 'years of extra rain'),
    STK('st6', 'DINOSAURS<br>TAKE OVER', 210, 190, 'dn', 96),
    STK('st7', '10 YEARS', 250, 200, 'ylw', 116, 'vs 1-2 million'),
    LAB('lsea', 'sea', 'the ocean', 170, -170),
    LAB('ldino', 'dino', 'early dinosaurs', -190, -170),
    '<div id="wipe"></div>',
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const WIDE_A = [0, 3.2, 8.2, 0, 3.05, -0.5, 46], WIDE_B = [0.2, 3.1, 7.8, 0, 3.0, -0.5, 45];
  const HOST_A = [0.2, 3.05, 4.5, 0, 2.85, 0.25, 34], HOST_B = [-0.2, 3.0, 4.2, 0, 2.85, 0.25, 33];
  const LEO_A = [-0.9, 2.95, 3.1, -0.3, 2.85, 0.25, 30], LEO_B = [-0.8, 2.9, 2.8, -0.3, 2.85, 0.25, 29];
  const UP_A = [0.9, 2.2, 4.4, -0.4, 5.6, -4.5, 52], UP_B = [0.7, 2.1, 4.0, -0.4, 5.8, -4.5, 51];
  const GAUGE_A = [3.0, 2.95, 3.7, 0.85, 2.35, 0.45, 38], GAUGE_B = [2.7, 2.8, 3.3, 0.85, 2.3, 0.45, 37];
  const SEA_A = [6.0, 5.2, 7.5, -1.8, 3.0, -7.5, 52], SEA_B = [5.4, 4.8, 7.0, -1.8, 3.2, -7.5, 50];
  const TRI_A = [0.6, 3.4, 9.6, -1.0, 2.2, -3.0, 48], TRI_B = [0.2, 3.1, 8.8, -1.0, 2.2, -3.0, 46];
  const DINO_A = [-2.6, 1.7, 3.2, -3.1, 1.5, -3.3, 50], DINO_B = [-2.3, 1.6, 2.8, -2.7, 1.5, -3.3, 48];
  shot(0, s(2), WIDE_A, WIDE_B, 'o');
  shot(s(2), wd(2, 'All'), UP_A, UP_B);
  shot(wd(2, 'All'), s(3), GAUGE_A, GAUGE_B);
  shot(s(3), s(4), LEO_A, LEO_B, 'o');
  shot(s(4), s(5), UP_B, UP_A);
  shot(s(5), s(6), HOST_A, HOST_B, 'o');
  shot(s(6), wd(6, 'And'), SEA_A, SEA_B);
  shot(wd(6, 'And'), s(7), HOST_B, HOST_A, 'o');
  shot(s(7), s(8), LEO_A, LEO_B, 'o');
  shot(s(8), wd(8, 'It'), TRI_A, TRI_B);
  shot(wd(8, 'It'), s(9), [-1.6, 2.6, 6.8, -1.2, 2.6, -2.5, 44], [-1.3, 2.5, 6.3, -1.2, 2.6, -2.5, 42]);
  shot(s(9), s(10), HOST_A, HOST_B, 'o');
  shot(s(10), s(11), DINO_A, DINO_B);
  shot(s(11), s(12), LEO_B, LEO_A, 'o');
  shot(s(12), s(13), HOST_B, HOST_A, 'o');
  shot(s(13), END + 0.004, [0, 3.0, 6.2, 0, 3.0, -0.4, 40], WIDE_A, 's');
  add('set', [0, 0], [s(8) - 0.002, 0, 'l'], [s(8), 1, 'l'], [s(12) - 0.002, 1, 'l'], [s(12), 0, 'l'], [END, 0]);
  add('rain', [0, 1], [wd(2, 'dry') - 0.1, 1], [wd(2, 'dry') + 0.45, 0], [wd(6, 'refilling') + 0.3, 0], [wd(6, 'clouds') + 0.4, 1], [END, 1]);
  add('cloud', [0, 1], [wd(2, 'dry') - 0.1, 1], [wd(2, 'dry') + 0.9, 0.2], [wd(6, 'refilling') - 0.3, 0.2], [wd(6, 'clouds') + 0.5, 1], [END, 1]);
  add('gauge', [0, 0.06], [wd(2, 'All') + 0.15, 0.06], [wd(2, 'inch') + 0.15, 1], [s(8) - 0.002, 1, 'l'], [s(8), 0.06, 'l'], [END, 0.06]);
  add('vapour', [0, 0], [s(6) - 0.1, 0], [s(6) + 0.5, 1], [wd(6, 'And') - 0.1, 1], [wd(6, 'And') + 0.4, 0], [END, 0]);
  add('dwalk', [0, 0], [s(10) - 0.3, 0, 'l'], [s(11) + 0.8, 1.7], [END, 1.7]);
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('a_up', [0, 0], [wd(2, 'sky') - 0.2, 0], [wd(2, 'sky') + 0.1, 1], [wd(2, 'All') - 0.1, 1], [wd(2, 'All') + 0.2, 0],
      [wd(4, 'stays') - 0.2, 0], [wd(4, 'stays') + 0.1, 1], [c.E4, 1], [c.E4 + 0.3, 0], [END, 0]);
  add('a_point', [0, 0], [wd(2, 'only') - 0.2, 0], [wd(2, 'only') + 0.15, 1], [c.E2, 1], [c.E2 + 0.3, 0], [END, 0]);
  add('l_wow', [0, 0], [s(3) - 0.01, 0, 'l'], [s(3), 1, 'l'], [c.E3 + 0.2, 1, 'l'], [c.E3 + 0.21, 0, 'l'],
      [s(11) - 0.01, 0, 'l'], [s(11), 1, 'l'], [c.E11 + 0.25, 1, 'l'], [c.E11 + 0.26, 0, 'l'], [END, 0]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // water-curtain wipe: a sheet of falling water covers the frame at each cut
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13].forEach(t => {
    tl.fromTo('#wipe', { y: -3000 }, { y: 1920, duration: 0.46, ease: 'none', immediateRender: false }, t - 0.23);
  });
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.3);
  stk('#s1b', END - 1.05, END + 1, -3);
  stk('#st1', wd(2, 'inch') - 0.05, c.E3 + 0.1, -4);
  stk('#st2', wd(4, 'nine') - 0.05, c.L5 - 0.1, 3);
  stk('#st3', wd(6, 'refilling') - 0.05, wd(6, 'And') - 0.15, -3);
  lab('#lsea', c.L6 + 0.3, wd(6, 'And') - 0.15);
  stk('#st4', wd(8, 'two') - 0.05, wd(8, 'It') - 0.1, -3);
  count('st4n', 0, 234000000, wd(8, 'two') - 0.05, 1.5, v => Math.round(v / 1e6) + ',000,000');
  stk('#st5', wd(8, 'rainier') - 0.05, c.L9 - 0.1, 3);
  stk('#st6', wd(10, 'dinosaurs') - 0.05, c.L11 - 0.1, -4);
  lab('#ldino', wd(10, 'dinosaurs') + 0.2, c.L11 - 0.1);
  stk('#st7', wd(12, 'ten') - 0.05, c.L13 - 0.1, 3);
  flash(c.L8 + 0.25, 0.5); shake(c.L8 + 0.25, 16, 0.35);
  flash(0.55, 0.3);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/rain/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='rainbed', t=0, dur=wd(2, 'dry') + 0.5, gain=0.07), dict(kind='thunder', t=0.5, dur=2.4, gain=0.16)]
    E += [dict(kind='bwoop', t=wd(2, 'dry') + 0.05, gain=0.14), dict(kind='pour', t=wd(2, 'All') + 0.1, dur=wd(2, 'inch') - wd(2, 'All'), gain=0.16),
          dict(kind='drip', t=wd(2, 'inch') + 0.15, gain=0.2), dict(kind='bubble', t=wd(2, 'inch'), gain=0.14)]
    E += [dict(kind='boing', t=c['L3'] + 0.05, gain=0.14)]
    E += [dict(kind='page', t=wd(4, 'nine') - 0.3 + 0.12 * k, gain=0.12) for k in range(3)] + [dict(kind='bubble', t=wd(4, 'nine'), gain=0.12, f0=640)]
    E += [dict(kind='riser', t=c['L6'] + 0.1, dur=1.4, gain=0.12), dict(kind='bubble', t=wd(6, 'refilling'), gain=0.12),
          dict(kind='rainbed', t=wd(6, 'refilling') + 0.4, dur=c['L8'] - wd(6, 'refilling') - 0.4, gain=0.07)]
    E += [dict(kind='thunder', t=c['L8'] + 0.2, dur=2.6, gain=0.3), dict(kind='rainbed', t=c['L8'], dur=c['L12'] - c['L8'], gain=0.1)]
    E += [dict(kind='tick', t=wd(8, 'two') + 0.1 * k, gain=0.06) for k in range(14)] + [dict(kind='chime', t=wd(8, 'two') + 1.45, gain=0.09)]
    E += [dict(kind='bubble', t=wd(8, 'rainier'), gain=0.12, f0=600)]
    E += [dict(kind='roar', t=wd(10, 'dinosaurs') + 0.1, dur=1.4, gain=0.1), dict(kind='stamp', t=wd(10, 'dinosaurs'), gain=0.2)]
    E += [dict(kind='rainbed', t=c['L12'], dur=c['end'] - c['L12'], gain=0.07), dict(kind='stamp', t=wd(12, 'ten'), gain=0.16)]
    E += [dict(kind='pop2', t=c['end'] - 1.05, gain=0.12)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='splash', t=c[k] - 0.12, gain=0.06))
        E.append(dict(kind='swish', t=c[k] - 0.2, dur=0.32, gain=0.08))
    return E

SPEC = dict(
    slug='s2-rain', title="What If It Didn't Stop Raining for 10 Years?", scene='scene.js',
    hot=['raining', 'ten', 'years', 'dry', 'inch', 'nine', 'days', 'oceans', 'refilling', 'before', 'million', 'rainier', 'dinosaurs', 'rain', 'nothing'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='puddle', bpm=78, seed=123, lufs=-30.0, dips=[], fx=0.85),
)
