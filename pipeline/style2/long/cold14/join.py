# Join the rendered chapters into one landscape video and lay the full mix (voice + winter music + all chapter sound effects) under it.
# usage: python3 join.py <out.mp4>
import sys, os, json, subprocess
sys.path.insert(0, '/home/claude/style2'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chapters, mix2
HERE = os.path.dirname(os.path.abspath(__file__)); KIT = '/home/claude/ext/herk-edit-kit-src/herk-edit-kit/video-projects'
OUT = sys.argv[1]; FPS = 24
B = chapters.BOUNDS; total = B[-1]['end']
# 1) audio
ev = []
for ch in range(len(B)): ev += chapters.build(ch)['gevents']
class T: DUR = total
os.makedirs('/tmp/coldmix/assets', exist_ok=True)
mix2.finish(HERE, '/tmp/coldmix', T, {}, ev, dict(gen='frost', bpm=72, seed=17, lufs=-31.0, fx=0.8,
            dips=[(B[4]['start'] + 0.2, B[4]['start'] + 1.4), (B[7]['start'] + 0.2, B[7]['start'] + 1.4)]))
# 2) video: every chapter cut/padded to its exact frame count, then joined
parts = []
for ch, b in enumerate(B):
    n = round((b['end'] - b['start']) * FPS); src = f"{KIT}/s2-cold14-ch{ch:02d}/renders/ch.mp4"; dst = f'/tmp/coldmix/p{ch:02d}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-an', '-vf', f'fps={FPS},tpad=stop_mode=clone:stop_duration=1,trim=end_frame={n},setpts=PTS-STARTPTS',
                    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', dst], check=True)
    parts.append(dst)
open('/tmp/coldmix/list.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', '/tmp/coldmix/list.txt', '-i', '/tmp/coldmix/assets/mix.wav',
                '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
                '-t', f'{total:.3f}', '-movflags', '+faststart', OUT], check=True)
print('ok', OUT, total)
