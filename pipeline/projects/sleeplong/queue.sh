#!/bin/bash
# Render sleeplong segments one at a time: queue.sh s0 s1 ...
export HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
K=/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects
for s in "$@"; do
  cd $K/sleeplong-$s && mkdir -p renders && npx hyperframes render . --quality standard --fps 24 -o renders/tmp_$s.mp4 > /tmp/render_sl_$s.log 2>&1 && mv renders/tmp_$s.mp4 renders/$s.mp4
  echo "$s $(date +%T)" >> /tmp/sl_queue.log
done
echo done >> /tmp/sl_queue.log
