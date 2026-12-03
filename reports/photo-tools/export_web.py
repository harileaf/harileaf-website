"""Web copies of the polished masters: AVIF and WebP at several widths, lightly sharpened after resizing.
Usage: python -I export_web.py <masters folder> <public/images/farm folder> <name>=<master>:<w1,w2,...> ..."""
import os, sys
from PIL import Image, ImageFilter

MASTERS, DEST = sys.argv[1], sys.argv[2]
os.makedirs(DEST, exist_ok=True)
for spec in sys.argv[3:]:
    name, rest = spec.split("=")
    master, widths = rest.split(":")
    src = Image.open(os.path.join(MASTERS, master + ".png")).convert("RGB")
    line = []
    for w in (int(x) for x in widths.split(",")):
        assert w <= src.width, (name, w, src.width)
        h = round(w * src.height / src.width)
        im = src.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=0.6, percent=45, threshold=1))
        a = os.path.join(DEST, f"{name}-{w}.avif")
        b = os.path.join(DEST, f"{name}-{w}.webp")
        im.save(a, quality=int(os.environ.get('AVIF_Q', 56)), speed=3)
        im.save(b, quality=int(os.environ.get('WEBP_Q', 80)), method=6)
        line.append(f"{w}x{h} avif {os.path.getsize(a) // 1024} KB, webp {os.path.getsize(b) // 1024} KB")
    print(name, "|", "; ".join(line))
