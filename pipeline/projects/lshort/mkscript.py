# Write script.json for a Short. Usage: python3 mkscript.py (edit SCRIPTS below)
import json, os
V = {"N": {"mix": {"am_michael": 0.55, "am_fenrir": 0.45}, "speed": 1.08}, "P": {"mix": {"af_heart": 1.0}, "speed": 1.05, "gain": 0.95}}
HEART = "All four heart procedures, in 3D, are linked right below."
BRAIN = "The full surgery, in 3D, is linked right below."
S = {
 'coil': ["N|To fix a bulge in an artery in your brain, doctors can go in through your leg.", "P|Through my leg?",
   "N|An aneurysm is a weak spot in an artery wall. Blood pushes on it, and it bulges out like a tiny balloon.",
   "N|If it bursts, it can cause life-threatening bleeding.", "N|So a thin tube goes into an artery in your groin.",
   "N|Guided by live X-ray, it's threaded all the way up, into the arteries of the brain.",
   "N|Then the doctor pushes out a coil. Soft platinum, shaped like a spring.", "N|It curls up inside the balloon. Then another. And another.",
   "N|Blood hits the tangle of metal, slows down, and clots. The balloon is sealed from the inside.", "P|And no cut in my skull?",
   "N|None. Many patients go home after about a day.", "N|" + BRAIN, "P|Wait, how do they reach my brain from my leg?"],
 'dbs': ["N|Some people have a battery under their skin, wired deep into their brain.", "P|Why would anyone need that?",
   "N|Parkinson's disease can cause shaking, stiffness, and slow movement.", "N|Deep in the brain, the movement circuits fire in a disorganized way.",
   "N|So surgeons place thin wires, called electrodes, into small targets deep inside.",
   "N|The wires run under the scalp, down the neck, to a battery near the collarbone.",
   "N|It works a lot like a pacemaker. Steady pulses override the faulty signals.", "P|So it cures it?",
   "N|No. But it can ease tremor and stiffness.", "N|In one large trial, people gained almost five extra hours a day of good symptom control.",
   "N|" + BRAIN, "P|Wait, why is there a battery wired to my brain?"],
 'hstop': ["N|To fix your heart, surgeons sometimes stop it completely.", "P|On purpose?",
   "N|In bypass surgery, they build detours around blocked heart arteries.", "N|First, they cut down the middle of your breastbone, and spread it open.",
   "N|Since before you were born, your heart has never stopped. Now, they stop it.",
   "N|A special solution, often cooled, flows into the heart, and it goes still.", "P|Then what keeps me alive?",
   "N|A machine. It adds oxygen to your blood, and pumps it through your body.",
   "N|The surgeon sews a vein from your leg past the blockage. Blood now flows around it.", "N|When the detours are done, the heart is restarted.",
   "N|" + HEART, "P|Wait, they really stop my heart?"],
 'hrace': ["N|To give you a new heart valve, doctors can make your heart race at two hundred beats a minute.", "P|Why would they do that?",
   "N|In some older people, the aortic valve gets stiff with calcium. It barely opens.",
   "N|A new valve, made of animal tissue on a metal frame, is crimped tight onto a balloon.",
   "N|It travels up an artery from your groin, all the way to your heart.", "N|Then comes the strange part.",
   "N|At two hundred beats a minute, the heart barely pumps. Blood flow almost stops, for a few seconds.",
   "N|That's when the balloon inflates. The new valve opens inside the old one.", "N|The pacing stops, and the new valve starts working immediately.",
   "P|And I'm awake for this?", "N|Often, only sedated. In one study, eighty percent of patients went home the next day.",
   "N|" + HEART, "P|Wait, they make my heart race on purpose?"],
 'hwrist': ["N|During a heart attack, doctors can open the blocked artery through a tiny hole in your wrist.", "P|Through my wrist?",
   "N|A fatty plaque cracks, a clot forms, and a heart artery closes. Every minute, more muscle is at risk.",
   "N|So a thin tube slides up your arm, past your shoulder, and into your heart's arteries.",
   "N|A wire, about as thin as a guitar string, slips through the blockage.",
   "N|A tiny balloon inflates, and squeezes the plaque against the wall. Blood rushes back in.",
   "N|Then a stent. A tiny tube of metal mesh that stays behind, holding the artery open.", "P|But why the wrist?",
   "N|The wrist artery sits close to the skin, so bleeding is easy to control.", "N|Today, guidelines recommend it as the default route.",
   "N|" + HEART, "P|Wait, they reach my heart through my wrist?"],
 'hafib': ["N|To fix a chaotic heartbeat, doctors put scars inside your heart. On purpose.", "P|Scars? Why?",
   "N|In atrial fibrillation, the upper chambers stop beating properly. They quiver.",
   "N|In one landmark study, ninety-four percent of the triggers came from the same place.",
   "N|The veins that bring blood back from your lungs.", "N|So a catheter goes up a vein in your leg, all the way into your heart.",
   "N|Around each of those veins, doctors create a ring of scar tissue. Point by point.",
   "N|Scar doesn't carry electricity. So the bad signals get trapped inside the ring.", "P|And they burn it?",
   "N|For years, with heat or extreme cold. The newest method uses short bursts of electricity instead.",
   "N|" + HEART, "P|Wait, they put scars in my heart?"],
}
for k, ls in S.items():
    os.makedirs(f'/home/claude/mindscope/lshort/{k}', exist_ok=True)
    lines = []
    for i, s in enumerate(ls):
        who, t = s.split('|', 1)
        p = 0.1 if i == len(ls) - 1 else 0.3 if i == len(ls) - 2 else (0.2 if who == 'P' else 0.22)
        lines.append(dict(who=who, text=t, pause=p))
    json.dump(dict(voices=V, lines=lines), open(f'/home/claude/mindscope/lshort/{k}/script.json', 'w'), indent=1)
    print(k, len(lines), sum(len(l['text'].split()) for l in lines), 'words')
