// Nandini's line: the pieces that make the railway hers, printed in the same folk card as the rest of Folded Earth and
// cut with the same edge. One thing per piece, so each gets its moment as the train reaches it: her portrait on the
// station hoarding (her chibi sitting on top, waving), a highway sign for home, six alcoves with her at each hobby,
// her school and her college as buildings, a night study nook under the board for the next station (UPSC), the North
// Star's banner and three lit kandils with the numbers, ten book stands with the real
// covers, six postcards on easels, the stage (and her at the podium), and Nandini Talkies with its eight posters.
// Cards are drawn in shape units, y up (the fold at y = 0); images and letters are flipped upright by imgAt / txt.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { C } from './palette.js';
import { rosette } from './prints.js';

const { shade, rgba } = P2;
const TAU = Math.PI * 2;
const SIGN = '"Big Shoulders", "Arial Narrow", sans-serif';
const DEVA = '"Tiro Devanagari Hindi", "Noto Serif Devanagari", serif';
const SLAB = '"Zilla Slab", Rockwell, Georgia, serif';
const INK = '#1d140c', BOARD = '#f2c22e';

// ---- drawing helpers (shape units, y up) -----------------------------------------------------------------------------
/** An image into the box (x, y) bottom-left, w x h, cropped to cover it. */
function imgAt(g, im, x, y, w, h) {
  if (!im || im.ok === false) { g.fillStyle = C.stoneB; g.fillRect(x, y, w, h); return; }   // ok: false, a picture still on its way
  const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, a = w / h;
  let sw = iw, sh = ih; if (iw / ih > a) sw = ih * a; else sh = iw / a;
  g.save(); g.translate(x, y + h); g.scale(1, -1); g.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, w, h); g.restore();
}
/** Letters of height ~size (cap height of the face), upright, optionally squeezed to fit maxW. */
function txt(g, s, x, y, size, { font = SIGN, weight = 800, color = INK, align = 'center', maxW = 0 } = {}) {
  g.save(); g.font = `${weight} 100px ${font}`;
  const w = g.measureText(s).width * size / 100, k = maxW && w > maxW ? maxW / w : 1;
  g.translate(x, y); g.scale(size / 100 * k, -size / 100); g.fillStyle = color; g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillText(s, 0, 0); g.restore();
}
const rect = (g, x, y, w, h) => g.fillRect(x, y, w, h);
const poly = (g, pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
/** A board of w x h whose bottom edge stands `lift` above the ground on two posts at +-legX. */
function onPosts(w, h, lift, legX, p = 0.15) {
  return [[-legX - p, 0], [-legX + p, 0], [-legX + p, lift], [legX - p, lift], [legX - p, 0], [legX + p, 0], [legX + p, lift], [w / 2, lift], [w / 2, lift + h], [-w / 2, lift + h], [-w / 2, lift], [-legX - p, lift]];
}
const bulbs = (P, x0, x1, y, n, r = 0.07) => {   // marquee bulbs: cream dots, lit at dusk
  P.draw((g) => { g.fillStyle = '#fff3c4'; for (let i = 0; i < n; i++) { g.beginPath(); g.arc(x0 + (x1 - x0) * (i + 0.5) / n, y, r, 0, TAU); g.fill(); } });
  P.glow((g) => { for (let i = 0; i < n; i++) { g.beginPath(); g.arc(x0 + (x1 - x0) * (i + 0.5) / n, y, r * 1.1, 0, TAU); g.fill(); } });
};


// ==== kept props
/** A milestone: the yellow cap and white stone of an Indian road marker, a word on the cap, a figure below. */
export function milestone(cap, big) {
  const w = 1.5, hb = 1.35, r = w / 2, pts = [[-w / 2, 0], [w / 2, 0], [w / 2, hb]];
  for (let i = 1; i < 16; i++) { const a = i / 16 * Math.PI; pts.push([Math.cos(a) * r, hb + Math.sin(a) * r]); }
  pts.push([-w / 2, hb]);
  const paint = (P) => {
    P.fill('#f6f1e4'); P.felt(0.5);
    P.layer((g) => { g.beginPath(); g.moveTo(-w / 2, hb); g.arc(0, hb, r, Math.PI, 0, true); g.closePath(); g.fill(); }, BOARD, { lip: 0.6 });
    P.draw((g) => { txt(g, cap, 0, hb + 0.18, 0.22, { maxW: w * 0.78 }); txt(g, big, 0, 0.62, 0.42, { maxW: w * 0.86 }); g.fillStyle = INK; rect(g, -w / 2, 0, w, 0.14); });
  };
  return { pts, paint };
}

/** A paper star lantern on a bamboo pole: folded facets, a red rim, lit from inside at night. */
export function starLantern() {
  const R = 1.55, r = 0.66, cy = 6.6, p = 0.09, pts = [];
  for (let k = 0; k < 10; k++) {
    const a = Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r : R;
    if (k === 5) { pts.push([-p, cy - r + 0.12], [-p, 0], [p, 0], [p, cy - r + 0.12]); continue; }
    pts.push([Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  const at = (k, rr) => { const a = Math.PI / 2 + k * Math.PI / 5; return [Math.cos(a) * rr, cy + Math.sin(a) * rr]; };
  const paint = (P) => {
    P.fill(C.straw); P.felt(0.4);
    P.draw((g) => { g.fillStyle = shade(C.timber, -0.2); for (let y = 0.5; y < cy - 0.6; y += 0.9) rect(g, -p, y, p * 2, 0.06); });
    P.layer((g) => { g.beginPath(); for (let k = 0; k < 10; k++) { const [x, y] = at(k, k % 2 ? r : R); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); }, '#f4b938', { lip: 0.8 });
    P.draw((g) => {   // the folds: each point lit on one side, shaded on the other
      for (let k = 0; k < 10; k += 2) {
        const tip = at(k, R), l = at(k - 1, r), rgt = at(k + 1, r);
        g.fillStyle = 'rgba(255,240,190,0.55)'; poly(g, [[0, cy], tip, l]);
        g.fillStyle = 'rgba(160,80,20,0.35)'; poly(g, [[0, cy], tip, rgt]);
      }
      g.strokeStyle = C.red; g.lineWidth = 0.09; g.beginPath(); for (let k = 0; k <= 10; k++) { const [x, y] = at(k % 10, k % 2 ? r : R); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      g.fillStyle = C.red; g.beginPath(); g.arc(0, cy, 0.22, 0, TAU); g.fill();
    });
    P.glow((g) => { g.globalAlpha = 0.75; g.beginPath(); for (let k = 0; k < 10; k++) { const [x, y] = at(k, k % 2 ? r * 0.9 : R * 0.9); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); });
  };
  return { pts, paint };
}

/** A red pillar box, the kind on an Indian street corner. */
export function postbox() {
  const w = 1.15, hb = 2.15, pts = [[-w / 2, 0], [w / 2, 0], [w / 2, hb], [w / 2 + 0.08, hb], [w / 2 + 0.08, hb + 0.14]];
  for (let i = 1; i < 14; i++) { const a = i / 14 * Math.PI; pts.push([Math.cos(a) * (w / 2 + 0.02), hb + 0.14 + Math.sin(a) * 0.55]); }
  pts.push([-w / 2 - 0.08, hb + 0.14], [-w / 2 - 0.08, hb], [-w / 2, hb]);
  const paint = (P) => {
    P.fill('#c8302a'); P.felt(0.5);
    P.draw((g) => { g.fillStyle = INK; rect(g, -w / 2, 0, w, 0.22); rect(g, -0.36, 1.78, 0.72, 0.09); g.fillStyle = C.creamB; rect(g, -0.4, 1.05, 0.8, 0.5); txt(g, 'पत्र', 0, 1.2, 0.26, { font: DEVA, weight: 400, color: C.redDeep }); g.fillStyle = 'rgba(255,230,210,0.25)'; rect(g, -w / 2 + 0.1, 0.25, 0.12, hb - 0.3); });
  };
  return { pts, paint };
}

/** A globe on its stand, for the geographer: blue card, cut-paper lands, lines of latitude. */
export function globe() {
  const R = 1.45, cy = 2.85, p = 0.08, d = Math.asin(p / R), pts = [[-0.85, 0], [0.85, 0], [0.85, 0.3], [p, 0.3]];
  for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + d + i / 40 * (TAU - 2 * d); pts.push([Math.cos(a) * R, cy + Math.sin(a) * R]); }
  pts.push([-p, 0.3], [-0.85, 0.3]);
  const paint = (P) => {
    P.fill(C.timber); P.felt(0.5);
    P.layer((g) => { g.beginPath(); g.arc(0, cy, R, 0, TAU); g.fill(); }, '#3f86b8', { lip: 0.8 });
    const lands = [[[-0.9, 3.6], [-0.2, 3.9], [0.1, 3.4], [-0.3, 2.9], [-0.8, 3.0]], [[-0.6, 2.6], [-0.1, 2.5], [-0.25, 1.75], [-0.55, 2.0]], [[0.3, 3.3], [1.1, 3.6], [1.25, 2.9], [0.7, 2.4], [0.45, 2.85]], [[0.55, 1.95], [1.0, 2.1], [0.9, 1.65]]];
    P.layer((g) => { for (const L of lands) { g.beginPath(); L.forEach(([x, y], i) => { const xx = x, yy = y; i ? g.quadraticCurveTo((xx + L[i - 1][0]) / 2 + 0.12, (yy + L[i - 1][1]) / 2 + 0.1, xx, yy) : g.moveTo(xx, yy); }); g.closePath(); g.fill(); } }, C.leafLight, { lip: 0.5 });
    P.draw((g) => { g.strokeStyle = 'rgba(255,248,230,0.5)'; g.lineWidth = 0.03; for (const k of [-0.6, -0.3, 0, 0.3, 0.6]) { g.beginPath(); g.ellipse(0, cy + k * R, Math.sqrt(1 - k * k) * R, 0.08, 0, 0, TAU); g.stroke(); } for (const k of [0.35, 0.75]) { g.beginPath(); g.ellipse(0, cy, k * R, R, 0, 0, TAU); g.stroke(); }
      g.strokeStyle = C.gold; g.lineWidth = 0.1; g.beginPath(); g.arc(0, cy, R - 0.05, -0.15 * Math.PI, 1.15 * Math.PI); g.stroke();
      g.fillStyle = C.red; g.beginPath(); g.arc(0.62, 3.0, 0.09, 0, TAU); g.fill(); g.fillStyle = INK; rect(g, 0.6, 3.0, 0.03, 0.4); g.fillStyle = C.red; poly(g, [[0.63, 3.4], [0.95, 3.32], [0.63, 3.24]]); });
  };
  return { pts, paint };
}

/** A station name board: yellow, black letters, Hindi over English, on two posts. */
export function stationBoard({ hi = '', en = '' }) {
  const g0 = document.createElement('canvas').getContext('2d');
  g0.font = `800 100px ${SIGN}`; const we = g0.measureText(en.toUpperCase()).width * 1.05 / 100;
  g0.font = `400 100px ${DEVA}`; const wh = g0.measureText(hi).width / 100;
  const W = Math.max(6.2, Math.max(we, wh) + 1.5), lift = 3.3, Hh = 3.05;
  const pts = onPosts(W, Hh, lift, W / 2 - 0.85, 0.17);
  const paint = (P) => {
    P.fill(shade(C.ink, 0.12)); P.felt(0.6);
    P.layer((g) => rect(g, -W / 2, lift, W, Hh), BOARD, { lip: 0.9 });
    P.draw((g) => { g.strokeStyle = INK; g.lineWidth = 0.09; g.strokeRect(-W / 2 + 0.22, lift + 0.22, W - 0.44, Hh - 0.44); txt(g, hi, 0, lift + 1.9, 1.0, { font: DEVA, weight: 400 }); txt(g, en.toUpperCase(), 0, lift + 0.56, 1.05); });
    P.innerShade(shade(C.ink, -0.4), { alpha: 0.18, blurPx: 8 });
  };
  return { pts, paint };
}


// ---- text and paper helpers ---------------------------------------------------------------------------------------------
const _m = document.createElement('canvas').getContext('2d');
/** Words wrapped to maxW at this size (shape units). */
function wrapText(s, size, maxW, font = SLAB, weight = 500) {
  _m.font = `${weight} 100px ${font}`;
  const out = []; let cur = '';
  for (const w of s.split(' ')) { const t = cur ? `${cur} ${w}` : w; if (cur && _m.measureText(t).width * size / 100 > maxW) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur); return out;
}
/** A paragraph from its first baseline at y, downward; returns the y of the line after it. */
function para(g, s, x, y, size, maxW, { font = SLAB, weight = 500, lh = 1.3, color = INK, align = 'left' } = {}) {
  const L = wrapText(s, size, maxW, font, weight);
  L.forEach((l, i) => txt(g, l, x, y - i * size * lh, size, { font, weight, color, align }));
  return y - L.length * size * lh;
}
/** Hindi and English side by side, centred on x: "हिंदी · ENGLISH" (squeezed to maxW). */
function pair(g, hi, en, x, y, size, color, dot = color, maxW = 0) {
  _m.font = `400 100px ${DEVA}`; const hw = _m.measureText(hi).width * size * 1.12 / 100;
  _m.font = `800 100px ${SIGN}`; const ew = _m.measureText(en).width * size / 100;
  const tot = hw + size * 1.1 + ew, k = maxW && tot > maxW ? maxW / tot : 1;
  g.save(); g.translate(x, y); g.scale(k, 1); const x0 = -tot / 2;
  txt(g, hi, x0, 0, size * 1.12, { font: DEVA, weight: 400, color, align: 'left' });
  g.fillStyle = dot; g.beginPath(); g.arc(x0 + hw + size * 0.55, size * 0.36, size * 0.11, 0, TAU); g.fill();
  txt(g, en, x0 + hw + size * 1.1, 0, size, { color, align: 'left' });
  g.restore();
}
const turn = (fn, x, y, rot) => (g) => { g.save(); g.translate(x, y); g.rotate(rot); fn(g); g.restore(); };
const pin = (g, x, y, col = C.red) => { g.fillStyle = 'rgba(40,20,10,0.35)'; g.beginPath(); g.arc(x + 0.04, y - 0.05, 0.13, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y, 0.13, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.arc(x - 0.04, y + 0.04, 0.045, 0, TAU); g.fill(); };

// ---- the pieces --------------------------------------------------------------------------------------------------------
/** Platform 1: her portrait on the station's welcome hoarding. */
export function portraitHoarding(photo) {
  const W = 10.4, Hh = 6.4, lift = 2.6, T = lift + Hh;
  const her = { x: 4.45, y: T - 0.78 * 0.95, s: 0.95, sit: true, arms: 'wave', flip: true, mouth: 'open' };
  const pts = onPosts(W, Hh, lift, W / 2 - 1.3, 0.17);
  const top = upperHull([...dollOutline(her), [her.x - 0.64 * her.s, T], [her.x + 0.64 * her.s, T]]).filter(([, y]) => y >= T - 1e-6).reverse();
  pts.splice(9, 0, ...top);
  const paint = (P) => {
    P.fill(shade(C.ink, 0.1)); P.felt(0.5);
    P.layer((g) => rect(g, -W / 2, lift, W, Hh), C.red, { lip: 0.9 });
    P.layer((g) => rect(g, -W / 2 + 0.24, lift + 0.24, W - 0.48, Hh - 0.48), C.creamB, { lip: 0.6 });
    const ph = Hh - 1.0, pw = ph * 0.8, px = -W / 2 + 0.5, py = lift + 0.5;
    P.layer((g) => rect(g, px - 0.07, py - 0.07, pw + 0.14, ph + 0.14), INK, { lip: 0.4 });
    P.draw((g) => imgAt(g, photo, px, py, pw, ph));
    const xl = px + pw + 0.45, tw = W / 2 - 0.45 - xl;
    P.draw((g) => {
      txt(g, 'PLATFORM 1  ·  NOW BOARDING', xl, T - 0.85, 0.3, { color: C.red, align: 'left', maxW: tw });
      txt(g, "Namaste, I'm", xl, T - 1.65, 0.46, { font: SLAB, weight: 600, align: 'left' });
      txt(g, 'NANDINI', xl - 0.04, T - 3.1, 1.42, { color: C.red, align: 'left', maxW: tw });
      txt(g, 'नंदिनी', xl, T - 4.0, 0.72, { font: DEVA, weight: 400, align: 'left', color: shade(C.ink, 0.15) });
      g.fillStyle = rgba(C.ink, 0.35); rect(g, xl, T - 4.42, tw, 0.04);
      para(g, 'A Geography graduate on her way to the UPSC Civil Services.', xl, T - 4.95, 0.38, tw, { weight: 500 });
    });
    P.layer((g) => { rosette(g, -W / 2 + 0.12, T - 0.12, 0.28, 6, C.cream, C.gold); rosette(g, W / 2 - 0.12, T - 0.12, 0.28, 6, C.cream, C.gold); }, C.cream, { lip: 0.5 });
    bulbs(P, -W / 2 + 0.7, W / 2 - 0.7, T - 0.12, 18, 0.065);
    P.innerShade(shade(C.ink, -0.4), { alpha: 0.14, blurPx: 8 });
    doll(P, her);
  };
  return { pts, paint, w: W, h: T + 1.6, head: headOf(her) };
}

const ICON = {
  cooking: (g, x, y, s) => { g.fillStyle = C.red; g.beginPath(); g.moveTo(x - s * 0.5, y); g.lineTo(x + s * 0.5, y); g.arc(x, y, s * 0.5, 0, Math.PI, true); g.fill(); rect(g, x - s * 0.62, y - 0.02, s * 1.24, s * 0.1); g.strokeStyle = rgba(C.ink, 0.6); g.lineWidth = s * 0.07; for (const d of [-0.2, 0, 0.2]) { g.beginPath(); g.moveTo(x + d * s, y + s * 0.15); g.quadraticCurveTo(x + d * s + s * 0.12, y + s * 0.35, x + d * s, y + s * 0.55); g.stroke(); } },
  music: (g, x, y, s) => { g.fillStyle = C.cobalt; for (const d of [-0.28, 0.3]) { g.beginPath(); g.ellipse(x + d * s, y - s * 0.3, s * 0.16, s * 0.12, -0.4, 0, TAU); g.fill(); rect(g, x + d * s + s * 0.11, y - s * 0.3, s * 0.06, s * 0.75); } rect(g, x - s * 0.13, y + s * 0.39, s * 0.6, s * 0.12); },
  kdrama: (g, x, y, s) => { g.fillStyle = C.ink; rect(g, x - s * 0.5, y - s * 0.3, s, s * 0.7); g.fillStyle = '#f3d58a'; rect(g, x - s * 0.42, y - s * 0.22, s * 0.84, s * 0.54); g.fillStyle = C.red; g.beginPath(); g.moveTo(x, y - s * 0.14); g.bezierCurveTo(x - s * 0.3, y + s * 0.05, x - s * 0.12, y + s * 0.28, x, y + s * 0.12); g.bezierCurveTo(x + s * 0.12, y + s * 0.28, x + s * 0.3, y + s * 0.05, x, y - s * 0.14); g.fill(); g.fillStyle = C.ink; rect(g, x - s * 0.2, y - s * 0.42, s * 0.4, s * 0.1); },
  movies: (g, x, y, s) => { g.fillStyle = '#8a5234'; rect(g, x - s * 0.45, y - s * 0.4, s * 0.9, s * 0.55); g.fillStyle = C.ink; g.save(); g.translate(x - s * 0.45, y + s * 0.18); g.rotate(0.2); rect(g, 0, 0, s * 0.9, s * 0.2); g.fillStyle = '#f7eed8'; for (let i = 0; i < 4; i++) rect(g, s * (0.05 + i * 0.22), 0.02 * s, s * 0.1, s * 0.16); g.restore(); },
  walks: (g, x, y, s) => { g.fillStyle = '#4f8a3a'; g.beginPath(); g.ellipse(x, y, s * 0.24, s * 0.48, 0.5, 0, TAU); g.fill(); g.strokeStyle = '#f2ecd0'; g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(x + s * 0.22, y - s * 0.4); g.lineTo(x - s * 0.2, y + s * 0.36); g.stroke(); },
  yoga: (g, x, y, s) => { g.fillStyle = C.red; g.beginPath(); g.arc(x, y + s * 0.38, s * 0.13, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = s * 0.1; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + s * 0.22); g.lineTo(x, y - s * 0.15); g.moveTo(x - s * 0.42, y + s * 0.2); g.lineTo(x, y + s * 0.08); g.lineTo(x + s * 0.42, y + s * 0.2); g.moveTo(x - s * 0.45, y - s * 0.38); g.quadraticCurveTo(x, y - s * 0.12, x + s * 0.45, y - s * 0.38); g.stroke(); },
};

const STAGE_HER = { x: -3.75, y: 1.1, s: 1.5, arms: 'mic', mouth: 'open' };
/** On stage: the stage with her at the podium, and a departure board of what she has hosted and spoken at. */
export function stageSet() {
  const W = 11.2, T = 8.3;
  const pts = [[-W / 2, 0], [W / 2, 0], [W / 2, 1.1], [W / 2 - 0.2, 1.1], [W / 2 - 0.2, T], [-W / 2 + 0.2, T], [-W / 2 + 0.2, 1.1], [-W / 2, 1.1]];
  const rows = [['HOSTED', 'INDUCTION CEREMONY'], ['HOSTED', 'FAREWELL CEREMONY'], ['SPEECH', 'REPUBLIC DAY'], ['SPEECH', 'INDEPENDENCE DAY'], ['SPEECH', "TEACHERS' DAY"], ['SPEECH', "TEACHERS' FAREWELL"]];
  const bx0 = -1.3, bx1 = W / 2 - 0.55, by0 = 1.55, by1 = 6.75;
  const letters = (g, glow) => rows.forEach(([a, b], k) => { const y = by1 - 1.12 - k * 0.78; txt(g, a, bx0 + 0.32, y + 0.17, 0.42, { color: glow ? '#fff' : '#f6f1e4', align: 'left' }); txt(g, b, bx0 + 2.05, y + 0.17, 0.42, { color: glow ? '#fff' : BOARD, align: 'left', maxW: bx1 - bx0 - 2.3 }); });
  const paint = (P) => {
    P.fill(C.timber); P.felt(0.6);
    P.layer((g) => rect(g, -W / 2 + 0.2, 1.1, W - 0.4, T - 2.1), C.redDeep, { lip: 0.7 });
    P.draw((g) => { for (let i = 0; i < 22; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,0.14)' : 'rgba(255,220,200,0.08)'; rect(g, -W / 2 + 0.2 + i * (W - 0.4) / 22, 1.1, (W - 0.4) / 22, T - 2.1); } });
    P.layer((g) => rect(g, -W / 2, 0, W, 1.1), shade(C.timber, -0.1), { lip: 0.8 });
    P.layer((g) => { for (let i = 0; i < 16; i++) rosette(g, -W / 2 + 0.4 + i * (W - 0.8) / 15, 0.55, 0.22, 6, C.cream, C.red); }, C.cream, { lip: 0.5, depth: 0.5 });
    P.layer((g) => rect(g, -W / 2 + 0.2, T - 1.0, W - 0.4, 1.0), C.creamB, { lip: 0.6 });
    P.draw((g) => pair(g, 'मंच', 'ON STAGE  ·  YOUR ATTENTION, PLEASE', 0, T - 0.72, 0.42, C.redDeep, C.redDeep, W - 1.0));
    P.layer((g) => { const cols = [C.gold, C.teal, C.cream, C.red, C.cobalt]; for (let i = 0; i < 24; i++) { g.fillStyle = cols[i % 5]; const x = -W / 2 + 0.3 + i * 0.45; poly(g, [[x, T - 1.02], [x + 0.38, T - 1.02], [x + 0.19, T - 1.5]]); } }, C.gold, { lip: 0.5 });
    // the departure board
    P.layer((g) => { rect(g, bx0, by0, bx1 - bx0, by1 - by0); }, '#191510', { lip: 0.6 });
    P.draw((g) => {
      txt(g, 'ROLE', bx0 + 0.32, by1 - 0.42, 0.22, { color: 'rgba(242,194,46,0.7)', align: 'left' }); txt(g, 'OCCASION', bx0 + 2.05, by1 - 0.42, 0.22, { color: 'rgba(242,194,46,0.7)', align: 'left' });
      rows.forEach((_, k) => { const y = by1 - 1.12 - k * 0.78; g.fillStyle = '#2c261e'; rect(g, bx0 + 0.18, y, 1.7, 0.66); rect(g, bx0 + 1.95, y, bx1 - bx0 - 2.13, 0.66); g.fillStyle = '#100c08'; rect(g, bx0 + 0.18, y + 0.32, 1.7, 0.03); rect(g, bx0 + 1.95, y + 0.32, bx1 - bx0 - 2.13, 0.03); });
      letters(g, false);
    });
    P.glow((g) => letters(g, true));
    // Nandini at the podium, mid-speech
    const D = doll(P, STAGE_HER);
    const [mx, my] = D.hands[1];
    P.layer((g) => { g.lineWidth = 0.07; g.beginPath(); g.moveTo(mx, my); g.lineTo(mx - 0.06, my + 0.3); g.stroke(); g.beginPath(); g.ellipse(mx - 0.07, my + 0.38, 0.09, 0.12, 0, 0, TAU); g.fill(); }, '#2a2430', { lip: 0.4 });
    P.layer((g) => { poly(g, [[-4.7, 1.1], [-2.8, 1.1], [-2.94, 2.78], [-4.56, 2.78]]); rect(g, -4.66, 2.72, 1.82, 0.16); }, shade(C.timber, 0.08), { lip: 0.7 });
    P.layer((g) => { g.beginPath(); g.arc(-3.75, 2.0, 0.36, 0, TAU); g.fill(); }, C.gold, { lip: 0.5 });
    P.draw((g) => { g.strokeStyle = C.redDeep; g.lineWidth = 0.05; g.beginPath(); g.arc(-3.75, 2.0, 0.25, 0, TAU); g.stroke(); });
    P.glow((g) => { for (const x of [-W / 2 + 0.45, W / 2 - 0.45]) { g.beginPath(); g.arc(x, T - 1.25, 0.14, 0, TAU); g.fill(); } });
  };
  return { pts, paint, w: W, h: T, head: headOf(STAGE_HER), narrow: true, keep: [[bx0, by0, bx1, by1], [-W / 2, T - 1.5, W / 2, T]] };
}

const CINEMA_HER = { x: 5.05, y: 0, s: 0.8, arms: 'front', eyes: 'wide' };
/** Nandini Talkies: a single-screen cinema. A big hand-painted billboard over the door (the trailers play on it), the
 *  eight posters in a row under it, the ticket windows, and her first in the queue with popcorn. */
export function cinemaPiece(posters) {
  const W = 11.6, B = 9.4;
  const pts = [[-W / 2, 0], [W / 2, 0], [W / 2, B], [4.2, B], [4.2, B + 1.0], [1.1, B + 1.0], [1.1, B + 1.8], [-1.1, B + 1.8], [-1.1, B + 1.0], [-4.2, B + 1.0], [-4.2, B], [-W / 2, B]];
  const bw = 7.6, bh = bw * 9 / 16, bx0 = -bw / 2, by0 = 4.78, by1 = by0 + bh;   // the billboard, 16:9
  const py0 = 2.02, slots = [];
  // the poster row: one height for all eight, as tall as fits the width
  const asp = posters.map((im) => (im ? im.naturalWidth / im.naturalHeight : 0.675)), gap0 = 0.16;
  const ph = Math.min(1.82, (W - 0.9 - gap0 * 9) / asp.reduce((a, b) => a + b, 0)), ws = asp.map((a) => a * ph);
  const gap = (W - 0.9 - ws.reduce((a, b) => a + b, 0)) / 9;
  { let x = -W / 2 + 0.45 + gap; ws.forEach((w, i) => { slots.push({ i, x0: x, x1: x + w, y0: py0, y1: py0 + ph }); x += w + gap; }); }
  const paint = (P) => {
    P.fill('#f0d3a2'); P.felt(0.6);
    P.layer((g) => { rect(g, -W / 2, 0, 0.35, B); rect(g, W / 2 - 0.35, 0, 0.35, B); rect(g, -W / 2, B - 0.25, W, 0.25); }, C.red, { lip: 0.6 });
    // the crown: her name in lights
    P.layer((g) => { rect(g, -4.2, B, 8.4, 1.0); rect(g, -1.1, B + 1.0, 2.2, 0.8); }, C.cobalt, { lip: 0.8 });
    P.draw((g) => { txt(g, 'NANDINI TALKIES', 0, B + 0.25, 0.6, { color: C.creamB, maxW: 7.6 }); txt(g, 'नंदिनी', 0, B + 1.12, 0.42, { font: DEVA, weight: 400, color: BOARD }); });
    bulbs(P, -4.0, 4.0, B + 0.92, 22, 0.05);
    // two film reels on the pilasters beside the billboard
    for (const sx of [-1, 1]) {
      const cx = sx * 4.85, cy = by0 + bh * 0.62;
      P.layer((g) => { g.beginPath(); g.arc(cx, cy, 0.58, 0, TAU); g.fill(); }, '#2a2430', { lip: 0.6 });
      P.draw((g) => { g.fillStyle = '#f0d3a2'; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + 0.3; g.beginPath(); g.arc(cx + Math.cos(a) * 0.33, cy + Math.sin(a) * 0.33, 0.12, 0, TAU); g.fill(); } g.beginPath(); g.arc(cx, cy, 0.08, 0, TAU); g.fill(); });
      P.layer((g) => { for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(cx, by0 + 0.55 + k * 0.5, 0.11, 0, TAU); g.fill(); } }, C.gold, { lip: 0.4 });
    }
    // the billboard: a gold frame, and in it all eight films painted as one big hoarding (the trailers play over it)
    P.layer((g) => rect(g, bx0 - 0.24, by0 - 0.24, bw + 0.48, bh + 0.48), C.gold, { lip: 0.7 });
    P.layer((g) => {
      g.fillStyle = '#1d1a26'; rect(g, bx0, by0, bw, bh);
      const cw = bw / 4, chh = bh / 2;
      posters.forEach((im, i) => imgAt(g, im, bx0 + (i % 4) * cw + 0.03, by0 + (1 - Math.floor(i / 4)) * chh + 0.03, cw - 0.06, chh - 0.06));
    }, '#1d1a26', { lip: 0.5 });
    bulbs(P, bx0 - 0.1, bx0 + bw + 0.1, by1 + 0.12, 26, 0.05);
    bulbs(P, bx0 - 0.1, bx0 + bw + 0.1, by0 - 0.12, 26, 0.05);
    // NOW SHOWING, between the billboard and the posters
    P.layer((g) => rect(g, -W / 2 + 0.5, py0 + ph + 0.22, W - 1.0, by0 - 0.3 - (py0 + ph + 0.22)), C.redDeep, { lip: 0.6 });
    P.draw((g) => txt(g, 'NOW SHOWING  ·  EIGHT I\'D HAND YOU A TICKET FOR', 0, py0 + ph + 0.33, 0.27, { color: C.creamB, maxW: W - 1.5 }));
    slots.forEach(({ i, x0, x1 }) => P.layer((g) => { g.fillStyle = '#3a2416'; rect(g, x0 - 0.09, py0 - 0.09, x1 - x0 + 0.18, ph + 0.18); imgAt(g, posters[i], x0, py0, x1 - x0, ph); }, '#3a2416', { lip: 0.5 }));
    // the entrance: doors and the ticket windows
    P.layer((g) => { rect(g, -1.15, 0, 2.3, 1.62); }, C.redDeep, { lip: 0.6 });
    P.draw((g) => { g.fillStyle = 'rgba(0,0,0,0.25)'; rect(g, -0.02, 0, 0.04, 1.5); g.fillStyle = C.gold; for (const x of [-0.25, 0.25]) { g.beginPath(); g.arc(x, 0.8, 0.06, 0, TAU); g.fill(); } });
    P.layer((g) => { rect(g, -4.3, 0.35, 2.4, 1.2); rect(g, 1.9, 0.35, 2.2, 1.2); }, C.creamB, { lip: 0.5 });
    P.draw((g) => { for (const x of [-3.1, 3.0]) { txt(g, 'TICKETS', x, 0.95, 0.3, { color: C.redDeep }); txt(g, 'टिकट', x, 0.5, 0.3, { font: DEVA, weight: 400, color: C.ink }); } });
    // her, first in the queue, popcorn already in hand
    const D = doll(P, CINEMA_HER);
    const [, hy] = D.hands[0], bx = CINEMA_HER.x;
    P.layer((g) => poly(g, [[bx - 0.2, hy - 0.18], [bx + 0.2, hy - 0.18], [bx + 0.26, hy + 0.2], [bx - 0.26, hy + 0.2]]), '#f7f1e6', { lip: 0.5 });
    P.draw((g) => { g.fillStyle = C.red; for (const x of [-0.13, 0.05]) poly(g, [[bx + x, hy - 0.18], [bx + x + 0.09, hy - 0.18], [bx + x + 0.12, hy + 0.2], [bx + x + 0.02, hy + 0.2]]); });
    P.layer((g) => { for (const [x, y, rr] of [[-0.16, 0.25, 0.09], [-0.02, 0.3, 0.1], [0.13, 0.26, 0.09], [0.03, 0.39, 0.08]]) { g.beginPath(); g.arc(bx + x, hy + y, rr, 0, TAU); g.fill(); } }, '#fff3c4', { lip: 0.4 });
    P.innerShade(shade(C.ink, -0.4), { alpha: 0.14, blurPx: 8 });
  };
  return { pts, paint, slots, board: { x0: bx0, x1: bx0 + bw, y0: by0, y1: by1 }, w: W, h: B + 1.8, head: headOf(CINEMA_HER), keep: [[bx0, by0, bx0 + bw, by1], [-W / 2 + 0.4, py0 - 0.1, W / 2 - 0.4, py0 + ph + 0.1], [-4.2, B, 4.2, B + 1.8]] };
}

/** A platform edge along the line: a stone face, the yellow line on top. */
export function platform(len) {
  const h = 0.62, pts = [[-len / 2, 0], [len / 2, 0], [len / 2, h], [-len / 2, h]];
  const paint = (P) => {
    P.fill(C.stoneB); P.felt(0.5);
    P.draw((g) => { g.strokeStyle = rgba(C.ink, 0.3); g.lineWidth = 0.035; for (let x = -len / 2; x < len / 2; x += 0.9) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h - 0.16); g.stroke(); } g.beginPath(); g.moveTo(-len / 2, h * 0.4); g.lineTo(len / 2, h * 0.4); g.stroke(); });
    P.layer((g) => rect(g, -len / 2, h - 0.16, len, 0.16), BOARD, { lip: 0.5 });
  };
  return { pts, paint };
}

// ---- Nandini as a little paper doll -------------------------------------------------------------------------------------
// A chibi of her (big head, long dark hair with a swept fringe, a teal kurta and a cream dupatta, a bindi, little
// jhumkas) cut from the same card as everything else, so she can turn up all along the line: at her own hoarding, at
// the stove, on the yoga mat, in the school doorway. Drawn in her own units (feet at 0, ~2.4 tall standing, ~2.7 seated)
// placed at (x, y) and scaled by s; flip mirrors her.
const HAIR = '#1f1612', SKIN = '#dca37c', KURTA = '#1f6f69', CHURI = '#efe3c8', JUTTI = '#b5462f';
const ARMS = {   // per pose: [left, right], each [elbow, hand] (shoulders at +-0.33, hip + 0.64)
  down: [[[-0.47, 0.32], [-0.5, 0.06]], [[0.47, 0.32], [0.5, 0.06]]],
  wave: [[[-0.47, 0.32], [-0.5, 0.06]], [[0.64, 0.8], [0.68, 1.14]]],
  front: [[[-0.46, 0.3], [-0.15, 0.3]], [[0.46, 0.3], [0.15, 0.3]]],
  stir: [[[-0.44, 0.3], [-0.18, 0.3]], [[0.58, 0.42], [0.82, 0.46]]],
  ears: [[[-0.68, 0.84], [-0.6, 1.2]], [[0.68, 0.84], [0.6, 1.2]]],
  namaste: [[[-0.4, 0.34], [-0.04, 0.6]], [[0.4, 0.34], [0.04, 0.6]]],
  mic: [[[-0.47, 0.32], [-0.5, 0.06]], [[0.5, 0.42], [0.22, 0.84]]],
  book: [[[-0.52, 0.3], [-0.3, 0.48]], [[0.52, 0.3], [0.3, 0.48]]],
  hold: [[[-0.47, 0.32], [-0.5, 0.06]], [[0.58, 0.5], [0.54, 0.86]]],
  cheer: [[[-0.64, 0.84], [-0.62, 1.18]], [[0.64, 0.84], [0.62, 1.18]]],
};
function dollGeo({ x = 0, y = 0, s = 1, sit = false, lotus = false, arms = 'down', flip = false } = {}) {
  const hip = lotus ? 0.42 : sit ? 0.78 : 0.5, hy = hip + 1.3, k = flip ? -1 : 1;
  const A = ARMS[arms].map(([e, h], i) => [[(i ? 0.33 : -0.33), hip + 0.64], [e[0], hip + e[1]], [h[0], hip + h[1]]]);
  const to = (px, py) => [x + k * s * px, y + s * py];   // her units -> the piece's
  return { hip, hy, A, to, T: (fn) => (g) => { g.save(); g.translate(x, y); g.scale(k * s, s); fn(g); g.restore(); } };
}
/** Just above her head, in piece units: where a speech bubble hangs. */
const headOf = (o) => { const G = dollGeo(o), [x, cy] = G.to(0, G.hy), s = o.s ?? 1; return [x, cy + s * (o.cap ? 0.95 : 0.75), s * (o.cap ? 0.78 : 0.64), cy]; };   // [x, anchor above, head radius, head centre y]
/** The doll. o: { x, y, s, sit, lotus, arms, eyes: open|closed|wide, mouth: smile|open|o, outfit: kurta|uniform|gown,
 *  plaits, cap, tear, flip }. Returns her geometry (to(): her units -> piece units; hands: the hands in piece units). */
function doll(P, o = {}) {
  const { sit = false, lotus = false, eyes = 'open', mouth = 'smile', outfit = 'kurta', plaits = false, cap = false, tear = false } = o;
  const G = dollGeo(o), { hip, hy, A, T } = G;
  const top = outfit === 'uniform' ? '#f8f5ee' : outfit === 'gown' ? '#262433' : KURTA;
  // hair, behind: long and loose, or two plaits for school
  P.layer(T((g) => {
    g.beginPath(); g.ellipse(0, hy + 0.04, 0.62, 0.6, 0, 0, TAU); g.fill();
    if (!plaits) { g.beginPath(); g.moveTo(-0.6, hy); g.lineTo(-0.63, hip + 0.42); g.quadraticCurveTo(0, hip + 0.22, 0.63, hip + 0.42); g.lineTo(0.6, hy); g.closePath(); g.fill(); }
    else for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(sx * 0.55, hy - 0.42 - i * 0.19, 0.12, 0.12, 0, 0, TAU); g.fill(); }
  }), HAIR, { lip: 0.35 });
  if (plaits) P.layer(T((g) => { for (const sx of [-1, 1]) { const by = hy - 0.42 - 4 * 0.19 - 0.12; poly(g, [[sx * 0.55, by], [sx * 0.55 - 0.24, by + 0.12], [sx * 0.55 - 0.24, by - 0.12]]); poly(g, [[sx * 0.55, by], [sx * 0.55 + 0.24, by + 0.12], [sx * 0.55 + 0.24, by - 0.12]]); } }), C.red, { lip: 0.4 });
  // legs (or crossed legs on the mat) and juttis
  P.layer(T((g) => {
    if (lotus) { g.beginPath(); g.ellipse(-0.26, 0.24, 0.56, 0.2, 0.12, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0.26, 0.24, 0.56, 0.2, -0.12, 0, TAU); g.fill(); }
    else { rect(g, -0.27, 0.1, 0.19, hip - 0.04); rect(g, 0.08, 0.1, 0.19, hip - 0.04); }
  }), outfit === 'uniform' ? SKIN : outfit === 'gown' ? '#3a3846' : CHURI, { lip: 0.35 });
  if (outfit === 'uniform' && !lotus) P.layer(T((g) => { rect(g, -0.28, 0.1, 0.21, 0.26); rect(g, 0.07, 0.1, 0.21, 0.26); }), '#ffffff', { lip: 0.3 });
  if (!lotus) P.layer(T((g) => { for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 0.19, 0.09, 0.15, 0.09, 0, 0, TAU); g.fill(); } }), outfit === 'kurta' ? JUTTI : '#2a2018', { lip: 0.4 });
  else P.layer(T((g) => { for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 0.5, 0.3, 0.12, 0.07, sx * 0.4, 0, TAU); g.fill(); } }), SKIN, { lip: 0.3 });
  // the body: kurta (flaring over the lap when she sits), school shirt, or the graduation gown
  P.layer(T((g) => {
    const b = outfit === 'gown' ? 0.14 : lotus ? 0.3 : hip - 0.16, w = sit || lotus ? 0.62 : outfit === 'gown' ? 0.56 : 0.5;
    g.beginPath(); g.moveTo(-w, b); g.lineTo(w, b); g.lineTo(0.37, hip + 0.64); g.quadraticCurveTo(0.35, hip + 0.76, 0.22, hip + 0.78); g.lineTo(-0.22, hip + 0.78); g.quadraticCurveTo(-0.35, hip + 0.76, -0.37, hip + 0.64); g.closePath(); g.fill();
  }), top, { lip: 0.5 });
  if (outfit === 'uniform') {   // a navy pinafore and a red tie over the white shirt
    P.layer(T((g) => { const b = hip - 0.16, w = sit ? 0.62 : 0.52; poly(g, [[-w, b], [w, b], [0.3, hip + 0.42], [-0.3, hip + 0.42]]); rect(g, -0.27, hip + 0.4, 0.1, 0.36); rect(g, 0.17, hip + 0.4, 0.1, 0.36); }), '#27346a', { lip: 0.4 });
    P.layer(T((g) => poly(g, [[-0.05, hip + 0.76], [0.05, hip + 0.76], [0.07, hip + 0.38], [0, hip + 0.3], [-0.07, hip + 0.38]])), C.red, { lip: 0.3 });
  }
  if (outfit === 'kurta') {
    P.draw(T((g) => { g.fillStyle = 'rgba(244,200,96,0.75)'; for (const [bx, by] of [[-0.3, 0.1], [0.05, 0.2], [0.32, 0.02], [-0.12, 0.4], [0.2, 0.46]]) { g.beginPath(); g.arc(bx, hip + by, 0.032, 0, TAU); g.fill(); } g.fillStyle = C.gold; const w = sit || lotus ? 0.62 : 0.5; rect(g, -w, (lotus ? 0.3 : hip - 0.16), 2 * w, 0.05); }));
    P.layer(T((g) => { poly(g, [[-0.32, hip + 0.76], [-0.1, hip + 0.78], [0.52, hip + 0.02], [0.3, hip - 0.08]]); }), C.creamB, { lip: 0.4 });
    P.draw(T((g) => { g.strokeStyle = C.red; g.lineWidth = 0.03; g.beginPath(); g.moveTo(0.3, hip - 0.06); g.lineTo(0.5, hip + 0.03); g.stroke(); }));
  }
  if (outfit === 'gown') P.layer(T((g) => { poly(g, [[-0.22, hip + 0.78], [-0.05, hip + 0.78], [-0.2, hip - 0.1], [-0.36, hip - 0.1]]); poly(g, [[0.22, hip + 0.78], [0.05, hip + 0.78], [0.2, hip - 0.1], [0.36, hip - 0.1]]); }), C.red, { lip: 0.3 });
  // arms, then the skin: neck, face, hands
  P.layer(T((g) => { g.lineWidth = 0.18; g.lineCap = 'round'; g.lineJoin = 'round'; for (const [sh, el, hd] of A) { g.beginPath(); g.moveTo(...sh); g.lineTo(...el); g.lineTo(...hd); g.stroke(); } }), outfit === 'uniform' ? '#ece7da' : shade(top, -0.06), { lip: 0.35 });
  P.layer(T((g) => { rect(g, -0.08, hip + 0.68, 0.16, 0.16); g.beginPath(); g.ellipse(0, hy, 0.5, 0.47, 0, 0, TAU); g.fill(); for (const [, , [hx, hh]] of A) { g.beginPath(); g.arc(hx, hh, 0.095, 0, TAU); g.fill(); } }), SKIN, { lip: 0.4 });
  // hair, in front: side locks framing the face and a swept fringe
  P.layer(T((g) => {
    g.beginPath(); g.moveTo(-0.53, hy - 0.4);
    g.bezierCurveTo(-0.68, hy + 0.32, -0.36, hy + 0.58, 0, hy + 0.58); g.bezierCurveTo(0.36, hy + 0.58, 0.68, hy + 0.32, 0.53, hy - 0.4);
    g.lineTo(0.42, hy - 0.4); g.quadraticCurveTo(0.45, hy + 0.06, 0.27, hy + 0.2); g.quadraticCurveTo(0.04, hy + 0.06, -0.12, hy + 0.25);
    g.quadraticCurveTo(-0.3, hy + 0.12, -0.41, hy + 0.04); g.quadraticCurveTo(-0.45, hy - 0.2, -0.42, hy - 0.4); g.closePath(); g.fill();
  }), HAIR, { lip: 0.45 });
  P.draw(T((g) => {
    g.strokeStyle = 'rgba(255,240,220,0.22)'; g.lineWidth = 0.05; g.lineCap = 'round'; g.beginPath(); g.arc(0, hy + 0.04, 0.46, 0.6 * Math.PI, 0.82 * Math.PI); g.stroke();
    const ey = hy - 0.07; g.fillStyle = INK; g.strokeStyle = INK;
    for (const ex of [-0.19, 0.19]) {
      if (eyes === 'closed') { g.lineWidth = 0.04; g.beginPath(); g.arc(ex, ey - 0.04, 0.075, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); continue; }
      const ry = eyes === 'wide' ? 0.1 : 0.085; g.beginPath(); g.ellipse(ex, ey, 0.068, ry, 0, 0, TAU); g.fill();
      g.lineWidth = 0.03; g.beginPath(); g.moveTo(ex + Math.sign(ex) * 0.05, ey + 0.06); g.lineTo(ex + Math.sign(ex) * 0.11, ey + 0.1); g.stroke();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + 0.025, ey + 0.035, 0.024, 0, TAU); g.fill(); g.fillStyle = INK;
    }
    g.fillStyle = 'rgba(236,112,110,0.42)'; for (const ex of [-0.3, 0.3]) { g.beginPath(); g.ellipse(ex, hy - 0.2, 0.08, 0.055, 0, 0, TAU); g.fill(); }
    g.fillStyle = '#7a2a20'; g.strokeStyle = '#7a2a20'; g.lineWidth = 0.035;
    if (mouth === 'smile') { g.beginPath(); g.arc(0, hy - 0.2, 0.07, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke(); }
    else if (mouth === 'o') { g.beginPath(); g.ellipse(0, hy - 0.25, 0.045, 0.06, 0, 0, TAU); g.fill(); }
    else { g.beginPath(); g.moveTo(-0.08, hy - 0.2); g.arc(0, hy - 0.2, 0.08, Math.PI, TAU); g.closePath(); g.fill(); }
    g.fillStyle = C.red; g.beginPath(); g.arc(0, hy + 0.04, 0.032, 0, TAU); g.fill();
    if (!cap && !plaits) { g.fillStyle = C.gold; for (const ex of [-0.47, 0.47]) { g.beginPath(); g.arc(ex, hy - 0.44, 0.05, 0, TAU); g.fill(); rect(g, ex - 0.01, hy - 0.4, 0.02, 0.08); } }
    if (tear) { g.fillStyle = '#8fd0f0'; g.beginPath(); g.moveTo(0.27, hy - 0.12); g.quadraticCurveTo(0.33, hy - 0.24, 0.27, hy - 0.27); g.quadraticCurveTo(0.21, hy - 0.24, 0.27, hy - 0.12); g.fill(); }
  }));
  if (cap) {   // the mortarboard and its tassel
    P.layer(T((g) => { rect(g, -0.36, hy + 0.38, 0.72, 0.22); poly(g, [[-0.78, hy + 0.62], [0, hy + 0.8], [0.78, hy + 0.62], [0, hy + 0.46]]); }), '#262433', { lip: 0.5 });
    P.draw(T((g) => { g.strokeStyle = C.gold; g.lineWidth = 0.04; g.beginPath(); g.moveTo(0, hy + 0.63); g.lineTo(0.55, hy + 0.6); g.lineTo(0.6, hy + 0.2); g.stroke(); g.fillStyle = C.gold; rect(g, 0.56, hy + 0.08, 0.08, 0.14); }));
  }
  return { ...G, hands: A.map(([, , h]) => G.to(...h)), head: G.to(0, hy) };
}
/** Points round her outline (piece units): for pieces she pokes out of. */
function dollOutline(o = {}) {
  const { hy, A, to, hip } = dollGeo(o), q = [];
  for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; q.push(to(Math.cos(a) * 0.68, hy + 0.04 + Math.sin(a) * 0.66)); }
  if (o.cap) q.push(to(-0.84, hy + 0.62), to(0, hy + 0.86), to(0.84, hy + 0.62));
  for (const [sh, el, hd] of A) for (const [px, py] of [sh, el, hd]) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; q.push(to(px + Math.cos(a) * 0.15, py + Math.sin(a) * 0.15)); }
  q.push(to(-0.66, hip - 0.2), to(0.66, hip - 0.2), to(-0.66, hip + 0.6), to(0.66, hip + 0.6));
  return q;
}
/** The upper hull of points (x ascending). */
function upperHull(q) {
  const p = [...q].sort((a, b) => a[0] - b[0] || a[1] - b[1]), U = [];
  for (const v of p) { while (U.length >= 2 && ((U[U.length - 1][0] - U[U.length - 2][0]) * (v[1] - U[U.length - 2][1]) - (U[U.length - 1][1] - U[U.length - 2][1]) * (v[0] - U[U.length - 2][0])) >= 0) U.pop(); U.push(v); }
  return U;
}
/** A chair seen from the front, at x: the back behind her, the seat, the legs. */
function chair(P, x, { y = 0, s = 1, col = '#8a5234', cushion = null } = {}) {
  P.layer((g) => { g.save(); g.translate(x, y); g.scale(s, s); rect(g, -0.7, 0, 0.12, 2.1); rect(g, 0.58, 0, 0.12, 2.1); rect(g, -0.7, 1.6, 1.4, 0.4); rect(g, -0.74, 0.62, 1.48, 0.15); rect(g, -0.6, 0, 0.1, 0.65); rect(g, 0.5, 0, 0.1, 0.65); g.restore(); }, col, { lip: 0.5 });
  if (cushion) P.layer((g) => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.ellipse(0, 1.8, 0.5, 0.14, 0, 0, TAU); g.fill(); g.restore(); }, cushion, { lip: 0.4 });
}
const star5 = (g, x, y, R, r = R * 0.45) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r : R; k ? g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); };
const note = (g, x, y, s, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.ellipse(0, 0, s * 0.16, s * 0.12, -0.4, 0, TAU); g.fill(); rect(g, s * 0.1, 0, s * 0.05, s * 0.62); poly(g, [[s * 0.1, s * 0.62], [s * 0.34, s * 0.46], [s * 0.34, s * 0.36], [s * 0.15, s * 0.48]]); g.restore(); };

