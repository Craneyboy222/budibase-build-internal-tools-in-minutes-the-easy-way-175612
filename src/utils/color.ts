/* Color utilities */

export function hexToRgb(hex: string): { r: number, g: number, b: number } {
  if (!/^#([0-9A-F]{3}){1,2}$/i.test(hex)) {
    throw new Error('Invalid HEX color');
  }
  let c = hex.substring(1).split('');
  if (c.length === 3) {
    c = [c[0], c[0], c[1], c[1], c[2], c[2]];
  }
  const r = parseInt(c[0] + c[1], 16);
  const g = parseInt(c[2] + c[3], 16);
  const b = parseInt(c[4] + c[5], 16);
  return { r, g, b };
}

export function rgbToHex(r: number, g: number, b: number): string {
  if ([r, g, b].some(c => c < 0 || c > 255)) {
    throw new Error('Invalid RGB color');
  }
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
}