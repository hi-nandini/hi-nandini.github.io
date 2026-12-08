// Folded Earth: the pieces. Each kind is designed for this world (silhouette, structure type, print) and printed once
// per variant, then stamped on many cards (one print, many cards: the build stays fast and the world stays dense).
// Structure types: crosses (orchard trees, pines, lamp posts), facing cards (bushes, hay, people, sheep, boats),
// layered sails (the floral hills), box folds (houses, barn, station), prisms (silo, mill, clock tower), built
// constructions (the viaduct, the quay wall, the track), and a train of folded card boxes.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold, cloneMaterial, paperMaterial } from 'papercraft/lib/paperkit-3d.js';
import { C } from './palette.js';
import * as PR from './prints.js';
import { TRACK, VIADUCT } from './layout.js';

const { shade, mix } = P2;
const rect = (w, h) => P2.shape.rect(w, h);
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export async function makePieces(H, { res = 1, tick = async () => {} } = {}) {
  const paper = H.paper;
  let seedN = 9000;
  /** print once: the materials of a card cut to pts (front, sides, back). folds: edges with no cut rim. */
  const printNow = (pts, paint, { folds = ['bottom'], back = 'kraft', r = 1, glow = 0.35 } = {}, seed = seedN++) => {
    const m = makeCard(pts, { paint, paper, seed, thickness: 0.08, edgeWidth: 0.08, pxPerUnit: 40 * res * r, effects: 1, back, folds, glow });
    return m.material;
  };
  // inside variants(): a variant's print is made the first time a piece uses it (most variants dress the scenery that
  // grows after the ride has started, so the start never waits for them); its seed is fixed now, so it prints the same
  let lazy = false;
  const print = (pts, paint, o = {}) => { const seed = seedN++; return lazy ? { later: () => printNow(pts, paint, o, seed) } : printNow(pts, paint, o, seed); };
  const lazyMats = (v) => { if (v?.mats?.later) { const f = v.mats.later; let m = null; Object.defineProperty(v, 'mats', { get: () => (m ??= f()), enumerable: true }); } return v; };
  const glowOf = (mats) => (v) => { if (mats[0].emissiveMap) mats[0].emissiveIntensity = v; };
  /** a card stamped from printed materials */
  const stamp = (pts, mats, { thickness = 0.08 } = {}) => {
    const m = makeCard(pts, { materials: mats, thickness });
    m.userData.setGlow = glowOf(mats);
    return m;
  };

  // ---- kinds printed once per variant ----------------------------------------------------------------------------
  const rnd = P2.rng(77), between = (a, b) => a + rnd() * (b - a);
  const variants = async (n, make) => {
    const out = []; lazy = true;
    try { for (let i = 0; i < n; i++) { const v = make(i); out.push(Array.isArray(v) ? v.map(lazyMats) : lazyMats(v)); } } finally { lazy = false; }
    await tick(); return out;
  };

  // orchard trees (crosses): crown on a stub trunk; fruit, pears, blossom
  const treeV = await variants(7, (i) => {
    const h = between(5.6, 7.2), w = h * between(0.68, 0.8);
    const pts = P2.roughen(P2.shape.radial(rnd, { rx: w / 2, ry: h * 0.37, lobes: 7 + (i % 3), depth: 0.14, stalk: { w: w * 0.16, h: h * 0.27 } }), rnd);
    const kinds = [{ kind: 'fruit', fruit: C.red }, { kind: 'fruit', fruit: C.gold }, { kind: 'blossom', bloom: C.pink }, { kind: 'fruit', fruit: C.orange }, { kind: 'blossom', bloom: C.cream }, { kind: 'fruit', fruit: C.red }, { kind: 'fruit', fruit: C.mustard }];
    const leaf = [C.leaf, C.leafLight, shade(C.leaf, 0.08), C.olive][i % 4];
    const paint = PR.paintFolkTree({ leaf, ...kinds[i] });
    return { pts, mats: print(pts, paint, { back: 'mirror' }), h };
  });
  // pines: tiers with cream flower sprigs printed on them
  const pineV = await variants(6, (i) => {
    const h = between(6.4, 8.6), w = h * between(0.5, 0.58);
    const pts = pinePts(h, w, 4);
    const paint = PR.paintFolkPine({ leaf: [C.pine, C.pineB, shade(C.pine, -0.08)][i % 3], accent: [C.pink, C.red, C.gold][i % 3] });
    return { pts, mats: print(pts, paint, { back: 'mirror' }), h };
  });
  function pinePts(h, w, tiers) {
    const p = [[-w * 0.09, 0], [w * 0.09, 0], [w * 0.09, h * 0.12]];
    for (let k = 0; k < tiers; k++) { const yb = h * (0.12 + k * 0.2), hw = w * 0.5 * (1 - k * 0.2); p.push([hw * 1.05, yb], [hw * 0.36, yb + h * 0.12]); }
    p.push([0, h]);
    const left = p.slice(1, -1).map(([x, y]) => [-x, y]).reverse();
    const all = [[w * 0.09, 0], ...p.slice(2, -1), [0, h], ...left.slice(0, -1), [-w * 0.09, h * 0.12], [-w * 0.09, 0]];
    return P2.roughen(all, rnd, { amp: 0.01 });
  }
  // hedgerows: long low cards
  const hedgeV = await variants(4, (i) => {
    const w = between(5, 8), h = between(1.3, 1.7);
    const pts = P2.roughen(P2.shape.mound(rnd, { w, h, lobes: Math.round(w / 0.9), depth: 0.08 }), rnd);
    return { pts, mats: print(pts, PR.paintHedge({ leaf: [C.leaf, C.leafLight, shade(C.leaf, -0.05), C.olive][i] })), w };
  });
  // flowering bushes
  const bushV = await variants(6, (i) => {
    const w = between(2.2, 3.4), h = w * between(0.55, 0.75);
    const pts = P2.roughen(P2.shape.mound(rnd, { w, h, lobes: 5 + (i % 3), depth: 0.16 }), rnd);
    const pair = [[C.pink, C.cream], [C.cream, C.gold], [C.red, C.cream], [C.lilac, C.cream], [C.orange, C.cream], [C.rose, C.pink]][i];
    return { pts, mats: print(pts, PR.paintFlowerBush({ leaf: [C.leaf, C.leafDark, C.leafLight][i % 3], a: pair[0], b: pair[1] })) };
  });
  // flower strips: low rows of lavender, poppies and cornflowers along the field edges (long, low facing cards)
  const stripV = await variants(5, (i) => {
    const w = between(2.6, 4.2), h = between(0.62, 0.85);
    const pts = P2.roughen(P2.shape.mound(rnd, { w, h, lobes: Math.round(w / 0.45), depth: 0.12 }), rnd);
    const pair = [['#6d4d8e', C.lilac], ['#a8345a', C.pink], ['#2f4a9a', C.cream], ['#b8452c', C.gold], ['#5b6f2a', C.orange]][i];
    return { pts, mats: print(pts, PR.paintHedge({ leaf: pair[0], flower: pair[1] })), w };
  });
  // tufts: small flowering clumps scattered through the grass
  const tuftV = await variants(5, (i) => {
    const w = between(0.9, 1.4), h = w * between(0.5, 0.7);
    const pts = P2.roughen(P2.shape.mound(rnd, { w, h, lobes: 3 + (i % 2), depth: 0.18 }), rnd);
    const pair = [[C.cream, C.gold], [C.pink, C.cream], [C.lilac, C.cream], [C.red, C.gold], [C.orange, C.cream]][i];
    return { pts, mats: print(pts, PR.paintFlowerBush({ leaf: [C.leafLight, C.leaf, C.olive][i % 3], a: pair[0], b: pair[1] })) };
  });
  // haystacks: fan-shaped cards (crossed: a stook)
  const hayV = await variants(3, () => {
    const h = between(2.2, 2.8), w = h * 1.15;
    const pts = P2.roughen([[-w / 2, 0], [w / 2, 0], [w * 0.36, h * 0.4], [w * 0.12, h * 0.9], [0, h], [-w * 0.12, h * 0.9], [-w * 0.36, h * 0.4]], rnd, { amp: 0.02 });
    return { pts, mats: print(pts, PR.paintHay(), { back: 'mirror' }) };
  });
  // fences: pickets on a rail
  const fenceV = await variants(2, (i) => {
    const w = i ? 4.2 : 3, h = 1.0, n = Math.round(w / 0.48);
    const pts = P2.fromDrawing((g) => { P2.draw2.rect(g, -w / 2, 0.25, w, 0.16); P2.draw2.rect(g, -w / 2, 0.6, w, 0.16); for (let k = 0; k <= n; k++) { const x = -w / 2 + k * (w - 0.18) / n; P2.draw2.poly(g, [[x, 0], [x + 0.18, 0], [x + 0.18, h * 0.86], [x + 0.09, h], [x, h * 0.86]]); } }, { w: w + 0.1, h: h + 0.05, name: 'fence' });
    return { pts, mats: print(pts, PR.paintFence(i ? C.creamB : C.timber)) };
  });
  // lamp posts (crosses)
  const lampPts = P2.fromDrawing((g) => { P2.draw2.rect(g, -0.1, 0, 0.2, 2.8); P2.draw2.rect(g, -0.32, 2.45, 0.64, 1.0, 0.1); P2.draw2.ell(g, 0, 3.62, 0.27, 0.27); P2.draw2.rect(g, -0.3, 0, 0.6, 0.2, 0.05); }, { w: 0.8, h: 3.95, name: 'lamp' });
  const lampMats = print(lampPts, PR.paintLamp(), { back: 'mirror', glow: 0.35 });
  // people, sheep, boats, cargo: drawn pieces
  const people = await variants(8, (i) => { const [pts, paint] = PR.person(i + 3); return { pts, mats: print(pts, paint, { back: 'mirror', r: 1.4 }) }; });
  const sheepV = await variants(3, (i) => { const [pts, paint] = PR.sheep(i); return { pts, mats: print(pts, paint, { back: 'mirror', r: 1.2 }) }; });
  const sailV = await variants(3, (i) => { const [pts, paint] = PR.sailboat(i); return { pts, mats: print(pts, paint, { back: 'mirror' }) }; });
  const rowV = await variants(3, (i) => { const [pts, paint] = PR.rowboat(i); return { pts, mats: print(pts, paint, { back: 'mirror' }) }; });
  const cargoV = await variants(2, (i) => { const [pts, paint] = PR.cargo(i); return { pts, mats: print(pts, paint, { back: 'mirror', r: 1.2 }) }; });

  // floral hill sails: 3-4 nested cards stepped in value
  const hillPts = (w, h, lean) => { const p = [[w / 2, 0]]; for (let i = 1; i < 30; i++) { const t = i / 30, x = w / 2 - t * w, k = Math.min(1, Math.abs(x / (w / 2) - lean)); p.push([x, h * (1 - Math.pow(k, 2.2)) * (0.96 + 0.04 * Math.sin(t * 9))]); } p.push([-w / 2, 0]); return p; };
  const hillV = await variants(4, (i) => [0, 1, 2].map((k) => {
    const w = (12 - k * 2.2) * (1 + i * 0.08), h = (7.2 - k * 1.6) * (1 + (i % 2) * 0.12), pts = P2.roughen(hillPts(w, h, (i % 2 ? 0.12 : -0.1) + k * 0.05), rnd);
    const flowers = [[C.red, C.orange, C.cream], [C.cream, C.red, C.gold], [C.orange, C.gold, C.red], [C.pink, C.cream, C.red]][i];
    return { pts, mats: print(pts, PR.paintFloralHill({ ground: [C.hill, C.hillB, C.leafDark, C.hill][i], k, flowers }), { r: 0.75 }) };
  }));

  // ---- house designs: box folds printed once each, stamped many times ---------------------------------------------
  // a design: dims + a colour scheme; walls, gables (left and right) and roof slopes printed once
  const SCHEMES = [
    { wall: '#2f5aa8', trim: C.cream, shutter: C.red, roof: C.red, accent: C.gold },          // cobalt
    { wall: '#c63a2c', trim: C.cream, shutter: C.cobalt, roof: C.cobalt, accent: C.cream },   // tomato red
    { wall: '#e9c766', trim: C.red, shutter: C.leaf, roof: C.red, accent: C.red },            // mustard
    { wall: '#7a4c9a', trim: C.cream, shutter: C.gold, roof: '#5a3a7a', accent: C.pink },     // plum
    { wall: '#3f8a76', trim: C.cream, shutter: C.red, roof: C.navy, accent: C.gold },         // teal green
    { wall: C.creamB, trim: C.red, shutter: C.cobalt, roof: C.red, accent: C.cobalt },        // cream
    { wall: '#d96f8a', trim: C.cream, shutter: C.cobalt, roof: '#8a2e48', accent: C.cream },  // rose
    { wall: '#e7d2a6', trim: C.cobalt, shutter: C.red, roof: '#a8432e', accent: C.red },      // oat
  ];
  const houseCache = new Map();
  function houseDesign(key, { w, d, wallH, roofH, scheme, floors = 1, cols = 2, door = 0.5, overhang = 0.25, arch = false, gablePaint = null, roofPaint = null }) {
    if (houseCache.has(key)) return houseCache.get(key);
    const S = scheme, o = { ...S, floors, cols, doorAt: door, box: shade(S.shutter, -0.1), panel: true, arch };
    const front = print(rect(w, wallH), PR.paintWall(o), { folds: ['bottom', 'left', 'right'] });
    const gpts = (side) => { const pts = [[-d / 2, 0], [d / 2, 0], [d / 2, wallH], [0, wallH + roofH], [-d / 2, wallH]].map(([x, y]) => [(x + d / 2) * side, y]); return side > 0 ? pts : pts.slice().reverse(); };
    const gfold = (x0, y0, x1, y1) => (Math.abs(x0) < 1e-6 && Math.abs(x1) < 1e-6) || (Math.abs(y0) < 1e-6 && Math.abs(y1) < 1e-6);
    const gR = print(gpts(1), gablePaint || PR.paintGable(S, wallH), { folds: gfold }), gL = print(gpts(-1), gablePaint || PR.paintGable(S, wallH), { folds: gfold });
    const phi = Math.atan2(roofH, d / 2), Sl = Math.hypot(d / 2, roofH), L = Sl + overhang;
    const rfPts = rect(w + 2 * overhang, L).map(([x, y]) => [x, y - overhang]), rbPts = rect(w + 2 * overhang, L);
    const rows = Math.max(3, Math.round(L / 0.7));
    const roofF = print(rfPts, roofPaint || PR.paintRoof(S.roof, rows), { folds: ['top'] }), roofB = print(rbPts, roofPaint || PR.paintRoof(S.roof, rows), { folds: ['bottom'] });
    const D = { w, d, wallH, roofH, phi, Sl, front, gR, gL, roofF, roofB, rfPts, rbPts, gpts };
    houseCache.set(key, D);
    return D;
  }
  /** a stamped box-fold house: the kit's boxFold construction (gables swing out first, the roof closes after) */
  function house(D) {
    const t = 0.08, g = new THREE.Group();
    const front = stamp(rect(D.w, D.wallH), D.front);
    const gable = (side) => { const m = stamp(D.gpts(side), side > 0 ? D.gR : D.gL); const pv = new THREE.Group(); pv.position.set(side * D.w / 2, 0, -t); pv.add(m); return pv; };
    const right = gable(1), left = gable(-1);
    const rf = new THREE.Group(); rf.position.set(0, D.wallH, t * 1.1); rf.add(stamp(D.rfPts, D.roofF));
    const rb = new THREE.Group(); rb.position.set(0, D.Sl, 0); rb.add(stamp(D.rbPts, D.roofB)); rf.add(rb);
    const ridge = new THREE.Group(); ridge.position.set(0, D.Sl, t * 1.5); rf.add(ridge);
    g.add(front, right, left, rf);
    g.userData.ridge = ridge;
    g.userData.follow = (p) => {
      const k1 = sm(0.1, 0.6, p), k2 = sm(0.45, 0.95, p);
      right.rotation.y = Math.PI - (Math.PI / 2) * k1; left.rotation.y = -Math.PI + (Math.PI / 2) * k1;
      rf.rotation.x = -(Math.PI / 2 - D.phi) * k2; rb.rotation.x = -2 * D.phi * k2; ridge.rotation.x = -rf.rotation.x;
    };
    g.userData.follow(1);
    return g;
  }
  // chimney on the ridge: a small card with brick print
  const chimPts = rect(0.55, 1.4), chimMats = print(chimPts, (P) => { P.fill(C.redDeep); P.felt(0.7); P.marks('brick', { color: shade(C.redDeep, -0.4), alpha: 0.6, size: 0.18 }); P.layer((g) => g.fillRect(-0.4, 1.15, 0.8, 0.3), C.ink, { lip: 0.5 }); }, { back: 'mirror' });

  // ---- the barn, the silo, the windmill ------------------------------------------------------------------------------
  // the barn: a box fold turned gable-on to the camera; its gable carries the X doors and the hay loft
  function barn() {
    return house(houseDesign('barn', { w: 5.2, d: 6.2, wallH: 3.6, roofH: 3.0, scheme: { wall: C.barn, trim: C.creamB, shutter: C.creamB, roof: C.timber, accent: C.cream },
      cols: 2, door: null, overhang: 0.3, gablePaint: PR.paintBarnFront(3.6), roofPaint: PR.paintBoardRoof(C.timber) }));
  }
  function silo(seed) {
    const fp = P2.shape.ngon(10, 1.35);
    const node = prismFold(fp, { h: 6.2, roof: 'pyramid', roofH: 1.6, center: true, paper, seed, paints: { wall: [0, 1].map((i) => PR.paintSiloWall(i)), roof: PR.paintSiloRoof() }, print: { pxPerUnit: 40 * res, effects: 1 } });
    return node;
  }
  function windmill(seed) {
    const g = new THREE.Group();
    const fp = [[-1.6, 0], [1.6, 0], [1.25, -2.6], [-1.25, -2.6]];
    const body = prismFold(P2.shape.ngon(8, 1.6), { h: 5.4, roof: 'pyramid', roofH: 2.2, center: true, paper, seed, paints: { wall: PR.paintMillBody(), roof: PR.paintRoof(C.red, 4) }, print: { pxPerUnit: 40 * res, effects: 1 } });
    g.add(body);
    // the sails: one card, its hub on the axle, turning
    const R = 4.6, sailPts = [];
    for (let a = 0; a < 4; a++) { const an = a * Math.PI / 2 + Math.PI / 4, ca = Math.cos(an), sa = Math.sin(an), px = -sa, py = ca; const w = 0.55;
      // out along the trailing (clockwise) edge, back along the leading one: the outline winds one way, never crosses
      sailPts.push([ca * 1.1 - px * w, sa * 1.1 - py * w], [ca * R - px * w, sa * R - py * w], [ca * R + px * w * 0.2, sa * R + py * w * 0.2], [ca * 0.9 + px * w * 0.2, sa * 0.9 + py * w * 0.2]);
      const an2 = an + Math.PI / 4; sailPts.push([Math.cos(an2) * 0.9, Math.sin(an2) * 0.9]); }
    const sails = makeCard(sailPts, { paint: PR.paintSails(), paper, seed: seed + 5, pxPerUnit: 30 * res, back: 'mirror', folds: [] });
    const hub = new THREE.Group(); hub.position.set(0, 5.6, 1.9); hub.add(sails); g.add(hub);
    sails.position.y = 0;
    g.userData.sails = sails;
    g.userData.follow = (p) => { body.userData.follow(p); hub.visible = p > 0.6; };
    void fp;
    return g;
  }

  // ---- the station, the clock tower --------------------------------------------------------------------------------
  function station() {
    const D = houseDesign('station', { w: 12, d: 5, wallH: 3.8, roofH: 2.6, scheme: { wall: C.creamB, trim: C.red, shutter: C.red, roof: C.red, accent: C.cobalt }, floors: 1, cols: 5, door: 0.5, overhang: 0.6, arch: true });
    return house(D);
  }
  function clockTower(seed) {
    const g = new THREE.Group();
    const S = { wall: C.creamB, trim: C.red, shutter: C.cobalt, roof: C.red, accent: C.red };
    const body = prismFold([[-1.7, 0], [1.7, 0], [1.7, -3.4], [-1.7, -3.4]], { h: 10.5, roof: 'pyramid', roofH: 3.6, center: true, paper, seed, paints: { wall: PR.paintWall({ ...S, floors: 3, cols: 1, doorAt: 0.5, panel: true }), roof: PR.paintRoof(C.red, 6) }, print: { pxPerUnit: 40 * res, effects: 1 } });
    g.add(body);
    const clk = makeCard(P2.shape.ngon(24, 1.25).map(([x, z]) => [x, z + 1.25]), { paint: PR.paintClock(), paper, seed: seed + 3, pxPerUnit: 60 * res, folds: [] });
    clk.position.set(0, 7.4, 1.78); g.add(clk);
    g.userData.follow = (p) => { body.userData.follow(p); clk.visible = p > 0.7; };
    return g;
  }

  // ---- the train --------------------------------------------------------------------------------------------------
  await tick();
  const trainMats = {
    sides: [0, 1, 2, 3].map((i) => print(rect(4.4, 2.2), PR.paintCarSide(i + 1), { folds: [], back: false, r: 1.4 })),
    end: print(rect(2.0, 2.2), PR.paintCarEnd(), { folds: [], back: false, r: 1.2 }),
    roof: print(rect(4.8, 1.35), PR.paintCarRoof(), { folds: [], back: false, r: 1.2 }),
    wheel: print(P2.shape.ngon(18, 0.45), PR.paintWheel(), { folds: [], back: false, r: 1.6 }),
    bigWheel: print(P2.shape.ngon(18, 0.58), PR.paintWheel(), { folds: [], back: false, r: 1.6 }),
    loco: print(rect(3.2, 1.2), PR.paintLocoSide(), { folds: [], back: false, r: 1.4 }),
    cab: print(rect(1.9, 2.6), PR.paintCab(9), { folds: [], back: false, r: 1.4 }),
    cabEnd: print(rect(2.0, 2.6), PR.paintCarEnd(), { folds: [], back: false, r: 1.2 }),
    face: print(P2.shape.ngon(20, 0.95).map(([x, y]) => [x, y + 0.95]), PR.paintLocoFace(), { folds: [], back: false, r: 1.6 }),
    red: print(rect(1.2, 1.2), (P) => { P.gradient(shade(C.red, 0.06), shade(C.red, -0.12), 0.5); P.felt(0.7); }, { folds: [], back: false }),
    black: print(rect(1.2, 1.2), (P) => { P.gradient(shade(C.ink, 0.2), C.ink, 0.5); P.felt(0.5); P.layer((g) => g.fillRect(-1, 1.0, 3, 0.2), C.gold, { lip: 0.5 }); }, { folds: [], back: false }),
    gold: print(rect(1.2, 1.2), (P) => { P.gradient(shade(C.gold, 0.1), shade(C.gold, -0.1), 0.5); P.felt(0.7); }, { folds: [], back: false }),
  };
  const panel = (pts, mats) => { const m = makeCard(pts, { materials: mats, thickness: 0.07 }); m.userData.setGlow = glowOf(mats); return m; };
  /** a carriage: a folded card box (two printed sides, two ends, a roof in two slopes), four wheels */
  function carriage(i) {
    const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
    const L = 4.4, Wd = 2.0, y0 = 0.72;
    for (const s of [1, -1]) {
      const m = panel(rect(L, 2.2), trainMats.sides[i % 4]); m.position.set(0, y0, s * Wd / 2); if (s < 0) m.rotation.y = Math.PI; body.add(m);
      for (const dx of [-1.25, 1.25]) { const w = panel(P2.shape.ngon(18, 0.45), trainMats.wheel); w.position.set(dx, 0.27 + 0.45, s * (Wd / 2 + 0.06)); if (s < 0) w.rotation.y = Math.PI; w.userData.wheel = 0.45; body.add(w); }
    }
    for (const s of [1, -1]) { const m = panel(rect(Wd, 2.2), trainMats.end); m.position.set(s * L / 2, y0, 0); m.rotation.y = s * Math.PI / 2; body.add(m); }
    const roof = (pts, mats, x, y, z, tilt, flip) => { const m = panel(pts, mats); m.rotation.order = 'YXZ'; m.position.set(x, y, z); m.rotation.x = tilt - Math.PI / 2; if (flip) m.rotation.y = Math.PI; body.add(m); return m; };
    roof(rect(4.8, 1.35), trainMats.roof, 0, y0 + 2.2, 1.25, 0.24, false);
    roof(rect(4.8, 1.35), trainMats.roof, 0, y0 + 2.2, -1.25, 0.24, true);
    g.userData.length = L;
    return g;
  }
  /** the engine: a red boiler (an eight-sided folded tube), a round front, a cab, a black chimney, a gold dome */
  function engine() {
    const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
    const R = 0.95, cy = 1.72, n = 8, len = 3.2, bx = 0.75;
    for (let k = 0; k < n; k++) {   // each face of the tube: a card turned about the boiler's axis to face outward
      const a = (k + 0.5) / n * Math.PI * 2, side = 2 * R * Math.sin(Math.PI / n), rin = R * Math.cos(Math.PI / n);
      const m = panel(rect(len, side).map(([x, y]) => [x, y - side / 2]), trainMats.loco);
      m.position.set(bx, cy + Math.cos(a) * rin, Math.sin(a) * rin); m.rotation.x = a - Math.PI / 2;
      body.add(m);
    }
    const front = panel(P2.shape.ngon(20, 0.95).map(([x, y]) => [x, y + 0.95]), trainMats.face); front.position.set(bx + len / 2 + 0.04, cy - 0.95, 0); front.rotation.y = Math.PI / 2; body.add(front);
    // the cab: a box behind the boiler, with a cobalt roof
    for (const s of [1, -1]) { const m = panel(rect(1.9, 2.6), trainMats.cab); m.position.set(-1.75, 0.72, s * 1.02); if (s < 0) m.rotation.y = Math.PI; body.add(m); }
    { const m = panel(rect(2.0, 2.6), trainMats.cabEnd); m.position.set(-2.7, 0.72, 0); m.rotation.y = -Math.PI / 2; body.add(m); }
    { const m = panel(rect(2.0, 2.0), trainMats.red); m.position.set(-0.8, 0.72, 0); m.rotation.y = Math.PI / 2; body.add(m); }
    { const m = panel(rect(2.5, 2.6), trainMats.roof); m.position.set(-1.75, 3.34, 1.3); m.rotation.x = 0.02 - Math.PI / 2; body.add(m); }
    // footplate and skirt
    for (const s of [1, -1]) { const m = panel(rect(5.4, 0.55), trainMats.red); m.position.set(0.05, 0.52, s * 1.0); if (s < 0) m.rotation.y = Math.PI; body.add(m); }
    // chimney (a crossed pair of black cards) and dome (a crossed pair of gold discs)
    const chimney = new THREE.Group(); chimney.position.set(bx + 1.1, cy + R * 0.8, 0);
    const chPts = [[-0.32, 0], [0.32, 0], [0.34, 1.35], [0.52, 1.6], [0.52, 1.85], [-0.52, 1.85], [-0.52, 1.6], [-0.34, 1.35]];
    for (const a of [0, Math.PI / 2]) { const m = panel(chPts, trainMats.black); m.rotation.y = a; chimney.add(m); }
    body.add(chimney);
    const dpts = [[0.42, 0]]; for (let i = 1; i < 12; i++) { const an = i / 12 * Math.PI; dpts.push([Math.cos(an) * 0.42, Math.sin(an) * 0.5]); } dpts.push([-0.42, 0]);
    for (const a of [0, Math.PI / 2]) { const m = panel(dpts, trainMats.gold); m.position.set(bx - 0.35, cy + R * 0.85, 0); m.rotation.y = a; body.add(m); }
    // cowcatcher
    { const m = panel([[-1.0, 0], [1.0, 0], [0.7, 0.55], [-0.7, 0.55]], trainMats.red); m.position.set(bx + len / 2 + 0.3, 0.1, 0); m.rotation.y = Math.PI / 2; m.rotation.order = 'YXZ'; m.rotation.x = -0.5; body.add(m); }
    // wheels: three big drivers a side
    for (const s of [1, -1]) for (const dx of [-1.7, -0.45, 0.8, 1.9]) {
      const big = dx < 1.5, r0 = big ? 0.58 : 0.45;
      const w = panel(P2.shape.ngon(18, r0), big ? trainMats.bigWheel : trainMats.wheel); w.position.set(dx, 0.27 + r0, s * 1.08); if (s < 0) w.rotation.y = Math.PI; w.userData.wheel = r0; body.add(w);
    }
    const top = new THREE.Object3D(); top.position.set(bx + 1.1, cy + R * 0.8 + 2.0, 0); body.add(top);
    g.userData.chimneyTop = top;
    g.userData.length = 5.6;
    return g;
  }

  // ---- the track: sleepers (instanced) and two rails (a ribbon each) ------------------------------------------------
  function track() {
    const g = new THREE.Group(); g.name = 'track';
    const spacing = 0.85, n = Math.floor(TRACK.len / spacing);
    const sleeperTex = (() => { const c = P2.paperSheet({ size: 128, color: '#8a5a3a', seed: 31 }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const sm0 = paperMaterial({ color: '#ffffff', map: sleeperTex });
    const sleepers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.1, 2.6), sm0, n);
    const o = new THREE.Object3D(), q = { p: new THREE.Vector3(), t: new THREE.Vector3(), grade: 0 };
    for (let i = 0; i < n; i++) {
      TRACK.at(i * spacing, q);
      o.position.set(q.p.x, q.p.y + 0.07, q.p.z); o.rotation.set(0, Math.atan2(-q.t.z, q.t.x), Math.atan(q.grade)); o.updateMatrix();
      sleepers.setMatrixAt(i, o.matrix);
      sleepers.setColorAt(i, new THREE.Color().setScalar(0.85 + ((i * 7919) % 13) / 13 * 0.3));
    }
    sleepers.castShadow = false; sleepers.receiveShadow = true; g.add(sleepers);
    const railMat = paperMaterial({ color: C.rail, map: paper.map });
    for (const off of [-0.74, 0.74]) {
      const N = Math.floor(TRACK.len / 0.5), pos = [], idx = [], wh = 0.075, hh = 0.2;
      for (let i = 0; i <= N; i++) {
        TRACK.at(i * 0.5, q);
        const nx = -q.t.z, nz = q.t.x, cx = q.p.x + nx * off, cz = q.p.z + nz * off, y = q.p.y + 0.12;
        pos.push(cx - nx * wh, y + hh, cz - nz * wh, cx + nx * wh, y + hh, cz + nz * wh, cx - nx * wh, y, cz - nz * wh, cx + nx * wh, y, cz + nz * wh);
        if (i < N) { const a = i * 4, b = a + 4; idx.push(a, b, a + 1, a + 1, b, b + 1, a + 2, b + 2, a, a, b + 2, b, a + 1, b + 1, a + 3, a + 3, b + 1, b + 3); }
      }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
      const uv = new Float32Array(pos.length / 3 * 2); for (let i = 0; i < uv.length / 2; i++) { uv[i * 2] = (i >> 2) * 0.1; uv[i * 2 + 1] = i & 1; } geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      const m = new THREE.Mesh(geo, railMat); m.castShadow = true; m.receiveShadow = true; g.add(m);
    }
    return g;
  }

  // ---- the viaduct: two masonry side cards with arches cut through, a deck, a lattice parapet -----------------------
  function viaduct() {
    const g = new THREE.Group(); g.name = 'viaduct';
    const { x0, x1, h, ramp } = VIADUCT, xa = x0 - ramp, xb = x1 + ramp, L = xb - xa;
    // the deck line in the viaduct's own frame (u along, 0 at the middle), the arches between the flat ends
    const yAt = (u) => { const x = (xa + xb) / 2 + u; const t = x < x0 ? (x - xa) / ramp : x > x1 ? (xb - x) / ramp : 1; return h * Math.max(0, Math.min(1, t)) ** 2 * (3 - 2 * Math.max(0, Math.min(1, t))); };
    const outline = []; for (let u = -L / 2; u <= L / 2 + 1e-6; u += 0.5) outline.push([u, Math.max(0.02, yAt(u) - 0.1)]); outline.push([L / 2, 0], [-L / 2, 0]);
    const top = outline.slice(0, -2).reverse(); const pts = [[-L / 2, 0], [L / 2, 0], ...top];
    const nA = 5, span = (x1 - x0 + 4) / nA, arches = [];
    for (let k = 0; k < nA; k++) arches.push([-(x1 - x0 + 4) / 2 + (k + 0.5) * span, span * 0.62, h * 0.62]);
    // each arch is a hole cut from the ground up (the river and the light show through)
    const holePts = arches.map(([cx, aw, ah]) => { const hp = [[cx + aw / 2, 0.25]]; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI; hp.push([cx + Math.cos(a) * aw / 2, ah + Math.sin(a) * aw / 2]); } hp.push([cx - aw / 2, 0.25]); return hp; });
    const paint = PR.paintMasonry({ stone: C.stone, frieze: true, arches });
    for (const s of [1, -1]) {
      const m = makeCard(pts, { paint, paper, seed: 4400 + s, pxPerUnit: 36 * res, folds: ['bottom'], holes: holePts });
      m.position.z = s * 1.55; if (s < 0) m.rotation.y = Math.PI;
      g.add(m);
    }
    // the deck: a strip following the deck line, stone-coloured
    const dpos = [], didx = [], N = Math.round(L / 0.5);
    for (let i = 0; i <= N; i++) { const u = -L / 2 + i * L / N, y = Math.max(0.03, yAt(u) - 0.08); dpos.push(u, y, -1.6, u, y, 1.6); if (i < N) { const a = i * 2; didx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dpos, 3)); dg.setIndex(didx); dg.computeVertexNormals();
    const deck = new THREE.Mesh(dg, paperMaterial({ color: shade(C.ballast, -0.05), map: paper.map })); deck.receiveShadow = true; deck.castShadow = true; g.add(deck);
    // the parapet: a timber lattice card along each side over the high part
    const pl = x1 - x0 + 6, ppts = P2.fromDrawing((gg) => { P2.draw2.rect(gg, -pl / 2, 0, pl, 0.14); P2.draw2.rect(gg, -pl / 2, 0.62, pl, 0.14); for (let u = -pl / 2; u <= pl / 2; u += 0.7) P2.draw2.rect(gg, u, 0, 0.14, 0.76); for (let u = -pl / 2; u < pl / 2 - 0.7; u += 0.7) P2.draw2.poly(gg, [[u, 0.1], [u + 0.12, 0.1], [u + 0.82, 0.66], [u + 0.7, 0.66]]); }, { w: pl + 0.4, h: 0.85, res: 40, name: 'parapet' });
    const parMats = print(ppts, (P) => { P.fill(C.timber); P.felt(0.6); }, { back: 'mirror', folds: [] });
    for (const s of [1, -1]) { const m = makeCard(ppts, { materials: parMats }); m.position.set(0, h, s * 1.55); g.add(m); }
    g.userData.length = L;
    return g;
  }

  return {
    print, stamp, treeV, pineV, hedgeV, bushV, stripV, tuftV, hayV, fenceV, lampPts, lampMats, people, sheepV, sailV, rowV, cargoV, hillV,
    SCHEMES, houseDesign, house, chimPts, chimMats, barn, silo, windmill, station, clockTower, carriage, engine, track, viaduct, crossCard,
  };
}
export { cloneMaterial };