// ---- the single pieces: one thing each, so each gets its moment ------------------------------------------------------
/** Home: a green highway sign for Bokaro Steel City, the steel plant drawn in the corner. */
export function homeSign() {
  const W = 7.2, Hh = 3.7, lift = 2.5, T = lift + Hh, G = '#1f6b45', WH = '#f8f4e8';
  const pts = onPosts(W, Hh, lift, W / 2 - 1.0, 0.12);
  const paint = (P) => {
    P.fill('#8a8f98'); P.felt(0.4);
    P.layer((g) => rect(g, -W / 2, lift, W, Hh), G, { lip: 0.9 });
    P.draw((g) => {
      g.strokeStyle = WH; g.lineWidth = 0.08; g.strokeRect(-W / 2 + 0.18, lift + 0.18, W - 0.36, Hh - 0.36);
      const xl = -W / 2 + 0.5;
      txt(g, 'HOME  ·  घर', xl, T - 0.78, 0.34, { color: BOARD, align: 'left' });
      txt(g, 'बोकारो स्टील सिटी', xl, T - 1.62, 0.58, { font: DEVA, weight: 400, color: WH, align: 'left', maxW: 4.6 });
      txt(g, 'BOKARO STEEL CITY', xl, T - 2.5, 0.66, { color: WH, align: 'left', maxW: 4.8 });
      txt(g, 'JHARKHAND', xl, T - 3.12, 0.32, { color: rgba(WH, 0.85), align: 'left' });
      // the steel plant: a cooling tower, chimneys, smoke
      const bx = 2.4, by = lift + 0.45; g.fillStyle = WH;
      g.beginPath(); g.moveTo(bx - 0.55, by); g.quadraticCurveTo(bx - 0.25, by + 0.8, bx - 0.4, by + 1.5); g.lineTo(bx + 0.4, by + 1.5); g.quadraticCurveTo(bx + 0.25, by + 0.8, bx + 0.55, by); g.closePath(); g.fill();
      for (const [x, h] of [[bx + 0.8, 2.1], [bx + 1.1, 1.7], [bx - 0.9, 1.8]]) rect(g, x - 0.07, by, 0.14, h);
      rect(g, bx - 1.2, by, 2.6, 0.35);
      g.fillStyle = rgba(WH, 0.6); for (const [x, y, r] of [[bx + 0.85, by + 2.35, 0.14], [bx + 1.0, by + 2.6, 0.18], [bx + 1.15, by + 1.95, 0.12], [bx - 0.85, by + 2.05, 0.13], [bx - 0.7, by + 2.3, 0.16]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    });
    P.innerShade(shade(C.ink, -0.4), { alpha: 0.14, blurPx: 8 });
  };
  return { pts, paint, w: W, h: T };
}

/** An alcove: a little arched jharokha standing by the line, her inside it, its name on a ribbon across the top. */
function alcove(W, hb, bg, floor, label, scene, crown = null) {
  const R = W / 2, r = R - 0.16, pts = [[-W / 2, 0], [W / 2, 0]];
  const arc = (a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([Math.cos(a) * R, hb + Math.sin(a) * R]); } };
  if (!crown) arc(0, Math.PI, 26);
  else {   // a board on top of the arch (crown = { w, y0, y1 })
    const a = Math.asin(Math.min(1, (crown.y0 - hb) / R));
    arc(0, a, 10); pts.push([crown.w / 2, crown.y0], [crown.w / 2, crown.y1], [-crown.w / 2, crown.y1], [-crown.w / 2, crown.y0]); arc(Math.PI - a, Math.PI, 10);
  }
  const paint = (P) => {
    P.fill(C.timber); P.felt(0.5);
    P.layer((g) => { g.beginPath(); g.moveTo(-r, 0.16); g.lineTo(r, 0.16); g.lineTo(r, hb); g.arc(0, hb, r, 0, Math.PI); g.closePath(); g.fill(); }, bg, { lip: 0.6 });
    P.layer((g) => rect(g, -r, 0.16, 2 * r, 0.3), floor, { lip: 0.4, shadow: 0.5 });
    scene(P);
    P.draw((g) => { g.fillStyle = C.gold; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI; g.beginPath(); g.arc(Math.cos(a) * (R - 0.08), hb + Math.sin(a) * (R - 0.08), 0.045, 0, TAU); g.fill(); } });
    if (label) {
      const ly = hb + R * 0.42, lw = W * 0.78;
      P.layer((g) => poly(g, [[-lw / 2 - 0.18, ly - 0.06], [-lw / 2, ly + 0.2], [-lw / 2 - 0.18, ly + 0.46], [lw / 2 + 0.18, ly + 0.46], [lw / 2, ly + 0.2], [lw / 2 + 0.18, ly - 0.06]]), C.creamB, { lip: 0.5 });
      P.draw((g) => pair(g, label[1], label[0], 0, ly + 0.08, 0.26, C.redDeep, C.red, lw - 0.1));
    }
  };
  return { pts, paint, w: W, h: crown ? crown.y1 : hb + R };
}

