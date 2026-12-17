# Claude Code brief: "What If You Fell Off a Cruise Ship at Night?" (Mind Scope, POV simulation)

You are making one finished vertical Short for the Mind Scope channel (YouTube Shorts + TikTok), in English, entirely from code, with free tools only. Work on your own from start to finish. Keep a checklist in `pipeline/sim/shipfall/PLAN.md` and tick items as you go, so a stopped session can resume. Commit to the repo after each big step (sources only until the final file exists).

> **LANGUAGE: THE FINAL VIDEO IS 100% IN ENGLISH.**
> - English voice: both Kokoro voices with `lang: en-us`, every line exactly as written in section 2.
> - English subtitles.
> - English in-world text: the ship name, signs, any lettering on the lifebuoy.
> - English title, description and tags.
> - No Romanian anywhere in the video or its upload texts.
>
> The only Romanian is your short status reports to the user (Tudor) in chat.

---

## 0. What this video must be (read first)

A first-person survival simulation. **You** fall off a cruise ship at night in a cold northern sea, and the camera *is* your eyes from the railing, through the fall, under the water, at water level between the swells, until you are holding a lifebuoy and the ship turns back.

There is a reference clip from another channel (low-poly POV, ~75 s). We beat it on every axis:
- **Much more real:** cinematic night-ocean look, not clay and not low-poly. Real-feeling water at eye level, a huge lit ship, rain, fog, a lens that gets wet and half-submerged.
- **Smoother:** 60 fps constant frame rate, motion blur, spring-damped camera. No pops, jumps or hard LOD changes.
- **Cleaner:** **NO stickers, NO callout labels or arrows, NO LEO/AVA name chips, NO counters, NO heart-rate HUD, NO end card.** The only overlay allowed is small subtitles, behind a switch (`CAPTIONS=1` by default; `CAPTIONS=0` renders a fully clean version too).
- **Original:** do not reuse the reference's lines, its ship name, its HUD or its end card.

Format: 1080×1920, **60 fps CFR**, H.264 (yuv420p, high profile), AAC 48 kHz stereo, about **65–70 s**, English only. Over 60 s on purpose, because TikTok Creator Rewards only pays for videos over 1 minute. Audio is at **−15 LUFS** integrated, true peak ≤ −1.5 dBTP. **The last frame equals frame 0**, so the video loops.

---

## 1. Setup (cold session)

```bash
git clone https://github.com/grigorantudor-oss/mindscope-clips.git && cd mindscope-clips
cat pipeline/SETUP.md        # the voice install steps live here
```

**Voices (our voices, free, local).** Kokoro ONNX, model files from GitHub releases:
```bash
uv venv /home/claude/tts --python 3.12 && VIRTUAL_ENV=/home/claude/tts uv pip install kokoro-onnx soundfile
mkdir -p /home/claude/tts/models && cd /home/claude/tts/models
curl -sLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -sLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
pip install --break-system-packages pocketsphinx librosa soundfile pyworld pyloudnorm numpy scipy
```
If the paths in `pipeline/tools/build_voice.py` don't exist on this machine (it hardcodes `/home/claude/tts/models`), create them or patch the path. Don't rewrite the tool.

**Renderer.** Use Node + Playwright Chromium + `three` (latest from npm, ES modules, with `three/addons/...` for EffectComposer, UnrealBloomPass, Sky, Reflector, GLTFLoader and so on).

- **Serve the page from a tiny local static server.** Use an import map to `node_modules/three`. Nothing may load from a CDN at render time.
- **The old HyperFrames path doesn't fit here.** It inlines a UMD `three.min.js` 0.159 that has no addons, and its screenshot capture is slow, so don't use it.
- If Playwright's Chromium is missing, run `npx playwright install chromium`.
- **Textures:** prefer procedural ones. If you want the classic `waternormals.jpg`, fetch it from `https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/waternormals.jpg`. Otherwise generate tileable normal maps yourself (FFT or summed noise).
- **Optional first-person hands:** try the npm package `@webxr-input-profiles/assets` (generic-hand left/right glTF). If it isn't there, build simple skinned hands procedurally. Show them only briefly, wet, partly out of focus.

