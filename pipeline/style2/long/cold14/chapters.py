# Chapter specs for the long-form "What To Do If You Lose Heat at -30°C". Each chapter = its own HyperFrames page (landscape), rendered silent;
# the full voice + music + sound effects are mixed once over the joined video (see join.py).
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(f'{HERE}/audio/words.json'))
BOUNDS = json.load(open(f'{HERE}/audio/bounds.json'))  # chapter start/end in the full timeline (frame aligned)
PI = 3.14159

def wd(line, word, n=1):
    norm = lambda s: ''.join(ch for ch in s.lower() if ch.isalnum() or ch == "'")
    hits = [w for w in W['words'] if w['line'] == line and norm(w['w']).startswith(norm(word))]
    if len(hits) < n: raise SystemExit(f'no {word} #{n} in line {line}')
    return hits[n - 1]['start']
def ls(line): return [l for l in W['lines'] if l['i'] == line][0]['start']
def le(line): return [l for l in W['lines'] if l['i'] == line][0]['end']

DEFAULT = dict(mx=0, mz=0.9, mry=0, walk=0, sit=0, lie=0, squat=0, shiver=0, hug=0, eat=0, drink=0, headH=0, shrug=0, wave=0, point=0, carry=0, cheer=0, strip=0, phone=0,
               layers=0, socks=0, mittens=0, faceScarf=0, frost=0, face=1, wide=0, coreX=0, core=37, heat=0, sweat=0, coldArrows=0, friend=0, puff=0.6,
               night=0, sun=0, lights=0, snowOn=1, snowX=0, wind=0, winBlanket=0, plastic=0, towel=0, tent=0, tentWarm=0, floorBlanket=0, candle=0, lamp=0,
               tap=0, pipeIce=0, pots=0, tubFull=0, fridgeOpen=0, food=0, stoveOn=0, co=0, kick=0, hand=1)

class Keys:
    def __init__(self, t0, dur, init):
        self.t0, self.dur = t0, dur; self.k = {}; self.cur = dict(DEFAULT); self.cur.update(init)
        for n, v in self.cur.items(): self.k[n] = [[0, v, 'l']]
        self.cams = []
    def r(self, t): return max(0.0, round(t - self.t0, 3))           # absolute -> chapter time
    def set(self, t, **kv):                                           # instant switch at absolute time t
        t = self.r(t)
        for n, v in kv.items():
            self.k[n].append([round(max(0, t - 0.003), 3), self.cur[n], 'l']); self.k[n].append([t, v, 'l']); self.cur[n] = v
    def ease(self, t0, t1, e='s', **kv):                              # smooth change between absolute t0..t1
        a, b = self.r(t0), self.r(t1)
        for n, v in kv.items():
            self.k[n].append([a, self.cur[n], 'l']); self.k[n].append([b, v, e]); self.cur[n] = v
    def cam(self, t0, t1, A, B, e='s'):
        self.cams.append((self.r(t0), self.r(t1) if t1 is not None else None, A, B, e))
    def js(self):
        out = []
        cams = sorted(self.cams, key=lambda c: c[0])
        for i, (a, b, A, B, e) in enumerate(cams):
            end = cams[i + 1][0] if i + 1 < len(cams) else self.dur
            out.append(f"shot({a}, {round(end, 3)}, {json.dumps(A)}, {json.dumps(B)}, '{e}');")
        for n, ks in self.k.items():
            ks2 = []
            for kk in ks:
                if ks2 and abs(kk[0] - ks2[-1][0]) < 1e-4 and kk[2] == 'l' and ks2[-1][2] == 'l': ks2[-1] = kk
                else: ks2.append(kk)
            out.append(f"add('{n}', " + ', '.join(json.dumps(k) for k in ks2) + ');')
        return '\n  '.join(out)

# camera helpers (landscape, fov vertical)
def med(x, z, dx=0.5, h=1.7, d=3.6, ty=1.1, fov=32): return [x + dx * 1.3, h, z + d * 1.45, x, ty + 0.1, z, fov]
def face(x, z, dx=0.25, d=3.1, fov=28): return [x + dx, 1.7, z + d, x, 1.55, z, fov]
BED_W = [0.4, 2.5, 7.4, 0, 1.1, -0.2, 38]; BED_W2 = [-0.3, 2.3, 6.6, 0, 1.1, -0.2, 37]
KIT_W = [7.4, 2.4, 7.2, 7.0, 1.0, -0.4, 38]; KIT_W2 = [6.6, 2.2, 6.4, 7.0, 1.0, -0.4, 37]
GAR_W = [14.6, 2.6, 7.6, 14.0, 1.0, -0.5, 40]; GAR_W2 = [13.6, 2.3, 6.8, 14.0, 1.0, -0.5, 39]
HOUSE_W = [7.0, 4.2, 17.5, 7.0, 1.4, 0, 40]; HOUSE_W2 = [6.0, 3.8, 15.5, 7.0, 1.4, 0, 39]
STREET = [-8.6, 1.9, 6.0, -9.6, 1.1, -0.5, 36]; STREET2 = [-9.4, 1.8, 5.2, -9.6, 1.1, -0.5, 35]

def STK(i, txt, x, y, cls='', size=84, small=''):
    pos = f'right:{max(60, 1920 - x - 700) if x < 1500 else 60}px' if x >= 1000 else f'left:{x}px'
    return (f'<div class="stk" id="{i}" style="{pos};top:{y}px"><div class="in {cls}" style="font-size:{size}px">{txt}'
            + (f'<small>{small}</small>' if small else '') + '</div></div>')
def LAB(i, anchor, txt, dx=170, dy=-150):
    pos = f'left:{dx - 30}px' if dx > 0 else f'right:{-dx - 30}px'
    return (f'<div class="lab" id="{i}" data-anchor="{anchor}"><div class="dot"></div>'
            f'<svg width="1" height="1"><path class="ink" d="M0 0 Q{dx * 0.2:.0f} {dy * 0.9:.0f} {dx} {dy}" style="stroke-width:7"/></svg>'
            f'<div class="bx" style="{pos};top:{dy - 44 if dy < 0 else dy - 10}px">{txt}</div></div>')
def LIST(i, title, items, x=1180, y=150, w=640, color='#ff6b6b'):
    rows = ''.join(f'<div class="li" id="{i}_{k}"><span class="b" style="background:{color}">{k + 1}</span>{it}</div>' for k, it in enumerate(items))
    return f'<div class="pan" id="{i}" style="left:{x}px;top:{y}px"><div class="card lst" style="width:{w}px"><div class="lt">{title}</div>{rows}</div></div>'

