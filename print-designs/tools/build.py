"""Build the print files from the drawings in src/.

A drawing is an SVG file in src/art/, drawn in millimetres, or an HTML page in src/
that places several drawings (the T-shirt mock-up, the instruction sheets).
For each output this script:

  1. puts the pieces together: `{{include file}}` lines, the logo outlines of
     src/shapes.json, and the Manrope font of the repo,
  2. prints the page to PDF with Chrome (Chrome shapes Marathi and Hindi text correctly),
  3. turns every letter into an outline with PyMuPDF, so the printer needs no font,
  4. prints that outline drawing to the final PDF, and checks its size, that it holds no font,
     and that each page still looks like the first print,
  5. saves a PNG to look at and, for the T-shirt prints, a 300 dpi PNG with a clear ground.

Usage (from the print-designs folder, after `npm install` in the repo):
  python -I tools/build.py            every output
  python -I tools/build.py gate       only outputs whose name has "gate"

Needs: Google Chrome, Python with PyMuPDF and numpy, and Windows (for the Nirmala UI font).
The gate board with the GST number also needs private/gstin.txt, which is not in git.
"""
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

import numpy as np
import pymupdf

# The final file may differ from the first print by this much in a small patch (0 to 255), not more.
# Sound files measure 5 to 36. Pages that shared part names measured 255.
LIKE_LIMIT = 60

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
SRC = ROOT / "src"
REPO = ROOT.parent
FONT = REPO / "node_modules" / "@fontsource-variable" / "manrope" / "files" / "manrope-latin-wght-normal.woff2"
CHROME = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
]

# The GST number is not in git: this repository is public. A design named in NEEDS_GSTIN is built
# only on a computer that holds this file, and its output is kept out of git too (.gitignore).
GSTIN_FILE = ROOT / "private" / "gstin.txt"
NEEDS_GSTIN = {"gate-board-with-gstin"}

# name: (source in src/, class of the page, width mm, height mm, output file without ending, PNG dpi, clear-ground PNG dpi or 0)
DESIGNS = {
    "gate-board-with-gstin": ("art/gate-board.svg", "gstin", 1830, 915, "gate-board/HariBhari-gate-board-6x3ft-with-GSTIN", 30, 0),
    "gate-board-no-gstin": ("art/gate-board.svg", "", 1830, 915, "gate-board/HariBhari-gate-board-6x3ft-no-GSTIN", 30, 0),
    "fence-warning": ("art/fence-warning.svg", "", 610, 915, "fence-warning/electric-fence-warning-2x3ft", 60, 0),
    "tshirt-front-dark": ("art/tshirt-front.svg", "on-dark", 100, 40, "staff-tshirt/print-1-front-left-chest-for-dark-shirt", 300, 300),
    "tshirt-back-dark": ("art/tshirt-back.svg", "on-dark", 310, 155, "staff-tshirt/print-2-back-for-dark-shirt", 150, 300),
    "tshirt-sleeve-dark": ("art/tshirt-sleeve.svg", "on-dark", 70, 22, "staff-tshirt/print-3-right-sleeve-for-dark-shirt", 300, 300),
    "tshirt-front-light": ("art/tshirt-front.svg", "on-light", 100, 40, "staff-tshirt/print-1-front-left-chest-for-light-shirt", 300, 300),
    "tshirt-back-light": ("art/tshirt-back.svg", "on-light", 310, 155, "staff-tshirt/print-2-back-for-light-shirt", 150, 300),
    "tshirt-sleeve-light": ("art/tshirt-sleeve.svg", "on-light", 70, 22, "staff-tshirt/print-3-right-sleeve-for-light-shirt", 300, 300),
    "tshirt-mockup": ("tshirt-mockup.html", "", 420, 297, "staff-tshirt/staff-tshirt-mockup", 120, 0),
    "instructions": ("instructions.html", "", 210, 297, "Instructions for the board maker and the T-shirt printer", 110, 0),
}

INCLUDE = re.compile(r"\{\{include ([\w./-]+)\}\}")


def chrome():
    for p in CHROME:
        if os.path.exists(p):
            return p
    sys.exit("Google Chrome was not found")


def shapes_block():
    """The logo outlines, as SVG symbols a drawing calls with <use href="#leaf"> or <use href="#harileaf">."""
    shapes = json.loads((SRC / "shapes.json").read_text(encoding="utf-8"))
    out = ['<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>']
    for name, shape in shapes.items():
        box = " ".join(str(v) for v in shape["viewBox"])
        out.append(f'<symbol id="{name}" viewBox="{box}"><path fill="currentColor" fill-rule="evenodd" d="{shape["d"]}"/></symbol>')
    out.append("</defs></svg>")
    return "".join(out)


