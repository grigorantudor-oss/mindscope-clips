# Forced alignment with pocketsphinx (bundled en-us model). Prints JSON word list.
import sys, json, subprocess, re
from pocketsphinx import Decoder
wav, text = sys.argv[1], sys.argv[2]
raw = subprocess.run(["ffmpeg","-v","error","-i",wav,"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout
norm = re.sub(r"[^a-z' ]", " ", text.lower().replace("-", " "))
words = norm.split()
d = Decoder(samprate=16000, bestpath=False, loglevel="FATAL")
extra = {"refilling": "R IY F IH L IH NG", "rainier": "R EY N IY ER", "sleepier": "S L IY P IY ER", "jupiters": "JH UW P IH T ER Z", "spaghettification": "S P AH G EH T AH F AH K EY SH AH N", "ghrelin": "G R EH L IH N", "craniectomy": "K R EY N IY EH K T AH M IY", "cranioplasty": "K R EY N IY OW P L AE S T IY", "glioma": "G L IY OW M AH", "neuropsychologist": "N UH R OW S AY K AA L AH JH IH S T", "decompressive": "D IY K AH M P R EH S IH V", "collarbone": "K AA L ER B OW N", "parkinson's": "P AA R K IH N S AH N Z", "electrodes": "IH L EH K T R OW D Z", "detachable": "D IH T AE CH AH B AH L", "ig": "IH G", "nobel": "N OW B EH L", "eardrum": "IH R D R AH M", "eardrums": "IH R D R AH M Z", "yep": "Y EH P", "knuckle": "N AH K AH L", "knuckles": "N AH K AH L Z", "lichtenberg": "L IH K T AH N B ER G", "flashover": "F L AE SH OW V ER", "cpr": "S IY P IY AA R", "e2": "IY T UW", "prostaglandin": "P R AA S T AH G L AE N D IH N", "colloid": "K AA L OY D", "papilledema": "P AE P AH L AH D IY M AH", "endoscope": "EH N D AH S K OW P", "mri": "EH M AA R AY", "ballooned": "B AH L UW N D", "frilly": "F R IH L IY", "painkillers": "P EY N K IH L ER Z", "scope": "S K OW P", "daniel's": "D AE N Y AH L Z", "gaba": "G AE B AH", "n": "EH N", "m": "EH M", "d": "D IY", "a": "EY", "elastin": "IH L AE S T IH N", "stretchier": "S T R EH CH IY ER", "microsleeps": "M AY K R OW S L IY P S", "napping": "N AE P IH NG", "numbs": "N AH M Z", "handoff": "HH AE N D AO F", "melanoma": "M EH L AH N OW M AH", "dermatologist": "D ER M AH T AA L AH JH IH S T", "sa": "EH S EY", "x-ray": "EH K S R EY", "pee": "P IY", "stent": "S T EH N T", "unblock": "AH N B L AA K", "deflates": "D IH F L EY T S", "inflates": "IH N F L EY T S", "quivers": "K W IH V ER Z", "resets": "R IY S EH T S", "defibrillator": "D IY F IH B R AH L EY T ER", "fibrillation": "F IH B R AH L EY SH AH N", "ventricular": "V EH N T R IH K Y AH L ER", "cpr": "S IY P IY AA R", "flatline": "F L AE T L AY N", "pacemaker": "P EY S M EY K ER", "heartbeat": "HH AA R T B IY T", "acl": "EY S IY EH L", "acl's": "EY S IY EH L Z", "kneecap": "N IY K AE P", "hamstring": "HH AE M S T R IH NG", "ligament": "L IH G AH M AH N T", "cribier": "K R IY B IY EY", "rouen": "R UW AA N", "bordeaux": "B AO R D OW", "angioplasty": "AE N JH IY OW P L AE S T IY", "zurich": "Z UH R IH K", "stents": "S T EH N T S", "fib": "F IH B", "esophagus": "IH S AA F AH G AH S", "ablation": "AH B L EY SH AH N", "aortic": "EY AO R T IH K", "aorta": "EY AO R T AH", "coronary": "K AO R AH N EH R IY", "sedation": "S AH D EY SH AH N", "anesthesia": "AE N AH S TH IY ZH AH", "breastbone": "B R EH S T B OW N", "catheter": "K AE TH AH T ER", "crimped": "K R IH M P T", "leaflets": "L IY F L AH T S", "rewiring": "R IY W AY R IH NG", "x": "EH K S", "alain": "AE L AE N", "one's": "W AH N Z", "pulmonary": "P UH L M AH N EH R IY", "atrial": "EY T R IY AH L", "anesthesia's": "AE N AH S TH IY ZH AH Z", "pulsed": "P AH L S T", "cardiologist": "K AA R D IY AA L AH JH IH S T", "plaque": "P L AE K", "downstream": "D AW N S T R IY M", "sews": "S OW Z", "sewn": "S OW N", "gliomas": "G L IY OW M AH Z", "mealtimes": "M IY L T AY M Z", "ketones": "K IY T OW N Z"}
for w, p in extra.items():
    if d.lookup_word(w) is None: d.add_word(w, p, True)
missing = [w for w in set(words) if d.lookup_word(w) is None]
if missing: print("MISSING", missing, file=sys.stderr)
d.set_align_text(" ".join(words))
d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
out = []
for seg in d.seg():
    w = re.sub(r"\(\d+\)$", "", seg.word)
    out.append({"w": w, "start": seg.start_frame/100, "end": (seg.end_frame+1)/100})
out = [o for o in out if o["w"] not in ("<sil>", "<s>", "</s>", "[NOISE]")]
print(json.dumps(out))
