// Folded Earth: this world's printed illustration. A folk-art railway country: block-printed rosettes, tulips and
// hearts, scalloped borders, rickrack bands and dot rows on every card, laid as cut paper layers (P.layer: a lip on the
// lit side and a short shadow under each part) on a two-tone base with one quiet fibre. Every painter is a function of
// its colours that returns paint(P) for printCard (shape units, y up, the fold at y = 0).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';

const { shade, mix, rgba, fillLeaf, fillLimb, scallopTiles } = P2;
const TAU = Math.PI * 2;

// ---- motifs (drawn into a 2D context in shape units) -------------------------------------------------------------
/** A folk rosette: n round petals round a dotted centre. */
export function rosette(g, x, y, R, n = 6, petal = C.cream, centre = C.gold, ring = null) {
  g.fillStyle = petal;
  for (let k = 0; k < n; k++) { const a = k / n * TAU + 0.2; g.beginPath(); g.ellipse(x + Math.cos(a) * R * 0.55, y + Math.sin(a) * R * 0.55, R * 0.46, R * 0.32, a, 0, TAU); g.fill(); }
  if (ring) { g.fillStyle = ring; g.beginPath(); g.arc(x, y, R * 0.42, 0, TAU); g.fill(); }
  if (centre) { g.fillStyle = centre; g.beginPath(); g.arc(x, y, R * 0.28, 0, TAU); g.fill(); }
}
/** A tulip: a three-lobed cup on a fat stem with two leaves. */
export function tulip(g, x, y, s, cup = C.red, leaf = C.leaf) {
  g.fillStyle = leaf;
  g.fillRect(x - s * 0.06, y, s * 0.12, s * 0.62);
  fillLeaf(g, x - s * 0.2, y + s * 0.25, s * 0.42, Math.PI * 0.78, 0.4);
  fillLeaf(g, x + s * 0.2, y + s * 0.25, s * 0.42, Math.PI * 0.22, 0.4);
  g.fillStyle = cup;
  g.beginPath(); g.moveTo(x - s * 0.3, y + s * 0.95); g.quadraticCurveTo(x - s * 0.3, y + s * 0.52, x, y + s * 0.52);
  g.quadraticCurveTo(x + s * 0.3, y + s * 0.52, x + s * 0.3, y + s * 0.95); g.lineTo(x + s * 0.15, y + s * 0.8); g.lineTo(x, y + s * 1.0);
  g.lineTo(x - s * 0.15, y + s * 0.8); g.closePath(); g.fill();
}
/** A heart. */
export function heart(g, x, y, s) {
  g.beginPath(); g.moveTo(x, y - s * 0.5);
  g.bezierCurveTo(x - s * 0.9, y + s * 0.05, x - s * 0.45, y + s * 0.65, x, y + s * 0.25);
  g.bezierCurveTo(x + s * 0.45, y + s * 0.65, x + s * 0.9, y + s * 0.05, x, y - s * 0.5); g.fill();
}
/** A rickrack (zigzag) band along y from x0 to x1. */
function rickrack(g, x0, x1, y, h, n) {
  const w = (x1 - x0) / n; g.beginPath(); g.moveTo(x0, y);
  for (let i = 0; i < n; i++) { g.lineTo(x0 + (i + 0.5) * w, y + h); g.lineTo(x0 + (i + 1) * w, y); }
  g.lineTo(x1, y - h * 0.45); g.lineTo(x0, y - h * 0.45); g.closePath(); g.fill();
}
/** Scallops hanging below y (a valance, a bunting edge). */
function scallops(g, x0, x1, y, r) {
  const n = Math.max(2, Math.round((x1 - x0) / (2 * r))), w = (x1 - x0) / n;
  g.beginPath(); g.moveTo(x0, y + r * 0.4);
  for (let i = 0; i < n; i++) g.arc(x0 + (i + 0.5) * w, y, w / 2, Math.PI, 0, true);
  g.lineTo(x1, y + r * 0.4); g.closePath(); g.fill();
}
const dotRow = (g, x0, x1, y, r, gap) => { for (let x = x0 + gap / 2; x < x1; x += gap) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } };
const rrect = (g, x, y, w, h, k) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, k); else g.rect(x, y, w, h); g.fill(); };

// ---- building parts ------------------------------------------------------------------------------------------------
/** A framed window, lit panes (glowing at dusk), shutters and a flower box optional. */
export function windowAt(P, x, y, w, h, { frame = C.cream, pane = C.window, shutter = null, box = null, arch = false, face = null } = {}) {
  const f = w * 0.14;
  P.layer((g) => {
    if (shutter) { g.fillStyle = shutter; rrect(g, x - w / 2 - f - w * 0.42, y - f, w * 0.4, h + 2 * f, w * 0.06); rrect(g, x + w / 2 + f + w * 0.02, y - f, w * 0.4, h + 2 * f, w * 0.06); }
    g.fillStyle = frame;
    if (arch) { g.beginPath(); g.moveTo(x - w / 2 - f, y - f); g.lineTo(x - w / 2 - f, y + h - w / 2); g.arc(x, y + h - w / 2, w / 2 + f, Math.PI, 0, true); g.lineTo(x + w / 2 + f, y - f); g.closePath(); g.fill(); }
    else rrect(g, x - w / 2 - f, y - f, w + 2 * f, h + 2 * f, f * 0.6);
  }, frame, { lip: 0.8, depth: 0.7 });
  P.draw((g) => {
    const gr = g.createLinearGradient(x, y, x, y + h); gr.addColorStop(0, mix(pane, '#fff2c0', 0.4)); gr.addColorStop(1, pane);
    g.fillStyle = gr;
    if (arch) { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y + h - w / 2); g.arc(x, y + h - w / 2, w / 2, Math.PI, 0, true); g.lineTo(x + w / 2, y); g.closePath(); g.fill(); }
    else g.fillRect(x - w / 2, y, w, h);
    if (face) face(g, x, y, w, h);
    g.fillStyle = shade(frame, -0.45);
    g.fillRect(x - f * 0.25, y, f * 0.5, h); g.fillRect(x - w / 2, y + h * 0.5 - f * 0.25, w, f * 0.5);
  });
  P.glow((g) => { if (arch) { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y + h - w / 2); g.arc(x, y + h - w / 2, w / 2, Math.PI, 0, true); g.lineTo(x + w / 2, y); g.closePath(); g.fill(); } else g.fillRect(x - w / 2, y, w, h); });
  if (box) P.layer((g) => {
    g.fillStyle = box; rrect(g, x - w / 2 - f * 1.4, y - f - h * 0.2, w + f * 2.8, h * 0.18, f * 0.3);
    for (let k = 0; k < 3; k++) rosette(g, x - w * 0.36 + k * w * 0.36, y - f + h * 0.02, w * 0.17, 5, k % 2 ? C.pink : C.red, C.gold);
  }, box, { lip: 0.7, depth: 0.6 });
}
/** An arched plank door with a folk heart. */
export function doorAt(P, x, w, h, col = C.cobalt) {
  P.layer((g) => { g.beginPath(); g.moveTo(x - w / 2, -0.1); g.lineTo(x - w / 2, h - w / 2); g.arc(x, h - w / 2, w / 2, Math.PI, 0, true); g.lineTo(x + w / 2, -0.1); g.closePath(); g.fill(); }, col, { rim: 0.9, lip: 0.7, depth: 0.8 });
  P.draw((g) => {
    g.fillStyle = rgba(shade(col, -0.5), 0.6);
    for (const f of [-0.22, 0.22]) g.fillRect(x + f * w - w * 0.02, 0, w * 0.04, h - w * 0.4);
    g.fillStyle = C.cream; heart(g, x, h * 0.62, w * 0.28);
    g.fillStyle = C.gold; g.beginPath(); g.arc(x + w * 0.3, h * 0.38, w * 0.06, 0, TAU); g.fill();
  });
}
/** A folk panel: a framed board with a rosette and two tulips (between windows, under the gable). */
function folkPanel(P, x, y, w, h, base, acc) {
  P.layer((g) => { g.fillStyle = base; rrect(g, x - w / 2, y, w, h, Math.min(w, h) * 0.2); }, base, { lip: 0.8, depth: 0.7 });
  P.layer((g) => {
    rosette(g, x, y + h * 0.58, Math.min(w, h) * 0.3, 7, acc[0], acc[1], acc[2]);
    tulip(g, x - w * 0.3, y + h * 0.1, h * 0.42, acc[1], C.leaf); tulip(g, x + w * 0.3, y + h * 0.1, h * 0.42, acc[1], C.leaf);
  }, acc[0], { lip: 0.7, depth: 0.55 });
}