// her pose in each alcove (also where her speech bubble hangs)
const HER = {
  cooking: { x: -0.62, y: 0.3, s: 0.9, arms: 'stir', mouth: 'open' },
  music: { x: 0, y: 0.22, s: 0.95, sit: true, arms: 'ears', eyes: 'closed', mouth: 'open' },
  kdrama: { x: -0.62, y: 0.2, s: 0.9, sit: true, arms: 'front', tear: true },
  movies: { x: 0, y: 0.2, s: 0.88, sit: true, arms: 'front', eyes: 'wide', mouth: 'o' },
  walks: { x: 0.02, y: 0.24, s: 0.92, arms: 'hold' },
  yoga: { x: 0, y: 0.36, s: 1.0, lotus: true, arms: 'namaste', eyes: 'closed' },
};
const HOBBY = {
  cooking: ['COOKING', 'खाना', '#f6d98e', '#c9a06a', (P) => {
    P.layer((g) => { rect(g, -1.4, 2.5, 1.3, 0.07); rect(g, -1.3, 2.36, 0.06, 0.16); rect(g, -0.25, 2.36, 0.06, 0.16); }, C.timber, { lip: 0.4 });
    P.layer((g) => { [['#e8b228', -1.28], ['#c8402e', -0.96], ['#4f8a3a', -0.64], ['#8a5234', -0.36]].forEach(([c, x]) => { g.fillStyle = c; rect(g, x, 2.57, 0.24, 0.32); g.fillStyle = '#f2ecdc'; rect(g, x - 0.02, 2.87, 0.28, 0.08); }); }, C.gold, { lip: 0.4 });
    const D = doll(P, HER.cooking);
    P.layer((g) => rect(g, 0.12, 0.16, 1.42, 0.96), C.timber, { lip: 0.5 });
    P.draw((g) => { g.fillStyle = 'rgba(60,30,10,0.35)'; rect(g, 0.12, 0.62, 1.42, 0.03); rect(g, 0.82, 0.16, 0.03, 0.96); g.fillStyle = C.gold; for (const x of [0.5, 1.15]) { g.beginPath(); g.arc(x, 0.85, 0.04, 0, TAU); g.fill(); } });
    P.layer((g) => rect(g, 0.2, 1.12, 1.26, 0.14), '#4a4a52', { lip: 0.4 });
    P.glow((g) => { g.beginPath(); g.ellipse(0.84, 1.3, 0.34, 0.05, 0, 0, TAU); g.fill(); });
    P.draw((g) => { g.fillStyle = '#ff9a3c'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(0.56 + i * 0.11, 1.31, 0.03, 0.06, 0, 0, TAU); g.fill(); } });
    P.layer((g) => { g.beginPath(); g.moveTo(0.34, 1.62); g.lineTo(1.34, 1.62); g.ellipse(0.84, 1.62, 0.5, 0.3, 0, 0, Math.PI, true); g.fill(); rect(g, 0.2, 1.56, 0.18, 0.06); rect(g, 1.3, 1.56, 0.18, 0.06); }, '#2b2b30', { lip: 0.6 });
    P.layer((g) => { g.beginPath(); g.ellipse(0.84, 1.61, 0.45, 0.07, 0, 0, TAU); g.fill(); }, '#e0843a', { lip: 0.3, shadow: 0 });
    const [hx, hy] = D.hands[1];
    P.layer((g) => { g.lineWidth = 0.06; g.beginPath(); g.moveTo(hx - 0.05, hy - 0.03); g.lineTo(0.72, 1.66); g.stroke(); g.beginPath(); g.ellipse(0.74, 1.66, 0.11, 0.05, 0, 0, TAU); g.fill(); }, '#b8b8c0', { lip: 0.4 });
    P.draw((g) => { g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 0.05; g.lineCap = 'round'; for (const x of [0.6, 0.86, 1.1]) { g.beginPath(); g.moveTo(x, 1.78); g.bezierCurveTo(x - 0.14, 1.95, x + 0.14, 2.1, x, 2.3); g.stroke(); } });
  }],
  music: ['MUSIC', 'संगीत', '#cbbbe8', '#8f78b4', (P) => {
    P.draw((g) => { g.fillStyle = C.cobalt; note(g, -1.15, 2.4, 0.7, -0.2); note(g, 0.95, 2.75, 0.6, 0.25); g.fillStyle = C.red; note(g, 1.12, 1.85, 0.5, 0.1); note(g, -1.25, 1.55, 0.45, -0.1); });
    chair(P, 0, { y: 0.2, col: '#8a5234', s: 0.95 });
    const D = doll(P, HER.music);
    const [hx, hy] = D.head, s = 0.95;
    P.layer((g) => { g.lineWidth = 0.1; g.beginPath(); g.arc(hx, hy + 0.02, 0.66 * s, 0.08 * Math.PI, 0.92 * Math.PI); g.stroke(); for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(hx + sx * 0.6 * s, hy - 0.04, 0.14, 0.21, 0, 0, TAU); g.fill(); } }, C.cobalt, { lip: 0.5 });
    P.layer((g) => { for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(hx + sx * 0.66 * s, hy - 0.04, 0.06, 0.14, 0, 0, TAU); g.fill(); } }, C.red, { lip: 0.3 });
    P.layer((g) => { poly(g, [[1.0, 0.46], [1.4, 0.46], [1.34, 0.86], [1.06, 0.86]]); }, '#c4633f', { lip: 0.4 });
    P.layer((g) => { for (const [x, y, a] of [[1.2, 1.15, 0], [1.02, 1.05, 0.6], [1.38, 1.05, -0.6]]) { g.beginPath(); g.ellipse(x, y, 0.1, 0.26, a, 0, TAU); g.fill(); } }, C.leaf, { lip: 0.4 });
  }],
  kdrama: ['K-DRAMAS', 'के-ड्रामा', '#f6c9cf', '#d98c99', (P) => {
    const cx = -0.62;
    P.layer((g) => { g.beginPath(); g.moveTo(cx - 0.78, 0.2); g.lineTo(cx - 0.78, 1.7); g.quadraticCurveTo(cx - 0.78, 2.3, cx, 2.3); g.quadraticCurveTo(cx + 0.78, 2.3, cx + 0.78, 1.7); g.lineTo(cx + 0.78, 0.2); g.closePath(); g.fill(); rect(g, cx - 0.72, 0.2, 1.44, 0.62); }, '#c0485a', { lip: 0.6 });
    const D = doll(P, HER.kdrama);
    P.layer((g) => { rect(g, cx - 0.98, 0.2, 0.3, 1.15); rect(g, cx + 0.68, 0.2, 0.3, 1.15); g.beginPath(); g.arc(cx - 0.83, 1.35, 0.15, 0, TAU); g.arc(cx + 0.83, 1.35, 0.15, 0, TAU); g.fill(); }, '#a83a4c', { lip: 0.5 });
    const [ax, ay] = D.hands[0], hx = (ax + D.hands[1][0]) / 2;
    P.layer((g) => { const y = ay + 0.02; g.beginPath(); g.moveTo(hx, y - 0.22); g.bezierCurveTo(hx - 0.42, y + 0.05, hx - 0.24, y + 0.36, hx, y + 0.18); g.bezierCurveTo(hx + 0.24, y + 0.36, hx + 0.42, y + 0.05, hx, y - 0.22); g.fill(); }, '#ef8a9c', { lip: 0.5 });
    P.layer((g) => { rect(g, 0.55, 0.2, 0.95, 0.56); rect(g, 0.6, 0.2, 0.08, 0.05); }, C.timber, { lip: 0.5 });
    P.layer((g) => { rect(g, 0.44, 0.8, 1.16, 0.86); rect(g, 0.98, 0.76, 0.08, 0.06); }, '#2a2430', { lip: 0.6 });
    const scr = (g) => rect(g, 0.52, 0.88, 1.0, 0.7);
    P.layer(scr, '#a9dcea', { lip: 0, shadow: 0 });
    P.draw((g) => { g.fillStyle = '#5b4a6a'; for (const [x, d] of [[0.82, 1], [1.22, -1]]) { g.beginPath(); g.arc(x, 1.3, 0.08, 0, TAU); g.fill(); poly(g, [[x - 0.12, 0.88], [x + 0.12, 0.88], [x + 0.08 * d, 1.2], [x - 0.04 * d, 1.2]]); } g.fillStyle = C.red; g.beginPath(); const x = 1.02, y = 1.38; g.moveTo(x, y - 0.07); g.bezierCurveTo(x - 0.14, y + 0.02, x - 0.06, y + 0.12, x, y + 0.05); g.bezierCurveTo(x + 0.06, y + 0.12, x + 0.14, y + 0.02, x, y - 0.07); g.fill(); });
    P.glow((g) => { g.globalAlpha = 0.6; scr(g); });
    P.layer((g) => { rect(g, 0.62, 0.76, 0.18, 0.18); }, '#f7f1e6', { lip: 0.3 });
  }],
  movies: ['MOVIES', 'फ़िल्में', '#4b2032', '#2e1420', (P) => {
    P.layer((g) => { for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 1.54, 3.6); g.lineTo(sx * 1.0, 3.6); g.quadraticCurveTo(sx * 1.15, 2.6, sx * 1.5, 2.2); g.lineTo(sx * 1.54, 2.2); g.closePath(); g.fill(); } }, C.redDeep, { lip: 0.5 });
    P.draw((g) => { g.fillStyle = C.gold; for (const sx of [-1, 1]) rect(g, sx * 1.42 - 0.08, 2.3, 0.16, 0.1); });
    P.layer((g) => { const seat = (x0, x1) => { g.beginPath(); g.moveTo(x0, 0.7); g.lineTo(x0, 1.75); g.quadraticCurveTo(x0, 2.05, (x0 + x1) / 2, 2.05); g.quadraticCurveTo(x1, 2.05, x1, 1.75); g.lineTo(x1, 0.7); g.closePath(); g.fill(); }; seat(-0.6, 0.6); seat(-1.54, -0.74); seat(0.74, 1.54); rect(g, -1.54, 0.2, 3.08, 0.55); }, '#b8323a', { lip: 0.5 });
    const D = doll(P, HER.movies);
    P.layer((g) => { for (const x of [-0.72, 0.72]) rect(g, x - 0.07, 0.2, 0.14, 0.95); }, '#3a1826', { lip: 0.4 });
    const [, hy] = D.hands[0];
    P.layer((g) => { poly(g, [[-0.25, hy - 0.22], [0.25, hy - 0.22], [0.32, hy + 0.26], [-0.32, hy + 0.26]]); }, '#f7f1e6', { lip: 0.5 });
    P.draw((g) => { g.fillStyle = C.red; for (const x of [-0.17, 0.05]) poly(g, [[x, hy - 0.22], [x + 0.12, hy - 0.22], [x + 0.15, hy + 0.26], [x + 0.02, hy + 0.26]]); });
    P.layer((g) => { for (const [x, y, rr] of [[-0.22, 0.32, 0.11], [-0.06, 0.38, 0.12], [0.12, 0.35, 0.12], [0.26, 0.3, 0.1], [0.02, 0.48, 0.1], [0.45, 0.62, 0.06], [-0.48, 0.7, 0.05]]) { g.beginPath(); g.arc(x, hy + y, rr, 0, TAU); g.fill(); } }, '#fff3c4', { lip: 0.4 });
    P.glow((g) => { g.globalAlpha = 0.25; g.beginPath(); g.ellipse(0, 1.9, 0.75, 0.9, 0, 0, TAU); g.fill(); });
  }],
  walks: ['NATURE WALKS', 'सैर', '#cfe6ef', '#e6d3a8', (P) => {
    P.layer((g) => { g.beginPath(); g.arc(0.95, 3.15, 0.32, 0, TAU); g.fill(); }, '#f8cf6a', { lip: 0.3 });
    P.layer((g) => { g.beginPath(); g.moveTo(-1.54, 0.4); g.lineTo(-1.54, 1.7); g.quadraticCurveTo(-0.6, 2.35, 0.3, 1.75); g.quadraticCurveTo(1.0, 1.35, 1.54, 1.9); g.lineTo(1.54, 0.4); g.closePath(); g.fill(); }, '#a8cc84', { lip: 0.5 });
    P.layer((g) => { g.beginPath(); g.moveTo(-1.54, 0.3); g.lineTo(-1.54, 1.0); g.quadraticCurveTo(-0.4, 1.35, 0.6, 1.0); g.quadraticCurveTo(1.1, 0.85, 1.54, 1.15); g.lineTo(1.54, 0.3); g.closePath(); g.fill(); }, C.leafLight, { lip: 0.5 });
    P.layer((g) => { rect(g, -1.22, 1.0, 0.1, 0.9); rect(g, 1.12, 0.95, 0.08, 0.5); }, C.bark, { lip: 0.3 });
    P.layer((g) => { g.beginPath(); g.arc(-1.17, 2.15, 0.36, 0, TAU); g.arc(-1.0, 1.85, 0.26, 0, TAU); g.fill(); g.beginPath(); g.arc(1.16, 1.5, 0.24, 0, TAU); g.fill(); }, C.leaf, { lip: 0.5 });
    P.layer((g) => { g.beginPath(); g.moveTo(-0.55, 0.16); g.quadraticCurveTo(-0.1, 0.7, 0.35, 1.05); g.lineTo(0.55, 1.05); g.quadraticCurveTo(0.4, 0.6, 0.75, 0.16); g.closePath(); g.fill(); }, '#ecdcb4', { lip: 0.3, shadow: 0.3 });
    P.draw((g) => { for (const [x, y, c] of [[-1.35, 0.55, '#f2a0b4'], [-0.95, 0.75, '#fff3c4'], [-1.2, 0.95, C.gold], [1.0, 0.6, '#f2a0b4'], [1.3, 0.85, '#fff3c4'], [0.85, 0.9, C.gold], [-0.7, 0.45, C.red]]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, 0.05, 0, TAU); g.fill(); } g.fillStyle = C.orange; for (const [dx, dy, a] of [[-0.09, 0.04, 0.5], [0.09, 0.04, -0.5], [-0.07, -0.05, -0.3], [0.07, -0.05, 0.3]]) { g.beginPath(); g.ellipse(0.98 + dx, 2.35 + dy, 0.08, 0.05, a, 0, TAU); g.fill(); } g.fillStyle = INK; rect(g, 0.97, 2.26, 0.02, 0.17); });
    const D = doll(P, HER.walks);
    const [hx, hy] = D.hands[1];
    P.draw((g) => { g.strokeStyle = C.leafDark; g.lineWidth = 0.04; g.beginPath(); g.moveTo(hx, hy - 0.05); g.lineTo(hx + 0.02, hy + 0.36); g.stroke(); });
    P.layer((g) => { for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; g.beginPath(); g.arc(hx + 0.02 + Math.cos(a) * 0.09, hy + 0.42 + Math.sin(a) * 0.09, 0.07, 0, TAU); g.fill(); } }, '#f08aa4', { lip: 0.4 });
    P.draw((g) => { g.fillStyle = C.gold; g.beginPath(); g.arc(hx + 0.02, hy + 0.42, 0.05, 0, TAU); g.fill(); });
    const [c0x, c0y] = D.to(-0.3, D.hip + 0.72), [c1x, c1y] = D.to(0.12, D.hip + 0.3);
    P.draw((g) => { g.strokeStyle = '#3a2416'; g.lineWidth = 0.035; g.beginPath(); g.moveTo(c0x, c0y); g.lineTo(c1x, c1y); g.stroke(); });
    P.layer((g) => { rect(g, c1x - 0.02, c1y - 0.16, 0.34, 0.22); }, '#2a2430', { lip: 0.4 });
    P.draw((g) => { g.fillStyle = '#7fb0d0'; g.beginPath(); g.arc(c1x + 0.15, c1y - 0.05, 0.065, 0, TAU); g.fill(); g.fillStyle = C.red; rect(g, c1x + 0.24, c1y + 0.01, 0.05, 0.03); });
  }],
  yoga: ['YOGA', 'योग', '#f9d5a8', '#e8b682', (P) => {
    P.draw((g) => { g.strokeStyle = 'rgba(245,164,66,0.45)'; g.lineWidth = 0.06; g.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 1.08, 2.05 + Math.sin(a) * 1.08); g.lineTo(Math.cos(a) * 1.3, 2.05 + Math.sin(a) * 1.3); g.stroke(); } });
    P.layer((g) => { g.beginPath(); g.arc(0, 2.05, 0.95, 0, TAU); g.fill(); }, '#f5a442', { lip: 0.4 });
    P.glow((g) => { g.globalAlpha = 0.3; g.beginPath(); g.arc(0, 2.05, 0.95, 0, TAU); g.fill(); });
    P.layer((g) => rect(g, -1.3, 0.3, 2.6, 0.13), '#7b5aa6', { lip: 0.4 });
    doll(P, HER.yoga);
    P.layer((g) => { g.beginPath(); g.moveTo(0.95, 0.5); g.lineTo(1.4, 0.5); g.quadraticCurveTo(1.32, 0.28, 1.17, 0.28); g.quadraticCurveTo(1.02, 0.28, 0.95, 0.5); g.fill(); }, '#b8613a', { lip: 0.4 });
    const flame = (g) => { g.beginPath(); g.moveTo(1.17, 0.52); g.quadraticCurveTo(1.27, 0.62, 1.17, 0.8); g.quadraticCurveTo(1.07, 0.62, 1.17, 0.52); g.fill(); };
    P.layer(flame, '#ffb43c', { lip: 0.2, shadow: 0 });
    P.glow(flame);
    P.layer((g) => { rect(g, -1.38, 0.3, 0.32, 0.3); }, '#c4633f', { lip: 0.4 });
    P.layer((g) => { for (const [x, y, a] of [[-1.22, 0.85, 0], [-1.36, 0.74, 0.7], [-1.08, 0.74, -0.7]]) { g.beginPath(); g.ellipse(x, y, 0.08, 0.22, a, 0, TAU); g.fill(); } }, C.leaf, { lip: 0.4 });
  }],
};
export const HOBBY_KEYS = Object.keys(HOBBY);
/** One of her hobbies: an alcove with her at it. */
export function hobbyAlcove(key) {
  const [en, hi, bg, floor, scene] = HOBBY[key];
  return { ...alcove(3.4, 3.0, bg, floor, [en, hi], scene), head: headOf(HER[key]) };
}

