#!/usr/bin/env python3
"""Static Geist fonts for the OG cards (src/lib/og.ts).

satori renders text with opentype.js, which reads neither variable fonts nor
woff2, so the cards need a static .woff at each weight they use.

Kerning is dropped. satori lays each word out by its unkerned width but draws
it kerned, so every kerned word leaves a wider gap after it. Even word spacing
matters more at card sizes than the pairs kerning would tighten.

    pnpm og-fonts

Reads the variable woff2 files in src/assets/fonts and writes
src/assets/fonts/og/*.woff. Needs fontTools and brotli.
"""

from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src/assets/fonts"
OUT = SRC / "og"

# (variable source, output name pattern, weights the cards use)
JOBS = [
    ("geist-latin-wght-normal.woff2", "geist-latin-{w}-normal.woff", (400, 600)),
    ("geist-mono-latin-wght-normal.woff2", "geist-mono-latin-{w}-normal.woff", (400, 500)),
]


def main():
    OUT.mkdir(exist_ok=True)
    for source, pattern, weights in JOBS:
        for weight in weights:
            font = instantiateVariableFont(TTFont(SRC / source), {"wght": weight})
            for table in ("GPOS", "kern"):
                if table in font:
                    del font[table]
            font.flavor = "woff"
            out = OUT / pattern.format(w=weight)
            font.save(out)
            print(out.relative_to(ROOT))


if __name__ == "__main__":
    main()
