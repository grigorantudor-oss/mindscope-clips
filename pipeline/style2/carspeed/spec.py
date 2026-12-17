# "What If Your Car Never Stopped Speeding Up?": red convertible on a synthwave highway. New: 'turbo' bed (climbs a
# semitone every two bars), speed-line streak wipe, engine / screech / sonic-boom SFX, a neon speedometer counter.
# Times from audio/words.json (~34.3 s). Speeds: 0-60 in 6 s => ~600 mph at 1 min, Mach 1 at ~77 s, Mach 3 ~4 min, orbit ~29 min.
def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

CSS = '''
.cg span .mk{background:#ff4fd8;color:#fff}
.stk .in{background:#fff6e8;color:#2b1450}.stk .in.pk{background:#ff4fd8;color:#fff}.stk .in.ylw{background:#ffd34d;color:#2b1450}
.stk .in.dk{background:#2b1450;color:#ffd34d}.stk .in.num{font-variant-numeric:tabular-nums}
.stk .in small{display:block;font-size:.34em;font-weight:800;margin-top:10px;letter-spacing:1px}
#s1{opacity:1;transform:rotate(-3deg)}
#you{background:#ffd34d}#nn{background:#9a5aff;color:#fff}
#bgw{background:linear-gradient(180deg,#1a0b3d 0%,#4a1670 30%,#a3307f 52%,#ff6f61 66%,#ffb36b 74%,#3a1660 75%,#2a1450 100%)}
#bgdots .d{opacity:.06}
#leak{background:radial-gradient(ellipse 60% 30% at 50% 66%,rgba(255,170,120,.35),transparent 70%)}
#vig{background:radial-gradient(ellipse 85% 70% at 50% 45%,transparent 60%,rgba(20,5,40,.55) 100%)}
#spd{position:absolute;left:690px;top:372px;width:330px;height:150px;border-radius:26px;background:#1a0b3d;border:6px solid #ff4fd8;
  box-shadow:0 0 30px rgba(255,79,216,.6);text-align:right;transform:rotate(2deg)}
#spd .sv{position:absolute;right:24px;top:6px;font:900 92px Rubik,Arial;color:#ffd34d;font-variant-numeric:tabular-nums;text-shadow:0 0 18px rgba(255,211,77,.7);opacity:0;transform-origin:100% 50%}#spd #sv0{opacity:1}
#spd small{position:absolute;right:26px;bottom:8px;font:800 26px Rubik,Arial;color:#ff9be8;letter-spacing:3px}
#wipe{position:absolute;left:0;top:0;width:2600px;height:1920px;transform:translateX(-2600px);
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.0) 0 22px,rgba(255,230,255,.55) 22px 26px,rgba(255,255,255,0) 26px 61px),
  linear-gradient(90deg,rgba(43,20,80,0) 0,#4a1670 12%,#ff4fd8 50%,#4a1670 88%,rgba(43,20,80,0) 100%)}
'''

HTML = '\n'.join([
    STK('s1', "WHAT IF YOUR CAR NEVER<br>STOPPED SPEEDING UP?", 60, 160, 'pk', 62, 'foot stuck on the gas'),
    STK('s1b', "WHAT IF YOUR CAR NEVER<br>STOPPED SPEEDING UP?", 60, 160, 'pk', 62, 'foot stuck on the gas'),
    '<div id="spd"><div class="sv" id="sv0">0</div><div class="sv" id="sv1">60</div><div class="sv" id="sv2">600</div><div class="sv" id="sv3">767</div><div class="sv" id="sv4">2,300</div><div class="sv" id="sv5">17,500</div><small>MPH</small></div>',
    STK('st1', '60 MPH', 120, 560, 'ylw', 120, 'in 6 seconds'),
    STK('st2', '600 MPH', 120, 560, 'pk', 120, 'as fast as a jet'),
    STK('st3', 'MAX ~150', 120, 560, 'dk', 120, 'most tires are rated for this'),
    STK('st4', 'BOOM!', 280, 560, 'ylw', 160, 'sound barrier'),
    STK('st5', 'MACH 3', 160, 560, 'pk', 140, 'hotter than an oven'),
    STK('st6', 'ORBIT', 260, 560, 'ylw', 150, 'about 17,500 mph'),
    LAB('ljet', 'jet', 'passenger jet', -170, -140),
    '<div id="wipe"></div>',
])

