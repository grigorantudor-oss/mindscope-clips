# Inline local helper scripts into the composition (external scripts don't run reliably at render time).
import sys, re
src, out, *libs = sys.argv[1:]
s = open(src).read()
for lib in libs:
    name = lib.split('/')[-1]
    tag = f'<script src="assets/{name}"></script>'
    assert tag in s, tag
    s = s.replace(tag, '<script>\n' + open(lib).read() + '\n</script>')
open(out, 'w').write(s); print('inlined', len(libs), '->', out)
