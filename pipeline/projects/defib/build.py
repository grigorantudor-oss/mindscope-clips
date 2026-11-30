import sys, os; sys.path.insert(0, '/home/claude/mindscope/tools')
from msbuild import Timing, finish
D = os.path.dirname(os.path.abspath(__file__)); P = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/defib-myth'
T = Timing(D); s, e, wd = T.s, T.e, T.wd
cue = dict(shock1=wd('shock', 1), flat1=wd('flatline', 1), nothing=wd('nothing', 1), wait=s(2), spark=wd('spark', 3), sa=wd('sa', 3),
           runs=wd('runs', 3), wave=wd('wave', 3), arrests=wd('arrests', 4), breaks=wd('breaks', 4), quivers=wd('quivers', 4),
           vfib=wd('ventricular', 5), shockfor=wd('shock', 5), hits=wd('hits', 6), once=wd('once', 6), stops=wd('stops', 6),
           pacemaker=wd('pacemaker', 7), control=wd('control', 7), restartQ=s(8), resets=wd('resets', 9), flat2=wd('flatline', 9),
           nothing2=wd('nothing', 9), cpr=wd('cpr', 9), drugs=wd('drugs', 9), minute=wd('minute', 10), seven=wd('seven', 10),
           follow=s(11), loopQ=s(12), end=T.DUR)
c = cue
ev = [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='rise', t=c['shock1'] - 0.55, dur=0.6, gain=0.18),
      dict(kind='snap', t=c['shock1'] + 0.3, gain=0.5), dict(kind='pop', t=c['nothing'] + 0.05, gain=0.35), dict(kind='pop', t=c['wait'], gain=0.35),
      dict(kind='ding', t=c['spark'], gain=0.18), dict(kind='tick', t=c['sa'] + 0.1),
      dict(kind='whoosh', t=c['breaks'] - 0.1, dur=0.7, up=False, gain=0.3), dict(kind='tick', t=c['vfib'] + 0.1, f=1800),
      dict(kind='rise', t=c['once'] - 0.75, dur=0.75, gain=0.22), dict(kind='snap', t=c['once'] - 0.02, gain=0.6),
      dict(kind='ding', t=c['pacemaker'] + 0.3, gain=0.18), dict(kind='pop', t=c['restartQ'], gain=0.3), dict(kind='tick', t=c['resets'] + 0.1),
      dict(kind='whoosh', t=c['flat2'] - 0.2, dur=0.6, up=False, gain=0.3), dict(kind='rise', t=c['nothing2'] - 0.55, dur=0.55, gain=0.16),
      dict(kind='snap', t=c['nothing2'] + 0.05, gain=0.35), dict(kind='pop', t=c['cpr'], gain=0.3), dict(kind='pop', t=c['drugs'], gain=0.3),
      dict(kind='whoosh', t=c['minute'] - 0.4, dur=0.5, gain=0.3), dict(kind='whoosh', t=c['follow'] - 0.15, dur=0.5, gain=0.35),
      dict(kind='pop', t=c['follow'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopQ'] - 0.1, dur=0.7, up=False, gain=0.25)]
# heartbeat thumps while the rhythm is normal
import numpy as np
for a, b in [(c['spark'], c['breaks']), (c['pacemaker'], c['flat2'])]:
    t = a
    while t < b - 0.2: ev.append(dict(kind='heartbeat', t=t, gain=0.22)); t += 0.8
for k in range(5): ev.append(dict(kind='tick', t=c['minute'] + 0.3 + k * (c['follow'] - 0.6 - c['minute']) / 5, gain=0.2, f=1500))
finish(D, P, T, cue, ev)
