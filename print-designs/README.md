# Print designs for the farm

Three designs for the Pinjal farm, made on 3 December 2026. They are print files, not part of the website: nothing in this folder is shown on harileaf.org.

| Design | Size | Print file |
|---|---|---|
| Farm gate board | 1830 x 915 mm (6 ft x 3 ft) | `gate-board/HariBhari-gate-board-6x3ft-with-GSTIN.pdf` |
| Electric fence warning board, 3 pieces | 610 x 915 mm (2 ft x 3 ft) | `fence-warning/electric-fence-warning-2x3ft.pdf` |
| Staff T-shirt, 7 pieces | front 90 mm, back 300 mm, sleeve 60 mm wide | `staff-tshirt/print-1-…`, `print-2-…`, `print-3-…` (PDF and 300 dpi PNG) |

Give the board maker and the T-shirt printer the print files and `Instructions for the board maker and the T-shirt printer.pdf`. It has one sheet for each design, with sizes, material, colours, letter heights and fixing. The same three sheets are here as PNG pictures, to send by WhatsApp.

Each `…-preview.png` is a picture to look at. Do not print from a preview.

## What the print files are

- Every PDF is at full size. Every letter in it is an outline, so the printer needs no font and cannot change a word by mistake.
- The colours are flat. There is no shading and no photo.
- The T-shirt PNG files are 300 dpi with a clear ground, at the real print size.

## Confirmed by Ankur on 3 December 2026

1. The Marathi and Hindi wording on the gate board and on the fence board.
2. The GST number goes on the gate board, and it may be public: it is in this repository and on both websites.
3. The fence warning board carries the warning only. It has no name and no phone number.

Still open: the shirt colour, the sleeve print, the 7 shirt sizes and the board size. They are in `reports/Farm gate board, fence warning board and staff T-shirt.md`, part 7.

## The GST number

`src/gstin.txt` holds the number, on one line. A drawing asks for it with `{{GSTIN}}`.

The build checks the number before it goes on the board: 15 characters in the GSTIN pattern, and the last character must fit the first 14. It does not check that the number belongs to the company. Ankur compares the printer's proof with the GST registration certificate.

## How the files are built

The drawings are in `src/art/` as SVG files, drawn in millimetres. `src/shapes.json` holds the outline of the leaf mark and of the HariLeaf logo, traced from the brand kit by `tools/trace_logo.py`.

```
npm install                      (once, in the repo: it brings the Manrope font)
cd print-designs
python -I tools/build.py         (all files)
python -I tools/build.py gate    (only the gate board)
```

The build needs Google Chrome, Python with PyMuPDF and numpy, and Windows (the Marathi and Hindi letters use the Nirmala UI font of Windows). Chrome prints each drawing, PyMuPDF turns the letters into outlines, and the script then checks the page size, that no font is left, and that the final file looks like the first print.

To change a word, a size or a colour, edit the SVG file in `src/art/` and build again. The name in two scripts is one file, `src/art/lockup.svg`: the gate board and the T-shirt both use it.
