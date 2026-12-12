# "What Happens If You Stop Eating for 3 Days": sunny kitchen world, music-box waltz, clock-sweep transitions. Times from audio/words.json (35.2 s).
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

CSS = '''
.cg span .mk{background:#ffb84d}
.stk .in{background:#ffb84d}.stk .in.lilac{background:#cdb7ee}.stk .in.blue{background:#7fc8ff}.stk .in.cream{background:#fff6ec}
#you{background:#7fc8ff}
#bgw{background:radial-gradient(ellipse 85% 60% at 50% 38%,#fff6ec 0%,#e6d6fb 50%,#b79ae0 100%)}
#leak{background:radial-gradient(ellipse 60% 40% at 80% 8%,rgba(255,220,120,.5),transparent 70%),radial-gradient(ellipse 50% 35% at 10% 90%,rgba(180,140,255,.35),transparent 70%)}
#vig{background:radial-gradient(ellipse 78% 62% at 50% 44%,transparent 58%,rgba(60,30,90,.42) 100%)}
#cw{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible}
#days{position:absolute;left:0;right:0;top:120px;text-align:center;opacity:0}
#days .d{display:inline-block;margin:0 10px;padding:12px 28px;border-radius:999px;background:#fff6ec;border:6px solid #2b2140;box-shadow:0 7px 0 #2b2140;font-weight:900;font-size:40px;color:#2b2140;opacity:.45}
.drop{position:absolute;width:44px;height:58px;border-radius:50% 50% 50% 50% / 62% 62% 40% 40%;background:#7fc8ff;border:5px solid #2b2140;opacity:0}
'''

GAUGE = '''<div class="pan" id="gauge" style="left:600px;top:470px"><div class="card" style="width:420px;height:300px;background:#fff6ec">
<svg width="420" height="300" viewBox="0 0 420 300">
<text x="210" y="56" text-anchor="middle" font-size="36" font-weight="900" fill="#2b2140">BRAIN FUEL</text>
<path d="M60 240 A150 150 0 0 1 210 90" fill="none" stroke="#5ab8ff" stroke-width="40"/>
<path d="M210 90 A150 150 0 0 1 360 240" fill="none" stroke="#ff8a2a" stroke-width="40"/>
<text x="92" y="286" text-anchor="middle" font-size="26" font-weight="900" fill="#2b7fc8">SUGAR</text>
<text x="330" y="286" text-anchor="middle" font-size="26" font-weight="900" fill="#d8621a">KETONES</text>
<g id="needle"><line x1="210" y1="240" x2="210" y2="110" stroke="#2b2140" stroke-width="12" stroke-linecap="round"/></g>
<circle cx="210" cy="240" r="20" fill="#2b2140"/></svg></div></div>'''

HUNGER = '''<div class="pan" id="hung" style="left:90px;top:200px"><div class="card" style="width:900px;height:430px;background:#fff6ec">
<svg width="900" height="430" viewBox="0 0 900 430">
<text x="450" y="70" text-anchor="middle" font-size="54" font-weight="900" fill="#2b2140">HUNGER</text>
<line x1="60" y1="330" x2="850" y2="330" class="ink" style="stroke-width:6"/>
<path id="hw" d="M60 320 C120 320 140 140 190 140 C240 140 260 320 320 320 C380 320 400 120 450 120 C500 120 520 320 580 320 C640 320 660 130 710 130 C760 130 780 320 850 320" fill="none" stroke="#ff7a59" stroke-width="14" stroke-linecap="round"/>
<text x="190" y="385" text-anchor="middle" font-size="30" font-weight="900" fill="#2b2140">BREAKFAST</text>
<text x="450" y="385" text-anchor="middle" font-size="30" font-weight="900" fill="#2b2140">LUNCH</text>
<text x="710" y="385" text-anchor="middle" font-size="30" font-weight="900" fill="#2b2140">DINNER</text></svg></div></div>'''

