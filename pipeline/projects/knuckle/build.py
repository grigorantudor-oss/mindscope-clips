import sys, os; sys.path.insert(0, '/home/claude/mindscope/tools')
from msbuild import Timing, finish
D = os.path.dirname(os.path.abspath(__file__)); P = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/knuckle-crack'
T = Timing(D); s, e, wd = T.s, T.e, T.wd
cue = dict(cracked=wd('cracked', 1), only=wd('only', 1), left=wd('left', 1), every=wd('every', 1), sixty=wd('sixty', 1), years=wd('years', 1), one2=s(2),
           mom=wd('mom', 3), cracking=wd('cracking', 3), arthritis=wd('arthritis', 3), tested=wd('tested', 3), himself=wd('himself', 3),
           first=wd('first', 4), pop=wd('pop', 4), knuckle=wd('knuckle', 4), joint=wd('joint', 4), capsule=wd('capsule', 4), fluid4=wd('fluid', 4),
           pull=wd('pull', 5), bones=wd('bones', 5), separate=wd('separate', 5), pressure=wd('pressure', 5), drops=wd('drops', 5),
           scientists=s(6), filmed=wd('filmed', 6), mri=wd('mri', 6), split=wd('split', 6), gas6=wd('gas', 6), bubble=wd('bubble', 6), crack6=wd('crack', 6),
           then7=s(7), gas8=wd('gas', 8), twenty=wd('twenty', 8), dissolve=wd('dissolve', 8), back=wd('back', 8),
           doctor9=s(9), sixty9=wd('sixty', 9), neither=wd('neither', 9), arthritis9=wd('arthritis', 9), won=wd('won', 9), ig=wd('ig', 9), prize=wd('prize', 9),
           follow=s(10), loopQ=s(11), end=T.DUR)
c = cue
ev = [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='snap', t=c['cracked'] + 0.05, gain=0.5), dict(kind='pop', t=c['left'], gain=0.25),
      dict(kind='ding', t=c['years'], gain=0.2), dict(kind='pop', t=c['one2'], gain=0.35), dict(kind='snap', t=c['cracking'] + 0.05, gain=0.35),
      dict(kind='rise', t=c['arthritis'] - 0.3, dur=0.5, gain=0.15), dict(kind='pop', t=c['tested'], gain=0.25),
      dict(kind='whoosh', t=c['pop'] - 0.3, dur=0.9, up=True, gain=0.3), dict(kind='whoosh', t=c['joint'] - 0.25, dur=0.5, gain=0.35), dict(kind='ding', t=c['capsule'], gain=0.15),
      dict(kind='rise', t=c['pull'], dur=1.4, gain=0.2), dict(kind='whoosh', t=c['drops'] - 0.1, dur=0.8, up=False, gain=0.25),
      dict(kind='whoosh', t=c['filmed'] - 0.2, dur=0.5, gain=0.3), dict(kind='drill', t=c['mri'], dur=2.3, gain=0.06),
      dict(kind='snap', t=c['bubble'], gain=0.55), dict(kind='pop', t=c['bubble'] + 0.03, gain=0.45), dict(kind='snap', t=c['crack6'], gain=0.4), dict(kind='pop', t=c['crack6'] + 0.05, gain=0.3),
      dict(kind='pop', t=c['then7'], gain=0.35), dict(kind='whoosh', t=c['dissolve'], dur=1.0, up=True, gain=0.18),
      dict(kind='whoosh', t=c['doctor9'] - 0.25, dur=0.5, gain=0.35), dict(kind='ding', t=c['ig'], gain=0.22), dict(kind='rise', t=c['won'] - 0.2, dur=0.8, gain=0.15),
      dict(kind='whoosh', t=c['follow'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['follow'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopQ'] - 0.1, dur=0.7, up=False, gain=0.25)]
t = c['sixty'] - 0.05
while t < c['years'] + 0.2: ev.append(dict(kind='tick', t=t, gain=0.1, f=2400)); t += 0.06
t = c['gas8']
while t < c['back'] + 0.3: ev.append(dict(kind='tick', t=t, gain=0.09, f=1800)); t += 0.25
for i in range(8): ev.append(dict(kind='ding', t=c['neither'] + 0.1 + i * 0.13, gain=0.08))
finish(D, P, T, cue, ev)