const UPSC_HER = { x: -0.12, y: 0.24, s: 0.92, sit: true, arms: 'book' };
/** Next station, UPSC: a night-time study nook (her at the desk, the North Star in the window) under a station board. */
export function upscNook() {
  const W = 3.8, hb = 3.0, BW = 5.6, y0 = 4.5, y1 = 6.3;
  const piece = alcove(W, hb, '#26346a', '#4a3a5a', null, (P) => {
    P.layer((g) => rect(g, -1.42, 2.5, 1.0, 1.05), C.creamB, { lip: 0.5 });
    P.layer((g) => rect(g, -1.34, 2.58, 0.84, 0.89), '#17204a', { lip: 0, shadow: 0 });
    P.draw((g) => { g.fillStyle = C.creamB; rect(g, -0.94, 2.58, 0.04, 0.89); rect(g, -1.34, 3.0, 0.84, 0.04); g.fillStyle = 'rgba(255,248,220,0.8)'; for (const [x, y] of [[-1.2, 2.75], [-0.62, 3.3], [-1.25, 3.32], [-0.7, 2.7]]) { g.beginPath(); g.arc(x, y, 0.025, 0, TAU); g.fill(); } g.fillStyle = '#ffd27a'; star5(g, -1.1, 3.22, 0.12); });
    P.glow((g) => star5(g, -1.1, 3.22, 0.14));
    P.layer((g) => { g.beginPath(); g.arc(1.05, 3.15, 0.3, 0, TAU); g.fill(); }, C.creamB, { lip: 0.5 });
    P.draw((g) => { g.strokeStyle = INK; g.lineWidth = 0.04; g.beginPath(); g.moveTo(1.05, 3.15); g.lineTo(1.05, 3.35); g.moveTo(1.05, 3.15); g.lineTo(1.2, 3.08); g.stroke(); });
    const D = doll(P, UPSC_HER);
    const [lx, ly] = D.hands[0], [rx] = D.hands[1];
    P.layer((g) => { const m = (lx + rx) / 2; poly(g, [[lx - 0.12, ly - 0.1], [m, ly - 0.04], [m, ly + 0.38], [lx - 0.12, ly + 0.3]]); poly(g, [[rx + 0.12, ly - 0.1], [m, ly - 0.04], [m, ly + 0.38], [rx + 0.12, ly + 0.3]]); }, '#fbf6ea', { lip: 0.4 });
    P.draw((g) => { const m = (lx + rx) / 2; g.strokeStyle = 'rgba(60,40,20,0.4)'; g.lineWidth = 0.02; for (let k = 0; k < 4; k++) { const y = ly + 0.04 + k * 0.07; g.beginPath(); g.moveTo(lx - 0.04, y); g.lineTo(m - 0.05, y + 0.02); g.moveTo(m + 0.05, y + 0.02); g.lineTo(rx + 0.04, y); g.stroke(); } });
    P.layer((g) => { rect(g, -1.62, 0.16, 3.24, 0.98); }, C.timber, { lip: 0.6 });
    P.layer((g) => rect(g, -1.74, 1.1, 3.48, 0.12), shade(C.timber, -0.18), { lip: 0.5 });
    P.draw((g) => { g.fillStyle = 'rgba(60,30,10,0.35)'; rect(g, -1.62, 0.7, 3.24, 0.03); g.fillStyle = C.gold; for (const x of [-0.9, 0.9]) { g.beginPath(); g.arc(x, 0.92, 0.045, 0, TAU); g.fill(); } });
    P.layer((g) => { [['#c8402e', 0.8, 0], ['#2f4a9a', 0.72, 0.05], ['#e4ac3c', 0.78, -0.04], ['#2f8a86', 0.66, 0.02]].forEach(([c, w, d], k) => { g.fillStyle = c; rect(g, -1.62 + d, 1.22 + k * 0.15, w, 0.14); }); }, C.red, { lip: 0.35 });
    P.draw((g) => { g.fillStyle = 'rgba(255,255,255,0.85)'; rect(g, -1.5, 1.27, 0.5, 0.025); rect(g, -1.45, 1.42, 0.45, 0.025); txt(g, 'NCERT', -1.24, 1.68, 0.08, { color: '#fff' }); });
    P.layer((g) => { poly(g, [[0.58, 1.22], [0.82, 1.22], [0.86, 1.52], [0.54, 1.52]]); }, '#c98a3a', { lip: 0.4 });
    P.draw((g) => { g.fillStyle = 'rgba(255,240,210,0.6)'; rect(g, 0.55, 1.46, 0.3, 0.05); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 0.03; g.beginPath(); g.moveTo(0.7, 1.6); g.bezierCurveTo(0.62, 1.72, 0.78, 1.82, 0.7, 1.94); g.stroke(); });
    P.layer((g) => { g.beginPath(); g.ellipse(1.3, 1.25, 0.22, 0.06, 0, 0, TAU); g.fill(); g.lineWidth = 0.06; g.beginPath(); g.moveTo(1.3, 1.25); g.lineTo(1.4, 1.95); g.lineTo(1.12, 2.25); g.stroke(); poly(g, [[1.18, 2.42], [0.9, 2.02], [1.24, 1.9]]); }, C.teal, { lip: 0.5 });
    P.draw((g) => { g.fillStyle = 'rgba(255,226,150,0.28)'; poly(g, [[0.95, 2.0], [1.22, 1.92], [1.0, 1.22], [0.2, 1.22]]); });
    P.glow((g) => { g.globalAlpha = 0.5; poly(g, [[0.95, 2.0], [1.22, 1.92], [1.0, 1.22], [0.2, 1.22]]); g.globalAlpha = 1; poly(g, [[0.98, 2.0], [1.2, 1.93], [1.1, 1.92]]); });
  }, { w: BW, y0, y1 });
  const inner = piece.paint;
  piece.paint = (P) => {
    inner(P);
    P.layer((g) => rect(g, -BW / 2, y0, BW, y1 - y0), BOARD, { lip: 0.9 });
    P.draw((g) => { g.strokeStyle = INK; g.lineWidth = 0.07; g.strokeRect(-BW / 2 + 0.16, y0 + 0.16, BW - 0.32, y1 - y0 - 0.32); pair(g, 'अगला स्टेशन', 'NEXT STATION', 0, y1 - 0.5, 0.22, C.red, C.red, BW - 0.8); txt(g, 'UPSC', 0, y0 + 0.62, 0.66); txt(g, 'CIVIL SERVICES', 0, y0 + 0.3, 0.22, { color: shade(C.ink, 0.1) }); });
    P.innerShade(shade(C.ink, -0.4), { alpha: 0.12, blurPx: 8 });
  };
  piece.head = headOf(UPSC_HER);
  return piece;
}

