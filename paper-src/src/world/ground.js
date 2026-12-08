// Folded Earth: the printed ground. Two sheets: the world sheet (the coloured patchwork of paper tiles, fields,
// paving, water with cut-paper crescent waves, the printed track bed, roads, torn edges) and, under and beyond it, the
// white engraved map: one tileable plan in umber ink, anchored to the world grid so the two meet without a seam.
// Painted in short slices (await tick()) so the page never blocks for long.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { paperMaterial } from 'papercraft/lib/paperkit-3d.js';
import { C } from './palette.js';
import { TRACK, EDGE, inMap, edgeDist, riverDist, RIVER, riverHalf, shoreZ, inSea, QUAY, ROADS, roadDist, inTown, region } from './layout.js';

const { shade, mix, rgba } = P2;
export const SHEET = { x0: -116, x1: 104, z0: -94, z1: 76 };
export const MAP_TILE = 48;   // world units per repeat of the engraved map tile

const hash = (a, b, s = 0) => { let h = Math.imul(a | 0, 73856093) ^ Math.imul(b | 0, 19349663) ^ Math.imul(s | 0, 83492791); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const noise2 = (x, z, k) => 0.5 + 0.25 * Math.sin(x * 0.07 + k) * Math.sin(z * 0.09 + k * 1.7) + 0.15 * Math.sin(x * 0.17 - z * 0.11 + k * 2.3) + 0.1 * Math.sin(x * 0.031 + z * 0.043 + k);

/** The engraved map tile (tileable): field hatching, contour arcs, little plans of houses and trees, dotted lanes,
 *  printed in umber line on cream. px: tile size in pixels. */
export function mapTile(px = 1024, seed = 5) {
  const c = document.createElement('canvas'); c.width = c.height = px;
  const g = c.getContext('2d'), r = P2.rng(seed), k = px / MAP_TILE;   // px per unit
  g.fillStyle = C.map; g.fillRect(0, 0, px, px);
  const wrap = (fn) => { for (const dx of [-px, 0, px]) for (const dy of [-px, 0, px]) { g.save(); g.translate(dx, dy); fn(); g.restore(); } };
  g.lineCap = 'round'; g.lineJoin = 'round';
  // faint field boundaries: a loose patchwork of polygons, like the coloured tiles before they were painted
  const s = 4.2 * k, n = Math.round(px / s);
  const cor = []; for (let i = 0; i <= n; i++) { cor[i] = []; for (let j = 0; j <= n; j++) cor[i][j] = [i * s + (i % n ? (r() - 0.5) * s * 0.6 : 0), j * s + (j % n ? (r() - 0.5) * s * 0.6 : 0)]; }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cor[i][j] = cor[i % n][j % n];
  g.strokeStyle = rgba(C.mapFaint, 0.55); g.lineWidth = 0.07 * k;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const q = [cor[i][j], cor[(i + 1) % (n + 1)][j], cor[(i + 1) % (n + 1)][(j + 1) % (n + 1)], cor[i][(j + 1) % (n + 1)]];
    const a = [q[0], [q[1][0] + (i + 1 === n ? 0 : 0), q[1][1]], q[2], q[3]];
    g.beginPath(); a.forEach(([x, y], m) => (m ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke();
    if (r() < 0.32) {   // a hatched field
      g.save(); g.clip(); g.strokeStyle = rgba(C.mapLine, 0.32); g.lineWidth = 0.05 * k; const ang = r() * Math.PI;
      g.translate(i * s + s / 2, j * s + s / 2); g.rotate(ang);
      for (let t = -s; t < s; t += 0.42 * k) { g.beginPath(); g.moveTo(-s, t); g.lineTo(s, t); g.stroke(); }
      g.restore(); g.strokeStyle = rgba(C.mapFaint, 0.55); g.lineWidth = 0.07 * k;
    }
  }
  // engraved plans: little houses (gable outline, hatched roof, a door), trees (scalloped circles), contour arcs
  for (let m = 0; m < 26; m++) {
    const x = r() * px, y = r() * px, kind = r();
    wrap(() => {
      g.strokeStyle = rgba(C.mapLine, 0.78); g.lineWidth = 0.06 * k; g.fillStyle = rgba(C.mapLine, 0.18);
      if (kind < 0.45) {   // a house in elevation: walls, a pitched roof with shingle hatch, windows
        const w = (1.6 + r() * 1.2) * k, h = w * (0.7 + r() * 0.4);
        g.beginPath(); g.rect(x - w / 2, y - h, w, h); g.stroke();
        g.beginPath(); g.moveTo(x - w * 0.62, y - h); g.lineTo(x, y - h - w * 0.55); g.lineTo(x + w * 0.62, y - h); g.closePath(); g.stroke();
        g.save(); g.clip(); for (let t = -w; t < w; t += 0.16 * k) { g.beginPath(); g.moveTo(x + t, y - h); g.lineTo(x + t + w * 0.3, y - h - w * 0.6); g.stroke(); } g.restore();
        for (const fx of [-0.25, 0.25]) { g.strokeRect(x + fx * w - 0.14 * k, y - h * 0.7, 0.28 * k, 0.32 * k); }
        g.strokeRect(x - 0.15 * k, y - 0.5 * k, 0.3 * k, 0.5 * k);
      } else if (kind < 0.8) {   // a clump of trees in plan: scalloped rings with a stipple
        for (let t = 0; t < 3; t++) {
          const tx = x + (r() - 0.5) * 2 * k, ty = y + (r() - 0.5) * 2 * k, R = (0.6 + r() * 0.5) * k;
          g.beginPath(); for (let a = 0; a <= 24; a++) { const an = a / 24 * Math.PI * 2, rr = R * (1 + 0.1 * Math.sin(an * 7)); a ? g.lineTo(tx + Math.cos(an) * rr, ty + Math.sin(an) * rr) : g.moveTo(tx + Math.cos(an) * rr, ty + Math.sin(an) * rr); } g.closePath(); g.stroke();
          g.beginPath(); g.arc(tx, ty, R * 0.18, 0, 7); g.fill();
        }
      } else {   // contour arcs
        const R = (2 + r() * 4) * k, a0 = r() * 6;
        for (let t = 0; t < 3; t++) { g.beginPath(); g.arc(x, y, R + t * 0.5 * k, a0, a0 + 1.6 + r()); g.stroke(); }
      }
    });
  }
  // dotted lanes
  g.fillStyle = rgba(C.mapLine, 0.45);
  for (let m = 0; m < 5; m++) { let x = r() * px, y = r() * px, a = r() * 6; for (let t = 0; t < 70; t++) { a += (r() - 0.5) * 0.3; x += Math.cos(a) * 0.35 * k; y += Math.sin(a) * 0.35 * k; const X = ((x % px) + px) % px, Y = ((y % px) + px) % px; g.beginPath(); g.arc(X, Y, 0.06 * k, 0, 7); g.fill(); } }
  return c;
}

/** Paint the world sheet. Returns the canvas. tick(): yield to the page between slices. */
export async function paintWorld({ ppu = 18, tile, tick, paperSheet }) {
  const G = SHEET, W = Math.round((G.x1 - G.x0) * ppu), H = Math.round((G.z1 - G.z0) * ppu);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  // a CPU-backed canvas: thousands of tiny fills rasterise faster in software than as GPU draw calls
  const g = c.getContext('2d', { willReadFrequently: true });
  const X = (x) => (x - G.x0) * ppu, Z = (z) => (z - G.z0) * ppu;
  const poly = (pts) => { g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.closePath(); };
  const r = P2.rng(20);
  g.lineCap = 'round'; g.lineJoin = 'round';

  // 1. the map everywhere, its pattern anchored to the world grid (the beyond plane uses the same anchor)
  const pat = g.createPattern(tile, 'repeat'), tk = (MAP_TILE * ppu) / tile.width;
  pat.setTransform(new DOMMatrix([tk, 0, 0, tk, X(Math.floor(G.x0 / MAP_TILE) * MAP_TILE), Z(Math.floor(G.z0 / MAP_TILE) * MAP_TILE)]));
  g.fillStyle = pat; g.fillRect(0, 0, W, H);
  // the map's own drawing of this world: the river as an ornamental double line, the coast in hatching
  g.strokeStyle = rgba(C.mapLine, 0.7); g.lineWidth = 0.08 * ppu;
  for (const off of [-1, 1]) { g.beginPath(); RIVER.forEach(([x, z], i) => { const w = riverHalf(z) * off; i ? g.lineTo(X(x + w), Z(z)) : g.moveTo(X(x + w), Z(z)); }); g.stroke(); }
  await tick();

  // 2. the coloured world: patchwork paper tiles (jittered quads) inside the edge, a dark seam and a pale lit lip each
  const S = 3.3, cell = (i, j) => [i * S + (hash(i, j, 1) - 0.5) * S * 0.62, j * S + (hash(i, j, 2) - 0.5) * S * 0.62];
  const i0 = Math.floor(G.x0 / S) - 1, i1 = Math.ceil(G.x1 / S) + 1, j0 = Math.floor(G.z0 / S) - 1, j1 = Math.ceil(G.z1 / S) + 1;
  const meadow = C.meadow, wood = C.wood;
  g.save(); poly(EDGE); g.clip();
  for (let i = i0; i < i1; i++) {
    for (let j = j0; j < j1; j++) {
      const q = [cell(i, j), cell(i + 1, j), cell(i + 1, j + 1), cell(i, j + 1)];
      const cx = (q[0][0] + q[2][0]) / 2, cz = (q[0][1] + q[2][1]) / 2;
      const reg = region(cx, cz);
      if (reg === 'sea' || reg === 'river') continue;
      const ed = edgeDist(cx, cz);
      if (ed < 5 && hash(i, j, 3) < 0.35 * (1 - ed / 5)) continue;           // tiles not yet laid at the torn edge
      const h = hash(i, j, 4);
      let col;
      if (reg === 'town' || reg === 'quay') col = C.pave[Math.floor(h * C.pave.length)];
      else if (reg === 'wood' || reg === 'hills') col = mix(wood[Math.floor(h * wood.length)], meadow[Math.floor(hash(i, j, 6) * meadow.length)], 0.35);
      else col = meadow[Math.floor(h * meadow.length)];
      // fields in the farm: wheat and plough in larger patches
      const fieldN = noise2(cx, cz, 4.1);
      let field = null;
      if (reg === 'farm' && TRACK.dist(cx, cz) > 24 && fieldN > 0.72) field = fieldN > 0.8 ? 'wheat' : 'plough';
      if (field === 'wheat') col = C.wheat[Math.floor(h * 3)];
      if (field === 'plough') col = C.plough[Math.floor(h * 2)];
      const inset = 0.07;
      const qi = q.map(([x, z]) => [x + (cx - x) * inset / 1.6, z + (cz - z) * inset / 1.6]);
      g.fillStyle = shade(col, -0.34); poly(q); g.fill();                  // the seam: the gap between two sheets
      g.fillStyle = col; poly(qi); g.fill();
      if (field) {   // furrows
        g.save(); poly(qi); g.clip(); g.strokeStyle = rgba(shade(col, -0.32), 0.55); g.lineWidth = 0.12 * ppu;
        const a = (Math.floor(noise2(cx, cz, 9.3) * 4)) * 0.7;
        for (let t = -3; t <= 3; t += 0.55) { g.beginPath(); g.moveTo(X(cx + Math.cos(a) * -4 - Math.sin(a) * t), Z(cz + Math.sin(a) * -4 + Math.cos(a) * t)); g.lineTo(X(cx + Math.cos(a) * 4 - Math.sin(a) * t), Z(cz + Math.sin(a) * 4 + Math.cos(a) * t)); g.stroke(); }
        g.restore();
      }
      if (reg === 'town' || reg === 'quay') {   // a slab joint across the bigger stones
        g.strokeStyle = rgba(shade(col, -0.28), 0.6); g.lineWidth = 0.06 * ppu;
        g.beginPath(); g.moveTo(X((qi[0][0] + qi[1][0]) / 2), Z((qi[0][1] + qi[1][1]) / 2)); g.lineTo(X((qi[3][0] + qi[2][0]) / 2), Z((qi[3][1] + qi[2][1]) / 2)); g.stroke();
      }
      // the lit lip: a pale line on the tile's upper-left edges (toward the key)
      g.strokeStyle = rgba('#fff6dc', 0.42); g.lineWidth = 0.06 * ppu;
      g.beginPath(); g.moveTo(X(qi[3][0]), Z(qi[3][1])); g.lineTo(X(qi[0][0]), Z(qi[0][1])); g.lineTo(X(qi[1][0]), Z(qi[1][1])); g.stroke();
    }
    if (i % 6 === 0) await tick();
  }
  // printed marks on the meadow: grass ticks and tiny flowers gathered in drifts
  for (let m = 0; m < 26000; m++) {
    const x = G.x0 + r() * (G.x1 - G.x0), z = G.z0 + r() * (G.z1 - G.z0);
    if (noise2(x, z, 2.2) < 0.62) continue;
    const reg = region(x, z); if (reg !== 'farm' && reg !== 'wood' && reg !== 'hills') continue;
    if (TRACK.dist(x, z) < 2.2) continue;
    const u = r();
    if (u < 0.7) { g.strokeStyle = rgba(u < 0.35 ? '#6f8a30' : '#e8edb0', 0.7); g.lineWidth = 0.07 * ppu; g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x + (r() - 0.5) * 0.25), Z(z - 0.3 - r() * 0.2)); g.stroke(); }
    else { g.fillStyle = u < 0.85 ? '#f6ecd0' : u < 0.93 ? '#d8573a' : '#a688c8'; for (let p = 0; p < 5; p++) { const a = p / 5 * 6.283; g.beginPath(); g.arc(X(x + Math.cos(a) * 0.1), Z(z + Math.sin(a) * 0.1), 0.075 * ppu, 0, 7); g.fill(); } }
    if (m % 4000 === 0) await tick();
  }
  await tick();

  // 3. roads: pale torn strips with grit
  for (const R of ROADS) {
    const pts = P2.pathLine(R.pts).pts;
    g.strokeStyle = rgba(shade(C.sand, -0.25), 0.6); g.lineWidth = (R.half * 2 + 0.5) * ppu; g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.stroke();
    g.strokeStyle = C.sand; g.lineWidth = R.half * 2 * ppu; g.stroke();
    g.strokeStyle = rgba('#fff4dc', 0.5); g.lineWidth = R.half * ppu; g.stroke();
  }
  // 4. water: the river and the sea, cut paper in teal with a pale torn bank, deeper bands and crescent waves
  const riverBand = (k) => { const L = [], Rr = []; for (let i = 0; i < RIVER.length; i++) { const [x, z] = RIVER[i], [ax, az] = RIVER[Math.max(0, i - 1)], [bx, bz] = RIVER[Math.min(RIVER.length - 1, i + 1)], tx = bx - ax, tz = bz - az, n = Math.hypot(tx, tz) || 1, w = riverHalf(z) * k; L.push([x - tz / n * w, z + tx / n * w]); Rr.push([x + tz / n * w, z - tx / n * w]); } return [...L, ...Rr.reverse()]; };
  const seaPoly = (dz) => { const p = []; for (let x = G.x0 - 2; x <= 0; x += 0.8) p.push([x, Math.min(G.z1 + 5, shoreZ(x) + dz)]); p.push([0, G.z1 + 5], [G.x0 - 2, G.z1 + 5]); return p; };
  const torn = (pts, fill, j = 0.12) => { const out = pts.map(([x, z], i) => [x + (hash(i, 7, 11) - 0.5) * j * 2, z + (hash(i, 9, 13) - 0.5) * j * 2]); g.fillStyle = fill; poly(out); g.fill(); };
  g.restore();
  g.save(); poly(EDGE); g.clip();
  torn(seaPoly(-0.9), '#efe3c4', 0.18);                                   // the pale sand / quay lip
  torn(riverBand(1.28), '#efe3c4', 0.18);
  torn(seaPoly(0), C.water); torn(riverBand(1.0), C.water);
  g.strokeStyle = rgba(C.waterDeep, 0.5); g.lineWidth = 0.18 * ppu;
  for (let k = 1; k <= 6; k++) { g.beginPath(); for (let x = G.x0; x <= 0; x += 1) { const z = shoreZ(x) + k * 3.2 + Math.sin(x * 0.13 + k) * 0.6; x === G.x0 ? g.moveTo(X(x), Z(z)) : g.lineTo(X(x), Z(z)); } g.stroke(); }
  g.fillStyle = rgba(C.waterDeep, 0.35); torn(seaPoly(9), rgba(C.waterDeep, 0.35)); torn(riverBand(0.45), rgba(C.waterDeep, 0.3));
  // crescent waves: curled white cut-paper crescents, each with a short shadow
  const crescent = (x, z, s, rot) => {
    g.save(); g.translate(X(x), Z(z)); g.rotate(rot); const R = s * ppu;
    g.fillStyle = rgba(C.waterDeep, 0.55); g.beginPath(); g.arc(R * 0.12, R * 0.12, R, Math.PI * 1.1, Math.PI * 1.9); g.arc(R * 0.12, R * 0.12 + R * 0.35, R * 0.8, Math.PI * 1.85, Math.PI * 1.15, true); g.fill();
    g.fillStyle = C.foam; g.beginPath(); g.arc(0, 0, R, Math.PI * 1.1, Math.PI * 1.9); g.arc(0, R * 0.35, R * 0.8, Math.PI * 1.85, Math.PI * 1.15, true); g.fill();
    g.restore();
  };
  for (let m = 0; m < 900; m++) {
    const x = G.x0 + r() * (G.x1 - G.x0), z = G.z0 + r() * (G.z1 - G.z0);
    if (inSea(x, z) && z > shoreZ(x) + 1.4) crescent(x, z, 0.32 + r() * 0.2, (r() - 0.5) * 0.4);
    else if (riverDist(x, z) < -0.9) crescent(x, z, 0.22 + r() * 0.1, (r() - 0.5) * 0.6 + Math.PI / 2 * 0.2);
  }
  g.restore();
  await tick();

  // 5. the track bed: a ballast strip in the coloured world; on the map an engraved bed (two inked lines)
  const bed = TRACK.pts;
  g.save(); poly(EDGE); g.clip();
  g.strokeStyle = rgba('#6a5440', 0.55); g.lineWidth = 3.1 * ppu; g.beginPath(); bed.forEach((p, i) => (i ? g.lineTo(X(p.x), Z(p.z)) : g.moveTo(X(p.x), Z(p.z)))); g.closePath(); g.stroke();
  g.strokeStyle = C.ballast; g.lineWidth = 2.7 * ppu; g.stroke();
  for (let m = 0; m < bed.length * 3; m++) { const p = bed[Math.floor(r() * bed.length)], a = r() * 6.283, d = r() * 1.3; g.fillStyle = r() < 0.5 ? rgba(shade(C.ballast, -0.35), 0.6) : rgba('#f2e2c4', 0.5); g.beginPath(); g.arc(X(p.x + Math.cos(a) * d), Z(p.z + Math.sin(a) * d), 0.06 * ppu, 0, 7); g.fill(); }
  g.restore();
  g.save(); poly(EDGE); g.rect(0, 0, W, H); g.clip('evenodd');
  g.strokeStyle = rgba(C.mapLine, 0.8); g.lineWidth = 0.07 * ppu;
  for (const off of [-1.35, 1.35]) { g.beginPath(); bed.forEach((p, i) => { const q = TRACK.at(i / (bed.length - 1) * TRACK.len); const x = p.x - q.t.z * off, z = p.z + q.t.x * off; i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)); }); g.stroke(); }
  g.restore();
  await tick();

  // 6. the torn edge: a pale fibrous fringe all round, and loose white scraps of the map lying over the colour
  g.save(); g.strokeStyle = rgba('#fbf3df', 0.85); g.lineWidth = 0.22 * ppu; poly(EDGE); g.stroke(); g.restore();
  for (let m = 0; m < 70; m++) {
    const e = EDGE[Math.floor(r() * EDGE.length)], a = r() * 6.283, d = (r() - 0.3) * 6;
    const cx = e[0] + Math.cos(a) * d, cz = e[1] + Math.sin(a) * d, s = 1.2 + r() * 2.4, n = 5 + Math.floor(r() * 3), rot = r() * 6;
    const pts = Array.from({ length: n }, (_, k) => { const an = rot + k / n * 6.283, rr = s * (0.7 + r() * 0.5); return [cx + Math.cos(an) * rr, cz + Math.sin(an) * rr * 0.8]; });
    g.fillStyle = rgba('#6d5a44', 0.25); poly(pts.map(([x, z]) => [x + 0.15, z + 0.2])); g.fill();
    g.fillStyle = C.map; poly(pts); g.fill();
    g.save(); poly(pts); g.clip(); g.strokeStyle = rgba(C.mapLine, 0.45); g.lineWidth = 0.05 * ppu;
    for (let t = -s; t < s; t += 0.38) { g.beginPath(); g.moveTo(X(cx - s), Z(cz + t)); g.lineTo(X(cx + s), Z(cz + t + s * 0.3)); g.stroke(); }
    g.restore();
    g.strokeStyle = rgba('#fffaf0', 0.8); g.lineWidth = 0.05 * ppu; poly(pts); g.stroke();
  }
  await tick();
  // 7. the paper itself, multiplied over everything
  g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(paperSheet, 'repeat'); g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  return c;
}

