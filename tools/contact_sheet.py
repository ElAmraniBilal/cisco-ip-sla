"""Contact sheet of a video: N evenly spaced frames in a grid, each stamped with its time.

Usage: python -I tools/contact_sheet.py <video> <out.png> [n=16] [cols=4] [width=480]
Needs PyAV + Pillow.
"""
import sys

import av
from PIL import Image, ImageDraw

src, out = sys.argv[1], sys.argv[2]
n = int(sys.argv[3]) if len(sys.argv) > 3 else 16
cols = int(sys.argv[4]) if len(sys.argv) > 4 else 4
w = int(sys.argv[5]) if len(sys.argv) > 5 else 480

with av.open(src) as c:
    st = c.streams.video[0]
    dur = float(c.duration / av.time_base) if c.duration else float(st.duration * st.time_base)
    times = [dur * (i + 0.5) / n for i in range(n)]
    frames = []
    for t in times:
        c.seek(int(t / st.time_base), stream=st, backward=True, any_frame=False)
        img = None
        for f in c.decode(st):
            img = f.to_image()
            if f.time is not None and f.time >= t:
                break
        frames.append((t, img))

h = int(w * frames[0][1].height / frames[0][1].width)
rows = (n + cols - 1) // cols
sheet = Image.new("RGB", (cols * w, rows * h), "black")
d = ImageDraw.Draw(sheet)
for i, (t, img) in enumerate(frames):
    x, y = (i % cols) * w, (i // cols) * h
    sheet.paste(img.resize((w, h)), (x, y))
    d.rectangle([x, y, x + 62, y + 18], fill="black")
    d.text((x + 4, y + 3), f"{t:6.1f}s", fill="yellow")
sheet.save(out)
print(f"{out}: {n} frames over {dur:.1f}s")