**Probe the machine first and write the result in PLAN.md:**
- `nproc`
- `nvidia-smi`, if it exists
- the WebGL renderer string read inside the page via `WEBGL_debug_renderer_info`. "SwiftShader" means CPU-only.

On a GPU, launch Chromium with GPU flags (e.g. `--use-angle=vulkan` or `--use-gl=egl`, `--enable-gpu`, `--ignore-gpu-blocklist`) and confirm the renderer string changed.

---

## 2. The voice script (write it to `pipeline/sim/shipfall/script.json`)

Our two code voices, the same ones as the style2 series. The user likes the female narrator and wants questions to really rise:
- **P = "Leo", Kokoro `am_puck`**: speed 1.0, gain 0.95, American English. Only the hook question.
- **N = "Ava", Kokoro `af_heart`**: speed 1.0, gain 1.0, American English. All second-person narration.

```json
{
 "voices": {
  "N": {"mix": {"af_heart": 1.0}, "speed": 1.0},
  "P": {"mix": {"am_puck": 1.0}, "speed": 1.0, "gain": 0.95}
 },
 "lines": [
  {"who": "P", "text": "What if you fell off a cruise ship at night?", "pause": 0.45},
  {"who": "N", "text": "Two seconds of falling. Then the sea hits you at forty-five miles an hour.", "pause": 0.9},
  {"who": "N", "text": "Under the water, your body wants to gasp. Don't. Not yet.", "pause": 0.8},
  {"who": "N", "text": "You surface beside a wall of steel. In one minute, it's six hundred meters away.", "pause": 0.5},
  {"who": "N", "text": "Up on deck, the party goes on. Nobody saw you fall.", "pause": 0.6},
  {"who": "N", "text": "Then the cold hits. For a minute, you can't control your breathing. Float. Let it pass.", "pause": 0.6},
  {"who": "N", "text": "You have about ten minutes before your arms quit. Spend them right.", "pause": 0.5},
  {"who": "N", "text": "Don't chase the ship. From up there, you're just a head in the waves.", "pause": 0.7},
  {"who": "N", "text": "Then, a blinking light. Orange smoke. Someone did see you.", "pause": 0.4},
  {"who": "N", "text": "A ring that lights itself, dropped from the bridge. It marks the spot. That's where your ten minutes go.", "pause": 0.4},
  {"who": "N", "text": "Kick to it. Arms through. Knees up. Stay still, and keep your heat.", "pause": 0.6},
  {"who": "N", "text": "Far away, the ship is turning back along its own wake.", "pause": 0.5},
  {"who": "N", "text": "Only about one in five people who go overboard is found alive.", "pause": 0.5},
  {"who": "N", "text": "If you ever see someone fall: shout, throw anything that floats, and keep pointing.", "pause": 0.4},
  {"who": "N", "text": "And the next time you lean over that rail at night, ask yourself...", "pause": 0.25}
 ]
}
```

- **The loop:** the last line runs straight into the first ("…ask yourself… What if you fell off a cruise ship at night?"), and the picture is back at the railing.
- **Length:** 195 words. A test run of exactly this script with these voices and pauses (17 Dec) came out at **63.9 s** of voice. With ~1 s of picture before the first word and the loop tail, the video lands at ~65–67 s.
- **Keep it over 60 s.** If you change wording and it drops under 61 s, lengthen the silent underwater and float beats (the pauses after lines 2, 3 and 6). Never cut it below 60 s.

