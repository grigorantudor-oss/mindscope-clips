import sys, os; sys.path.insert(0, '/home/claude/mindscope/tools')
from msbuild import Timing, finish
D = os.path.dirname(os.path.abspath(__file__)); P = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/colonoscopy'
T = Timing(D); s, e, wd = T.s, T.e, T.wd
cue = dict(camera=wd('camera', 1), five=wd('five', 1), feet=wd('feet', 1), gut=wd('gut', 1), remove=wd('remove', 1), cancer=wd('cancer', 1),
           hold=s(2), get=wd('get', 2), other=wd('other', 3), sedated=wd('sedated', 3), first=s(4), air=wd('air', 4), opens=wd('opens', 4), tunnel=wd('tunnel', 4),
           slides=wd('slides', 5), in5=wd('in', 5), then=wd('then', 5), back=wd('back', 5), checks=wd('checks', 5), fold=wd('fold', 5), polyps=wd('polyps', 5),
           finds=s(6), loop=wd('loop', 7), tip=wd('tip', 7), slips=wd('slips', 7), over=wd('over', 7), pulls=wd('pulls', 7), tight=wd('tight', 7),
           bigger=s(8), electric=wd('electric', 8), seals=wd('seals', 8), cut8=wd('cut', 8), most=s(9), polyps9=wd('polyps', 9), removing=wd('removing', 9),
           starts=wd('starts', 9), follow=s(10), loopQ=s(11), end=T.DUR)
c = cue
ev = [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='ding', t=c['feet'], gain=0.18), dict(kind='pop', t=c['remove'], gain=0.3),
      dict(kind='rise', t=c['cancer'] - 0.35, dur=0.5, gain=0.12), dict(kind='pop', t=c['hold'], gain=0.35), dict(kind='whoosh', t=c['hold'] + 0.1, dur=0.9, up=False, gain=0.22),
      dict(kind='whoosh', t=c['other'] - 0.25, dur=0.5, gain=0.3), dict(kind='pop', t=c['sedated'], gain=0.25),
      dict(kind='whoosh', t=c['first'] - 0.35, dur=0.5, gain=0.35), dict(kind='rise', t=c['air'] - 0.1, dur=1.6, gain=0.18), dict(kind='whoosh', t=c['air'], dur=1.8, up=True, gain=0.15),
      dict(kind='whoosh', t=c['slides'] - 0.05, dur=1.7, up=True, gain=0.45), dict(kind='whoosh', t=c['then'], dur=1.0, up=False, gain=0.2), dict(kind='ding', t=c['polyps'], gain=0.2),
      dict(kind='pop', t=c['finds'], gain=0.3), dict(kind='snap', t=c['loop'], gain=0.3), dict(kind='slice', t=c['slips'], gain=0.2), dict(kind='snap', t=c['tight'], gain=0.35),
      dict(kind='drill', t=c['electric'] - 0.05, dur=1.3, gain=0.16), dict(kind='pop', t=c['cut8'] + 0.1, gain=0.35), dict(kind='ding', t=c['seals'], gain=0.15),
      dict(kind='whoosh', t=c['most'] - 0.3, dur=0.5, gain=0.35),
      dict(kind='whoosh', t=c['follow'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['follow'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopQ'] - 0.1, dur=0.7, up=False, gain=0.25)]
t = 0.35
while t < c['gut'] + 0.35: ev.append(dict(kind='tick', t=t, gain=0.1, f=2200)); t += 0.13
t = c['back']
while t < c['polyps'] - 0.1: ev.append(dict(kind='tick', t=t, gain=0.08, f=1200)); t += 0.38
for i in range(4):
    ev.append(dict(kind='pop', t=c['polyps9'] - 0.1 + i * 0.09, gain=0.18))
    ev.append(dict(kind='ding', t=c['removing'] + (i * 0.18 + 0.2) / 1.6 * (c['starts'] + 0.2 - c['removing']), gain=0.13))
finish(D, P, T, cue, ev, extra=dict(UP=0.62))
