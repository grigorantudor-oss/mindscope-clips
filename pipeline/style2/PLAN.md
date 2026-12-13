# Style 2.0 production log (durable: this folder lives in the clips repo)

Rebuild after a reset: follow ../SETUP.md, then `ln -sfn /home/claude/mindscope-clips/pipeline/style2 /home/claude/style2`.
Make a clip: script.json -> build_voice -> align_lines -> intonate.py 9 -> scene.js + spec.py -> `python3 build2.py <dir> --look` + snapshots -> `python3 build2.py <dir>` -> `npx hyperframes render`.
Tudor uploads the files himself (Windsor free plan = 1 upload/day). Send each mp4 in chat with title, description, tags, slot and score.

| Clip | World / music | Slot (RO) | Status |
|---|---|---|---|
| CPR ribs | living room / lofi 110 | Mon 14, 17:00 | sent (clips/2026-12-14_cpr.mp4) |
| Too much water | marathon / marimba 120 | Mon 14, 22:00 | sent (clips/2026-12-14_water.mp4) |
| 3 kidneys | operating room / pizzicato 100 | Tue 15, 17:00 | sent (clips/2026-12-15_kidney.mp4) |
| Held-in sneeze | night library / jazz 88 | Tue 15, 22:00 | sent (clips/2026-12-15_sneeze.mp4) |
| Stop eating 3 days | kitchen, day/night window / music-box waltz 84, clock-sweep wipes | Wed 16, 17:00 | sent (clips/2026-12-16_fast.mp4) |
| Throat swells shut | retro diner / boogie 128, neon flicker | Thu 17, 17:00 | sent (clips/2026-12-17_allergy.mp4) |
| Fall through ice | frozen lake / frost pad + glass bells 72, frost bursts | Thu 17, 22:00 | sent (clips/2026-12-17_ice.mp4) |
| Next: cataract, hold breath, eat too much, crack neck, heart stops | each a new world | Fri 18 - Sun 20 | todo |
| (old line) throat swells shut, icy water, cataract, hold breath, eat too much, crack neck, heart stops | each a new world | Wed 16 - Sun 20 | todo |

Lessons:
- The vertical frame is only 0.56x as wide as it is tall: a head needs ~3 m camera distance at fov 30. Check with snapshots first.
- Keys that hold a value need an explicit hold key before the next change ([t, v, 'l']), or they ramp.
- Anything random in textures must use hash(), not Math.random() (render workers would flicker).