/**
 * A house front or side wall: a two-tone painted base with a plinth, rows of framed lit windows with shutters and
 * flower boxes, a door, folk panels and a rickrack band under the eave. o = { wall, trim, shutter, door, accents,
 * floors, cols, doorAt (x fraction or null), band }.
 */
export function paintWall(o) {
  return (P) => {
    const { box, r } = P, W = box.w, H = box.h, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(o.wall, 0.07), shade(o.wall, -0.08), 0.5); P.felt(0.8);
    // a faint diaper print over the plaster: small diamonds of a lighter tone
    P.draw((g) => { g.fillStyle = rgba(shade(o.wall, 0.22), 0.35); const s = Math.max(0.5, W / 9); for (let y = box.y0 + s; y < box.y1; y += s) for (let x = box.x0 + ((y / s) % 2) * s / 2; x < box.x1; x += s) { g.beginPath(); g.moveTo(x, y - s * 0.16); g.lineTo(x + s * 0.12, y); g.lineTo(x, y + s * 0.16); g.lineTo(x - s * 0.12, y); g.fill(); } });
    P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, W + 2, H * 0.09 + 1), shade(o.wall, -0.3), { lip: 0.8, depth: 0.8 });   // plinth
    if (o.band !== false) P.layer((g) => { g.fillStyle = o.trim; rickrack(g, box.x0 - 0.1, box.x1 + 0.1, box.y1 - H * 0.06, H * 0.035, Math.round(W / 0.45)); }, o.trim, { lip: 0.6, depth: 0.6 });
    const floors = o.floors || 1, cols = o.cols || 2;
    const fh = (H * 0.86) / floors, ww = Math.min(W / cols * 0.42, fh * 0.42), wh = ww * 1.3;
    const doorX = o.doorAt == null ? null : box.x0 + W * o.doorAt;
    for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) {
      const x = box.x0 + W * (c + 0.5) / cols, y = box.y0 + H * 0.12 + f * fh + (fh - wh) * 0.42;
      if (f === 0 && doorX != null && Math.abs(x - doorX) < W / cols * 0.6) continue;
      windowAt(P, x, y, ww, wh, { frame: C.cream, shutter: o.shutter, box: f === 0 || r() < 0.4 ? o.box || shade(o.shutter || o.trim, -0.15) : null, arch: !!o.arch });
    }
    if (doorX != null) doorAt(P, doorX, Math.min(W * 0.22, fh * 0.5), fh * 0.72, o.door || C.cobalt);
    if (o.panel && floors > 1) folkPanel(P, cx, box.y0 + H * 0.12 + fh - fh * 0.12, W * 0.3, fh * 0.2, o.trim, [C.cream, C.red, C.gold]);
    P.innerShade(shade(o.wall, -0.6), { alpha: 0.28, blurPx: 10 });
  };
}
/** A gable end: the wall print below and a big folk rosette in the triangle. */
export function paintGable(o, wallH) {
  return (P) => {
    const { box } = P, W = box.w, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(o.wall, 0.04), shade(o.wall, -0.12), 0.5); P.felt(0.8);
    P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, W + 2, wallH * 0.1 + 1), shade(o.wall, -0.3), { lip: 0.8, depth: 0.8 });
    P.layer((g) => { g.fillStyle = o.trim; g.fillRect(box.x0 - 1, wallH - 0.12, W + 2, 0.24); }, o.trim, { lip: 0.6, depth: 0.6 });
    const ww = Math.min(W * 0.2, wallH * 0.24);
    const n = W > 3.4 ? 2 : 1;
    for (let k = 0; k < n; k++) windowAt(P, box.x0 + W * (k + 0.5) / n, wallH * 0.36, ww, ww * 1.25, { frame: C.cream, shutter: o.shutter });
    const rh = box.y1 - wallH;
    if (rh > 0.6) P.layer((g) => rosette(g, cx, wallH + rh * 0.38, Math.min(rh * 0.3, W * 0.18), 8, o.accent || C.red, C.gold, C.cream), o.accent || C.red, { lip: 0.7, depth: 0.6 });
    P.innerShade(shade(o.wall, -0.6), { alpha: 0.3, blurPx: 10 });
  };
}
/** A roof slope: scalloped shingle rows from the eave up, a dark ridge strip. */
export function paintRoof(col, rows = 5) {
  return (P) => {
    const { box } = P;
    P.gradient(shade(col, 0.06), shade(col, -0.12), 0); P.felt(0.7);
    scallopTiles(P, box, { color: col, rows });
    P.layer((g) => g.fillRect(box.x0 - 1, box.y1 - box.h * 0.07, box.w + 2, box.h * 0.07 + 1), shade(col, -0.35), { rim: 0.8 });
    P.innerShade(shade(col, -0.6), { alpha: 0.22, blurPx: 8 });
  };
}
/** A plank roof (barn): long boards with dark gaps. */
export function paintBoardRoof(col) {
  return (P) => {
    const { box, r } = P, n = Math.max(4, Math.round(box.w / 0.55)), w = box.w / n;
    P.fill(shade(col, -0.35));
    P.layer((g) => { for (let i = 0; i < n; i++) { g.fillStyle = shade(col, (r() - 0.5) * 0.18); rrect(g, box.x0 + i * w + w * 0.06, box.y0 - 0.2, w * 0.88, box.h + 0.4, w * 0.2); } }, col, { lip: 0.8, depth: 0.7 });
    P.draw((g) => { g.fillStyle = rgba(shade(col, -0.45), 0.5); for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) g.fillRect(box.x0 + i * w + w * (0.3 + k * 0.35), box.y0 + box.h * (0.1 + r() * 0.6), w * 0.06, box.h * 0.25); });
    P.innerShade(shade(col, -0.6), { alpha: 0.3, blurPx: 8 });
  };
}

