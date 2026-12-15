"""Bursel 3D ep 28: "Aceeași masă de Crăciun: 482 sau 351 de lei" (Facebook Bursel TV + TikTok, Romanian, ~83 s).
Plan: hook = paradox with two numbers (same meal, 482 vs 351 lei) -> lead (difference = what you pick on the shelf) -> body 1 Financiarul check ->
open loop ("partea ciudată") -> body 2 pork cheaper, cozonac the culprit -> payoff: other cozonac saves 25,80 lei -> honest caveat (different stores)
-> lesson -> tips -> CTA -> loop line "Pentru că, nu uita..." back into "Stai așa!".
Style: 3D Bursel at a whiteboard that writes itself, eraser sweeps between topics, props pop on the desk, festive classroom."""
CSS = '''
.cg{top:1450px}
.cg span .mk{background:#ffd24a}
#you{display:none}
#bgw{background:radial-gradient(ellipse 85% 60% at 50% 38%,#fff4e0 0%,#e8c08a 55%,#7a4a2a 100%)}
#leak{background:radial-gradient(ellipse 60% 40% at 88% 10%,rgba(255,210,120,.45),transparent 70%),radial-gradient(ellipse 50% 35% at 10% 92%,rgba(214,38,46,.25),transparent 70%)}
#vig{background:radial-gradient(ellipse 80% 64% at 50% 44%,transparent 58%,rgba(40,20,10,.5) 100%)}
.stk .in{background:#ffd24a;color:#2b2140}.stk .in.red{background:#d6262e;color:#fff}.stk .in.grn{background:#1f9a4a;color:#fff}
'''

def STK(i, txt, x, y, cls='', size=96, small=''):
    return (f'<div class="stk" id="{i}" style="left:{x}px;top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')

HTML = '\n'.join([
    STK('s0', 'STAI AȘA!', 60, 1240, 'red', 96),
    STK('s6', 'PARTEA CIUDATĂ', 150, 180, '', 80),
    STK('s8', 'VINOVATUL!', 230, 170, 'red', 96),
    STK('s10', '+25,80 LEI', 260, 170, 'grn', 96, 'în buzunarul tău'),
    STK('s17', 'TRIMITE-I ASTA', 170, 170, 'red', 84, 'cuiva care face cumpărăturile'),
])