const SCHOOL_HER = { x: 0, y: 0.42, s: 0.84, arms: 'wave', outfit: 'uniform', plaits: true, mouth: 'open' };
/** Her school, Bokaro Ispat Sr. Sec. School: the name across the front, the tricolour on top, two blackboards with her
 *  Class 10 and Class 12, and her in the doorway in uniform and plaits, waving. */
export function schoolBuilding() {
  const W = 8.6, Hw = 4.5, cx = 1.45, Hc = 5.5, ap = 6.3, ys = Hc + (cx - 0.05) / cx * (ap - Hc);
  const pts = [[-W / 2, 0], [W / 2, 0], [W / 2, Hw], [cx, Hw], [cx, Hc], [0.05, ys], [0.05, 6.95], [1.05, 6.95], [1.05, 7.6], [0.05, 7.6], [0.05, 7.75], [-0.05, 7.75], [-0.05, ys], [-cx, Hc], [-cx, Hw], [-W / 2, Hw]];
  const CHALK = 'rgba(246,244,232,0.95)', CHALKY = '#f6e39a';
  const paint = (P) => {
    P.fill('#f1d9a6'); P.felt(0.5);
    P.layer((g) => rect(g, -cx, 0, 2 * cx, Hc), '#f6e3b8', { lip: 0.6 });
    P.layer((g) => poly(g, [[-cx - 0.12, Hc - 0.02], [cx + 0.12, Hc - 0.02], [0, ap]]), '#c4633f', { lip: 0.6 });
    P.layer((g) => { g.beginPath(); g.arc(0, Hc + 0.3, 0.2, 0, TAU); g.fill(); }, C.creamB, { lip: 0.4 });
    P.draw((g) => { g.strokeStyle = INK; g.lineWidth = 0.03; g.beginPath(); g.moveTo(0, Hc + 0.3); g.lineTo(0, Hc + 0.44); g.moveTo(0, Hc + 0.3); g.lineTo(0.1, Hc + 0.26); g.stroke(); });
    P.layer((g) => { rect(g, -W / 2, Hw - 0.22, W, 0.22); rect(g, -cx - 0.1, Hc - 0.2, 2 * cx + 0.2, 0.2); }, '#b5513a', { lip: 0.5 });
    P.layer((g) => rect(g, -W / 2, 0, W, 0.42), '#a8513a', { lip: 0.5 });
    P.layer((g) => { rect(g, -0.95, 0, 1.9, 0.22); rect(g, -0.75, 0.2, 1.5, 0.22); }, C.stone, { lip: 0.5 });
    // upper windows, lit at night
    const wins = []; for (const x0 of [-W / 2 + 0.25, cx + 0.25]) for (let i = 0; i < 3; i++) wins.push(x0 + i * 0.9);
    P.layer((g) => { for (const x of wins) rect(g, x, 2.6, 0.62, 0.7); }, '#2f6b4a', { lip: 0.5 });
    const panes = (g) => { for (const x of wins) { rect(g, x + 0.07, 2.67, 0.22, 0.56); rect(g, x + 0.33, 2.67, 0.22, 0.56); } };
    P.draw((g) => { g.fillStyle = '#f3e2a8'; panes(g); });
    P.glow((g) => { g.globalAlpha = 0.7; panes(g); });
    // the name board
    P.layer((g) => rect(g, -W / 2 + 0.25, 3.45, W - 0.5, 0.72), C.red, { lip: 0.6 });
    P.layer((g) => rect(g, -W / 2 + 0.35, 3.55, W - 0.7, 0.52), C.creamB, { lip: 0.3, shadow: 0 });
    P.draw((g) => txt(g, 'BOKARO ISPAT SR. SEC. SCHOOL', 0, 3.63, 0.38, { color: C.redDeep, maxW: W - 1.0 }));
    P.layer((g) => rect(g, -0.75, 2.66, 1.5, 0.56), C.creamB, { lip: 0.4 });
    P.draw((g) => txt(g, 'विद्यालय', 0, 2.8, 0.3, { font: DEVA, weight: 400, color: C.redDeep }));
    // the door, and her in it
    P.layer((g) => { rect(g, -0.55, 0.42, 1.1, 1.58); g.beginPath(); g.arc(0, 2.0, 0.55, 0, Math.PI); g.fill(); }, C.creamB, { lip: 0.5 });
    P.layer((g) => { rect(g, -0.45, 0.42, 0.9, 1.58); g.beginPath(); g.arc(0, 2.0, 0.45, 0, Math.PI); g.fill(); }, '#2f4f8a', { lip: 0.3 });
    const D = doll(P, SCHOOL_HER);
    P.layer(D.T((g) => { g.lineWidth = 0.07; g.lineCap = 'round'; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 0.3, D.hip + 0.76); g.lineTo(sx * 0.36, D.hip + 0.1); g.stroke(); } }), '#c8402e', { lip: 0.3 });
    // potted plants by the door
    P.layer((g) => { for (const x of [-1.05, 1.05]) poly(g, [[x - 0.16, 0.42], [x + 0.16, 0.42], [x + 0.2, 0.74], [x - 0.2, 0.74]]); }, '#c4633f', { lip: 0.4 });
    P.layer((g) => { for (const x of [-1.05, 1.05]) { g.beginPath(); g.arc(x, 0.98, 0.24, 0, TAU); g.arc(x - 0.14, 0.86, 0.16, 0, TAU); g.arc(x + 0.14, 0.86, 0.16, 0, TAU); g.fill(); } }, C.leaf, { lip: 0.5 });
    // the blackboards
    const boards = [-W / 2 + 0.22, cx + 0.22];
    P.layer((g) => { for (const x of boards) rect(g, x - 0.08, 0.6, 2.6, 1.86); }, C.timber, { lip: 0.6 });
    P.layer((g) => { for (const x of boards) rect(g, x, 0.68, 2.44, 1.7); }, '#24382e', { lip: 0.2, shadow: 0 });
    P.draw((g) => {
      const [a, b] = boards.map((x) => x + 1.22);
      txt(g, 'CLASS 10  ·  2019', a, 1.98, 0.27, { color: CHALKY, maxW: 2.2 });
      g.fillStyle = 'rgba(246,244,232,0.6)'; rect(g, a - 0.95, 1.86, 1.9, 0.025);
      txt(g, 'FINALIST', a, 1.5, 0.2, { color: CHALK }); txt(g, 'Science Congress', a, 1.15, 0.24, { font: SLAB, weight: 600, color: CHALK, maxW: 2.2 }); txt(g, 'Child Rights Congress', a, 0.82, 0.24, { font: SLAB, weight: 600, color: CHALK, maxW: 2.2 });
      txt(g, 'CLASS 12  ·  2021', b, 1.98, 0.27, { color: CHALKY, maxW: 2.2 });
      g.fillStyle = 'rgba(246,244,232,0.6)'; rect(g, b - 0.95, 1.86, 1.9, 0.025);
      txt(g, '95.40%', b, 1.12, 0.52, { color: CHALK }); txt(g, 'HUMANITIES', b, 0.82, 0.2, { color: CHALKY });
      g.strokeStyle = 'rgba(246,244,232,0.7)'; g.lineWidth = 0.03; star5(g, b + 0.92, 1.55, 0.1);
    });
    // the flag
    P.layer((g) => rect(g, -0.05, ys - 0.3, 0.1, 7.75 - ys + 0.3), '#8a8f98', { lip: 0.3 });
    P.layer((g) => { g.fillStyle = '#f09a36'; rect(g, 0.05, 7.38, 1.0, 0.22); g.fillStyle = '#fbf8f0'; rect(g, 0.05, 7.16, 1.0, 0.22); g.fillStyle = '#2e8b3e'; rect(g, 0.05, 6.95, 1.0, 0.21); }, '#fbf8f0', { lip: 0.4 });
    P.draw((g) => { g.strokeStyle = '#24356e'; g.lineWidth = 0.025; g.beginPath(); g.arc(0.55, 7.27, 0.075, 0, TAU); g.stroke(); });
    P.innerShade(shade(C.ink, -0.4), { alpha: 0.12, blurPx: 8 });
  };
  return { pts, paint, w: W, h: 7.75, head: headOf(SCHOOL_HER), keep: [[-W / 2 + 0.1, 0.55, -W / 2 + 2.75, 2.5], [cx + 0.1, 0.55, cx + 2.75, 2.5], [-W / 2 + 0.3, 3.4, W / 2 - 0.3, 4.1], [-0.9, 2.65, 0.9, 3.2]] };
}

