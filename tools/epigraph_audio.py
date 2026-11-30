"""Build the epigraph music track and mux it with the silent master (picture untouched).

Usage (from the repo root):
  .venv/Scripts/python -I tools/epigraph_audio.py <music file> <silent master.mp4> <out.mp4>
- aligns the track's first note onset with the first word (1.000 s)
- keeps it at full level through the hold, then fades 8.5 -> 9.6 s (log-like, reaches exactly 0)
- static gain to -18 LUFS, true peak <= -1.5 dBTP (no compression)
- AAC-LC 320 kb/s (libfdk), 48 kHz stereo; video stream copied bit for bit
"""
import os, subprocess, sys, tempfile
import av, numpy as np
from scipy.io import wavfile
sys.path.insert(0, os.path.dirname(__file__))
from audio_meter import lufs, true_peak

music, master, out_mp4 = sys.argv[1:4]
SR, N = 48000, 10 * 48000
c = av.open(music); s = c.streams.audio[0]
x = np.concatenate([f.to_ndarray() for f in c.decode(s)], axis=1).astype(np.float64)[:, : 12 * SR]
if s.codec_context.sample_rate != SR: sys.exit("expected 48 kHz input")
onset = int(np.argmax(np.abs(x).max(0) > 1e-4))
out = np.zeros((2, N)); start = SR - onset
src0, dst0 = max(0, -start), max(0, start); n = min(N - dst0, x.shape[1] - src0)
out[:, dst0:dst0 + n] = x[:, src0:src0 + n]
t = np.arange(N) / SR; u = np.clip((t - 8.5) / 1.1, 0, 1)
env = np.where(t < 8.5, 1.0, (10 ** (-2.4 * u)) * np.sqrt(1 - u)); env[t >= 9.6] = 0
out *= env
gain = min(-18 - lufs(out), -1.5 - true_peak(out)); out *= 10 ** (gain / 20)
print(f"onset {onset/SR:.3f} s -> 1.000 s; gain {gain:+.2f} dB; {lufs(out):.1f} LUFS; TP {true_peak(out):.1f} dBTP")
wav = os.path.join(tempfile.mkdtemp(), "audio.wav"); wavfile.write(wav, SR, out.T.astype(np.float32))
subprocess.run(["npx", "remotion", "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", os.path.abspath(master), "-i", wav,
                "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "libfdk_aac", "-b:a", "320k", "-ar", "48000", "-ac", "2",
                "-metadata:s:a:0", "language=eng", "-movflags", "+faststart", "-t", "10", os.path.abspath(out_mp4)],
               cwd=os.path.join(os.path.dirname(__file__), "..", "video"), check=True, shell=(os.name == "nt"))
print("wrote", out_mp4)
