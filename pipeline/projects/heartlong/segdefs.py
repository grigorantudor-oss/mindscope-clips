# Per-segment definitions for "4 Heart Procedures, Shown From Inside Your Chest (3D)".
# cues: name -> (line k in segment, word, n-th occurrence). events: SFX. keys: 3D keys (JS). html/css/tl: overlays.
SEG = {}
Q = '<div class="ov" id="{id}"><div style="position:absolute;left:0;right:0;top:330px;text-align:center;font-weight:900;font-size:200px;color:#ff8fc7;text-shadow:0 0 40px rgba(255,111,179,.8)">?!</div></div>'
ECG_CSS = '#ecg{position:absolute;right:70px;top:700px;opacity:0;border-radius:14px;background:rgba(4,14,12,.55);border:2px solid rgba(125,255,184,.35)}'
ECG_HTML = '<canvas id="ecg" width="520" height="150"></canvas>'
XR_ON = "tl.fromTo('#org-gl, #org-glow', { filter: 'grayscale(0) contrast(1) brightness(1)' }, { filter: 'grayscale(1) contrast(1.35) brightness(1.15)', duration: 0.3 }, {t}); tl.fromTo('#xray', { opacity: 0 }, { opacity: 1, duration: 0.3 }, {t});"
XR_OFF = "tl.to('#org-gl, #org-glow', { filter: 'grayscale(0) contrast(1) brightness(1)', duration: 0.3 }, {t}); tl.to('#xray', { opacity: 0, duration: 0.3 }, {t});"
xr_on = lambda t: XR_ON.replace('{t}', t)
xr_off = lambda t: XR_OFF.replace('{t}', t)
COUNT_JS = '''
  function count(id, a, b, t0, d, fmt) { const o = { v: a }, el = document.getElementById(id);
    tl.fromTo(o, { v: a }, { v: b, duration: d, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(o.v); } }, t0); }'''
TLINE_CSS = lambda i, c1, c2: f'''#{i}{{position:absolute;left:1040px;top:300px;width:680px;height:170px;opacity:0}}
#{i} .bar{{position:absolute;left:40px;right:40px;top:60px;height:5px;background:linear-gradient(90deg,{c1},{c2});transform-origin:left center}}
#{i} .pt{{position:absolute;top:44px;width:36px;height:36px;margin-left:-18px;border-radius:50%;background:#fff;box-shadow:0 0 20px {c1}}}
#{i} .y{{position:absolute;top:96px;width:280px;margin-left:-140px;text-align:center;font-weight:900;font-size:40px;color:#fff}}
#{i} .l{{position:absolute;top:0;width:320px;margin-left:-160px;text-align:center;font-weight:800;font-size:24px;letter-spacing:3px;color:#ffc9cf}}'''
TLINE_HTML = lambda i, l1, y1, l2, y2: f'''<div id="{i}"><div class="bar"></div><div class="pt p1" style="left:40px"></div><div class="pt p2" style="left:640px"></div>
      <div class="l l1" style="left:40px">{l1}</div><div class="l l2" style="left:640px">{l2}</div><div class="y y1" style="left:40px">{y1}</div><div class="y y2" style="left:640px">{y2}</div></div>'''
BIG_CSS = lambda i, col: f'''#{i}{{position:absolute;left:1160px;width:720px;top:290px;text-align:center;opacity:0}}
#{i} .n{{font-weight:900;font-size:120px;line-height:1;color:{col};text-shadow:0 0 40px {col}88}}
#{i} .u{{font-weight:800;font-size:28px;letter-spacing:5px;color:#ffe9d0;margin-top:8px}}'''

HOV = '[0.3, 0.06, 12.5, 0.1, 0.5, 0]'
HFRONT = '[0.35, 0.1, 6.8, 0.2, -0.2, 0.6]'
HBLOCK = '[0.22, 0.08, 3.6, 0.0, 0.2, 1.0]'
HVALVE = '[0.25, 0.15, 4.4, 0.15, 1.1, 0]'
HBACK = '[3.0, 0.2, 6.5, 0.6, 0.9, -0.7]'
HGRAFT = '[0.35, 0.1, 9.0, 0.3, 0.6, 0.5]'
BODYW = '[0.0, 0.04, 17.5, 60, 0.3, 0]'
ARMV = '[0.12, 0.04, 8.0, 59.35, 1.6, 0]'
CHEST = '[0.05, 0.04, 6.0, 60, 2.1, 0]'
AV = '[0.5, 0.15, 5.0, 120, 0, 0]'
AVC = '[0.35, 0.12, 3.8, 120, 0, 0]'