// ---- the barn, the silo, the windmill -------------------------------------------------------------------------------
export function paintBarnFront(wallH) {
  return (P) => {
    const { box } = P, W = box.w, cx = (box.x0 + box.x1) / 2, col = C.barn;
    P.gradient(shade(col, 0.06), shade(col, -0.1), 0.5); P.felt(0.8);
    P.draw((g) => { g.fillStyle = rgba(shade(col, -0.35), 0.55); for (let x = box.x0 + 0.35; x < box.x1; x += 0.42) g.fillRect(x, box.y0, 0.05, wallH); });   // boards
    const dw = W * 0.46, dh = wallH * 0.78;
    P.layer((g) => { g.fillStyle = C.creamB; g.fillRect(cx - dw / 2 - 0.16, 0, dw + 0.32, dh + 0.16); }, C.creamB, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = C.barnDeep; g.fillRect(cx - dw / 2, 0, dw / 2 - 0.05, dh); g.fillRect(cx + 0.05, 0, dw / 2 - 0.05, dh); }, C.barnDeep, { lip: 0.5, depth: 0.6 });
    P.layer((g) => {   // the white X braces
      g.fillStyle = C.creamB;
      for (const sx of [-1, 1]) {
        const x0 = cx + (sx < 0 ? -dw / 2 : 0.05), x1 = x0 + dw / 2 - 0.05, t = 0.16;
        g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 + t, 0); g.lineTo(x1, dh - t); g.lineTo(x1, dh); g.lineTo(x1 - t, dh); g.lineTo(x0, t); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(x1, 0); g.lineTo(x1 - t, 0); g.lineTo(x0, dh - t); g.lineTo(x0, dh); g.lineTo(x0 + t, dh); g.lineTo(x1, t); g.closePath(); g.fill();
      }
    }, C.creamB, { lip: 0.6, depth: 0.55 });
    const rh = box.y1 - wallH;
    if (rh > 0.5) {   // the hay loft: a cream gable panel with a big rosette and a lit loft door
      P.layer((g) => { g.fillStyle = C.creamB; g.beginPath(); g.moveTo(box.x0 + W * 0.1, wallH + 0.15); g.lineTo(cx, box.y1 - rh * 0.12); g.lineTo(box.x1 - W * 0.1, wallH + 0.15); g.closePath(); g.fill(); }, C.creamB, { lip: 0.8 });
      P.layer((g) => rosette(g, cx, wallH + rh * 0.42, rh * 0.26, 8, C.red, C.gold, C.cream), C.red, { lip: 0.7, depth: 0.6 });
      P.layer((g) => { tulip(g, cx - W * 0.22, wallH + 0.3, rh * 0.38, C.cobalt, C.leaf); tulip(g, cx + W * 0.22, wallH + 0.3, rh * 0.38, C.cobalt, C.leaf); }, C.leaf, { lip: 0.6, depth: 0.5 });
    }
    P.innerShade(shade(col, -0.6), { alpha: 0.3, blurPx: 10 });
  };
}
export function paintSiloWall(i) {
  return (P) => {
    const { box } = P, W = box.w, H = box.h, cx = (box.x0 + box.x1) / 2;
    const base = i % 2 ? C.sky : shade(C.sky, -0.08);
    P.gradient(shade(base, 0.08), shade(base, -0.08), 0.5); P.felt(0.8);
    const n = Math.round(H / 1.1);
    P.layer((g) => { g.fillStyle = C.cream; for (let k = 1; k < n; k++) g.fillRect(box.x0 - 1, box.y0 + k * H / n - 0.07, W + 2, 0.14); }, C.cream, { lip: 0.5, depth: 0.5 });
    P.layer((g) => { for (let k = 0; k < n; k++) { const y = box.y0 + (k + 0.5) * H / n; g.fillStyle = C.cream; g.beginPath(); g.moveTo(cx, y - 0.4); g.lineTo(cx + W * 0.32, y); g.lineTo(cx, y + 0.4); g.lineTo(cx - W * 0.32, y); g.closePath(); g.fill(); } }, C.cream, { lip: 0.6, depth: 0.6 });
    P.layer((g) => { for (let k = 0; k < n; k++) { const y = box.y0 + (k + 0.5) * H / n; rosette(g, cx, y, 0.24, 6, k % 2 ? C.gold : C.red, C.cobalt); } }, C.gold, { lip: 0.6, depth: 0.5 });
    P.innerShade(shade(base, -0.6), { alpha: 0.25, blurPx: 8 });
  };
}
export function paintSiloRoof() {
  return (P) => {
    const { box } = P; P.gradient(shade(C.cream, 0.04), shade(C.cream, -0.12), 0); P.felt(0.7);
    P.draw((g) => { g.fillStyle = rgba(C.stoneB, 0.8); for (let k = 1; k < 4; k++) g.fillRect(box.x0 - 1, box.y0 + box.h * k / 4, box.w + 2, 0.06); });
    P.innerShade(shade(C.cream, -0.6), { alpha: 0.3, blurPx: 8 });
  };
}
export function paintMillBody() {
  return (P) => {
    const { box } = P, W = box.w, H = box.h, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(C.creamB, 0.04), shade(C.creamB, -0.1), 0.5); P.felt(0.9);
    P.layer((g) => { g.fillStyle = C.timber; for (const y of [H * 0.32, H * 0.66]) g.fillRect(box.x0 - 1, box.y0 + y, W + 2, 0.18); }, C.timber, { lip: 0.6, depth: 0.6 });
    P.layer((g) => { for (const y of [H * 0.16, H * 0.49, H * 0.82]) { g.fillStyle = C.timber; heart(g, cx, box.y0 + y, 0.5); } }, C.timber, { lip: 0.6, depth: 0.5 });
    P.layer((g) => { g.beginPath(); g.moveTo(cx - W * 0.17, 0); g.lineTo(cx - W * 0.17, H * 0.2); g.arc(cx, H * 0.2, W * 0.17, Math.PI, 0, true); g.lineTo(cx + W * 0.17, 0); g.closePath(); g.fill(); }, C.barn, { rim: 0.8, lip: 0.6 });
    P.innerShade(shade(C.creamB, -0.6), { alpha: 0.3, blurPx: 10 });
  };
}
/** The four lattice sails of the windmill on one card (the hub at the origin of its outline). */
export function paintSails() {
  return (P) => {
    const { box } = P;
    P.fill(C.cream); P.felt(0.6);
    P.draw((g) => {   // lattice: timber rails over pale cloth
      g.strokeStyle = C.timber; g.lineWidth = 0.09;
      for (let a = 0; a < 4; a++) {
        g.save(); g.rotate(a * Math.PI / 2 + Math.PI / 4);
        for (let k = 0.9; k < 4.4; k += 0.55) { g.beginPath(); g.moveTo(k, -0.42); g.lineTo(k, 0.42); g.stroke(); }
        g.lineWidth = 0.14; g.beginPath(); g.moveTo(0.3, 0); g.lineTo(4.5, 0); g.stroke(); g.lineWidth = 0.09;
        g.restore();
      }
    });
    P.layer((g) => rosette(g, 0, 0, 0.85, 8, C.red, C.gold, C.cream), C.red, { lip: 0.8 });
    P.innerShade(shade(C.cream, -0.6), { alpha: 0.2, blurPx: 6 });
  };
}

// ---- trees and green things -----------------------------------------------------------------------------------------
/** A folk orchard tree: a scalloped green crown, a fat trunk with limbs, fat leaves in two greens, then fruit or
 *  blossom rosettes (apples, pears, cherry blossom: never autumn red leaves). */