const COLLEGE_HER = { x: 0.55, y: 0.46, s: 0.8, arms: 'wave', outfit: 'gown', cap: true, mouth: 'open' };
/** Her college, BBMKU Dhanbad: a domed hall with a columned portico, the seal in the pediment, a banner for her degree,
 *  and her on the steps in cap and gown with the scroll held up, a globe beside her. */
export function collegeBuilding(seal) {
  const W = 9.4, Hw = 4.2, px = 2.25, pb = 4.6, ap = 5.62, yAt = (x) => pb + (px - x) / px * (ap - pb), cy = 5.9;
  const pts = [[-W / 2, 0], [W / 2, 0], [W / 2, Hw], [px, Hw], [px, pb], [1.0, yAt(1.0)], [1.0, cy]];
  for (let i = 1; i < 20; i++) { const a = i / 20 * Math.PI; if (i === 10) pts.push([0.06, cy + 1], [0.06, cy + 1.42], [-0.06, cy + 1.42], [-0.06, cy + 1]); else pts.push([Math.cos(a), cy + Math.sin(a)]); }
  pts.push([-1.0, cy], [-1.0, yAt(1.0)], [-px, pb], [-px, Hw], [-W / 2, Hw]);
  const CREAM = '#f4ead2';
  const paint = (P) => {
    P.fill('#b9573e'); P.felt(0.5);
    P.marks('brick', { color: shade('#b9573e', -0.3), alpha: 0.3, size: 0.24 });
    // the dome
    P.layer((g) => rect(g, -1.0, 5.0, 2.0, 0.95), '#efe3c6', { lip: 0.5 });
    P.layer((g) => { g.beginPath(); g.arc(0, cy, 1.0, 0, Math.PI); g.closePath(); g.fill(); }, '#e2cfa4', { lip: 0.6 });
    P.draw((g) => { g.strokeStyle = 'rgba(120,80,40,0.35)'; g.lineWidth = 0.03; for (const k of [-0.6, -0.25, 0.25, 0.6]) { g.beginPath(); g.ellipse(0, cy, Math.abs(k), 1.0, 0, k < 0 ? Math.PI / 2 : 0, k < 0 ? Math.PI : Math.PI / 2); g.stroke(); } g.fillStyle = 'rgba(120,80,40,0.3)'; for (const x of [-0.7, -0.35, 0, 0.35, 0.7]) rect(g, x - 0.06, 5.25, 0.12, 0.45); });
    P.layer((g) => { rect(g, -0.06, cy + 1, 0.12, 0.3); g.beginPath(); g.arc(0, cy + 1.34, 0.09, 0, TAU); g.fill(); }, C.gold, { lip: 0.4 });
    // wings: arched windows, lit at night
    const wins = []; for (const x0 of [-W / 2 + 0.3, px + 0.3]) for (let i = 0; i < 3; i++) wins.push(x0 + i * 0.75);
    const arch = (g, x, y, w, h) => { rect(g, x, y, w, h - w / 2); g.beginPath(); g.arc(x + w / 2, y + h - w / 2, w / 2, 0, Math.PI); g.fill(); };
    P.layer((g) => { for (const x of wins) for (const y of [0.75, 2.1]) arch(g, x - 0.06, y - 0.06, 0.62, 1.02); }, CREAM, { lip: 0.5 });
    const glass = (g) => { for (const x of wins) for (const y of [0.75, 2.1]) arch(g, x, y, 0.5, 0.9); };
    P.draw((g) => { g.fillStyle = '#3a2a44'; glass(g); });
    P.glow((g) => { g.globalAlpha = 0.55; glass(g); });
    P.layer((g) => { rect(g, -W / 2, 0, W, 0.45); rect(g, -W / 2, Hw - 0.2, W, 0.2); }, CREAM, { lip: 0.5 });
    // the portico
    P.layer((g) => rect(g, -px + 0.1, 0.45, 2 * px - 0.2, 3.0), '#8f3f2c', { lip: 0.3, shadow: 0 });
    P.layer((g) => poly(g, [[-px - 0.12, pb - 0.02], [px + 0.12, pb - 0.02], [0, ap]]), CREAM, { lip: 0.7 });
    P.layer((g) => { g.beginPath(); g.arc(0, 4.98, 0.36, 0, TAU); g.fill(); }, '#fbf8f0', { lip: 0.4 });
    P.draw((g) => { g.save(); g.beginPath(); g.arc(0, 4.98, 0.33, 0, TAU); g.clip(); imgAt(g, seal, -0.31, 4.66, 0.62, 0.66); g.restore(); });
    P.layer((g) => rect(g, -px, 4.02, 2 * px, pb - 4.02), CREAM, { lip: 0.5 });
    P.draw((g) => pair(g, 'धनबाद', 'DHANBAD', 0, 4.17, 0.26, C.redDeep, C.red, 2 * px - 0.4));
    P.layer((g) => { for (let i = 0; i < 6; i++) { const x = -1.9 + i * 0.76; rect(g, x - 0.15, 0.45, 0.3, 2.95); rect(g, x - 0.22, 3.3, 0.44, 0.15); rect(g, x - 0.2, 0.45, 0.4, 0.12); } }, CREAM, { lip: 0.6 });
    // the name band across the front
    P.layer((g) => rect(g, -W / 2 + 0.12, 3.45, W - 0.24, 0.57), CREAM, { lip: 0.5 });
    P.draw((g) => { txt(g, 'BINOD BIHARI MAHTO KOYALANCHAL UNIVERSITY', 0, 3.58, 0.3, { color: C.redDeep, maxW: W - 0.6 }); });
    // steps
    P.layer((g) => { rect(g, -2.5, 0, 5.0, 0.16); rect(g, -2.3, 0.15, 4.6, 0.16); rect(g, -2.1, 0.3, 4.2, 0.16); }, '#e9dcbc', { lip: 0.5 });
    // the banner for her degree
    P.draw((g) => { g.strokeStyle = INK; g.lineWidth = 0.025; g.beginPath(); g.moveTo(-1.9, 3.3); g.lineTo(-1.7, 3.28); g.moveTo(1.9, 3.3); g.lineTo(1.7, 3.28); g.stroke(); });
    P.layer((g) => { rect(g, -1.75, 2.6, 3.5, 0.7); for (const sx of [-1, 1]) poly(g, [[sx * 1.75, 2.6], [sx * 1.75, 2.42], [sx * 1.6, 2.6]]); }, C.red, { lip: 0.6 });
    P.draw((g) => { txt(g, 'B.A. GEOGRAPHY (HONS)', 0, 2.98, 0.24, { color: '#ffe19a', maxW: 3.2 }); txt(g, 'CGPA 7.31', 0, 2.7, 0.2, { color: '#fff3d8' }); });
    // her with the scroll, and the globe
    const D = doll(P, COLLEGE_HER);
    const [sx, sy] = D.hands[1];
    P.layer((g) => { g.save(); g.translate(sx, sy + 0.06); g.rotate(0.5); rect(g, -0.07, -0.22, 0.14, 0.46); g.restore(); }, '#fbf6ea', { lip: 0.4 });
    P.layer((g) => { g.save(); g.translate(sx, sy + 0.06); g.rotate(0.5); rect(g, -0.08, -0.03, 0.16, 0.06); g.restore(); }, C.red, { lip: 0.2 });
    P.layer((g) => { rect(g, -0.88, 0.46, 0.5, 0.08); rect(g, -0.66, 0.5, 0.06, 0.48); }, C.timber, { lip: 0.4 });
    P.layer((g) => { g.beginPath(); g.arc(-0.63, 1.36, 0.4, 0, TAU); g.fill(); }, '#3f86b8', { lip: 0.6 });
    P.layer((g) => { g.beginPath(); g.ellipse(-0.75, 1.5, 0.16, 0.12, 0.4, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-0.5, 1.22, 0.14, 0.16, -0.3, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-0.45, 1.56, 0.08, 0.06, 0, 0, TAU); g.fill(); }, C.leafLight, { lip: 0.3 });
    P.draw((g) => { g.strokeStyle = C.gold; g.lineWidth = 0.05; g.beginPath(); g.arc(-0.63, 1.36, 0.46, -0.2 * Math.PI, 1.2 * Math.PI); g.stroke(); });
    P.innerShade(shade(C.ink, -0.4), { alpha: 0.12, blurPx: 8 });
  };
  return { pts, paint, w: W, h: cy + 1.42, head: headOf(COLLEGE_HER), keep: [[-W / 2 + 0.3, 3.4, W / 2 - 0.3, 3.95], [-2.1, 4.0, 2.1, 4.5], [-1.8, 2.4, 1.8, 3.3]] };
}