KEYS = r'''
  const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);
  const MAIN_A = [0.2, 1.95, 3.3, 0.2, 1.86, -1.72, 40], MAIN_B = [0.16, 1.93, 3.0, 0.2, 1.86, -1.72, 40];
  const BEAR_A = [0.05, 1.78, 1.75, -0.3, 1.62, -0.85, 34], BEAR_B = [0.0, 1.76, 1.45, -0.3, 1.63, -0.85, 33];
  const DESK_A = [0.34, 1.95, 3.2, 0.3, 1.82, -1.72, 40], DESK_B = [0.32, 1.93, 2.9, 0.3, 1.82, -1.72, 40];
  shot(0, 8.6, MAIN_A, MAIN_B, 'o');
  shot(8.6, 13.8, DESK_A, MAIN_A, 's');
  shot(13.8, 21.2, MAIN_B, MAIN_A);
  shot(21.2, 29.3, MAIN_A, MAIN_B);
  shot(29.3, 31.9, BEAR_A, BEAR_B, 'o');
  shot(31.9, 36.8, DESK_A, DESK_B);
  shot(36.8, 38.6, DESK_A, DESK_B, 'o');
  shot(38.6, 44.4, MAIN_A, MAIN_B);
  shot(44.4, 52.0, DESK_A, MAIN_A);
  shot(52.0, 57.2, MAIN_B, MAIN_A);
  shot(57.2, 63.3, MAIN_B, MAIN_A);
  shot(63.3, 76.8, MAIN_A, MAIN_B);
  shot(76.8, 81.55, MAIN_A, MAIN_B);
  shot(81.55, END + 0.004, MAIN_B, MAIN_A, 's');
  // props: [t_in, t_out]
  const prop = (n, spans) => { const k = [[0, 0, 'l']]; spans.forEach(([a, b]) => { k.push([Math.max(0.001, a - 0.001), 0, 'l'], [a + 0.35, 1, 'l'], [b - 0.25, 1, 'l'], [b, 0, 'i']); }); add('p_' + n, ...k); };
  add('p_cart', [0, 1, 'l'], [8.35, 1, 'l'], [8.6, 0, 'i'], [81.5, 0, 'l'], [81.85, 1, 'l']);
  prop('coins', [[9.2, 13.8]]); prop('clip', [[14.3, 21.2]]); prop('cal', [[18.6, 21.2]]); prop('bars', [[21.6, 29.3]]);
  prop('ham', [[32.3, 36.8]]); prop('coz', [[37.0, 44.4]]); prop('pig', [[44.8, 52.0]]); prop('shops', [[53.2, 57.2]]);
  prop('tips', [[63.4, 76.8]]); prop('phone', [[77.1, 81.55]]);
  add('spot', [0, 0], [36.9, 0, 'l'], [37.2, 1, 'o'], [40.3, 1, 'l'], [40.8, 0, 'l']);
  // Bursel: gestures and faces (0 smile, 1 wow, 2 worried)
  const G = (n, spans) => { const k = [[0, 0, 'l']]; spans.forEach(([a, b, v = 1]) => { k.push([a, 0, 'l'], [a + 0.35, v, 's'], [b - 0.3, v, 'l'], [b, 0, 's']); }); add(n, ...k); };
  add('open', [0, 1, 'l'], [1.5, 1, 'l'], [1.9, 0, 's'], [36.95, 0, 'l'], [37.3, 1, 'b'], [38.4, 1, 'l'], [38.7, 0, 's'], [81.55, 0, 'l'], [82.0, 1, 'b']);
  G('present', [[2.0, 4.2], [9.2, 11.0], [32.4, 36.6], [45.0, 51.8], [63.6, 66.8], [70.9, 73.8], [77.2, 81.3]]);
  G('point', [[4.4, 8.4], [11.2, 13.6], [21.4, 28.9], [38.8, 44.2], [57.4, 63.0], [67.2, 70.6]]);
  G('count', [[14.0, 20.9], [52.2, 56.9], [74.3, 76.6]]);
  G('think', [[29.5, 31.7]]);
  add('face', [0, 1, 'l'], [1.6, 1, 'l'], [1.61, 0, 'l'], [29.3, 0, 'l'], [29.31, 2, 'l'], [31.9, 2, 'l'], [31.91, 0, 'l'], [36.8, 0, 'l'], [36.81, 1, 'l'], [38.6, 1, 'l'], [38.61, 0, 'l'],
       [52.0, 0, 'l'], [52.01, 2, 'l'], [57.2, 2, 'l'], [57.21, 0, 'l'], [81.55, 0, 'l'], [81.56, 1, 'l']);
  add('wide', [0, 1, 'l'], [1.6, 1, 'l'], [2.0, 0, 's'], [36.8, 0, 'l'], [37.0, 1, 'b'], [38.5, 1, 'l'], [38.8, 0, 's'], [81.6, 0, 'l'], [82.2, 1, 's']);
  add('bry', [0, 0.2, 'l'], [END, 0.2, 'l']);
  add('bounce', [0, 0, 'l'], [44.6, 0, 'l'], [44.9, 1, 'l'], [51.6, 1, 'l'], [51.9, 0, 'l']);
  add('kick', [0, 0]); [0.05, 9.6, 30.0, 37.1, 42.4, 48.4].forEach(t => add('kick', [t - 0.001, 0, 'l'], [t, 0.5, 'l'], [t + 0.3, 0, 'o']));
'''