**Voice chain** (same as the style2 series):
```bash
/home/claude/tts/bin/python pipeline/tools/build_voice.py pipeline/sim/shipfall     # audio/voice.wav + lines.json
python3 pipeline/tools/align_lines.py pipeline/sim/shipfall                         # audio/words.json (add unknown words to tools/align.py dict)
# intonation check on a temp copy first:
mkdir -p /tmp/ivt/audio && cp pipeline/sim/shipfall/audio/{voice.wav,words.json} /tmp/ivt/audio/ && cp pipeline/sim/shipfall/audio/voice.wav /tmp/ivt/audio/voice_flat.wav
python3 pipeline/style2/intonate2.py /tmp/ivt --report
python3 pipeline/style2/intonate2.py pipeline/sim/shipfall --q 8.5 --s 4.5
```
- **Required intonation:** the hook question ENDS RISING, statements end falling, and lines ending in "..." are left alone.
- **Tested in chat on 17 Dec with exactly this script.** The raw take had the hook WRONG (falling). One pass with `--q 8.5 --s 4.5` made the hook rise (+5.8 semitones). Lines 11 and 13 were still WRONG, and a second pass with `--q 8.5 --s 6` (run on the fixed file, copied to a new temp dir as voice_flat.wav) fixed them. The final report had no WRONG lines. Repeat this check and don't assume it.
- **If the hook is reported WRONG:** run a second pass with `--q 10` in the temp dir and copy it back, or rephrase so it ends on a voiced vowel. Example: "What if you fell off a cruise ship, at night?" → keep the "night" rise clean.
- Listen to the result (check the pitch track of the last word) before building the picture on it.

---

## 3. Facts (verify each with a web search; write `facts.md` with the source URLs)

Pre-checked by Claude in chat on 17 Dec 2026. Re-open each source, keep the wording hedged as below, and drop anything you can't confirm.

| Line | Claim | Source to confirm |
|---|---|---|
| 2 | ~20 m fall (≈66 ft, a mid-height balcony deck) → √(2·9.81·20) ≈ 19.8 m/s ≈ **44 mph**, **≈2.0 s** of falling | physics; deck heights of 60–100 ft and impact of ~40–50 mph: scienceinsights.org/what-happens-if-you-fall-off-a-cruise-ship |
| 3, 6 | Cold shock: involuntary gasp and hyperventilation that passes in ~1 minute. "Float first." It applies in water below ~15 °C, which is **why the setting is a cold northern sea** (Alaska/Norway style, no number on screen or in the voice) | NWS cold water safety (1-10-1); RNLI/Tipton via PBS NewsHour "float first"; Outside Online (<15 °C) |
| 4 | Cruising speed ~20 knots → 20 × 1852/60 ≈ **617 m per minute** | scienceinsights (≈20 knots); arithmetic |
| 5 | Dramatization. Supporting fact: only a handful of lines have automatic man-overboard detection | ADN / Washington Post (Ross Klein), 2023 |
| 7 | 1-10-1: about **10 minutes** of meaningful movement before the limbs fail | NWS, Canadian Safe Boating Council, Giesbrecht |
| 8 | From a ship, a person in the water is about one head-sized target; 2–3 ft waves can hide you | scienceinsights; MARSS. Keep it hedged ("just a head in the waves") |
| 10 | Bridge-wing lifebuoys carry a **self-igniting light** and a **self-activating orange smoke signal** (≥15 min smoke). Releasing the buoy deploys the marker and marks the position | Canada Life Saving Equipment Regs C.R.C. c.1436; Survitec Manoverboard MK9 datasheet; IMO LSA Code |
| 11 | HELP posture (knees together and up, arms in) reduces heat loss; holding still saves heat | Wikipedia "Heat escape lessening position"; boat-ed.com; Tipton ("do as little as possible") |
| 12 | Williamson turn: brings the ship back along its own track | Wikipedia "Man overboard rescue turn" |
| 13 | CLIA: **212** overboard cases 2009–2019 (~19/yr), **48 rescued** → "about one in five" | CLIA operational incidents report 2019; boardingarea.com summary |
| 14 | If you see someone fall: shout "man overboard", throw a lifebuoy or anything that floats, keep them in sight and point | The Independent (via AOL) on MOB procedure. Find a USCG/RYA source for "keep pointing"; if none, change it to "and never take your eyes off them" |
| end | US law: cruise ship rails ≥ **42 inches** above the deck (46 U.S.C. § 3507) | Cornell LII / govinfo. Use it in the description, not the voice |

The description must say **"Dramatization."** It shows no body and no injury. It frames the fall as an accident, with no hint of a jump.

---

## 4. Look and realism checklist (all of these are required)

