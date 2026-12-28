"""Word-timed transcript: /opt/video-py/bin/python captions.py input.mp4 [language] > words.json"""
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

path, lang = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else "ar")
# ffmpeg decodes the audio: faster-whisper's own decoder breaks with newer PyAV releases.
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                     capture_output=True, check=True).stdout
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, _ = model.transcribe(np.frombuffer(pcm, np.float32), language=lang, word_timestamps=True, vad_filter=True)
print(json.dumps([{"word": w.word.strip(), "start": round(float(w.start), 2), "end": round(float(w.end), 2)}
                  for s in segments for w in s.words], ensure_ascii=False))
