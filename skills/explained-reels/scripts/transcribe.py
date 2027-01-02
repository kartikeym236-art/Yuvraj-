# usage: python3 transcribe.py vo16.f32 words.json   (16 kHz mono float32 input)
import json,sys
import numpy as np
from faster_whisper import WhisperModel
m=WhisperModel("small.en",device="cpu",compute_type="int8")
segs,_=m.transcribe(np.fromfile(sys.argv[1],dtype=np.float32),word_timestamps=True)
out=[]
for s in segs:
    for w in s.words: out.append([round(w.start,2),round(w.end,2),w.word.strip()])
json.dump(out,open(sys.argv[2],"w"))