/** The North Star's banner: cloth between two bamboo poles, its words lit at night. */
export function starBanner() {
  const W = 8.8, y0 = 3.3, y1 = 7.0, p = 0.13, T = 7.6, GOLD = '#ffd27a';
  const pts = [[-W / 2 - p, 0], [-W / 2 + p, 0], [-W / 2 + p, y0], [W / 2 - p, y0], [W / 2 - p, 0], [W / 2 + p, 0], [W / 2 + p, T], [W / 2 - p, T], [W / 2 - p, y1], [-W / 2 + p, y1], [-W / 2 + p, T], [-W / 2 - p, T]];
  const words = (g, col) => { txt(g, 'NO CHILD IN A MINE,', 0, y0 + 1.9, 0.92, { color: col, maxW: W - 1.0 }); txt(g, 'A KILN OR A FACTORY.', 0, y0 + 0.75, 0.92, { color: col, maxW: W - 1.0 }); };
  const paint = (P) => {
    P.fill(C.straw); P.felt(0.4);
    P.draw((g) => { g.fillStyle = shade(C.timber, -0.25); for (const x of [-W / 2, W / 2]) for (let y = 0.6; y < T; y += 1.1) rect(g, x - p, y, p * 2, 0.07); });
    P.layer((g) => { g.beginPath(); g.moveTo(-W / 2 + p, y1); g.lineTo(W / 2 - p, y1); g.lineTo(W / 2 - p, y0 + 0.2); for (let i = 0; i <= 16; i++) { const x = W / 2 - p - i * (W - 2 * p) / 16; g.lineTo(x, y0 + (i % 2 ? 0 : 0.22)); } g.closePath(); g.fill(); }, '#24356e', { lip: 0.7 });
    P.draw((g) => { g.fillStyle = C.gold; rect(g, -W / 2 + p, y1 - 0.16, W - 2 * p, 0.16); pair(g, 'ध्रुव तारा', 'MY NORTH STAR', 0, y1 - 0.75, 0.34, GOLD); words(g, '#fff0c8'); });
    P.glow((g) => words(g, '#fff'));
  };
  return { pts, paint, w: W + 0.3, h: T };
}

/** A kandil: a paper lantern on a bamboo gallows, a number on it, lit at night. */
export function statLantern(n, cap) {
  const pts = [[-2.0, 0], [-1.8, 0], [-1.8, 6.15], [-0.05, 6.15], [-0.05, 5.5], [-0.6, 5.5], [-1.1, 5.2], [-1.45, 4.4], [-1.45, 2.6], [-1.1, 1.8], [-0.15, 1.8], [-0.15, 1.0], [0.15, 1.0], [0.15, 1.8], [1.1, 1.8], [1.45, 2.6], [1.45, 4.4], [1.1, 5.2], [0.6, 5.5], [0.05, 5.5], [0.05, 6.35], [-2.0, 6.35]];
  const body = [[-1.1, 5.2], [1.1, 5.2], [1.45, 4.4], [1.45, 2.6], [1.1, 1.8], [-1.1, 1.8], [-1.45, 2.6], [-1.45, 4.4]];
  const paint = (P) => {
    P.fill(C.straw); P.felt(0.4);
    P.layer((g) => poly(g, body), '#f2a640', { lip: 0.7 });
    P.draw((g) => {
      g.fillStyle = 'rgba(255,240,200,0.35)'; poly(g, [[-1.1, 5.2], [-0.35, 5.2], [-0.5, 1.8], [-1.1, 1.8], [-1.45, 2.6], [-1.45, 4.4]]);
      g.fillStyle = C.red; rect(g, -1.45, 4.25, 2.9, 0.15); rect(g, -1.45, 2.6, 2.9, 0.15); poly(g, [[-0.6, 5.5], [0.6, 5.5], [1.1, 5.2], [-1.1, 5.2]]);
      for (const x of [-0.75, 0, 0.75]) { g.fillStyle = 'rgba(150,60,20,0.22)'; rect(g, x - 0.02, 1.85, 0.04, 3.3); }
      txt(g, n, 0, 3.15, 1.05, { color: '#2a1608', maxW: 2.6 });
      txt(g, 'MILLION', 0, 2.82, 0.26, { color: C.redDeep });
      // the caption sits in the shoulder of the lantern, which narrows toward the top: two short lines, each kept
      // inside the paper at its own height
      const L = wrapText(cap, 0.23, 1.85, SLAB, 600).slice(0, 2), y0 = L.length > 1 ? 4.88 : 4.72;
      L.forEach((l, k) => txt(g, l, 0, y0 - k * 0.28, 0.23, { font: SLAB, weight: 600, color: '#2a1608', maxW: k ? 2.2 : 1.95 }));
      g.fillStyle = C.red; for (const x of [-0.12, 0, 0.12]) rect(g, x - 0.03, 1.0, 0.06, 0.8);
    });
    P.glow((g) => { g.globalAlpha = 0.32; poly(g, body); });
  };
  return { pts, paint, w: 3.5, h: 6.4, cx: -0.27 };
}

