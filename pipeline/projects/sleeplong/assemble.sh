#!/bin/bash
# concat the 9 rendered segments (same encoder settings) and mux the full mix
set -e
P=/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects
O=/home/claude/mindscope/out; mkdir -p $O /tmp/sl
L=/tmp/sl/concat.txt; : > $L
for s in s0 s1 s2 s3 s4 s5 s6 s7 s8; do echo "file '$P/sleeplong-$s/renders/$s.mp4'" >> $L; done
ffmpeg -v error -y -f concat -safe 0 -i $L -i /home/claude/mindscope/sleeplong/audio/mix_full.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $O/LONG_sleep_tmp.mp4
mv $O/LONG_sleep_tmp.mp4 $O/LONG_sleep_hour_by_hour.mp4
ffprobe -v error -show_entries format=duration,size -of compact $O/LONG_sleep_hour_by_hour.mp4
