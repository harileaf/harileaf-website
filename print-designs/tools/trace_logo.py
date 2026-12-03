"""Trace the brand logo to vector outlines, so it stays sharp on a large board.

The brand kit holds the logo as PNG files only. This script reads the black logo
on a transparent ground and writes two outlines to src/shapes.json:

  leaf      the leaf mark alone (it stands between "Har" and "Leaf")
  harileaf  the whole HariLeaf logo

Usage:
  python -I tools/trace_logo.py "<...>/01_Logo/HariLeafAgriTech_logo_monochrome_black_transparent_4000w.png"

Needs Pillow, numpy, scipy and contourpy.
"""
import json
import os
import sys

import contourpy
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "src", "shapes.json")


def simplify(pts, tol):
    """Douglas-Peucker: drop points that lie within `tol` pixels of the line."""
    pts = np.asarray(pts, dtype=np.float64)
    if len(pts) < 8:
        return pts
    keep = np.zeros(len(pts), bool)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        i, j = stack.pop()
        if j <= i + 1:
            continue
        p, q = pts[i], pts[j]
        seg = q - p
        length = float(np.hypot(seg[0], seg[1]))
        rel = pts[i + 1:j] - p
        if length > 0:
            dist = np.abs(seg[0] * rel[:, 1] - seg[1] * rel[:, 0]) / length
        else:
            dist = np.hypot(rel[:, 0], rel[:, 1])
        k = int(np.argmax(dist))
        if dist[k] > tol:
            keep[i + 1 + k] = True
            stack += [(i, i + 1 + k), (i + 1 + k, j)]
    return pts[keep]


def trace(alpha, tol):
    """Outline of the 50 % level of `alpha`, as an SVG path in pixel units, with its tight box."""
    z = gaussian_filter(alpha, 0.8)
    rings = contourpy.contour_generator(z=z, name="serial", line_type="Separate").lines(0.5)
    parts, points = [], 0
    lo, hi = np.array([1e9, 1e9]), np.array([-1e9, -1e9])
    for ring in rings:
        if len(ring) < 12:
            continue
        s = simplify(ring, tol)
        points += len(s)
        lo, hi = np.minimum(lo, s.min(axis=0)), np.maximum(hi, s.max(axis=0))
        parts.append("M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in s) + "Z")
    box = [round(float(lo[0]), 2), round(float(lo[1]), 2), round(float(hi[0] - lo[0]), 2), round(float(hi[1] - lo[1]), 2)]
    return {"viewBox": box, "d": " ".join(parts)}, len(parts), points


def main():
    src = sys.argv[1]
    alpha = np.asarray(Image.open(src).convert("RGBA"))[..., 3].astype(np.float32) / 255

    # The leaf mark is the tallest group of ink columns: it stands above and below the letters.
    cols = alpha.max(axis=0) > 0.05
    runs, start = [], None
    for x, on in enumerate(cols):
        if on and start is None:
            start = x
        if not on and start is not None:
            runs.append((start, x))
            start = None
    if start is not None:
        runs.append((start, len(cols)))

    def rows(run):
        r = np.where(alpha[:, run[0]:run[1]].max(axis=1) > 0.05)[0]
        return int(r[0]), int(r[-1]) + 1

    x0, x1 = max(runs, key=lambda r: rows(r)[1] - rows(r)[0])
    y0, y1 = rows((x0, x1))
    pad = 6
    leaf, n1, p1 = trace(alpha[y0 - pad:y1 + pad, x0 - pad:x1 + pad], 0.18)
    whole, n2, p2 = trace(np.pad(alpha, pad), 0.3)

    with open(OUT, "w", encoding="utf-8") as f:
        json.dump({"leaf": leaf, "harileaf": whole}, f)
    print("leaf", leaf["viewBox"], n1, "rings", p1, "points")
    print("harileaf", whole["viewBox"], n2, "rings", p2, "points")
    print("written", os.path.normpath(OUT), os.path.getsize(OUT), "bytes")


if __name__ == "__main__":
    main()