KEYS = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  const s = i => c['L' + i];
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const FRONT_A = [0, 2.25, 6.3, 0, 1.25, -2, 42], FRONT_B = [0.15, 2.2, 5.9, 0, 1.25, -2, 41];
  const HOST_A = [0.1, 1.75, 3.8, 0, 1.3, 0, 36], HOST_B = [-0.1, 1.72, 3.5, 0, 1.3, 0, 35];
  const LEO_A = [-0.8, 1.65, 2.6, -0.38, 1.35, 0, 30], LEO_B = [-0.75, 1.62, 2.4, -0.38, 1.35, 0, 29];
  shot(0, s(2), FRONT_A, FRONT_B, 'o');
  shot(s(2), s(3), [3.6, 1.3, 3.4, 0, 0.8, -0.4, 42], [3.2, 1.25, 2.9, 0, 0.8, -0.4, 40]);
  shot(s(3), s(4), LEO_A, LEO_B, 'o');
  shot(s(4), s(5), [-2.4, 2.3, 6.6, 1.3, 1.9, -1.0, 50], [-2.1, 2.2, 6.0, 1.3, 1.9, -1.0, 48]);
  shot(s(5), s(6), HOST_A, HOST_B, 'o');
  shot(s(6), s(7), [3.3, 1.0, 3.8, 0.6, 0.55, 0.5, 40], [3.0, 0.95, 3.4, 0.6, 0.55, 0.5, 38]);
  shot(s(7), s(8), LEO_B, LEO_A, 'o');
  shot(s(8), s(9), [5.2, 3.2, 7.8, 0, 0.9, -0.8, 48], [4.6, 2.9, 7.0, 0, 0.9, -0.8, 46]);
  shot(s(9), s(10), HOST_B, HOST_A, 'o');
  shot(s(10), s(11), [-2.6, 1.7, 4.2, 0, 0.8, 0, 40], [-2.3, 1.6, 3.8, 0, 0.8, 0, 39]);
  shot(s(11), s(12), LEO_A, LEO_B, 'o');
  shot(s(12), s(13), [0, 3.2, 9.0, 0, -0.5, -2, 50], [0, 6.5, 16.0, 0, -2.5, -2, 52]);
  shot(s(13), END + 0.004, [0, 1.9, 4.6, 0, 1.25, -2, 40], FRONT_A, 's');
  const R = s(13);
  add('set', [0, 0], [s(12) - 0.002, 0, 'l'], [s(12), 1, 'l'], [R - 0.002, 1, 'l'], [R, 0, 'l'], [END, 0]);
  add('dist', [0, 0], [wd(2, 'Sixty') - 0.4, 0, 'l'], [s(3), 40, 'i'], [s(4), 62, 'l'], [s(6), 62 + 6 * 55, 'l'], [s(8), 392 + 4.9 * 62, 'l'],
      [s(10), 696 + 5 * 68, 'l'], [s(12), 1036 + 5.6 * 72, 'l'], [R - 0.002, 1440 + 3.8 * 72, 'l'], [R, 0, 'l'], [END, 0]);
  add('vfx', [0, 0], [s(4) - 0.1, 0, 'l'], [s(4) + 0.6, 1], [R - 0.002, 1, 'l'], [R, 0, 'l'], [END, 0]);
  add('streak', [0, 0], [s(3), 0, 'l'], [s(4) + 0.4, 0.5], [s(8), 0.6], [s(8) + 0.5, 1], [R - 0.002, 1, 'l'], [R, 0, 'l'], [END, 0]);
  add('jet', [0, 0], [s(4) - 0.1, 0, 'l'], [wd(4, 'passenger') + 0.3, 1, 'o'], [s(5) + 0.5, 1], [s(6) - 0.002, 1, 'l'], [s(6), 0, 'l'], [END, 0]);
  add('smoke', [0, 0], [s(6) - 0.05, 0, 'l'], [s(6) + 0.5, 1], [s(7) + 0.3, 1], [s(8), 0, 'l'], [END, 0]);
  add('vcone', [0, 0], [wd(8, 'sound') - 0.1, 0, 'l'], [wd(8, 'barrier') + 0.2, 1, 'o'], [wd(8, 'Boom') + 0.3, 1], [s(9) + 0.3, 0], [END, 0]);
  add('ring', [0, 0], [wd(8, 'Boom') - 0.05, 0, 'l'], [wd(8, 'Boom') + 0.9, 1, 'o'], [END, 1]);
  add('heat', [0, 0], [s(10) - 0.05, 0, 'l'], [wd(10, 'hotter'), 1, 's'], [s(11) + 0.5, 1], [s(12) - 0.002, 0.25, 'l'], [R - 0.002, 0.25, 'l'], [R, 0, 'l'], [END, 0]);
  [1, 3, 5, 7, 9, 11, 13].forEach(i => add('l_ask', [c['L' + i] - 0.15, 0, 'l'], [c['L' + i] + 0.2, 1], [c['E' + i], 1], [c['E' + i] + 0.35, 0]));
  [2, 4, 6, 8, 10, 12].forEach(i => add('a_exp', [c['L' + i] - 0.1, 0, 'l'], [c['L' + i] + 0.25, 1], [c['E' + i], 1], [c['E' + i] + 0.3, 0]));
  add('a_jet', [0, 0], [wd(4, 'passenger') - 0.3, 0], [wd(4, 'passenger'), 1], [c.E4, 1], [c.E4 + 0.3, 0], [END, 0]);
  add('a_point', [0, 0], [wd(6, 'tires') - 0.3, 0], [wd(6, 'tires'), 1], [c.E6, 1], [c.E6 + 0.3, 0], [END, 0]);
  const B = wd(8, 'Boom');
  add('l_wow', [0, 0], [B - 0.01, 0, 'l'], [B, 1, 'l'], [B + 0.8, 1, 'l'], [B + 0.81, 0, 'l'], [wd(12, 'orbit') - 0.01, 0, 'l'], [wd(12, 'orbit'), 1, 'l'], [c.E12 + 0.2, 1, 'l'], [c.E12 + 0.21, 0, 'l'], [END, 0]);
  add('a_wow', [0, 0], [B + 0.03, 0, 'l'], [B + 0.04, 1, 'l'], [B + 0.85, 1, 'l'], [B + 0.86, 0, 'l'], [END, 0]);
