#!/bin/sh
# usage: qa.sh <slug> <render name>   -> prints duration, loudness, loop diff; writes /tmp/<slug>_loop.jpg and /tmp/<slug>_strip.jpg
cd /home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects/s2-$1/renders && f=$2.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 $f
ffmpeg -nostats -i $f -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
ffmpeg -v error -y -i $f -vframes 1 /tmp/$1_f0.png; ffmpeg -v error -y -sseof -0.05 -i $f -vframes 1 /tmp/$1_fl.png
python3 - $1 <<'PY'
import sys; from PIL import Image; import numpy as np
s = sys.argv[1]; a = Image.open(f'/tmp/{s}_f0.png'); b = Image.open(f'/tmp/{s}_fl.png')
print('loop diff', round(abs(np.asarray(a.convert('L'), float) - np.asarray(b.convert('L'), float)).mean(), 2))
x = Image.new('RGB', (720, 640)); x.paste(a.resize((360, 640)), (0, 0)); x.paste(b.resize((360, 640)), (360, 0)); x.save(f'/tmp/{s}_loop.jpg', quality=85)
PY
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)
ffmpeg -v error -y -i $f -vf "fps=14/$D,scale=216:384,tile=14x1" -frames:v 1 /tmp/$1_strip.jpg