QUART = '''<div class="pan" id="quart" style="left:560px;top:250px"><div class="card" style="width:440px;height:470px;background:#fff6ec">
<svg width="440" height="470" viewBox="0 0 440 470">
<text x="220" y="62" text-anchor="middle" font-size="40" font-weight="900" fill="#2b2140">BRAIN FUEL</text>
<circle cx="220" cy="250" r="140" fill="#5ab8ff" stroke="#2b2140" stroke-width="8"/>
<circle id="qarc" cx="220" cy="250" r="70" fill="none" stroke="#ff8a2a" stroke-width="140" transform="rotate(-90 220 250)" stroke-dasharray="110 440" stroke-dashoffset="110"/>
<circle cx="220" cy="250" r="140" fill="none" stroke="#2b2140" stroke-width="8"/>
<text x="220" y="448" text-anchor="middle" font-size="44" font-weight="900" fill="#d8621a">~1/4 KETONES</text></svg></div></div>'''

DOC = '''<div class="pan" id="doc" style="left:120px;top:230px"><div class="card" style="width:840px;height:560px;background:#fff6ec">
<svg width="840" height="560" viewBox="0 0 840 560">
<text x="420" y="92" text-anchor="middle" font-size="54" font-weight="900" fill="#2b2140">NOT SAFE FOR EVERYONE</text>
<path d="M330 150 C300 230 310 300 370 320 C430 300 440 230 410 150" class="ink" style="stroke-width:14"/>
<path d="M370 320 C370 400 450 430 500 390 C540 360 530 300 500 290" class="ink" style="stroke-width:14"/>
<circle cx="500" cy="270" r="34" fill="#7fc8ff" stroke="#2b2140" stroke-width="10"/>
<circle cx="330" cy="146" r="12" fill="#2b2140"/><circle cx="410" cy="146" r="12" fill="#2b2140"/>
<text x="420" y="510" text-anchor="middle" font-size="52" font-weight="900" fill="#e8573f">TALK TO A DOCTOR FIRST</text></svg></div></div>'''

DROPS = ''.join(f'<div class="drop" id="dr{i}" style="left:{300 + i * 95}px;top:{900 + (i % 2) * 70}px"></div>' for i in range(6))

HTML = '\n'.join([
    STK('s1', '3 DAYS, NO FOOD?', 110, 250, '', 80, 'what your brain does'), STK('s1b', '3 DAYS, NO FOOD?', 110, 250, '', 80, 'what your brain does'),
    GAUGE,
    STK('s2', '?!', 620, 300, 'cream', 130),
    '<div id="days"><span class="d" id="d1">DAY 1</span><span class="d" id="d2">DAY 2</span><span class="d" id="d3">DAY 3</span></div>',
    LAB('lliv', 'liver', 'liver', -170, -230), LAB('lsug', 'liver', 'stored sugar', 200, -330),
    STK('s24', '<span id="hrs">0</span> HOURS', 560, 300, 'lilac', 84),
    HUNGER,
    STK('s7', '?', 640, 330, 'cream', 130),
    LAB('lfat', 'fat', 'fat', 170, 200), LAB('lket', 'liver', 'ketones', -160, -300),
    LAB('lmus', 'muscle', 'muscle', 170, -220),
    QUART,
    STK('s11', 'QUICK DROP?', 330, 300, 'cream', 84), STK('s12', 'MOSTLY WATER', 270, 300, 'blue', 84), DROPS,
    DOC,
    '<svg id="cw" viewBox="0 0 1080 1920"><path id="cwp" d="" fill="#5e467f"/><path id="cwh" d="" stroke="#fff6ec" stroke-width="18" stroke-linecap="round"/></svg>',
])

