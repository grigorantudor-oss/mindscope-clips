#!/bin/bash
# usage: render.sh S1  -> renders heartlong-s1 at 24 fps
s=$(echo $1 | tr A-Z a-z)
cd /home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/heartlong-$s || exit 1
rm -rf renders snapshots
export HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
npx hyperframes render . --quality standard --fps 24 -o renders/$s.mp4 > /tmp/render_hl_$s.log 2>&1
