import sys, os; sys.path.insert(0, '/home/claude/mindscope/tools')
from msbuild import Timing, finish
D = os.path.dirname(os.path.abspath(__file__)); P = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/hold-pee'
T = Timing(D); s, e, wd = T.s, T.e, T.wd
cue = dict(hold=wd('hold', 1), pee=wd('pee', 1), stretches=wd('stretches', 1), two=wd('two', 1), to=wd('to', 1), six=wd('six', 1), bad=s(2),
           once=s(3), no=wd('no', 3), watch=wd('watch', 3), inside=wd('inside', 3), kidneys=wd('kidneys', 4), urine=wd('urine', 4), bladder4=wd('bladder', 4), day=wd('day', 4),
           fills=wd('fills', 5), stretch=wd('stretch', 5), sensors=wd('sensors', 5), signals=wd('signals', 5), spinal=wd('spinal', 5), brain5=wd('brain', 5),
           one=wd('one', 6), urge=wd('urge', 6), two6=wd('two', 6), ignore6=wd('ignore', 6), squeeze=wd('squeeze', 7), ring=wd('ring', 7), bottom=wd('bottom', 7),
           door=wd('door', 7), shut=wd('shut', 7), time8=s(8), brain9=wd('brain', 9), ignore9=wd('ignore', 9), signal=wd('signal', 9), keeps=wd('keeps', 9),
           stretching9=wd('stretching', 9), harder=wd('harder', 10), empty=wd('empty', 10), way=wd('way', 10), leftover=wd('leftover', 10), bacteria=wd('bacteria', 10),
           grow=wd('grow', 10), go1=wd('go', 11), go2=wd('go', 11, n=2), follow=wd('follow', 11), loopQ=s(12), end=T.DUR)
c = cue
ev = [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='rise', t=c['stretches'] - 0.1, dur=0.6, gain=0.18), dict(kind='pop', t=c['two'], gain=0.3),
      dict(kind='rise', t=c['to'] - 0.1, dur=0.6, gain=0.2), dict(kind='ding', t=c['six'] + 0.1, gain=0.18), dict(kind='pop', t=c['bad'], gain=0.35),
      dict(kind='whoosh', t=c['no'] - 0.1, dur=1.4, up=False, gain=0.25), dict(kind='whoosh', t=c['inside'] - 0.2, dur=0.5, gain=0.3),
      dict(kind='ding', t=c['kidneys'], gain=0.15), dict(kind='pop', t=c['bladder4'], gain=0.2), dict(kind='pop', t=c['day'], gain=0.2),
      dict(kind='ding', t=c['sensors'], gain=0.15), dict(kind='whoosh', t=c['signals'], dur=1.2, up=True, gain=0.3), dict(kind='whoosh', t=c['spinal'] - 0.2, dur=0.7, gain=0.25),
      dict(kind='ding', t=c['brain5'], gain=0.22), dict(kind='whoosh', t=c['one'] - 0.3, dur=0.5, gain=0.3), dict(kind='pop', t=c['urge'], gain=0.3),
      dict(kind='rise', t=c['two6'] - 0.2, dur=0.9, gain=0.2), dict(kind='heartbeat', t=c['ignore6'], gain=0.4), dict(kind='heartbeat', t=c['ignore6'] + 0.55, gain=0.3),
      dict(kind='whoosh', t=c['squeeze'] - 0.3, dur=0.5, gain=0.3), dict(kind='snap', t=c['squeeze'] + 0.1, gain=0.3), dict(kind='snap', t=c['shut'], gain=0.4),
      dict(kind='pop', t=c['time8'], gain=0.35), dict(kind='whoosh', t=c['brain9'] - 0.3, dur=0.6, gain=0.3), dict(kind='whoosh', t=c['ignore9'], dur=1.0, up=False, gain=0.2),
      dict(kind='rise', t=c['keeps'], dur=1.2, gain=0.2), dict(kind='whoosh', t=c['empty'] - 0.3, dur=1.2, up=False, gain=0.25), dict(kind='pop', t=c['leftover'], gain=0.25),
      dict(kind='whoosh', t=c['go1'] - 0.1, dur=1.0, up=False, gain=0.3), dict(kind='ding', t=c['go2'], gain=0.2),
      dict(kind='whoosh', t=c['follow'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['follow'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopQ'] - 0.1, dur=0.7, up=False, gain=0.25)]
t = c['kidneys']
while t < c['fills']: ev.append(dict(kind='tick', t=t, gain=0.07, f=3200)); t += 0.45
for k in range(6): ev.append(dict(kind='tick', t=c['sensors'] + 0.1 + k * 0.17, gain=0.1, f=2600))
for k in range(8): ev.append(dict(kind='pop', t=c['bacteria'] + k * 0.16, gain=0.12))
finish(D, P, T, cue, ev)
