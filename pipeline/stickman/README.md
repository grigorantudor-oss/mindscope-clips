# Stickman + real 3D Shorts (Remotion, 1080x1920, 50 fps)

Two stick figures talk (Leo asks with Kokoro am_puck, Ava answers with af_heart). The page is hand-drawn; real 3D sits on it
(three.js via @remotion/three, NASA textures, or physically traced renders played in a window).

Per clip (`clips/<slug>/script.json`, `sound.py`, `facts.md`; `src/clips/<slug>/Clip.tsx`):
1. `python3 tools/make_audio.py <slug> --voice` -> Kokoro voice, align, intonate2 (questions rise, statements fall), mix at -15 LUFS
   (check `python3 ../style2/intonate2.py clips/<slug> --report` on the fixed voice)
2. `python3 tools/talk_json.py <slug>` -> mouth envelopes (50 fps)
3. `node tools/stills.mjs <CompositionId> out/st 0,1.5,...` -> stills + contact sheet (one bundle)
4. `npx remotion render src/index.ts <CompositionId> out/<slug>.mp4 --codec h264 --crf 18`

Black hole: `gcc -O3 -march=native -ffast-math -fopenmp -o /tmp/bh tools/bh.c -lm` then
`/tmp/bh 1000 <frames> 50 <seconds> | ffmpeg -f rawvideo -pix_fmt rgb24 -s 1000x1000 -r 50 -i - -c:v libx264 -crf 15 -pix_fmt yuv420p public/blackhole/bh.mp4`
(Schwarzschild geodesics, lensed disk with Doppler shift, seamless loop over the clip length).

Finished clips: `clips/<date>_<slug>/` (mp4 + cover). Not the top-level `clips/` folder (that one is for the automatic uploads).
