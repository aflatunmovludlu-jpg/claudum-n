"""Shorten pauses + optional tempo, and remap word timings.
python3 prep_audio.py <voice.mp3> <words.json> <maxgap_s> <tempo> <out.wav> <out_words.json> [fixes.json]
words.json: list of {text,start,end} (ElevenLabs TTS 'words' or Scribe 'words'; a {"words":[...]} wrapper is accepted).
fixes.json (optional): {"wrong spelling": "display spelling"} applied to caption words."""
import json, subprocess, sys, numpy as np
SR = 44100
def load(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()
src, wj, maxgap, tempo, out, outw = sys.argv[1:7]
maxgap, tempo = float(maxgap), float(tempo)
fixes = json.load(open(sys.argv[7])) if len(sys.argv) > 7 else {}
words = json.load(open(wj)); words = words.get("words", words) if isinstance(words, dict) else words
words = [w for w in words if w.get("type", "word") == "word" and not w["text"].startswith("[")]
a = load(src); cuts = []
if words[0]["start"] > 0.15: cuts.append((0, words[0]["start"] - 0.1))
for w0, w1 in zip(words, words[1:]):
    gp = w1["start"] - w0["end"]
    if gp > maxgap:
        ex = gp - maxgap; mid = (w0["end"] + w1["start"]) / 2; cuts.append((mid - ex / 2, mid + ex / 2))
keep, pos = [], 0
for c0, c1 in cuts: keep.append((pos, c0)); pos = c1
keep.append((pos, len(a) / SR)); fade = int(0.01 * SR); segs = []
for k0, k1 in keep:
    s = a[int(k0 * SR):int(k1 * SR)].copy()
    if len(s) > 2 * fade: s[:fade] *= np.linspace(0, 1, fade); s[-fade:] *= np.linspace(1, 0, fade)
    segs.append(s)
b = np.concatenate(segs)
mapt = lambda t: (t - sum(min(c1, max(t, c0)) - c0 for c0, c1 in cuts if t > c0)) / tempo
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={tempo},loudnorm=I=-15:TP=-1.5:LRA=11", "-ar", str(SR), out], input=b.astype(np.float32).tobytes())
json.dump([{"t": fixes.get(w["text"], w["text"]), "s": round(mapt(w["start"]), 3), "e": round(mapt(w["end"]), 3)} for w in words], open(outw, "w"), ensure_ascii=False)
print("duration", subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], capture_output=True, text=True).stdout.strip())
