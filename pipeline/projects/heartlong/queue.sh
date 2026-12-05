#!/bin/bash
# wait for the current render to finish, then render the remaining segments one at a time
while pgrep -f "hyperframes render" >/dev/null; do sleep 10; done
for s in "$@"; do /home/claude/mindscope/heartlong/render.sh $s; done
echo QUEUE_DONE > /tmp/hl_queue_done