# ------------------------------------------------------------------ S0: cold open
SEG['S0'] = dict(
  cues=dict(beating=(1, 'beating'), second=(1, 'second'), born=(1, 'born'), impossible=(2, 'impossible'), blocked=(3, 'blocked'), wrist=(3, 'wrist'), wrist4=(4, 'wrist'),
            valve=(5, 'valve'), chest5=(5, 'chest'), burn=(6, 'burn'), zap=(6, 'zap'), ring=(6, 'ring'), rhythm=(6, 'rhythm'),
            stop=(7, 'stop'), completely=(7, 'completely'), machine=(7, 'machine'), alive=(7, 'alive'), four=(8, 'four'), shown=(8, 'shown'), chest8=(8, 'chest')),
  events=lambda c: [dict(kind='heartbeat', t=0.3 + i * 0.9, gain=0.35) for i in range(int(c['impossible'] / 0.9))] + [
      dict(kind='whoosh', t=c['blocked'] - 0.25, dur=0.6, gain=0.3), dict(kind='whoosh', t=c['wrist'], dur=1.4, up=True, gain=0.2), dict(kind='pop', t=c['wrist4'] - 0.1, gain=0.3),
      dict(kind='whoosh', t=c['valve'] - 0.3, dur=0.6, gain=0.3), dict(kind='rise', t=c['valve'] - 0.1, dur=0.7, gain=0.15), dict(kind='whoosh', t=c['burn'] - 0.3, dur=0.6, gain=0.3),
      dict(kind='snap', t=c['zap'], gain=0.4)] + [dict(kind='tick', t=c['ring'] + i * 0.09, gain=0.08, f=2600) for i in range(12)] + [
      dict(kind='whoosh', t=c['stop'] - 0.3, dur=0.6, gain=0.3), dict(kind='heartbeat', t=c['stop'] - 0.2, gain=0.4), dict(kind='whoosh', t=c['machine'] - 0.3, dur=0.6, gain=0.3),
      dict(kind='whoosh', t=c['four'] - 0.3, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=c['four'], gain=0.2), dict(kind='rise', t=c['shown'] - 0.3, dur=0.8, gain=0.15)],
  css=ECG_CSS,
  html=ECG_HTML + Q.format(id='q1') + '''
    <div class="ov" id="c-sec"><div class="chip" style="left:120px;top:160px">~1 BEAT EVERY SECOND</div></div>
    <div class="lab r" id="lab-wrist" data-anchor="wrist"><div class="dot"></div><div class="ln"></div><div class="bx">A TINY HOLE IN YOUR WRIST</div></div>
    <div class="ov" id="pv1"><div class="chip" style="left:120px;top:160px">1 · A STENT THROUGH YOUR WRIST</div></div>
    <div class="ov" id="pv2"><div class="chip gold" style="left:120px;top:160px">2 · A NEW VALVE, NO OPEN CHEST</div></div>
    <div class="ov" id="pv3"><div class="chip" style="left:120px;top:160px;border-color:#9fd8ff;color:#d6ecff">3 · A RING OF SCARS</div></div>
    <div class="ov" id="pv4"><div class="chip hot" style="left:120px;top:160px">4 · A STOPPED HEART</div></div>
    <div class="lab r" id="lab-hlm" data-anchor="hlm"><div class="dot"></div><div class="ln"></div><div class="bx">A MACHINE KEEPS YOU ALIVE</div></div>
    <div class="card2" id="card4" style="left:50%;top:140px;transform:translateX(-50%)"><div class="k">SHOWN FROM INSIDE YOUR CHEST</div><div class="v">4 HEART PROCEDURES</div></div>''',
  keys='''
  add('cam', [0, [0.0, 0.05, 14.5, 0.1, 0.4, 0]], [c.impossible, [0.45, 0.06, 11.5, 0.1, 0.4, 0]], [c.blocked - 0.12, [0.5, 0.06, 11.2, 0.1, 0.4, 0]]);
  step('cam', c.blocked - 0.1, [0.5, 0.06, 11.2, 0.1, 0.4, 0], [0.12, 0.04, 8.0, 59.35, 1.15, 0]);
  add('cam', [c.wrist4, [0.1, 0.04, 8.6, 59.6, 1.6, 0]], [c.valve - 0.12, [0.08, 0.04, 8.8, 59.7, 1.7, 0]]);
  step('cam', c.valve - 0.1, [0.08, 0.04, 8.8, 59.7, 1.7, 0], [0.4, 0.15, 4.8, 0.15, 1.1, 0]);
  add('cam', [c.burn - 0.12, ''' + HVALVE + ''']);
  step('cam', c.burn - 0.1, ''' + HVALVE + ''', [2.75, 0.2, 7.0, 0.6, 0.9, -0.7]);
  add('cam', [c.stop - 0.12, ''' + HBACK + ''']);
  step('cam', c.stop - 0.1, ''' + HBACK + ''', [0.35, 0.08, 8.0, 0.2, 0.2, 0.4]);
  add('cam', [c.machine - 0.12, [0.3, 0.08, 7.6, 0.2, 0.2, 0.4]]);
  step('cam', c.machine - 0.1, [0.3, 0.08, 7.6, 0.2, 0.2, 0.4], [0.2, 0.05, 9.0, 61.0, 1.9, 0]);
  add('cam', [c.four - 0.12, [0.25, 0.05, 8.6, 61.0, 1.9, 0]]);
  step('cam', c.four - 0.1, [0.25, 0.05, 8.6, 61.0, 1.9, 0], [-0.3, 0.05, 13.0, 0.1, 0.4, 0]);
  add('cam', [c.end, [0.35, 0.06, 12.0, 0.1, 0.4, 0], 'l']);
  add('ecg', [0, 0], [0.6, 1], [c.blocked - 0.2, 1], [c.blocked, 0], [c.stop, 0], [c.stop + 0.3, 1], [c.machine - 0.2, 1], [c.machine, 0]);
  add('elec', [0, 0.8], [c.blocked - 0.12, 0.8]); step('elec', c.blocked - 0.1, 0.8, 0); step('elec', c.four - 0.1, 0, 0.8); add('coro', [0, 1]);
  add('r_rad', [0, 0], [c.wrist - 0.1, 0], [c.valve - 0.3, 1, 's']); step('r_rad', c.valve - 0.1, 1, 0); add('tipRoute', [0, 0]);
  hold('valve', 1); add('calc', [0, 1]); add('heartOp', [0, 1], [c.valve - 0.12, 1]); step('heartOp', c.valve - 0.1, 1, 0.25); step('heartOp', c.burn - 0.1, 0.25, 1);
  add('tav', [0, 0], [c.valve - 0.12, 0]); step('tav', c.valve - 0.1, 0, 0.82); add('tav', [c.valve + 0.9, 1, 's'], [c.burn - 0.12, 1]); step('tav', c.burn - 0.1, 1, 0);
  add('tavCath', [0, 0], [c.valve - 0.12, 0]); step('tavCath', c.valve - 0.1, 0, 0.82); add('tavCath', [c.valve + 0.9, 1, 's'], [c.burn - 0.12, 1]); step('tavCath', c.burn - 0.1, 1, 0);
  add('tavExp', [0, 0], [c.chest5 - 0.6, 0], [c.chest5, 1, 'o']); add('push', [0, 0], [c.chest5 - 0.6, 0], [c.chest5, 1, 'o']); add('tavBal', [0, 0], [c.chest5 - 0.6, 0], [c.chest5 - 0.3, 1], [c.chest5 + 0.4, 0]);
  add('pv', [0, 0.35], [c.burn - 0.12, 0.35]); step('pv', c.burn - 0.1, 0.35, 1); step('pv', c.stop - 0.1, 1, 0.35);
  add('rings', [0, 0], [c.burn, 0], [c.rhythm + 0.3, 4, 'l']); step('rings', c.stop - 0.1, 4, 0);
  add('pfa', [0, 0], [c.zap - 0.05, 0], [c.zap + 0.05, 1], [c.zap + 0.6, 0]); add('pfaAt', [0, 2]);
  add('stop', [0, 0], [c.stop - 0.12, 0]); step('stop', c.stop - 0.1, 0, 1); step('stop', c.four - 0.1, 1, 0);
  add('cold', [0, 0], [c.stop, 0], [c.completely + 0.5, 1]); step('cold', c.four - 0.1, 1, 0);
  add('hlm', [0, 0], [c.machine - 0.12, 0]); step('hlm', c.machine - 0.1, 0, 1); add('hlmFlow', [0, 1]); add('arteries', [0, 0.5]);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl='''
  chip('#c-sec', c.second - 0.3, c.blocked - 0.2);
  flash(c.blocked - 0.12, 0.7); lab('#lab-wrist', c.wrist - 0.05, c.valve - 0.2); chip('#pv1', c.blocked, c.valve - 0.2); qmark('#q1', c.wrist4 - 0.5, c.valve - 0.25);
  flash(c.valve - 0.12, 0.7); chip('#pv2', c.valve, c.burn - 0.2);
  flash(c.burn - 0.12, 0.7); chip('#pv3', c.burn, c.stop - 0.2); flash(c.zap, 0.5);
  flash(c.stop - 0.12, 0.7); chip('#pv4', c.stop, c.four - 0.2); red(c.completely, 0.4);
  flash(c.machine - 0.12, 0.7); lab('#lab-hlm', c.machine, c.four - 0.2);
  flash(c.four - 0.12, 0.8); card('#card4', c.four, c.end - 0.3);''')

# ------------------------------------------------------------------ S1: stent through the wrist
SEG['S1'] = dict(chapter=1, title='A STENT THROUGH YOUR WRIST',
  cues=dict(fix=(1, 'fix'), muscle=(2, 'muscle'), arteries2=(2, 'arteries'), coronary=(2, 'coronary'), plaque=(3, 'plaque'), build=(3, 'build'), cracks=(4, 'cracks'), clot=(4, 'clot'), closes=(4, 'closes'),
            attack=(5, 'attack'), oxygen=(5, 'oxygen'), die=(5, 'die'), fast6=(6, 'fast'), minute=(7, 'minute'), risk=(7, 'risk'), puncture=(8, 'puncture'), wrist8=(8, 'wrist'),
            slide=(9, 'slide'), arm=(9, 'arm'), shoulder=(9, 'shoulder'), opening=(9, 'opening'), dye=(10, 'dye'), screen=(10, 'screen'), shows=(10, 'shows'),
            wire=(11, 'wire'), guitar=(11, 'guitar'), slips=(11, 'slips'), balloon12=(12, 'balloon'), inflates=(12, 'inflates'), squeezes=(13, 'squeezes'), rushes=(13, 'rushes'),
            stent14=(14, 'stent'), mesh14=(14, 'mesh'), another=(14, 'another'), expands=(15, 'expands'), deflates=(15, 'deflates'), comes=(15, 'comes'), stays=(15, 'stays'), holding=(15, 'holding'),
            why=(16, 'why'), groin=(17, 'groin'), bleed=(17, 'bleed'), skin=(18, 'skin'), fewer=(18, 'fewer'), walk=(18, 'walk'), guidelines=(19, 'guidelines'), default=(19, 'default'),
            later=(20, 'later'), eighty=(20, 'eighty'), angioplasty=(21, 'angioplasty'), zurich=(21, 'zurich'), seventy=(21, 'seventy'), thirty=(21, 'thirty'), twenty=(22, 'twenty'), well=(22, 'well')),
  events=lambda c: [dict(kind='whoosh', t=0.15, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=0.5, gain=0.15), dict(kind='ding', t=c['coronary'], gain=0.12),
      dict(kind='whoosh', t=c['plaque'] - 0.3, dur=0.6, gain=0.3), dict(kind='rise', t=c['build'] - 0.2, dur=1.0, gain=0.12), dict(kind='snap', t=c['cracks'], gain=0.4),
      dict(kind='pop', t=c['clot'], gain=0.3), dict(kind='heartbeat', t=c['closes'], gain=0.4), dict(kind='whoosh', t=c['attack'] - 0.3, dur=0.6, gain=0.3), dict(kind='heartbeat', t=c['attack'], gain=0.45),
      dict(kind='heartbeat', t=c['oxygen'], gain=0.35), dict(kind='pop', t=c['fast6'] - 0.6, gain=0.3), dict(kind='tick', t=c['minute'], gain=0.15, f=3000), dict(kind='tick', t=c['minute'] + 0.5, gain=0.12, f=3000),
      dict(kind='whoosh', t=c['puncture'] - 0.3, dur=0.6, gain=0.3), dict(kind='pop', t=c['puncture'], gain=0.2), dict(kind='whoosh', t=c['slide'], dur=2.4, up=True, gain=0.22),
      dict(kind='whoosh', t=c['dye'] - 0.3, dur=0.6, gain=0.3), dict(kind='tick', t=c['dye'], gain=0.15, f=3200), dict(kind='ding', t=c['shows'], gain=0.15),
      dict(kind='whoosh', t=c['wire'] - 0.3, dur=0.6, gain=0.3), dict(kind='slice', t=c['slips'], gain=0.2), dict(kind='rise', t=c['inflates'] - 0.3, dur=0.6, gain=0.18), dict(kind='pop', t=c['inflates'] + 0.3, gain=0.3),
      dict(kind='whoosh', t=c['rushes'], dur=1.2, up=True, gain=0.22), dict(kind='ding', t=c['stent14'], gain=0.15), dict(kind='rise', t=c['expands'] - 0.2, dur=0.5, gain=0.18), dict(kind='pop', t=c['expands'] + 0.3, gain=0.3),
      dict(kind='whoosh', t=c['comes'], dur=0.8, up=False, gain=0.2), dict(kind='ding', t=c['stays'], gain=0.18), dict(kind='pop', t=c['why'] - 0.6, gain=0.3),
      dict(kind='whoosh', t=c['groin'] - 0.3, dur=0.6, gain=0.3), dict(kind='pop', t=c['bleed'], gain=0.2), dict(kind='ding', t=c['fewer'], gain=0.15), dict(kind='ding', t=c['default'], gain=0.15),
      dict(kind='pop', t=c['eighty'], gain=0.2), dict(kind='pop', t=c['seventy'], gain=0.2), dict(kind='ding', t=c['well'], gain=0.18)],
  css=ECG_CSS + TLINE_CSS('tl1', '#ff8f9f', '#ffe3a8'),
  html=ECG_HTML + Q.format(id='q1') + Q.format(id='q2') + '''
    <div class="lab r" id="lab-coro" data-anchor="lad"><div class="dot"></div><div class="ln"></div><div class="bx">CORONARY ARTERIES<small>THE HEART'S OWN FUEL LINES</small></div></div>
    <div class="lab r gold" id="lab-plaque" data-anchor="plaque"><div class="dot"></div><div class="ln"></div><div class="bx">FATTY PLAQUE</div></div>
    <div class="lab r hot" id="lab-clot" data-anchor="clot"><div class="dot"></div><div class="ln"></div><div class="bx">BLOOD CLOT</div></div>
    <div class="ov" id="ov-attack"><div class="chip hot" style="left:120px;top:160px">HEART ATTACK</div></div>
    <div class="lab r hot" id="lab-inf" data-anchor="infarct"><div class="dot"></div><div class="ln"></div><div class="bx">NO OXYGEN<small>MUSCLE STARTS TO DIE</small></div></div>
    <div class="ov" id="ov-min"><div class="chip hot" style="left:120px;top:160px">EVERY MINUTE: MORE MUSCLE AT RISK</div></div>
    <div class="lab r" id="lab-wr" data-anchor="wrist"><div class="dot"></div><div class="ln"></div><div class="bx">TINY PUNCTURE<small>WRIST ARTERY</small></div></div>
    <div class="lab r" id="lab-tip" data-anchor="tip"><div class="dot"></div><div class="ln"></div><div class="bx">THIN TUBE</div></div>
    <div class="ov" id="ov-xr"><div class="chip" style="left:120px;top:160px;border-color:#fff;color:#fff">DYE + LIVE X-RAY</div></div>
    <div class="lab r hot" id="lab-blk" data-anchor="block"><div class="dot"></div><div class="ln"></div><div class="bx">BLOCKED</div></div>
    <div class="lab r" id="lab-wire" data-anchor="wire"><div class="dot"></div><div class="ln"></div><div class="bx">WIRE<small>AS THIN AS A GUITAR STRING</small></div></div>
    <div class="lab r" id="lab-bal" data-anchor="balloon"><div class="dot"></div><div class="ln"></div><div class="bx">BALLOON</div></div>
    <div class="ov" id="ov-flow"><div class="chip green" style="left:120px;top:160px">BLOOD FLOWS AGAIN</div></div>
    <div class="lab r gold" id="lab-stent" data-anchor="stent"><div class="dot"></div><div class="ln"></div><div class="bx">STENT<small>METAL MESH TUBE</small></div></div>
    <div class="ov" id="ov-stays"><div class="chip green" style="left:120px;top:160px">THE MESH STAYS. THE ARTERY STAYS OPEN.</div></div>
    <div class="lab r hot" id="lab-groin" data-anchor="groin"><div class="dot"></div><div class="ln"></div><div class="bx">GROIN ARTERY<small>CAN BLEED A LOT</small></div></div>
    <div class="lab r green" id="lab-wr2" data-anchor="wrist"><div class="dot"></div><div class="ln"></div><div class="bx">WRIST<small>CLOSE TO THE SKIN</small></div></div>
    <div class="ov" id="ov-few"><div class="chip green" style="left:120px;top:160px">FEWER BLEEDING PROBLEMS</div></div>
    <div class="ov" id="ov-walk"><div class="chip green" style="left:120px;top:230px">UP AND WALKING SOONER</div></div>
    <div class="card2" id="card-def" style="left:120px;top:150px"><div class="k">TODAY'S GUIDELINES</div><div class="v">THE WRIST IS THE DEFAULT</div></div>
    ''' + TLINE_HTML('tl1', 'FIRST BALLOON', '1977', 'FIRST STENTS', '1986') + '''
    <div class="card2" id="card-man" style="left:120px;top:150px"><div class="k">ZURICH · A 38-YEAR-OLD MAN</div><div class="v">STILL WELL 25+ YEARS LATER</div></div>''',
  keys='''
  add('cam', [0, ''' + HOV + '''], [c.muscle, [0.3, 0.08, 9.0, 0.15, 0.0, 0.4]], [c.coronary, ''' + HFRONT + '''], [c.plaque - 0.12, [0.4, 0.1, 6.4, 0.2, -0.2, 0.6]]);
  step('cam', c.plaque - 0.1, [0.4, 0.1, 6.4, 0.2, -0.2, 0.6], [0.35, 0.12, 6.0, 120, 0, 0]);
  add('cam', [c.cracks, ''' + AVC + '''], [c.attack - 0.12, [0.3, 0.12, 3.6, 120, 0, 0]]);
  step('cam', c.attack - 0.1, [0.3, 0.12, 3.6, 120, 0, 0], [0.3, 0.1, 6.5, 0.3, -0.5, 0.6]);
  add('cam', [c.die, [0.35, 0.08, 5.2, 0.35, -0.8, 0.8]], [c.puncture - 0.12, [0.38, 0.08, 5.0, 0.35, -0.8, 0.8]]);
  step('cam', c.puncture - 0.1, [0.38, 0.08, 5.0, 0.35, -0.8, 0.8], [0.15, 0.04, 4.0, 58.95, 0.6, 0.1]);
  add('cam', [c.slide, [0.12, 0.04, 6.0, 59.1, 0.9, 0.1]], [c.shoulder, [0.08, 0.04, 6.4, 59.5, 2.3, 0.1], 's'], [c.opening, [0.05, 0.04, 5.0, 60.05, 2.3, 0.1], 's'], [c.dye - 0.12, [0.05, 0.04, 4.6, 60.1, 2.2, 0.1]]);
  step('cam', c.dye - 0.1, [0.05, 0.04, 4.6, 60.1, 2.2, 0.1], [0.3, 0.1, 5.5, 0.2, -0.1, 0.8]);
  add('cam', [c.shows, ''' + HBLOCK + '''], [c.wire - 0.12, [0.2, 0.08, 3.5, 0.0, 0.2, 1.0]]);
  step('cam', c.wire - 0.1, [0.2, 0.08, 3.5, 0.0, 0.2, 1.0], ''' + AV + ''');
  add('cam', [c.inflates, ''' + AVC + '''], [c.rushes, [0.45, 0.14, 4.4, 120, 0, 0]], [c.expands, ''' + AVC + '''], [c.holding, [0.6, 0.18, 4.6, 120.2, 0, 0]], [c.groin - 0.12, [0.62, 0.18, 4.7, 120.2, 0, 0]]);
  step('cam', c.groin - 0.1, [0.62, 0.18, 4.7, 120.2, 0, 0], [0.05, 0.04, 9.0, 59.8, -0.2, 0]);
  add('cam', [c.skin - 0.12, [0.05, 0.04, 9.4, 59.8, 0.0, 0]]);
  step('cam', c.skin - 0.1, [0.05, 0.04, 9.4, 59.8, 0.0, 0], [0.15, 0.04, 6.5, 59.2, 1.0, 0.1]);
  add('cam', [c.later - 0.12, [0.1, 0.04, 7.2, 59.3, 1.3, 0.1]]);
  step('cam', c.later - 0.1, [0.1, 0.04, 7.2, 59.3, 1.3, 0.1], [0.5, 0.15, 5.5, 120, 0, 0]);
  add('cam', [c.end, [0.9, 0.2, 6.0, 120, 0, 0], 'l']);
  add('ecg', [0, 0], [c.muscle, 0], [c.muscle + 0.4, 1], [c.plaque - 0.2, 1], [c.plaque, 0], [c.attack, 0], [c.attack + 0.4, 1], [c.puncture - 0.2, 1], [c.puncture, 0]);
  add('bpm', [0, 70], [c.attack, 70], [c.attack + 1.5, 105], [c.puncture, 105]);
  add('coro', [0, 1], [c.coronary - 0.2, 1], [c.coronary + 0.3, 2.0], [c.plaque, 1.2]);
  add('blocks', [0, 0], [c.attack - 0.12, 0]); step('blocks', c.attack - 0.1, 0, 0.34); add('blocks', [c.dye, 0.34], [c.dye + 0.01, 0]);
  add('infarct', [0, 0], [c.oxygen, 0], [c.die + 0.6, 1]);
  add('dye', [0, 0], [c.dye - 0.05, 0], [c.screen, 1]); add('dyeStop', [0, 0.3]);
  // artery close-up
  add('blood', [0, 1]); add('plaque', [0, 0.05], [c.plaque, 0.05], [c.build + 1.2, 1, 's']);
  add('clot', [0, 0], [c.clot - 0.1, 0], [c.clot + 0.5, 1, 'o']); add('flow', [0, 1], [c.clot, 1], [c.closes + 0.4, 0.05], [c.rushes - 0.1, 0.05], [c.rushes + 0.6, 1]);
  add('xr', [0, 0]);
  add('wire', [0, 0], [c.wire - 0.1, 0], [c.slips + 0.6, 1, 'o']);
  add('balOn', [0, 0], [c.balloon12 - 0.35, 0]); step('balOn', c.balloon12 - 0.3, 0, 1);
  add('balOut', [0, 1], [c.balloon12 - 0.3, 1], [c.inflates - 0.1, 0, 'o'], [c.squeezes + 1.0, 0], [c.stent14 - 0.2, 1, 'i'], [c.another - 0.3, 1], [c.another + 0.5, 0, 'o'], [c.comes - 0.05, 0], [c.comes + 0.9, 1, 'i']);
  add('bal', [0, 0], [c.inflates - 0.05, 0], [c.inflates + 0.5, 1, 'o'], [c.squeezes + 0.9, 1], [c.squeezes + 1.2, 0], [c.expands - 0.05, 0], [c.expands + 0.5, 1, 'o'], [c.deflates - 0.1, 1], [c.deflates + 0.3, 0]);
  add('open', [0, 0], [c.inflates, 0], [c.inflates + 0.6, 1, 'o']);
  add('stentOn', [0, 0], [c.another - 0.35, 0]); step('stentOn', c.another - 0.3, 0, 1);
  add('stentX', [0, -6], [c.another - 0.3, -6], [c.another + 0.5, 0, 'o']); add('stentR', [0, 0], [c.expands - 0.05, 0], [c.expands + 0.5, 1, 'o']);
  // body
  add('r_rad', [0, 0], [c.puncture, 0], [c.wrist8, 0.03], [c.slide, 0.04], [c.shoulder + 0.2, 0.55, 's'], [c.opening + 0.6, 1, 's']); add('tipRoute', [0, 0], [c.groin - 0.2, 0], [c.groin - 0.1, 1], [c.skin - 0.1, 0]);
  add('r_fem', [0, 0], [c.groin - 0.1, 0], [c.groin + 0.4, 0.06]); add('arteries', [0, 0.55]);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl='''
  lab('#lab-coro', c.coronary - 0.1, c.plaque - 0.2);
  flash(c.plaque - 0.12, 0.7); lab('#lab-plaque', c.plaque + 0.3, c.cracks - 0.1); lab('#lab-clot', c.clot + 0.2, c.attack - 0.2); red(c.cracks, 0.35);
  flash(c.attack - 0.12, 0.7); chip('#ov-attack', c.attack - 0.05, c.fast6 - 0.6); red(c.attack, 0.45); lab('#lab-inf', c.oxygen, c.fast6 - 0.6);
  qmark('#q1', c.fast6 - 0.7, c.minute - 0.6); chip('#ov-min', c.minute - 0.2, c.puncture - 0.2);
  flash(c.puncture - 0.12, 0.7); lab('#lab-wr', c.puncture - 0.05, c.arm); lab('#lab-tip', c.arm, c.dye - 0.2);
  flash(c.dye - 0.12, 0.7); ''' + xr_on('c.dye - 0.12') + ''' chip('#ov-xr', c.dye, c.wire - 0.2); lab('#lab-blk', c.shows - 0.1, c.wire - 0.2); ''' + xr_off('c.wire - 0.12') + '''
  flash(c.wire - 0.12, 0.7); lab('#lab-wire', c.guitar - 0.4, c.balloon12 + 0.2);
  lab('#lab-bal', c.inflates - 0.1, c.rushes - 0.1); chip('#ov-flow', c.rushes - 0.1, c.stent14 - 0.2);
  lab('#lab-stent', c.mesh14 - 0.1, c.why - 0.6); chip('#ov-stays', c.stays - 0.1, c.why - 0.6);
  qmark('#q2', c.why - 0.6, c.groin - 0.15);
  flash(c.groin - 0.12, 0.7); lab('#lab-groin', c.groin, c.skin - 0.15);
  flash(c.skin - 0.12, 0.7); lab('#lab-wr2', c.skin - 0.05, c.later - 0.2); chip('#ov-few', c.fewer - 0.1, c.guidelines - 0.2); chip('#ov-walk', c.walk - 0.1, c.guidelines - 0.2);
  card('#card-def', c.guidelines - 0.1, c.later - 0.2);
  flash(c.later - 0.12, 0.6);
  tl.fromTo('#tl1', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.later - 0.05); tl.set(['#tl1 .p1', '#tl1 .l1', '#tl1 .y1', '#tl1 .bar'], { opacity: 0 }, 0);
  tl.fromTo(['#tl1 .p2', '#tl1 .l2', '#tl1 .y2'], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, c.eighty - 0.3);
  tl.fromTo(['#tl1 .p1', '#tl1 .l1', '#tl1 .y1'], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, c.seventy - 0.3);
  tl.fromTo('#tl1 .bar', { opacity: 1, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, c.seventy);
  tl.to('#tl1', { opacity: 0, duration: 0.25 }, c.twenty - 0.3);
  card('#card-man', c.twenty - 0.2, c.end - 0.3);''')