CSS = '''
.cg span .mk{background:#7fd6ff}
.stk .in{background:#bfe9ff}.stk .in.red{background:#ff5f5f;color:#fff}.stk .in.snow{background:#ffffff}.stk .in.sun{background:#ffd36b}.stk .in.grn{background:#6fe3a5}
#you{background:#ffd36b}
#bgw{background:#cfe0f2}
#leak{background:radial-gradient(ellipse 50% 45% at 85% 8%,rgba(220,240,255,.5),transparent 70%),radial-gradient(ellipse 40% 40% at 8% 92%,rgba(150,200,255,.3),transparent 70%)}
#vig{background:radial-gradient(ellipse 75% 70% at 50% 48%,transparent 60%,rgba(20,40,80,.42) 100%)}
#hud{position:absolute;left:44px;top:36px;display:flex;gap:14px;opacity:0}
#hud .d{font-weight:900;font-size:44px;color:#2b2140;background:#ffd36b;border:6px solid #2b2140;border-radius:18px;padding:4px 20px;box-shadow:0 7px 0 #2b2140}
#hud .t{font-weight:900;font-size:44px;color:#fff;background:#2f7fd8;border:6px solid #2b2140;border-radius:18px;padding:4px 20px;box-shadow:0 7px 0 #2b2140}
#dc{position:absolute;inset:0;opacity:0}
#dc .bg{position:absolute;inset:0;background:radial-gradient(ellipse 70% 70% at 50% 50%,rgba(15,40,90,.55),rgba(10,25,60,.85))}
#dc .cd{position:absolute;left:50%;top:50%;transform:translate(-50%,-55%);text-align:center}
#dc .n{display:inline-block;font-weight:900;font-size:220px;line-height:1;color:#fff;-webkit-text-stroke:22px #0b2a5a;paint-order:stroke fill;text-shadow:0 16px 0 #0b2a5a,0 0 70px rgba(120,210,255,.9)}
#dc .s{margin-top:22px;display:inline-block;font-weight:900;font-size:76px;color:#2b2140;background:#ffd36b;border:10px solid #2b2140;border-radius:28px;padding:6px 40px;box-shadow:0 12px 0 #2b2140}
#dc.red .s{background:#ff5f5f;color:#fff}
.lst{padding:26px 34px 30px;background:#ffffff}
.lst .lt{font-weight:900;font-size:50px;color:#2b2140;margin-bottom:14px}
.lst .li{font-weight:800;font-size:40px;color:#2b2140;margin:12px 0;opacity:0;display:flex;align-items:center;gap:18px}
.lst .li .b{display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;color:#fff;font-weight:900;font-size:32px;border:5px solid #2b2140;flex:none}
#cta .b{background:#ff5f5f;color:#fff}
'''

def card_tl(n, sub, red=False):
    return f'''
  document.querySelector('#dc .n').textContent = {json.dumps(n)}; document.querySelector('#dc .s').textContent = {json.dumps(sub)};
  {"document.getElementById('dc').classList.add('red');" if red else ''}
  tl.set('#dc', {{ opacity: 1 }}, 0); tl.fromTo('#dc .n', {{ scale: 0.4, rotation: -8 }}, {{ scale: 1, rotation: -3, duration: 0.45, ease: 'back.out(2.6)' }}, 0.02);
  tl.fromTo('#dc .s', {{ y: 80, opacity: 0 }}, {{ y: 0, opacity: 1, duration: 0.35, ease: 'back.out(2)' }}, 0.25);
  tl.to('#dc', {{ opacity: 0, duration: 0.3 }}, 1.55); tl.to('#dc .n', {{ scale: 1.25, duration: 0.3 }}, 1.55);
  tl.fromTo('#w3wrap', {{ filter: 'blur(10px)' }}, {{ filter: 'blur(0px)', duration: 0.35, immediateRender: false }}, 1.5); tl.set('#w3wrap', {{ filter: 'blur(10px)' }}, 0);
  tl.fromTo('#hud', {{ opacity: 0, y: -30 }}, {{ opacity: 1, y: 0, duration: 0.3, immediateRender: false }}, 1.7);
'''

