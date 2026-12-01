import json
import wave

import numpy as np
from faster_whisper import WhisperModel

with wave.open("video/narration/narration.wav", "rb") as w:
    assert w.getnchannels() == 1 and w.getsampwidth() == 2
    frames = w.readframes(w.getnframes())
    audio = np.frombuffer(frames, dtype=np.int16).astype(np.float32) / 32768.0

model = WhisperModel("base.en", device="cpu", compute_type="int8")
segments, info = model.transcribe(
    audio,
    language="en",
    vad_filter=True,
    word_timestamps=True,
)

segments = list(segments)
words = []
segments_out = []
for seg in segments:
    segments_out.append({"start": round(seg.start, 3), "end": round(seg.end, 3), "text": seg.text.strip()})
    for wd in (seg.words or []):
        words.append({"start": round(wd.start, 3), "end": round(wd.end, 3), "word": wd.word})

with open("video/narration/timing.json", "w") as f:
    json.dump({"duration": round(segments[-1].end, 3), "words": words, "segments": segments_out}, f, indent=2)

print("duration", round(segments[-1].end, 3))
print("words", len(words))
for seg in segments_out:
    print(f"[{seg['start']:.2f}-{seg['end']:.2f}] {seg['text']}")
