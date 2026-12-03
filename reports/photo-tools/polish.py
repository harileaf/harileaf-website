"""Polish the chosen farm photos: crop, light and colour correction. Nothing is added or removed.
Writes one master PNG per photo and a before/after sheet to look at.
Usage: python -I polish.py <source folder> <output folder> [name ...]"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps
from scipy.ndimage import gaussian_filter

SRC, OUT = sys.argv[1], sys.argv[2]
ONLY = set(sys.argv[3:])
os.makedirs(os.path.join(OUT, "masters"), exist_ok=True)
os.makedirs(os.path.join(OUT, "compare"), exist_ok=True)
FILES = sorted(f for f in os.listdir(SRC) if f.lower().endswith((".jpg", ".jpeg")))
W = np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def lum(a):
    return a @ W


def auto_levels(a, lo=0.4, hi=99.6, strength=0.85):
    y = lum(a)
    b, w = np.percentile(y, lo) * strength, 1 - (1 - np.percentile(y, hi)) * strength
    return np.clip((a - b) / max(w - b, 1e-3), 0, 1)


def shadows_highlights(a, sh=0.0, hl=0.0, radius=30):
    yb = gaussian_filter(lum(a), radius)
    gain = 1 + sh * (1 - yb) ** 3 - hl * yb ** 3
    return np.clip(a * gain[..., None], 0, 1)


def contrast(a, c=0.0, pivot=0.46):
    d = a - pivot
    span = np.where(d > 0, 1 - pivot, pivot)
    return np.clip(a + c * d * (1 - (d / span) ** 2), 0, 1)


def clarity(a, amt=0.0, radius=40):
    y = lum(a)
    d = y - gaussian_filter(y, radius)
    mid = 1 - np.abs(2 * y - 1) ** 2
    return np.clip(a + (amt * d * mid)[..., None], 0, 1)


def vibrance(a, v=0.0, s=0.0):
    y = lum(a)[..., None]
    sat = (a.max(-1) - a.min(-1))[..., None]
    return np.clip(y + (a - y) * (1 + s + v * (1 - sat)), 0, 1)


def wb(a, temp=0.0, tint=0.0):
    return np.clip(a * np.array([1 + temp, 1 + tint, 1 - temp], dtype=np.float32), 0, 1)


def rgb_to_hsv(a):
    mx, mn = a.max(-1), a.min(-1)
    d = mx - mn
    h = np.zeros_like(mx)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = d > 1e-6
    i = m & (mx == r); h[i] = ((g - b)[i] / d[i]) % 6
    i = m & (mx == g) & (mx != r); h[i] = (b - r)[i] / d[i] + 2
    i = m & (mx == b) & (mx != r) & (mx != g); h[i] = (r - g)[i] / d[i] + 4
    return h * 60, np.where(mx > 1e-6, d / np.maximum(mx, 1e-6), 0), mx


def hsv_to_rgb(h, s, v):
    h = (h % 360) / 60
    i = np.floor(h).astype(int) % 6
    f = h - np.floor(h)
    p, q, t = v * (1 - s), v * (1 - s * f), v * (1 - s * (1 - f))
    out = np.zeros(h.shape + (3,), dtype=np.float32)
    for k, (r, g, b) in enumerate([(v, t, p), (q, v, p), (p, v, t), (p, q, v), (t, p, v), (v, p, q)]):
        m = i == k
        out[m] = np.stack([r[m], g[m], b[m]], -1)
    return out


def hue_band(a, center, width, sat=1.0, val=1.0, shift=0.0):
    """Change only one colour range, e.g. tone down a green the phone made too strong."""
    h, s, v = rgb_to_hsv(a)
    dist = np.abs(((h - center + 180) % 360) - 180)
    m = np.clip(1 - dist / width, 0, 1) ** 1.5 * np.clip(s * 3, 0, 1)
    return np.clip(hsv_to_rgb(h + shift * m, s * (1 + (sat - 1) * m), v * (1 + (val - 1) * m)), 0, 1)


def sky_grad(a, horizon=0.5, strength=0.0):
    """Darken a bright sky a little towards the top, so the clouds show. Dark things are left alone."""
    hgt = a.shape[0]
    ramp = np.clip(1 - np.arange(hgt, dtype=np.float32) / (horizon * hgt), 0, 1) ** 0.8
    y = lum(a)
    bright = np.clip((gaussian_filter(y, 4) - 0.5) / 0.25, 0, 1)
    return np.clip(a * (1 - strength * ramp[:, None] * bright)[..., None], 0, 1)


def chroma_denoise(a, sigma=1.2):
    y = lum(a)[..., None]
    c = a - y
    for k in range(3):
        c[..., k] = gaussian_filter(c[..., k], sigma)
    return np.clip(y + c, 0, 1)


# name: (source number, rotate degrees, crop box, [steps])
R = {
    "paddy-plot-puddled-monsoon": (31, 0, (0, 300, 1600, 1100), [
        (chroma_denoise, {}), (auto_levels, {}), (sky_grad, dict(horizon=0.42, strength=0.22)),
        (shadows_highlights, dict(sh=0.25, hl=0.10)), (clarity, dict(amt=0.28)), (contrast, dict(c=0.20)),
        (wb, dict(temp=0.008)), (vibrance, dict(v=0.12, s=0.0)), (hue_band, dict(center=105, width=45, sat=0.9, shift=6)),
    ]),
    "paddy-plot-flooded-clouds": (33, 0, (0, 140, 1600, 1040), [
        (chroma_denoise, {}), (auto_levels, {}), (sky_grad, dict(horizon=0.55, strength=0.26)),
        (shadows_highlights, dict(sh=0.35, hl=0.12)), (clarity, dict(amt=0.42)), (contrast, dict(c=0.23)),
        (wb, dict(temp=0.012)), (vibrance, dict(v=0.14, s=0.0)), (hue_band, dict(center=105, width=45, sat=0.9, shift=6)),
    ]),
    "rice-nursery-seedlings": (44, 0, (120, 390, 1200, 1200), [
        (chroma_denoise, {}), (auto_levels, dict(strength=0.7)), (shadows_highlights, dict(sh=0.45, hl=0.30)),
        (hue_band, dict(center=100, width=50, sat=0.66, val=0.90, shift=10)), (contrast, dict(c=0.12)),
        (clarity, dict(amt=0.25)), (wb, dict(temp=0.01)),
    ]),
    "paddy-field-ripe": (8, 0, (0, 150, 1600, 950), [
        (chroma_denoise, {}), (auto_levels, {}), (shadows_highlights, dict(sh=0.30, hl=0.10)),
        (clarity, dict(amt=0.28)), (contrast, dict(c=0.18)), (wb, dict(temp=0.018)),
        (vibrance, dict(v=0.10, s=0.0)),
    ]),
    "paddy-sheaves-stacked-dusk": (2, 0, (0, 0, 1600, 1200), [
        (chroma_denoise, {}), (auto_levels, dict(strength=0.6)), (shadows_highlights, dict(sh=0.40, hl=0.05)),
        (clarity, dict(amt=0.28)), (contrast, dict(c=0.18)), (wb, dict(temp=0.015)),
        (vibrance, dict(v=0.18, s=0.03)),
    ]),
    "paddy-drying-in-sun": (15, 0, (0, 20, 1470, 755), [
        (chroma_denoise, {}), (auto_levels, dict(strength=0.6)), (shadows_highlights, dict(sh=0.75, hl=0.30, radius=45)),
        (clarity, dict(amt=0.30)), (contrast, dict(c=0.14)), (wb, dict(temp=0.02)),
        (vibrance, dict(v=0.10, s=-0.04)), (hue_band, dict(center=225, width=40, sat=0.74, val=0.96)),
    ]),
    "river-view-pinjal": (19, 0, (110, 335, 1600, 1080), [
        (chroma_denoise, {}), (auto_levels, dict(lo=0.5, hi=99.9, strength=0.9)), (sky_grad, dict(horizon=0.30, strength=0.08)),
        (shadows_highlights, dict(sh=0.35, hl=0.22)), (clarity, dict(amt=0.42, radius=60)), (contrast, dict(c=0.20)),
        (wb, dict(temp=0.012)), (vibrance, dict(v=0.20, s=0.02)),
    ]),
}

# 4:3 cuts for the shop's rice page (same corrections as the wide cuts above).
R["shop-flooded-clouds-43"] = (33, 0, (200, 60, 1600, 1110), R["paddy-plot-flooded-clouds"][3])
R["shop-transplanting-43"] = (38, 0, (120, 150, 1520, 1200), R["paddy-plot-flooded-clouds"][3])
R["shop-ripe-43"] = (8, 0, (0, 0, 1600, 1200), R["paddy-field-ripe"][3])
R["shop-drying-43"] = (15, 0, (150, 0, 1310, 870), R["paddy-drying-in-sun"][3])

# Cutting by hand (owner's yes of 3 December 2026). One 4:3 cut for both sites.
R["paddy-cutting-by-hand"] = (6, 0, (230, 0, 1430, 900), [
    (chroma_denoise, {}), (auto_levels, dict(strength=0.8)), (shadows_highlights, dict(sh=0.32, hl=0.12)),
    (clarity, dict(amt=0.24)), (contrast, dict(c=0.15)), (wb, dict(temp=0.012)),
    (vibrance, dict(v=0.08, s=0.0)),
])

font = ImageFont.truetype("arial.ttf", 26)
for name, (n, rot, box, steps) in R.items():
    if ONLY and name not in ONLY:
        continue
    src = ImageOps.exif_transpose(Image.open(os.path.join(SRC, FILES[n - 1]))).convert("RGB")
    if rot:
        src = src.rotate(rot, resample=Image.BICUBIC)
    before = src.crop(box)
    a = np.asarray(before, dtype=np.float32) / 255
    for fn, kw in steps:
        a = fn(a, **kw)
    after = Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))
    after.save(os.path.join(OUT, "masters", name + ".png"))
    # before on top, after below
    w = 1500
    h = round(w * before.height / before.width)
    sheet = Image.new("RGB", (w, 2 * h + 80), "#1c1c1c")
    d = ImageDraw.Draw(sheet)
    d.text((6, 6), f"{name}  (source #{n})  before  {before.width}x{before.height}", fill="#ffd866", font=font)
    sheet.paste(before.resize((w, h), Image.LANCZOS), (0, 40))
    d.text((6, h + 46), "after", fill="#ffd866", font=font)
    sheet.paste(after.resize((w, h), Image.LANCZOS), (0, h + 80))
    sheet.save(os.path.join(OUT, "compare", name + ".jpg"), quality=90)
    print(name, after.size)
