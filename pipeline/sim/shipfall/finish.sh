#!/bin/bash
# video + mix + captions -> clips/<date>_shipfall/{shipfall.mp4, shipfall_clean.mp4, cover.jpg} + checks
set -e; cd "$(dirname "$0")"
D=../clips/2026-12-24_shipfall; mkdir -p $D
V=out/video.mp4; A=audio/mix.wav; FD=$(realpath ../../assets)
# crf 18 gives ~310 MB (rain + grain) -> two-pass 10.5 Mbps to stay under 95 MB
enc() { VO="-c:v libx264 -preset slow -b:v 10500k -maxrate 16M -bufsize 24M -profile:v high -pix_fmt yuv420p -r 60 -fps_mode cfr"
  ffmpeg -y -loglevel error -i $V $1 $VO -pass 1 -passlogfile out/p2 -an -f null /dev/null
  ffmpeg -y -loglevel error -i $V -i $A -map 0:v -map 1:a $1 $VO -pass 2 -passlogfile out/p2 -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest "$2.tmp.mp4" && mv "$2.tmp.mp4" "$2"; }
enc "-vf subtitles=audio/subs.ass:fontsdir=$FD" $D/shipfall.mp4
[ "${CAPTIONS:-1}" = 1 ] && enc "" $D/shipfall_clean.mp4
ffmpeg -y -loglevel error -i $V -frames:v 1 -q:v 2 $D/cover.jpg
# checks
ffprobe -v error -select_streams v -show_entries stream=width,height,r_frame_rate,profile,pix_fmt -of csv=p=0 $D/shipfall.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 $D/shipfall.mp4
ffmpeg -hide_banner -i $D/shipfall.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
N=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 $V)
ffmpeg -loglevel error -y -i $V -vf "select=eq(n\,0)" -frames:v 1 out/f0.png
ffmpeg -loglevel error -y -i $V -vf "select=eq(n\,$((N-1)))" -frames:v 1 out/fl.png
python3 -c "
import numpy as np; from PIL import Image
a=np.asarray(Image.open('out/f0.png'),float); b=np.asarray(Image.open('out/fl.png'),float); print('frames',$N,'loop MAD', round(np.abs(a-b).mean(),2))"
ffmpeg -loglevel error -y -i $D/shipfall.mp4 -vf "fps=1/4,scale=216:384,tile=6x3" -frames:v 1 out/contact.jpg