export function paintFolkTree({ leaf = C.leaf, fruit = C.red, bloom = null, trunk = C.bark, kind = 'fruit' } = {}) {
  return (P) => {
    const { box, r } = P, cx = (box.x0 + box.x1) / 2, cy0 = box.y0 + box.h * 0.26, rx = box.w / 2, ry = (box.y1 - cy0) / 2, cy = cy0 + ry;
    P.gradient(shade(leaf, 0.14), shade(leaf, -0.12), 0.6); P.felt(1);
    // inner panel: a lighter scalloped crown inside the outer one (the darker outer band, the lighter inner panel)
    P.layer((g) => { g.fillStyle = shade(leaf, 0.12); const n = 9; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, w = 1 + 0.08 * Math.cos(a * n); const x = cx + Math.cos(a) * rx * 0.74 * w, y = cy + Math.sin(a) * ry * 0.74 * w; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); }, shade(leaf, 0.12), { lip: 0.8, rim: 0.6 });
    const T = box.w * 0.15, sy = cy0 + ry * 0.25, tips = [];
    P.layer((g) => {
      fillLimb(g, cx, box.y0 - 0.2, cx, (box.y0 + sy) / 2, cx, sy, T, T * 0.55);
      for (let i = 0; i < 5; i++) { const a = (i / 4 - 0.5) * 2.0 + (r() - 0.5) * 0.2, ex = cx + Math.sin(a) * rx * 0.66, ey = sy + Math.cos(a) * ry * 1.25; fillLimb(g, cx, sy, cx + (ex - cx) * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.34, T * 0.1); tips.push([ex, ey, Math.atan2(ey - sy, ex - cx)]); }
    }, trunk, { lip: 0.8 });
    const L = box.w * 0.15, placed = tips.map(([x, y, a]) => ({ x, y, a }));
    for (let guard = 0; placed.length < 18 && guard < 500; guard++) {
      const ang = r() * TAU, rr = Math.sqrt(r()) * 0.84, x = cx + Math.cos(ang) * rx * rr, y = cy + Math.sin(ang) * ry * rr;
      if (Math.abs(x - cx) < T * 0.7 && y < sy + ry * 0.2) continue;
      if (placed.some((q) => Math.hypot(q.x - x, q.y - y) < L * 0.85)) continue;
      placed.push({ x, y, a: r() * TAU });
    }
    const tones = [shade(leaf, -0.25), mix(leaf, C.olive, 0.5), shade(leaf, 0.28)];
    P.layer((g) => placed.forEach((q, i) => { g.fillStyle = tones[i % 3]; fillLeaf(g, q.x, q.y, L * (0.85 + r() * 0.3), q.a, 0.42); }), tones[0], { lip: 0.7, depth: 0.8 });
    if (kind === 'blossom') P.layer((g) => placed.forEach((q, i) => { if (i % 2) return; rosette(g, q.x + L * 0.3, q.y + L * 0.2, L * 0.5, 5, bloom || C.pink, C.cream); }), bloom || C.pink, { lip: 0.7, depth: 0.6 });
    else P.layer((g) => placed.forEach((q, i) => { if (i % 2 === 0) return; g.fillStyle = fruit; g.beginPath(); g.arc(q.x + L * 0.25, q.y - L * 0.2, L * 0.27, 0, TAU); g.fill(); }), fruit, { lip: 0.9, depth: 0.7 });
    P.draw((g) => { g.fillStyle = rgba('#fff4d0', 0.75); placed.forEach((q, i) => { if (i % 2 === 0 || kind === 'blossom') return; g.beginPath(); g.arc(q.x + L * 0.17, q.y - L * 0.12, L * 0.07, 0, TAU); g.fill(); }); });
    P.innerShade(shade(leaf, -0.65), { alpha: 0.28, blurPx: 12 });
  };
}
/** A folk pine: dark tiers laid bottom up, each with a pale scalloped lower edge, cream flower sprigs printed on them. */
export function paintFolkPine({ leaf = C.pine, flower = C.cream, accent = C.pink, tiers = 4 } = {}) {
  return (P) => {
    const { box, r } = P, cx = (box.x0 + box.x1) / 2, H = box.h, W = box.w;
    P.fill(shade(leaf, -0.18)); P.felt(1);
    P.layer((g) => g.fillRect(cx - W * 0.07, box.y0 - 0.2, W * 0.14, H * 0.22), C.bark, { lip: 0.6 });
    for (let k = 0; k < tiers; k++) {
      const yb = box.y0 + H * (0.12 + k * 0.2), top = Math.min(box.y1 + 0.1, yb + H * 0.42), hw = W * 0.5 * (1 - k * 0.2);
      const n = Math.max(3, Math.round(hw * 2 / 0.55)), sw = hw * 2.1 / n, dep = sw * 0.3;
      P.layer((g) => {
        g.beginPath(); g.moveTo(cx - hw * 1.05, yb + dep);
        for (let i = 0; i < n; i++) { const x0 = cx - hw * 1.05 + i * sw; g.quadraticCurveTo(x0 + sw / 2, yb - dep * 1.4, x0 + sw, yb + dep); }
        g.lineTo(cx, top); g.closePath(); g.fill();
      }, k % 2 ? leaf : shade(leaf, 0.08), { rim: 1, lip: 0.7, depth: 0.9 });
      P.draw((g) => {   // printed sprigs and flowers on the tier
        const m = Math.max(1, Math.round(hw / 0.75));
        for (let i = 0; i < m; i++) {
          const u = m === 1 ? 0 : (i / (m - 1) - 0.5) * 1.1, x = cx + u * hw, y = yb + (top - yb) * (0.22 + r() * 0.12);
          g.fillStyle = rgba(mix(leaf, C.cream, 0.5), 0.9); fillLeaf(g, x - 0.12, y - 0.05, 0.34, Math.PI * 0.75, 0.35); fillLeaf(g, x + 0.12, y - 0.05, 0.34, Math.PI * 0.25, 0.35);
          rosette(g, x, y + 0.12, 0.2, 5, (i + k) % 3 === 0 ? accent : flower, C.gold);
        }
      });
    }
    P.innerShade(shade(leaf, -0.6), { alpha: 0.3, blurPx: 10 });
  };
}
/** A hedgerow: a long scalloped green body, a paler inner band, cream daisies along the top. */
export function paintHedge({ leaf = C.leaf, flower = C.cream } = {}) {
  return (P) => {
    const { box, r } = P;
    P.gradient(shade(leaf, 0.1), shade(leaf, -0.16), 0); P.felt(1);
    P.layer((g) => { g.fillStyle = shade(leaf, 0.16); g.beginPath(); g.moveTo(box.x0 + 0.2, box.y0 - 0.1); const n = Math.round(box.w / 0.7); for (let i = 0; i <= n; i++) { const x = box.x0 + 0.2 + (box.w - 0.4) * i / n; g.lineTo(x, box.y0 + box.h * (0.6 + 0.08 * Math.sin(i * 2.1))); } g.lineTo(box.x1 - 0.2, box.y0 - 0.1); g.closePath(); g.fill(); }, shade(leaf, 0.16), { lip: 0.8 });
    P.draw((g) => { g.fillStyle = rgba(shade(leaf, -0.3), 0.7); for (let i = 0; i < box.w * 3; i++) fillLeaf(g, box.x0 + r() * box.w, box.y0 + r() * box.h * 0.7, 0.26, r() * TAU, 0.4); });
    P.layer((g) => { const n = Math.max(2, Math.round(box.w / 0.62)); for (let i = 0; i < n; i++) rosette(g, box.x0 + box.w * (i + 0.5) / n + (r() - 0.5) * 0.15, box.y0 + box.h * (0.62 + r() * 0.2), 0.2, 6, flower, C.gold); }, flower, { lip: 0.7, depth: 0.6 });
    P.innerShade(shade(leaf, -0.6), { alpha: 0.3, blurPx: 8 });
  };
}
/** A flowering bush (a low layered card): a dark body, an inner band, folk flowers in two accents. */
export function paintFlowerBush({ leaf = C.leaf, a = C.pink, b = C.cream } = {}) {
  return (P) => {
    const { box, r } = P, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(leaf, 0.08), shade(leaf, -0.18), 0.4); P.felt(1);
    const m = P2.shape.mound(r, { w: box.w * 0.72, h: box.h * 0.7, lobes: 5, depth: 0.12 }).map(([x, y]) => [x + cx, y + box.y0]);
    P.layer(m, shade(leaf, 0.14), { rim: 0.8, lip: 0.8 });
    P.layer((g) => { const n = Math.max(3, Math.round(box.w * 1.3)); for (let i = 0; i < n; i++) rosette(g, box.x0 + box.w * (0.15 + 0.7 * r()), box.y0 + box.h * (0.25 + 0.6 * r()), Math.min(box.w, box.h) * 0.13, 6, i % 2 ? a : b, C.gold); }, a, { lip: 0.7, depth: 0.6 });
    P.innerShade(shade(leaf, -0.6), { alpha: 0.3, blurPx: 8 });
  };
}
/** A haystack fan: golden straw in rows with dark tie bands. */
export function paintHay() {
  return (P) => {
    const { box, r } = P, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(C.straw, 0.14), shade(C.straw, -0.16), 0.5); P.felt(1);
    P.draw((g) => { g.strokeStyle = rgba(shade(C.straw, -0.42), 0.7); g.lineWidth = 0.07; for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(cx + i * box.w * 0.06, box.y0); g.lineTo(cx + i * 0.02, box.y1); g.stroke(); } });
    P.layer((g) => { g.fillStyle = shade(C.straw, 0.2); for (const f of [0.32, 0.62]) g.fillRect(box.x0 - 1, box.y0 + box.h * f, box.w + 2, box.h * 0.07); }, shade(C.straw, 0.2), { lip: 0.7 });
    P.innerShade(shade(C.straw, -0.6), { alpha: 0.35, blurPx: 8 });
  };
}
/** Nested floral hill sails (the north hills): rows of folk flowers on green, a pale crest band. */
export function paintFloralHill({ ground = C.hill, k = 0, flowers = [C.red, C.orange, C.cream] } = {}) {
  return (P) => {
    const { box, r, pts } = P, base = shade(ground, -0.14 + k * 0.1);
    P.gradient(shade(base, 0.08), shade(base, -0.1), 0); P.felt(0.9);
    const rows = Math.max(3, Math.round(box.h / 1.1));
    P.layer((g) => {
      for (let j = 0; j < rows; j++) {
        const y = box.y0 + (j + 0.6) * box.h / rows, span = P2.spanAt(pts, y); if (!span) continue;
        const n = Math.max(1, Math.round((span[1] - span[0]) / 1.05));
        for (let i = 0; i < n; i++) {
          const x = span[0] + (span[1] - span[0]) * (i + 0.5 + (j % 2) * 0.25) / n;
          if (x > span[1] - 0.3) continue;
          g.fillStyle = shade(base, -0.22); g.beginPath(); g.arc(x, y, 0.46, 0, TAU); g.fill();
          rosette(g, x, y, 0.36, 6, flowers[(i + j * 2) % flowers.length], (i + j) % 2 ? C.gold : C.cream);
        }
      }
    }, flowers[0], { lip: 0.7, depth: 0.7 });
    P.innerShade(shade(base, -0.6), { alpha: 0.3, blurPx: 12 });
  };
}
/** A cream field fence: fat pickets and two rails. */
export function paintFence(col = C.creamB) {
  return (P) => {
    const { box } = P;
    P.gradient(shade(col, 0.06), shade(col, -0.14), 0.4); P.felt(0.7);
    P.draw((g) => { g.fillStyle = rgba(shade(col, -0.4), 0.45); for (let x = box.x0 + 0.1; x < box.x1; x += 0.5) g.fillRect(x, box.y0, 0.04, box.h); });
    P.innerShade(shade(col, -0.6), { alpha: 0.3, blurPx: 6 });
  };
}
/** A folk lamp post: a dark green post, a gold lantern with a lit pane, a red rosette finial. */
export function paintLamp() {
  return (P) => {
    const { box } = P, cx = (box.x0 + box.x1) / 2, H = box.h;
    P.fill(C.pine); P.felt(0.6);
    P.layer((g) => { g.fillStyle = C.gold; rrect(g, cx - 0.32, H * 0.62, 0.64, H * 0.24, 0.08); }, C.gold, { lip: 0.8 });
    P.draw((g) => { g.fillStyle = C.window; g.fillRect(cx - 0.2, H * 0.66, 0.4, H * 0.16); g.fillStyle = C.ink; g.fillRect(cx - 0.03, H * 0.66, 0.06, H * 0.16); });
    P.glow((g) => g.fillRect(cx - 0.2, H * 0.66, 0.4, H * 0.16));
    P.layer((g) => rosette(g, cx, H * 0.93, 0.26, 6, C.red, C.gold), C.red, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = C.red; rrect(g, cx - 0.3, H * 0.2, 0.6, 0.14, 0.05); g.fillStyle = C.gold; rrect(g, cx - 0.28, 0, 0.56, 0.18, 0.05); }, C.red, { lip: 0.6 });
  };
}

