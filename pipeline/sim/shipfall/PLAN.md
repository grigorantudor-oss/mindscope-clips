# shipfall: What If You Fell Off a Cruise Ship at Night? (POV sim)

Machine: 4 vCPU, no NVIDIA GPU (nvidia-smi missing) -> CPU WebGL (SwiftShader). Renderer string: see below.

- [x] script.json
- [x] voice: build_voice, align, intonation check (hook rises, no WRONG lines)
- [x] facts.md
- [x] scene: ocean (Gerstner from one JS def), ship, underwater, waterline split, rain, smoke, ring, hands
- [x] post: AgX, bloom + streaks, CA, vignette, grain, lens drops, motion blur (sub-frames)
- [x] speed test + estimate
- [x] draft 540x960 30 fps, look
- [x] sound design + mix (-15 LUFS, TP <= -1.5)
- [x] final 1080x1920 60 fps chunks, captions (ASS, Rubik), clean version
- [x] checks: contact sheet, ffprobe, loop diff, loudness
- [x] deliver: clips/<date>_shipfall, commit + push

Results: render 61 min (CPU SwiftShader, 1080x1920 60 fps, scale 1.0, K=3 fall / 2 action / 1 rest). Encode two-pass 10.5 Mbps (crf 18 = 310 MB).
Checks: 60/1 CFR, High/yuv420p, 64.95 s, 87 MB, -14.9 LUFS, TP -1.6, loop MAD 1.88.
Simplified: no 540p draft pass (snapshots checked instead), hands only in S11/S14, searchlight beam cone removed (spot on water only), dividers shortened.