def expand(text, depth=0):
    """Replace every {{include file}} by the text of src/file, also inside included files."""
    assert depth < 8, "includes are nested too deep"
    return INCLUDE.sub(lambda m: expand((SRC / m.group(1)).read_text(encoding="utf-8"), depth + 1), text)


def gstin():
    """The GST number of private/gstin.txt, or None if this computer does not hold the file.

    The number is checked before it goes on a board: 15 characters in the GSTIN pattern,
    and the last character must be the check character of the first 14.
    """
    if not GSTIN_FILE.exists():
        return None
    number = GSTIN_FILE.read_text(encoding="utf-8").strip()
    if not re.fullmatch(r"\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]", number):
        sys.exit(f"private/{GSTIN_FILE.name}: this is not a GSTIN (2 digits, 5 letters, 4 digits, 1 letter, 1 character, Z, 1 character)")
    signs = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    total = 0
    for i, sign in enumerate(number[:14]):
        product = signs.index(sign) * (1 + i % 2)
        total += product // 36 + product % 36
    if signs[(36 - total % 36) % 36] != number[14]:
        sys.exit(f"private/{GSTIN_FILE.name}: the last character does not fit the first 14, so one character is wrong")
    return number


def page_for(source, klass, w, h, block, number=""):
    if source.endswith(".html"):
        html = expand((SRC / source).read_text(encoding="utf-8"))
    else:
        html = expand(
            '<!doctype html><html lang="mr"><head><meta charset="utf-8"><style>{{include base.css}}'
            f"@page{{size:{w}mm {h}mm;margin:0}}.sheet{{width:{w}mm;height:{h}mm;overflow:hidden}}"
            ".sheet>svg{display:block;width:100%;height:100%}</style></head>"
            f'<body class="{klass}">{{{{SHAPES}}}}<div class="sheet">{{{{include {source}}}}}</div></body></html>')
    html = html.replace("{{SHAPES}}", block).replace("{{FONT_URL}}", FONT.as_uri()).replace("{{OUT_URL}}", ROOT.as_uri())
    # Only a design of NEEDS_GSTIN is given the number. Every other page gets nothing in its place.
    html = html.replace("{{GSTIN}}", number)
    assert "{{" not in html, f"{source}: a placeholder was not filled"
    return html


def print_pdf(exe, html_path, pdf_path, profile):
    if pdf_path.exists():
        pdf_path.unlink()
    cmd = [
        exe, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--hide-scrollbars",
        f"--user-data-dir={profile}", "--virtual-time-budget=4000",
        f"--print-to-pdf={pdf_path}", html_path.as_uri(),
    ]
    subprocess.run(cmd, check=False, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=180)
    if not pdf_path.exists():
        sys.exit(f"Chrome wrote no PDF for {html_path.name}")


def own_names(svg, prefix):
    """Give every named part of one page's outline drawing a name of its own.

    PyMuPDF names the letters and clip shapes of each page from 1 (clip_1, font_0_12).
    All pages then go into one HTML page, where the browser uses the first part of a
    name for every page. So each page gets a prefix.
    """
    svg = re.sub(r'(?<![\w:-])id="([^"]+)"', lambda m: f'id="{prefix}{m.group(1)}"', svg)
    svg = re.sub(r'href="#([^"]+)"', lambda m: f'href="#{prefix}{m.group(1)}"', svg)
    return re.sub(r"url\(#([^)]+)\)", lambda m: f"url(#{prefix}{m.group(1)})", svg)


def unlike(first_pdf, final_pdf, page, w, h):
    """How far the final file is from the first print, as the largest difference of a small patch (0 to 255).

    Both pages are drawn about 1600 pixels wide, with their clear ground kept, and compared
    in patches of 6 x 6 pixels. A letter edge that is smoothed a little differently gives a
    few units. A part that is missing, cut off or drawn with the wrong letter gives 60 or more.
    """
    dpi = max(18, min(400, round(1600 / (max(w, h) / 25.4))))
    grids = []
    for path in (first_pdf, final_pdf):
        doc = pymupdf.open(path)
        pix = doc[page].get_pixmap(dpi=dpi, alpha=True)
        doc.close()
        a = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, pix.n).astype(np.float32)
        rows, cols = pix.height // 6, pix.width // 6
        grids.append(a[:rows * 6, :cols * 6].reshape(rows, 6, cols, 6, pix.n).mean(axis=(1, 3)))
    if grids[0].shape != grids[1].shape:
        return 255.0
    return float(np.abs(grids[0] - grids[1]).max())