# ------------------------------------------------------------------ S2: a new valve through the leg (TAVI)
SEG['S2'] = dict(chapter=2, title='A NEW VALVE THROUGH YOUR LEG',
  cues=dict(valve1=(1, 'valve'), leg=(1, 'leg'), aortic=(2, 'aortic'), opens=(2, 'opens'), heartbeat=(2, 'heartbeat'), stiff=(3, 'stiff'), calcium=(3, 'calcium'), barely=(3, 'barely'), push=(3, 'push'),
            surgery=(4, 'surgery'), sick=(4, 'sick'), two=(5, 'two'), rouen=(5, 'rouen'), cribier=(5, 'cribier'), new5=(5, 'new'), patient=(6, 'patient'), fifty=(6, 'fifty'), critical=(6, 'critical'), resort=(6, 'resort'),
            tissue=(7, 'tissue'), frame=(7, 'frame'), crimped=(7, 'crimped'), balloon7=(7, 'balloon'), small=(8, 'small'), travel=(8, 'travel'), heart8=(8, 'heart'),
            today9=(9, 'today'), groin=(9, 'groin'), old9=(9, 'old'), land=(10, 'land'), spot=(10, 'spot'), live=(10, 'live'), strangest=(11, 'strangest'), what=(12, 'what'),
            race=(13, 'race'), hundred=(13, 'hundred'), speed=(14, 'speed'), barely14=(14, 'barely'), stops14=(14, 'stops'), seconds=(14, 'seconds'),
            moment=(15, 'moment'), inflates=(15, 'inflates'), opens15=(15, 'opens'), pushes=(15, 'pushes'), leaflets=(15, 'leaflets'),
            pacing=(16, 'pacing'), slows=(16, 'slows'), working=(16, 'working'), immediately=(16, 'immediately'), asleep=(17, 'asleep'), often=(18, 'often'), sedation=(18, 'sedation'), anesthesia=(18, 'anesthesia'),
            study=(19, 'study'), eighty=(19, 'eighty'), home=(19, 'home'), united=(20, 'united'), eleven=(20, 'eleven'), forty=(20, 'forty'), using=(20, 'using')),
  events=lambda c: [dict(kind='whoosh', t=0.15, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=0.5, gain=0.15), dict(kind='whoosh', t=c['aortic'] - 0.3, dur=0.6, gain=0.3),
      dict(kind='heartbeat', t=c['opens'], gain=0.3), dict(kind='heartbeat', t=c['heartbeat'], gain=0.3), dict(kind='tick', t=c['calcium'], gain=0.15, f=3000), dict(kind='heartbeat', t=c['push'], gain=0.4),
      dict(kind='pop', t=c['sick'], gain=0.2), dict(kind='ding', t=c['two'], gain=0.15), dict(kind='pop', t=c['fifty'], gain=0.2), dict(kind='whoosh', t=c['tissue'] - 0.3, dur=0.6, gain=0.3),
      dict(kind='rise', t=c['crimped'] - 0.3, dur=0.6, gain=0.12), dict(kind='snap', t=c['crimped'] + 0.3, gain=0.25), dict(kind='whoosh', t=c['groin'] - 0.4, dur=0.6, gain=0.3), dict(kind='whoosh', t=c['groin'], dur=2.0, up=True, gain=0.2),
      dict(kind='whoosh', t=c['land'] - 0.3, dur=0.6, gain=0.3), dict(kind='tick', t=c['live'], gain=0.15, f=3200), dict(kind='rise', t=c['strangest'] - 0.2, dur=0.8, gain=0.15), dict(kind='pop', t=c['what'] - 0.1, gain=0.3)]
      + [dict(kind='tick', t=c['race'] + i * 0.3, gain=0.07, f=1800) for i in range(int(max(0, c['pacing'] - c['race']) / 0.3))] + [
      dict(kind='rise', t=c['inflates'] - 0.4, dur=0.6, gain=0.2), dict(kind='pop', t=c['inflates'] + 0.2, gain=0.35), dict(kind='ding', t=c['pushes'], gain=0.15),
      dict(kind='heartbeat', t=c['slows'], gain=0.35), dict(kind='heartbeat', t=c['slows'] + 0.9, gain=0.35), dict(kind='ding', t=c['immediately'], gain=0.2), dict(kind='pop', t=c['asleep'] - 0.6, gain=0.3),
      dict(kind='ding', t=c['sedation'], gain=0.12), dict(kind='pop', t=c['eighty'], gain=0.25), dict(kind='pop', t=c['eleven'], gain=0.2), dict(kind='ding', t=c['forty'], gain=0.15)],
  css=ECG_CSS + BIG_CSS('bpmc', '#ff8f9f') + BIG_CSS('c80', '#7dffb8') + TLINE_CSS('tl2', '#7fe3ff', '#ffe3a8'),
  html=ECG_HTML + Q.format(id='q1') + Q.format(id='q2') + '''
    <div class="lab r gold" id="lab-av" data-anchor="valve"><div class="dot"></div><div class="ln"></div><div class="bx">AORTIC VALVE<small>OPENS EVERY HEARTBEAT</small></div></div>
    <div class="lab r gold" id="lab-ca" data-anchor="valve"><div class="dot"></div><div class="ln"></div><div class="bx">CALCIUM<small>STIFF. BARELY OPENS.</small></div></div>
    <div class="ov" id="ov-surg"><div class="chip" style="left:120px;top:160px">THE OLD FIX: OPEN-HEART SURGERY</div></div>
    <div class="ov" id="ov-sick"><div class="chip hot" style="left:120px;top:230px">SOME PATIENTS: TOO SICK FOR IT</div></div>
    <div class="card2" id="card-02" style="left:120px;top:150px"><div class="k">2002 · ROUEN, FRANCE</div><div class="v">DR. ALAIN CRIBIER</div></div>
    <div class="ov" id="ov-last"><div class="chip hot" style="left:120px;top:160px">57-YEAR-OLD MAN · A LAST RESORT</div></div>
    <div class="lab r" id="lab-tv" data-anchor="newvalve"><div class="dot"></div><div class="ln"></div><div class="bx">NEW VALVE<small>ANIMAL TISSUE + METAL FRAME</small></div></div>
    <div class="ov" id="ov-crimp"><div class="chip gold" style="left:120px;top:160px">CRIMPED ONTO A BALLOON</div></div>
    <div class="lab r" id="lab-gr" data-anchor="groin"><div class="dot"></div><div class="ln"></div><div class="bx">IN THROUGH THE GROIN</div></div>
    <div class="ov" id="ov-live"><div class="chip" style="left:120px;top:160px;border-color:#fff;color:#fff">LIVE X-RAY</div></div>
    <div id="bpmc"><div class="n" id="bpmc-n">70</div><div class="u">BEATS PER MINUTE</div></div>
    <div class="ov" id="ov-stop"><div class="chip hot" style="left:120px;top:160px">BLOOD FLOW ALMOST STOPS</div></div>
    <div class="lab r gold" id="lab-tv2" data-anchor="newvalve"><div class="dot"></div><div class="ln"></div><div class="bx">NEW VALVE OPENS<small>OLD LEAFLETS PUSHED ASIDE</small></div></div>
    <div class="ov" id="ov-work"><div class="chip green" style="left:120px;top:160px">WORKS IMMEDIATELY</div></div>
    <div class="ov" id="ov-sed"><div class="chip" style="left:120px;top:160px">MOST CASES: SEDATION, NOT FULL ANESTHESIA</div></div>
    <div id="c80"><div class="n"><span id="c80-n">0</span>%</div><div class="u">HOME THE NEXT DAY · SELECTED PATIENTS</div></div>
    ''' + TLINE_HTML('tl2', '41 COUNTRIES', 'BEFORE', 'USA APPROVAL', '2011'),
  keys='''
  add('cam', [0, ''' + HOV + '''], [c.aortic - 0.12, [0.25, 0.06, 11.0, 0.1, 0.5, 0]]);
  step('cam', c.aortic - 0.1, [0.25, 0.06, 11.0, 0.1, 0.5, 0], [0.5, 0.18, 4.8, 0.15, 1.1, 0]);
  add('cam', [c.calcium, [0.3, 0.2, 3.6, 0.15, 0.95, 0]], [c.surgery, [0.15, 0.1, 6.5, 0.15, 0.9, 0]], [c.two, [0.0, 0.06, 9.5, 0.1, 0.5, 0]], [c.tissue - 0.12, [-0.1, 0.06, 9.6, 0.1, 0.5, 0]]);
  step('cam', c.tissue - 0.1, [-0.1, 0.06, 9.6, 0.1, 0.5, 0], [-0.45, 0.12, 2.3, -0.5, 2.6, -0.4]);
  add('cam', [c.travel, [-0.7, 0.15, 3.0, -0.45, 2.62, -0.35]], [c.today9 - 0.12, [-0.75, 0.15, 3.1, -0.45, 2.62, -0.35]]);
  step('cam', c.today9 - 0.1, [-0.75, 0.15, 3.1, -0.45, 2.62, -0.35], [0.0, 0.04, 12.0, 60, 0.6, 0]);
  add('cam', [c.old9 + 0.5, [0.05, 0.04, 8.0, 60.05, 1.9, 0], 's'], [c.land - 0.12, [0.05, 0.04, 7.8, 60.05, 1.9, 0]]);
  step('cam', c.land - 0.1, [0.05, 0.04, 7.8, 60.05, 1.9, 0], [0.35, 0.15, 5.2, -0.1, 1.6, -0.2]);
  add('cam', [c.strangest, ''' + HVALVE + '''], [c.race, [0.3, 0.15, 4.0, 0.15, 1.0, 0]], [c.inflates, [0.4, 0.18, 3.4, 0.15, 0.95, 0]], [c.working, [0.25, 0.15, 3.8, 0.15, 0.95, 0]],
      [c.asleep, [0.1, 0.06, 9.5, 0.9, 0.5, 0]], [c.end, [0.4, 0.06, 11.5, 0.9, 0.5, 0], 'l']);
  add('ecg', [0, 1], [c.aortic - 0.2, 1], [c.aortic, 0], [c.race - 0.4, 0], [c.race, 1], [c.asleep, 1], [c.asleep + 0.3, 0]);
  add('bpm', [0, 70], [c.race - 0.2, 70], [c.race + 0.6, 200, 'o'], [c.pacing - 0.1, 200], [c.slows + 0.5, 70]);
  hold('valve', 1); add('calc', [0, 0], [c.stiff, 0], [c.calcium + 0.5, 1]);
  add('heartOp', [0, 1], [c.aortic - 0.12, 1]); step('heartOp', c.aortic - 0.1, 1, 0.2); add('heartOp', [c.surgery, 0.2], [c.two, 1], [c.tissue - 0.12, 1]); step('heartOp', c.tissue - 0.1, 1, 0.12);
  add('heartOp', [c.today9 - 0.12, 0.12]); step('heartOp', c.today9 - 0.1, 0.12, 1); add('heartOp', [c.land - 0.12, 1]); step('heartOp', c.land - 0.1, 1, 0.2); add('heartOp', [c.working + 1.0, 0.2], [c.asleep, 0.9]);
  add('aortaOp', [0, 1], [c.tissue - 0.12, 1]); step('aortaOp', c.tissue - 0.1, 1, 0.25); add('aortaOp', [c.small - 0.3, 0.25], [c.travel, 0.7]); step('aortaOp', c.today9 - 0.1, 0.25, 1);
  add('tav', [0, 0], [c.tissue - 0.12, 0]); step('tav', c.tissue - 0.1, 0, 0.6); add('tav', [c.travel, 0.6], [c.heart8, 0.66], [c.today9 - 0.12, 0.66]); step('tav', c.today9 - 0.1, 0.66, 0);
  add('tav', [c.land - 0.12, 0]); step('tav', c.land - 0.1, 0, 0.8); add('tav', [c.spot + 0.3, 1, 's']);
  add('tavCath', [0, 0], [c.travel - 0.1, 0], [c.heart8 + 0.3, 0.6]); step('tavCath', c.today9 - 0.1, 0.6, 0); add('tavCath', [c.land - 0.12, 0]); step('tavCath', c.land - 0.1, 0, 0.8); add('tavCath', [c.spot + 0.3, 1, 's'], [c.working + 0.5, 1], [c.immediately + 1.2, 0]);
  add('tavExp', [0, 1], [c.crimped - 0.1, 1], [c.crimped + 0.8, 0, 's'], [c.inflates - 0.05, 0], [c.inflates + 0.6, 1, 'o']); add('push', [0, 0], [c.inflates - 0.05, 0], [c.inflates + 0.6, 1, 'o']);
  add('tavBal', [0, 0], [c.balloon7 - 0.3, 0], [c.balloon7, 1], [c.today9 - 0.1, 1], [c.inflates - 0.1, 1], [c.pacing, 1], [c.pacing + 0.4, 0]);
  add('tavWork', [0, 0], [c.working - 0.1, 0], [c.working + 0.4, 1]);
  add('r_fem', [0, 0], [c.groin - 0.2, 0], [c.old9 + 0.6, 1, 's']); add('tipRoute', [0, 1]); add('arteries', [0, 0.55]);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl=COUNT_JS + '''
  flash(c.aortic - 0.12, 0.7); lab('#lab-av', c.aortic, c.stiff - 0.1); lab('#lab-ca', c.calcium, c.surgery - 0.2);
  chip('#ov-surg', c.surgery - 0.4, c.two - 0.2); chip('#ov-sick', c.sick - 0.2, c.two - 0.2);
  card('#card-02', c.two - 0.1, c.patient - 0.2); chip('#ov-last', c.fifty - 0.2, c.tissue - 0.2);
  flash(c.tissue - 0.12, 0.7); lab('#lab-tv', c.tissue - 0.1, c.crimped - 0.2); chip('#ov-crimp', c.crimped - 0.1, c.today9 - 0.2);
  flash(c.today9 - 0.12, 0.7); lab('#lab-gr', c.groin - 0.2, c.land - 0.2);
  flash(c.land - 0.12, 0.7); ''' + xr_on('c.land - 0.12') + ''' chip('#ov-live', c.live - 0.2, c.strangest); ''' + xr_off('c.strangest') + '''
  qmark('#q1', c.what - 0.3, c.race - 0.1);
  tl.fromTo('#bpmc', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.race - 0.3); count('bpmc-n', 70, 200, c.race, 0.8, v => Math.round(v)); red(c.race + 0.2, 0.3);
  chip('#ov-stop', c.speed + 0.3, c.moment - 0.2);
  flash(c.inflates + 0.1, 0.5); lab('#lab-tv2', c.inflates + 0.3, c.pacing - 0.1);
  count('bpmc-n', 200, 70, c.pacing, 1.6, v => Math.round(v)); tl.to('#bpmc', { opacity: 0, duration: 0.3 }, c.working - 0.3);
  chip('#ov-work', c.immediately - 0.2, c.asleep - 0.6);
  qmark('#q2', c.asleep - 0.6, c.often - 0.1); chip('#ov-sed', c.sedation - 0.3, c.study - 0.2);
  tl.fromTo('#c80', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.eighty - 0.4); count('c80-n', 0, 80, c.eighty - 0.4, 0.8, v => Math.round(v)); tl.to('#c80', { opacity: 0, duration: 0.25 }, c.united - 0.2);
  tl.fromTo('#tl2', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.united - 0.1); tl.set(['#tl2 .p1', '#tl2 .l1', '#tl2 .y1', '#tl2 .bar'], { opacity: 0 }, 0);
  tl.fromTo(['#tl2 .p2', '#tl2 .l2', '#tl2 .y2'], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, c.eleven - 0.3);
  tl.fromTo(['#tl2 .p1', '#tl2 .l1', '#tl2 .y1'], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, c.forty - 0.2);
  tl.fromTo('#tl2 .bar', { opacity: 1, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, c.forty);
  tl.to('#tl2', { opacity: 0, duration: 0.3 }, c.end - 0.4);''')

# ------------------------------------------------------------------ S3: rewiring the heart (ablation)
SEG['S3'] = dict(chapter=3, title='REWIRING YOUR HEART',
  cues=dict(rewiring=(1, 'rewiring'), signal=(2, 'signal'), top=(2, 'top'), wave=(2, 'wave'), fibrillation=(3, 'fibrillation'), common=(3, 'common'), chambers=(3, 'chambers'), quiver=(3, 'quiver'),
            chaotic=(4, 'chaotic'), irregular=(4, 'irregular'), pool=(5, 'pool'), clots=(5, 'clots'), five=(5, 'five'), stroke=(5, 'stroke'), where=(6, 'where'),
            ninety=(7, 'ninety'), bordeaux=(7, 'bordeaux'), tracked=(7, 'tracked'), percent=(8, 'percent'), triggers=(8, 'triggers'), pulmonary=(8, 'pulmonary'), lungs=(8, 'lungs'),
            thread=(9, 'thread'), leg9=(9, 'leg'), right=(9, 'right'), hole=(10, 'hole'), wall=(10, 'wall'), left=(10, 'left'), purpose=(11, 'purpose'), planned=(12, 'planned'), leg12=(12, 'leg'), cut=(12, 'cut'),
            around=(13, 'around'), ring=(13, 'ring'), point=(13, 'point'), dots=(13, 'dots'), scar=(14, 'scar'), electricity=(14, 'electricity'), trapped=(14, 'trapped'),
            heat=(15, 'heat'), cold=(15, 'cold'), esophagus=(15, 'esophagus'), nerve=(15, 'nerve'), behind=(15, 'behind'), newest=(16, 'newest'), pulsed=(16, 'pulsed'),
            bursts=(17, 'bursts'), holes=(17, 'holes'), sensitive=(17, 'sensitive'), approved=(18, 'approved'), december=(18, 'december'), twenty=(18, 'twenty')),
  events=lambda c: [dict(kind='whoosh', t=0.15, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=0.5, gain=0.15)]
      + [dict(kind='heartbeat', t=c['signal'] - 0.5 + i * 0.9, gain=0.3) for i in range(int(max(0, c['fibrillation'] - c['signal'] + 0.5) / 0.9))] + [
      dict(kind='rise', t=c['fibrillation'] - 0.3, dur=0.8, gain=0.15), dict(kind='drill', t=c['quiver'], dur=1.6, gain=0.04), dict(kind='drill', t=c['chaotic'], dur=2.0, gain=0.04),
      dict(kind='pop', t=c['stroke'], gain=0.3), dict(kind='pop', t=c['where'] - 0.6, gain=0.3), dict(kind='whoosh', t=c['ninety'] - 0.3, dur=1.2, gain=0.2), dict(kind='ding', t=c['percent'] - 0.2, gain=0.18),
      dict(kind='whoosh', t=c['thread'] - 0.3, dur=0.6, gain=0.3), dict(kind='whoosh', t=c['thread'], dur=1.8, up=True, gain=0.2), dict(kind='whoosh', t=c['hole'] - 0.4, dur=0.6, gain=0.3),
      dict(kind='snap', t=c['hole'], gain=0.3), dict(kind='pop', t=c['purpose'] - 0.4, gain=0.3), dict(kind='ding', t=c['cut'], gain=0.15), dict(kind='whoosh', t=c['around'] - 0.4, dur=0.6, gain=0.3)]
      + [dict(kind='tick', t=c['around'] + i * 0.11, gain=0.07, f=2600) for i in range(int(max(0, c['scar'] - c['around']) / 0.11))] + [
      dict(kind='ding', t=c['trapped'], gain=0.2), dict(kind='pop', t=c['esophagus'], gain=0.2), dict(kind='rise', t=c['pulsed'] - 0.3, dur=0.5, gain=0.15),
      dict(kind='snap', t=c['pulsed'] + 0.1, gain=0.35), dict(kind='snap', t=c['bursts'], gain=0.3), dict(kind='snap', t=c['bursts'] + 0.5, gain=0.3), dict(kind='snap', t=c['holes'], gain=0.3),
      dict(kind='ding', t=c['approved'], gain=0.18)],
  css=ECG_CSS + BIG_CSS('c94', '#ffc24b'),
  html=ECG_HTML + Q.format(id='q1') + Q.format(id='q2') + '''
    <div class="lab r gold" id="lab-sa" data-anchor="sa"><div class="dot"></div><div class="ln"></div><div class="bx">ELECTRICAL SIGNAL<small>STARTS AT THE TOP</small></div></div>
    <div class="ov" id="ov-af"><div class="chip hot" style="left:120px;top:160px">ATRIAL FIBRILLATION</div></div>
    <div class="lab r hot" id="lab-q" data-anchor="sa"><div class="dot"></div><div class="ln"></div><div class="bx">UPPER CHAMBERS QUIVER</div></div>
    <div class="ov" id="ov-fi"><div class="chip hot" style="left:120px;top:230px">FAST · IRREGULAR</div></div>
    <div class="card2" id="card-stroke" style="left:120px;top:150px;border-color:#ff8f9f"><div class="k">CLOTS CAN FORM</div><div class="v">5–7× HIGHER STROKE RISK</div></div>
    <div class="card2" id="card-98" style="left:120px;top:150px"><div class="k">1998 · BORDEAUX, FRANCE</div><div class="v">WHERE DO THE BAD SIGNALS START?</div></div>
    <div id="c94"><div class="n"><span id="c94-n">0</span>%</div><div class="u">OF TRIGGERS IN THE PULMONARY VEINS</div></div>
    <div class="lab r gold" id="lab-pv" data-anchor="pv"><div class="dot"></div><div class="ln"></div><div class="bx">PULMONARY VEINS<small>BLOOD BACK FROM THE LUNGS</small></div></div>
    <div class="lab r" id="lab-vein" data-anchor="groin"><div class="dot"></div><div class="ln"></div><div class="bx">A VEIN IN YOUR LEG</div></div>
    <div class="lab r" id="lab-sep" data-anchor="septum"><div class="dot"></div><div class="ln"></div><div class="bx">A TINY, PLANNED HOLE<small>THE WALL BETWEEN THE UPPER CHAMBERS</small></div></div>
    <div class="ov" id="ov-nocut"><div class="chip green" style="left:120px;top:160px">ALL THROUGH THE LEG · NO CUT IN THE CHEST</div></div>
    <div class="lab r" id="lab-ring" data-anchor="ring"><div class="dot"></div><div class="ln"></div><div class="bx">RING OF SCAR<small>POINT BY POINT</small></div></div>
    <div class="ov" id="ov-trap"><div class="chip green" style="left:120px;top:160px">SCAR BLOCKS THE SIGNAL · CHAOS TRAPPED</div></div>
    <div class="ov" id="ov-heat"><div class="chip" style="left:120px;top:160px">BEFORE: HEAT OR EXTREME COLD</div></div>
    <div class="ov" id="ov-eso"><div class="chip hot" style="left:120px;top:230px">ESOPHAGUS + A KEY NERVE: RIGHT BEHIND</div></div>
    <div class="card2" id="card-pfa" style="left:120px;top:150px;border-color:#9fd8ff"><div class="k">NO HEAT AT ALL</div><div class="v">PULSED FIELD ABLATION</div></div>
    <div class="ov" id="ov-sens"><div class="chip" style="left:120px;top:160px;border-color:#9fd8ff;color:#d6ecff">HEART CELLS ARE MORE SENSITIVE TO THE PULSES</div></div>
    <div class="card2" id="card-23" style="left:120px;top:150px"><div class="k">FIRST US APPROVAL</div><div class="v">DECEMBER 2023</div></div>''',
  keys='''
  add('cam', [0, ''' + HOV + '''], [c.signal, [0.2, 0.08, 8.5, -0.3, 0.6, 0.3]], [c.chambers, [0.3, 0.12, 7.0, -0.2, 0.9, 0.0]], [c.pool, [0.45, 0.1, 9.5, 0.1, 0.5, 0]],
      [c.ninety - 0.3, [0.9, 0.12, 9.5, 0.3, 0.6, -0.3]], [c.percent, ''' + HBACK + ''', 's'], [c.thread - 0.12, [3.05, 0.2, 6.6, 0.6, 0.9, -0.7]]);
  step('cam', c.thread - 0.1, [3.05, 0.2, 6.6, 0.6, 0.9, -0.7], [0.0, 0.04, 12.0, 60, 0.4, 0]);
  add('cam', [c.right, [0.05, 0.04, 8.5, 60, 1.4, 0], 's'], [c.hole - 0.6, [0.05, 0.04, 8.4, 60, 1.5, 0]]);
  step('cam', c.hole - 0.55, [0.05, 0.04, 8.4, 60, 1.5, 0], [0.55, 0.3, 6.0, -0.3, 0.6, -0.2]);
  add('cam', [c.left, [0.5, 0.35, 5.0, -0.1, 0.8, -0.3]], [c.cut, [1.4, 0.3, 5.8, 0.3, 0.9, -0.5]], [c.around, ''' + HBACK + ''', 's'], [c.trapped, [3.2, 0.22, 6.0, 0.6, 0.9, -0.7]],
      [c.heat, [3.4, 0.1, 7.5, 0.4, 0.6, -0.6]], [c.pulsed, [3.0, 0.2, 5.2, 0.8, 1.0, -0.8]], [c.approved, [2.6, 0.15, 8.0, 0.4, 0.7, -0.5]], [c.end, [2.3, 0.1, 10.0, 0.2, 0.5, -0.3], 'l']);
  add('ecg', [0, 1], [c.thread - 0.2, 1], [c.thread, 0], [c.around, 0], [c.around + 0.3, 1]);
  add('elec', [0, 0], [0.4, 1]); add('af', [0, 0], [c.fibrillation - 0.1, 0], [c.fibrillation + 0.6, 1], [c.scar, 1], [c.trapped + 0.6, 0.0]);
  add('bpm', [0, 70], [c.fibrillation, 70], [c.fibrillation + 0.8, 120], [c.scar, 120], [c.trapped + 0.8, 70]);
  add('pv', [0, 0.35], [c.pulmonary - 0.6, 0.35], [c.pulmonary, 1.2]); add('pvGlow', [0, 0], [c.triggers - 0.1, 0], [c.triggers + 0.3, 1], [c.thread - 0.2, 1], [c.thread, 0]);
  add('pvSpark', [0, 0], [c.triggers - 0.1, 0], [c.triggers + 0.3, 1], [c.end, 1]); add('trap', [0, 0], [c.scar, 0], [c.trapped + 0.5, 1]);
  add('heartOp', [0, 1], [c.hole - 0.6, 1]); step('heartOp', c.hole - 0.55, 1, 0.35); add('heartOp', [c.around, 0.6]);
  add('epCath', [0, 0], [c.hole - 0.6, 0]); step('epCath', c.hole - 0.55, 0, 0.42); add('epCath', [c.hole, 0.56, 's'], [c.left + 0.4, 0.68], [c.planned, 0.85], [c.around, 1, 's']);
  add('sept', [0, 0], [c.hole - 0.1, 0], [c.hole + 0.2, 1], [c.purpose + 1.0, 1], [c.purpose + 1.6, 0]);
  add('rings', [0, 0], [c.around, 0], [c.scar - 0.2, 4, 'l']);
  add('pfa', [0, 0], [c.pulsed, 0], [c.pulsed + 0.1, 1], [c.pulsed + 0.6, 0.2], [c.bursts, 0.2], [c.bursts + 0.1, 1], [c.sensitive + 0.5, 1], [c.approved, 0]);
  add('pfaAt', [0, 0], [c.bursts, 0], [c.sensitive + 0.5, 3.99, 'l']);
  add('r_ven', [0, 0], [c.thread - 0.1, 0], [c.right + 0.5, 1, 's']); add('tipRoute', [0, 2]); add('veins', [0, 0.6]); add('arteries', [0, 0.3]);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl=COUNT_JS + '''
  lab('#lab-sa', c.signal - 0.1, c.fibrillation - 0.2);
  chip('#ov-af', c.fibrillation - 0.2, c.pool - 0.2); lab('#lab-q', c.quiver - 0.3, c.pool - 0.2); chip('#ov-fi', c.irregular - 0.3, c.pool - 0.2);
  card('#card-stroke', c.five - 0.4, c.where - 0.6); qmark('#q1', c.where - 0.6, c.ninety - 0.2);
  card('#card-98', c.ninety - 0.1, c.percent - 0.6);
  tl.fromTo('#c94', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.percent - 0.6); count('c94-n', 0, 94, c.percent - 0.6, 0.8, v => Math.round(v)); tl.to('#c94', { opacity: 0, duration: 0.25 }, c.pulmonary - 0.1);
  lab('#lab-pv', c.pulmonary, c.thread - 0.2);
  flash(c.thread - 0.12, 0.7); lab('#lab-vein', c.thread + 0.3, c.hole - 0.6);
  flash(c.hole - 0.57, 0.7); lab('#lab-sep', c.hole + 0.1, c.cut - 0.2); qmark('#q2', c.purpose - 0.4, c.planned - 0.3); chip('#ov-nocut', c.leg12 - 0.4, c.around - 0.2);
  lab('#lab-ring', c.ring - 0.1, c.trapped - 0.2); chip('#ov-trap', c.trapped - 0.3, c.heat - 0.2);
  chip('#ov-heat', c.heat - 0.2, c.newest - 0.2); chip('#ov-eso', c.esophagus - 0.2, c.newest - 0.2);
  card('#card-pfa', c.pulsed - 0.3, c.bursts - 0.2); flash(c.pulsed + 0.1, 0.4); chip('#ov-sens', c.sensitive - 0.4, c.approved - 0.2);
  card('#card-23', c.approved - 0.1, c.end - 0.3);''')

# ------------------------------------------------------------------ S4: bypass on a stopped heart
SEG['S4'] = dict(chapter=4, title='A STOPPED HEART',
  cues=dict(big=(1, 'big'), bypass=(1, 'bypass'), blocked=(2, 'blocked'), many=(2, 'many'), wrong=(2, 'wrong'), stents=(2, 'stents'), roads=(3, 'roads'), detours=(3, 'detours'), what=(4, 'what'), you=(5, 'you'),
            opens=(6, 'opens'), removes=(6, 'removes'), vein6=(6, 'vein'), leg6=(6, 'leg'), job=(6, 'job'), reach=(7, 'reach'), cuts=(7, 'cuts'), breastbone=(7, 'breastbone'), spreads=(7, 'spreads'), halves=(7, 'halves'),
            moment=(8, 'moment'), impossible=(8, 'impossible'), born=(9, 'born'), never=(9, 'never'), stop9=(9, 'stop'), solution=(10, 'solution'), cooled=(10, 'cooled'), still=(10, 'still'),
            machine=(11, 'machine'), oxygen=(11, 'oxygen'), pumps=(11, 'pumps'), lung=(11, 'lung'), beating12=(12, 'beating'), alive=(13, 'alive'),
            sews=(14, 'sews'), aorta=(14, 'aorta'), other14=(14, 'other'), past=(14, 'past'), flows=(15, 'flows'), artery16=(16, 'artery'), chest16=(16, 'chest'), connected=(16, 'connected'), sewn=(16, 'sewn'),
            detours17=(17, 'detours'), restarted=(17, 'restarted'), beating18=(18, 'beating'), without=(18, 'without'), wired=(19, 'wired'), four=(19, 'four'), days=(19, 'days'),
            fifty=(20, 'fifty'), first20=(20, 'first', 2), sixty=(20, 'sixty')),
  events=lambda c: [dict(kind='whoosh', t=0.15, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=0.5, gain=0.15)]
      + [dict(kind='heartbeat', t=0.6 + i * 0.85, gain=0.25) for i in range(int(max(0, c['stop9'] - 0.6) / 0.85))] + [
      dict(kind='pop', t=c['many'], gain=0.2), dict(kind='pop', t=c['wrong'], gain=0.2), dict(kind='ding', t=c['detours'], gain=0.15), dict(kind='pop', t=c['what'] - 0.1, gain=0.3), dict(kind='snap', t=c['you'], gain=0.3),
      dict(kind='whoosh', t=c['removes'] - 0.3, dur=0.6, gain=0.3), dict(kind='slice', t=c['vein6'], gain=0.2), dict(kind='whoosh', t=c['reach'] - 0.3, dur=0.6, gain=0.3), dict(kind='slice', t=c['cuts'] + 0.1, gain=0.3),
      dict(kind='drill', t=c['breastbone'], dur=0.9, gain=0.05), dict(kind='whoosh', t=c['spreads'], dur=0.8, up=False, gain=0.2), dict(kind='rise', t=c['impossible'] - 0.3, dur=1.2, gain=0.15),
      dict(kind='heartbeat', t=c['stop9'] + 0.2, gain=0.5), dict(kind='whoosh', t=c['cooled'], dur=1.2, up=False, gain=0.15), dict(kind='whoosh', t=c['machine'] - 0.3, dur=0.6, gain=0.3),
      dict(kind='ding', t=c['lung'], gain=0.15), dict(kind='pop', t=c['beating12'] - 0.4, gain=0.3), dict(kind='whoosh', t=c['sews'] - 0.3, dur=0.6, gain=0.3), dict(kind='tick', t=c['aorta'], gain=0.15, f=3000),
      dict(kind='tick', t=c['past'], gain=0.15, f=3000), dict(kind='whoosh', t=c['flows'], dur=1.2, up=True, gain=0.2), dict(kind='tick', t=c['sewn'], gain=0.15, f=3000),
      dict(kind='snap', t=c['restarted'], gain=0.4), dict(kind='heartbeat', t=c['restarted'] + 0.3, gain=0.5), dict(kind='heartbeat', t=c['restarted'] + 1.15, gain=0.45)]
      + [dict(kind='heartbeat', t=c['restarted'] + 2.0 + i * 0.85, gain=0.25) for i in range(int(max(0, c['wired'] - c['restarted'] - 2.0) / 0.85))] + [
      dict(kind='pop', t=c['four'], gain=0.2), dict(kind='pop', t=c['fifty'], gain=0.2), dict(kind='pop', t=c['sixty'], gain=0.2)],
  css=ECG_CSS + TLINE_CSS('tl4', '#7fe3ff', '#ff8f9f'),
  html=ECG_HTML + Q.format(id='q1') + Q.format(id='q2') + '''
    <div class="lab r gold" id="lab-blk" data-anchor="block"><div class="dot"></div><div class="ln"></div><div class="bx">BLOCKED IN MANY PLACES</div></div>
    <div class="ov" id="ov-st"><div class="chip hot" style="left:120px;top:160px">TOO MANY BLOCKAGES FOR STENTS</div></div>
    <div class="card2" id="card-roads" style="left:120px;top:150px"><div class="k">THE PLAN</div><div class="v">BUILD DETOURS</div></div>
    <div class="lab r" id="lab-sv" data-anchor="legvein"><div class="dot"></div><div class="ln"></div><div class="bx">A LONG VEIN<small>FROM INSIDE YOUR LEG</small></div></div>
    <div class="lab r gold" id="lab-st" data-anchor="sternum"><div class="dot"></div><div class="ln"></div><div class="bx">BREASTBONE<small>CUT DOWN THE MIDDLE</small></div></div>
    <div class="ov" id="ov-stop"><div class="chip hot" style="left:120px;top:160px">HEART STOPPED</div></div>
    <div class="ov" id="ov-cold"><div class="chip" style="left:120px;top:230px;border-color:#9fd8ff;color:#d6ecff">SPECIAL SOLUTION · OFTEN COOLED</div></div>
    <div class="lab r" id="lab-hlm" data-anchor="hlm"><div class="dot"></div><div class="ln"></div><div class="bx">HEART-LUNG MACHINE<small>ADDS OXYGEN · PUMPS BLOOD</small></div></div>
    <div class="ov" id="ov-alive"><div class="chip green" style="left:120px;top:160px">THE MACHINE KEEPS YOU ALIVE</div></div>
    <div class="lab r" id="lab-gr" data-anchor="graft"><div class="dot"></div><div class="ln"></div><div class="bx">LEG VEIN<small>AORTA → PAST THE BLOCKAGE</small></div></div>
    <div class="ov" id="ov-flow"><div class="chip green" style="left:120px;top:160px">BLOOD FLOWS AROUND THE BLOCKAGE</div></div>
    <div class="lab r" id="lab-lima" data-anchor="lima"><div class="dot"></div><div class="ln"></div><div class="bx">CHEST WALL ARTERY<small>ALREADY CONNECTED AT ONE END</small></div></div>
    <div class="ov" id="ov-re"><div class="chip green" style="left:120px;top:160px">HEART RESTARTED</div></div>
    <div class="ov" id="ov-opcab"><div class="chip" style="left:120px;top:230px">SOMETIMES: ON A BEATING HEART, NO MACHINE</div></div>
    <div class="card2" id="card-days" style="left:120px;top:150px"><div class="k">BREASTBONE WIRED BACK</div><div class="v">~4–7 DAYS IN HOSPITAL</div></div>
    ''' + TLINE_HTML('tl4', 'HEART-LUNG MACHINE', '1953', 'FIRST BYPASS', '1967'),
  keys='''
  add('cam', [0, ''' + HOV + '''], [c.blocked, [0.35, 0.1, 7.5, 0.1, 0.0, 0.5]], [c.roads, [0.2, 0.08, 9.0, 0.2, 0.3, 0.3]], [c.removes - 0.12, [0.15, 0.08, 9.5, 0.2, 0.3, 0.3]]);
  step('cam', c.removes - 0.1, [0.15, 0.08, 9.5, 0.2, 0.3, 0.3], [0.1, 0.04, 9.0, 59.85, -1.6, 0]);
  add('cam', [c.job, [0.05, 0.04, 9.6, 59.85, -1.6, 0]], [c.reach - 0.12, [0.05, 0.04, 9.6, 59.85, -1.5, 0]]);
  step('cam', c.reach - 0.1, [0.05, 0.04, 9.6, 59.85, -1.5, 0], ''' + CHEST + ''');
  add('cam', [c.moment - 0.12, [0.0, 0.04, 5.6, 60, 2.2, 0]]);
  step('cam', c.moment - 0.1, [0.0, 0.04, 5.6, 60, 2.2, 0], [0.3, 0.08, 8.5, 0.2, 0.2, 0.4]);
  add('cam', [c.stop9, [0.35, 0.1, 6.5, 0.25, 0.0, 0.6]], [c.machine - 0.12, [0.38, 0.1, 6.3, 0.25, 0.0, 0.6]]);
  step('cam', c.machine - 0.1, [0.38, 0.1, 6.3, 0.25, 0.0, 0.6], [0.25, 0.06, 8.6, 61.0, 1.9, 0]);
  add('cam', [c.alive, [0.15, 0.05, 9.4, 60.9, 1.9, 0]], [c.sews - 0.12, [0.12, 0.05, 9.5, 60.9, 1.9, 0]]);
  step('cam', c.sews - 0.1, [0.12, 0.05, 9.5, 60.9, 1.9, 0], ''' + HGRAFT + ''');
  add('cam', [c.flows, [0.55, 0.12, 8.0, 0.3, 0.4, 0.6]], [c.artery16, [0.0, 0.12, 9.5, 0.0, 1.0, 0.5]], [c.restarted, [0.3, 0.08, 9.0, 0.2, 0.4, 0.4]], [c.wired - 0.12, [0.4, 0.08, 9.6, 0.2, 0.4, 0.4]]);
  step('cam', c.wired - 0.1, [0.4, 0.08, 9.6, 0.2, 0.4, 0.4], [0.05, 0.04, 6.4, 60, 2.0, 0]);
  add('cam', [c.fifty - 0.12, [0.05, 0.04, 7.2, 60, 1.9, 0]]);
  step('cam', c.fifty - 0.1, [0.05, 0.04, 7.2, 60, 1.9, 0], [0.3, 0.06, 11.0, 1.1, 0.5, 0]);
  add('cam', [c.end, [0.7, 0.06, 12.0, 1.1, 0.5, 0], 'l']);
  add('ecg', [0, 1], [c.removes - 0.2, 1], [c.removes, 0], [c.moment, 0], [c.moment + 0.3, 1], [c.machine - 0.2, 1], [c.machine, 0], [c.sews, 0], [c.sews + 0.3, 1], [c.wired - 0.2, 1], [c.wired, 0]);
  add('blocks', [0, 0], [c.blocked, 0], [c.stents, 1, 'l']);
  add('stop', [0, 0], [c.stop9 - 0.05, 0], [c.stop9 + 0.6, 1, 'o'], [c.restarted - 0.05, 1]); step('stop', c.restarted, 1, 0);
  add('cold', [0, 0], [c.solution, 0], [c.still + 0.5, 1], [c.restarted - 0.05, 1], [c.restarted + 2.0, 0]);
  add('graft', [0, 0], [c.sews, 0], [c.past + 0.3, 1, 's']); add('graftFlow', [0, 0], [c.flows - 0.1, 0], [c.flows + 0.4, 1]); add('lima', [0, 0], [c.artery16, 0], [c.sewn + 0.3, 1, 's']);
  add('sv', [0, 0], [c.vein6 - 0.2, 0], [c.vein6 + 0.4, 1], [c.reach - 0.12, 1]); step('sv', c.reach - 0.1, 1, 0); add('svOut', [0, 0], [c.job, 0], [c.job + 0.8, 1]);
  add('cut', [0, 0], [c.cuts - 0.05, 0], [c.breastbone + 0.3, 1], [c.wired, 1], [c.wired + 1.0, 0]); add('sternum', [0, 0], [c.cuts, 0], [c.breastbone, 1]);
  add('spread', [0, 0], [c.spreads, 0], [c.halves + 0.3, 1, 'o'], [c.wired, 1], [c.wired + 1.2, 0, 's']);
  add('bheart', [0, 1]); add('hlm', [0, 0], [c.machine - 0.12, 0]); step('hlm', c.machine - 0.1, 0, 1); step('hlm', c.restarted, 1, 0); add('hlmFlow', [0, 0], [c.oxygen - 0.2, 0], [c.oxygen + 0.4, 1]);
  add('arteries', [0, 0.35]); add('veins', [0, 0.3]);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl='''
  lab('#lab-blk', c.many - 0.2, c.roads - 0.2); chip('#ov-st', c.stents - 0.4, c.roads - 0.2); card('#card-roads', c.roads - 0.1, c.what - 0.2);
  qmark('#q1', c.what - 0.2, c.you + 0.6); flash(c.you, 0.4);
  flash(c.removes - 0.12, 0.7); lab('#lab-sv', c.vein6 - 0.1, c.reach - 0.2);
  flash(c.reach - 0.12, 0.7); lab('#lab-st', c.cuts, c.moment - 0.2);
  flash(c.moment - 0.12, 0.7); chip('#ov-stop', c.stop9, c.machine - 0.2); red(c.stop9 + 0.2, 0.5); chip('#ov-cold', c.cooled - 0.3, c.machine - 0.2);
  flash(c.machine - 0.12, 0.7); lab('#lab-hlm', c.machine, c.sews - 0.2); qmark('#q2', c.beating12 - 0.7, c.alive - 0.6); chip('#ov-alive', c.alive - 0.8, c.sews - 0.2);
  flash(c.sews - 0.12, 0.7); lab('#lab-gr', c.aorta - 0.2, c.artery16 - 0.2); chip('#ov-flow', c.flows - 0.1, c.artery16 - 0.2);
  lab('#lab-lima', c.chest16 - 0.2, c.detours17 - 0.2);
  flash(c.restarted, 0.6); chip('#ov-re', c.restarted, c.wired - 0.2); chip('#ov-opcab', c.beating18 - 0.6, c.wired - 0.2);
  flash(c.wired - 0.12, 0.7); card('#card-days', c.four - 0.6, c.fifty - 0.2);
  flash(c.fifty - 0.12, 0.6);
  tl.fromTo('#tl4', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.fifty - 0.1); tl.set(['#tl4 .p2', '#tl4 .l2', '#tl4 .y2'], { opacity: 0 }, 0);
  tl.fromTo('#tl4 .bar', { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: 'power2.inOut' }, c.fifty + 0.4);
  tl.fromTo(['#tl4 .p2', '#tl4 .l2', '#tl4 .y2'], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, c.sixty - 0.3);
  tl.to('#tl4', { opacity: 0, duration: 0.3 }, c.end - 0.4);''')

# ------------------------------------------------------------------ S5: recap + end screen
SEG['S5'] = dict(
  cues=dict(balloon=(1, 'balloon'), wrist=(1, 'wrist'), valve=(2, 'valve'), races=(2, 'races'), ring=(3, 'ring'), chaos=(3, 'chaos'), vein=(4, 'vein'), stopped=(4, 'stopped'),
            hospitals=(5, 'hospitals'), day=(5, 'day'), head=(6, 'head'), next=(6, 'next'), thanks=(7, 'thanks'), scope=(7, 'scope')),
  events=lambda c: [dict(kind='whoosh', t=max(0.0, c['balloon'] - 0.3), dur=0.6, gain=0.3), dict(kind='pop', t=c['wrist'], gain=0.2), dict(kind='whoosh', t=c['valve'] - 0.3, dur=0.6, gain=0.3),
      dict(kind='whoosh', t=c['ring'] - 0.3, dur=0.6, gain=0.3), dict(kind='whoosh', t=c['vein'] - 0.3, dur=0.6, gain=0.3), dict(kind='whoosh', t=c['hospitals'] - 0.5, dur=0.8, up=False, gain=0.25),
      dict(kind='rise', t=c['next'] - 0.6, dur=0.8, gain=0.15), dict(kind='ding', t=c['thanks'], gain=0.18), dict(kind='whoosh', t=c['E7'] + 0.3, dur=1.0, up=False, gain=0.2)]
      + [dict(kind='tick', t=c['races'] + i * 0.3, gain=0.06, f=1800) for i in range(6)] + [dict(kind='heartbeat', t=c['hospitals'] + i * 0.85, gain=0.22) for i in range(4)],
  css=ECG_CSS + '''#endsc{position:absolute;inset:0;opacity:0}
#endsc .logo{position:absolute;left:0;right:0;top:120px;text-align:center;font-weight:900;font-size:96px;letter-spacing:18px;color:#e9fbff;text-shadow:0 0 40px rgba(127,227,255,.7)}
#endsc .sub{position:absolute;left:0;right:0;top:250px;text-align:center;font-weight:800;font-size:30px;letter-spacing:10px;color:#9fe9ff}
#endsc .box{position:absolute;left:250px;top:400px;width:800px;height:450px;border-radius:24px;border:3px dashed rgba(127,227,255,.55);background:rgba(6,16,30,.35)}
#endsc .box .t{position:absolute;left:0;right:0;bottom:-58px;text-align:center;font-weight:800;font-size:28px;letter-spacing:8px;color:#9fe9ff}
#endsc .sub2{position:absolute;left:1240px;top:470px;width:320px;height:320px;border-radius:50%;border:3px dashed rgba(255,194,75,.6);background:rgba(30,20,6,.3)}
#endsc .sub2 .t{position:absolute;left:-40px;right:-40px;bottom:-58px;text-align:center;font-weight:800;font-size:28px;letter-spacing:8px;color:#ffd9a0}''',
  html=ECG_HTML + '''
    <div class="ov" id="r1"><div class="chip" style="left:120px;top:160px">1 · A STENT THROUGH YOUR WRIST</div></div>
    <div class="ov" id="r2"><div class="chip gold" style="left:120px;top:160px">2 · A NEW VALVE AT 200 BPM</div></div>
    <div class="ov" id="r3"><div class="chip" style="left:120px;top:160px;border-color:#9fd8ff;color:#d6ecff">3 · A RING OF SCARS</div></div>
    <div class="ov" id="r4"><div class="chip hot" style="left:120px;top:160px">4 · A STOPPED HEART</div></div>
    <div class="card2" id="card-every" style="left:50%;top:140px;transform:translateX(-50%)"><div class="k">IN HOSPITALS</div><div class="v">EVERY SINGLE DAY</div></div>
    <div id="endsc"><div class="logo">MIND SCOPE</div><div class="sub">SEE INSIDE YOUR BODY</div>
      <div class="box"><div class="t">WATCH NEXT</div></div><div class="sub2"><div class="t">SUBSCRIBE</div></div></div>''',
  keys='''
  add('cam', [0, [0.45, 0.15, 5.0, 120, 0, 0]], [c.valve - 0.12, [0.75, 0.18, 5.2, 120.1, 0, 0]]);
  step('cam', c.valve - 0.1, [0.75, 0.18, 5.2, 120.1, 0, 0], [0.4, 0.18, 3.8, 0.15, 1.0, 0]);
  add('cam', [c.ring - 0.12, [0.25, 0.15, 3.9, 0.15, 1.0, 0]]);
  step('cam', c.ring - 0.1, [0.25, 0.15, 3.9, 0.15, 1.0, 0], [2.8, 0.2, 6.2, 0.6, 0.9, -0.7]);
  add('cam', [c.vein - 0.12, [3.2, 0.2, 6.2, 0.6, 0.9, -0.7]]);
  step('cam', c.vein - 0.1, [3.2, 0.2, 6.2, 0.6, 0.9, -0.7], ''' + HGRAFT + ''');
  add('cam', [c.hospitals - 0.12, [0.5, 0.1, 8.6, 0.3, 0.6, 0.5]]);
  step('cam', c.hospitals - 0.1, [0.5, 0.1, 8.6, 0.3, 0.6, 0.5], [0.1, 0.06, 12.5, 0.1, 0.5, 0]);
  add('cam', [c.E7, [0.7, 0.06, 12.0, 0.1, 0.5, 0]], [c.end, [1.9, 0.06, 12.0, 0.1, 0.5, 0], 'l']);
  add('blood', [0, 1]); add('plaque', [0, 1]); add('open', [0, 1]); add('flow', [0, 1]); add('stentOn', [0, 1]); add('stentR', [0, 1]); add('stentX', [0, 0]); add('wire', [0, 1]); add('balOn', [0, 0]);
  add('valve', [0, 1]); add('calc', [0, 1]); add('tav', [0, 1]); add('tavExp', [0, 1]); add('push', [0, 1]); add('tavWork', [0, 1]); add('tavCath', [0, 0]);
  add('heartOp', [0, 0.2], [c.ring - 0.12, 0.2]); step('heartOp', c.ring - 0.1, 0.2, 0.6); step('heartOp', c.vein - 0.1, 0.6, 1);
  add('ecg', [0, 0], [c.valve - 0.12, 0]); step('ecg', c.valve - 0.1, 0, 1); step('ecg', c.ring - 0.1, 1, 0); step('ecg', c.vein - 0.1, 0, 1); add('ecg', [c.E7, 1], [c.E7 + 0.6, 0]);
  add('bpm', [0, 200], [c.ring - 0.12, 200]); step('bpm', c.ring - 0.1, 200, 70);
  add('pv', [0, 0.35], [c.ring - 0.12, 0.35]); step('pv', c.ring - 0.1, 0.35, 1.1); step('pv', c.vein - 0.1, 1.1, 0.35);
  add('rings', [0, 0], [c.ring - 0.12, 0]); step('rings', c.ring - 0.1, 0, 4); step('rings', c.vein - 0.1, 4, 0); add('pvSpark', [0, 0], [c.ring - 0.12, 0]); step('pvSpark', c.ring - 0.1, 0, 1); step('pvSpark', c.vein - 0.1, 1, 0); add('trap', [0, 1]);
  add('graft', [0, 0], [c.vein - 0.12, 0]); step('graft', c.vein - 0.1, 0, 1); add('lima', [0, 0], [c.vein - 0.12, 0]); step('lima', c.vein - 0.1, 0, 1); add('graftFlow', [0, 1]);
  add('stop', [0, 0], [c.vein - 0.12, 0]); step('stop', c.vein - 0.1, 0, 1); step('stop', c.hospitals - 0.1, 1, 0); add('cold', [0, 0], [c.vein - 0.12, 0]); step('cold', c.vein - 0.1, 0, 1); step('cold', c.hospitals - 0.1, 1, 0);
  add('glOp', [0, 1], [c.E7 + 0.2, 1], [c.E7 + 1.4, 0.32]);''',
  tl='''
  chip('#r1', 0.1, c.valve - 0.15); flash(c.valve - 0.12, 0.7); chip('#r2', c.valve, c.ring - 0.15); flash(c.ring - 0.12, 0.7); chip('#r3', c.ring, c.vein - 0.15);
  flash(c.vein - 0.12, 0.7); chip('#r4', c.vein, c.hospitals - 0.15); flash(c.hospitals - 0.12, 0.7); card('#card-every', c.hospitals, c.next - 0.4);
  tl.fromTo('#endsc', { opacity: 0 }, { opacity: 1, duration: 0.8 }, c.E7 + 0.3);
  tl.fromTo('#endsc .logo', { scale: 1.1, filter: 'blur(8px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, c.E7 + 0.3);''')