**World:** night, cold northern sea, overcast with the moon breaking through, light rain, low mist. Far off: faint snowy coastline silhouettes under moonlight. Palette: cold teal/blue moonlight against warm sodium/tungsten ship lights, plus the orange of the smoke and the ring.

**Ocean:** the hero, so spend effort here.
- **Waves:** a sum of 32–64 Gerstner waves with a JONSWAP-like spectrum and directional spread, swell from one direction plus wind chop.
- **Shared wave function:** generate the GLSL from ONE JS definition, so the JS sampling that floats the camera, ring and smoke matches the shader exactly.
- **Grid:** camera-centred (radial or projected), dense near the lens and sparse far away, with no visible tiling or LOD seams.
- **Detail:** 2–3 scrolling normal-map layers, procedural micro-ripples and rain ripple rings.
- **Shading:** Schlick Fresnel (n = 1.33), a sky/env reflection, and long glittering reflections of the ship lights (planar reflection at half resolution with wave distortion, or a lot of specular lights). Absorption colour by depth, subsurface glow on thin backlit crests.
- **Foam:** from wave folding (the Jacobian or steepness), plus a churning wake/foam texture behind the ship and along the hull, and spray particles where crests break near the camera.

**Waterline lens:**
- When the camera is near the surface, split the frame along the true local waterline. Above it is the above-water render; below it the underwater render, with a meniscus line, refraction wobble and drops running down the lens (screen-space shader).
- The camera bobs with the swell (sampled height, pitch and roll) through a spring-damper, and sometimes dips under for a moment.

**Underwater:**
- Exponential absorption fog: red disappears first, then green.
- Snell's window: you see the bright surface only within a cone, with total internal reflection outside it.
- God rays from the ship lights, instanced bubbles that wobble and rise, drifting particles, and the hull's dark mass sliding over you. Keep the propeller far away and abstract; never show harm.

**Ship:** fictional. Invent a name and check it isn't a real ship or cruise line. Roughly 300 m long and 16–18 decks.
- **Hull:** dark navy, curved, with a flare at the bow, a white superstructure and a funnel with a faint smoke trail.
- **Lights:** thousands of instanced balcony doors and windows, with random warm colour temperatures and some dark. Glass balcony railings, deck lights, coloured lights from a party on the top deck, red/green navigation lights, and a bridge with bridge wings.
- **Lifeboats:** a row of orange ones in davits.
- **Materials:** PBR with an env map; wet, specular steel near the camera.
- **Light on the water:** the ship should throw light onto the water (projected glow plus the reflections above).

**Atmosphere:**
- **Rain:** instanced streaks whose length follows camera velocity, splashes on the water, and drops that land on the lens.
- **Air:** volumetric-looking mist (layered fog cards or height fog) and a searchlight beam that is visible in the rain.
- **Smoke:** an orange smoke plume as soft lit particles (soft-particle depth fade), lit by the blinking marker light.

**Camera and motion:**
- Every move is eased or spring-damped; nothing snaps.
- **Head motion:** handheld breathing, and faster breathing during cold shock.
- **The fall:** a real tumble (angular velocity with damping), with the hull windows smeared by motion blur.
- **Ring:** reaching it and grabbing it feel physical.

**Post:**
- Tone mapping: AgX, or ACES if AgX isn't available.
- HDR bloom tuned for the point lights, and anamorphic streaks on the brightest ones.
- Subtle chromatic aberration at the frame edges, vignette, fine film grain and dither (to kill banding in the dark gradients).
- Depth of field for the shots that look at distant lights.
- Anti-aliasing: MSAA ×4 or SMAA. On a GPU, also supersample ×1.5.

**Motion blur:** accumulate K sub-frames per output frame (shutter 180°) into a float target. K = 4–8 on a GPU, K = 2 on a CPU.

---

## 5. Shot list (timed to the words in `audio/words.json`, never to guessed seconds)