// ---- the train ------------------------------------------------------------------------------------------------------
/** A passenger: a round face with rosy cheeks and a hair cap or a hat, in a lit window. */
export function face(seed) {
  const hair = ['#5a3018', '#2e1c12', '#c2892e', '#7a3a1c'][seed % 4], hat = [null, C.red, C.cobalt, null, C.gold][seed % 5];
  return (g, x, y, w, h) => {
    const R = Math.min(w, h) * 0.3, fx = x + (seed % 3 - 1) * w * 0.08, fy = y + h * 0.42;
    g.fillStyle = shade(C.cobalt, -0.1); g.beginPath(); g.ellipse(fx, y, R * 1.3, R * 1.0, 0, Math.PI, 0, true); g.fill();   // shoulders
    g.fillStyle = hair; g.beginPath(); g.arc(fx, fy + R * 0.12, R * 1.08, 0, TAU); g.fill();
    g.fillStyle = C.skin; g.beginPath(); g.arc(fx, fy - R * 0.05, R * 0.86, 0, TAU); g.fill();
    if (hat) { g.fillStyle = hat; g.fillRect(fx - R * 1.15, fy + R * 0.55, R * 2.3, R * 0.25); g.fillRect(fx - R * 0.75, fy + R * 0.55, R * 1.5, R * 0.75); }
    else { g.fillStyle = hair; g.beginPath(); g.ellipse(fx, fy + R * 0.55, R * 0.95, R * 0.42, 0, 0, TAU); g.fill(); }
    g.fillStyle = C.ink; g.beginPath(); g.arc(fx - R * 0.32, fy, R * 0.12, 0, TAU); g.arc(fx + R * 0.32, fy, R * 0.12, 0, TAU); g.fill();
    g.fillStyle = rgba(C.rose, 0.8); g.beginPath(); g.arc(fx - R * 0.5, fy - R * 0.32, R * 0.17, 0, TAU); g.arc(fx + R * 0.5, fy - R * 0.32, R * 0.17, 0, TAU); g.fill();
    g.fillStyle = shade(C.rose, -0.2); g.fillRect(fx - R * 0.2, fy - R * 0.5, R * 0.4, R * 0.1);
  };
}
/** A carriage side: a cream body with a red skirt, folk band, two windows with faces, scalloped valance. */
export function paintCarSide(seed) {
  return (P) => {
    const { box, r } = P, W = box.w, H = box.h;
    P.gradient(shade(C.creamB, 0.04), shade(C.creamB, -0.1), 0.5); P.felt(0.7);
    P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, W + 2, H * 0.3 + 1), C.red, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = C.cream; for (let i = 0; i < 6; i++) heart(g, box.x0 + W * (i + 0.5) / 6, box.y0 + H * 0.15, 0.24); }, C.cream, { lip: 0.6, depth: 0.5 });
    P.layer((g) => { g.fillStyle = C.red; dotRow(g, box.x0, box.x1, box.y0 + H * 0.36, 0.06, 0.24); g.fillStyle = C.red; scallops(g, box.x0, box.x1, box.y1 - H * 0.02, 0.16); }, C.red, { lip: 0.5, depth: 0.5 });
    const ww = W * 0.3, wh = H * 0.42;
    for (let k = 0; k < 2; k++) windowAt(P, box.x0 + W * (0.27 + 0.46 * k), box.y0 + H * 0.4, ww, wh, { frame: C.redDeep, face: face(seed * 2 + k) });
    P.layer((g) => { rosette(g, box.x0 + W * 0.5, box.y0 + H * 0.6, 0.28, 6, C.red, C.gold); }, C.red, { lip: 0.6, depth: 0.5 });
    P.innerShade(shade(C.creamB, -0.6), { alpha: 0.25, blurPx: 8 });
  };
}
export function paintCarEnd() {
  return (P) => {
    const { box } = P, W = box.w, H = box.h, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(C.creamB, 0), shade(C.creamB, -0.14), 0.5); P.felt(0.7);
    P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, W + 2, H * 0.3 + 1), C.red, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = C.cobalt; rrect(g, cx - W * 0.22, box.y0 + H * 0.06, W * 0.44, H * 0.7, 0.1); }, C.cobalt, { lip: 0.7 });
    P.layer((g) => rosette(g, cx, box.y0 + H * 0.5, 0.3, 6, C.cream, C.gold), C.cream, { lip: 0.6 });
  };
}
export function paintCarRoof() {
  return (P) => {
    const { box, r } = P;
    P.gradient(shade(C.cobalt, 0.1), shade(C.cobalt, -0.1), 0); P.felt(0.7);
    P.draw((g) => { g.fillStyle = rgba(shade(C.cobalt, -0.4), 0.6); for (let y = box.y0 + 0.3; y < box.y1; y += 0.45) g.fillRect(box.x0, y, box.w, 0.06); });
    P.layer((g) => { g.fillStyle = C.navy; g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, 0.22); g.fillRect(box.x0 - 1, box.y1 - 0.21, box.w + 2, 0.22); }, C.navy, { lip: 0.5 });
    P.innerShade(shade(C.cobalt, -0.6), { alpha: 0.25, blurPx: 6 });
  };
}
export function paintLocoSide() {
  return (P) => {
    const { box } = P, W = box.w, H = box.h;
    P.gradient(shade(C.red, 0.08), shade(C.red, -0.12), 0.5); P.felt(0.8);
    P.layer((g) => { g.fillStyle = C.gold; g.fillRect(box.x0 - 1, box.y0 + H * 0.46, W + 2, H * 0.08); g.fillRect(box.x0 - 1, box.y0 + H * 0.2, W + 2, H * 0.05); }, C.gold, { lip: 0.6 });
    P.layer((g) => { g.fillStyle = C.cream; for (let i = 0; i < 5; i++) heart(g, box.x0 + W * (0.12 + i * 0.19), box.y0 + H * 0.34, 0.24); }, C.cream, { lip: 0.6, depth: 0.5 });
    P.layer((g) => { for (let i = 0; i < 3; i++) rosette(g, box.x0 + W * (0.2 + i * 0.3), box.y0 + H * 0.72, 0.36, 7, C.cream, C.gold, C.red); }, C.cream, { lip: 0.7, depth: 0.6 });
    P.innerShade(shade(C.red, -0.6), { alpha: 0.3, blurPx: 8 });
  };
}
export function paintCab(seed) {
  return (P) => {
    const { box } = P, W = box.w, H = box.h;
    P.gradient(shade(C.red, 0.06), shade(C.red, -0.14), 0.5); P.felt(0.8);
    P.layer((g) => g.fillRect(box.x0 - 1, box.y0 + H * 0.3, W + 2, 0.12), C.gold, { lip: 0.6 });
    windowAt(P, (box.x0 + box.x1) / 2, box.y0 + H * 0.48, W * 0.5, H * 0.34, { frame: C.gold, face: face(seed) });
    P.innerShade(shade(C.red, -0.6), { alpha: 0.3, blurPx: 8 });
  };
}
/** The engine's round front: a cream disc with a red ring, a gold rosette and a lamp. */
export function paintLocoFace() {
  return (P) => {
    const { box } = P, cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2, R = box.w / 2;
    P.fill(C.redDeep); P.felt(0.6);
    P.layer((g) => { g.fillStyle = C.cream; g.beginPath(); g.arc(cx, cy, R * 0.8, 0, TAU); g.fill(); }, C.cream, { lip: 0.8 });
    P.layer((g) => rosette(g, cx, cy, R * 0.55, 8, C.red, C.gold, C.cream), C.red, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = C.gold; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.arc(cx + Math.cos(a) * R * 0.9, cy + Math.sin(a) * R * 0.9, R * 0.05, 0, TAU); g.fill(); } }, C.gold, { lip: 0.5 });
  };
}
/** A wheel: a red disc, cream spokes and rim, a gold hub. */
export function paintWheel() {
  return (P) => {
    const { box } = P, cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2, R = box.w / 2;
    P.fill(C.red); P.felt(0.5);
    P.layer((g) => { g.fillStyle = C.cream; g.beginPath(); g.arc(cx, cy, R * 0.98, 0, TAU); g.arc(cx, cy, R * 0.76, 0, TAU, true); g.fill(); for (let k = 0; k < 8; k++) { g.save(); g.translate(cx, cy); g.rotate(k * Math.PI / 4); g.fillRect(-R * 0.06, 0, R * 0.12, R * 0.8); g.restore(); } }, C.cream, { lip: 0.6 });
    P.layer((g) => { g.fillStyle = C.gold; g.beginPath(); g.arc(cx, cy, R * 0.22, 0, TAU); g.fill(); }, C.gold, { lip: 0.6 });
  };
}

