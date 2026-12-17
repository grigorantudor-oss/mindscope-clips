# "What If a Tsunami Hit Every Coast at Once?": globe studio / sailboat at sea / coast town on a hill. New: 'tide' bed,
# ripple-ring transition rising from the bottom edge, gull / jet / recede SFX. Ends on the safety tip (sea pulls back ->
# high ground). Times from audio/words.json (~38.1 s).
def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

CSS = '''
.cg span .mk{background:#1fa3d8;color:#fff}
.stk .in{background:#f4fbff;color:#10324a}.stk .in.bl{background:#1fa3d8;color:#fff}.stk .in.ylw{background:#ffd34d;color:#10324a}
.stk .in.gn{background:#1fa36a;color:#fff}.stk .in.dk{background:#10324a;color:#7fe0ff}
.stk .in small{display:block;font-size:.34em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#ffd34d}#nn{background:#1fa3d8;color:#fff}
#bgw{background:linear-gradient(180deg,#5fc0ef 0%,#a8e0f8 50%,#e8f8ff 100%)}
#bgdots .d{opacity:.1}
#leak{background:radial-gradient(ellipse 55% 35% at 85% 6%,rgba(255,250,220,.5),transparent 70%)}
#vig{background:radial-gradient(ellipse 85% 70% at 50% 45%,transparent 60%,rgba(10,50,80,.35) 100%)}
#wipe{position:absolute;left:0;top:0;width:1080px;height:1920px;clip-path:circle(0px at 540px 1920px);opacity:1;
  background:repeating-radial-gradient(circle at 540px 1920px,#0f6fa8 0 46px,#2f9fd8 46px 92px,#bfeaff 92px 104px,#2f9fd8 104px 150px)}
'''