| # | Line | Picture |
|---|---|---|
| S1 | 1 hook | **Frame 0:** POV leaning over a wet steel handrail (glass panel below) on a balcony deck, looking straight down the lit hull at black water foaming ~20 m below and rushing past. Rain is falling past the lens and your hands are on the rail. The question is spoken over this. On "night?" a foot slips and you tip over the rail |
| S2 | 2 | The fall: about 2 s of tumble, with lit windows streaking up the hull under motion blur. Impact lands on "hits you": a white flash of bubbles, a hard audio hit, and everything goes muffled |
| S3 | 3 | Underwater: bubbles clear, and the bright lit surface shows through Snell's window while the hull's dark mass passes overhead. Muffled engine roar. The "Don't. Not yet." beat holds the breath |
| S4 | 4 | You break the surface on a half-wet lens. The hull wall slides past ~10 m away, balconies glowing. The stern passes, the wake churns and lifts you, then the ship pulls away fast |
| S5 | 5 | Telephoto from the water: the top-deck party lights, faint music under the rain. Shallow depth of field |
| S6 | 6 | Cold shock: fast breathing, waves slapping the lens, camera unsteady. On "Float" you roll onto your back: rain falling straight into the lens, clouds, the glow of the moon. Breathing slows |
| S7 | 7 | Low between swells: the ship is a cluster of lights on the horizon that disappears behind each swell |
| S8 | 8 | **Reverse shot from high up** (bridge-wing height, from far away): a huge dark sea, and a tiny head barely visible between the waves. Slow push-in. This is the "you're just a head" beat |
| S9 | 9 | Back at water level: a white light blinks on a crest about 30 m away, and orange smoke rises, lit by it and drifting with the wind |
| S10 | 10 | Push toward it through the swells (spring-damped). The lifebuoy and marker come into view: orange-red with white reflective tape, a grab line, water sheeting off it |
| S11 | 11 | Hands reach out and grab the ring. "Arms through": the view settles inside the ring. "Knees up": a glimpse of tucked knees below. Then stillness, quiet water and slow breathing |
| S12 | 12 | Far away, the ship's lights rotate as it turns, and a searchlight beam sweeps through the rain |
| S13 | 13 | The beam passes near you. Pull up slowly to a high wide shot of the smoke and the small light in a huge sea. Sober, with no music hit |
| S14 | 14 | Cut to the railing from a passenger's POV: an arm points down at a small blinking light and smoke far below |
| S15 | 15 | Ease back to the exact frame-0 pose at the railing, looking down the hull. The last frame equals frame 0 |

Don't hold a static shot for more than ~3 s. Use slow drift, bob or a push.

**Transitions:** these come from the world itself, not graphic wipes:
- the impact whiteout
- going under and coming up through the waterline
- a wave crest passing across the lens
- a rain burst on the lens
- the searchlight passing through the frame

**Subtitles** (the only overlay):
- Rubik Bold, about 46 px, sentence case, white with a soft dark shadow (no box), 1–3 words per chunk, swapped 2 frames early.
- Key words in warm amber `#FFB347`: forty-five, gasp, six hundred, cold, float, ten minutes, head, light, smoke, ring, one in five, shout, pointing.
- Position x = 540, y ≈ 64 % of the height. Keep out of the safe zones: top 10 %, bottom 22 %, right 14 %.
- With `CAPTIONS=0` there is no overlay at all.

---

## 6. Sound (all generated in code, nothing paid; reuse/extend `pipeline/style2/sfx2.py` and `music.py` where it helps)

**Above water:**
- ocean wash and lapping, matched to the swell under the camera
- rain on the water, wind, and a rain patter on the lens
- the ship's low engine drone with a Doppler shift as it passes, then fading
- faint party music: procedural, low-passed, far away

**Moments:**
- impact: a heavy splash plus a low thump
- underwater: everything low-passed (~400 Hz), with a muffled roar and bubble sounds
- surfacing: a sharp splash and air
- cold shock: fast breaths and gasps (shaped filtered noise; `sfx2.py` has a `pant` you can adapt), then slower breaths
- marker: a soft LED tick is optional; the smoke hisses
- the ring: a hollow knock when you grab it
- searchlight: a hum
- a heartbeat that is barely audible, rising during the cold and settling on the ring