// ---- the station, the clock tower, the quay ------------------------------------------------------------------------
export function paintStationFront(wallH) {
  return (P) => {
    const { box } = P, W = box.w, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(C.creamB, 0.05), shade(C.creamB, -0.08), 0.5); P.felt(0.8);
    P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, W + 2, wallH * 0.12 + 1), C.red, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = C.red; for (let i = 0; i < Math.round(W / 0.6); i++) heart(g, box.x0 + (i + 0.5) * 0.6, wallH * 0.92, 0.22); }, C.red, { lip: 0.6, depth: 0.5 });
    const n = Math.max(3, Math.round(W / 2.2));
    for (let i = 0; i < n; i++) {
      const x = box.x0 + W * (i + 0.5) / n;
      if (i === Math.floor(n / 2)) { doorAt(P, x, Math.min(1.6, W / n * 0.6), wallH * 0.72, C.red); continue; }
      windowAt(P, x, wallH * 0.24, Math.min(1.1, W / n * 0.45), wallH * 0.48, { frame: C.redDeep, arch: true });
    }
    P.layer((g) => { g.fillStyle = C.cobalt; rrect(g, cx - W * 0.16, wallH * 0.8, W * 0.32, wallH * 0.12, 0.08); }, C.cobalt, { lip: 0.7 });
    P.draw((g) => { g.fillStyle = C.cream; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(cx - W * 0.13 + i * W * 0.0325, wallH * 0.86, 0.07, 0, TAU); g.fill(); } });
    P.innerShade(shade(C.creamB, -0.6), { alpha: 0.25, blurPx: 10 });
  };
}
/** The clock face card for the tower. */
export function paintClock() {
  return (P) => {
    const { box } = P, cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2, R = box.w / 2;
    P.fill(C.gold); P.felt(0.5);
    P.layer((g) => { g.fillStyle = C.creamB; g.beginPath(); g.arc(cx, cy, R * 0.84, 0, TAU); g.fill(); }, C.creamB, { lip: 0.8 });
    P.draw((g) => {
      g.fillStyle = C.ink; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.arc(cx + Math.cos(a) * R * 0.68, cy + Math.sin(a) * R * 0.68, R * (k % 3 ? 0.04 : 0.07), 0, TAU); g.fill(); }
      g.strokeStyle = C.ink; g.lineCap = 'round'; g.lineWidth = R * 0.08; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * 0.36, cy + R * 0.12); g.stroke();
      g.lineWidth = R * 0.06; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx - R * 0.1, cy + R * 0.58); g.stroke();
      g.fillStyle = C.red; g.beginPath(); g.arc(cx, cy, R * 0.08, 0, TAU); g.fill();
    });
  };
}
/** Stone masonry with a coping band (the quay wall, the viaduct): block courses in three tones, a folk frieze. */
export function paintMasonry({ stone = C.stone, frieze = true, arches = null } = {}) {
  return (P) => {
    const { box, r } = P, ch = 0.55;
    P.fill(shade(stone, -0.32)); P.felt(0.8);
    P.layer((g) => {
      for (let y = box.y0, row = 0; y < box.y1; y += ch, row++) {
        const bw = 1.1 + (row % 2) * 0.3;
        for (let x = box.x0 - (row % 2) * bw * 0.5; x < box.x1; x += bw) { g.fillStyle = shade(stone, (r() - 0.5) * 0.2); rrect(g, x + 0.05, y + 0.05, bw - 0.1, ch - 0.1, 0.08); }
      }
    }, stone, { lip: 0.6, depth: 0.5 });
    if (arches) P.layer((g) => { g.fillStyle = shade(stone, 0.12); for (const [ax, aw, ah] of arches) { g.beginPath(); g.arc(ax, ah, aw / 2 + 0.35, Math.PI, 0, true); g.lineTo(ax + aw / 2, ah); g.arc(ax, ah, aw / 2, 0, Math.PI, false); g.closePath(); g.fill(); } }, shade(stone, 0.12), { lip: 0.8 });
    if (frieze) {
      P.layer((g) => g.fillRect(box.x0 - 1, box.y1 - 0.75, box.w + 2, 0.76), C.creamB, { lip: 0.8 });
      P.layer((g) => { g.fillStyle = C.red; const n = Math.round(box.w / 0.7); for (let i = 0; i < n; i++) heart(g, box.x0 + (i + 0.5) * box.w / n, box.y1 - 0.38, 0.26); }, C.red, { lip: 0.5, depth: 0.5 });
    }
    P.innerShade(shade(stone, -0.6), { alpha: 0.25, blurPx: 10 });
  };
}