HTML = '\n'.join([
    STK('s1', "WHAT IF ONE TSUNAMI HIT<br>EVERY COAST AT ONCE?", 60, 160, 'bl', 62, 'all at the same time'),
    STK('s1b', "WHAT IF ONE TSUNAMI HIT<br>EVERY COAST AT ONCE?", 60, 160, 'bl', 62, 'all at the same time'),
    STK('st1', 'UNDER 1 FOOT', 140, 200, 'bl', 110, 'out in the deep ocean'),
    STK('st2', '500+ MPH', 220, 200, 'ylw', 130, 'as fast as a jet'),
    STK('st3', '10 STORIES', 190, 200, 'dk', 130, 'in extreme cases'),
    STK('st4', '4 IN 10', 260, 200, 'bl', 150, 'of us live near the coast'),
    STK('st5', '2 DAYS', 270, 200, 'ylw', 150, 'to reach most coasts'),
    STK('st6', 'GO TO HIGH GROUND', 80, 200, 'gn', 92, 'if the sea suddenly pulls back'),
    LAB('lswell', 'swell', 'the tsunami', 170, -140),
    LAB('ljet', 'jet', 'jet plane', 160, 130),
    LAB('lbldg', 'bldg', '10-story building', -170, -110),
    LAB('limp', 'globe', 'asteroid impact', 160, -130),
    '<div id="wipe"></div>',
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const GL_A = [0, 1.55, 7.6, 0, 1.2, -0.3, 40], GL_B = [0.15, 1.52, 7.1, 0, 1.2, -0.3, 39];
  shot(0, s(2), GL_A, GL_B, 'o');
  shot(s(2), s(3), [3.0, 1.6, 6.4, 0, 0.6, 0, 44], [2.6, 1.5, 5.8, 0, 0.6, 0, 43]);
  shot(s(3), s(4), [-0.75, 1.4, 2.4, -0.3, 1.15, 0.15, 32], [-0.7, 1.38, 2.2, -0.3, 1.15, 0.15, 31], 'o');
  shot(s(4), s(5), [1.8, 1.0, 5.2, 0, 2.0, -2.0, 56], [1.6, 0.95, 4.8, 0, 2.05, -2.0, 56]);
  shot(s(5), s(6), [5.0, 2.55, 3.9, 5.2, 2.35, 0.1, 36], [5.05, 2.52, 3.6, 5.2, 2.35, 0.1, 35], 'o');
  shot(s(6), s(7), [7.8, 3.1, 7.0, 0, 1.5, 0.2, 46], [7.2, 3.0, 6.4, 0, 1.55, 0.2, 45]);
  shot(s(7), s(8), [-1.75, 1.5, 3.6, -1.05, 1.3, 0.1, 32], [-1.7, 1.48, 3.35, -1.05, 1.3, 0.1, 31], 'o');
  shot(s(8), s(9), [0, 1.35, 4.4, 0, 0.95, 0.3, 40], [0.1, 1.32, 4.1, 0, 0.95, 0.3, 39]);
  shot(s(9), s(10), [0.2, 1.6, 4.6, 0, 1.3, 0, 36], [-0.1, 1.58, 4.3, 0, 1.3, 0, 35], 'o');
  shot(s(10), s(11), [0.1, 1.9, 4.0, 0, 1.75, -0.35, 36], [0.05, 1.9, 3.7, 0, 1.75, -0.35, 35]);
  shot(s(11), s(12), [4.35, 2.7, 3.2, 4.85, 2.45, 0.15, 32], [4.4, 2.68, 2.95, 4.85, 2.45, 0.15, 31], 'o');
  shot(s(12), s(13), [5.9, 3.4, -2.6, 1.5, -0.3, 7.0, 50], [5.8, 3.3, -2.2, 1.5, -0.3, 7.0, 49]);
  shot(s(13), END + 0.004, [0, 1.55, 5.4, 0, 1.3, -0.3, 38], GL_A, 's');
  add('set', [0, 0], [s(2) - 0.002, 0, 'l'], [s(2), 1, 'l'], [s(5) - 0.002, 1, 'l'], [s(5), 2, 'l'], [s(7) - 0.002, 2, 'l'], [s(7), 0, 'l'],
      [s(11) - 0.002, 0, 'l'], [s(11), 2, 'l'], [s(13) - 0.002, 2, 'l'], [s(13), 0, 'l'], [END, 0]);
  add('coast', [0, 1], [s(2) - 0.1, 1], [s(2), 0, 'l'], [wd(8, 'coast') - 0.3, 0, 'l'], [wd(8, 'coast'), 1], [s(9) + 0.3, 1], [s(10), 0], [s(13), 0, 'l'], [s(13) + 0.8, 1], [END, 1]);
  add('grot', [0, 0.4], [s(10) - 0.1, 0.4, 'l'], [wd(10, 'asteroid'), 0.0, 's'], [s(13), 0.0, 'l'], [s(13) + 1.0, 0.4], [END, 0.4]);
  add('impact', [0, 0], [wd(10, 'asteroid') - 0.01, 0, 'l'], [wd(10, 'asteroid'), 1, 'l'], [s(11) - 0.01, 1, 'l'], [s(11), 0, 'l'], [END, 0]);
  add('ring', [0, 0], [wd(10, 'sent') - 0.01, 0, 'l'], [wd(10, 'days') + 0.4, 1, 'l'], [END, 1]);
  add('people', [0, 0], [wd(8, 'four') - 0.15, 0, 'l'], [wd(8, 'four') + 0.3, 1, 'b'], [s(9) - 0.02, 1], [s(9), 0, 'l'], [END, 0]);
  add('swell', [0, 0], [s(2) - 0.01, 0, 'l'], [s(2), 1, 'l'], [s(5), 1], [END, 1]);
  add('swx', [0, -12], [s(2), -12, 'l'], [wd(2, 'notice'), 0, 'l'], [s(5), 22, 'l'], [END, 22]);
  add('jetx', [0, -30], [s(4) - 0.01, -30, 'l'], [s(4), -24, 'l'], [c.E4 + 0.3, 24, 'l'], [END, 30]);
  add('wave', [0, 0], [s(5) - 0.01, 0, 'l'], [s(5), 0.08, 'l'], [wd(6, 'piles') - 0.2, 0.15, 'l'], [wd(6, 'piles') + 0.4, 0.45], [wd(6, 'taller') - 0.1, 0.5, 'l'], [wd(6, 'building') + 0.2, 1.0, 's'], [s(7), 1, 'l'], [s(7) + 0.01, 0, 'l'], [END, 0]);
  add('wavez', [0, 14], [s(5), 14, 'l'], [wd(6, 'slows'), 9, 'l'], [wd(6, 'piles') + 0.4, 4.5, 'o'], [wd(6, 'building') + 0.2, 2.6, 's'], [END, 2.6]);
  add('sealevel', [0, 0], [wd(12, 'pulls') - 0.2, 0, 'l'], [wd(12, 'back') + 0.6, 1, 's'], [s(13) - 0.01, 1, 'l'], [s(13), 0, 'l'], [END, 0]);
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('a_point', [0, 0], [wd(10, 'asteroid') - 0.3, 0], [wd(10, 'asteroid'), 1], [c.E10, 1], [c.E10 + 0.3, 0], [END, 0]);
  add('a_up', [0, 0], [wd(12, 'go') - 0.3, 0], [wd(12, 'go'), 1], [c.E12, 1], [c.E12 + 0.3, 0], [END, 0]);
  add('l_wow', [0, 0], [s(3) - 0.01, 0, 'l'], [s(3), 1, 'l'], [c.E3 + 0.2, 1, 'l'], [c.E3 + 0.21, 0, 'l'], [END, 0]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // ripple-ring transition: rings of water rise from the bottom edge and cover the frame, then drain away
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13].forEach(t => {
    tl.fromTo('#wipe', { clipPath: 'circle(0px at 540px 1920px)', opacity: 1 }, { clipPath: 'circle(2100px at 540px 1920px)', opacity: 1, duration: 0.22, ease: 'power2.in', immediateRender: false }, t - 0.26);
    tl.to('#wipe', { opacity: 0, duration: 0.14, ease: 'power1.out' }, t + 0.035);
  });
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.3);
  stk('#s1b', END - 1.05, END + 1, -3);
  lab('#lswell', c.L2 + 0.4, c.L3 - 0.15);
  stk('#st1', wd(2, 'foot') - 0.05, c.L3 + 0.6, -3);
  lab('#ljet', wd(4, 'jet') - 0.1, c.L5 - 0.15);
  stk('#st2', wd(4, 'five') - 0.05, c.L5 - 0.1, 3);
  lab('#lbldg', wd(6, 'taller') - 0.1, wd(6, 'ten') - 0.12);
  stk('#st3', wd(6, 'ten') - 0.05, c.L7 - 0.1, -3);
  stk('#st4', wd(8, 'four') - 0.05, c.L9 - 0.1, 3);
  lab('#limp', wd(10, 'asteroid') + 0.1, wd(10, 'sent') - 0.1);
  stk('#st5', wd(10, 'two') - 0.05, c.L11 - 0.1, -3);
  stk('#st6', wd(12, 'high') - 0.1, c.L13 - 0.1, 2);
  shake(wd(6, 'building') + 0.1, 12, 0.5); flash(wd(10, 'asteroid'), 0.35);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/tsunami/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='gull', t=0.4, gain=0.08), dict(kind='gull', t=c['L2'] + 0.6, gain=0.07), dict(kind='slosh', t=wd(2, 'notice'), gain=0.12)]
    E += [dict(kind='jetby', t=c['L4'] - 0.2, dur=3.6, gain=0.26)]
    E += [dict(kind='gull', t=c['L5'] + 0.3, gain=0.08), dict(kind='rumble', t=wd(6, 'piles') - 0.2, dur=2.6, gain=0.16), dict(kind='wave', t=wd(6, 'taller') - 0.4, dur=2.2, gain=0.3)]
    E += [dict(kind='bubble', t=wd(8, 'four'), gain=0.12), dict(kind='impact', t=wd(10, 'asteroid'), gain=0.3), dict(kind='riser', t=wd(10, 'sent'), dur=2.0, gain=0.1), dict(kind='chime', t=wd(10, 'two'), gain=0.1)]
    E += [dict(kind='recede', t=wd(12, 'pulls') - 0.2, dur=2.2, gain=0.22), dict(kind='stamp', t=wd(12, 'high') - 0.1, gain=0.14), dict(kind='gull', t=c['L13'] + 0.4, gain=0.07)]
    E += [dict(kind='pop2', t=c['end'] - 1.05, gain=0.1)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='splash', t=c[k] - 0.2, gain=0.07))
    return E

SPEC = dict(
    slug='s2-tsunami', title="What If a Tsunami Hit Every Coast at Once?", scene='scene.js',
    hot=['tsunami', 'coast', 'barely', 'foot', 'jet', 'five', 'hundred', 'piles', 'ten-', 'four', 'ten', 'dinosaur', 'asteroid', 'two', 'days', 'pulls', 'high', 'ground'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='tide', bpm=92, seed=303, lufs=-30.0, dips=[], fx=0.85),
)
