// Draws the site icon: a Geist "S" (weight 600, the headline weight)
// on an ink square. satori turns the glyph into a path, so the SVG needs no
// font to render, and resvg rasterises the PNG fallbacks from the same
// drawing.
//
//   pnpm icons
//
// Writes public/favicon.svg, public/favicon-32.png and
// public/apple-touch-icon.png. Rerun after changing the colours or the font.
import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const font = fs.readFileSync(
  path.join(root, "src/assets/fonts/og/geist-latin-600-normal.woff"),
);

// The light theme's --ink and --bg, as sRGB.
const INK = "#09090b";
const PAPER = "#ffffff";

async function draw({ size, radius }) {
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: size,
          height: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: INK,
          borderRadius: radius,
          color: PAPER,
          fontFamily: "Geist",
          fontWeight: 600,
          fontSize: size * 0.72,
          // Geist's cap height sits a little high in the em box; nudge it to
          // the optical centre.
          paddingTop: size * 0.02,
          letterSpacing: 0,
        },
        children: "S",
      },
    },
    {
      width: size,
      height: size,
      fonts: [{ name: "Geist", data: font, weight: 600, style: "normal" }],
    },
  );
  return svg;
}

const svg = await draw({ size: 64, radius: 14 });
const titled = svg.replace(
  /^<svg([^>]*)>/,
  '<svg$1 role="img" aria-label="Shivang Rathore"><title>Shivang Rathore</title>',
);
fs.writeFileSync(path.join(root, "public/favicon.svg"), titled + "\n");

const png = (source, width) =>
  new Resvg(source, { fitTo: { mode: "width", value: width } }).render().asPng();

fs.writeFileSync(path.join(root, "public/favicon-32.png"), png(svg, 32));

// iOS masks the touch icon itself, so it gets square corners and full bleed.
const square = await draw({ size: 180, radius: 0 });
fs.writeFileSync(path.join(root, "public/apple-touch-icon.png"), png(square, 180));

console.log("wrote favicon.svg, favicon-32.png, apple-touch-icon.png");