/** One book on its stand: the real cover, a cream tag with the title and the author. */
export function bookStand(cover, title, author) {
  const ch = 3.0, cw = ch * (cover ? cover.naturalWidth / cover.naturalHeight : 0.66), ty0 = 0.95, ty1 = 2.3, c0 = 2.45, tw = 1.5;
  const pts = [[-1.2, 0], [-1.0, 0], [-1.0, ty0], [1.0, ty0], [1.0, 0], [1.2, 0], [1.2, ty0], [tw, ty0], [tw, ty1], [cw / 2 + 0.1, ty1], [cw / 2 + 0.1, c0 + ch + 0.1], [-cw / 2 - 0.1, c0 + ch + 0.1], [-cw / 2 - 0.1, ty1], [-tw, ty1], [-tw, ty0], [-1.2, ty0]];
  const paint = (P) => {
    P.fill(shade(C.timber, -0.15)); P.felt(0.5);
    P.layer((g) => rect(g, -tw, ty0, tw * 2, ty1 - ty0), C.creamB, { lip: 0.6 });
    P.draw((g) => {   // the title in at most two lines (smaller if it must), the author always on the tag below it
      const T = title.toUpperCase(), mw = tw * 2 - 0.3; let sz = 0.34; while (sz > 0.22 && wrapText(T, sz, mw, SIGN, 800).length > 2) sz -= 0.02;
      const L = wrapText(T, sz, mw, SIGN, 800).slice(0, 2), top = ty1 - 0.16 - sz;
      L.forEach((l, k) => txt(g, l, 0, top - k * sz * 1.02, sz, { color: C.redDeep, maxW: mw }));
      txt(g, author, 0, ty0 + 0.2, 0.22, { font: SLAB, weight: 600, maxW: mw, color: shade(C.ink, 0.15) });
    });
    P.layer((g) => { g.fillStyle = INK; rect(g, -cw / 2 - 0.05, c0 - 0.05, cw + 0.1, ch + 0.1); imgAt(g, cover, -cw / 2, c0, cw, ch); }, INK, { lip: 0.5 });
    P.draw((g) => { g.fillStyle = 'rgba(0,0,0,0.16)'; rect(g, -cw / 2, c0, 0.1, ch); g.fillStyle = C.red; poly(g, [[cw / 2 - 0.55, c0 + ch], [cw / 2 - 0.3, c0 + ch], [cw / 2 - 0.3, c0 + ch - 0.7], [cw / 2 - 0.425, c0 + ch - 0.58], [cw / 2 - 0.55, c0 + ch - 0.7]]); });
  };
  return { pts, paint, w: Math.max(tw * 2, cw + 0.2), h: c0 + ch + 0.1 };
}

/** A postcard on an easel among the flowers: her photo, its caption. */
export function easelCard(photo, cap) {
  const pw = 3.1, ph = 3.9, y0 = 1.3;
  const pts = [[-1.5, 0], [-1.25, 0], [-0.9, y0], [0.9, y0], [1.25, 0], [1.5, 0], [pw / 2, y0], [pw / 2, y0 + ph], [-pw / 2, y0 + ph], [-pw / 2, y0]];
  const paint = (P) => {
    P.fill(C.timber); P.felt(0.6);
    P.layer((g) => rect(g, -pw / 2, y0, pw, ph), '#fbf8f0', { lip: 0.7 });
    P.draw((g) => { g.fillStyle = INK; rect(g, -pw / 2 + 0.17, y0 + 0.78, pw - 0.34, ph - 0.95); imgAt(g, photo, -pw / 2 + 0.19, y0 + 0.8, pw - 0.38, ph - 0.99); txt(g, cap, 0, y0 + 0.3, 0.3, { font: SLAB, weight: 600, maxW: pw - 0.4, color: shade(C.ink, 0.15) }); });
  };
  return { pts, paint, w: 3.1, h: y0 + ph };
}

// ---- placing the beats along the line ----------------------------------------------------------------------------------
// beats: [{ ch, s, kind, ... }] in ride order. Each beat's piece stands on the far side of the rails, parallel to the
// line and facing the camera; it lies flat until the train reaches it (its set) and the camera frames it (focus). A
// chapter's beats share a platform edge with lamps and people at its ends.
export function placeBeats({ H, TRACK, keep, put, art, beats, lampPost, person, resK = 1, printFirst = Infinity }) {
  let deferTag = null;   // the beat being placed, once past printFirst: its cards print later (H.printNext), nearest first
  const sets = [], picks = [], focus = [], heads = [], screens = [];
  let head = null, lastH = null;
  const F = (s) => { const q = TRACK.at(s % TRACK.len), t = q.t, n = new THREE.Vector3(-t.z, 0, t.x); if (n.z > 0) n.negate(); let yaw = Math.atan2(-t.z, t.x); if (Math.cos(yaw) < 0) yaw += Math.PI; return { p: q.p, t, n, yaw, sgn: Math.sign(Math.cos(yaw) * t.x - Math.sin(yaw) * t.z) || 1 }; };
  const at = (s, off) => { const f = F(s); return [f.p.x + f.n.x * off, f.p.z + f.n.z * off]; };
  const along = (yaw, lx) => [Math.cos(yaw) * lx, -Math.sin(yaw) * lx];
  const card = (set, piece, x, z, o = {}) => {
    const h = H.popup(piece.pts, piece.paint, { x, z, yaw: o.yaw ?? null, res: (o.res ?? 1.4) * resK, cross: o.cross || false, scale: o.scale ?? 1, effects: o.effects ?? null, defer: o.defer ?? deferTag });
    H.glowing(h.group); put(h, x, z, { big: true }); if (set) set.push(h);
    if (o.pick) { h.group.userData.pick = o.pick; picks.push(h.group); }
    return h;
  };
  const clear = (s, w, off) => { for (let u = -w / 2 - 0.8; u <= w / 2 + 0.8; u += 1.4) { for (const o of [off - 2.2, off, off + 1.4]) keep(...at(s + u, o), 1.4); for (let o = -4.5; o > -26; o -= 3) keep(...at(s + u, o), 2.4); } };
  // one piece for a beat: centred on the line at s (cx: the piece's own centre if it is not at x = 0)
  const stand = (set, b, piece, { off = 5.4, res = 2.4, pick = null, small = false } = {}) => {
    const f = F(b.s), sc = b.s - (piece.cx || 0) * f.sgn, [x, z] = at(sc, off);
    clear(b.s, piece.w, off);
    lastH = card(set, piece, x, z, { yaw: f.yaw, res, effects: 1, pick });
    if (piece.head) { const [lx, ly, lr = 0.6, lcy = ly - 0.75] = piece.head; head = { x: x + Math.cos(f.yaw) * lx, y: ly, z: z - Math.sin(f.yaw) * lx, r: lr, cy: lcy, lx, card: lastH.pivot.children[0], narrow: !!piece.narrow, keep: piece.keep || null }; }   // card + lx, cy: her head on the card as it stands
    const [fx, fz] = at(b.s, off);
    const fc = { x: fx, z: fz, yaw: f.yaw };
    return small ? { ...fc, y: piece.h * 0.52, w: piece.w * 1.5, h: piece.h * 1.55, pitch: 19 } : { ...fc, y: piece.h * 0.48, w: piece.w * 1.1, h: piece.h * 1.3, pitch: 17 };
  };
  // the platforms: an edge along the rails under each run of a chapter's beats, lamps where a run starts and ends (not
  // between two runs that touch), and a few people waiting, only where nothing small stands behind them
  const runs = [];
  beats.forEach((b) => {
    if (b.kind === 'end' || b.kind === 'poster') return;
    const a0 = b.s - (b.half || 3), a1 = b.s + (b.half || 3), r = runs[runs.length - 1];
    if (r && r.ch === b.ch && a0 - r.s1 < 8) { r.s1 = Math.max(r.s1, a1); r.n++; r.kinds.add(b.kind); } else runs.push({ ch: b.ch, s0: a0, s1: a1, n: 1, kinds: new Set([b.kind]) });
  });
  const QUIET = ['hobby', 'school', 'college', 'upsc', 'book', 'photo', 'stat', 'cinema'];
  runs.forEach((c, k) => {
    for (let s = c.s0 - 1.5; s < c.s1 + 1.5; s += 8) { const L = Math.min(8, c.s1 + 1.5 - s); if (L < 1) break; const f = F(s + L / 2), [px, pz] = at(s + L / 2, 2.75); card(null, platform(L + 0.05), px, pz, { yaw: f.yaw, res: 1.1 }); }
    const prev = runs[k - 1], next = runs[k + 1];
    // lamps stand well clear of the end pieces (a post a step from a small piece stands right across it on camera)
    if (!prev || c.s0 - prev.s1 > 7) lampPost(...at(c.s0 - 3.2, 3.3), 0.85);
    if (!next || next.s0 - c.s1 > 7) lampPost(...at(c.s1 + 3.2, 3.3), 0.85);
    if ([...c.kinds].some((q) => QUIET.includes(q))) return;
    for (let i = 0; i < Math.min(4, 1 + c.n); i++) person(...at(c.s0 + (c.s1 - c.s0) * ((i + 0.5) / Math.min(4, 1 + c.n)) + 0.9, 3.5 + (i % 2) * 0.35), 0.95);
  });
  let cinema = null;
  beats.forEach((b, bi) => {
    const set = []; sets.push(set); deferTag = bi >= printFirst ? bi : null;
    let fc = null, screen = null; head = null;
    const her = (id) => ({ kind: 'her', i: bi, id });
    switch (b.kind) {
      case 'hoarding': { fc = stand(set, b, portraitHoarding(art.photo), { off: 6.2, res: 2.6, pick: her('top') }); const [px, pz] = at(b.s - 7.4, 3.6); card(set, postbox(), px, pz, { cross: true, res: 1.6, pick: { kind: 'text', id: 'contact' } }); break; }
      case 'home': fc = stand(set, b, homeSign(), { pick: { kind: 'text', id: 'about' } }); break;
      case 'hobby': fc = stand(set, b, hobbyAlcove(HOBBY_KEYS[b.i]), { off: 4.8, small: true, pick: her('about') }); break;
      case 'school': fc = stand(set, b, schoolBuilding(), { off: 6.0, res: 2.6, pick: her('journey') }); fc = { ...fc, w: fc.w * 0.9, y: fc.y - 0.3 }; break;
      case 'college': fc = stand(set, b, collegeBuilding(art.seal), { off: 6.2, res: 2.6, pick: her('journey') }); fc = { ...fc, w: fc.w * 0.9, y: fc.y - 0.3 }; break;
      case 'upsc': fc = stand(set, b, upscNook(), { off: 5.0, small: true, pick: her('journey') }); fc = { ...fc, y: fc.y + 0.5, w: fc.w * 1.1 }; break;
      case 'star': {
        fc = stand(set, b, starBanner(), { off: 5.6, pick: { kind: 'text', id: 'north-star' } });
        const [lx, lz] = at(b.s + 6.0, 5.0); card(set, starLantern(), lx, lz, { cross: true, res: 1.6, scale: 1.15, pick: { kind: 'text', id: 'north-star' } }); H.lamp(lx, 7.4, lz + 0.8, 1.4, 12);
        const [cx, cz] = at(b.s + 1.5, 5.6); fc = { ...fc, x: cx, z: cz, w: fc.w + 3.6, y: 4.3, h: 10.2 };
        break;
      }
      case 'stat': { fc = stand(set, b, statLantern(b.num, b.cap), { off: 5.0, small: true, pick: { kind: 'text', id: 'north-star' } }); const [x, z] = at(b.s, 5.0); H.lamp(x, 3.6, z + 1.2, 0.9, 6); break; }
      case 'book': fc = stand(set, b, bookStand(art.covers[b.i], b.short || b.title, b.by), { off: 4.6, small: true, pick: { kind: 'full', sel: '#books', i: b.i } }); break;
      case 'photo': fc = stand(set, b, easelCard(art.photos[b.i], b.short || b.title), { off: 4.8, small: true, pick: { kind: 'full', sel: '#walks', i: b.i } }); break;
      case 'stage': { fc = stand(set, b, stageSet(), { off: 6.2, res: 2.4, pick: her('stage-sec') }); fc = { ...fc, w: fc.w * 1.07 }; H.lamp(fc.x, 6.4, fc.z + 2.2, 1.1, 11); break; }
      case 'cinema': {
        const piece = cinemaPiece(art.posters);
        fc = stand(set, b, piece, { off: 6.4, res: 2.6, pick: { kind: 'slots', sel: '#watch', slots: piece.slots, board: piece.board, id: 'watch', her: bi } });
        cinema = { fc, slots: piece.slots, board: piece.board, s: b.s, h: lastH };
        fc = { ...fc, y: 5.6, w: piece.w * 1.08, h: piece.h * 1.18, pitch: 13 };
        H.lamp(fc.x, 9.2, fc.z + 2.5, 1.1, 14);
        break;
      }
      case 'poster': {   // the billboard plays its trailer and its poster lights up in the row: the camera stays on the billboard
        const sl = cinema.slots.find((q) => q.i === b.i), B = cinema.board, drift = ((sl.x0 + sl.x1) / 2) * 0.12, [dx, dz] = along(cinema.fc.yaw, drift);
        const top = 10.75;   // the crown's lights: the frame holds the name too
        fc = { x: cinema.fc.x + dx, z: cinema.fc.z + dz, yaw: cinema.fc.yaw, y: (sl.y0 - 0.1 + top) / 2, w: (B.x1 - B.x0) * 1.13, h: (top - sl.y0 + 0.1) * 1.08, pitch: 8 };
        screen = { card: cinema.h.pivot.children[0], board: B, slot: sl };   // the billboard and the poster, in the card's own units
        break;
      }
      default: break;
    }
    focus.push(fc); heads.push(head); screens.push(screen);
  });
  return { sets, picks, focus, heads, screens };
}