KEYS = r'''
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const far = (c, k) => [c[3] + (c[0] - c[3]) * k, c[4] + (c[1] - c[4]) * k, c[5] + (c[2] - c[5]) * k, c[3], c[4], c[5], c[6]];
  const HERO_A = far([-0.7, 1.5, 2.5, 0, 1.3, 0.08, 30], 1.45), HERO_B = far([-0.55, 1.47, 2.1, 0, 1.32, 0.08, 29], 1.5);
  const TOR_A = far([-0.45, 1.15, 2.1, -0.03, 0.8, 0.06, 30], 2.0), TOR_B = far([-0.35, 1.13, 1.85, -0.03, 0.8, 0.06, 29], 2.1);
  const HEAD_A = far([-0.45, 1.5, 1.9, 0, 1.36, 0.06, 28], 1.95), HEAD_B = far([-0.35, 1.48, 1.7, 0, 1.36, 0.06, 27], 2.05);
  shot(0, 3.25, HERO_A, HERO_B, 'o');
  shot(3.25, 5.2, far([0.35, 1.45, 1.9, 0, 1.36, 0.08, 30], 1.9), far([0.28, 1.43, 1.7, 0, 1.36, 0.08, 29], 2.0), 'o');
  shot(5.2, 7.0, [2.7, 2.5, 5.6, 0.1, 1.15, -0.9, 40], [2.3, 2.3, 5.0, 0.1, 1.15, -0.9, 39]);
  shot(7.0, 10.4, TOR_A, TOR_B);
  shot(10.4, 13.05, far([-0.6, 1.15, 1.55, -0.1, 0.8, 0.06, 28], 2.1), far([-0.5, 1.13, 1.4, -0.1, 0.8, 0.06, 27], 2.2));
  shot(13.05, 16.65, far([0.45, 1.4, 2.5, 0.03, 1.05, 0.05, 32], 1.8), far([0.35, 1.38, 2.2, 0.03, 1.05, 0.05, 31], 1.9));
  shot(16.65, 18.5, far([0.6, 1.45, 2.8, 0, 1.15, 0.1, 32], 1.7), far([0.5, 1.43, 2.5, 0, 1.18, 0.1, 31], 1.75), 'o');
  shot(18.5, 20.85, TOR_B, TOR_A);
  shot(20.85, 23.55, far([1.5, 1.3, 1.7, 0.05, 0.85, 0.25, 32], 1.8), far([1.35, 1.28, 1.55, 0.05, 0.85, 0.22, 31], 1.9));
  shot(23.55, 26.85, HEAD_A, HEAD_B);
  shot(26.85, 30.15, far([2.35, 1.5, 3.0, 1.75, 1.15, 0.55, 34], 2.1), far([2.25, 1.45, 2.7, 1.75, 1.1, 0.55, 33], 2.2));
  shot(30.15, 34.25, [2.6, 2.3, 5.2, 0.2, 1.1, -0.6, 40], [2.3, 2.1, 4.7, 0.2, 1.1, -0.6, 39]);
  shot(34.25, END + 0.004, far([-0.55, 1.45, 1.9, 0, 1.32, 0.08, 28], 1.45), HERO_A, 's');
  // hook state (frame 0 + loop end): head x-ray, brain glowing blue, daylight, DAY 3 on the fridge
  add('xrayH', [0, 1, 'l'], [3.248, 1, 'l'], [3.25, 0, 'l'], [23.548, 0, 'l'], [23.55, 1, 'l'], [26.848, 1, 'l'], [26.85, 0, 'l'], [34.248, 0, 'l'], [34.25, 1, 'l']);
  add('bfuel', [0, 0], [2.3, 0, 'l'], [2.75, 1, 'o'], [3.248, 1, 'l'], [3.25, 0, 'l'], [24.6, 0, 'l'], [25.4, 0.45, 's'], [26.848, 0.45, 'l'], [26.85, 0, 'l']);
  add('ketoflow', [0, 0], [2.3, 0, 'l'], [2.6, 1], [3.248, 1, 'l'], [3.25, 0, 'l'], [18.5, 0, 'l'], [19.9, 0, 'l'], [20.3, 1], [20.848, 1, 'l'], [20.85, 0, 'l'], [24.6, 0, 'l'], [25.0, 1], [26.848, 1, 'l'], [26.85, 0, 'l']);
  add('day', [0, 3, 'l'], [5.198, 3, 'l'], [5.2, 1, 'l'], [16.648, 1, 'l'], [16.65, 2, 'l'], [23.548, 2, 'l'], [23.55, 3, 'l']);
  add('sun', [0, 1], [10.4, 1, 'l'], [12.9, 0.1, 's'], [13.048, 0.1, 'l'], [13.05, 1, 'l'], [16.648, 1, 'l'], [16.65, 0.1, 'l'], [18.498, 0.1, 'l'], [18.5, 1, 'l']);
  add('clock', [0, 10], [7.0, 10, 'l'], [12.95, 34, 's'], [16.6, 44, 's'], [26.8, 58, 's'], [END, 58, 'l']);
  // day 1: torso x-ray, sugar from the liver to the brain, store drains to almost nothing by 24 h
  add('xray', [0, 0], [6.998, 0, 'l'], [7.0, 1, 'l'], [13.048, 1, 'l'], [13.05, 0.75, 'l'], [16.648, 0.75, 'l'], [16.65, 0, 'l'], [18.498, 0, 'l'], [18.5, 1, 'l'], [20.848, 1, 'l'], [20.85, 0.6, 'l'], [23.548, 0.6, 'l'], [23.55, 0, 'l']);
  add('sugarflow', [0, 0], [8.3, 0, 'l'], [8.7, 1], [12.4, 1], [13.0, 0.15], [16.648, 0.15, 'l'], [16.65, 0, 'l'], [21.0, 0, 'l'], [22.9, 0, 'l'], [23.2, 0.8], [23.548, 0.8, 'l'], [23.55, 0, 'l']);
  add('store', [0, 1], [10.6, 1, 'l'], [12.5, 0.12, 's']);
  add('livglow', [0, 0], [9.7, 0, 'l'], [10.0, 1], [10.4, 0.3], [19.1, 0.3, 'l'], [19.4, 1], [20.85, 0.3], [22.9, 0.3, 'l'], [23.1, 1], [23.55, 0.3]);
  // hunger waves (3 meal peaks drawn in the panel)
  [13.75, 14.85, 15.8].forEach(t => add('growl', [t - 0.15, 0, 'l'], [t, 1, 'o'], [t + 0.6, 0, 's']));
  add('hold', [0, 0], [13.4, 0, 'l'], [13.75, 1, 'o'], [16.3, 1], [16.6, 0]);
  // YOU reactions
  add('wide', [0, 0], [3.45, 0, 'l'], [3.6, 1, 'o'], [5.0, 1], [5.2, 0]);
  add('headH', [0, 0], [3.5, 0, 'l'], [3.9, 1, 'o'], [5.0, 1], [5.198, 0, 'l']);
  add('shrug', [0, 0], [16.9, 0, 'l'], [17.3, 1, 'b'], [18.3, 1], [18.498, 0, 'l']);
  // fat -> liver -> ketones; muscle -> liver -> sugar
  add('fatburn', [0, 0], [18.6, 0, 'l'], [20.0, 1, 's']); add('fatflow', [0, 0], [18.6, 0, 'l'], [18.9, 1], [20.848, 1, 'l'], [20.85, 0, 'l']);
  add('xrayL', [0, 0], [20.848, 0, 'l'], [20.85, 1, 'l'], [23.548, 1, 'l'], [23.55, 0, 'l']);
  add('musglow', [0, 0], [21.3, 0, 'l'], [21.6, 1], [23.55, 0.4]); add('musflow', [0, 0], [21.9, 0, 'l'], [22.3, 1], [23.548, 1, 'l'], [23.55, 0, 'l']);
  // the scale + water, then sipping water at the table
  add('stand', [0, 0, 'l'], [26.848, 0, 'l'], [26.85, 1, 'l'], [30.148, 1, 'l'], [30.15, 0, 'l']);
  add('scr', [0, 0], [27.3, 0, 'l'], [27.4, 1], [29.9, 1], [30.1, 0]);
  add('sip', [0, 0], [31.0, 0, 'l'], [31.6, 1, 's'], [32.8, 1], [33.6, 0, 's']);
  add('kick', [0, 0]); [2.34, 27.95].forEach(t => add('kick', [t - 0.001, 0, 'l'], [t, 0.7, 'l'], [t + 0.3, 0, 'o']));
'''