def build(name, exe, work, block):
    source, klass, w, h, out, dpi, clear_dpi = DESIGNS[name]
    number = (gstin() or "") if name in NEEDS_GSTIN else ""
    assert number or name not in NEEDS_GSTIN, f"{name}: private/{GSTIN_FILE.name} is missing"
    first_html = work / f"{name}.html"
    first_html.write_text(page_for(source, klass, w, h, block, number), encoding="utf-8")
    first_pdf = work / f"{name}.fonts.pdf"
    profile = work / "chrome-profile"
    print_pdf(exe, first_html, first_pdf, profile)
    if number:
        doc = pymupdf.open(first_pdf)
        drawn = "".join(str(doc[0].get_text("text")).split())
        doc.close()
        assert number in drawn, f"{name}: the GST number is not on the page"

    # Every letter becomes an outline. Chrome makes a page a little smaller than asked
    # (up to 0.2 mm), so each outline page keeps the size of the first print: it is not
    # stretched to the size in millimetres, and the drawing keeps its true scale.
    doc = pymupdf.open(first_pdf)
    n_pages = len(doc)
    pages = []
    for i in range(n_pages):
        svg = doc[i].get_svg_image(text_as_path=True)
        box = f"width:{doc[i].rect.width}pt;height:{doc[i].rect.height}pt"
        pages.append(f'<div class="p" style="{box}">{own_names(svg[svg.index("<svg"):], f"p{i + 1}-")}</div>')
    doc.close()
    second_html = work / f"{name}.outline.html"
    second_html.write_text(
        '<!doctype html><html><head><meta charset="utf-8"><style>'
        f"@page{{size:{w}mm {h}mm;margin:0}}html,body{{margin:0;padding:0}}"
        ".p{overflow:hidden;break-after:page}.p:last-child{break-after:auto}"
        ".p>svg{display:block;width:100%;height:100%}"
        "</style></head><body>" + "".join(pages) + "</body></html>", encoding="utf-8")

    final = ROOT / (out + ".pdf")
    final.parent.mkdir(parents=True, exist_ok=True)
    print_pdf(exe, second_html, final, profile)

    doc = pymupdf.open(final)
    fonts = sum(len(doc.get_page_fonts(i)) for i in range(len(doc)))
    assert len(doc) == n_pages, f"{name}: {len(doc)} pages, expected {n_pages}"
    assert fonts == 0, f"{name}: the final PDF still holds {fonts} font(s)"
    got = (round(doc[0].rect.width / 72 * 25.4), round(doc[0].rect.height / 72 * 25.4))
    assert got == (w, h), f"{name}: the page is {got} mm, expected {(w, h)}"
    worst = max(unlike(first_pdf, final, i, w, h) for i in range(n_pages))
    assert worst < LIKE_LIMIT, f"{name}: the final file does not look like the first print (largest difference {worst:.0f} of 255)"
    pictures = 0
    for i in range(len(doc)):
        end = "-preview.png" if len(doc) == 1 else f"-page-{i + 1}.png"
        doc[i].get_pixmap(dpi=dpi, alpha=False).save(ROOT / (out + end))
        pictures += len(doc[i].get_images())
    if clear_dpi:
        doc[0].get_pixmap(dpi=clear_dpi, alpha=True).save(ROOT / (out + f"-{clear_dpi}dpi-clear-ground.png"))
    doc.close()
    print(f"{name}: {w} x {h} mm, {n_pages} page(s), {final.stat().st_size // 1024} KB, fonts 0, pictures {pictures}, "
          f"largest difference from the first print {worst:.0f} of 255")


def main():
    wanted = [n for n in DESIGNS if not sys.argv[1:] or any(a in n for a in sys.argv[1:])]
    if not FONT.exists():
        sys.exit(f"The Manrope font is missing: run `npm install` in {REPO}")
    exe = chrome()
    block = shapes_block()
    work = pathlib.Path(tempfile.mkdtemp(prefix="print-designs-"))
    try:
        for name in wanted:
            if not (SRC / DESIGNS[name][0]).exists():
                print(f"{name}: {DESIGNS[name][0]} is missing, skipped")
                continue
            if name in NEEDS_GSTIN and gstin() is None:
                print(f"{name}: skipped, this computer has no private/{GSTIN_FILE.name} (the GST number is not in git)")
                continue
            build(name, exe, work, block)
    finally:
        shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    main()
