# Mind Scope holo-Shorts pipeline — rebuild in a fresh cloud session

Everything is made from code (three.js + GSAP in HyperFrames) with free local voices (Kokoro). No credits.

## 1. Install (about 5 minutes)
```bash
# HyperFrames kit
mkdir -p /home/claude/ext/herk-edit-kit-src && cd /home/claude/ext/herk-edit-kit-src
git clone --depth 1 https://github.com/nateherkai/herk-edit-kit.git && cd herk-edit-kit
ONNXRUNTIME_NODE_INSTALL_CUDA=skip npm_config_onnxruntime_node_install_cuda=skip npm ci
npm i --no-save three@0.159.0          # UMD build: node_modules/three/build/three.min.js
export HYPERFRAMES_BROWSER_PATH=$(find / -name chrome-headless-shell -type f 2>/dev/null | head -1)
# Voices (Kokoro ONNX; model files come from GitHub releases)
uv venv /home/claude/tts --python 3.12 && VIRTUAL_ENV=/home/claude/tts uv pip install kokoro-onnx soundfile
mkdir -p /home/claude/tts/models && cd /home/claude/tts/models
curl -sLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -sLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
pip install --break-system-packages pocketsphinx librosa soundfile
# Pipeline code lives at /home/claude/mindscope
ln -s /home/claude/mindscope-clips/pipeline /home/claude/mindscope
mkdir -p /home/claude/videos/blood-clot/audio /home/claude/shorts-template/fonts
cp /home/claude/mindscope/assets/music_120s.mp3 /home/claude/videos/blood-clot/audio/music_src.mp3
cp /home/claude/mindscope/assets/Rubik-VF.ttf /home/claude/shorts-template/fonts/
```

## 2. Make a clip (see projects/stone for the newest example)
1. `projects/<slug>/script.json`: voices N = narrator (am_michael 0.55 + am_fenrir 0.45, speed 1.1), P = "YOU" (af_heart, 1.06). 35–45 s. Honest strong hook, loop line at the end.
2. `/home/claude/tts/bin/python tools/build_voice.py projects/<slug>` then `python3 tools/align_lines.py projects/<slug>` (add missing words to tools/align.py dict).
3. `node scripts/new-video.mjs <proj>` in the kit; copy three.min.js + Rubik into assets; meta.json 1080x1920 30 fps.
4. `projects/<slug>/build.py` (cues from words, sound design, -15 LUFS mix, data.js).
5. Write `index.src.html` (keep it OUT of the kit project folder), then `python3 tools/assemble.py <src> <kit-project>/index.html` — it inlines lib/*3d.js and the shared CSS (external helper scripts do not run at render time).
6. `npx hyperframes lint`, `npx hyperframes snapshot --at ...` and look at the contact sheet, then `npx hyperframes render --quality standard`.
7. Swap the audio for assets/mix.wav with `-c:v copy` (the renderer lowers it), check loudness (-15 LUFS) and the loop seam.
8. Push the mp4 to `clips/` in this repo, then YouTube upload via Windsor `upload_video` with the raw.githubusercontent URL.
