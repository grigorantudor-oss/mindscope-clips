# words.json -> cues.js (line start/end + key word times, shifted by the picture lead-in OFF)
import json
OFF, TAIL, FPS = 0.6, 0.5, 60
W = json.load(open('audio/words.json'))
L = [[round(l['start'] + OFF, 3), round(l['end'] + OFF, 3)] for l in W['lines']]
def w(line, tok, end=False):
    for x in W['words']:
        if x['line'] == line and x['w'].lower().strip('.,?!:') .startswith(tok): return round((x['end'] if end else x['start']) + OFF, 3)
    raise SystemExit(f'missing {tok} in line {line}')
K = dict(night=w(1, 'night', True), hits=w(2, 'hits'), dont=w(3, "don't"), steel=w(4, 'steel'), minute=w(4, 'minute'), away=w(4, 'away', True),
         float_=w(6, 'float'), light=w(9, 'light'), smoke=w(9, 'smoke'), ring=w(10, 'ring'), kick=w(11, 'kick'), arms=w(11, 'arms'), knees=w(11, 'knees'), still=w(11, 'still'))
N = round((OFF + W['duration'] + TAIL) * FPS)
open('cues.js', 'w').write('export const C = ' + json.dumps(dict(L=L, K=K, N=N, T=N / FPS)) + ';\n')
print(N, N / FPS); print(L); print(K)