// ---- small life and props ------------------------------------------------------------------------------------------
/** A person in a crowd (station travellers, a farmer): one cut, printed in layers (drawnPiece). */
export function person(seed) {
  const r = P2.rng(seed), coat = [C.cobalt, C.red, C.purple, C.teal, C.mustard][seed % 5], hat = [C.ink, C.red, C.gold, C.cream][seed % 4];
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); P2.draw2.rect(g, -0.16, 0, 0.12, 0.5, 0.04); P2.draw2.rect(g, 0.04, 0, 0.12, 0.5, 0.04);
    g.fillStyle = ink(coat); P2.draw2.poly(g, [[-0.36, 0.4], [0.36, 0.4], [0.24, 1.25], [-0.24, 1.25]]);
    g.fillStyle = ink(C.skin); P2.draw2.ell(g, 0, 1.45, 0.22, 0.23);
    g.fillStyle = ink(hat); P2.draw2.rect(g, -0.3, 1.58, 0.6, 0.08, 0.03); P2.draw2.rect(g, -0.18, 1.6, 0.36, 0.22, 0.05);
    g.fillStyle = ink(C.cream, 'print'); P2.draw2.rect(g, -0.04, 0.5, 0.08, 0.7);
    g.fillStyle = ink(C.ink, 'print'); P2.draw2.ell(g, -0.07, 1.47, 0.025, 0.03); P2.draw2.ell(g, 0.07, 1.47, 0.025, 0.03);
    if (r() < 0.5) { g.fillStyle = ink(C.timber); P2.draw2.rect(g, 0.3, 0.3, 0.32, 0.26, 0.04); }
  }, { w: 1.4, h: 1.9, name: `person ${seed}` });
}
/** A sheep: a cream fleece cloud, a dark face, stub legs. */
export function sheep(seed) {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); P2.draw2.rect(g, -0.36, 0, 0.12, 0.38, 0.04); P2.draw2.rect(g, 0.22, 0, 0.12, 0.38, 0.04);
    g.fillStyle = ink(C.creamB); for (const [x, y, rr] of [[-0.3, 0.6, 0.3], [0, 0.66, 0.34], [0.3, 0.6, 0.3], [-0.12, 0.48, 0.28], [0.16, 0.48, 0.28]]) P2.draw2.ell(g, x, y, rr, rr * 0.85);
    g.fillStyle = ink(C.ink); P2.draw2.ell(g, seed % 2 ? 0.62 : -0.62, 0.7, 0.18, 0.15);
    g.fillStyle = ink(C.pink, 'print'); P2.draw2.ell(g, seed % 2 ? 0.66 : -0.66, 0.64, 0.05, 0.03);
  }, { w: 1.7, h: 1.1, name: `sheep ${seed}` });
}
/** A sailing boat: a red hull with a folk band, a mast and a striped sail. */
export function sailboat(seed) {
  const sail = [C.creamB, C.cream][seed % 2], stripe = [C.red, C.cobalt][seed % 2];
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(stripe); P2.draw2.poly(g, [[-1.3, 0.45], [1.3, 0.45], [0.9, 0], [-0.9, 0]]);
    g.fillStyle = ink(C.timber); P2.draw2.rect(g, -0.06, 0.4, 0.12, 2.1);
    g.fillStyle = ink(sail); P2.draw2.poly(g, [[0.03, 0.7], [0.03, 2.45], [1.05, 0.72]]);
    g.fillStyle = ink(sail); P2.draw2.poly(g, [[-0.03, 0.8], [-0.03, 2.2], [-0.85, 0.82]]);
    g.fillStyle = ink(stripe, 'print'); P2.draw2.poly(g, [[0.08, 1.3], [0.08, 1.62], [0.62, 1.12], [0.48, 1.0]]);
    g.fillStyle = ink(C.cream, 'print'); for (let i = 0; i < 5; i++) P2.draw2.ell(g, -0.8 + i * 0.4, 0.24, 0.07, 0.07);
    g.fillStyle = ink(C.gold); P2.draw2.poly(g, [[0.04, 2.4], [0.04, 2.7], [0.42, 2.55]]);
  }, { w: 2.8, h: 2.8, name: `sailboat ${seed}` });
}
/** A rowing boat or a fishing boat on the water. */
export function rowboat(seed) {
  const hull = [C.cobalt, C.teal, C.red][seed % 3];
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(hull); P2.draw2.poly(g, [[-1.1, 0.5], [1.1, 0.5], [0.8, 0], [-0.8, 0]]);
    g.fillStyle = ink(C.cream, 'print'); P2.draw2.rect(g, -1.0, 0.33, 2.0, 0.08);
    g.fillStyle = ink(C.red, 'print'); for (let i = 0; i < 4; i++) P2.draw2.ell(g, -0.6 + i * 0.4, 0.18, 0.06, 0.06);
    if (seed % 2) { g.fillStyle = ink(C.creamB); P2.draw2.rect(g, -0.3, 0.45, 0.7, 0.45, 0.05); g.fillStyle = ink(C.red); P2.draw2.poly(g, [[-0.4, 0.88], [0.5, 0.88], [0.05, 1.12]]); }
  }, { w: 2.4, h: 1.3, name: `rowboat ${seed}` });
}
/** Crates and a barrel on the quay. */
export function cargo(seed) {
  return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.timber); P2.draw2.rect(g, -0.9, 0, 0.8, 0.7, 0.04);
    g.fillStyle = ink(C.mustard); P2.draw2.rect(g, -0.1, 0, 0.6, 0.55, 0.04);
    g.fillStyle = ink(C.wood_); P2.draw2.ell(g, 0.72, 0.36, 0.26, 0.36); P2.draw2.rect(g, 0.48, 0, 0.48, 0.5);
    g.fillStyle = ink(shade(C.timber, -0.3), 'print'); P2.draw2.rect(g, -0.9, 0.32, 0.8, 0.06); P2.draw2.rect(g, -0.52, 0, 0.06, 0.7);
    g.fillStyle = ink(C.red, 'print'); heart(g, 0.2, 0.28, 0.22);
    g.fillStyle = ink(C.ink, 'print'); P2.draw2.rect(g, 0.48, 0.12, 0.48, 0.04); P2.draw2.rect(g, 0.48, 0.4, 0.48, 0.04);
  }, { w: 2.1, h: 0.9, name: `cargo ${seed}` });
}
/** Bunting on a string between two posts. */
export function paintBunting() {
  return (P) => {
    const { box } = P;
    P.fill(C.timber); P.felt(0.5);
    P.layer((g) => { const cols = [C.red, C.gold, C.cobalt, C.cream, C.teal]; const n = Math.round((box.w - 0.4) / 0.42); for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; const x = box.x0 + 0.25 + i * 0.42; g.beginPath(); g.moveTo(x, box.y1 - 0.1); g.lineTo(x + 0.36, box.y1 - 0.1); g.lineTo(x + 0.18, box.y1 - 0.62); g.closePath(); g.fill(); } }, C.red, { lip: 0.5 });
  };
}

