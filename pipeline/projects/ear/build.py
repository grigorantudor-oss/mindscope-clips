import sys, os; sys.path.insert(0, '/home/claude/mindscope/tools')
from msbuild import Timing, finish
D = os.path.dirname(os.path.abspath(__file__)); P = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/ear-pop'
T = Timing(D); s, e, wd = T.s, T.e, T.wd
cue = dict(eardrum1=wd('eardrum', 1), there=wd("there's", 1), tiny=wd('tiny', 1), pocket=wd('pocket', 1), air1=wd('air', 1), plane1=wd('plane', 1), lands=wd('lands', 1), squeezed=wd('squeezed', 1),
           hurt2=s(2), yep=s(3), comes=wd('comes', 3), pressure3=wd('pressure', 3), cabin=wd('cabin', 3), rises=wd('rises', 3),
           pushes=s(4), inward=wd('inward', 4), sounds=wd('sounds', 4), muffled=wd('muffled', 4), hurt4=wd('hurt', 4),
           fix=s(5), narrow=wd('narrow', 5), tube=wd('tube', 5), pocket5=wd('pocket', 5), throat=wd('throat', 5),
           usually=s(6), closed=wd('closed', 6), swallow6=wd('swallow', 6), yawn6=wd('yawn', 6), muscles=wd('muscles', 6), open6=wd('open', 6),
           rushes=s(7), evens=wd('evens', 7), eardrum7=wd('eardrum', 7), moves=wd('moves', 7), pop=wd('pop', 7),
           land8=s(8), yawn9=s(9), swallow9=wd('swallow', 9), chew=wd('chew', 9), suck=wd('suck', 9),
           try10=s(10), sleep=wd('sleep', 10), landing=wd('landing', 10), swallow10=wd('swallow', 10), hurt10=wd('hurt', 10),
           follow=s(11), loopQ=s(12), end=T.DUR)
c = cue
ev = [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25), dict(kind='whoosh', t=c['eardrum1'] - 0.1, dur=0.5, gain=0.35), dict(kind='pop', t=c['pocket'], gain=0.25),
      dict(kind='whoosh', t=c['plane1'] - 0.3, dur=1.6, up=False, gain=0.3), dict(kind='rise', t=c['squeezed'] - 0.3, dur=0.5, gain=0.18), dict(kind='snap', t=c['squeezed'] + 0.1, gain=0.3),
      dict(kind='pop', t=c['hurt2'], gain=0.35), dict(kind='heartbeat', t=c['hurt2'] + 1.0, gain=0.3), dict(kind='whoosh', t=c['yep'] - 0.25, dur=0.5, gain=0.35),
      dict(kind='rise', t=c['pressure3'] - 0.1, dur=1.2, gain=0.2), dict(kind='whoosh', t=c['pushes'] - 0.25, dur=0.5, gain=0.35), dict(kind='whoosh', t=c['muffled'] - 0.3, dur=1.0, up=False, gain=0.15),
      dict(kind='heartbeat', t=c['hurt4'], gain=0.4), dict(kind='whoosh', t=c['fix'], dur=0.8, gain=0.25), dict(kind='ding', t=c['tube'], gain=0.18), dict(kind='pop', t=c['throat'], gain=0.2),
      dict(kind='tick', t=c['closed'], gain=0.15, f=1500), dict(kind='snap', t=c['open6'] - 0.05, gain=0.35), dict(kind='whoosh', t=c['rushes'], dur=1.3, up=True, gain=0.3),
      dict(kind='pop', t=c['pop'] - 0.02, gain=0.6), dict(kind='snap', t=c['pop'], gain=0.4), dict(kind='ding', t=c['pop'] + 0.1, gain=0.12),
      dict(kind='pop', t=c['land8'], gain=0.35), dict(kind='whoosh', t=c['land8'] - 0.25, dur=0.5, gain=0.3),
      dict(kind='pop', t=c['yawn9'], gain=0.25), dict(kind='pop', t=c['swallow9'], gain=0.25), dict(kind='pop', t=c['chew'], gain=0.25), dict(kind='pop', t=c['suck'], gain=0.25),
      dict(kind='whoosh', t=c['sleep'] - 0.1, dur=0.9, up=False, gain=0.2), dict(kind='whoosh', t=c['swallow10'] - 0.25, dur=0.5, gain=0.3),
      dict(kind='heartbeat', t=c['hurt10'] - 0.05, gain=0.4), dict(kind='heartbeat', t=c['hurt10'] + 0.5, gain=0.3),
      dict(kind='whoosh', t=c['follow'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['follow'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopQ'] - 0.1, dur=0.7, up=False, gain=0.25)]
finish(D, P, T, cue, ev)