/** Lay the sheets: the world sheet and the endless map beyond, both paper material, both receiving shadows. */
export function laySheets(scene, renderer, paper, worldCanvas, tile) {
  const G = SHEET;
  const tex = new THREE.CanvasTexture(worldCanvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const mat = paperMaterial({ map: tex, normalMap: paper.normalMap.clone(), normalScale: 0.9 });
  mat.normalMap.repeat.set((G.x1 - G.x0) / 5, (G.z1 - G.z0) / 5); mat.normalMap.needsUpdate = true;
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(G.x1 - G.x0, G.z1 - G.z0), mat);
  sheet.rotation.x = -Math.PI / 2; sheet.position.set((G.x0 + G.x1) / 2, 0, (G.z0 + G.z1) / 2); sheet.receiveShadow = true; sheet.name = 'ground';
  const tt = new THREE.CanvasTexture(tile); tt.colorSpace = THREE.SRGBColorSpace; tt.wrapS = tt.wrapT = THREE.RepeatWrapping; tt.anisotropy = tex.anisotropy;
  const SIZE = 1200, rep = SIZE / MAP_TILE; tt.repeat.set(rep, rep);
  // anchor: the plane spans [-SIZE/2, SIZE/2]; a whole number of tiles each way keeps the pattern on the world grid
  tt.offset.set(0, 0);
  const bmat = paperMaterial({ map: tt, normalMap: paper.normalMap.clone(), normalScale: 0.7 });
  bmat.normalMap.repeat.set(SIZE / 5, SIZE / 5); bmat.normalMap.needsUpdate = true;
  const beyond = new THREE.Mesh(new THREE.PlaneGeometry(SIZE, SIZE), bmat);
  beyond.rotation.x = -Math.PI / 2; beyond.position.set(0, -0.03, 0); beyond.receiveShadow = true; beyond.name = 'ground-beyond';
  scene.add(sheet, beyond);
  return { sheet, beyond };
}