TL = r'''
  // clock-sweep transition: a plum pie sweeps closed (clockwise) before t, then sweeps open after t
  const CX = 540, CY = 960, RR = 1500, cwp = document.getElementById('cwp'), cwh = document.getElementById('cwh');
  const pt = a => [CX + RR * Math.sin(a), CY - RR * Math.cos(a)];
  function sector(a0, a1) { if (a1 - a0 < 0.001) return ''; if (a1 - a0 > 6.28) a1 = a0 + 6.2831;
    const p0 = pt(a0), p1 = pt(a1); return `M${CX} ${CY} L${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${RR} ${RR} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Z`; }
  function handAt(a) { const p = [CX + 2200 * Math.sin(a), CY - 2200 * Math.cos(a)]; return `M${CX} ${CY} L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }
  const WIPES = [5.2, 13.05, 16.65, 23.55, 26.85, 30.15], WD = 0.24, wp = { v: 0 };
  function wipeAt(tt) { let d = '', h = '';
    WIPES.forEach(w => { if (tt > w - WD && tt < w) { const a = 6.2832 * gsap.parseEase('power1.in')((tt - (w - WD)) / WD); d = sector(0, a); h = handAt(a); }
      else if (tt >= w && tt < w + WD) { const a = 6.2832 * gsap.parseEase('power1.out')((tt - w) / WD); d = sector(a, 6.2832); h = handAt(a); } });
    cwp.setAttribute('d', d); cwh.setAttribute('d', h); }
  tl.fromTo(wp, { v: 0 }, { v: END, duration: END, ease: 'none', onUpdate: () => wipeAt(wp.v) }, 0);

  [3.25, 7.0, 10.4, 18.5, 20.85, 34.25].forEach((t, i) => whip(t, i % 2 ? -1 : 1));
  // hook: sticker + gauge needle swings sugar -> ketones on "switches"
  tl.set('#s1', { opacity: 1, scale: 1, rotation: -4 }, 0); tl.fromTo('#s1', { scale: 1 }, { scale: 1.12, duration: 0.12, yoyo: true, repeat: 1 }, 2.34); tl.to('#s1', { opacity: 0, scale: 0.6, duration: 0.18 }, 3.08);
  tl.set('#gauge', { opacity: 1, scale: 1, rotation: 3 }, 0); tl.set('#needle', { rotation: -62, svgOrigin: '210 240' }, 0);
  tl.to('#needle', { rotation: 62, svgOrigin: '210 240', duration: 0.5, ease: 'back.out(2.5)' }, 2.34); tl.to('#gauge', { opacity: 0, y: -80, duration: 0.2 }, 3.08);
  warm(2.4, 0.6); flash(2.36, 0.25);
  stk('#s2', 3.55, 5.05, 8);
  // day ribbon
  tl.fromTo('#days', { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.35, ease: 'back.out(2)' }, 5.4); tl.to('#days', { opacity: 0, duration: 0.2 }, 30.0);
  [['#d1', 7.04], ['#d2', 16.7], ['#d3', 23.6]].forEach(([id, t], i, arr) => { tl.to(id, { opacity: 1, background: '#ffb84d', scale: 1.12, duration: 0.25, ease: 'back.out(3)' }, t);
    if (i < 2) tl.to(id, { opacity: 0.45, background: '#fff6ec', scale: 1, duration: 0.2 }, arr[i + 1][1]); });
  lab('#lliv', 9.9, 12.95); lab('#lsug', 8.5, 10.35);
  stk('#s24', 10.8, 12.95, -5); count('hrs', 0, 24, 10.85, 1.4, v => Math.round(v));
  pan('#hung', 13.15, 16.55, { y: -200 }); draw('#hw', 13.4, 2.4);
  stk('#s7', 17.0, 18.4, -8);
  lab('#lfat', 18.65, 20.8); lab('#lket', 19.95, 20.8);
  lab('#lmus', 21.35, 23.45);
  pan('#quart', 24.5, 26.75, { y: 200 }); tl.fromTo('#qarc', { strokeDashoffset: 110 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.out' }, 25.4);
  stk('#s11', 27.2, 28.45, -5); stk('#s12', 29.0, 30.05, 4);
  for (let i = 0; i < 6; i++) { tl.fromTo('#dr' + i, { opacity: 0, y: -60, scale: 0.4 }, { opacity: 1, y: 260 + 40 * (i % 3), scale: 1, duration: 0.7, ease: 'power1.in' }, 28.6 + 0.12 * i); tl.to('#dr' + i, { opacity: 0, duration: 0.15 }, 29.35 + 0.12 * i); }
  pan('#doc', 30.35, 34.1, { y: 260 });
  tl.fromTo('#w3wrap', { filter: 'blur(0px)' }, { filter: 'blur(8px)', duration: 0.3, immediateRender: false }, 30.35); tl.to('#w3wrap', { filter: 'blur(0px)', duration: 0.15 }, 34.1);
  // back to the hook state for the loop
  tl.fromTo('#s1b', { opacity: 0, scale: 0.3, rotation: -30 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.3, ease: 'back.out(3)', immediateRender: false }, 34.5);
  tl.fromTo('#gauge', { opacity: 0, y: 0, scale: 0.4 }, { opacity: 1, y: 0, scale: 1, rotation: 3, duration: 0.3, ease: 'back.out(3)', immediateRender: false }, 34.6);
  tl.set('#needle', { rotation: -62, svgOrigin: '210 240' }, 34.5);
'''

