# Word timings for each narration line (pocketsphinx), offset into the full track. Usage: python3 align_lines.py <dir>
import sys, json, subprocess, os, re
D = sys.argv[1]; L = json.load(open(f'{D}/audio/lines.json')); words = []
for l in L['lines']:
    s, e = max(0, l['start'] - 0.05), l['end'] + 0.08
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(s), '-to', str(e), '-i', f'{D}/audio/voice.wav', '-ac', '1', '-ar', '16000', '/tmp/seg.wav'], check=True)
    r = subprocess.run(['python3', os.path.dirname(os.path.abspath(__file__)) + '/align.py', '/tmp/seg.wav', l['text']], capture_output=True, text=True)
    if r.stderr.strip(): print('line', l['i'], r.stderr.strip()[:200])
    al = json.loads(r.stdout or '[]')
    toks = [t for t in re.findall(r"[A-Za-z0-9'’]+[^\sA-Za-z0-9'’]*", l['text'])]
    if len(al) != len(toks): print('line', l['i'], 'count mismatch', len(al), len(toks))
    for j, tok in enumerate(toks):
        a = al[j] if j < len(al) else al[-1]
        words.append(dict(w=tok, start=round(s + a['start'], 3), end=round(s + a['end'], 3), line=l['i'], who=l['who']))
json.dump(dict(duration=L['duration'], lines=L['lines'], words=words), open(f'{D}/audio/words.json', 'w'), indent=0)
print('words', len(words))
