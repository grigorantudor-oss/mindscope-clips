import sys, os; sys.path.insert(0, '/home/claude/mindscope/tools')
from msbuild import Timing, finish
D = os.path.dirname(os.path.abspath(__file__)); P = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/kidney-stone'
T = Timing(D); s, e, wd = T.s, T.e, T.wd
cue = dict(destroy=wd('destroy', 1), cut=wd('cut', 1), sound=wd('sound', 1), wait=s(2), cushion=wd('cushion', 3), xray=wd('ray', 3), stone3=wd('stone', 3),
           fires=wd('fires', 4), aimed=wd('aimed', 4), point=wd('point', 4), stone4=wd('stone', 4), skin=wd('skin', 5), muscle=wd('muscle', 5), slam=wd('slam', 5),
           once=wd('once', 6), thousand=wd('thousand', 6), times=wd('times', 6), cracks=wd('cracks', 7), pieces=wd('pieces', 7), sand=wd('sand', 7),
           whatnow=s(8), pee=wd('pee', 9), days=wd('days', 9), awake=wd('awake', 10), tapping=wd('tapping', 10), follow=s(11), loopQ=s(12), end=T.DUR)
c = cue
fire = [[c['fires'], c['sand'] + 0.3]]
ev = [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='pop', t=c['cut'], gain=0.35), dict(kind='rise', t=c['sound'] - 0.2, dur=0.6, gain=0.15),
      dict(kind='pop', t=c['wait'], gain=0.35), dict(kind='whoosh', t=c['cushion'] - 0.3, dur=0.6, gain=0.3), dict(kind='tick', t=c['xray'], f=2600), dict(kind='ding', t=c['stone3'], gain=0.18),
      dict(kind='tick', t=c['skin']), dict(kind='tick', t=c['muscle'], f=1800), dict(kind='ding', t=c['times'], gain=0.15),
      dict(kind='snap', t=c['pieces'], gain=0.35), dict(kind='pop', t=c['whatnow'], gain=0.3), dict(kind='whoosh', t=c['pee'], dur=1.2, up=False, gain=0.25),
      dict(kind='pop', t=c['tapping'], gain=0.25), dict(kind='whoosh', t=c['follow'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['follow'] + 0.1, gain=0.3),
      dict(kind='whoosh', t=c['loopQ'] - 0.1, dur=0.7, up=False, gain=0.25)]
t = fire[0][0] + 1.2
while t < fire[0][1]: ev.append(dict(kind='tick', t=t, gain=0.16, f=900)); ev.append(dict(kind='heartbeat', t=t - 0.01, gain=0.12)); t += 0.3
for k in range(6): ev.append(dict(kind='tick', t=c['tapping'] + 0.05 + k * 0.16, gain=0.12, f=700))
finish(D, P, T, cue, ev, extra=dict(fire=fire))