**Music:** a new dark ambient generator (an evolving pad plus a sub swell), about 12 dB under the voice. It rises at the light and smoke and resolves softly when the ship turns. It never fights the voice.

**Mix:**
- The voice stays clean and dry (it is narration, not inside the world). Duck the beds under it.
- Stereo, at −15 LUFS integrated and TP ≤ −1.5 dBTP, using a two-pass loudnorm. Measure the final encoded file.
- The end of the audio must flow into the start (crossfade the beds), so the loop doesn't click.

---

## 7. Render pipeline (deterministic, resumable)

- **Deterministic time:** the page exposes `window.renderFrame(n)`, which sets t = n/60 and renders.
  - All motion is a pure function of t with seeded randomness.
  - No `Date.now`, `Math.random` or `requestAnimationFrame` drives the picture.
  - Particles are analytic in t, or integrated from 0 with a fixed dt.
- **Capture:** Playwright steps the frames. Each frame is read with `canvas.toDataURL('image/jpeg', 0.95)` and piped to ffmpeg (`-f image2pipe -framerate 60 -c:v mjpeg -i -`).
- **Chunks:** render in chunks of ~300 frames, each to its own mp4 with identical settings. Use a temp name ending in `.mp4` and rename it when ffmpeg exits 0. On a resume, skip finished chunks. Join with the concat demuxer and `-c copy`, then add the audio with `-c:v copy`.
- **Encode:** `-c:v libx264 -profile:v high -pix_fmt yuv420p -preset medium -crf 18 -r 60`. Keep the final file under 95 MB (GitHub limit 100 MB); raise the CRF by 1–2 if needed.
- **Speed check BEFORE the full render:** time 2 s (120 frames) at the final settings, extrapolate, and write the estimate in PLAN.md. If a CPU-only full render would take more than ~2.5 h, lower the cost and keep 60 fps, in this order: K sub-frames → reflection resolution → ocean grid density → rain count → shadows.
- **Draft first:** render a fast draft (540×960, 30 fps, K = 1) and look at it before the final.

---

## 8. Checks before delivering (look at the pictures yourself)

1. A contact sheet of ~24 frames across the video, plus full-size stills at the busiest moments: the fall, the waterline split, the ring grab, the searchlight. Look for:
   - z-fighting, LOD pops, tiling or seams in the water, or banding in the night sky
   - a broken waterline split
   - captions over the important detail
   - anything that looks like clay or low-poly
2. Strips of the first 3 s and of every cut (10 frames each).
3. `ffprobe`: r_frame_rate = 60/1, constant, and nb_frames ≈ duration × 60.
4. Loop: compare frame 0 with the last frame (mean absolute difference under ~5).
5. Loudness of the encoded file: −15 LUFS ±0.5, TP ≤ −1.5.
6. The hook question audibly rises.
7. Watch for flicker or shimmer on the specular highlights of the water. If you see it, raise the anti-aliasing or the sub-frames.

Fix and re-render only the affected chunks.

---

## 9. Deliver

- Save `pipeline/sim/clips/<YYYY-MM-DD>_shipfall/shipfall.mp4` and `cover.jpg` (frame 0), plus `shipfall_clean.mp4` (CAPTIONS=0) if the time budget allows. Commit and push sources plus the clip folder. Use the co-author trailer the repo already uses.
- **Do NOT upload anywhere** (no Windsor, no YouTube or TikTok). Tudor uploads himself.
- Reply in Romanian, short, with this block:
  - **Title:** What If You Fell Off a Cruise Ship at Night?
  - **Description:** You'd have about 10 minutes. Here's how to spend them. 🌊 Dramatization.
  - **Tags:** #shorts #whatif #cruise #survival #ocean #science
  - **Slot:** the next free Mind Scope slot (17:00 or 22:00 Romanian time, max 2 clips/day). The last planned clip is Wed 23 Dec 22:00, so suggest Thu 24 Dec 17:00 unless told otherwise.
  - **Score 0–100** with 2–3 reasons (hook, frame 0 readable without sound, loop, realism).
  - Duration, LUFS, the render time it took, and anything you had to simplify.