'''

TL = r'''
  const wd = (line, w, n = 1) => { let k = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++k === n) return x.start; } return 0; };
  // speed-line streak wipe: a neon band of motion lines tears across the frame at each cut
  [c.L2, c.L3, c.L4, c.L5, c.L6, c.L7, c.L8, c.L9, c.L10, c.L11, c.L12, c.L13].forEach(t => {
    tl.fromTo('#wipe', { x: -2600 }, { x: 1080, duration: 0.36, ease: 'none', immediateRender: false }, t - 0.18);
  });
  tl.to('#s1', { opacity: 0, scale: 0.7, duration: 0.18 }, c.L2 - 0.3);
  stk('#s1b', END - 1.05, END + 1, -3);
    const sp = [[wd(2, 'Sixty') - 0.2, 0, 60, 1.6], [wd(4, 'Six') - 0.2, 60, 600, 1.2], [wd(8, 'sound'), 600, 767, 0.7], [wd(10, 'three'), 767, 2300, 1.0], [wd(12, 'orbit') - 0.4, 2300, 17500, 1.0], [c.L13 + 0.15, 17500, 0, 0.5]];
  let pv = 0;
  sp.forEach(([t0, a, b, d], i) => { const nv = i + 1 < 6 ? i + 1 : 0;
    tl.to('#sv' + pv, { opacity: 0, duration: 0.08 }, t0 + 0.12);
    tl.fromTo('#sv' + nv, { opacity: 0, scale: 0.6, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'back.out(3)', immediateRender: false }, t0 + 0.12); pv = nv; });
  sp.forEach(([t0]) => tl.fromTo('#spd', { scale: 1.12 }, { scale: 1, duration: 0.35, ease: 'back.out(3)', immediateRender: false }, t0));
  stk('#st1', wd(2, 'Sixty') - 0.05, c.L3 - 0.1, -4);
  stk('#st2', wd(4, 'Six') - 0.05, c.L5 - 0.1, 3);
  lab('#ljet', wd(4, 'passenger') + 0.25, wd(4, 'Six') - 0.1);
  stk('#st3', wd(6, 'hundred') - 0.05, c.L7 - 0.1, -3);
  stk('#st4', wd(8, 'Boom') - 0.03, c.L9 - 0.1, 4);
  stk('#st5', wd(10, 'hotter') - 0.05, c.L11 - 0.1, -3);
  stk('#st6', wd(12, 'orbit') - 0.05, c.L13 - 0.1, 3);
  shake(wd(8, 'Boom'), 22, 0.5); flash(wd(8, 'Boom'), 0.4); shake(wd(10, 'hotter'), 8, 0.6);
  punch(c.L4, 1.08); punch(wd(12, 'orbit'), 1.05);
