# Limit Lab daily run — setup for a fresh cloud session

Everything is code (Python + PIL + ffmpeg) with a free local voice (Kokoro). No Higgsfield credits.

## 1. Get the code (sparse: skip the Mind Scope clips, ~700 MB)
```bash
cd /home/claude
git clone --depth 1 --filter=blob:none --sparse https://github.com/grigorantudor-oss/mindscope-clips
cd mindscope-clips && git sparse-checkout set limitlab
```
(Needs the repo attached with push access first: add_repo grigorantudor-oss/mindscope-clips, access "push".)

## 2. Install (about 2 minutes)
```bash
pip install -q --break-system-packages kokoro-onnx soundfile scipy pillow numpy
mkdir -p /home/claude/tts/models && cd /home/claude/tts/models
curl -sSL -o kokoro-v1.0.int8.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx
curl -sSL -o voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```
ffmpeg must be present (`which ffmpeg`).

## 3. Make a clip
Write a spec (see `specs/*.json`, one per format), then:
```bash
cd /home/claude/mindscope-clips/limitlab/pipeline
python3 -I make.py ../specs/<spec>.json ../clips/<YYYY-MM-DD>_<slot>_<format>.mp4
```
It prints JSON with duration and captions. 30–90 s per clip.

Formats: `breath` (layout `line` | `ring`; `labels` 4 strings; `lines.intro/deep/countdown/hold/stages[4]`),
`hearing` (`lines.intro/rule/go/outro`), `stop` (`target` seconds; `lines.intro/ready/go/outro`),
`oddcolor` (`lines.intro/levels[6]/outro`). Themes: forest, space, ocean, sunset, lab. `seed` changes the layout/colors.
Title = list of lines, each a list of `[text, highlighted]`; keep each line short (fits 1080 px at 84 px Rubik).

## 4. Publish
```bash
cd /home/claude/mindscope-clips
git add limitlab/clips/<files> limitlab/history.json limitlab/specs/<new specs>
git commit -m "Limit Lab: clips for <date>"
git -c push.negotiate=true push origin main
```
Public URL: `https://raw.githubusercontent.com/grigorantudor-oss/mindscope-clips/main/limitlab/clips/<file>.mp4`
Upload with Windsor.ai connector `youtube`, account `157962` (Limit Lab), action `upload_video`:
`video_url` (raw URL above), `title`, `description`, `tags`, `category_id` "24", `made_for_kids` false,
`privacy_status` "private", `publish_at` the slot time (ISO 8601 with timezone).
Slots (Europe/Bucharest): A 15:00, B 19:00, C 23:00. The plan and the weekly calendar are in `PLAN.md`.

## 5. Record
Append one entry per clip to `history.json` (date, slot, format, layout, theme, target, title, file, video_id, status) and push again.
