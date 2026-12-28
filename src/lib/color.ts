export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return [38, 35, 31];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
  );
}

/** Shifts HSL lightness by `delta` (matching reference cord & eyelet tinting `k(tile, -0.2)`). */
export function shiftLightness(hex: string, delta: number): string {
  const [r0, g0, b0] = hexToRgb(hex).map((v) => v / 255);
  const max = Math.max(r0, g0, b0);
  const min = Math.min(r0, g0, b0);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r0:
        h = (g0 - b0) / d + (g0 < b0 ? 6 : 0);
        break;
      case g0:
        h = (b0 - r0) / d + 2;
        break;
      case b0:
        h = (r0 - g0) / d + 4;
        break;
    }
    h /= 6;
  }

  const nextL = Math.max(0, Math.min(1, l + delta));

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  let r = nextL;
  let g = nextL;
  let b = nextL;
  if (s !== 0) {
    const q = nextL < 0.5 ? nextL * (1 + s) : nextL + s - nextL * s;
    const p = 2 * nextL - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  return rgbToHex(r * 255, g * 255, b * 255);
}

/** Perceptual relative luminance (0..255 scale used in reference wipe contrast selector). */
export function perceptualLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Chooses whichever of `paper` or `bg` contrasts better against `bg2` when colour wipe is enabled. */
export function pickWipeQuestionInk(bg: string, paper: string, bg2: string): string {
  const lum2 = perceptualLuminance(bg2);
  const diffPaper = Math.abs(perceptualLuminance(paper) - lum2);
  const diffBg = Math.abs(perceptualLuminance(bg) - lum2);
  return diffBg >= diffPaper ? bg : paper;
}