def events(c):
    E = [dict(kind='fridge', t=t, dur=3.0, gain=0.05) for t in [0.0, 5.2, 16.65, 30.15]]
    E += [dict(kind='impact', t=0.0, gain=0.22), dict(kind='chimeclock', t=0.1, gain=0.16), dict(kind='riser', t=1.6, dur=0.7, gain=0.14), dict(kind='fizz', t=2.34, dur=0.9, gain=0.2), dict(kind='impact', t=2.36, gain=0.25)]
    E += [dict(kind='boing', t=3.55, gain=0.26), dict(kind='bubble', t=5.45, gain=0.2, f0=600)]
    E += [dict(kind='tick', t=round(5.5 + k * 0.36, 3), gain=0.08) for k in range(4)]
    E += [dict(kind='scribble', t=t, dur=0.3, gain=0.15) for t in [8.5, 9.9, 18.65, 19.95, 21.35]]
    E += [dict(kind='bubble', t=8.8 + 0.25 * k, gain=0.1, f0=900 + 60 * k) for k in range(5)]
    E += [dict(kind='ratchet', t=10.8, dur=1.5, gain=0.14), dict(kind='bwoop', t=12.4, gain=0.22)]
    E += [dict(kind='growl', t=t - 0.1, dur=0.9, gain=0.34) for t in [13.75, 14.85, 15.8]] + [dict(kind='scribble', t=13.4, dur=2.4, gain=0.1)]
    E += [dict(kind='boing', t=17.0, gain=0.24), dict(kind='tick', t=17.8, gain=0.08)]
    E += [dict(kind='fizz', t=19.9, dur=1.0, gain=0.18), dict(kind='bubble', t=18.7, gain=0.2, f0=420)]
    E += [dict(kind='creak', t=21.3, dur=0.8, gain=0.12), dict(kind='bubble', t=22.95, gain=0.18, f0=760)]
    E += [dict(kind='chime', t=23.6, gain=0.14), dict(kind='fizz', t=24.7, dur=1.2, gain=0.2), dict(kind='swish', t=24.45, dur=0.35, gain=0.2), dict(kind='ding', t=25.5, gain=0.16)]
    E += [dict(kind='scaledown', t=27.35, gain=0.13), dict(kind='bubble', t=27.2, gain=0.22), dict(kind='splash', t=28.6, gain=0.3), dict(kind='drip', t=29.2, gain=0.18), dict(kind='drip', t=29.5, gain=0.16, f=1200)]
    E += [dict(kind='swish', t=30.3, dur=0.35, gain=0.2), dict(kind='gulp', t=31.9, gain=0.22), dict(kind='ding', t=33.2, gain=0.14)]
    E += [dict(kind='bubble', t=34.5, gain=0.22), dict(kind='chimeclock', t=34.7, gain=0.12)]
    for t in [5.2, 13.05, 16.65, 23.55, 26.85, 30.15]: E.append(dict(kind='ratchet', t=t - 0.24, dur=0.48, gain=0.16))
    for t in [3.25, 7.0, 10.4, 18.5, 20.85, 34.25]: E.append(dict(kind='swish', t=t - 0.15, dur=0.32, gain=0.26))
    return E

SPEC = dict(
    slug='s2-fast', title='What Happens If You Stop Eating for 3 Days', scene='scene.js',
    hot=['three', 'fuel', 'backup', 'sugar', 'liver', 'gone', 'waves', 'fat', 'ketones', 'muscle', 'quarter', 'water', 'doctor'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events,
    music=dict(gen='musicbox', bpm=84, seed=13, lufs=-29.0, dips=[(2.2, 2.7)], fx=0.85),
)
