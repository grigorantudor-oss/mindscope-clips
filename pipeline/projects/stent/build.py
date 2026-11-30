import sys, os; sys.path.insert(0, '/home/claude/mindscope/tools')
from msbuild import Timing, finish
D = os.path.dirname(os.path.abspath(__file__)); P = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/stent-wrist'
T = Timing(D); s, e, wd = T.s, T.e, T.wd
cue = dict(unblock=wd('unblock', 1), chest=wd('chest', 1), wait=s(2), wrist=wd('wrist', 3), tube=wd('tube', 3), slides=wd('slides', 3), heart=wd('heart', 3),
           awake=wd('awake', 4), xray=wd('live', 4), blockage=wd('blockage', 5), wire=wd('wire', 5), plaque=wd('plaque', 5), balloon=wd('balloon', 5),
           inflates=wd('inflates', 6), crushes=wd('crushes', 6), wall=wd('wall', 6), wrapped=s(7), mesh=wd('mesh', 7), stent=wd('stent', 7),
           deflates=wd('deflates', 8), comes=wd('comes', 8), stays=wd('stays', 8), forever=s(9), months=wd('months', 10), tissue=wd('tissue', 10),
           lining=wd('lining', 10), home=wd('home', 11), next=wd('next', 11), follow=s(12), loopQ=s(13), end=T.DUR)
c = cue
ev = [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='pop', t=c['chest'] + 0.05, gain=0.35), dict(kind='pop', t=c['wait'], gain=0.35),
      dict(kind='whoosh', t=c['wrist'] - 0.25, dur=0.55, gain=0.35), dict(kind='rise', t=c['slides'], dur=c['heart'] - c['slides'] + 0.2, gain=0.18),
      dict(kind='tick', t=c['awake']), dict(kind='tick', t=c['xray'], f=1800),
      dict(kind='whoosh', t=c['blockage'] - 0.3, dur=0.6, up=False, gain=0.35), dict(kind='slice', t=c['wire'] + 0.4, gain=0.3),
      dict(kind='whoosh', t=c['balloon'], dur=0.8, gain=0.22), dict(kind='rise', t=c['inflates'] - 0.1, dur=0.8, gain=0.2),
      dict(kind='snap', t=c['crushes'] + 0.05, gain=0.35), dict(kind='ding', t=c['stent'], gain=0.2),
      dict(kind='whoosh', t=c['deflates'], dur=0.7, up=False, gain=0.25), dict(kind='whoosh', t=c['comes'], dur=0.7, up=False, gain=0.25),
      dict(kind='pop', t=c['forever'], gain=0.3), dict(kind='rise', t=c['tissue'] - 0.3, dur=1.0, gain=0.16), dict(kind='pop', t=c['home'], gain=0.3),
      dict(kind='whoosh', t=c['follow'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['follow'] + 0.1, gain=0.3),
      dict(kind='whoosh', t=c['loopQ'] - 0.1, dur=0.7, up=False, gain=0.25)]
finish(D, P, T, cue, ev)
