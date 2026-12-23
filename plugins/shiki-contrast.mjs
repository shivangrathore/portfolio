/**
 * Shiki transformer: raises every token colour to WCAG AA contrast against the
 * code block background.
 *
 * Vitesse light puts comments at 2.2:1 and about half its other colours under
 * 4.5:1 on our #fafafa code background. Rather than swap the theme, each colour
 * that falls short keeps its hue and saturation and moves in lightness (darker
 * on the light background, lighter on the dark one) only as far as it needs to.
 * Colours with an alpha channel are judged as they render, over the background.
 *
 * Works on the dual-theme output (`defaultColor: false`), where each token
 * carries `--shiki-light` and `--shiki-dark` in its style attribute.
 */

const lin = (c) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

function parse(hex) {
  let h = hex.replace("#", "");
  if (h.length <= 4) h = [...h].map((c) => c + c).join("");
  const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  const alpha = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  return { rgb, alpha };
}

const toHex = (rgb) => "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

function rgbToHsl([r, g, b]) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h =
    max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}

function hslToRgb([h, s, l]) {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const channel = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [channel(h + 1 / 3), channel(h), channel(h - 1 / 3)].map((v) => v * 255);
}

export function shikiContrast({ light = "#fafafa", dark = "#0e0e11", min = 4.6 } = {}) {
  const backgrounds = { light: parse(light).rgb, dark: parse(dark).rgb };
  const cache = new Map();

  function fix(hex, mode) {
    const key = `${mode}${hex.toLowerCase()}`;
    if (cache.has(key)) return cache.get(key);
    const bg = backgrounds[mode];
    const { rgb, alpha } = parse(hex);
    const seen = rgb.map((v, i) => v * alpha + bg[i] * (1 - alpha));
    let out = hex;
    if (contrast(seen, bg) < min) {
      const [h, s, l0] = rgbToHsl(seen);
      const step = mode === "light" ? -0.005 : 0.005;
      let l = l0;
      let next = seen;
      while (contrast(next, bg) < min && l > 0 && l < 1) {
        l = Math.min(1, Math.max(0, l + step));
        next = hslToRgb([h, s, l]);
      }
      out = toHex(next);
    }
    cache.set(key, out);
    return out;
  }

  const rewrite = (style) =>
    style.replace(/--shiki-(light|dark):\s*(#[0-9a-fA-F]{3,8})/g, (_, mode, hex) => `--shiki-${mode}:${fix(hex, mode)}`);

  const walk = (node) => {
    if (node.type === "element" && typeof node.properties?.style === "string") {
      node.properties.style = rewrite(node.properties.style);
    }
    for (const child of node.children ?? []) walk(child);
  };

  return {
    name: "shiki-contrast",
    root(hast) {
      walk(hast);
    },
  };
}
