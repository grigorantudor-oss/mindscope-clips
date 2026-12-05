# What Happens to Your Body When You Don't Sleep, Hour by Hour — script draft v1

N = narrator, P = "YOU". Target ~8 min (~1150 words). Facts: FACTS.md.

## S0 Cold open
N: Right now, while you're awake, a chemical is slowly building up in your brain.
N: Every hour you stay awake, there's more of it. And sleep is the only thing that really clears it.
N: Skip one night, and your brain starts to act a little drunk.
N: Skip two, and the world can start to look strange.
P: Strange how?
N: By the third night, many people see things that aren't there.
N: This is what happens to your body when you don't sleep. Hour by hour.

## S1 Hour 0–16
N: Hour zero. You wake up. Your brain is fresh.
N: But every thought, every move, burns energy inside your brain cells.
N: One by-product of that is a molecule called adenosine. It builds up in the spaces between your neurons.
N: The more adenosine, the stronger the pressure to sleep.
P: So that's why I get tired at night?
N: Partly. A second system pushes back. Your body clock. During the day, it sends an alerting signal that keeps you going.
N: Hour sixteen. Late evening. The clock signal fades, and the pressure wins. Normally, this is where you'd fall asleep.
N: And coffee? Caffeine doesn't remove adenosine. It blocks the receptors, so your brain can't feel it. The adenosine is still there, waiting.

## S2 Hour 17–19
N: Hour seventeen. You decide to stay up.
N: In one study, after seventeen to nineteen hours awake, people did as badly on some tests as someone with a blood alcohol level of zero point zero five percent.
N: For the people in that study, that was between ten thirty at night and one in the morning.
N: Your reaction time slows. Your attention drifts.
P: I feel fine, though.
N: That's the problem. In fatigue-related car crashes, more than half of the drivers reported no warning signs before they fell asleep.

## S3 Hour 24
N: Hour twenty-four. A full day without sleep.
N: The middle of the night is the hardest part. Your body clock is at its lowest point, and the adenosine keeps piling up.
N: Your brain starts switching off for a few seconds at a time. Microsleeps.
N: Drivers who had slept less than four hours in the previous day had about eleven times the crash rate of drivers who slept seven hours or more.
N: And with longer time awake, performance in that alcohol study sank to the level of zero point one percent. Above the legal driving limit almost everywhere.
P: And my brain?
N: In a brain scanner, the amygdala, your emotional alarm, reacted about sixty percent more strongly to upsetting images after a night without sleep.
N: The prefrontal cortex, the part that normally calms it down, was less connected to it.
N: That's why small things can feel huge when you haven't slept.
N: Memory takes a hit too. People who skipped a night were about forty percent worse at forming new memories. The hippocampus, your brain's memory inbox, was less active.

## S4 The cleaning crew
N: And there's something you can't feel at all.
N: During sleep, your brain seems to wash itself. In mice, the space between brain cells grew by about sixty percent during sleep, and fluid flushed out waste, including a protein called beta-amyloid.
N: Beta-amyloid is the protein that clumps together in Alzheimer's disease.
N: In a small human study, one night without sleep raised beta-amyloid in two brain regions by about five percent.
P: Wait, so one all-nighter gives me Alzheimer's?
N: No. That study didn't show that. But it does suggest that sleep helps your brain take out the trash.

## S5 Hour 30–36
N: Hour thirty. Morning comes. And something weird happens. You feel a little better.
N: It's called a second wind. Your body clock sends its morning alerting signal right on schedule, even though you never slept.
N: But it's a loan, not a refund. The adenosine is still there.
N: Your appetite changes too. When young men slept just four hours a night, for two nights, the hunger hormone ghrelin rose about twenty-eight percent, and leptin, the fullness hormone, fell about eighteen percent.
N: They felt about a quarter hungrier, especially for sweets, salty snacks and bread.
N: Hour thirty-six. The second wind fades.

## S6 Hour 48
N: Hour forty-eight. Two nights without sleep.
N: Microsleeps come more often, and you can't stop them.
N: The world starts to look off. Within twenty-four to forty-eight hours, people in studies reported distorted vision, anxiety, irritability, and losing track of time.
N: Things can seem to change shape, or size.
P: That sounds scary.
N: It gets stranger.

## S7 Hour 72 and beyond
N: Hour seventy-two. Three nights.
N: After about forty-eight hours, some people in these studies had full hallucinations. After seventy-two hours, some developed delusions.
N: By the third day, hallucinations were reported in sight, sound, and touch. Researchers compared it to acute psychosis.
N: Today, keeping people awake for more than forty-eight hours is considered unethical. So most of what we know comes from older experiments.
N: The most famous one started in December nineteen sixty-three. A seventeen-year-old named Randy Gardner stayed awake for two hundred sixty-four hours. Eleven days.
N: From around the third day, he felt nauseous and had trouble remembering things.
N: When it was over, he slept for almost fifteen hours.
N: In nineteen ninety-seven, Guinness World Records stopped accepting attempts at this record, for safety reasons.

## S8 Recovery + end
P: So what happens when I finally sleep?
N: Your brain catches up, with sleep that's longer and deeper than usual. You don't have to pay back every lost hour.
N: In those studies, normal sleep made the hallucinations go away for many people, though not all.
N: So tonight, when that pressure builds, let it win.
N: If you want to see what surgeons do inside your head, this one's next.
N: Thanks for watching Mind Scope.

## Visual plan (engine: new sleep3d.js or extend neuro3d)
- HUD: big "HOUR 00" counter top-left + a sleep-pressure bar (adenosine) + body-clock wave (circadian) graph; day/night sky tint.
- Brain: adenosine = gold particles filling the extracellular space (density ∝ hours); receptors with caffeine blockers (S1).
- Amygdala red glow + weakening prefrontal link (S3); hippocampus "inbox" with slots failing (S3).
- Glymphatic: blue fluid streams between cells widening (S4); amyloid red specks; +5% in hippocampus/thalamus.
- Body: mannequin with stomach (ghrelin up arrow) and fat (leptin down) (S5).
- Microsleep: whole-screen blink-to-black flashes (S3/S6); hallucinations: wobble/warp filter on the 3D canvas, shapes morphing (S6/S7).
- Car crash risk bar chart 11.5× (S3); BAC gauge 0.05 → 0.10 (S2/S3).
- Randy Gardner: 11-day calendar strip (no photos of the person).