TL = r'''
  [8.6, 21.2, 31.9, 36.8, 44.4, 52.0, 63.3, 76.8].forEach((t, i) => whip(t, i % 2 ? -1 : 1));
  tl.set('#s0', { opacity: 1, scale: 1, rotation: -5 }, 0); tl.to('#s0', { opacity: 0, scale: 0.6, duration: 0.2 }, 1.5); shake(0.05, 10, 0.3);
  stk('#s6', 29.8, 31.7, -3);
  stk('#s8', 37.0, 38.5, 4); shake(37.05, 16, 0.3); flash(37.0, 0.3);
  stk('#s10', 49.4, 51.7, -3); warm(49.4, 0.5);
'''

def events(c):
    E = [dict(kind='impact', t=0.05, gain=0.2), dict(kind='boing', t=1.5, gain=0.16)]
    # marker squeaks when the board writes, eraser at every topic change
    for t in [9.0, 9.4, 10.1, 11.7, 12.5, 14.2, 15.1, 15.9, 18.0, 18.6, 22.3, 25.9, 27.8, 30.0, 33.5, 34.6, 35.4, 37.0, 37.6, 40.3, 41.0, 42.4, 44.8, 45.9, 48.2, 52.2, 53.6, 55.4, 57.6, 60.8, 61.6, 63.5, 67.6, 71.2, 74.5, 77.1, 79.7]:
        E.append(dict(kind='marker', t=t, dur=0.45, gain=0.1))
    for t in [8.6, 13.8, 21.2, 29.3, 31.9, 36.8, 38.6, 44.4, 52.0, 57.2, 63.3, 76.8, 81.55]:
        E.append(dict(kind='eraser', t=t - 0.5, dur=0.5, gain=0.14))
    E += [dict(kind='pop2', t=8.95, gain=0.12)] + [dict(kind='coin', t=9.3 + 0.045 * k, gain=0.07) for k in range(18)]
    E += [dict(kind='pop2', t=14.5, gain=0.12), dict(kind='paperflap', t=18.7, dur=0.3, gain=0.12)]
    E += [dict(kind='riser', t=21.9, dur=1.0, gain=0.08), dict(kind='ding', t=23.2, gain=0.12), dict(kind='riser', t=25.5, dur=1.0, gain=0.08), dict(kind='ding', t=26.8, gain=0.12)]
    E += [dict(kind='bwoop', t=29.5, gain=0.16)]
    E += [dict(kind='pop2', t=32.5, gain=0.14), dict(kind='bwoop', t=35.4, gain=0.12)]
    E += [dict(kind='stamp', t=37.05, gain=0.3), dict(kind='impact', t=37.05, gain=0.14)]
    E += [dict(kind='pop2', t=42.4, gain=0.16), dict(kind='boing', t=42.5, gain=0.14)]
    E += [dict(kind='pop2', t=45.0, gain=0.12)] + [dict(kind='coin', t=48.3 + 0.28 * k + 0.5, gain=0.12) for k in range(6)] + [dict(kind='register', t=49.4, gain=0.14)]
    E += [dict(kind='pop2', t=53.3, gain=0.12), dict(kind='beep', t=54.2, gain=0.1)]
    E += [dict(kind='pop2', t=63.7 + d, gain=0.12) for d in (0, 3.8, 7.35, 10.7)]
    E += [dict(kind='pop2', t=77.2, gain=0.12), dict(kind='chime', t=79.7, gain=0.12)]
    for t in [8.6, 21.2, 31.9, 36.8, 44.4, 52.0, 63.3, 76.8]: E.append(dict(kind='swish', t=t - 0.12, dur=0.3, gain=0.16))
    return E

SPEC = dict(
    slug='s2-bursel28', title='Masa de Crăciun: 482 sau 351 de lei', scene='scene.js',
    hot=['482', '351', '131', 'raft', 'Financiarul', '30', 'ieftine', 'ciudată', 'porc', 'cozonacul', '59', 'dublu', '33', '26', 'Atenție', 'magazin', 'lista', 'kilogram', 'scump', 'panică', 'Bursel'],
    keys=KEYS, html=HTML, css=CSS, tl=TL, events=events, you='BURSEL',
    music=dict(gen='jingle', bpm=118, seed=41, lufs=-31.0, dips=[(0.0, 1.6), (36.9, 37.5)], fx=0.85),
)
