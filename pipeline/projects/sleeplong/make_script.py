import json
S = {
'S0': [
 ('N', "Right now, while you're awake, a chemical is slowly building up in your brain."),
 ('N', "Every hour you stay awake, there's more of it. And sleep is the only thing that really clears it."),
 ('N', "Skip one night, and your brain starts to act a little drunk."),
 ('N', "Skip two, and the world can start to look strange."),
 ('P', "Strange how?"),
 ('N', "By the third night, many people see things that aren't there."),
 ('N', "This is what happens to your body when you don't sleep. Hour by hour."),
],
'S1': [
 ('N', "Hour zero. You wake up. Your brain is fresh."),
 ('N', "But every thought, every move, burns energy inside your brain cells."),
 ('N', "One by-product of that is a molecule called adenosine. It builds up in the spaces between your neurons."),
 ('N', "The more adenosine, the stronger the pressure to sleep."),
 ('P', "So that's why I get tired at night?"),
 ('N', "Partly. A second system pushes back. Your body clock. During the day, it sends an alerting signal that keeps you going."),
 ('N', "Hour sixteen. Late evening. The clock signal fades, and the pressure wins. Normally, this is where you'd fall asleep."),
 ('N', "And coffee? Caffeine doesn't remove adenosine. It blocks the receptors, so your brain can't feel it. The adenosine is still there, waiting."),
 ('N', "And caffeine lingers. For most people, half of it is still in the body four to six hours later."),
],
'S2': [
 ('N', "Hour seventeen. You decide to stay up."),
 ('N', "In one study, after seventeen to nineteen hours awake, people did as badly on some tests as someone with a blood alcohol level of zero point zero five percent."),
 ('N', "For the people in that study, that was between ten thirty at night and one in the morning."),
 ('N', "Your reaction time slows. Your attention drifts."),
 ('P', "I feel fine, though."),
 ('N', "That's the problem. In crashes caused by tired drivers, more than half of them reported no warning signs before they fell asleep."),
],
'S3': [
 ('N', "Hour twenty-four. A full day without sleep."),
 ('N', "The middle of the night was the hardest part. Your body clock hit its lowest point, while the adenosine kept piling up."),
 ('N', "Your brain starts switching off for a few seconds at a time. Microsleeps. Your eyes can even stay open while it happens."),
 ('N', "Drivers who had slept less than four hours in the past twenty-four had about eleven times the crash rate of drivers who slept seven hours or more."),
 ('N', "And with more time awake, performance in that alcohol study sank to the level of zero point one percent. Above the legal driving limit almost everywhere."),
 ('P', "And my brain?"),
 ('N', "In a brain scanner, the amygdala, your emotional alarm, reacted about sixty percent more strongly to upsetting images after a night without sleep."),
 ('N', "The prefrontal cortex, the part that normally calms it down, was less connected to it."),
 ('N', "That's why small things can feel huge when you haven't slept."),
 ('N', "Memory takes a hit too. People who skipped a night were about forty percent worse at forming new memories. The hippocampus, your brain's memory inbox, was less active."),
],
'S4': [
 ('N', "And there's something you can't feel at all."),
 ('N', "During sleep, your brain seems to wash itself. In mice, the space between brain cells grew by about sixty percent during sleep, and fluid flushed out waste, including a protein called beta-amyloid."),
 ('N', "Beta-amyloid is the protein that clumps together in Alzheimer's disease."),
 ('N', "In a small human study, one night without sleep raised beta-amyloid in two brain regions by about five percent."),
 ('P', "Wait, so one all-nighter gives me Alzheimer's?"),
 ('N', "No. That study didn't show that. But it does suggest that sleep helps your brain take out the trash."),
],
'S5': [
 ('N', "Hour twenty-six. Morning comes. And something weird happens. You feel a little better."),
 ('N', "It's called a second wind. Your body clock sends its morning alerting signal right on schedule, even though you never slept."),
 ('N', "But it's a loan, not a refund. The adenosine is still there."),
 ('N', "Your appetite changes too. When young men slept just four hours a night for two nights, instead of ten, the hunger hormone ghrelin rose about twenty-eight percent, and leptin, the fullness hormone, fell about eighteen percent."),
 ('N', "They felt about a quarter hungrier, especially for sweets, salty snacks and starchy food."),
 ('N', "Your immune system takes a hit too. In one study, people who slept four hours a night for six days made less than half the usual antibodies to a flu vaccine."),
 ('N', "Hour thirty-six. The second wind fades."),
],
'S6': [
 ('N', "Hour forty-eight. Two nights without sleep."),
 ('N', "Microsleeps come more often, and you can't stop them."),
 ('N', "The world starts to look off. Within twenty-four to forty-eight hours, people in studies reported distorted vision, anxiety, irritability, and losing track of time."),
 ('N', "Things can seem to change shape, or size."),
 ('P', "That sounds scary."),
 ('N', "It gets stranger."),
],
'S7': [
 ('N', "Hour seventy-two. Three nights."),
 ('N', "After about forty-eight hours, some people in these studies had complex hallucinations. After seventy-two hours, some developed delusions."),
 ('N', "By the third day, hallucinations were reported in sight, sound, and touch. Researchers compared it to acute psychosis."),
 ('N', "Today, keeping people awake for more than forty-eight hours in a study is considered unethical. So most of what we know comes from older experiments."),
 ('N', "The most famous one started in December nineteen sixty-three. A seventeen-year-old named Randy Gardner stayed awake for two hundred sixty-four hours. Eleven days."),
 ('N', "From around the third day, he felt nauseous and had trouble remembering things."),
 ('N', "When it was over, he slept for almost fifteen hours."),
 ('N', "In nineteen ninety-seven, Guinness World Records stopped accepting attempts at this record, for safety reasons. Please don't try it."),
],
'S8': [
 ('P', "So what happens when I finally sleep?"),
 ('N', "Your brain catches up, with sleep that's longer and deeper than usual. You don't have to pay back every lost hour."),
 ('N', "In those studies, normal sleep made the hallucinations go away for many people, though not for all."),
 ('N', "So tonight, when that pressure builds, let it win."),
 ('N', "If you want to see what surgeons do inside your head, this one's next."),
 ('N', "Thanks for watching Mind Scope."),
]}
voices = {"N": {"mix": {"am_michael": 0.55, "am_fenrir": 0.45}, "speed": 1.0}, "P": {"mix": {"af_heart": 1.0}, "speed": 1.02, "gain": 0.95}}
lines = []; order = list(S)
for si, s in enumerate(order):
    for li, (w, t) in enumerate(S[s]):
        last = li == len(S[s]) - 1
        pause = (1.2 if si == len(order) - 1 else 2.6) if last else (0.42 if w == 'N' else 0.32)
        lines.append(dict(who=w, text=t, pause=pause, seg=s))
json.dump(dict(voices=voices, lines=lines), open('script.json', 'w'), indent=1, ensure_ascii=False)
wc = sum(len(l['text'].split()) for l in lines); print(len(lines), 'lines', wc, 'words', {s: sum(len(t.split()) for _, t in S[s]) for s in S})
