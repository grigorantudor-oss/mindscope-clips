# index.src.html -> index.html: fill CSS placeholders and inline helper scripts (external helpers don't run at render time).
import sys
src, out = sys.argv[1], sys.argv[2]
s = open(src).read()
L = '/home/claude/mindscope/lib/'
s = s.replace('/*BASE_CSS*/', open(L + 'base_org.css').read()).replace('/*BASE_TAIL*/', open(L + 'base_tail.css').read())
for name in ['heart3d.js', 'knee3d.js', 'artery3d.js', 'kidney3d.js', 'colon3d.js', 'bladder3d.js', 'hand3d.js', 'ear3d.js']:
    tag = f'<script src="assets/{name}"></script>'
    if tag in s: s = s.replace(tag, '<script>\n' + open(L + name).read() + '\n</script>')
open(out, 'w').write(s); print('assembled', out, len(s))