// ---- the unfinished map: white card printed only in umber engraving ----------------------------------------------
const engrave = (P, fn) => P.draw((g) => { g.strokeStyle = rgba(C.mapLine, 0.85); g.fillStyle = rgba(C.mapLine, 0.85); g.lineWidth = 0.06; g.lineCap = 'round'; fn(g); });
export function paintEngravedWall({ cols = 2, floors = 1 } = {}) {
  return (P) => {
    const { box } = P, W = box.w, H = box.h;
    P.gradient(shade(C.map, 0.03), shade(C.map, -0.07), 0.5); P.felt(0.8);
    engrave(P, (g) => {
      for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) { const x = box.x0 + W * (c + 0.5) / cols, y = box.y0 + H * (0.2 + f * 0.8 / floors), w = Math.min(0.8, W / cols * 0.4); g.strokeRect(x - w / 2, y, w, w * 1.3); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + w * 1.3); g.moveTo(x - w / 2, y + w * 0.65); g.lineTo(x + w / 2, y + w * 0.65); g.stroke(); }
      for (let y = box.y0 + 0.3; y < box.y1; y += 0.5) { g.globalAlpha = 0.25; g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y); g.stroke(); }
      g.globalAlpha = 1; g.lineWidth = 0.08; g.strokeRect(box.x0 + 0.05, box.y0 + 0.02, W - 0.1, H - 0.07);
    });
    P.innerShade(shade(C.map, -0.5), { alpha: 0.2, blurPx: 8 });
  };
}
export function paintEngravedRoof() {
  return (P) => {
    const { box } = P;
    P.gradient(shade(C.map, 0.02), shade(C.map, -0.08), 0); P.felt(0.7);
    engrave(P, (g) => { for (let y = box.y0 + 0.4; y < box.y1; y += 0.45) { for (let x = box.x0 + ((y * 3) % 1) * 0.4; x < box.x1; x += 0.4) { g.beginPath(); g.arc(x, y, 0.2, Math.PI, 0, false); g.stroke(); } } });
    P.innerShade(shade(C.map, -0.5), { alpha: 0.2, blurPx: 8 });
  };
}
export function paintEngravedTree() {
  return (P) => {
    const { box, r } = P, cx = (box.x0 + box.x1) / 2;
    P.gradient(shade(C.map, 0.03), shade(C.map, -0.07), 0.5); P.felt(0.8);
    engrave(P, (g) => {
      g.lineWidth = 0.09; g.beginPath(); g.moveTo(cx, box.y0); g.lineTo(cx, box.y0 + box.h * 0.55); g.stroke();
      g.lineWidth = 0.05;
      for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 0.8, x = cx + Math.cos(a) * box.w * 0.4 * rr, y = box.y0 + box.h * 0.62 + Math.sin(a) * box.h * 0.3 * rr; g.beginPath(); g.arc(x, y, 0.22, Math.PI * 0.1, Math.PI * 0.9, false); g.stroke(); }
    });
    P.innerShade(shade(C.map, -0.5), { alpha: 0.2, blurPx: 8 });
  };
}
export function paintScrap() {
  return (P) => {
    const { box, r } = P;
    P.gradient(shade(C.map, 0.04), shade(C.map, -0.06), 0.3); P.felt(0.8);
    engrave(P, (g) => { g.globalAlpha = 0.5; const a = r() * 3; for (let t = -box.w; t < box.w * 2; t += 0.35) { g.beginPath(); g.moveTo(box.x0 + t, box.y0); g.lineTo(box.x0 + t + Math.cos(a) * box.h, box.y1); g.stroke(); } g.globalAlpha = 1; g.strokeRect(box.x0 + box.w * 0.2, box.y0 + box.h * 0.3, box.w * 0.3, box.h * 0.3); });
  };
}

// ---- Nandini's stops: an Indian railway station name board (yellow, black letters, Hindi over English) on two posts.
// st: { hi, en, no }. Returns the cut outline (posts and board, y up from the ground) and its painter.
const SIGN = '"Big Shoulders", "Arial Narrow", sans-serif', DEVA = '"Tiro Devanagari Hindi", "Noto Serif Devanagari", serif';
const measure = (() => { let g = null; return (font, text) => { g ||= document.createElement('canvas').getContext('2d'); g.font = font; return g.measureText(text).width; }; })();
export function stationBoard({ hi = '', en = '', no = '' }) {
  const EN = 1.05, HI = 1.0;                                            // letter heights in world units
  const wText = Math.max(measure(`800 100px ${SIGN}`, en.toUpperCase()) * EN / 100 * 1.06, measure(`400 100px ${DEVA}`, hi) * HI / 100);
  const W = Math.max(6.2, wText + 1.5), yb = 3.3, yt = yb + 3.05, a = W / 2 - 0.85, p = 0.17;
  const pts = [[-a - p, 0], [-a + p, 0], [-a + p, yb], [a - p, yb], [a - p, 0], [a + p, 0], [a + p, yb], [W / 2, yb], [W / 2, yt], [-W / 2, yt], [-W / 2, yb], [-a - p, yb]];
  const text = (g, str, font, px, x, y, color) => { g.save(); g.translate(x, y); g.scale(1 / 100, -1 / 100); g.font = font; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(str, 0, 0); g.restore(); void px; };
  const paint = (P) => {
    P.fill(shade(C.ink, 0.12)); P.felt(0.6);                            // the posts: dark painted iron
    P.layer((g) => { g.fillRect(-W / 2, yb, W, yt - yb); }, '#f2c22e', { lip: 0.9 });   // the board
    P.draw((g) => {
      g.strokeStyle = '#1d140c'; g.lineWidth = 0.09; g.strokeRect(-W / 2 + 0.22, yb + 0.22, W - 0.44, yt - yb - 0.44);
      text(g, hi, `400 100px ${DEVA}`, 0, 0, yb + 1.9, '#1d140c');
      g.save(); g.translate(0, yb + 0.56); g.scale(EN / 100, -EN / 100); g.font = `800 100px ${SIGN}`; g.fillStyle = '#1d140c'; g.textAlign = 'center'; g.fillText(en.toUpperCase(), 0, 0); g.restore();
    });
    P.innerShade(shade(C.ink, -0.4), { alpha: 0.18, blurPx: 8 });
  };
  return { pts, paint };
}
