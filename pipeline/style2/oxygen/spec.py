# "What If All Oxygen Disappeared for 5 Seconds?": Leo & Ava on a pier plaza. New: 'breath' bed, bubble-pop wipe,
# crumble / ear-pop / rewind SFX, a 5-second countdown badge that ticks down through the clip and rewinds for the loop.
# Times from audio/words.json (~37.4 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#7fe0d8}
.stk .in{background:#fffaf0;color:#2b2140}.stk .in.tl{background:#1fa3a3;color:#fff}.stk .in.co{background:#ff7a59;color:#fff}
.stk .in.ylw{background:#ffd34d;color:#2b2140}.stk .in.num{font-variant-numeric:tabular-nums}
.stk .in small{display:block;font-size:.34em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#ff7a59}#nn{background:#1fa3a3;color:#fff}
#bgw{background:linear-gradient(180deg,#7fcfff 0%,#bfe8ff 45%,#effaff 100%)}
#bgdots .d{opacity:.1}
#leak{background:radial-gradient(ellipse 55% 35% at 85% 6%,rgba(255,250,220,.6),transparent 70%)}
#vig{background:radial-gradient(ellipse 85% 70% at 50% 45%,transparent 60%,rgba(20,60,90,.35) 100%)}
#cd{position:absolute;left:848px;top:372px;width:170px;height:170px;opacity:1}
#cd svg{position:absolute;left:0;top:0}
#cd .bg{fill:#fffaf0;stroke:#2b2140;stroke-width:8}
#cd .ring{fill:none;stroke:#1fa3a3;stroke-width:16;stroke-linecap:round;transform:rotate(-90deg);transform-origin:85px 85px;stroke-dasharray:408;stroke-dashoffset:0}
#cd .dg{position:absolute;left:0;top:22px;width:170px;text-align:center;font:900 88px Rubik,Arial;color:#2b2140;line-height:1;opacity:0}#cd #d5{opacity:1}
#cd small{position:absolute;left:0;top:114px;width:170px;text-align:center;font:800 22px Rubik,Arial;color:#2b2140;letter-spacing:2px}
#wipe{position:absolute;left:0;top:0;width:1080px;height:1920px;clip-path:circle(0px at 540px 960px);opacity:1;
  background:radial-gradient(circle at 40% 42%,#ffffff 0,#f2fcff 9%,#c9f0ff 30%,#9fe0f5 46%,#7fd0ea 54%,#b8a6ff 60%,#7fd0ea 66%)}
'''

HTML = '\n'.join([
    STK('s1', "WHAT IF ALL OXYGEN<br>VANISHED FOR 5 SECONDS?", 64, 160, 'tl', 62, 'even the oxygen in you'),
    STK('s1b', "WHAT IF ALL OXYGEN<br>VANISHED FOR 5 SECONDS?", 64, 160, 'tl', 62, 'even the oxygen in you'),
    '<div id="cd"><svg width="170" height="170"><circle class="bg" cx="85" cy="85" r="78"/><circle class="ring" cx="85" cy="85" r="65"/></svg><div class="dg" id="d0">0</div><div class="dg" id="d1">1</div><div class="dg" id="d2">2</div><div class="dg" id="d3">3</div><div class="dg" id="d4">4</div><div class="dg" id="d5">5</div><small>SEC</small></div>',
    STK('st1', '65%', 330, 230, 'tl', 150, 'of your body is oxygen'),
    STK('st2', '46%', 330, 230, 'co', 150, 'of the ground is oxygen'),
    STK('st3', 'DUST', 340, 230, 'ylw', 150, 'no oxygen, no rock'),
    STK('st4', 'ONLY H LEFT', 150, 230, 'tl', 104, 'hydrogen floats away'),
    STK('st5', '-21%', 330, 230, 'co', 150, 'air pressure'),
    STK('st6', 'POP!', 380, 640, 'ylw', 120),
    STK('st7', 'TOO LATE', 230, 230, 'co', 120, 'the damage is done'),
    LAB('lbuild', 'build', 'held by oxygen', -150, 120),
    LAB('lbaro', 'baro', 'air pressure', -160, -170),
    '<div id="wipe"></div>',
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const WIDE_A = [0, 2.0, 7.3, 0, 1.75, -1.6, 46], WIDE_B = [0.25, 1.95, 6.9, 0, 1.72, -1.6, 45];
  const HOST_A = [0.2, 1.55, 4.3, 0, 1.25, 0.3, 34], HOST_B = [-0.2, 1.5, 4.0, 0, 1.25, 0.3, 33];
  const LEO_A = [-0.9, 1.45, 2.9, -0.35, 1.3, 0.3, 30], LEO_B = [-0.8, 1.42, 2.65, -0.35, 1.3, 0.3, 29];
  shot(0, s(2), WIDE_A, WIDE_B, 'o');
  shot(s(2), s(3), [-1.1, 1.75, 4.9, -0.95, 1.65, 0.0, 40], [-1.0, 1.7, 4.5, -0.95, 1.65, 0.0, 38]);
  shot(s(3), s(4), LEO_A, LEO_B, 'o');
  shot(s(4), s(5), [1.15, 1.6, 5.4, 0.7, 1.0, 0.5, 40], [1.05, 1.5, 5.0, 0.7, 1.0, 0.5, 38]);
  shot(s(5), s(6), HOST_A, HOST_B, 'o');
  shot(s(6), s(7), [0.5, 1.0, 3.8, 0.4, 2.4, -5.5, 50], [0.8, 1.1, 3.3, 0.4, 2.3, -5.5, 48]);
  shot(s(7), s(8), LEO_B, LEO_A, 'o');
  shot(s(8), s(9), [-1.3, 1.9, 2.9, 4.0, 0.5, 0.3, 52], [-1.0, 2.2, 2.5, 4.0, 1.5, 0.3, 50]);
  shot(s(9), s(10), HOST_B, HOST_A, 'o');
  shot(s(10), s(11), [1.05, 1.7, 4.8, 1.2, 1.55, 0.35, 40], [0.95, 1.68, 4.4, 1.2, 1.55, 0.35, 39]);
  shot(s(11), s(12), LEO_A, LEO_B, 'o');
  shot(s(12), s(13), [0, 4.3, 9.4, 0, 1.0, -2.8, 48], [0.35, 3.9, 8.8, 0, 1.0, -2.8, 47]);
  shot(s(13), END + 0.004, [0, 3.0, 6.0, 0, 1.6, -0.8, 40], WIDE_A, 's');
  const R = s(13), RE = s(13) + 1.15;   // rewind window
  add('chart1', [0, 0], [wd(2, 'body') - 0.12, 0, 'l'], [wd(2, 'body') + 0.35, 1, 'b'], [c.E3 + 0.1, 1], [s(4) - 0.01, 0, 'l'], [END, 0]);
  add('chart2', [0, 0], [wd(4, 'half') - 0.12, 0, 'l'], [wd(4, 'half') + 0.35, 1, 'b'], [c.E5, 1], [s(6) - 0.01, 0, 'l'], [END, 0]);
  add('crumble', [0, 0], [wd(6, 'Buildings') - 0.15, 0, 'l'], [wd(6, 'dust') + 0.5, 1, 's'], [R, 1, 'l'], [RE, 0, 's'], [END, 0]);
  add('dustfade', [0, 1], [s(12), 1], [s(12) + 1.2, 0.35], [R, 0.35, 'l'], [RE, 1, 'l'], [END, 1]);
  add('sea', [0, 1], [wd(8, 'Water') + 0.2, 1, 'l'], [wd(8, 'floats') + 0.4, 0, 's'], [R, 0, 'l'], [RE, 1, 's'], [END, 1]);
  add('hyd', [0, 0], [wd(8, 'Water') + 0.3, 0, 'l'], [wd(8, 'hydrogen') + 0.2, 1, 's'], [s(9) + 0.3, 1], [s(10), 0, 'l'], [END, 0]);
  add('baro', [0, 0], [s(10) - 0.06, 0, 'l'], [s(10) + 0.3, 1, 'b'], [s(11) - 0.02, 1], [s(11), 0, 'l'], [END, 0]);
  add('press', [0, 1], [wd(10, 'drops') - 0.05, 1, 'l'], [wd(10, 'fifth') + 0.25, 0, 'o'], [END, 0]);
  add('pop', [0, 0], [wd(10, 'pop') - 0.05, 0, 'l'], [wd(10, 'pop') + 0.6, 1, 'l'], [END, 1]);
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('l_hands', [0, 0], [s(3) - 0.1, 0, 'l'], [s(3) + 0.25, 1], [c.E3 + 0.1, 1], [c.E3 + 0.4, 0], [END, 0]);
  add('a_point', [0, 0], [wd(8, 'hydrogen') - 0.3, 0], [wd(8, 'hydrogen'), 1], [c.E8, 1], [c.E8 + 0.3, 0], [END, 0]);
  const P0 = wd(10, 'pop') - 0.02;
  add('l_wow', [0, 0], [P0 - 0.01, 0, 'l'], [P0, 1, 'l'], [P0 + 0.9, 1, 'l'], [P0 + 0.91, 0, 'l'], [END, 0]);
  add('a_wow', [0, 0], [P0 + 0.05, 0, 'l'], [P0 + 0.06, 1, 'l'], [P0 + 0.95, 1, 'l'], [P0 + 0.96, 0, 'l'], [END, 0]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // bubble-pop wipe: a soap bubble swells over the frame, the cut happens behind it, then it pops
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13].forEach(t => {
    tl.fromTo('#wipe', { clipPath: 'circle(0px at 540px 960px)', opacity: 1 }, { clipPath: 'circle(1200px at 540px 960px)', opacity: 1, duration: 0.2, ease: 'power2.in', immediateRender: false }, t - 0.24);
    tl.to('#wipe', { opacity: 0, duration: 0.12, ease: 'power1.out' }, t + 0.035);
  });
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.3);
  stk('#s1b', END - 1.05, END + 1, -3);
  // countdown 5 -> 0 through the clip, rewinds to 5 on "Let's try that again"
  const steps = [[c.L2, 4], [c.L4, 3], [wd(6, 'Buildings'), 2], [c.L8, 1], [wd(12, 'back'), 0], [c.L13 + 0.6, 5]];
  let prev = 5;
  steps.forEach(([t, v]) => { tl.to('#d' + prev, { opacity: 0, duration: 0.1 }, t);
    tl.fromTo('#d' + v, { opacity: 0, scale: 1.7 }, { opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(3)', immediateRender: false }, t);
    tl.to('#cd .ring', { strokeDashoffset: 408 * (1 - v / 5), duration: v === 5 ? 0.6 : 0.35, ease: 'power2.out' }, v === 5 ? t - 0.5 : t); prev = v; });
  stk('#st1', wd(2, 'sixty') - 0.05, c.E3 + 0.1, -4);
  stk('#st2', wd(4, 'half') - 0.05, c.L5 + 0.6, 3);
  lab('#lbuild', wd(6, 'Rock') + 0.2, wd(6, 'Buildings') - 0.1);
  stk('#st3', wd(6, 'dust') - 0.05, c.L7 - 0.1, -3);
  stk('#st4', wd(8, 'hydrogen') - 0.05, c.L9 - 0.1, 3);
  lab('#lbaro', c.L10 + 0.35, wd(10, 'Your') - 0.1);
  stk('#st5', wd(10, 'fifth') - 0.05, wd(10, 'pop') - 0.1, -3);
  stk('#st6', wd(10, 'pop') - 0.03, c.L11 - 0.1, 6);
  stk('#st7', wd(12, 'gone') - 0.1, c.L13 - 0.1, -3);
  shake(wd(6, 'crumble'), 14, 0.6); shake(wd(10, 'pop'), 10, 0.3);
  flash(wd(12, 'back'), 0.45); flash(0.4, 0.25);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/oxygen/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='thump', t=0.05, gain=0.14), dict(kind='tick', t=0.4, gain=0.08)]
    for t in (c['L2'], c['L4'], wd(6, 'Buildings'), c['L8'], c['L10'] + 0.2, wd(12, 'back')):
        E.append(dict(kind='tick', t=t, gain=0.12)); E.append(dict(kind='tick', t=t + 0.12, gain=0.07))
    E += [dict(kind='bubble', t=wd(2, 'sixty'), gain=0.12), dict(kind='boing', t=c['L3'] + 0.05, gain=0.1), dict(kind='bubble', t=wd(4, 'half'), gain=0.12, f0=520)]
    E += [dict(kind='crumble', t=wd(6, 'Buildings') - 0.1, dur=2.2, gain=0.34), dict(kind='rumble', t=wd(6, 'crumble'), dur=1.6, gain=0.16), dict(kind='stamp', t=wd(6, 'dust'), gain=0.14)]
    E += [dict(kind='trickle', t=wd(8, 'Water') + 0.2, dur=2.0, gain=0.12), dict(kind='fizz', t=wd(8, 'hydrogen') - 0.2, dur=2.6, gain=0.2)]
    E += [dict(kind='scaledown', t=wd(10, 'drops'), gain=0.12), dict(kind='earpop', t=wd(10, 'pop'), gain=0.34), dict(kind='earpop', t=wd(10, 'pop') + 0.09, gain=0.2)]
    E += [dict(kind='chime', t=wd(12, 'back'), gain=0.12), dict(kind='stamp', t=wd(12, 'gone') - 0.1, gain=0.14)]
    E += [dict(kind='rewind', t=c['L13'] + 0.05, dur=1.1, gain=0.2), dict(kind='pop2', t=c['end'] - 1.05, gain=0.12)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='bubble', t=c[k] - 0.24, gain=0.06, f0=900))
        E.append(dict(kind='pop2', t=c[k] + 0.035, gain=0.08))
    return E

SPEC = dict(
    slug='s2-oxygen', title="What If All Oxygen Disappeared for 5 Seconds?", scene='scene.js',
    hot=['oxygen', 'five', 'seconds', 'sixty-', 'percent', 'ground', 'crumble', 'dust', 'hydrogen', 'floats', 'pressure', 'fifth', 'pop', 'gone'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='breath', bpm=90, seed=211, lufs=-30.0, dips=[], fx=0.85),
)
