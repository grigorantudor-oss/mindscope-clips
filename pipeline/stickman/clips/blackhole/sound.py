# Black hole stickman Short: new "void" bed (celesta motif, sub drone, clock ticks), new stretch + tape-stop effects.
MUSIC = dict(gen='void', bpm=92, seed=61, lufs=-31.0, fx=0.85, dips=[])
TAIL = 0.3
def events(L):
    s, e, w = L['s'], L['e'], L['w']
    E = [dict(kind='rumble', t=0.0, dur=1.6, gain=0.1)]
    E += [dict(kind='scribble', t=w(2, 'size') - 0.05, dur=0.35, gain=0.08), dict(kind='bwoop', t=s[3] + 0.1, gain=0.12)]
    E += [dict(kind='stretch', t=w(4, 'pulled') - 0.05, dur=1.0, gain=0.2), dict(kind='stretch', t=w(4, 'stretched') - 0.05, dur=0.9, gain=0.24),
          dict(kind='boing', t=w(4, 'noodle'), gain=0.1)]
    E += [dict(kind='marker', t=w(6, 'spaghett') - 0.1, dur=0.75, gain=0.13), dict(kind='pop2', t=w(6, 'spaghett') + 0.35, gain=0.14)]
    E += [dict(kind='boing', t=s[7] + 0.02, gain=0.1), dict(kind='riser', t=s[7] - 0.2, dur=1.4, gain=0.1), dict(kind='rumble', t=w(7, 'galaxy') - 0.1, dur=1.8, gain=0.14)]
    E += [dict(kind='whistle', t=w(8, 'cross'), gain=0.08), dict(kind='chime', t=w(8, 'thing'), gain=0.08)]
    E += [dict(kind='tick', t=w(10, 'thirteen') + 0.09 * k, gain=0.06 + 0.004 * k) for k in range(13)] + [dict(kind='ding', t=w(10, 'thirteen') + 1.2, gain=0.14)]
    E += [dict(kind='stretch', t=w(11, 'spaghetti') - 0.1, dur=0.8, gain=0.2), dict(kind='boing', t=e[11] - 0.05, gain=0.1)]
    E += [dict(kind='swish', t=s[12] - 0.18, dur=0.35, gain=0.2), dict(kind='scribble', t=s[12] + 0.3, dur=0.4, gain=0.07)]
    E += [dict(kind='tapestop', t=w(13, 'slow') - 0.05, dur=1.3, gain=0.22), dict(kind='icecrack', t=w(13, 'freeze'), gain=0.16)]
    E += [dict(kind='crackle', t=s[14], dur=0.7, gain=0.08)]
    E += [dict(kind='icecrack', t=w(15, 'frozen') - 0.05, gain=0.12), dict(kind='marker', t=w(15, 'frozen') - 0.05, dur=0.6, gain=0.12)]
    E += [dict(kind='swish', t=s[16] - 0.15, dur=0.3, gain=0.16), dict(kind='marker', t=w(16, 'question') - 0.2, dur=0.5, gain=0.09)]
    return E
