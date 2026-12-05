# Per-segment definitions: cues (line k, word, n), SFX events, 3D keys (JS), overlay HTML/CSS and GSAP timeline (JS).
SEG = {}
Q = '<div class="ov" id="{id}"><div style="position:absolute;left:0;right:0;top:330px;text-align:center;font-weight:900;font-size:200px;color:#ff8fc7;text-shadow:0 0 40px rgba(255,111,179,.8)">?!</div></div>'
HEADV = "[0.35, 0.05, 10.5, -0.1, -0.35, 0]"

# ------------------------------------------------------------------ S0: cold open
SEG['S0'] = dict(
  cues=dict(skull=(1, 'skull'), awake=(1, 'awake'), talking=(1, 'talking'), wait=(2, 'wait'), yes=(3, 'yes'), strangest=(3, 'strangest'),
            five=(4, 'five'), inside=(4, 'inside'), tumor=(5, 'tumor'), glows=(5, 'glows'), skull5=(5, 'skull'), belly=(5, 'belly'), coil=(5, 'coil'),
            leg=(5, 'leg'), brain5=(5, 'brain'), wires=(5, 'wires'), battery=(5, 'battery'), chest=(5, 'chest'), start=(6, 'start'), impossible=(6, 'impossible')),
  events=lambda c: [dict(kind='whoosh', t=0.0, dur=0.7, up=False, gain=0.3), dict(kind='snap', t=c['skull'] + 0.05, gain=0.4), dict(kind='pop', t=c['skull'] + 0.1, gain=0.3),
      dict(kind='ding', t=c['awake'], gain=0.18), dict(kind='rise', t=c['talking'] - 0.3, dur=0.5, gain=0.15), dict(kind='pop', t=c['wait'], gain=0.35),
      dict(kind='whoosh', t=c['five'] - 0.2, dur=0.6, gain=0.3), dict(kind='ding', t=c['five'] + 0.1, gain=0.15),
      dict(kind='whoosh', t=c['tumor'] - 0.25, dur=0.5, gain=0.3), dict(kind='ding', t=c['glows'], gain=0.15), dict(kind='whoosh', t=c['skull5'] - 0.25, dur=0.6, gain=0.3),
      dict(kind='pop', t=c['belly'], gain=0.3), dict(kind='whoosh', t=c['coil'] - 0.1, dur=1.4, up=True, gain=0.25), dict(kind='ding', t=c['brain5'], gain=0.15),
      dict(kind='whoosh', t=c['wires'] - 0.2, dur=0.5, gain=0.25), dict(kind='tick', t=c['battery'], gain=0.15, f=2000), dict(kind='tick', t=c['battery'] + 0.2, gain=0.12, f=2000),
      dict(kind='whoosh', t=c['start'] - 0.3, dur=0.6, gain=0.3), dict(kind='rise', t=c['impossible'] - 0.2, dur=0.9, gain=0.18)],
  html=Q.format(id='q1') + '''
    <div class="card2" id="card5" style="left:50%;top:150px;transform:translateX(-50%)"><div class="k">FROM THE INSIDE</div><div class="v">5 BRAIN SURGERIES</div></div>
    <div class="ov" id="pv1"><div class="chip" style="left:120px;top:160px;border-color:#ff6fd0;color:#ffd6f0">1 · A TUMOR THAT GLOWS</div></div>
    <div class="ov" id="pv2"><div class="chip gold" style="left:120px;top:160px">2 · A SKULL IN THE BELLY</div></div>
    <div class="ov" id="pv3"><div class="chip hot" style="left:120px;top:160px">3 · A COIL FROM YOUR LEG</div></div>
    <div class="ov" id="pv4"><div class="chip green" style="left:120px;top:160px">4 · A BATTERY IN THE CHEST</div></div>
    <div class="lab r gold" id="lab-awake" data-anchor="speech"><div class="dot"></div><div class="ln"></div><div class="bx">AWAKE. TALKING.</div></div>''',
  keys='''
  const HV = ''' + HEADV + ''', BODYW = [0.0, 0.04, 17.5, 60, 0.3, 0];
  add('cam', [0, HV], [c.awake, [0.3, 0.05, 8.6, 0.0, 0.05, 0]], [c.wait, [0.22, 0.06, 8.0, 0.05, 0.2, 0]], [c.strangest, [0.15, 0.05, 9.2, 0, -0.1, 0]],
      [c.tumor - 0.12, [0.1, 0.05, 9.0, 0, 0, 0]]);
  step('cam', c.tumor - 0.1, [0.1, 0.05, 9.0, 0, 0, 0], [0.45, 0.05, 4.2, -0.05, 0.6, 0.3]);
  add('cam', [c.skull5 - 0.12, [0.55, 0.05, 3.9, -0.05, 0.6, 0.3]]);
  step('cam', c.skull5 - 0.1, [0.55, 0.05, 3.9, -0.05, 0.6, 0.3], [0.05, 0.04, 12.5, 60, 2.0, 0]);
  add('cam', [c.coil, [0.0, 0.04, 13.0, 60, 1.6, 0]], [c.brain5 + 0.3, BODYW, 's'], [c.chest + 0.4, [0.12, 0.04, 11.0, 60, 2.6, 0]], [c.start - 0.12, [0.15, 0.04, 10.5, 60, 2.6, 0]]);
  step('cam', c.start - 0.1, [0.15, 0.04, 10.5, 60, 2.6, 0], [0.3, 0.05, 9.5, 0, 0, 0]);
  add('cam', [c.end, [0.32, 0.03, 4.0, -0.35, 0.45, 0.4], 'i']);
  hold('flapSOn', 1); add('flapS', [0, 0], [c.skull - 0.05, 0], [c.skull + 0.5, 1, 'o'], [c.tumor - 0.1, 1]); step('flapS', c.start - 0.1, 1, 0);
  add('skullOp', [0, 0.8], [c.tumor - 0.1, 0.8]); step('skullOp', c.tumor - 0.1, 0.8, 0.15); step('skullOp', c.start - 0.1, 0.15, 0.6); add('skullOp', [c.end, 0.25]);
  add('headOp', [0, 1], [c.start, 1], [c.end, 0.35]);
  add('eyeGlow', [c.awake - 0.1, 0], [c.awake + 0.2, 1], [c.wait, 0]);
  add('speech', [c.talking - 0.1, 0], [c.talking + 0.3, 1], [c.five, 1], [c.five + 0.4, 0], [c.impossible - 0.3, 0], [c.end, 1]);
  add('tumor', [c.tumor - 0.15, 0], [c.tumor + 0.2, 1, 'o']); step('tumor', c.skull5 - 0.1, 1, 0);
  add('fingers', [c.tumor, 0], [c.glows, 1]); add('glow', [c.glows - 0.1, 0], [c.glows + 0.3, 1]); add('blue', [c.glows - 0.15, 0], [c.glows + 0.2, 1]); step('blue', c.skull5 - 0.1, 1, 0);
  add('flapFly', [0, -1], [c.skull5 - 0.12, -1]); step('flapFly', c.skull5 - 0.1, -1, 0); add('flapFly', [c.belly + 0.4, 1, 's'], [c.coil, 1]); step('flapFly', c.coil, 1, -1);
  add('pocket', [c.belly, 0], [c.belly + 0.4, 1], [c.coil, 1], [c.coil + 0.3, 0]); add('hole', [c.skull5, 0], [c.skull5 + 0.3, 1], [c.coil, 1], [c.coil + 0.3, 0]);
  add('arteries', [0, 0.35], [c.coil, 0.35], [c.coil + 0.3, 1], [c.wires, 1], [c.wires + 0.3, 0.4]);
  add('cath', [c.coil, 0], [c.brain5 + 0.4, 1, 's'], [c.wires, 1], [c.wires + 0.2, 0]);
  add('wire', [c.wires - 0.1, 0], [c.wires + 0.3, 1]); add('batt', [c.battery - 0.15, 0], [c.battery + 0.2, 1]); add('wirePulse', [c.chest - 0.2, 0], [c.chest + 0.2, 1]);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl='''
  lab('#lab-awake', c.talking - 0.05, c.wait - 0.1);
  qmark('#q1', c.wait + 0.05, c.yes - 0.1);
  card('#card5', c.five - 0.1, c.tumor - 0.25);
  flash(c.tumor - 0.12, 0.8); chip('#pv1', c.tumor + 0.05, c.skull5 - 0.15);
  tl.fromTo('#bluewash', { opacity: 0 }, { opacity: 0.8, duration: 0.25 }, c.glows - 0.1); tl.set('#bluewash', { opacity: 0 }, c.skull5 - 0.1);
  flash(c.skull5 - 0.12, 0.8); chip('#pv2', c.skull5 + 0.05, c.coil - 0.15);
  chip('#pv3', c.coil, c.wires - 0.15); chip('#pv4', c.wires, c.start - 0.15);
  flash(c.start - 0.12, 0.8);''')

# ------------------------------------------------------------------ S1: awake brain surgery
S1DOTS = [(-0.2, 0.35, 0.9, 0), (-0.35, 0.25, 0.9, 0), (-0.5, 0.15, 0.85, 0), (-0.15, 0.15, 0.95, 0), (-0.3, 0.05, 0.95, 0), (-0.62, -0.05, 0.78, 1),
          (-0.45, -0.12, 0.88, 0), (-0.2, -0.05, 0.97, 0), (-0.55, 0.3, 0.8, 0), (-0.7, 0.08, 0.72, 1), (-0.05, 0.25, 0.98, 0), (-0.38, -0.25, 0.9, 0)]
BRAINSVG = '<svg width="240" height="180" viewBox="0 0 240 180"><ellipse cx="120" cy="90" rx="105" ry="75" fill="none" stroke="#d9a6ff" stroke-width="4"/><path d="M30 80 Q70 50 110 78 T200 70 M40 110 Q90 90 130 112 T205 105 M70 40 Q100 70 140 45" fill="none" stroke="#b98cff" stroke-width="3" opacity=".7"/><circle class="sp" cx="{x}" cy="{y}" r="14" fill="#ffc24b"/></svg>'
SEG['S1'] = dict(chapter=1, title='AWAKE BRAIN SURGERY', dots=[list(d) for d in S1DOTS],
  cues=dict(tumor=(1, 'tumor'), speak=(1, 'speak'), little=(2, 'little'), grow=(2, 'grow'), millimeters=(2, 'millimeters'), lose=(2, 'lose'),
            scan=(3, 'scan'), same=(3, 'same'), exact=(3, 'exact'), differently=(3, 'differently'), navigation=(4, 'navigation'), mri=(4, 'mri'), map4=(4, 'map'), sits=(4, 'sits'),
            neuro=(5, 'neuropsychologist'), practice=(5, 'practice'), wild=(6, 'wild'), ask=(6, 'ask'), sleep7=(7, 'sleep'), scalp7=(7, 'scalp'), window=(7, 'window'), bone7=(7, 'bone'),
            wake=(8, 'wake'), hurt=(9, 'hurt'), numbed=(10, 'numbed'), surprising=(10, 'surprising'), receptors=(10, 'receptors'), feel=(10, 'feel'),
            mapping=(11, 'mapping'), stimulates=(11, 'stimulates'), surface=(11, 'surface'), talk=(12, 'talk'), count=(12, 'count'), name=(12, 'name'), move=(12, 'move'),
            suddenly=(13, 'suddenly'), word13=(13, 'word'), marked=(13, 'marked'), cut13=(13, 'cut'), spot14=(14, 'spot'), map14=(14, 'map'), talking14=(14, 'talking'),
            remove=(15, 'remove'), marks=(15, 'marks'), alarm=(15, 'alarm'), sleep16=(16, 'sleep'), bone16=(16, 'bone'), closed=(16, 'closed'),
            epilepsy=(17, 'epilepsy'), safe=(17, 'safe'), speech18=(18, 'speech'), movement18=(18, 'movement'), vision=(18, 'vision'),
            cancer=(19, 'cancer'), hundred=(19, 'hundred'), year=(19, 'year')),
  events=lambda c: [dict(kind='whoosh', t=0.15, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=0.5, gain=0.15), dict(kind='ding', t=c['tumor'], gain=0.15),
      dict(kind='pop', t=c['little'], gain=0.25), dict(kind='rise', t=c['grow'] - 0.1, dur=0.6, gain=0.15), dict(kind='heartbeat', t=c['millimeters'], gain=0.35),
      dict(kind='pop', t=c['same'], gain=0.2), dict(kind='whoosh', t=c['differently'] - 0.2, dur=0.5, gain=0.2), dict(kind='whoosh', t=c['navigation'], dur=1.6, up=True, gain=0.18),
      dict(kind='pop', t=c['practice'], gain=0.2), dict(kind='whoosh', t=c['ask'] - 0.3, dur=0.5, gain=0.3), dict(kind='whoosh', t=c['sleep7'], dur=0.8, up=False, gain=0.2),
      dict(kind='snap', t=c['window'] + 0.1, gain=0.35), dict(kind='ding', t=c['wake'], gain=0.2), dict(kind='pop', t=c['hurt'] - 0.4, gain=0.3), dict(kind='ding', t=c['receptors'], gain=0.18),
      dict(kind='pop', t=c['talk'], gain=0.2), dict(kind='pop', t=c['count'], gain=0.2), dict(kind='pop', t=c['name'], gain=0.2), dict(kind='pop', t=c['move'], gain=0.2),
      dict(kind='snap', t=c['word13'], gain=0.35), dict(kind='heartbeat', t=c['word13'] + 0.05, gain=0.35), dict(kind='ding', t=c['cut13'], gain=0.15),
      dict(kind='drill', t=c['remove'], dur=1.6, gain=0.05), dict(kind='ding', t=c['alarm'], gain=0.18), dict(kind='whoosh', t=c['sleep16'], dur=0.8, up=False, gain=0.2),
      dict(kind='snap', t=c['bone16'] + 0.1, gain=0.3), dict(kind='pop', t=c['epilepsy'], gain=0.25), dict(kind='ding', t=c['movement18'], gain=0.15), dict(kind='ding', t=c['vision'], gain=0.15)]
      + [dict(kind='tick', t=c['mapping'] + 0.9 + i * 0.55, gain=0.1, f=2400) for i in range(int((c['word13'] - c['mapping'] - 0.9) / 0.55))]
      + [dict(kind='tick', t=c['spot14'] + i * 0.3, gain=0.1, f=2600) for i in range(7)]
      + [dict(kind='tick', t=c['hundred'] - 0.4 + i * 0.05, gain=0.08, f=2200) for i in range(12)],
  css='''#trio{position:absolute;right:70px;top:330px;display:flex;gap:24px;opacity:0}
#tasks{position:absolute;left:110px;top:200px}
#tasks .it{opacity:0;margin-bottom:16px;display:block;width:max-content;padding:12px 26px;border-radius:16px;background:rgba(6,20,12,.85);border:2.5px solid #5dffa8;color:#d9ffe9;font-weight:900;font-size:34px;letter-spacing:3px}
#cnt100{position:absolute;left:1180px;width:700px;top:330px;text-align:center;opacity:0}
#cnt100 .n{font-weight:900;font-size:130px;line-height:1;color:#ffe3a8;text-shadow:0 0 40px rgba(255,194,75,.6)}
#cnt100 .u{font-weight:800;font-size:30px;letter-spacing:6px;color:#ffd9a0}''',
  html=Q.format(id='q1') + '''
    <div class="lab r gold" id="lab-speech" data-anchor="speech"><div class="dot"></div><div class="ln"></div><div class="bx">SPEECH AREA</div></div>
    <div class="lab r hot" id="lab-tumor" data-anchor="tumor"><div class="dot"></div><div class="ln"></div><div class="bx">TUMOR</div></div>
    <div class="ov" id="ov-mm"><div class="chip hot" style="left:120px;top:160px">A FEW MILLIMETERS TOO MUCH</div></div>
    <div id="trio">''' + BRAINSVG.format(x=70, y=95) + BRAINSVG.format(x=82, y=80) + BRAINSVG.format(x=60, y=105) + '''</div>
    <div class="ov" id="ov-diff"><div class="chip gold" style="right:80px;top:250px">EVERY BRAIN IS WIRED A LITTLE DIFFERENTLY</div></div>
    <div class="ov" id="ov-mri"><div class="chip" style="left:120px;top:160px">MRI → 3D MAP</div></div>
    <div class="ov" id="ov-prac"><div class="chip green" style="left:120px;top:160px">PRACTICE WITH A NEUROPSYCHOLOGIST</div></div>
    <div class="ov" id="ov-ask"><div class="chip gold" style="left:120px;top:160px">THEY ASK YOU</div></div>
    <div class="ov" id="ov-sleep"><div class="chip" style="left:120px;top:160px">ASLEEP</div></div>
    <div class="ov" id="ov-awake"><div class="chip gold" style="left:120px;top:160px">AWAKE</div></div>
    <div class="ov" id="ov-numb"><div class="chip" style="left:120px;top:160px">SCALP: NUMBED</div></div>
    <div class="card2" id="card-pain" style="left:50%;top:140px;transform:translateX(-50%)"><div class="k">THE SURPRISING PART</div><div class="v">THE BRAIN HAS NO PAIN RECEPTORS</div></div>
    <div id="tasks"><div class="it">TALK</div><div class="it">COUNT</div><div class="it">NAME PICTURES</div><div class="it">MOVE YOUR HAND</div></div>
    <div class="lab r hot" id="lab-cut" data-anchor="probe"><div class="dot"></div><div class="ln"></div><div class="bx">DON'T CUT HERE</div></div>
    <div class="ov" id="ov-alarm"><div class="chip gold" style="left:120px;top:160px">YOU = THE ALARM SYSTEM</div></div>
    <div class="ov" id="ov-epi"><div class="chip" style="left:120px;top:160px">ALSO USED IN EPILEPSY SURGERY</div></div>
    <div class="lab r" id="lab-motor" data-anchor="motor"><div class="dot"></div><div class="ln"></div><div class="bx">MOVEMENT</div></div>
    <div class="lab r" id="lab-vision" data-anchor="vision"><div class="dot"></div><div class="ln"></div><div class="bx">VISION</div></div>
    <div id="cnt100"><div class="n" id="cnt100-n">0</div><div class="u">AWAKE SURGERIES A YEAR · ONE CENTER</div></div>''',
  keys='''
  const BRV = [0.35, 0.05, 6.4, -0.05, 0.3, 0], WIN = [0.5, 0.06, 4.3, -0.2, 0.55, 0.35], FACE = [0.15, 0.04, 4.6, -0.6, 0.15, 0.4];
  add('cam', [0, [0.3, 0.05, 7.6, -0.05, 0.2, 0]], [c.speak, BRV, 's'], [c.lose, [0.45, 0.05, 5.8, -0.15, 0.35, 0.2]], [c.scan, [0.25, 0.05, 8.5, 0, 0.0, 0]],
      [c.sits, [0.2, 0.05, 9.0, 0, -0.1, 0]], [c.wild, [0.18, 0.05, 7.5, -0.3, 0.1, 0.2]], [c.ask + 0.3, FACE, 's'], [c.sleep7 + 0.6, [0.3, 0.05, 6.5, -0.2, 0.4, 0.2], 's'],
      [c.wake, [0.35, 0.05, 6.0, -0.3, 0.3, 0.3]], [c.receptors, [0.45, 0.06, 5.0, -0.2, 0.5, 0.3]], [c.mapping + 0.4, WIN, 's'], [c.word13, [0.55, 0.06, 3.9, -0.25, 0.5, 0.4]],
      [c.map14, [0.5, 0.06, 4.4, -0.2, 0.5, 0.35]], [c.alarm, [0.45, 0.06, 4.8, -0.2, 0.5, 0.3]], [c.closed, [0.3, 0.05, 7.0, -0.1, 0.2, 0]], [c.speech18, [0.4, 0.06, 6.6, 0.05, 0.4, 0]],
      [c.vision + 0.5, [0.5, 0.08, 6.4, 0.15, 0.45, 0]], [c.end, [0.25, 0.05, 8.5, 0, 0.1, 0], 'l']);
  add('skullOp', [0, 0.25], [c.sleep7, 0.25], [c.scalp7, 0.9], [c.wake, 0.9], [c.mapping, 0.5], [c.closed, 0.5], [c.closed + 0.5, 0.9], [c.speech18, 0.9], [c.speech18 + 0.5, 0.3]);
  add('headOp', [0, 0.7], [c.wild, 0.7], [c.ask, 1], [c.mapping, 1], [c.mapping + 0.5, 0.6], [c.closed, 0.6], [c.closed + 0.5, 1]);
  hold('flapSOn', 1); add('flapS', [0, 0], [c.window - 0.05, 0], [c.window + 0.5, 1, 'o'], [c.bone16, 1], [c.bone16 + 0.6, 0, 's']);
  add('eye', [0, 1], [c.sleep7 - 0.1, 1], [c.sleep7 + 0.4, 0.1], [c.wake - 0.1, 0.1], [c.wake + 0.3, 1], [c.sleep16 - 0.1, 1], [c.sleep16 + 0.4, 0.1], [c.epilepsy, 0.1], [c.epilepsy + 0.4, 1]);
  add('eyeGlow', [c.wake, 0], [c.wake + 0.3, 1], [c.hurt, 1], [c.hurt + 0.6, 0.3], [c.sleep16, 0.3], [c.sleep16 + 0.3, 0]);
  add('tumor', [c.tumor - 0.2, 0], [c.tumor + 0.3, 1, 'o'], [c.little, 1], [c.little + 0.4, 0.55], [c.grow, 0.55], [c.grow + 0.5, 1.15, 'o'], [c.millimeters, 1]);
  add('remove', [c.remove - 0.1, 0], [c.marks + 0.4, 1, 'l']); step('tumor', c.closed, 1, 0);
  add('speech', [c.speak - 0.1, 0], [c.speak + 0.3, 1], [c.scan, 1], [c.scan + 0.4, 0], [c.mapping, 0], [c.mapping + 0.4, 0.6], [c.closed, 0.6], [c.closed + 0.4, 0], [c.speech18, 0], [c.speech18 + 0.3, 1]);
  add('scan', [0, -1], [c.navigation - 0.12, -1]); step('scan', c.navigation - 0.1, -1, 0); add('scan', [c.sits + 0.6, 2.0, 'l']); step('scan', c.sits + 0.62, 2.0, -1);
  add('probe', [0, -1], [c.stimulates - 0.12, -1]); step('probe', c.stimulates - 0.1, -1, 0);
  add('probe', [c.talk, 1.8], [c.move + 0.4, 4.4, 'l'], [c.word13 - 0.15, 5.0, 's'], [c.cut13 + 0.2, 5.0], [c.talking14, 11.0, 'l'], [c.remove - 0.3, 11.0]); step('probe', c.remove - 0.28, 11, -1);
  add('map', [c.stimulates, 0], [c.talk, 2.2], [c.move + 0.4, 4.8, 'l'], [c.word13, 5.9, 's'], [c.cut13 + 0.2, 6.0], [c.talking14, 12, 'l'], [c.sleep16, 12], [c.closed, 0]);
  add('motor', [c.movement18 - 0.1, 0], [c.movement18 + 0.3, 1], [c.end, 1]); add('vision', [c.vision - 0.1, 0], [c.vision + 0.3, 1], [c.end, 1]);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl='''
  lab('#lab-tumor', c.tumor + 0.1, c.scan - 0.2); lab('#lab-speech', c.speak, c.scan - 0.2);
  chip('#ov-mm', c.millimeters - 0.1, c.scan - 0.2); red(c.millimeters, 0.45);
  tl.fromTo('#trio', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, c.same - 0.2); tl.to('#trio', { opacity: 0, duration: 0.25 }, c.navigation - 0.2);
  tl.fromTo('#trio svg', { scale: 0.85 }, { scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(2)' }, c.same - 0.2);
  chip('#ov-diff', c.differently - 0.2, c.navigation - 0.2);
  chip('#ov-mri', c.mri - 0.1, c.neuro - 0.2); chip('#ov-prac', c.neuro - 0.05, c.wild - 0.2);
  chip('#ov-ask', c.ask - 0.05, c.sleep7 - 0.2); chip('#ov-sleep', c.sleep7, c.wake - 0.2); flash(c.window + 0.05, 0.35); chip('#ov-awake', c.wake, c.hurt - 0.5);
  qmark('#q1', T.lines[8].start - 0.05, T.lines[9].start - 0.1);
  chip('#ov-numb', c.numbed - 0.1, c.surprising - 0.1); card('#card-pain', c.receptors - 0.3, c.mapping - 0.2);
  const items = document.querySelectorAll('#tasks .it');
  [c.talk, c.count, c.name, c.move].forEach((t, i) => tl.fromTo(items[i], { opacity: 0, x: -50, scale: 0.85 }, { opacity: 1, x: 0, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, t - 0.05));
  tl.to('#tasks .it', { opacity: 0, duration: 0.25 }, c.suddenly - 0.1);
  red(c.word13, 0.4); lab('#lab-cut', c.marked - 0.1, c.spot14 - 0.1);
  chip('#ov-alarm', c.alarm - 0.15, c.sleep16 - 0.2); chip('#ov-epi', c.epilepsy - 0.1, c.speech18 - 0.2);
  lab('#lab-motor', c.movement18, c.cancer - 0.2); lab('#lab-vision', c.vision, c.cancer - 0.2);
  const cv = { v: 0 }, cn = document.getElementById('cnt100-n');
  tl.fromTo('#cnt100', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.hundred - 0.4);
  tl.fromTo(cv, { v: 0 }, { v: 100, duration: 0.8, ease: 'power2.out', onUpdate: () => { cn.textContent = Math.round(cv.v) + (cv.v > 99.5 ? '+' : ''); } }, c.hundred - 0.4);
  tl.to('#cnt100', { opacity: 0, duration: 0.3 }, c.end - 0.4);''')

# ------------------------------------------------------------------ S2: the tumor that glows
GLASS = '''<svg width="150" height="200" viewBox="0 0 150 200"><defs><clipPath id="gl"><path d="M25 20 L125 20 L110 185 L40 185 Z"/></clipPath></defs>
<rect id="pinkfill" x="0" y="200" width="150" height="200" fill="#ff6fd0" opacity=".85" clip-path="url(#gl)"/><path d="M25 20 L125 20 L110 185 L40 185 Z" fill="none" stroke="#ffd6f0" stroke-width="5" stroke-linejoin="round"/></svg>'''
SEG['S2'] = dict(chapter=2, title='THE TUMOR THAT GLOWS',
  cues=dict(trick=(1, 'trick'), clean=(1, 'clean'), edges=(1, 'edges'), glioma=(2, 'glioma'), finger=(2, 'finger'), healthy2=(2, 'healthy'), normal2=(2, 'normal'), same=(2, 'same'),
            stop=(3, 'stop'), hours=(4, 'hours'), drinks=(4, 'drinks'), pink4=(4, 'pink'), five=(5, 'five'), blood=(5, 'blood'), brain5=(5, 'brain'), builds=(5, 'builds'), tumor5=(5, 'tumor'),
            healthy6=(6, 'healthy'), light6=(6, 'light'), room=(7, 'room'), microscope=(7, 'microscope'), blue7=(7, 'blue'), glows=(8, 'glows'), bright=(8, 'bright'), dark=(8, 'dark'),
            hidden=(9, 'hidden'), follow=(9, 'follow'), trial=(10, 'trial'), completely=(10, 'completely'), white=(10, 'white'), hundred=(11, 'hundred'), patients=(11, 'patients'),
            catch=(12, 'catch'), anatomy=(12, 'anatomy'), harder=(12, 'harder'), europe=(13, 'europe'), us13=(13, 'us'), ten=(13, 'ten'), first=(14, 'first'), optical=(14, 'optical'), decades=(14, 'decades')),
  events=lambda c: [dict(kind='whoosh', t=0.15, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=0.5, gain=0.15), dict(kind='rise', t=c['clean'] - 0.2, dur=0.8, gain=0.15),
      dict(kind='pop', t=c['glioma'], gain=0.25), dict(kind='pop', t=c['stop'] - 0.6, gain=0.3), dict(kind='pop', t=c['drinks'], gain=0.25), dict(kind='rise', t=c['drinks'], dur=1.0, gain=0.12),
      dict(kind='ding', t=c['five'], gain=0.15), dict(kind='whoosh', t=c['blood'], dur=1.5, up=True, gain=0.2), dict(kind='whoosh', t=c['blue7'] - 0.2, dur=0.5, gain=0.3),
      dict(kind='snap', t=c['blue7'], gain=0.3), dict(kind='ding', t=c['glows'], gain=0.22), dict(kind='rise', t=c['glows'] - 0.4, dur=0.6, gain=0.18), dict(kind='drill', t=c['follow'], dur=1.4, gain=0.05),
      dict(kind='ding', t=c['completely'], gain=0.15), dict(kind='pop', t=c['catch'], gain=0.25), dict(kind='pop', t=c['europe'], gain=0.2), dict(kind='pop', t=c['us13'], gain=0.2), dict(kind='ding', t=c['first'], gain=0.18)]
      + [dict(kind='tick', t=c['hundred'] - 0.3 + i * 0.05, gain=0.08, f=2200) for i in range(14)],
  css='''#glass{position:absolute;left:180px;top:250px;opacity:0;text-align:center}
#glass .t{font-weight:900;font-size:30px;letter-spacing:4px;color:#ffd6f0;margin-top:10px}
#c415{position:absolute;left:1180px;width:700px;top:300px;text-align:center;opacity:0}
#c415 .n{font-weight:900;font-size:130px;line-height:1;color:#ffe3a8;text-shadow:0 0 40px rgba(255,194,75,.6)}
#c415 .u{font-weight:800;font-size:30px;letter-spacing:6px;color:#ffd9a0}
#tline{position:absolute;left:1150px;top:330px;width:620px;height:160px;opacity:0}
#tline .bar{position:absolute;left:30px;right:30px;top:60px;height:5px;background:linear-gradient(90deg,#7fe3ff,#ff6fd0);transform-origin:left center}
#tline .pt{position:absolute;top:44px;width:36px;height:36px;margin-left:-18px;border-radius:50%;background:#fff;box-shadow:0 0 20px #7fe3ff}
#tline .y{position:absolute;top:96px;width:240px;margin-left:-120px;text-align:center;font-weight:900;font-size:40px;color:#fff}
#tline .l{position:absolute;top:0;width:240px;margin-left:-120px;text-align:center;font-weight:800;font-size:26px;letter-spacing:3px;color:#9fe9ff}''',
  html=Q.format(id='q1') + '''
    <div class="lab r hot" id="lab-glioma" data-anchor="tumor"><div class="dot"></div><div class="ln"></div><div class="bx">GLIOMA<small>FINGER-LIKE EDGES</small></div></div>
    <div class="ov" id="ov-white"><div class="chip" style="left:120px;top:160px;border-color:#fff;color:#fff">UNDER WHITE LIGHT</div></div>
    <div id="glass">''' + GLASS + '''<div class="t">THE PINK DRINK</div></div>
    <div class="card2" id="card-ala" style="left:120px;top:150px;border-color:#ff6fd0"><div class="k">ITS NAME</div><div class="v">5-ALA</div></div>
    <div class="ov" id="ov-healthy"><div class="chip" style="left:120px;top:160px">HEALTHY TISSUE: NO GLOW</div></div>
    <div class="ov" id="ov-blue"><div class="chip" style="left:120px;top:160px;border-color:#4d7bff;color:#d6e2ff">BLUE LIGHT ON</div></div>
    <div class="lab r" id="lab-glow" data-anchor="tumor" style="color:#ff6fd0"><div class="dot"></div><div class="ln"></div><div class="bx" style="border-color:#ff6fd0">TUMOR CELLS GLOW PINK</div></div>
    <div class="ov" id="ov-dark"><div class="chip" style="left:120px;top:160px">HEALTHY BRAIN STAYS DARK</div></div>
    <div class="ov" id="ov-comp"><div class="chip green" style="left:120px;top:160px">MORE COMPLETE REMOVAL</div></div>
    <div id="c415"><div class="n" id="c415-n">0</div><div class="u">PATIENTS IN THE MAIN TRIAL</div></div>
    <div class="ov" id="ov-catch"><div class="chip hot" style="left:120px;top:160px">THE CATCH: ANATOMY IS HARDER TO SEE</div></div>
    <div id="tline"><div class="bar"></div><div class="pt" style="left:90px"></div><div class="pt p2" style="left:530px"></div>
      <div class="l" style="left:90px">EUROPE</div><div class="l l2" style="left:530px">USA</div><div class="y" style="left:90px">2007</div><div class="y y2" style="left:530px">2017</div></div>
    <div class="card2" id="card-first" style="left:50%;top:140px;transform:translateX(-50%)"><div class="k">THE FIRST OF ITS KIND</div><div class="v">OPTICAL IMAGING AGENT · BRAIN TUMORS · USA</div></div>''',
  keys='''
  const BRV = [0.35, 0.05, 6.2, -0.05, 0.3, 0], TUV = [0.5, 0.06, 3.6, -0.25, 0.5, 0.45];
  add('cam', [0, [0.3, 0.05, 7.2, -0.05, 0.2, 0]], [c.trick, BRV, 's'], [c.finger + 0.3, TUV, 's'], [c.stop, [0.4, 0.05, 5.5, -0.1, 0.35, 0.2]], [c.drinks, [0.25, 0.05, 9.5, 0.05, -0.4, 0], 's'],
      [c.builds, [0.35, 0.05, 6.0, -0.1, 0.3, 0.2]], [c.microscope, [0.45, 0.06, 4.8, -0.2, 0.45, 0.35]], [c.glows + 0.3, TUV, 's'], [c.hidden + 0.4, [0.6, 0.06, 3.2, -0.25, 0.5, 0.5]],
      [c.trial, [0.45, 0.05, 5.5, -0.1, 0.35, 0.2]], [c.catch, [0.3, 0.05, 6.5, 0, 0.3, 0]], [c.end, [0.2, 0.05, 7.8, 0, 0.2, 0], 'l']);
  hold('skullOp', 0.2); hold('headOp', 0.65);
  add('tumor', [0, 1]); add('fingers', [c.clean - 0.2, 0], [c.edges + 0.6, 1, 'o']);
  add('glow', [0, 0], [c.builds, 0], [c.tumor5 + 0.4, 0.22], [c.glows - 0.1, 0.22], [c.glows + 0.35, 1, 'o']);
  add('blue', [c.blue7 - 0.1, 0], [c.blue7 + 0.25, 1]); add('brainOp', [0, 1], [c.dark - 0.2, 1], [c.dark + 0.4, 0.7], [c.harder - 0.2, 0.7], [c.harder + 0.5, 0.4]);
  add('drink', [c.blood - 0.2, 0], [c.blood + 0.3, 1], [c.healthy6, 1], [c.healthy6 + 0.5, 0]);
  add('remove', [c.follow - 0.1, 0], [c.trial, 0.55, 'l']);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl='''
  lab('#lab-glioma', c.glioma - 0.05, c.stop - 0.6); chip('#ov-white', c.normal2 - 0.1, c.stop - 0.6);
  qmark('#q1', c.stop - 0.7, c.hours - 0.2);
  tl.fromTo('#glass', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35 }, c.drinks - 0.2); tl.to('#glass', { opacity: 0, duration: 0.25 }, c.five - 0.2);
  tl.fromTo('#pinkfill', { attr: { y: 200 } }, { attr: { y: 60 }, duration: 1.2, ease: 'power2.out' }, c.drinks);
  card('#card-ala', c.five - 0.1, c.healthy6 - 0.2); chip('#ov-healthy', c.healthy6 - 0.05, c.room - 0.2);
  flash(c.blue7 - 0.05, 0.4); tl.fromTo('#bluewash', { opacity: 0 }, { opacity: 0.75, duration: 0.3 }, c.blue7 - 0.05); tl.to('#bluewash', { opacity: 1, duration: 0.5 }, c.harder - 0.2);
  chip('#ov-blue', c.blue7, c.glows - 0.2);
  lab('#lab-glow', c.glows + 0.1, c.hidden - 0.1); chip('#ov-dark', c.dark - 0.1, c.trial - 0.2);
  chip('#ov-comp', c.completely - 0.2, c.hundred - 0.3);
  const cv = { v: 0 }, cn = document.getElementById('c415-n');
  tl.fromTo('#c415', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.hundred - 0.4);
  tl.fromTo(cv, { v: 0 }, { v: 322, duration: 0.9, ease: 'power2.out', onUpdate: () => { cn.textContent = Math.round(cv.v); } }, c.hundred - 0.4);
  tl.to('#c415', { opacity: 0, duration: 0.25 }, c.catch - 0.2);
  chip('#ov-catch', c.catch - 0.1, c.europe - 0.2);
  tl.fromTo('#tline', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.europe - 0.2); tl.fromTo('#tline .bar', { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: 'power2.inOut' }, c.europe);
  tl.fromTo(['#tline .p2', '#tline .l2', '#tline .y2'], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, c.us13 - 0.05);
  tl.to('#tline', { opacity: 0, duration: 0.25 }, c.first - 0.2);
  card('#card-first', c.first - 0.1, c.end - 0.3);''')

# ------------------------------------------------------------------ S3: the skull in the belly
SEG['S3'] = dict(chapter=3, title='THE SKULL IN THE BELLY',
  cues=dict(armor=(1, 'armor'), swell1=(1, 'swell'), injury=(2, 'injury'), stroke=(2, 'stroke'), swell2=(2, 'swell'), stretch=(2, 'stretch'), pressure=(3, 'pressure'), rises=(3, 'rises'),
            squeezed=(4 - 1, 'squeezed'), brutal=(4, 'brutal'), large=(4, 'large'), off=(4, 'off'), decompressive=(5, 'decompressive'), room=(5, 'room'), outward=(5, 'outward'), crushing=(5, 'crushing'),
            piece6=(6, 'piece'), safe=(7, 'safe'), down7=(7, 'down'), freeze=(8, 'freeze'), thirty=(8, 'thirty'), stranger=(8, 'stranger'), tuck=(9, 'tuck'), belly=(9, 'belly'),
            waits=(10, 'waits'), fat=(10, 'fat'), weeks=(10, 'weeks'), months=(10, 'months'), thigh=(11, 'thigh'), surprising=(11, 'surprising'), alive=(11, 'alive'),
            calmed=(12, 'calmed'), abdomen=(12, 'abdomen'), skull14=(12, 'skull'), cranioplasty=(12, 'cranioplasty'), group=(13, 'group'), two=(13, 'two'), seven=(13, 'seven'),
            randomized=(14, 'randomized'), three=(14, 'three'), months16=(14, 'months')),
  events=lambda c: [dict(kind='whoosh', t=0.15, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=0.5, gain=0.15), dict(kind='rise', t=c['swell1'] - 0.2, dur=1.0, gain=0.18),
      dict(kind='pop', t=c['injury'], gain=0.2), dict(kind='pop', t=c['stroke'], gain=0.2), dict(kind='heartbeat', t=c['pressure'], gain=0.3), dict(kind='heartbeat', t=c['pressure'] + 0.6, gain=0.3),
      dict(kind='heartbeat', t=c['squeezed'], gain=0.4), dict(kind='snap', t=c['large'] + 0.1, gain=0.45), dict(kind='pop', t=c['large'] + 0.15, gain=0.3), dict(kind='ding', t=c['decompressive'], gain=0.15),
      dict(kind='whoosh', t=c['outward'] - 0.2, dur=0.9, up=False, gain=0.2), dict(kind='pop', t=c['piece6'] - 0.7, gain=0.3), dict(kind='tick', t=c['freeze'], gain=0.15, f=3000),
      dict(kind='ding', t=c['thirty'], gain=0.15), dict(kind='whoosh', t=c['tuck'] - 0.3, dur=0.6, gain=0.3), dict(kind='whoosh', t=c['tuck'], dur=1.2, up=False, gain=0.2), dict(kind='pop', t=c['belly'] + 0.2, gain=0.3),
      dict(kind='pop', t=c['thigh'], gain=0.2), dict(kind='ding', t=c['alive'], gain=0.18), dict(kind='whoosh', t=c['abdomen'], dur=1.2, up=True, gain=0.2), dict(kind='snap', t=c['skull14'] + 0.2, gain=0.35),
      dict(kind='ding', t=c['cranioplasty'], gain=0.15), dict(kind='pop', t=c['two'], gain=0.2), dict(kind='pop', t=c['seven'], gain=0.2), dict(kind='ding', t=c['three'], gain=0.15)],
  css='''#gauge{position:absolute;left:120px;top:250px;width:520px;opacity:0}
#gauge .bar{position:relative;height:34px;border-radius:17px;border:3px solid rgba(255,77,94,.8);background:rgba(20,4,8,.75);overflow:hidden}
#gfill{position:absolute;left:0;top:0;bottom:0;width:20%;background:linear-gradient(90deg,#ffc24b,#ff4d5e);box-shadow:0 0 20px #ff4d5e}
#gauge .k{position:absolute;left:0;top:-48px;white-space:nowrap;font-weight:900;font-size:34px;color:#ffd9dc;letter-spacing:2px}
#range{position:absolute;left:1180px;top:320px;width:700px;height:150px;opacity:0}
#range .bar{position:absolute;left:40px;right:40px;top:60px;height:8px;border-radius:4px;background:linear-gradient(90deg,#ffc24b,#ff8f6b);transform-origin:left center}
#range .y{position:absolute;top:92px;width:260px;margin-left:-130px;text-align:center;font-weight:900;font-size:38px;color:#fff}
#range .pt{position:absolute;top:46px;width:36px;height:36px;margin-left:-18px;border-radius:50%;background:#fff;box-shadow:0 0 20px #ffc24b}''',
  html=Q.format(id='q1') + '''
    <div class="lab r gold" id="lab-skull" data-anchor="skull"><div class="dot"></div><div class="ln"></div><div class="bx">YOUR SKULL<small>RIGID ARMOR</small></div></div>
    <div class="ov" id="ov-inj"><div class="chip hot" style="left:120px;top:160px">SEVERE HEAD INJURY</div></div>
    <div class="ov" id="ov-str"><div class="chip hot" style="left:120px;top:230px">LARGE STROKE</div></div>
    <div id="gauge"><div class="k">PRESSURE INSIDE THE SKULL</div><div class="bar"><div id="gfill"></div></div></div>
    <div class="card2" id="card-dc" style="left:50%;top:130px;transform:translateX(-50%)"><div class="k">IT'S CALLED</div><div class="v">DECOMPRESSIVE CRANIECTOMY</div></div>
    <div class="lab r gold" id="lab-flap" data-anchor="headflap"><div class="dot"></div><div class="ln"></div><div class="bx">BONE FLAP</div></div>
    <div class="ov" id="ov-safe"><div class="chip gold" style="left:120px;top:160px">KEEP IT SAFE</div></div>
    <div class="card2" id="card-freeze" style="left:120px;top:150px;border-color:#9fe9ff"><div class="k">OPTION 1 · FREEZER</div><div class="v">ABOUT −30 °C</div></div>
    <div class="card2" id="card-belly" style="left:120px;top:150px"><div class="k">OPTION 2</div><div class="v">UNDER THE BELLY SKIN</div></div>
    <div class="lab r gold" id="lab-pocket" data-anchor="pocket"><div class="dot"></div><div class="ln"></div><div class="bx">POCKET OF FAT</div></div>
    <div class="ov" id="ov-wm"><div class="chip gold" style="left:120px;top:160px">WEEKS OR MONTHS</div></div>
    <div class="ov" id="ov-thigh"><div class="chip" style="left:120px;top:160px">OR THE THIGH</div></div>
    <div class="card2" id="card-alive" style="left:120px;top:150px"><div class="k">THE SURPRISING PART</div><div class="v">PARTS OF THE BONE STAY ALIVE</div></div>
    <div class="card2" id="card-cp" style="left:120px;top:150px"><div class="k">PUTTING IT BACK</div><div class="v">CRANIOPLASTY</div></div>
    <div id="range"><div class="bar"></div><div class="pt" style="left:40px"></div><div class="pt p2" style="left:660px"></div><div class="y" style="left:40px">2 WEEKS</div><div class="y y2" style="left:660px">7+ MONTHS</div></div>
    <div class="card2" id="card-3m" style="left:1180px;top:300px"><div class="k">IN ONE RANDOMIZED TRIAL</div><div class="v">~3 MONTHS</div></div>''',
  keys='''
  const HV = [0.35, 0.06, 8.0, -0.05, 0.1, 0], BU = [0.15, 0.04, 11.5, 60, 1.6, 0];
  add('cam', [0, [0.3, 0.05, 8.6, 0, 0, 0]], [c.armor, HV, 's'], [c.pressure, [0.4, 0.06, 6.8, -0.05, 0.3, 0]], [c.large, [0.5, 0.1, 6.5, -0.05, 0.5, 0.1]],
      [c.outward + 0.5, [0.65, 0.12, 6.0, -0.05, 0.6, 0.2], 's'], [c.stranger, [0.6, 0.1, 6.6, -0.05, 0.6, 0.2]], [c.tuck - 0.12, [0.6, 0.1, 6.6, -0.05, 0.6, 0.2]]);
  step('cam', c.tuck - 0.1, [0.6, 0.1, 6.6, -0.05, 0.6, 0.2], [0.0, 0.04, 12.5, 60, 2.2, 0]);
  add('cam', [c.belly + 0.6, BU, 's'], [c.alive, [0.25, 0.04, 9.0, 60, 1.2, 0.2]], [c.calmed, [0.1, 0.04, 12.0, 60, 2.0, 0]], [c.cranioplasty, [0.05, 0.04, 9.0, 60, 3.2, 0]],
      [c.group, [0.0, 0.04, 13.0, 60, 1.8, 0]], [c.end, [0.1, 0.04, 14.0, 60, 1.2, 0], 'l']);
  add('skullOp', [0, 0.9], [c.armor - 0.1, 0.9], [c.armor + 0.3, 1.5], [c.injury, 1.0]); add('headOp', [0, 0.8]);
  add('swell', [c.swell1 - 0.1, 0], [c.swell1 + 0.8, 0.7, 'o'], [c.swell2, 0.8], [c.squeezed, 1.25], [c.large, 1.25], [c.outward + 0.6, 0.9]);
  add('pressure', [c.swell2, 0], [c.swell2 + 0.3, 1], [c.large, 1], [c.outward, 0]);
  hold('flapLOn', 1); add('flapL', [0, 0], [c.large - 0.05, 0], [c.large + 0.7, 0.42, 'o']);
  add('bulge', [c.outward - 0.2, 0], [c.outward + 0.8, 1, 'o']);
  add('flapFly', [0, -1], [c.tuck - 0.12, -1]); step('flapFly', c.tuck - 0.1, -1, 0); add('flapFly', [c.belly + 0.5, 1, 's'], [c.abdomen - 0.2, 1], [c.skull14 + 0.4, 0, 's']); step('flapFly', c.cranioplasty - 0.3, 0, -1);
  add('pocket', [c.belly, 0], [c.belly + 0.5, 1], [c.abdomen, 1], [c.abdomen + 0.4, 0]); add('hole', [c.tuck, 0], [c.tuck + 0.3, 1], [c.skull14 + 0.3, 1], [c.skull14 + 0.6, 0]);
  add('arteries', [0, 0.25]);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl='''
  lab('#lab-skull', c.armor - 0.1, c.injury - 0.1);
  chip('#ov-inj', c.injury - 0.1, c.pressure - 0.2); chip('#ov-str', c.stroke - 0.1, c.pressure - 0.2);
  tl.fromTo('#gauge', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.pressure - 0.2); tl.fromTo('#gfill', { width: '20%' }, { width: '96%', duration: 1.4, ease: 'power2.in' }, c.pressure);
  tl.to('#gauge', { opacity: 0, duration: 0.25 }, c.decompressive - 0.4);
  red(c.squeezed, 0.5); flash(c.large + 0.05, 0.4);
  card('#card-dc', c.decompressive - 0.15, c.outward - 0.1);
  qmark('#q1', c.piece6 - 1.0, c.safe - 0.2); lab('#lab-flap', c.piece6 - 0.2, c.freeze - 0.2); chip('#ov-safe', c.safe - 0.1, c.freeze - 0.2);
  card('#card-freeze', c.freeze - 0.1, c.stranger - 0.1); flash(c.tuck - 0.12, 0.8); card('#card-belly', c.tuck, c.waits - 0.2);
  lab('#lab-pocket', c.belly + 0.6, c.calmed - 0.2); chip('#ov-wm', c.weeks - 0.15, c.thigh - 0.2); chip('#ov-thigh', c.thigh - 0.1, c.alive - 0.3);
  card('#card-alive', c.alive - 0.3, c.calmed - 0.2); card('#card-cp', c.cranioplasty - 0.15, c.group - 0.2);
  tl.fromTo('#range', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.two - 0.2); tl.fromTo('#range .bar', { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, c.two);
  tl.fromTo(['#range .p2', '#range .y2'], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, c.seven - 0.05);
  tl.to('#range', { opacity: 0, duration: 0.25 }, c.randomized - 0.2); card('#card-3m', c.three - 0.2, c.end - 0.3);''')

# ------------------------------------------------------------------ S4: the coil from your leg
XR_ON = "tl.fromTo('#org-gl, #org-glow', { filter: 'grayscale(0) contrast(1) brightness(1)' }, { filter: 'grayscale(1) contrast(1.35) brightness(1.15)', duration: 0.3 }, {t}); tl.fromTo('#xray', { opacity: 0 }, { opacity: 1, duration: 0.3 }, {t});"
XR_OFF = "tl.to('#org-gl, #org-glow', { filter: 'grayscale(0) contrast(1) brightness(1)', duration: 0.3 }, {t}); tl.to('#xray', { opacity: 0, duration: 0.3 }, {t});"
SEG['S4'] = dict(chapter=4, title='THE COIL FROM YOUR LEG',
  cues=dict(aneurysm=(1, 'aneurysm'), weak=(1, 'weak'), pushes=(1, 'pushes'), balloon1=(1, 'balloon'), bursts=(2, 'bursts'), bleeding=(2, 'bleeding'),
            open3=(3, 'open'), clip3=(3, 'clip'), neck3=(3, 'neck'), another=(4, 'another'), cut4=(4, 'cut'), reach=(5, 'reach'),
            leg=(6, 'leg'), catheter=(6, 'catheter'), groin=(6, 'groin'), guided=(7, 'guided'), threaded=(7, 'threaded'), body7=(7, 'body'), brain7=(7, 'brain'),
            tip=(8, 'tip'), reaches=(8, 'reaches'), coil8=(8, 'coil'), platinum=(9, 'platinum'), spring=(9, 'spring'), hair=(9, 'hair'),
            coils10=(10, 'coils'), watch=(10, 'watch'), loop=(10, 'loop'), curls=(11, 'curls'), an1=(11, 'another', 1), an2=(11, 'another', 2), packed=(11, 'packed'),
            flows=(12, 'flows'), tangle=(12, 'tangle'), clots=(12, 'clots'), sealed=(12, 'sealed'), wide=(13, 'wide'), stent=(13, 'stent'),
            cut14=(14, 'cut'), faster=(14, 'faster'), leave=(15, 'leave'), day=(15, 'day'), balloons=(16, 'balloons'), seventies=(16, 'seventies'), detachable=(16, 'detachable'), invented=(16, 'invented')),
  events=lambda c: [dict(kind='whoosh', t=0.15, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=0.5, gain=0.15), dict(kind='heartbeat', t=c['pushes'], gain=0.3), dict(kind='heartbeat', t=c['pushes'] + 0.7, gain=0.25),
      dict(kind='pop', t=c['aneurysm'], gain=0.25), dict(kind='heartbeat', t=c['bursts'], gain=0.45), dict(kind='snap', t=c['clip3'], gain=0.4), dict(kind='pop', t=c['another'], gain=0.25),
      dict(kind='pop', t=c['reach'] - 0.6, gain=0.3), dict(kind='whoosh', t=c['leg'] - 0.25, dur=0.5, gain=0.3), dict(kind='pop', t=c['groin'], gain=0.25), dict(kind='tick', t=c['guided'], gain=0.15, f=3200),
      dict(kind='whoosh', t=c['threaded'], dur=2.2, up=True, gain=0.22), dict(kind='whoosh', t=c['tip'] - 0.25, dur=0.5, gain=0.3), dict(kind='rise', t=c['coil8'] - 0.3, dur=0.6, gain=0.15),
      dict(kind='ding', t=c['platinum'], gain=0.15), dict(kind='tick', t=c['coils10'], gain=0.15, f=3200), dict(kind='pop', t=c['curls'], gain=0.25), dict(kind='pop', t=c['an1'], gain=0.3),
      dict(kind='pop', t=c['an2'], gain=0.35), dict(kind='ding', t=c['packed'], gain=0.2), dict(kind='rise', t=c['tangle'] - 0.2, dur=0.9, gain=0.12), dict(kind='ding', t=c['sealed'], gain=0.2),
      dict(kind='pop', t=c['wide'], gain=0.2), dict(kind='ding', t=c['faster'], gain=0.15), dict(kind='pop', t=c['day'], gain=0.25), dict(kind='pop', t=c['balloons'], gain=0.2), dict(kind='pop', t=c['invented'], gain=0.2)]
      + [dict(kind='tick', t=c['coil8'] + i * 0.18, gain=0.05, f=2600) for i in range(int(max(0, c['sealed'] - c['coil8']) / 0.18))],
  css='''#tl4{position:absolute;left:1060px;top:120px;width:680px;height:170px;opacity:0}
#tl4 .bar{position:absolute;left:40px;right:40px;top:60px;height:5px;background:linear-gradient(90deg,#ff8f9f,#ffe3a8);transform-origin:left center}
#tl4 .pt{position:absolute;top:44px;width:36px;height:36px;margin-left:-18px;border-radius:50%;background:#fff;box-shadow:0 0 20px #ff8f9f}
#tl4 .y{position:absolute;top:96px;width:280px;margin-left:-140px;text-align:center;font-weight:900;font-size:40px;color:#fff}
#tl4 .l{position:absolute;top:0;width:300px;margin-left:-150px;text-align:center;font-weight:800;font-size:24px;letter-spacing:3px;color:#ffc9cf}''',
  html=Q.format(id='q1') + '''
    <div class="lab r hot" id="lab-an" data-anchor="aneurysm"><div class="dot"></div><div class="ln"></div><div class="bx">ANEURYSM<small>A WEAK SPOT THAT BULGES</small></div></div>
    <div class="ov" id="ov-burst"><div class="chip hot" style="left:120px;top:160px">IF IT BURSTS: BLEEDING IN THE BRAIN</div></div>
    <div class="ov" id="ov-open"><div class="chip gold" style="left:120px;top:160px">OPTION 1 · OPEN THE SKULL</div></div>
    <div class="lab r gold" id="lab-clip" data-anchor="clip"><div class="dot"></div><div class="ln"></div><div class="bx">METAL CLIP</div></div>
    <div class="ov" id="ov-nocut"><div class="chip green" style="left:120px;top:160px">OPTION 2 · NO CUT IN THE SKULL</div></div>
    <div class="lab r" id="lab-groin" data-anchor="groin"><div class="dot"></div><div class="ln"></div><div class="bx">IN THROUGH THE GROIN</div></div>
    <div class="card2" id="card-cath" style="left:120px;top:150px"><div class="k">A THIN TUBE</div><div class="v">CATHETER</div></div>
    <div class="ov" id="ov-xr"><div class="chip" style="left:120px;top:160px;border-color:#fff;color:#fff">LIVE X-RAY</div></div>
    <div class="lab r" id="lab-tip" data-anchor="cath"><div class="dot"></div><div class="ln"></div><div class="bx">CATHETER TIP</div></div>
    <div class="lab r" id="lab-coil" data-anchor="coil"><div class="dot"></div><div class="ln"></div><div class="bx">PLATINUM COIL</div></div>
    <div class="card2" id="card-plat" style="left:120px;top:150px"><div class="k">SOFT PLATINUM · SHAPED LIKE A SPRING</div><div class="v">SOME THINNER THAN A HAIR</div></div>
    <div class="ov" id="ov-vis"><div class="chip" style="left:120px;top:160px;border-color:#fff;color:#fff">COILS SHOW UP ON X-RAY</div></div>
    <div class="ov" id="ov-c1"><div class="chip" style="left:1300px;top:250px">COIL 1</div></div>
    <div class="ov" id="ov-c2"><div class="chip" style="left:1300px;top:320px">COIL 2</div></div>
    <div class="ov" id="ov-c3"><div class="chip" style="left:1300px;top:390px">COIL 3</div></div>
    <div class="ov" id="ov-packed"><div class="chip gold" style="left:120px;top:160px">PACKED</div></div>
    <div class="ov" id="ov-clot"><div class="chip" style="left:120px;top:160px">BLOOD SLOWS DOWN · CLOTS</div></div>
    <div class="ov" id="ov-sealed"><div class="chip green" style="left:120px;top:230px">SEALED FROM THE INSIDE</div></div>
    <div class="card2" id="card-wide" style="left:120px;top:150px"><div class="k">WIDE OPENING?</div><div class="v">A STENT HOLDS THE COILS IN</div></div>
    <div class="ov" id="ov-fast"><div class="chip green" style="left:120px;top:160px">NO SKULL CUT · FASTER RECOVERY</div></div>
    <div class="card2" id="card-day" style="left:1180px;top:300px"><div class="k">MANY PATIENTS GO HOME AFTER</div><div class="v">ABOUT 1 DAY</div></div>
    <div id="tl4"><div class="bar"></div><div class="pt" style="left:40px"></div><div class="pt p2" style="left:640px"></div>
      <div class="l" style="left:40px">TINY BALLOONS</div><div class="l l2" style="left:640px">DETACHABLE COILS</div><div class="y" style="left:40px">1970s</div><div class="y y2" style="left:640px">1989</div></div>''',
  keys='''
  const AV = [0.25, 0.1, 6.4, 120.0, 0.4, 0], AC = [0.35, 0.12, 3.8, 120.1, 0.7, 0];
  add('cam', [0, [0.15, 0.08, 7.4, 120.0, 0.3, 0]], [c.aneurysm, AV, 's'], [c.bursts, [0.3, 0.1, 5.2, 120.05, 0.55, 0]], [c.open3, [0.4, 0.1, 5.0, 120.1, 0.5, 0]], [c.another, [0.2, 0.08, 6.8, 120.0, 0.35, 0]],
      [c.leg - 0.12, [0.15, 0.08, 7.2, 120.0, 0.3, 0]]);
  step('cam', c.leg - 0.1, [0.15, 0.08, 7.2, 120.0, 0.3, 0], [0.0, 0.04, 8.6, 60, -0.3, 0]);
  add('cam', [c.guided, [0.0, 0.04, 9.6, 60, 0.0, 0]], [c.brain7 + 0.6, [0.08, 0.04, 8.2, 60, 2.7, 0], 's'], [c.tip - 0.12, [0.1, 0.04, 7.6, 60, 3.0, 0]]);
  step('cam', c.tip - 0.1, [0.1, 0.04, 7.6, 60, 3.0, 0], [0.1, 0.08, 6.5, 119.6, 0.25, 0]);
  add('cam', [c.coil8, AV, 's'], [c.platinum + 0.5, AC, 's'], [c.coils10, [0.45, 0.14, 4.0, 120.1, 0.7, 0]], [c.curls, AC], [c.packed, [0.2, 0.12, 3.6, 120.1, 0.75, 0]],
      [c.tangle, [0.3, 0.1, 4.2, 120.1, 0.7, 0]], [c.wide, [0.4, 0.12, 5.2, 119.55, 0.55, 0]], [c.cut14, [0.25, 0.08, 6.6, 120.0, 0.35, 0]], [c.end, [0.05, 0.06, 8.0, 120.0, 0.3, 0], 'l']);
  add('bloodOn', [0, 1], [c.end, 1]); add('clip', [c.clip3 - 0.15, 0], [c.clip3 + 0.15, 1], [c.another - 0.1, 1], [c.another + 0.2, 0]);
  add('arteries', [0, 0.6], [c.guided, 1]); add('bodyOp', [0, 1]);
  add('cath', [c.catheter - 0.1, 0], [c.groin + 0.4, 0.05], [c.guided - 0.1, 0.05], [c.brain7 + 0.6, 1, 's']);
  add('acath', [0, 0], [c.tip - 0.12, 0], [c.tip - 0.1, 0.25, 'l'], [c.reaches + 0.3, 1, 'o']);
  add('coil', [c.coil8 - 0.1, 0], [c.platinum, 0.08], [c.coils10, 0.18], [c.curls, 0.35], [c.an1 - 0.1, 0.42], [c.an1 + 0.4, 0.62, 'o'], [c.an2 - 0.1, 0.66], [c.an2 + 0.4, 0.86, 'o'], [c.packed + 0.3, 1, 'o']);
  add('clot', [c.tangle - 0.2, 0], [c.clots + 0.4, 1, 's']);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl='''
  lab('#lab-an', c.aneurysm, c.bursts - 0.2); red(c.bursts, 0.55); chip('#ov-burst', c.bursts - 0.05, c.open3 - 0.2);
  chip('#ov-open', c.open3 - 0.1, c.another - 0.15); lab('#lab-clip', c.clip3 + 0.1, c.another - 0.15);
  chip('#ov-nocut', c.another - 0.05, c.leg - 0.2); qmark('#q1', c.reach - 0.7, c.leg - 0.15);
  flash(c.leg - 0.12, 0.8); lab('#lab-groin', c.groin - 0.1, c.guided - 0.1); card('#card-cath', c.catheter - 0.15, c.guided - 0.2);
  ''' + XR_ON.replace('{t}', 'c.guided - 0.1') + '''
  chip('#ov-xr', c.guided, c.tip - 0.2); lab('#lab-tip', c.threaded, c.tip - 0.2);
  ''' + XR_OFF.replace('{t}', 'c.tip - 0.12') + '''
  flash(c.tip - 0.12, 0.8); lab('#lab-coil', c.coil8 + 0.2, c.coils10 - 0.1); card('#card-plat', c.platinum - 0.15, c.coils10 - 0.2);
  ''' + XR_ON.replace('{t}', 'c.coils10 - 0.1') + '''
  chip('#ov-vis', c.coils10, c.curls - 0.2);
  ''' + XR_OFF.replace('{t}', 'c.curls - 0.15') + '''
  chip('#ov-c1', c.curls, c.flows - 0.2); chip('#ov-c2', c.an1, c.flows - 0.2); chip('#ov-c3', c.an2, c.flows - 0.2); chip('#ov-packed', c.packed - 0.05, c.flows - 0.2);
  chip('#ov-clot', c.tangle - 0.1, c.wide - 0.2); chip('#ov-sealed', c.sealed - 0.1, c.wide - 0.2);
  card('#card-wide', c.wide - 0.1, c.cut14 - 0.2); chip('#ov-fast', c.faster - 0.3, c.balloons - 0.2); card('#card-day', c.day - 0.3, c.balloons - 0.2);
  tl.fromTo('#tl4', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.balloons - 0.2); tl.fromTo('#tl4 .bar', { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, c.detachable - 1.0);
  tl.fromTo(['#tl4 .p2', '#tl4 .l2', '#tl4 .y2'], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, c.detachable - 0.05);
  tl.to('#tl4', { opacity: 0, duration: 0.3 }, c.end - 0.4);''')

# ------------------------------------------------------------------ S5: the battery in the chest (DBS)
WAVE = '''<svg width="440" height="118" viewBox="0 0 560 150"><path id="wv-chaos" d="M0 75 L20 40 L34 110 L52 20 L66 130 L80 55 L95 95 L108 15 L126 120 L140 60 L158 135 L170 35 L190 100 L204 25 L222 115 L236 50 L254 140 L268 30 L286 90 L300 10 L318 125 L332 65 L350 130 L364 20 L382 105 L396 45 L414 135 L428 25 L446 95 L462 15 L478 120 L494 55 L512 130 L528 40 L546 100 L560 70" fill="none" stroke="#ff8f6b" stroke-width="5" stroke-linejoin="round"/>
<path id="wv-calm" d="M0 75 C35 30 70 30 105 75 S175 120 210 75 S280 30 315 75 S385 120 420 75 S490 30 525 75 S560 100 560 90" fill="none" stroke="#7dffb8" stroke-width="5" opacity="0"/></svg>'''
DIAL = '''<svg width="220" height="220" viewBox="0 0 220 220"><circle cx="110" cy="110" r="92" fill="rgba(6,20,30,.8)" stroke="#7dffb8" stroke-width="5"/>
<g id="dialk"><line x1="110" y1="110" x2="110" y2="38" stroke="#7dffb8" stroke-width="8" stroke-linecap="round"/></g><circle cx="110" cy="110" r="14" fill="#7dffb8"/></svg>'''
SEG['S5'] = dict(chapter=5, title='THE BATTERY IN THE CHEST',
  cues=dict(shaking=(1, 'shaking'), stiffness=(1, 'stiffness'), slow=(1, 'slow'), alone=(2, 'alone'), million=(2, 'million'), medication=(3, 'medication'), later=(3, 'later'), wear=(3, 'wear'),
            cooperate=(3, 'cooperate'), deep=(4, 'deep'), circuits=(4, 'circuits'), disorganized=(4, 'disorganized'), surgeons5=(5, 'surgeons'), electrodes=(5, 'electrodes'), targets=(5, 'targets'),
            scalp=(6, 'scalp'), neck=(6, 'neck'), battery=(6, 'battery'), collarbone=(6, 'collarbone'), separate=(7, 'separate'), asleep=(7, 'asleep'),
            pacemaker=(8, 'pacemaker'), steady=(8, 'steady'), pulses=(8, 'pulses'), override=(8, 'override'), cures=(9, 'cures'),
            no=(10, 'no'), stop=(10, 'stop'), ease=(10, 'ease'), less=(10, 'less'), trial=(11, 'trial'), five=(11, 'five'), hours=(11, 'hours'), control=(11, 'control'),
            fine=(12, 'fine'), settings=(12, 'settings'), approved=(13, 'approved'), thousand=(13, 'thousand'), today=(13, 'today'), standard=(13, 'standard')),
  events=lambda c: [dict(kind='whoosh', t=0.15, dur=0.8, up=False, gain=0.3), dict(kind='ding', t=0.5, gain=0.15), dict(kind='pop', t=c['shaking'], gain=0.2), dict(kind='pop', t=c['stiffness'], gain=0.2),
      dict(kind='pop', t=c['slow'], gain=0.2), dict(kind='pop', t=c['wear'], gain=0.25), dict(kind='whoosh', t=c['deep'] - 0.25, dur=0.5, gain=0.3), dict(kind='drill', t=c['electrodes'], dur=1.2, gain=0.05),
      dict(kind='whoosh', t=c['scalp'] - 0.25, dur=0.5, gain=0.3), dict(kind='whoosh', t=c['scalp'], dur=1.6, up=False, gain=0.15), dict(kind='tick', t=c['battery'], gain=0.15, f=2000), dict(kind='tick', t=c['battery'] + 0.2, gain=0.12, f=2000),
      dict(kind='ding', t=c['pacemaker'], gain=0.15), dict(kind='whoosh', t=c['pulses'] - 0.25, dur=0.5, gain=0.3), dict(kind='rise', t=c['override'] - 0.3, dur=0.7, gain=0.15), dict(kind='ding', t=c['override'] + 0.4, gain=0.18),
      dict(kind='pop', t=c['cures'] - 0.6, gain=0.3), dict(kind='whoosh', t=c['no'] - 0.2, dur=0.5, gain=0.3), dict(kind='ding', t=c['ease'], gain=0.15), dict(kind='ding', t=c['five'], gain=0.18),
      dict(kind='pop', t=c['approved'], gain=0.2), dict(kind='ding', t=c['standard'], gain=0.18)]
      + [dict(kind='tick', t=c['million'] - 0.3 + i * 0.05, gain=0.07, f=2200) for i in range(16)] + [dict(kind='tick', t=c['fine'] + i * 0.2, gain=0.08, f=1800) for i in range(6)]
      + [dict(kind='tick', t=c['override'] + 0.5 + i * 0.5, gain=0.04, f=1500) for i in range(int(max(0, c['cures'] - 1.0 - c['override']) / 0.5))],
  css='''#cmil{position:absolute;left:1200px;width:680px;top:300px;text-align:center;opacity:0}
#cmil .n{font-weight:900;font-size:104px;line-height:1;color:#ffe3a8;text-shadow:0 0 40px rgba(255,194,75,.6)}
#cmil .u{font-weight:800;font-size:28px;letter-spacing:5px;color:#ffd9a0;margin-top:8px}
#wave{position:absolute;left:1430px;top:610px;opacity:0}
#wave .t{font-weight:800;font-size:24px;letter-spacing:4px;color:#ffc9b8;margin-bottom:8px}
#c5h{position:absolute;left:1160px;width:720px;top:290px;text-align:center;opacity:0}
#c5h .n{font-weight:900;font-size:120px;line-height:1;color:#7dffb8;text-shadow:0 0 40px rgba(125,255,184,.5)}
#c5h .u{font-weight:800;font-size:28px;letter-spacing:5px;color:#c9ffe0;margin-top:8px}
#dial{position:absolute;left:1400px;top:270px;opacity:0;text-align:center}
#dial .t{font-weight:800;font-size:24px;letter-spacing:4px;color:#c9ffe0;margin-top:10px}''',
  html=Q.format(id='q1') + '''
    <div class="lab l hot" id="lab-trem" data-anchor="arm"><div class="dot"></div><div class="ln"></div><div class="bx">TREMOR</div></div>
    <div class="ov" id="ov-s1"><div class="chip" style="left:120px;top:160px">SHAKING</div></div>
    <div class="ov" id="ov-s2"><div class="chip" style="left:120px;top:230px">STIFFNESS</div></div>
    <div class="ov" id="ov-s3"><div class="chip" style="left:120px;top:300px">SLOW MOVEMENT</div></div>
    <div id="cmil"><div class="n" id="cmil-n">0</div><div class="u">PEOPLE IN THE US (ESTIMATED)</div></div>
    <div class="ov" id="ov-med"><div class="chip green" style="left:120px;top:160px">MEDICATION HELPS</div></div>
    <div class="ov" id="ov-wear"><div class="chip hot" style="left:120px;top:230px">LATER, IT CAN WEAR OFF</div></div>
    <div class="lab r hot" id="lab-circ" data-anchor="target"><div class="dot"></div><div class="ln"></div><div class="bx">MOVEMENT CIRCUITS<small>FIRING OUT OF SYNC</small></div></div>
    <div id="wave"><div class="t" id="wave-t">BRAIN SIGNALS</div>''' + WAVE + '''</div>
    <div class="lab r green" id="lab-elec" data-anchor="target"><div class="dot"></div><div class="ln"></div><div class="bx">ELECTRODES<small>IN SMALL DEEP TARGETS</small></div></div>
    <div class="lab r" id="lab-wire" data-anchor="wire"><div class="dot"></div><div class="ln"></div><div class="bx">WIRE UNDER THE SKIN</div></div>
    <div class="lab r green" id="lab-batt" data-anchor="battery"><div class="dot"></div><div class="ln"></div><div class="bx">BATTERY PACK<small>NEAR THE COLLARBONE</small></div></div>
    <div class="ov" id="ov-sep"><div class="chip" style="left:120px;top:160px">OFTEN A SEPARATE OPERATION · ASLEEP</div></div>
    <div class="card2" id="card-pace" style="left:120px;top:150px;border-color:#7dffb8"><div class="k">IT WORKS A LOT LIKE</div><div class="v">A BRAIN PACEMAKER</div></div>
    <div class="ov" id="ov-pulse"><div class="chip green" style="left:120px;top:160px">STEADY PULSES OVERRIDE THE FAULTY SIGNALS</div></div>
    <div class="ov" id="ov-nocure"><div class="chip hot" style="left:120px;top:160px">NOT A CURE</div></div>
    <div class="ov" id="ov-ease"><div class="chip green" style="left:120px;top:230px">LESS TREMOR AND STIFFNESS</div></div>
    <div class="ov" id="ov-less"><div class="chip green" style="left:120px;top:300px">OFTEN LESS MEDICATION</div></div>
    <div id="c5h"><div class="n">ALMOST <span id="c5h-n">0</span></div><div class="u">EXTRA HOURS A DAY OF GOOD CONTROL</div></div>
    <div id="dial">''' + DIAL + '''<div class="t">FINE-TUNED AFTER SURGERY</div></div>
    <div class="card2" id="card-fda" style="left:120px;top:150px"><div class="k">FDA APPROVED FOR PARKINSON'S</div><div class="v">2002</div></div>
    <div class="card2" id="card-std" style="left:50%;top:130px;transform:translateX(-50%);border-color:#7dffb8"><div class="k">TODAY</div><div class="v">A STANDARD TREATMENT</div></div>''',
  keys='''
  const ARMV = [0.12, 0.04, 8.6, 59.6, 1.7, 0], HB = [0.4, 0.06, 6.8, 0.55, 0.4, 0.05], CHEST = [0.18, 0.04, 6.4, 59.75, 3.0, 0];
  add('cam', [0, [0.05, 0.04, 11.5, 60, 1.4, 0]], [c.shaking, ARMV, 's'], [c.million, [0.1, 0.04, 10.5, 60.6, 1.6, 0]], [c.medication, [0.14, 0.04, 9.0, 59.6, 1.6, 0]], [c.deep - 0.12, [0.12, 0.04, 8.6, 59.6, 1.6, 0]]);
  step('cam', c.deep - 0.1, [0.12, 0.04, 8.6, 59.6, 1.6, 0], [0.3, 0.06, 7.2, 0, 0.3, 0]);
  add('cam', [c.circuits + 0.4, HB, 's'], [c.electrodes, [0.5, 0.1, 6.0, 0.62, 0.6, 0.05]], [c.scalp - 0.12, [0.55, 0.12, 5.8, 0.62, 0.65, 0.05]]);
  step('cam', c.scalp - 0.1, [0.55, 0.12, 5.8, 0.62, 0.65, 0.05], [0.12, 0.04, 6.4, 59.75, 3.5, 0]);
  add('cam', [c.battery, CHEST, 's'], [c.separate, [0.25, 0.04, 6.8, 59.75, 3.0, 0]], [c.pulses - 0.12, [0.22, 0.04, 6.6, 59.75, 3.1, 0]]);
  step('cam', c.pulses - 0.1, [0.22, 0.04, 6.6, 59.75, 3.1, 0], [0.45, 0.08, 6.4, 0.55, 0.55, 0.05]);
  add('cam', [c.cures, [0.35, 0.06, 6.6, 0.2, 0.45, 0.05]], [c.no - 0.12, [0.33, 0.06, 6.7, 0.2, 0.45, 0.05]]);
  step('cam', c.no - 0.1, [0.33, 0.06, 6.7, 0.2, 0.45, 0.05], ARMV);
  add('cam', [c.trial - 0.12, [0.16, 0.04, 9.4, 59.8, 1.6, 0]]);
  step('cam', c.trial - 0.1, [0.16, 0.04, 9.4, 59.8, 1.6, 0], [0.3, 0.06, 7.4, 0.65, 0.45, 0.05]);
  add('cam', [c.fine, [0.3, 0.06, 7.2, 0.3, 0.4, 0.05]], [c.approved, [0.2, 0.05, 7.6, -0.45, 0.3, 0]], [c.end, [0.1, 0.04, 9.0, 0, 0.1, 0], 'l']);
  add('bodyOp', [0, 1]); add('arteries', [0, 0.15]); add('tremor', [0, 1], [c.no, 1], [c.ease + 0.6, 0.15, 's']);
  add('skullOp', [0, 0.35]); add('headOp', [0, 0.6]); add('brainOp', [0, 0.75]);
  add('chaos', [c.deep, 0.0], [c.deep + 0.3, 1], [c.override - 0.2, 1], [c.override + 0.6, 0]);
  add('elec', [c.electrodes - 0.3, 0], [c.targets + 0.4, 1, 's']); add('targets', [c.targets - 0.3, 0], [c.targets + 0.2, 1], [c.end, 1]);
  add('pulse', [c.pulses - 0.1, 0], [c.pulses + 0.3, 1], [c.end, 1]);
  add('wire', [c.scalp - 0.1, 0], [c.collarbone, 1, 's'], [c.end, 1]); add('batt', [c.battery - 0.15, 0], [c.battery + 0.25, 1], [c.end, 1]);
  add('wirePulse', [c.pacemaker - 0.2, 0], [c.pacemaker + 0.3, 1], [c.end, 1]);
  add('glOp', [0, 1], [c.end, 1]);''',
  tl='''
  lab('#lab-trem', c.shaking - 0.1, c.deep - 0.2); chip('#ov-s1', c.shaking - 0.05, c.alone - 0.2); chip('#ov-s2', c.stiffness - 0.05, c.alone - 0.2); chip('#ov-s3', c.slow - 0.05, c.alone - 0.2);
  const mv = { v: 0 }, mn = document.getElementById('cmil-n');
  tl.fromTo('#cmil', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.million - 0.5);
  tl.fromTo(mv, { v: 0 }, { v: 1000000, duration: 1.0, ease: 'power2.out', onUpdate: () => { mn.textContent = '~' + Math.round(mv.v).toLocaleString('en-US'); } }, c.million - 0.5);
  tl.to('#cmil', { opacity: 0, duration: 0.25 }, c.medication - 0.2);
  chip('#ov-med', c.medication - 0.1, c.deep - 0.2); chip('#ov-wear', c.wear - 0.2, c.deep - 0.2);
  flash(c.deep - 0.12, 0.8); lab('#lab-circ', c.circuits, c.electrodes - 0.2);
  tl.fromTo('#wave', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.disorganized - 0.4); tl.to('#wave', { opacity: 0, duration: 0.25 }, c.scalp - 0.15);
  tl.fromTo('#wv-chaos', { x: 0 }, { x: -6, duration: 0.08, repeat: 40, yoyo: true, ease: 'none' }, c.disorganized - 0.4);
  lab('#lab-elec', c.electrodes, c.scalp - 0.15);
  flash(c.scalp - 0.12, 0.8); lab('#lab-wire', c.neck - 0.1, c.battery - 0.1); lab('#lab-batt', c.battery, c.pulses - 0.2); chip('#ov-sep', c.separate - 0.1, c.pacemaker - 0.2);
  card('#card-pace', c.pacemaker - 0.3, c.pulses - 0.2);
  flash(c.pulses - 0.12, 0.8); chip('#ov-pulse', c.pulses, c.cures - 0.8);
  tl.set('#wave-t', { opacity: 1 }, c.pulses); tl.fromTo('#wave', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c.pulses);
  tl.to('#wv-chaos', { opacity: 0, duration: 0.4 }, c.override); tl.to('#wv-calm', { opacity: 1, duration: 0.4 }, c.override);
  tl.to('#wave', { opacity: 0, duration: 0.25 }, c.cures - 0.8);
  qmark('#q1', c.cures - 0.7, c.no - 0.15);
  flash(c.no - 0.12, 0.8); chip('#ov-nocure', c.no - 0.05, c.trial - 0.2); chip('#ov-ease', c.ease - 0.1, c.trial - 0.2); chip('#ov-less', c.less - 0.1, c.trial - 0.2);
  flash(c.trial - 0.12, 0.6);
  const hv = { v: 0 }, hn = document.getElementById('c5h-n');
  tl.fromTo('#c5h', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, c.five - 0.4);
  tl.fromTo(hv, { v: 0 }, { v: 5, duration: 0.8, ease: 'power2.out', onUpdate: () => { hn.textContent = Math.round(hv.v); } }, c.five - 0.4);
  tl.to('#c5h', { opacity: 0, duration: 0.25 }, c.fine - 0.2);
  tl.fromTo('#dial', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, c.fine - 0.15);
  tl.fromTo('#dialk', { rotation: -60, svgOrigin: '110 110' }, { rotation: 35, svgOrigin: '110 110', duration: 1.4, ease: 'power2.inOut' }, c.fine);
  tl.to('#dialk', { rotation: 20, svgOrigin: '110 110', duration: 0.5, ease: 'power2.out' }, c.fine + 1.4);
  tl.to('#dial', { opacity: 0, duration: 0.25 }, c.approved - 0.2);
  card('#card-fda', c.approved - 0.2, c.today - 0.2); card('#card-std', c.standard - 0.3, c.end - 0.3);''')

# ------------------------------------------------------------------ S6: recap + end screen
SEG['S6'] = dict(
  cues=dict(brain1=(1, 'brain'), pain=(1, 'pain'), tumor=(1, 'tumor'), glows=(1, 'glows'), skull=(1, 'skull'), belly=(1, 'belly'), coil=(1, 'coil'), leg=(1, 'leg'),
            battery=(1, 'battery'), neurons=(1, 'neurons'), every=(2, 'every'), hospitals=(2, 'hospitals'), day=(2, 'day'), rest=(3, 'rest'), next=(3, 'next'), thanks=(4, 'thanks'), scope=(4, 'scope')),
  events=lambda c: [dict(kind='whoosh', t=max(0.0, c['brain1'] - 0.3), dur=0.6, gain=0.3), dict(kind='whoosh', t=c['tumor'] - 0.25, dur=0.5, gain=0.3), dict(kind='ding', t=c['glows'], gain=0.15),
      dict(kind='whoosh', t=c['skull'] - 0.25, dur=0.5, gain=0.3), dict(kind='pop', t=c['belly'], gain=0.25), dict(kind='whoosh', t=c['coil'] - 0.25, dur=0.5, gain=0.3),
      dict(kind='whoosh', t=c['battery'] - 0.25, dur=0.5, gain=0.3), dict(kind='tick', t=c['neurons'], gain=0.12, f=2000), dict(kind='whoosh', t=c['every'] - 0.3, dur=0.8, up=False, gain=0.25),
      dict(kind='rise', t=c['next'] - 0.6, dur=0.8, gain=0.15), dict(kind='ding', t=c['thanks'], gain=0.18), dict(kind='whoosh', t=c['E4'] + 0.3, dur=1.0, up=False, gain=0.2)],
  css='''#endsc{position:absolute;inset:0;opacity:0}
#endsc .logo{position:absolute;left:0;right:0;top:120px;text-align:center;font-weight:900;font-size:96px;letter-spacing:18px;color:#e9fbff;text-shadow:0 0 40px rgba(127,227,255,.7)}
#endsc .sub{position:absolute;left:0;right:0;top:250px;text-align:center;font-weight:800;font-size:30px;letter-spacing:10px;color:#9fe9ff}
#endsc .box{position:absolute;left:250px;top:400px;width:800px;height:450px;border-radius:24px;border:3px dashed rgba(127,227,255,.55);background:rgba(6,16,30,.35)}
#endsc .box .t{position:absolute;left:0;right:0;bottom:-58px;text-align:center;font-weight:800;font-size:28px;letter-spacing:8px;color:#9fe9ff}
#endsc .sub2{position:absolute;left:1240px;top:470px;width:320px;height:320px;border-radius:50%;border:3px dashed rgba(255,194,75,.6);background:rgba(30,20,6,.3)}
#endsc .sub2 .t{position:absolute;left:-40px;right:-40px;bottom:-58px;text-align:center;font-weight:800;font-size:28px;letter-spacing:8px;color:#ffd9a0}''',
  html='''
    <div class="ov" id="r1"><div class="chip gold" style="left:120px;top:160px">1 · A BRAIN THAT FEELS NO PAIN</div></div>
    <div class="ov" id="r2"><div class="chip" style="left:120px;top:160px;border-color:#ff6fd0;color:#ffd6f0">2 · A TUMOR THAT GLOWS</div></div>
    <div class="ov" id="r3"><div class="chip gold" style="left:120px;top:160px">3 · A SKULL IN THE BELLY</div></div>
    <div class="ov" id="r4"><div class="chip hot" style="left:120px;top:160px">4 · A COIL FROM YOUR LEG</div></div>
    <div class="ov" id="r5"><div class="chip green" style="left:120px;top:160px">5 · A BATTERY FOR THE BRAIN</div></div>
    <div class="card2" id="card-every" style="left:50%;top:140px;transform:translateX(-50%)"><div class="k">IN HOSPITALS</div><div class="v">EVERY SINGLE DAY</div></div>
    <div id="endsc"><div class="logo">MIND SCOPE</div><div class="sub">SEE INSIDE YOUR BODY</div>
      <div class="box"><div class="t">WATCH NEXT</div></div><div class="sub2"><div class="t">SUBSCRIBE</div></div></div>''',
  keys='''
  const HV = [0.35, 0.06, 7.6, -0.05, 0.2, 0];
  add('cam', [0, [0.3, 0.05, 6.5, -0.1, 0.45, 0.2]], [c.tumor - 0.12, [0.36, 0.05, 6.0, -0.1, 0.45, 0.2]]);
  step('cam', c.tumor - 0.1, [0.36, 0.05, 6.0, -0.1, 0.45, 0.2], [0.5, 0.06, 3.8, -0.25, 0.5, 0.45]);
  add('cam', [c.skull - 0.12, [0.56, 0.06, 3.5, -0.25, 0.5, 0.45]]);
  step('cam', c.skull - 0.1, [0.56, 0.06, 3.5, -0.25, 0.5, 0.45], [0.1, 0.04, 11.5, 60, 1.8, 0]);
  add('cam', [c.coil - 0.12, [0.15, 0.04, 10.8, 60, 1.6, 0]]);
  step('cam', c.coil - 0.1, [0.15, 0.04, 10.8, 60, 1.6, 0], [0.3, 0.12, 4.0, 120.1, 0.7, 0]);
  add('cam', [c.battery - 0.12, [0.4, 0.12, 3.8, 120.1, 0.7, 0]]);
  step('cam', c.battery - 0.1, [0.4, 0.12, 3.8, 120.1, 0.7, 0], [0.15, 0.04, 6.6, 60.2, 3.1, 0]);
  add('cam', [c.every - 0.12, [0.22, 0.04, 6.2, 60.2, 3.1, 0]]);
  step('cam', c.every - 0.1, [0.22, 0.04, 6.2, 60.2, 3.1, 0], [0.1, 0.05, 9.5, 0, 0.1, 0]);
  add('cam', [c.E4, [0.6, 0.05, 9.0, 0, 0.1, 0]], [c.end, [1.6, 0.05, 9.0, 0, 0.1, 0], 'l']);
  add('skullOp', [0, 0.3]); add('headOp', [0, 0.7]); add('flapSOn', [0, 1]); step('flapSOn', c.tumor - 0.1, 1, 0); add('flapS', [0, 0.5]);
  add('speech', [0, 1], [c.tumor - 0.1, 1]); step('speech', c.tumor - 0.1, 1, 0);
  add('tumor', [0, 0]); step('tumor', c.tumor - 0.1, 0, 1); step('tumor', c.skull - 0.1, 1, 0); hold('fingers', 1);
  add('glow', [c.glows - 0.1, 0], [c.glows + 0.3, 1]); add('blue', [c.glows - 0.15, 0], [c.glows + 0.2, 1]); step('blue', c.skull - 0.1, 1, 0);
  add('flapFly', [0, -1], [c.skull - 0.12, -1]); step('flapFly', c.skull - 0.1, -1, 0.15); add('flapFly', [c.belly + 0.4, 1, 's'], [c.coil, 1]); step('flapFly', c.coil, 1, -1);
  add('pocket', [c.skull, 0], [c.belly + 0.4, 1], [c.coil, 1], [c.coil + 0.2, 0]);
  add('bloodOn', [0, 1]); add('coil', [c.coil, 0.3], [c.leg + 0.5, 1, 'o']); add('acath', [0, 1]); add('clot', [0, 0.6]);
  add('wire', [0, 0]); step('wire', c.battery - 0.1, 0, 1); add('batt', [0, 0]); step('batt', c.battery - 0.1, 0, 1); add('wirePulse', [0, 0]); step('wirePulse', c.battery - 0.1, 0, 1); add('arteries', [0, 0.3]);
  add('pulse', [c.every, 0], [c.every + 0.4, 0.8]); add('targets', [c.every, 0], [c.every + 0.4, 0.8]); add('elec', [0, 0]); step('elec', c.every - 0.1, 0, 1);
  add('glOp', [0, 1], [c.E4 + 0.2, 1], [c.E4 + 1.4, 0.32]);''',
  tl='''
  chip('#r1', 0.1, c.tumor - 0.15); flash(c.tumor - 0.12, 0.7); chip('#r2', c.tumor, c.skull - 0.15); flash(c.skull - 0.12, 0.7); chip('#r3', c.skull, c.coil - 0.15);
  flash(c.coil - 0.12, 0.7); chip('#r4', c.coil, c.battery - 0.15); flash(c.battery - 0.12, 0.7); chip('#r5', c.battery, c.every - 0.15);
  tl.fromTo('#bluewash', { opacity: 0 }, { opacity: 0.7, duration: 0.25 }, c.glows - 0.1); tl.set('#bluewash', { opacity: 0 }, c.skull - 0.1);
  flash(c.every - 0.12, 0.7); card('#card-every', c.every, c.rest - 0.2);
  tl.fromTo('#endsc', { opacity: 0 }, { opacity: 1, duration: 0.8 }, c.E4 + 0.3);
  tl.fromTo('#endsc .logo', { scale: 1.1, filter: 'blur(8px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, c.E4 + 0.3);''')
