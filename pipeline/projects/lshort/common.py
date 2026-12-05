# Shared overlay snippets for long-form-engine Shorts (portrait 1080x1920).
Q = '<div class="ov" id="{id}"><div style="position:absolute;left:0;right:0;top:700px;text-align:center;font-weight:900;font-size:220px;color:#ff8fc7;text-shadow:0 0 40px rgba(255,111,179,.8)">?!</div></div>'
CHIP = lambda i, txt, cls='', top=300: f'<div class="ov" id="{i}"><div class="chip c {cls}" style="top:{top}px">{txt}</div></div>'
LAB = lambda i, anchor, txt, cls='', small='': f'<div class="lab r {cls}" id="{i}" data-anchor="{anchor}"><div class="dot"></div><div class="ln"></div><div class="bx">{txt}' + (f'<small>{small}</small>' if small else '') + '</div></div>'
BIG = lambda i, num_id, pre, post, unit, col='#ffe3a8': (f'<div id="{i}" style="position:absolute;left:0;right:0;top:300px;text-align:center;opacity:0">'
    f'<div style="font-weight:900;font-size:150px;line-height:1;color:{col};text-shadow:0 0 40px {col}88">{pre}<span id="{num_id}">0</span>{post}</div>'
    f'<div style="font-weight:800;font-size:40px;letter-spacing:5px;color:#ffe9d0;margin-top:10px">{unit}</div></div>')
CARD = lambda i, k, v, top=280: (f'<div class="ov" id="{i}"><div style="position:absolute;left:70px;right:70px;top:{top}px;padding:26px 30px;border-radius:24px;background:rgba(10,10,22,.86);'
    f'border:3px solid rgba(255,194,75,.7);text-align:center;box-shadow:0 0 40px rgba(255,194,75,.25)"><div style="font-weight:800;font-size:34px;letter-spacing:5px;color:#ffd9a0">{k}</div>'
    f'<div style="font-weight:900;font-size:58px;line-height:1.1;color:#fff;margin-top:8px">{v}</div></div></div>')
HBG = '#2a0f1c 0%,#12060f 45%,#05030a 100%'
def EV(c, whoosh=(), pops=(), dings=(), beats=(), extra=()):
    """Quick SFX list: whoosh at camera cuts, pops on labels, dings on payoffs, heartbeats; plus intro/CTA/loop sounds."""
    e = [dict(kind='whoosh', t=0.0, dur=0.6, up=False, gain=0.25)]
    e += [dict(kind='whoosh', t=c[k] - 0.35 if isinstance(k, str) else k, dur=0.6, gain=0.3) for k in whoosh]
    e += [dict(kind='pop', t=c[k] if isinstance(k, str) else k, gain=0.28) for k in pops]
    e += [dict(kind='ding', t=c[k] if isinstance(k, str) else k, gain=0.16) for k in dings]
    e += [dict(kind='heartbeat', t=t, gain=0.35) for t in beats]
    e += [dict(kind='whoosh', t=c['full'] - 0.15, dur=0.5, gain=0.35), dict(kind='pop', t=c['full'] + 0.1, gain=0.3), dict(kind='whoosh', t=c['loopq'] - 0.1, dur=0.7, up=False, gain=0.25)]
    return e + list(extra)
