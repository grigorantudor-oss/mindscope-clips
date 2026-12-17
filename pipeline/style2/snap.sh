#!/bin/sh
# usage: snap.sh <slug> <times comma list> <sheet.jpg>
cd /home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/s2-$1 && rm -rf snapshots && HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell timeout 1200 npx hyperframes snapshot . --at $2 --no-end --timeout 60000 2>&1 | tail -1
python3 - "$3" <<'PY'
import sys, glob
from PIL import Image
fs = sorted(glob.glob('snapshots/frame-*.png'))
W, H = 216, 384; cols = 10; rows = (len(fs) + cols - 1) // cols
sh = Image.new('RGB', (W * cols, H * rows), 'white')
for i, f in enumerate(fs): sh.paste(Image.open(f).convert('RGB').resize((W, H)), ((i % cols) * W, (i // cols) * H))
sh.save(sys.argv[1], quality=85); print(len(fs), 'frames')
PY