'''

def events(c):
    import json
    W = json.load(open('/home/claude/style2/carspeed/audio/words.json'))
    def wd(line, w):
        for x in W['words']:
            if x['line'] == line and x['w'].lower().startswith(w.lower()): return x['start']
        raise KeyError(w)
    E = [dict(kind='engine', t=0.1, dur=1.2, gain=0.1, f0=45, f1=70)]
    E += [dict(kind='screech', t=wd(2, 'Sixty') - 0.45, dur=0.6, gain=0.12), dict(kind='engine', t=wd(2, 'Sixty') - 0.4, dur=2.4, gain=0.16, f0=55, f1=190)]
    E += [dict(kind='engine', t=c['L4'] - 0.1, dur=3.5, gain=0.14, f0=110, f1=320), dict(kind='wind', t=c['L4'], dur=3.5, gain=0.1)]
    E += [dict(kind='screech', t=c['L6'] + 0.05, dur=1.6, gain=0.16), dict(kind='crackle', t=wd(6, 'hundred'), gain=0.1)]
    E += [dict(kind='riser', t=wd(8, 'sound') - 0.9, dur=1.4, gain=0.12), dict(kind='sonicboom', t=wd(8, 'Boom') - 0.02, gain=0.42)]
    E += [dict(kind='engine', t=c['L10'], dur=3.2, gain=0.12, f0=160, f1=420), dict(kind='crackle', t=wd(10, 'hotter'), gain=0.14), dict(kind='fizz', t=wd(10, 'hotter'), dur=1.6, gain=0.12)]
    E += [dict(kind='riser', t=c['L12'] - 0.1, dur=1.6, gain=0.1), dict(kind='chime', t=wd(12, 'orbit'), gain=0.12)]
    E += [dict(kind='engine', t=c['L13'] + 0.1, dur=1.6, gain=0.12, f0=45, f1=120), dict(kind='pop2', t=c['end'] - 1.05, gain=0.12)]
    for k in ('L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'):
        E.append(dict(kind='swish', t=c[k] - 0.18, dur=0.34, gain=0.12))
    return E

SPEC = dict(
    slug='s2-carspeed', title="What If Your Car Never Stopped Speeding Up?", scene='scene.js',
    hot=['speeding', 'sixty', 'six', 'jet', 'hundred', 'tires', 'fifty', 'seventeen', 'sound', 'barrier', 'boom', 'three', 'hotter', 'oven', 'orbit', 'gas'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    you='LEO', nname='AVA',
    music=dict(gen='turbo', bpm=118, seed=77, lufs=-30.0, dips=[], fx=0.85),
)