def build(ch):
    b = BOUNDS[ch]; t0, t1 = b['start'], b['end']; dur = round(t1 - t0, 4)
    R = lambda t: round(max(0.0, t - t0), 3)
    html, tl, ev = [], [], []
    def E(kind, t, **o): ev.append(dict(kind=kind, t=round(t, 3), **o))
    def S_(i, t0_, t1_, rot=-3): tl.append(f"stk('#{i}', {R(t0_)}, {R(t1_)}, {rot});")
    def L_(i, t0_, t1_): tl.append(f"lab('#{i}', {R(t0_)}, {R(t1_)});")
    def P_(i, t0_, t1_, y=-160): tl.append(f"pan('#{i}', {R(t0_)}, {R(t1_)}, {{ y: {y} }});")
    def LI(i, n, times):
        for k, tt in enumerate(times): tl.append(f"tl.fromTo('#{i}_{k}', {{ opacity: 0, x: -40 }}, {{ opacity: 1, x: 0, duration: 0.3, ease: 'back.out(2)', immediateRender: false }}, {R(tt)});")
    def WH(t, d=1): tl.append(f"whip({R(t)}, {d});"); E('swish', t - 0.15, dur=0.32, gain=0.2)
    def DAY(n, sub, red=False):
        tl.append(card_tl(f'DAY {n}', sub, red)); E('chime', t0 + 0.05, gain=0.16); E('swish', t0, dur=0.4, gain=0.22); E('impact', t0 + 0.05, gain=0.16)
    init = {}
    # ---------------------------------------------------------------- chapters
    if ch == 0:
        K = Keys(t0, dur, dict(lights=1, night=0.35, mx=0, mz=0.6, face=1))
        K.cam(0, None, HOUSE_W, HOUSE_W2, 'o')
        tl.append("tl.set('#w3wrap', { filter: 'blur(0px)' }, 0);")
        html += [STK('h1', '-30°C', 120, 120, 'snow', 120), STK('h2', 'NO POWER', 1320, 130, 'red', 84), STK('h3', '14 DAYS', 1360, 300, 'sun', 84)]
        S_('h1', wd(1, 'minus'), le(1) + 0.3, -4); S_('h2', wd(1, 'power') + 0.1, le(1) + 0.3, 3); S_('h3', wd(1, 'fourteen'), le(1) + 0.3, -2)
        K.set(wd(1, 'out') + 0.05, lights=0); K.ease(wd(1, 'out') + 0.05, wd(1, 'out') + 0.6, night=0.75)
        E('wind', 0, dur=6, gain=0.1); E('neon', wd(1, 'out'), dur=0.5, gain=0.14); E('impact', wd(1, 'out') + 0.1, gain=0.2); E('bwoop', wd(1, 'out') + 0.15, gain=0.18)
        # line 2: Milo shivering by the thermometer, the reading drops
        WH(ls(2) - 0.05); K.cam(ls(2) - 0.05, None, med(0.6, -0.6, dx=-0.4, d=3.4, ty=1.35), med(0.6, -0.6, dx=-0.2, d=3.0, ty=1.35))
        K.set(ls(2) - 0.05, mx=0.6, mz=-0.6, hug=1, shiver=1, face=4, frost=0.25, puff=1)
        html += [f'<div class="stk" id="th" style="left:1420px;top:200px"><div class="in snow" style="font-size:110px"><span id="thv">20</span>°C</div><small style="display:block;text-align:center;font-weight:900;font-size:34px;color:#2b2140">inside</small></div>']
        tl.append(f"stk('#th', {R(ls(2) + 0.2)}, {R(le(2) + 0.2)}, -3); count('thv', 20, 5, {R(wd(2, 'colder'))}, 2.6, v => Math.round(v));")
        E('tick', wd(2, 'colder'), gain=0.06); E('tick', wd(2, 'colder') + 0.9, gain=0.06); E('tick', wd(2, 'colder') + 1.8, gain=0.06)
        # line 3: wait it out?
        WH(ls(3) - 0.05, -1); K.cam(ls(3) - 0.05, None, face(0.6, -0.6), face(0.6, -0.6, dx=0.15, d=2.8))
        K.set(ls(3) - 0.05, hug=0, shiver=0, shrug=1, face=1)
        # line 4: no / the deadly mistake (garage, glowing question marks) / day four
        WH(ls(4) - 0.05); K.cam(ls(4) - 0.05, None, med(0.6, -0.6, dx=0.6, d=4.2, ty=1.2), med(0.6, -0.6, dx=0.4, d=3.8, ty=1.2))
        K.set(ls(4) - 0.05, shrug=0, face=2, wide=1)
        html += [STK('h4', "DON'T WAIT", 1240, 160, 'red', 96)]; S_('h4', ls(4) + 0.1, wd(4, 'first') - 0.1, 4); E('boing', ls(4) + 0.1, gain=0.2)
        WH(wd(4, 'first') - 0.1, -1); K.cam(wd(4, 'first') - 0.1, None, GAR_W, GAR_W2)
        K.set(wd(4, 'first') - 0.1, mx=13.0, mz=1.6, wide=0, face=1, puff=0.8); K.set(wd(4, 'kill'), co=0.6, stoveOn=1)
        html += [STK('q1', '?', 0, 0, 'red', 110), STK('q2', '?', 0, 0, 'red', 110), STK('q3', '?', 0, 0, 'red', 110)]
        for k, (an) in enumerate(['grill', 'stove', 'car']): html[-3 + k] = html[-3 + k].replace('class="stk"', f'class="stk" data-anchor="{an}"')
        for k, w in enumerate(['most', 'try', 'warm']): S_(f'q{k + 1}', wd(4, w), wd(4, 'day') - 0.1, (-1) ** k * 6); E('bubble', wd(4, w), gain=0.16, f0=500 + 120 * k)
        E('heartbeat', wd(4, 'kill'), gain=0.22); E('riser', wd(4, 'sleep') - 0.6, dur=0.7, gain=0.12)
        html += [STK('h5', 'DAY 4', 1480, 760, 'sun', 96, 'coming up')]; S_('h5', wd(4, 'day'), le(4) + 0.2, 4)
        # line 5: Milo waves
        WH(ls(5) - 0.05); K.cam(ls(5) - 0.05, None, BED_W, BED_W2, 'o')
        K.set(ls(5) - 0.05, mx=0.3, mz=0.9, co=0, stoveOn=0, wave=1, face=0, puff=0.6)
        E('chime', wd(5, 'Milo'), gain=0.15)
    elif ch == 1:
        K = Keys(t0, dur, dict(mx=-1.2, mz=0.9, face=1, night=0.2)); DAY(1, 'HEAT ONE ROOM')
        K.cam(t0, None, HOUSE_W2, HOUSE_W)
        html += [STK('a1', 'HEAT ONE ROOM', 1250, 150, 'sun', 84), STK('a2', 'THE SMALLEST', 1300, 300, 'snow', 64)]
        S_('a1', wd(6, 'pick'), wd(6, 'shut') + 0.6, -3)
        WH(wd(6, 'smallest') - 0.1); K.cam(wd(6, 'smallest') - 0.1, None, BED_W, BED_W2); S_('a2', wd(6, 'smallest'), wd(6, 'shut') + 0.6, 3)
        K.set(wd(6, 'smallest') - 0.1, mx=-1.6, mz=0.9, mry=-PI / 2, walk=1); K.set(wd(6, 'shut'), walk=0); E('block', wd(6, 'shut') + 0.1, gain=0.25)
        K.set(wd(7, 'Towels'), towel=1, mry=-PI / 2, carry=1); E('swish', wd(7, 'Towels'), dur=0.3, gain=0.16); E('bubble', wd(7, 'Towels') + 0.1, gain=0.18)
        html += [LAB('l1', 'door', 'towels', 180, -170), LAB('l2', 'window', 'blankets', 200, -120)]
        L_('l1', wd(7, 'Towels') + 0.1, ls(8) - 0.1); L_('l2', wd(7, 'Blankets') + 0.1, ls(8) - 0.1)
        K.set(wd(7, 'Blankets'), winBlanket=1, mx=-0.8, mz=-1.0, mry=PI); E('swish', wd(7, 'Blankets'), dur=0.3, gain=0.16); E('bubble', wd(7, 'Blankets') + 0.1, gain=0.18, f0=700)
        K.set(wd(7, 'tent') - 0.15, carry=0, mx=1.3, mz=1.2, mry=-0.6); K.ease(wd(7, 'tent'), wd(7, 'tent') + 0.5, 'b', tent=1); E('boing', wd(7, 'tent'), gain=0.24)
        WH(ls(8) - 0.05, -1); K.cam(ls(8) - 0.05, None, face(1.3, 1.2, dx=0.3), face(1.3, 1.2, dx=0.15, d=2.8)); K.set(ls(8) - 0.05, mry=0, shrug=1, face=1)
        WH(ls(9) - 0.05); K.cam(ls(9) - 0.05, None, [1.2, 1.9, 6.0, -0.1, 0.8, -0.2, 34], [1.0, 1.8, 5.3, -0.1, 0.8, -0.2, 33])
        K.set(ls(9) - 0.05, shrug=0, mx=0.7, mz=1.1, mry=-0.3, sit=1, face=0); K.ease(wd(9, 'easier'), wd(9, 'easier') + 1.0, tentWarm=1)
        html += [STK('a3', 'SMALLER = WARMER', 1150, 160, 'sun', 84)]; S_('a3', wd(9, 'smaller'), le(9) + 0.6, -2); E('chime', wd(9, 'smaller'), gain=0.14); E('ding', wd(9, 'faster'), gain=0.14)
    elif ch == 2:
        K = Keys(t0, dur, dict(mx=7.0, mz=-0.9, mry=0, face=1, pots=0, tubFull=0, tap=1)); DAY(2, 'SAVE WATER')
        K.cam(t0, None, KIT_W, KIT_W2)
        K.set(wd(10, 'pipes'), tap=0.0, pipeIce=1, face=2, wide=1); E('creak', wd(10, 'freeze'), dur=0.8, gain=0.15); E('drip', wd(10, 'pipes') + 0.2, gain=0.18); E('crack', wd(10, 'overnight'), gain=0.12)
        html += [LAB('b1', 'tap', 'frozen pipe', -190, -150)]; L_('b1', wd(10, 'freeze'), wd(10, 'So') - 0.1)
        WH(wd(10, 'So') - 0.1); K.cam(wd(10, 'So') - 0.1, None, [6.0, 1.9, 5.4, 6.1, 1.0, -0.4, 36], [5.8, 1.8, 4.8, 6.1, 1.0, -0.4, 35])
        K.set(wd(10, 'So') - 0.1, pipeIce=0, tap=1, face=0, wide=0, mx=6.5, mz=-0.9, carry=1)
        html += [STK('b2', 'DAY 1: FILL EVERYTHING', 120, 150, 'sun', 76)]; S_('b2', wd(10, 'fill') - 0.1, le(10) + 0.4, -3)
        K.set(wd(10, 'pots'), pots=1); K.set(wd(10, 'bathtub'), tubFull=1); E('bubble', wd(10, 'pots'), gain=0.18); E('pour', wd(10, 'bottles'), gain=0.2); E('slosh', wd(10, 'bathtub'), gain=0.22)
        WH(ls(11) - 0.05, -1); K.cam(ls(11) - 0.05, None, med(6.5, -0.9, dx=0.5, d=3.4, ty=1.2), med(6.5, -0.9, dx=0.3, d=3.0, ty=1.2)); K.set(ls(11) - 0.05, tap=0, carry=0, face=1)
        K.set(wd(11, 'keep'), drink=1); E('gulp', wd(11, 'drinking'), gain=0.22)
        html += [STK('b3', 'COLD DRIES YOU OUT', 1150, 160, 'snow', 72), STK('b4', 'KEEP DRINKING', 1250, 320, 'sun', 84)]
        S_('b3', wd(11, 'cold'), le(11) + 0.6, -3); S_('b4', wd(11, 'keep'), le(11) + 0.6, 3)
    elif ch == 3:
        K = Keys(t0, dur, dict(mx=7.2, mz=0.0, mry=0, face=1, food=1, pots=1, tubFull=1)); DAY(3, 'EAT HIGH-FAT FOOD')
        K.cam(t0, None, med(7.2, 0.0, dx=0.5, d=4.0, ty=1.1), med(7.2, 0.0, dx=0.3, d=3.5, ty=1.1))
        html += [f'<div class="pan" id="cal" style="left:1260px;top:170px"><div class="card" style="width:520px;height:300px;background:#fff"><svg width="520" height="300" viewBox="0 0 520 300"><text x="260" y="70" text-anchor="middle" font-size="46" font-weight="900" fill="#2b2140">CALORIES BURNED</text><rect x="50" y="120" width="420" height="70" rx="35" fill="#e8eef6" stroke="#2b2140" stroke-width="8"/><rect id="calb" x="58" y="128" width="404" height="54" rx="27" fill="#ff8a2a" transform="scale(0.25 1)" style="transform-origin:58px 155px"/><text x="260" y="260" text-anchor="middle" font-size="36" font-weight="900" fill="#d8621a">KEEPING WARM</text></svg></div></div>']
        tl.append(f"pan('#cal', {R(wd(12, 'hungry'))}, {R(ls(13) - 0.1)}, {{ y: -160 }}); tl.fromTo('#calb', {{ attr: {{ transform: 'scale(0.25 1)' }} }}, {{ attr: {{ transform: 'scale(1 1)' }}, duration: 1.4, ease: 'power2.out', immediateRender: false }}, {R(wd(12, 'calories') - 0.6)});")
        K.set(wd(12, 'hungry'), hug=1, face=2); K.set(wd(12, 'Keeping'), hug=0, face=1); E('growl', wd(12, 'hungry'), dur=1.0, gain=0.3); E('riser', wd(12, 'burns'), dur=0.8, gain=0.1)
        WH(ls(13) - 0.05); K.cam(ls(13) - 0.05, None, [7.6, 1.6, 3.4, 7.2, 1.0, 0.2, 32], [7.4, 1.55, 3.0, 7.2, 1.0, 0.2, 31])
        K.set(ls(13) - 0.05, eat=1, face=0); E('crunch', ls(13) + 0.3, gain=0.25); E('crunch', ls(13) + 1.2, gain=0.22)
        html += [STK('c1', 'HIGH-FAT FIRST', 120, 150, 'sun', 84), LAB('c2', 'fridge', 'keep it closed', -200, -120)]
        S_('c1', wd(13, 'high'), wd(13, 'fridge') - 0.2, -3)
        WH(wd(13, 'keep') - 0.1, -1); K.cam(wd(13, 'keep') - 0.1, None, [8.4, 1.9, 4.4, 8.9, 1.1, -1.3, 34], [8.6, 1.8, 3.9, 8.9, 1.1, -1.3, 33]); K.set(wd(13, 'keep') - 0.1, eat=0, mx=8.2, mz=-0.3, mry=0.6)
        L_('c2', wd(13, 'fridge'), le(13) + 0.3); E('fridge', wd(13, 'fridge'), dur=1.6, gain=0.08)
        WH(ls(14) - 0.05); K.cam(ls(14) - 0.05, None, face(8.2, -0.3), face(8.2, -0.3, dx=0.1, d=2.8)); K.set(ls(14) - 0.05, mry=0, cheer=1, face=0); E('chime', ls(14), gain=0.14)
    elif ch == 4:
        K = Keys(t0, dur, dict(mx=13.0, mz=1.5, mry=0.3, face=1, night=0.45, puff=0.8)); DAY(4, 'THE SILENT KILLER', red=True)
        K.cam(t0, None, GAR_W, GAR_W2); E('heartbeat', ls(15), gain=0.22); E('heartbeat', ls(15) + 1.2, gain=0.2)
        WH(ls(16) - 0.05); K.cam(ls(16) - 0.05, None, med(12.6, 1.6, dx=0.4, d=3.3, ty=1.2), med(12.6, 1.6, dx=0.2, d=2.9, ty=1.2))
        K.set(ls(16) - 0.05, mx=12.6, mz=1.6, mry=-0.4, face=1, shrug=1); K.set(wd(16, 'heat'), stoveOn=1); E('fizz', wd(16, 'heat'), dur=0.8, gain=0.12)
        WH(ls(17) - 0.05, -1); K.cam(ls(17) - 0.05, None, GAR_W2, [13.2, 2.1, 6.0, 14.0, 1.0, -0.5, 38]); K.set(ls(17) - 0.05, shrug=0, mx=13.4, mz=1.4, mry=0)
        K.ease(ls(17), ls(17) + 3.5, co=1); K.set(wd(17, 'kill'), face=4, hug=0); K.ease(wd(17, 'sleeping'), wd(17, 'sick'), face=4, wide=0)
        html += [STK('d1', 'CARBON MONOXIDE', 1060, 140, 'red', 92, 'no color · no smell')]; S_('d1', ls(17) + 0.1, le(17) + 0.3, -3); E('underwater', ls(17), dur=6.5, gain=0.12); E('impact', ls(17) + 0.05, gain=0.2)
        icons = '''<g font-weight="900" text-anchor="middle" font-size="30" fill="#2b2140">
<g transform="translate(110,190)"><rect x="-70" y="-50" width="140" height="100" rx="16" fill="#f2c14e" stroke="#2b2140" stroke-width="8"/><text y="100">GENERATOR</text></g>
<g transform="translate(330,190)"><path d="M-70 -10 A70 60 0 0 0 70 -10 Z" fill="#2b2140"/><line x1="-40" y1="20" x2="-55" y2="70" stroke="#2b2140" stroke-width="8"/><line x1="40" y1="20" x2="55" y2="70" stroke="#2b2140" stroke-width="8"/><text y="100">GRILL</text></g>
<g transform="translate(550,190)"><rect x="-50" y="-10" width="100" height="50" rx="12" fill="#3fa9ff" stroke="#2b2140" stroke-width="8"/><path d="M0 -60 C25 -30 18 -15 0 -12 C-18 -15 -25 -30 0 -60" fill="#5fb8ff" stroke="#2b2140" stroke-width="6"/><text y="100">CAMP STOVE</text></g>
<g transform="translate(770,190)"><rect x="-80" y="-20" width="160" height="55" rx="16" fill="#d9534f" stroke="#2b2140" stroke-width="8"/><rect x="-45" y="-55" width="80" height="40" rx="10" fill="#d9534f" stroke="#2b2140" stroke-width="8"/><circle cx="-45" cy="40" r="18" fill="#2b2140"/><circle cx="45" cy="40" r="18" fill="#2b2140"/><text y="100">CAR</text></g></g>'''
        xs = ''.join(f'<g id="dx{k}" opacity="0"><line x1="{110 + 220 * k - 80}" y1="120" x2="{110 + 220 * k + 80}" y2="260" stroke="#ff3b3b" stroke-width="18" stroke-linecap="round"/><line x1="{110 + 220 * k + 80}" y1="120" x2="{110 + 220 * k - 80}" y2="260" stroke="#ff3b3b" stroke-width="18" stroke-linecap="round"/></g>' for k in range(4))
        html += [f'<div class="pan" id="dp" style="left:500px;top:170px"><div class="card" style="width:900px;height:420px;background:#fff"><svg width="900" height="420" viewBox="0 0 900 420"><text x="450" y="70" text-anchor="middle" font-size="50" font-weight="900" fill="#c02a3a">NEVER INSIDE OR IN THE GARAGE</text>{icons}{xs}<text x="450" y="390" text-anchor="middle" font-size="34" font-weight="900" fill="#5a4a6a">even with the door open</text></svg></div></div>']
        P_('dp', ls(18), le(18) + 0.2, -200)
        for k, w in enumerate(['generator', 'grill', 'stove', 'garage']):
            tl.append(f"tl.fromTo('#dx{k}', {{ opacity: 0, scale: 0.3 }}, {{ opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(3)', svgOrigin: '{110 + 220 * k} 190', immediateRender: false }}, {R(wd(18, w))});"); E('block', wd(18, w), gain=0.22)
        tl.append(f"tl.fromTo('#w3wrap', {{ filter: 'blur(0px)' }}, {{ filter: 'blur(7px)', duration: 0.3, immediateRender: false }}, {R(ls(18))}); tl.to('#w3wrap', {{ filter: 'blur(0px)', duration: 0.2 }}, {R(le(19) + 0.1)});")
        gp = '''<svg width="900" height="420" viewBox="0 0 900 420"><text x="450" y="64" text-anchor="middle" font-size="48" font-weight="900" fill="#2b2140">GENERATOR: OUTSIDE, FAR AWAY</text>
<g transform="translate(150,250)"><rect x="-90" y="-80" width="180" height="140" fill="#7f97c9" stroke="#2b2140" stroke-width="8"/><path d="M-110 -80 L0 -160 L110 -80 Z" fill="#ffffff" stroke="#2b2140" stroke-width="8"/><rect x="-25" y="0" width="50" height="60" fill="#8a6a4a" stroke="#2b2140" stroke-width="6"/></g>
<g transform="translate(720,280)"><rect x="-70" y="-50" width="140" height="100" rx="16" fill="#f2c14e" stroke="#2b2140" stroke-width="8"/></g>
<path id="gar" d="M270 290 L610 290" stroke="#2b2140" stroke-width="10" stroke-dasharray="20 14" fill="none"/><path d="M590 270 L615 290 L590 310" stroke="#2b2140" stroke-width="10" fill="none"/>
<text x="440" y="270" text-anchor="middle" font-size="46" font-weight="900" fill="#d8621a">20 FT / 6 M+</text>
<g id="coal" opacity="0" transform="translate(150,110)"><rect x="-75" y="-28" width="150" height="56" rx="14" fill="#ff5f5f" stroke="#2b2140" stroke-width="6"/><text y="12" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">CO ALARM</text></g></svg>'''
        html += [f'<div class="pan" id="gp" style="left:500px;top:170px"><div class="card" style="width:900px;height:420px;background:#fff">{gp}</div></div>']
        P_('gp', ls(19), le(19) + 0.1, 200)
        tl.append(f"tl.fromTo('#coal', {{ opacity: 0, scale: 0.4 }}, {{ opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(3)', svgOrigin: '150 110', immediateRender: false }}, {R(wd(19, 'alarm'))});"); E('beep', wd(19, 'alarm'), gain=0.12, f=2400); E('beep', wd(19, 'alarm') + 0.25, gain=0.12, f=2400)
        WH(ls(20) - 0.05); K.cam(ls(20) - 0.05, None, GAR_W2, GAR_W); K.set(ls(20) - 0.05, mx=13.2, mz=1.3, face=4, hug=1)
        html += [STK('d2', 'GET TO FRESH AIR', 1150, 150, 'grn', 84)]; S_('d2', wd(20, 'fresh'), wd(20, 'Milo') - 0.1, -3)
        K.set(wd(20, 'fresh'), hug=0, face=2, mry=-PI / 2, walk=1); K.ease(wd(20, 'fresh'), wd(20, 'away') + 0.6, mx=11.6)
        K.set(wd(20, 'Milo'), walk=0, mry=0, mx=12.4, mz=1.5, carry=1); K.set(wd(20, 'away', 2), stoveOn=0, carry=0); K.ease(wd(20, 'away', 2), le(20), co=0)
        K.set(wd(20, 'Good'), cheer=1, face=0); E('chime', wd(20, 'Good'), gain=0.15); E('block', wd(20, 'away', 2), gain=0.2)
    elif ch == 5:
        K = Keys(t0, dur, dict(mx=-6.6, mz=1.2, mry=-PI / 2, face=1, wind=0.6, snowX=-9.5, puff=1)); DAY(5, 'GOING OUTSIDE')
        K.cam(t0, None, STREET, STREET2); K.set(ls(21), walk=1); K.ease(ls(21), le(21), mx=-8.6); K.set(le(21), walk=0, mry=0)
        E('wind', t0, dur=dur, gain=0.12)
        html += [STK('e1', 'SKIN CAN FREEZE IN MINUTES', 120, 150, 'red', 72)]; S_('e1', wd(22, 'bare'), le(22) + 0.2, -3)
        WH(ls(22) - 0.05); K.cam(ls(22) - 0.05, None, face(-8.6, 1.2, dx=0.3), face(-8.6, 1.2, dx=0.1, d=2.8)); K.set(ls(22) - 0.05, face=4, frost=0.5, hug=1, shiver=1)
        html += [STK('e2', 'NOSE · EARS · FINGERS', 1150, 330, 'snow', 64)]; S_('e2', wd(22, 'Nose'), le(22) + 0.2, 3); E('crack', wd(22, 'freeze'), gain=0.12)
        WH(ls(23) - 0.05, -1); K.cam(ls(23) - 0.05, None, med(-8.6, 1.2, dx=0.6, d=3.6, ty=1.2), med(-8.6, 1.2, dx=0.3, d=3.2, ty=1.2)); K.set(ls(23) - 0.05, hug=0, shiver=0, face=1, frost=0.3)
        K.set(wd(23, 'hat'), layers=1); K.set(wd(23, 'scarf'), faceScarf=1); K.set(wd(23, 'mittens'), mittens=1)
        for w in ['hat', 'scarf', 'mittens']: E('bubble', wd(23, w), gain=0.2, f0=600)
        html += [STK('e3', 'MITTENS > GLOVES', 1200, 150, 'sun', 84)]; S_('e3', wd(23, 'Mittens', 2), le(23) + 0.2, -3)
        WH(ls(24) - 0.05); K.cam(ls(24) - 0.05, None, face(-8.6, 1.2, dx=0.3, d=3.4, fov=30), face(-8.6, 1.2, dx=0.15, d=3.0, fov=30)); K.set(ls(24) - 0.05, mittens=0, faceScarf=0, face=2, shrug=1)
        K.set(wd(24, 'wool'), socks=1, shrug=0, face=1, cheer=1); E('boing', wd(24, 'wool'), gain=0.22)
        html += [STK('e4', 'STILL BETTER', 1300, 170, 'grn', 84)]; S_('e4', ls(25) + 0.3, le(25) + 0.6, 3); E('ding', wd(25, 'better'), gain=0.14)
    elif ch == 6:
        K = Keys(t0, dur, dict(mx=0.4, mz=0.9, face=4, shiver=1, hug=1, frost=0.4, puff=1, towel=1, winBlanket=1, tent=1, night=0.2)); DAY(6, 'SHIVERING')
        K.cam(t0, None, med(0.4, 0.9, dx=0.5, d=3.6, ty=1.2), med(0.4, 0.9, dx=0.3, d=3.1, ty=1.2))
        html += [STK('f1', "IT'S A WARNING", 1200, 150, 'red', 84)]; S_('f1', wd(26, 'warning'), le(26) + 0.3, -3); E('beep', wd(26, 'warning'), gain=0.1)
        WH(ls(27) - 0.05); K.cam(ls(27) - 0.05, None, [1.1, 1.45, 4.6, 0.4, 1.15, 0.9, 30], [1.0, 1.4, 4.1, 0.4, 1.15, 0.9, 29]); K.set(ls(27) - 0.05, hug=0, coreX=1)
        K.ease(wd(27, 'Below'), wd(27, 'Below') + 1.0, core=35); K.ease(wd(27, 'thirty', 3), le(27), core=33)
        sc = '''<svg width="560" height="560" viewBox="0 0 560 560"><text x="280" y="62" text-anchor="middle" font-size="46" font-weight="900" fill="#2b2140">CORE TEMPERATURE</text>
<rect x="60" y="100" width="56" height="400" rx="28" fill="#fff" stroke="#2b2140" stroke-width="8"/>
<g font-weight="900" font-size="34"><rect x="150" y="110" width="360" height="90" rx="20" fill="#6fe3a5" stroke="#2b2140" stroke-width="6"/><text x="330" y="168" text-anchor="middle" fill="#2b2140">37°C NORMAL</text>
<g id="cs1" opacity="0"><rect x="150" y="230" width="360" height="90" rx="20" fill="#ffd36b" stroke="#2b2140" stroke-width="6"/><text x="330" y="288" text-anchor="middle" fill="#2b2140">&lt;35°C HYPOTHERMIA</text></g>
<g id="cs2" opacity="0"><rect x="150" y="350" width="360" height="140" rx="20" fill="#ff8a6a" stroke="#2b2140" stroke-width="6"/><text x="330" y="405" text-anchor="middle" fill="#2b2140">35–32°C</text><text x="330" y="455" text-anchor="middle" font-size="26" fill="#2b2140">shivering · clumsy · bad choices</text></g></g></svg>'''
        html += [f'<div class="pan" id="cs" style="left:1240px;top:150px"><div class="card" style="width:560px;height:560px;background:#fff">{sc}</div></div>']
        P_('cs', ls(27) + 0.1, le(27) + 0.5, -200)
        tl.append(f"tl.fromTo('#cs1', {{ opacity: 0 }}, {{ opacity: 1, duration: 0.3, immediateRender: false }}, {R(wd(27, 'Below'))}); tl.fromTo('#cs2', {{ opacity: 0 }}, {{ opacity: 1, duration: 0.3, immediateRender: false }}, {R(wd(27, 'Between'))});")
        E('ding', wd(27, 'normally'), gain=0.12); E('bwoop', wd(27, 'Below'), gain=0.18); E('bwoop', wd(27, 'Between'), gain=0.18)
    elif ch == 7:
        K = Keys(t0, dur, dict(mx=0.4, mz=0.9, face=4, shiver=1, hug=1, frost=0.6, puff=1, towel=1, winBlanket=1, tent=1, night=0.35)); DAY(7, 'THE SCARIEST SIGN', red=True)
        K.cam(t0, None, face(0.4, 0.9, d=3.2), face(0.4, 0.9, dx=0.1, d=2.9)); K.set(wd(28, 'stops'), shiver=0, hug=0, face=1)
        E('heartbeat', wd(28, 'shivering'), gain=0.2); E('impact', wd(28, 'stops'), gain=0.2)
        WH(ls(29) - 0.05); K.cam(ls(29) - 0.05, None, med(0.4, 0.9, dx=0.5, d=3.4, ty=1.2), med(0.4, 0.9, dx=0.3, d=3.0, ty=1.2)); K.set(ls(29) - 0.05, cheer=1, face=0); E('boing', ls(29), gain=0.2)
        html += [STK('g1', 'SHIVERING STOPPED = DANGER', 120, 150, 'red', 76)]; S_('g1', ls(30) + 0.2, wd(30, 'severe') - 0.1, -3)
        WH(ls(30) - 0.05, -1); K.set(ls(30) - 0.05, cheer=0, face=2, wide=1); E('riser', ls(30), dur=0.8, gain=0.1)
        K.set(wd(30, 'taking'), strip=1, face=1, wide=0)
        WH(ls(31) - 0.05); K.cam(ls(31) - 0.05, None, BED_W, BED_W2); K.set(ls(31) - 0.05, strip=0, layers=1, face=1, friend=1, mx=0.0, mz=1.0)
        items = ['DRY CLOTHES', 'MORE LAYERS', 'WARM DRINK, NO CAFFEINE', 'HUDDLE CLOSE', 'GET HELP']
        html += [LIST('gl', 'DO THIS', items, x=1180, y=130, w=660, color='#2f7fd8')]; P_('gl', ls(31), le(31) + 0.6, -200)
        LI('gl', 5, [wd(31, 'dry'), wd(31, 'more'), wd(31, 'warm'), wd(31, 'huddle'), wd(31, 'get')])
        for w in ['dry', 'more', 'warm', 'huddle', 'get']: E('bubble', wd(31, w), gain=0.18, f0=700)
    elif ch == 8:
        K = Keys(t0, dur, dict(mx=0.6, mz=1.0, face=1, layers=1, towel=1, winBlanket=1, tent=1, night=0.1)); DAY(8, "DON'T SWEAT")
        K.cam(t0, None, med(0.6, 1.0, dx=0.5, d=3.6, ty=1.15), med(0.6, 1.0, dx=0.3, d=3.2, ty=1.15)); K.set(ls(32), squat=1, sweat=1, face=3)
        K.set(wd(32, 'Wet'), sweat=2, squat=0, face=4, shiver=1, frost=0.3)
        html += [STK('h1', 'WET = COLD', 1250, 160, 'red', 92)]; S_('h1', wd(32, 'Wet'), le(32) + 0.3, -3); E('crack', wd(32, 'Wet'), gain=0.12); E('drip', ls(32) + 0.6, gain=0.15)
        WH(ls(33) - 0.05); K.set(ls(33) - 0.05, shiver=0, sweat=1, face=1, carry=1); K.set(wd(33, 'layer'), layers=0, sweat=0, carry=0, cheer=1, face=0); E('swish', wd(33, 'layer'), dur=0.3, gain=0.18)
        html += [STK('h2', 'LOOSE LAYERS > ONE THICK COAT', 120, 150, 'sun', 70)]; S_('h2', wd(33, 'Several'), le(33) + 0.6, -2)
    elif ch == 9:
        K = Keys(t0, dur, dict(mx=0.1, mz=-0.2, face=4, lie=1, towel=1, winBlanket=1, tent=0, night=1, lamp=1, puff=1, frost=0.3)); DAY(9, 'SLEEP SMART')
        K.cam(t0, None, [0.9, 2.6, 3.6, 0.1, 0.2, 0.45, 34], [0.8, 2.4, 3.2, 0.1, 0.2, 0.45, 33]); K.set(wd(33 + 1, 'below') - 0.2, coldArrows=1, shiver=1)
        html += [STK('i1', 'COLD COMES FROM BELOW', 1150, 160, 'snow', 72)]; S_('i1', wd(34, 'below'), le(34) + 0.3, -3); E('wind', ls(34), dur=4, gain=0.08)
        K.set(wd(35, 'blankets'), floorBlanket=1, coldArrows=0, shiver=0, face=1); E('swish', wd(35, 'blankets'), dur=0.3, gain=0.18); E('bubble', wd(35, 'blankets') + 0.1, gain=0.18)
        html += [STK('i2', 'ON BLANKETS, NOT JUST UNDER', 120, 150, 'sun', 70)]; S_('i2', wd(35, 'blankets'), wd(35, 'huddle') - 0.1, -3)
        K.set(wd(35, 'huddle'), friend=1); K.set(wd(35, 'Body'), heat=1, face=0); E('chime', wd(35, 'Body'), gain=0.14)
        html += [STK('i3', 'BODY HEAT = BEST HEATER', 1150, 150, 'sun', 72)]; S_('i3', wd(35, 'Body'), le(35) + 0.6, 3)
    elif ch == 10:
        K = Keys(t0, dur, dict(mx=0.3, mz=1.0, face=1, sit=1, towel=1, winBlanket=1, tent=1, floorBlanket=1, night=0.1)); DAY(10, 'KEEP MOVING')
        K.cam(t0, None, med(0.3, 1.0, dx=0.5, d=3.4, ty=1.0), med(0.3, 1.0, dx=0.3, d=3.0, ty=1.0)); K.set(wd(36, 'boredom'), face=2, headH=1)
        html += [STK('j0', 'BOREDOM', 1250, 160, 'snow', 84)]; S_('j0', wd(36, 'boredom'), le(36) + 0.2, -3)
        WH(ls(37) - 0.05); K.cam(ls(37) - 0.05, None, BED_W2, BED_W); K.set(ls(37) - 0.05, sit=0, headH=0, face=0, squat=1)
        K.set(wd(37, 'games'), squat=0, wave=1); K.set(wd(37, 'singing'), wave=0, cheer=1, face=3)
        html += [STK('j1', 'SQUATS', 1200, 150, 'sun', 76), STK('j2', 'GAMES', 1400, 290, 'snow', 76), STK('j3', 'SINGING', 1250, 430, 'grn', 76)]
        for k, w in enumerate(['Squats', 'games', 'singing']): S_(f'j{k + 1}', wd(37, w), le(37) + 0.6, (-1) ** k * 4); E('boing', wd(37, w), gain=0.18)
        E('chime', wd(37, 'singing') + 0.3, gain=0.12)
    elif ch == 11:
        K = Keys(t0, dur, dict(mx=0.9, mz=1.1, mry=-0.6, face=1, towel=1, winBlanket=1, tent=1, floorBlanket=1, night=0.85, candle=1, puff=0.6)); DAY(11, 'NO OPEN FLAMES')
        K.cam(t0, None, [-0.9, 1.4, 1.6, -1.7, 0.7, -1.0, 32], [-1.0, 1.3, 1.2, -1.7, 0.7, -1.0, 31])
        html += [LAB('k1', 'candle', 'fire risk', 200, -160), STK('k2', 'NO OPEN FLAMES', 1180, 150, 'red', 84)]
        L_('k1', wd(38, 'flame'), le(38) + 0.2); S_('k2', wd(38, 'fire'), le(38) + 0.2, -3); E('impact', wd(38, 'fire'), gain=0.18); flash = wd(38, 'fire')
        tl.append(f"flash({R(flash)}, 0.25);")
        WH(ls(39) - 0.05); K.cam(ls(39) - 0.05, None, BED_W, BED_W2); K.set(ls(39) - 0.05, candle=0); K.set(wd(39, 'flashlight'), lamp=1, face=0, point=1); E('block', wd(39, 'flashlight'), gain=0.2)
        html += [STK('k3', 'FLASHLIGHT / BATTERY LAMP', 120, 150, 'grn', 72)]; S_('k3', wd(39, 'flashlight'), le(39) + 0.6, -3)
    elif ch == 12:
        K = Keys(t0, dur, dict(mx=-0.6, mz=0.5, mry=PI, face=1, towel=1, winBlanket=1, tent=1, floorBlanket=1, night=0)); DAY(12, 'USE THE SUN')
        K.cam(t0, None, BED_W2, BED_W); K.set(wd(40, 'sun'), winBlanket=0); K.ease(wd(40, 'sun'), wd(40, 'sun') + 1.0, sun=1); E('riser', wd(40, 'sun') - 0.3, dur=0.8, gain=0.1); E('chime', wd(40, 'sun') + 0.2, gain=0.14)
        K.set(wd(40, 'Move'), mry=0, cheer=1, face=0)
        html += [STK('l1', 'SOUTH-FACING WINDOWS', 1150, 150, 'sun', 72)]; S_('l1', wd(40, 'south'), le(40) + 0.4, -3)
        WH(ls(41) - 0.05); K.cam(ls(41) - 0.05, None, [-0.9, 1.8, 3.2, -0.6, 1.5, -1.9, 36], [-0.9, 1.75, 2.8, -0.6, 1.5, -1.9, 35]); K.set(ls(41) - 0.05, cheer=0, mx=0.6, mz=-0.9, mry=-2.4)
        K.set(wd(41, 'plastic'), plastic=1); E('swish', wd(41, 'plastic'), dur=0.3, gain=0.18)
        html += [STK('l2', 'CLEAR PLASTIC', 1250, 160, 'snow', 84, 'warmth stays in, sun gets through')]; S_('l2', wd(41, 'Clear'), le(41) + 0.6, 3)
    elif ch == 13:
        K = Keys(t0, dur, dict(mx=-2.0, mz=1.1, mry=0, face=1, layers=1, mittens=1, towel=1, tent=1, floorBlanket=1, night=0.3, puff=1)); DAY(13, 'KNOW WHEN TO LEAVE')
        K.cam(t0, None, med(-2.0, 1.1, dx=0.6, d=3.6, ty=1.2), med(-2.0, 1.1, dx=0.4, d=3.2, ty=1.2))
        items = ['TOO COLD INSIDE', 'MEDICAL EQUIPMENT NEEDS POWER']
        html += [LIST('ml', 'LEAVE IF', items, x=1160, y=150, w=680, color='#ff5f5f'), STK('m1', 'WARMING CENTER', 1220, 560, 'grn', 76)]
        P_('ml', wd(42, 'If'), le(42) + 0.4, -200); LI('ml', 2, [wd(42, 'cold'), wd(42, 'medical')]); S_('m1', wd(42, 'warming'), le(42) + 0.4, 3)
        E('bubble', wd(42, 'cold'), gain=0.18); E('bubble', wd(42, 'medical'), gain=0.18); E('chime', wd(42, 'warming'), gain=0.14)
        WH(ls(43) - 0.05); K.cam(ls(43) - 0.05, None, face(-2.0, 1.1, dx=0.3), face(-2.0, 1.1, dx=0.1, d=2.8)); K.set(ls(43) - 0.05, shrug=1, face=2)
        WH(ls(44) - 0.05, -1); K.cam(ls(44) - 0.05, None, STREET, STREET2); K.set(ls(44) - 0.05, shrug=0, mx=-6.6, mz=1.2, mry=-PI / 2, walk=1, face=0, snowX=-9.5); K.ease(ls(44), le(44) + 0.8, mx=-9.0)
        html += [STK('m2', "LEAVING ISN'T LOSING", 1150, 150, 'sun', 76)]; S_('m2', ls(44), le(44) + 0.8, -3); E('chime', wd(44, 'surviving'), gain=0.14)
    elif ch == 14:
        K = Keys(t0, dur, dict(mx=0.3, mz=0.9, face=4, towel=1, winBlanket=1, tent=1, floorBlanket=1, night=0.5, frost=0.3, hug=1)); DAY(14, 'POWER IS BACK')
        K.cam(t0, None, BED_W, BED_W2); K.set(wd(45, 'power'), lights=1, hug=0, cheer=1, face=0); K.ease(wd(45, 'power'), wd(45, 'power') + 1.0, night=0, frost=0)
        E('neon', wd(45, 'power') - 0.1, dur=0.4, gain=0.14); E('chime', wd(45, 'back'), gain=0.18); E('ding', wd(45, 'back') + 0.3, gain=0.14)
        html += [STK('n0', 'NOTHING THAT BURNS, INSIDE', 120, 150, 'red', 70)]; S_('n0', wd(45, 'nothing'), le(45) + 0.3, -3)
        K.set(wd(45, 'Milo'), cheer=0, wave=1); K.set(wd(45, 'nothing'), wave=0, point=1)
        items = ['ONE ROOM', 'SAVE WATER', 'EAT', 'NOTHING THAT BURNS INSIDE', 'FACE COVERED, MITTENS ON', 'SHIVERING STOPS? ACT FAST', "DON'T SWEAT", 'KNOW WHEN TO LEAVE']
        html += [LIST('cl', 'YOUR CHECKLIST', items, x=1080, y=60, w=780, color='#2f7fd8').replace('class="lt"', 'class="lt" style="font-size:44px"').replace('class="li"', 'class="li" style="font-size:32px;margin:7px 0"')]
        WH(ls(46) - 0.05); K.cam(ls(46) - 0.05, None, [1.4, 1.8, 6.0, 1.4, 1.1, -0.2, 36], [1.2, 1.7, 5.4, 1.4, 1.1, -0.2, 35]); K.set(ls(46) - 0.05, point=0, mx=-0.6, mz=1.0, face=0, cheer=0)
        P_('cl', ls(46), le(46) + 0.8, -200)
        ws = [wd(46, 'One'), wd(46, 'Save'), wd(46, 'Eat'), wd(46, 'Nothing'), wd(46, 'Cover'), wd(46, 'If'), wd(46, "Don't"), wd(46, 'know')]
        LI('cl', 8, ws)
        for w in ws: E('bubble', w, gain=0.16, f0=650)
        WH(ls(47) - 0.05); K.cam(ls(47) - 0.05, None, face(-0.6, 1.0), face(-0.6, 1.0, dx=0.1, d=2.8)); K.set(ls(47) - 0.05, shrug=1, face=1)
        WH(ls(48) - 0.05, -1); K.cam(ls(48) - 0.05, None, BED_W2, BED_W); K.set(ls(48) - 0.05, shrug=0, wave=1, face=0)
        tl.append(f"cta({R(wd(48, 'Subscribe'))}, {R(dur - 0.05)});"); E('chime', wd(48, 'Subscribe'), gain=0.16)
    # chapter tail: snow follows the camera area
    keys = K.js()
    shotfn = "const shot = (t0, t1, a, b, e = 's') => add('cam', [t0, a, 'l'], [t1 - 0.004, b, e]);"
    tlx = ('\n  '.join(tl))
    tlx = '''tl.set('#hud', { opacity: 0 }, 0);\n  ''' + tlx
    if ch > 0:
        tlx = f"document.querySelector('#hud .d').textContent = 'DAY {ch}/14';\n  " + tlx
    else:
        tlx += "\n  tl.fromTo('#hud', { opacity: 0 }, { opacity: 0 }, 0);"
    hud = '<div id="hud"><span class="d">DAY 1/14</span><span class="t">-30°C</span></div><div id="dc"><div class="bg"></div><div class="cd"><div class="n">DAY</div><br><div class="s">SUB</div></div></div>'
    gev = [dict(e) for e in ev]  # absolute times (global mix)
    return dict(slug=f's2-cold14-ch{ch:02d}', title=f'cold14 ch{ch}', scene='scene.js', landscape=True,
                hot=['minus', 'thirty', 'fourteen', 'room', 'tent', 'water', 'drinking', 'calories', 'fridge', 'deadly', 'carbon', 'monoxide', 'never', 'outside', 'alarm',
                     'fresh', 'minutes', 'mittens', 'shivering', 'hypothermia', 'stops', 'help', 'sweat', 'layer', 'below', 'blankets', 'huddle', 'move', 'fire', 'flashlight',
                     'sun', 'plastic', 'leave', 'losing', 'back', 'checklist', 'subscribe'],
                keys=shotfn + '\n  ' + keys, html='\n'.join(html) + '\n' + hud, css=CSS, tl=tlx, events=lambda c: [], gevents=gev,
                cta1='SUBSCRIBE', cta2='for the next survival guide')
