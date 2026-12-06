#!/usr/bin/env node
// @req HST-008
// Generates the integration's brand images into custom_components/nh/brand/: icon.png (256x256), icon@2x.png, logo.png (landscape), logo@2x.png.
// An original "NH" mark in a raised neumorphic tile; procedural and deterministic, no third-party artwork and no Home Assistant branding.
// Run `npm run brand` to regenerate.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PNG } from "pngjs";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "custom_components", "nh", "brand");
mkdirSync(out, { recursive: true });

const BASE = [227, 232, 239];   // tile surface
const DARK = [163, 177, 198];   // shadow
const LIGHT = [255, 255, 255];  // highlight
const MARK = [79, 124, 255];    // letters

// shapes are in a 256-unit design space; (ox, oy) places the tile in the canvas, k is the pixel scale
const TILE = { x: 28, y: 28, w: 200, h: 200, r: 56 };
const LETTERS = [
  // N
  [[66, 88], [80, 88], [108, 142], [108, 88], [122, 88], [122, 168], [108, 168], [80, 114], [80, 168], [66, 168]],
  // H (as one polygon)
  [[134, 88], [148, 88], [148, 121], [176, 121], [176, 88], [190, 88], [190, 168], [176, 168], [176, 135], [148, 135], [148, 168], [134, 168]],
];

function inRoundRect(px, py, t) {
  const cx = t.x + t.w / 2, cy = t.y + t.h / 2;
  const dx = Math.abs(px - cx) - (t.w / 2 - t.r), dy = Math.abs(py - cy) - (t.h / 2 - t.r);
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) <= t.r;
}

function inPolygon(px, py, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// coverage in [0,1] of a shape over a W x H canvas, 3x3 supersampling
function coverage(W, H, k, ox, oy, test, dx = 0, dy = 0) {
  const a = new Float32Array(W * H);
  const S = 3;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let n = 0;
      for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
        const px = (x + (sx + 0.5) / S) / k - ox - dx, py = (y + (sy + 0.5) / S) / k - oy - dy;
        if (test(px, py)) n++;
      }
      a[y * W + x] = n / (S * S);
    }
  }
  return a;
}

// three box-blur passes approximate a gaussian
function blur(a, W, H, radius) {
  const r = Math.max(1, Math.round(radius));
  let src = a, dst = new Float32Array(a.length);
  for (let pass = 0; pass < 3; pass++) {
    for (const horizontal of [true, false]) {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        let s = 0, c = 0;
        for (let i = -r; i <= r; i++) {
          const xx = horizontal ? x + i : x, yy = horizontal ? y : y + i;
          if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
          s += src[yy * W + xx]; c++;
        }
        dst[y * W + x] = s / (2 * r + 1);
      }
      [src, dst] = [dst, src];
    }
  }
  return src;
}

function render(W, H, k, ox, oy) {
  const inTile = (px, py) => inRoundRect(px, py, TILE);
  const tile = coverage(W, H, k, ox, oy, inTile);
  const shadowD = blur(coverage(W, H, k, ox, oy, inTile, 9, 9), W, H, 10 * k);
  const shadowL = blur(coverage(W, H, k, ox, oy, inTile, -9, -9), W, H, 10 * k);
  const letters = coverage(W, H, k, ox, oy, (px, py) => LETTERS.some((p) => inPolygon(px, py, p)));
  const lettersShade = blur(coverage(W, H, k, ox, oy, (px, py) => LETTERS.some((p) => inPolygon(px, py, p)), 2, 2), W, H, 2 * k);

  const png = new PNG({ width: W, height: H });
  const mix = (c1, c2, t) => c1.map((v, i) => v + (c2[i] - v) * t);
  for (let i = 0; i < W * H; i++) {
    // premultiplied-free compositing: shadows first, then tile, then letters
    let color = [0, 0, 0], alpha = 0;
    const over = (c, a) => {
      const na = a + alpha * (1 - a);
      if (na > 0) color = color.map((v, j) => (c[j] * a + v * alpha * (1 - a)) / na);
      alpha = na;
    };
    over(DARK, shadowD[i] * 0.75 * (1 - tile[i]));
    over(LIGHT, shadowL[i] * 0.95 * (1 - tile[i]));
    over(BASE, tile[i]);
    over(mix(MARK, DARK, 0.5), lettersShade[i] * 0.5 * (1 - letters[i]));
    over(MARK, letters[i]);
    png.data[i * 4] = Math.round(color[0]);
    png.data[i * 4 + 1] = Math.round(color[1]);
    png.data[i * 4 + 2] = Math.round(color[2]);
    png.data[i * 4 + 3] = Math.round(alpha * 255);
  }
  return PNG.sync.write(png);
}

// icon: square 256x256 (and 512x512); logo: landscape 512x256 (and 1024x512), mark centred
const files = {
  "icon.png": render(256, 256, 1, 0, 0),
  "icon@2x.png": render(512, 512, 2, 0, 0),
  "logo.png": render(512, 256, 1, 128, 0),
  "logo@2x.png": render(1024, 512, 2, 128, 0),
};
for (const [name, data] of Object.entries(files)) writeFileSync(join(out, name), data);
console.log(`brand: wrote ${Object.keys(files).join(", ")} to custom_components/nh/brand/`);
