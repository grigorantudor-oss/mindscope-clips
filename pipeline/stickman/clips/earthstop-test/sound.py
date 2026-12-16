# Earth-stop stickman test: light plucky bed, marker squeaks on written words, a whoosh when Leo is thrown sideways.
MUSIC = dict(gen='pizz', bpm=104, seed=12, lufs=-31.0, fx=0.85, dips=[])
def events(L):
    s, e, w = L['s'], L['e'], L['w']
    E = [dict(kind='marker', t=0.0, dur=0.5, gain=0.1)]
    E += [dict(kind='tick', t=w(1, 'five') + 0.05 * k, gain=0.05) for k in range(1)]
    E += [dict(kind='marker', t=w(2, 'thousand') - 0.05, dur=0.55, gain=0.12), dict(kind='scribble', t=w(2, 'east'), dur=0.4, gain=0.1)]
    E += [dict(kind='swish', t=w(4, 'Sideways') - 0.05, dur=0.5, gain=0.3), dict(kind='impact', t=w(4, 'Sideways') + 0.45, gain=0.12)]
    E += [dict(kind='boing', t=s[5] - 0.1, gain=0.12), dict(kind='impact', t=s[6] + 0.05, gain=0.1)]
    return E
