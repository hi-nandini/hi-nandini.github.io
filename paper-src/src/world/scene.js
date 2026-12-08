// Folded Earth: the world. A paper railway country on the papercraft popup-3d harness: the printed ground, the pieces
// placed region by region, a train on the loop, the world's own life, a camera that follows the train (or holds on a
// place, or rises to the whole map), light from golden hour to night, and the reveal that folds the world back into
// its map and inks it in again from the train outward.
//
// PAPER SPEC (the plan in PROGRESS.md has the reasoning)
// BRIEF    a paper railway country to the bar of xikhar's "paper rails": dense folk-printed die-cut pieces, a patchwork
//          paper ground, the white engraved map the world is cut from, a multi-car train with paper steam, golden hour
//          to lilac dusk to blue night with lit windows, a cut-paper sea with crescent waves. Reference kind: papercraft
//          (craft and look target). Banned: sparse islands, flat teal, sky or horizon.
// STOCK    cardstock everywhere, kraft backs; the map: cream card with umber engraving
// PALETTE  palette.js: fresh yellow-green patchwork, tomato-red roofs and engine, cobalt carriage roofs, cream folk panels,
//          teal sea, lilac paving, umber ink, window gold
// LIGHT    golden key #ffc890 3.3 from screen-left ~28 deg up, cool fill #b9bcd8 0.85, leak #8f5034; dusk and night
//          re-light the same prints (palette.js MOODS)
// LENS     fov 26, pitch 31-34 following the train (the low film camera; the world closes the top), band ~0.3, blur 18
// LAYOUT   one leading line, the track loop; farm S, river and viaduct NW, wood and floral hills N, harbour town SW
// MOTION   train 4.6 u/s on the loop, follow camera on one committed truck; the reveal: everything folds flat in
//          reverse flat-stack order, then the colour spreads from the train and each piece rises as it arrives
// LIFE     engine steam, chimney smoke, birds, butterflies, sheep grazing, boats floating; fireflies over water at night
// TYPES    crosses (orchard trees, pines, lamp posts, stooks), facing cards (bushes, hedges, people, sheep, boats),
//          stacked sails (floral hills), box folds (houses, barn, station), prisms (silo, mill, clock tower), built
//          constructions (viaduct, quay wall, bridge, track), a train of folded card boxes
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { setPrintScale, paperMaterial, fitShadow as fitShadowK } from 'papercraft/lib/paperkit-3d.js';
import { createHarness } from 'papercraft/harness.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { C, LIGHT_GOLDEN, LENS_GOLDEN, MOODS } from './palette.js';
import { TRACK, VIADUCT, RIVER, riverDist, inSea, shoreZ, QUAY, inMap, edgeDist, region, roadDist, PLACES, EDGE, inTown } from './layout.js';
import { mapTile, paintWorld, laySheets, SHEET } from './ground.js';
import { makePieces } from './pieces.js';
import * as PR from './prints.js';
import { placeBeats } from './nandini.js';

const TRAIN_SPEED = 4.6;
export const TRAIN_START = 84;   // arc length of the engine at t = 0 (the farm, heading east)

export async function buildWorld({ quality = 'high', reduced = false, onStatus = () => {}, stations = [], art = null, startS = TRAIN_START } = {}) {
  let last = performance.now(), budget = 24;   // ms of work between yields: 24 while building, 8 once the ride is running
  let onYield = null;   // while growing: raise what the last slice placed
  const tick = async () => { if (performance.now() - last > budget) { onYield?.(); await new Promise((r) => setTimeout(r, budget > 10 ? 0 : 16)); last = performance.now(); } };
  const lowQ = quality !== 'high', lite = quality === 'lite';   // low: a phone; lite: a phone with little memory or few cores
  const s0 = ((startS % TRACK.len) + TRACK.len) % TRACK.len;
  const p0 = TRACK.at(s0).p;
  const H = createHarness({
    bounds: SHEET, ground: C.map, stock: '#f8f1e2', heroHeight: 3.6,
    view: { pitch: 30, dist: 55, fov: 26, target: [p0.x, 1.6, p0.z] },
    light: { ...LIGHT_GOLDEN, mapSize: lite ? 1024 : lowQ ? 2048 : 4096 }, lens: { ...LENS_GOLDEN, ...(lite ? { taps: 16, ao: 0.6 } : lowQ ? { taps: 24, ao: 0.8 } : {}) },
    maxPixelRatio: lite ? 1.5 : 2,
    moods: MOODS, autoOpen: false, roam: true, crossTurn: 30,
  });
  setPrintScale(lite ? 0.62 : lowQ ? 0.8 : 1.05);
  const { scene, renderer } = H;
  onStatus('ground');

  // ---- 1. the printed ground -----------------------------------------------------------------------------------------
  const tile = mapTile(lowQ ? 512 : 1024);
  const worldCanvas = await paintWorld({ ppu: lite ? 7 : lowQ ? 9 : 16, tile, tick, paperSheet: H.paper.sheet });
  laySheets(scene, renderer, H.paper, worldCanvas, tile);
  await tick();
  onStatus('pieces');
  const K = await makePieces(H, { res: lowQ ? 0.8 : 1, tick });

  // ---- placement bookkeeping: a grid of what is placed where ---------------------------------------------------------
  const G = new Map(), cellK = (x, z) => `${Math.floor(x / 4)},${Math.floor(z / 4)}`;
  const keep = (x, z, r) => { const k = cellK(x, z); if (!G.has(k)) G.set(k, []); G.get(k).push([x, z, r]); };
  const free = (x, z, r) => { const cx = Math.floor(x / 4), cz = Math.floor(z / 4); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const L = G.get(`${cx + i},${cz + j}`); if (L) for (const [px, pz, pr] of L) if ((px - x) ** 2 + (pz - z) ** 2 < (pr + r) ** 2) return false; } return true; };
  const ground = (x, z, m = 0) => !inMap(x, z) && !inSea(x, z) && riverDist(x, z) > 1.0 + m && TRACK.dist(x, z) > 3.0 + m && roadDist(x, z) > 0.5 + m;
  const pieces = [];   // every placed hinge with its place: the reveal raises them as the colour reaches them
  let fresh = null;    // while the rest of the world grows (after the ride starts): pieces placed since the last raise
  const put = (h, x, z, extra = {}) => { const p = { h, x, z, ...extra }; pieces.push(p); if (fresh) fresh.push(p); return h; };
  const rnd = P2.rng(4242), between = (a, b) => a + rnd() * (b - a), pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const faceYaw = (tx, tz) => { let y = Math.atan2(-tz, tx); if (Math.cos(y) < 0) y += Math.PI; return y; };   // a card along a line, its face toward +z
  const camYaw = (x, z) => Math.atan2(0 - 0, 1) * 0 + (rnd() - 0.5) * 0.5;   // facing the camera's side of the world (+z), turned a little
  const LIFE = { chimneys: [], flowers: [], floaters: [], grazers: [], lamps: [] };
  let n = 0;
  const step = async () => { if (++n % 6 === 0) await tick(); };

  // stamped kinds
  const tree = (x, z, s = 1, v = null) => { const V = v ?? pick(K.treeV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, cross: true, scale: s * between(0.88, 1.1), sway: 0.6 }); keep(x, z, 2.2 * s); LIFE.flowers.push([x, z]); return put(h, x, z); };
  const pine = (x, z, s = 1) => { const V = pick(K.pineV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, cross: true, scale: s * between(0.85, 1.12), sway: 0.35 }); keep(x, z, 1.7 * s); return put(h, x, z); };
  const bush = (x, z, s = 1, yaw = null) => { const V = pick(K.bushV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw: yaw ?? camYaw(), scale: s * between(0.85, 1.15), sway: 0.4 }); keep(x, z, 1.4 * s); return put(h, x, z); };
  const hedge = (x, z, yaw, s = 1) => { const V = pick(K.hedgeV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw, scale: s, sway: 0.25 }); keep(x, z, 1.7 * s); return put(h, x, z); };
  const hay = (x, z) => { const V = pick(K.hayV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, cross: true, scale: between(0.85, 1.1) }); keep(x, z, 1.3); return put(h, x, z); };
  const fence = (x, z, yaw) => { const V = pick(K.fenceV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw }); keep(x, z, 1.6); return put(h, x, z); };
  const lampPost = (x, z, s = 1) => { const h = H.popup(K.lampPts, null, { materials: K.lampMats, x, z, cross: true, scale: s }); keep(x, z, 0.6); if (!fresh) H.lamp(x, 3.4 * s, z + 0.3, 0.7, 9); H.glowing(h.group); h.group.traverse((o) => { if (o.isMesh) o.userData.setGlow = (v) => { const m = o.material[0]; if (m.emissiveMap) m.emissiveIntensity = v; }; }); return put(h, x, z); };
  const person = (x, z, s = 1) => { const V = pick(K.people); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw: camYaw(), scale: s * between(0.95, 1.08) }); keep(x, z, 0.5); return put(h, x, z); };
  const sheep = (x, z) => { const V = pick(K.sheepV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw: camYaw(), scale: between(0.9, 1.1) }); keep(x, z, 0.9); LIFE.grazers.push(h); return put(h, x, z); };
  const houseAt = (D, x, z, yaw, { chimney = true, scale = 1 } = {}) => {
    const node = K.house(D);
    if (chimney) { const c = K.stamp(K.chimPts, K.chimMats); c.position.set(D.w * (rnd() < 0.5 ? 0.25 : -0.25), -0.3, -0.2); node.userData.ridge.add(c); }
    const h = H.popup(null, null, { node, x, z, yaw, scale, height: D.wallH + D.roofH });
    H.glowing(h.group);
    keep(x, z, Math.max(D.w, D.d) * 0.62 * scale);
    if (chimney) LIFE.chimneys.push({ object: h.group, offset: [D.w * 0.25, D.wallH + D.roofH * 0.6, -D.d * 0.2] });
    return put(h, x, z, { big: true });
  };
  const designs = [];
  K.SCHEMES.forEach((S, i) => {
    designs.push({ key: `tall${i}`, o: { w: 3.4, d: 3.4, wallH: 5.4, roofH: 2.7, scheme: S, floors: 2, cols: 2, door: 0.5 } });
    designs.push({ key: `narrow${i}`, o: { w: 2.8, d: 3.1, wallH: 6.6, roofH: 2.5, scheme: S, floors: 3, cols: 1, door: 0.5 } });
    designs.push({ key: `cottage${i}`, o: { w: 4.2, d: 3.6, wallH: 3.3, roofH: 2.5, scheme: S, floors: 1, cols: 2, door: 0.5 } });
  });
  const design = (kind, i) => { const d = designs.find((q) => q.key === `${kind}${i % K.SCHEMES.length}`); return K.houseDesign(d.key, d.o); };

  // ---- 2. the track, the train ------------------------------------------------------------------------------------
  scene.add(K.track());
  const engine = K.engine(), cars = [0, 1, 2, 3].map((i) => K.carriage(i));
  const trainParts = [engine, ...cars];
  for (const p of trainParts) { p.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); scene.add(p); }
  H.glowing(engine); for (const c of cars) H.glowing(c);
  const offsets = [0]; { let acc = engine.userData.length / 2; for (const c of cars) { acc += 0.55 + c.userData.length / 2; offsets.push(-acc); acc += c.userData.length / 2; } }
  const _a = { p: new THREE.Vector3(), t: new THREE.Vector3(), grade: 0 }, _b = { p: new THREE.Vector3(), t: new THREE.Vector3(), grade: 0 };
  const train = { s: s0, speed: TRAIN_SPEED, pos: new THREE.Vector3(), dir: new THREE.Vector3(1, 0, 0), wheel: 0 };
  function placeTrain(s) {
    trainParts.forEach((part, i) => {
      const c = s + offsets[i], half = part.userData.length / 2 - 0.3;
      TRACK.at(c + half, _a); TRACK.at(c - half, _b);
      part.position.set((_a.p.x + _b.p.x) / 2, (_a.p.y + _b.p.y) / 2 + 0.12, (_a.p.z + _b.p.z) / 2);
      const dx = _a.p.x - _b.p.x, dz = _a.p.z - _b.p.z, dy = _a.p.y - _b.p.y;
      part.rotation.set(0, Math.atan2(-dz, dx), Math.atan2(dy, Math.hypot(dx, dz)), 'YZX');
    });
    TRACK.at(s - 8, _a); train.pos.copy(_a.p); train.dir.copy(_a.t);
  }
  placeTrain(s0);
  const wheels = []; for (const p of trainParts) p.traverse((o) => { if (o.userData.wheel) wheels.push(o); });

  // ---- 3. landmarks by hand ----------------------------------------------------------------------------------------
  onStatus('landmarks');
  const onTrack = (x) => { let best = null; for (const q of TRACK.pts) if (q.z > 0 && (!best || Math.abs(q.x - x) < Math.abs(best.x - x))) best = q; return best; };
  // the farmstead behind the south line: barn, silo, windmill, two cottages
  { const h = H.popup(null, null, { node: K.barn(), x: 22, z: 6.5, yaw: Math.PI / 2 - 0.35, height: 6.6 }); H.glowing(h.group); keep(22, 6.5, 4.4); put(h, 22, 6.5, { big: true }); }
  { const h = H.popup(null, null, { node: K.silo(611), x: 29.5, z: 4, height: 7.8 }); keep(29.5, 4, 1.8); put(h, 29.5, 4, { big: true }); }
  const mill = K.windmill(733);
  { const h = H.popup(null, null, { node: mill, x: 51, z: -4, yaw: -0.4, height: 7.6 }); keep(51, -4, 2.8); put(h, 51, -4, { big: true }); }
  H.onStep((t) => { mill.userData.sails.rotation.z = -t * 0.55; });
  houseAt(design('cottage', 5), 12, 7.5, -0.15); houseAt(design('cottage', 2), -12, 35, 0.2); houseAt(design('cottage', 0), 20, 39, -0.1);
  houseAt(design('cottage', 7), -6, 6, 0.25);
  await tick();
  // the station's and the quay's lamps stand later (they grow with the harbour), but their light is counted now: the
  // number of lights is fixed once the first dusk has made them
  H.lamp(-60, 2.4, 12, 1.2, 12);
  for (const x of [-70, -64, -58]) H.lamp(x + 1.5, 3.4 * 0.85, 13.2 + 0.3, 0.7, 9);
  for (let x = QUAY.x0 + 3; x < QUAY.x1; x += 7) H.lamp(x, 3.4 * 0.9, QUAY.z - 1.6 + 0.3, 0.7, 9);
  // the low bridge over the river mouth: two masonry parapets along the line
  {
    let bs = 0, bd = 1e9; for (let s = 0; s < TRACK.len; s += 0.5) { const q = TRACK.at(s).p; if (q.z < 5) continue; const d = Math.abs(riverDist(q.x, q.z) + 4); if (riverDist(q.x, q.z) < 0 && d < bd) { bd = d; bs = s; } }
    const q = TRACK.at(bs), yaw = Math.atan2(-q.t.z, q.t.x), L = 13;
    const pts = [[-L / 2, 0], [L / 2, 0], [L / 2 - 0.6, 1.3], [-L / 2 + 0.6, 1.3]];
    const hole = (() => { const hp = [[3.4, 0.05]]; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; hp.push([Math.cos(a) * 3.4, 0.05 + Math.sin(a) * 0.95]); } hp.push([-3.4, 0.05]); return hp; })();
    for (const s of [1, -1]) {
      const m = K.stamp(pts, K.print(pts, PR.paintMasonry({ stone: C.stone, frieze: false, arches: [[0, 6.8, 0.05]] }), { folds: [] })); void hole;
      m.position.set(q.p.x - q.t.z * s * 1.75, 0, q.p.z + q.t.x * s * 1.75); m.rotation.y = yaw + (s < 0 ? Math.PI : 0); scene.add(m);
    }
  }
  await tick();

  // ---- Nandini's stops: each one's set (her hoarding, the globe, the star lantern, the bookstall, the milestones, the
  // postcards, the stage, the film hoardings, the pillar box, and a yellow station board), raised as the train pulls in
  const { sets, picks, focus, heads, screens } = placeBeats({ H, TRACK, keep, put, art, beats: stations, lampPost, person, resK: lite ? 0.7 : lowQ ? 0.72 : 1, printFirst: 1 });   // a phone prints the boards at its own screen's detail
  await tick();
  // ---- the rest of the world grows after the ride has started (the town, the hills, the orchards, the margin): the
  // first stops need none of it, and on a slow phone it is half the build. Each batch folds up as it is placed.
  const growRest = async () => {
    // the station and the clock tower on the harbour line, the town behind
    { const node = K.station(); const h = H.popup(null, null, { node, x: -60, z: 9.6, yaw: 0.04, height: 7 }); H.glowing(h.group); keep(-60, 9.6, 6.5); put(h, -60, 9.6, { big: true }); }
    { const h = H.popup(null, null, { node: K.clockTower(817), x: -49.5, z: 6.5, yaw: -0.1, height: 14 }); H.glowing(h.group); keep(-49.5, 6.5, 2.6); put(h, -49.5, 6.5, { big: true }); }
    // the platform: people waiting, lamp posts, benches of cargo
    for (const [x, z] of [[-66, 12.6], [-63.5, 12.9], [-56, 12.7], [-53, 12.4], [-61.2, 13]]) person(x, z);
    for (const x of [-70, -64, -58]) lampPost(x + 1.5, 13.2, 0.85);
    // the quay: lamp posts, cargo, people, the quay wall facing the sea
    for (let x = QUAY.x0 + 3; x < QUAY.x1; x += 7) { lampPost(x, QUAY.z - 1.6, 0.9); }
    for (const [x, z] of [[-79, 22], [-71, 21.8], [-47, 22.3], [-41, 21.5]]) { const V = pick(K.cargoV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw: camYaw() }); keep(x, z, 1.2); put(h, x, z); }
    for (const [x, z] of [[-75, 23.4], [-73.8, 23], [-51, 23.5], [-38.5, 23.6], [-68, 22.6]]) person(x, z, 0.95);
    {
      const seg = 12.5, wallPts = P2.shape.rect(seg, 1.4).map(([x, y]) => [x, y - 0.6]);
      const wm = K.print(wallPts, PR.paintMasonry({ stone: C.lilac, frieze: true }), { folds: [] });
      for (let x = QUAY.x0 + seg / 2; x < QUAY.x1 + 1; x += seg) { const m = K.stamp(wallPts, wm); m.position.set(x, 0, QUAY.z + 0.1); m.receiveShadow = true; scene.add(m); }
    }
    // the viaduct over the river on the north line
    {
      const mid = (VIADUCT.x0 + VIADUCT.x1) / 2; let best = null; for (const q of TRACK.pts) if (q.z < -30 && (!best || Math.abs(q.x - mid) < Math.abs(best.x - mid))) best = q;
      const { t } = TRACK.at(TRACK.nearest(best.x, best.z).s);
      const v = K.viaduct(); v.position.set(best.x, 0, best.z); v.rotation.y = Math.atan2(-t.z, t.x); scene.add(v);
      for (let u = -24; u <= 24; u += 3) keep(best.x + t.x * u, best.z + t.z * u, 2.6);
    }
    await tick();

    // the quay and the platform side: flowering trees, planters, cargo and people on the paving (f11)
    for (let x = QUAY.x0 + 1; x < QUAY.x1 - 1; x += 2.6) for (let z = 15.5; z < QUAY.z - 1.2; z += 2.4) {
      const jx = x + (rnd() - 0.5) * 1.6, jz = z + (rnd() - 0.5) * 1.2, u = rnd();
      if (TRACK.dist(jx, jz) < 2.6 || roadDist(jx, jz) < 0.6 || inSea(jx, jz) || u > 0.5) continue;
      if (u < 0.16) { if (free(jx, jz, 1.5)) tree(jx, jz, between(0.75, 0.9)); }
      else if (u < 0.3) { if (free(jx, jz, 1.0)) bush(jx, jz, 0.75); }
      else if (u < 0.42) { if (free(jx, jz, 0.6)) person(jx, jz, 0.95); }
      else if (free(jx, jz, 1.1)) { const V = pick(K.cargoV); const h = H.popup(V.pts, null, { materials: V.mats, x: jx, z: jz, yaw: camYaw() }); keep(jx, jz, 1.1); put(h, jx, jz); }
    }
    // ---- 4. the sea: boats on the water ---------------------------------------------------------------------------------
    for (const [x, z, kind] of [[-70, 33, 'sail'], [-52, 30.5, 'row'], [-84, 30, 'row'], [-44, 36, 'sail'], [-62, 41, 'row'], [-92, 38, 'sail'], [-30, 45, 'row'], [-77, 48, 'sail'], [-58, 29.5, 'row'], [-40, 31, 'row'], [-66, 37, 'row'], [-49, 44, 'sail']]) {
      const V = pick(kind === 'sail' ? K.sailV : K.rowV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw: camYaw(), scale: kind === 'sail' ? 1.25 : 1.1, sway: 0.3 });
      LIFE.floaters.push(h); put(h, x, z);
    }
    await tick();

    // ---- 5. the town: rows of tall printed houses round the high street ------------------------------------------------
    onStatus('town');
    {
      let k = 0;
      for (let z = 2; z >= -28; z -= 5.2) {
        for (let x = -94; x <= -38; x += 3.9 + rnd() * 0.8) {
          const jx = x + (rnd() - 0.5) * 0.8, jz = z + (rnd() - 0.5) * 1.2;
          if (!inTown(jx, jz) || !ground(jx, jz, 1.2) || roadDist(jx, jz) < 1.8 || edgeDist(jx, jz) < 4) continue;
          if (!free(jx, jz, 1.9)) continue;
          const kind = z > -2 ? pick(['tall', 'narrow', 'cottage']) : pick(['tall', 'narrow', 'narrow', 'tall', 'cottage']);
          houseAt(design(kind, k++ * 3 + Math.floor(rnd() * 3)), jx, jz, (rnd() - 0.5) * 0.45);
          await step();
        }
      }
    }

    // ---- 6. the north: floral hill sails, the pine wood ----------------------------------------------------------------
    onStatus('hills');
    const hillStack = (x, z, i, s = 1) => {
      const L = K.hillV[i % K.hillV.length], yaw = (rnd() - 0.5) * 0.35;
      L.forEach((layer, k) => { const d = k * 1.1 * s, hx = x + Math.sin(yaw) * d, hz = z + Math.cos(yaw) * d; const h = H.popup(layer.pts, null, { materials: layer.mats, x: hx, z: hz, yaw, scale: s }); put(h, hx, hz, { big: true }); });
      keep(x, z + 1, 6.4 * s);
    };
    for (let z = -52; z >= -84; z -= 7.5) for (let x = -96; x <= 44; x += 11 + rnd() * 5) {
      const jx = x + (rnd() - 0.5) * 9, jz = z + (rnd() - 0.5) * 6;
      if (rnd() < 0.22 || inMap(jx, jz) || edgeDist(jx, jz) < 3 || riverDist(jx, jz) < 5 || TRACK.dist(jx, jz) < 9 || !free(jx, jz, 5)) continue;
      hillStack(jx, jz, Math.floor(rnd() * 4), between(0.8, 1.35)); await step();
    }
    // hills inside the loop too (the reference's viaduct sits among floral hills)
    for (const [x, z] of [[-44, -24], [-12, -28], [6, -26], [-36, -56], [-18, -54]]) if (free(x, z, 5) && ground(x, z, 3)) hillStack(x, z, Math.floor(rnd() * 4), 1.05);
    await tick();

    // ---- 7. the fill: a slow noise decides orchards and woods (high), groups (middle), clearings (low) ---------------------
    onStatus('fill');
    const lush = (x, z) => 0.5 + 0.24 * Math.sin(x * 0.11 + 1.3) * Math.sin(z * 0.13 + 0.4) + 0.16 * Math.sin(x * 0.21 + z * 0.15 + 2.1) + 0.1 * Math.sin(x * 0.05 - z * 0.31 + 0.7);
    const fieldN = (x, z) => 0.5 + 0.25 * Math.sin(x * 0.07 + 4.1) * Math.sin(z * 0.09 + 4.1 * 1.7) + 0.15 * Math.sin(x * 0.17 - z * 0.11 + 4.1 * 2.3) + 0.1 * Math.sin(x * 0.031 + z * 0.043 + 4.1);
    // hedgerows and lamp markers along the line where it crosses the farm and the meadows
    for (let s = 0; s < TRACK.len; s += 7.2) {
      const q = TRACK.at(s), nx = -q.t.z, nz = q.t.x;
      for (const off of [5.2, -5.4, 10.5, -10.8]) {
        const x = q.p.x + nx * off, z = q.p.z + nz * off;
        if (region(x, z) !== 'farm' || !ground(x, z, 0.6) || rnd() < 0.22) continue;
        if (Math.abs(off) > 8 && rnd() < 0.4) continue;
        if (!free(x, z, 2.2)) continue;
        hedge(x, z, faceYaw(q.t.x, q.t.z) + (rnd() - 0.5) * 0.12, between(0.9, 1.1));
      }
      if (s % 21.6 < 7.2) { const off = rnd() < 0.5 ? 3.4 : -3.4, x = q.p.x + nx * off, z = q.p.z + nz * off; if ((region(x, z) === 'farm' || region(x, z) === 'wood') && free(x, z, 0.6) && !inMap(x, z)) lampPost(x, z, 0.75); }
      await step();
    }
    // the line's own dressing: field-edge flower strips, tufts, young pines, orchard trees and fences in bands either
    // side of the rails, so the follow camera always looks over a packed strip of country (f03: ~120 pieces in frame)
    const strip = (x, z, yaw) => { const V = pick(K.stripV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw, scale: between(0.9, 1.1), sway: 0.3 }); keep(x, z, 1.0); return put(h, x, z); };
    const tuft = (x, z) => { const V = pick(K.tuftV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw: camYaw(), scale: between(0.85, 1.2), sway: 0.4 }); keep(x, z, 0.45); return put(h, x, z); };
    for (let s = 0; s < TRACK.len; s += 1.3) {
      const q = TRACK.at(s), nx = -q.t.z, nz = q.t.x, along = faceYaw(q.t.x, q.t.z);
      for (const sd of [1, -1, 1, -1]) {
        const off = sd * between(3.6, 15), x = q.p.x + nx * off + (rnd() - 0.5) * 1.5, z = q.p.z + nz * off + (rnd() - 0.5) * 1.5;
        const reg = region(x, z);
        if ((reg !== 'farm' && reg !== 'wood' && reg !== 'hills') || !ground(x, z, 0.3) || edgeDist(x, z) < 1) continue;
        const u = rnd();
        if (u < 0.3) { if (free(x, z, 0.9)) strip(x, z, along + (rnd() - 0.5) * 0.1); }
        else if (u < 0.62) { if (free(x, z, 0.4)) tuft(x, z); }
        else if (u < 0.74) { if (free(x, z, 0.7)) pine(x, z, between(0.5, 0.7)); }
        else if (u < 0.86) { if (free(x, z, 1.2)) tree(x, z, between(0.75, 0.95)); }
        else if (u < 0.93) { if (free(x, z, 1.0)) fence(x, z, along); }
        else if (free(x, z, 0.5)) sheep(x, z);
      }
      await step();
    }
    // the foreground: the follow camera sits on the +z side of the line, so the band 9-30 u in front of the rails is
    // the bottom of every ride-along frame. Pack it with big pieces (orchard trees, pines, cottages, hedges) that the
    // lens blurs into soft colour, like the reference's near trees and houses.
    for (let s = 0; s < TRACK.len; s += 2.2) {
      const q = TRACK.at(s); let nx = -q.t.z, nz = q.t.x; if (nz < 0) { nx = -nx; nz = -nz; }
      if (nz < 0.35) continue;
      for (let k = 0; k < 3; k++) {
        const off = between(9, 30), x = q.p.x + nx * off + (rnd() - 0.5) * 2, z = q.p.z + nz * off + (rnd() - 0.5) * 2;
        const reg = region(x, z);
        if ((reg !== 'farm' && reg !== 'wood' && reg !== 'hills') || !ground(x, z, 0.8) || edgeDist(x, z) < 2.5) continue;
        const u = rnd(), big = off > 16 ? between(1.15, 1.45) : between(0.95, 1.15);
        if (u < 0.42) { if (free(x, z, 1.8 * big)) tree(x, z, big); }
        else if (u < 0.6) { if (free(x, z, 1.4 * big)) pine(x, z, big * 0.95); }
        else if (u < 0.78) { if (free(x, z, 1.9)) hedge(x, z, faceYaw(1, (rnd() - 0.5) * 0.4), between(1, 1.2)); }
        else if (u < 0.88) { if (free(x, z, 1.3)) bush(x, z, big); }
        else if (u < 0.95) { if (off > 22 && free(x, z, 3.4)) houseAt(design('cottage', Math.floor(rnd() * 24)), x, z, (rnd() - 0.5) * 0.5, { scale: between(0.95, 1.1) }); }
        else if (free(x, z, 1.4)) hay(x, z);
      }
      await step();
    }
    // the grid fill
    for (let gz = -88; gz <= 64; gz += 3.0) {
      for (let gx = -110; gx <= 60; gx += 3.0) {
        const x = gx + (rnd() - 0.5) * 2.4, z = gz + (rnd() - 0.5) * 2.4, reg = region(x, z);
        if (reg === 'map' || reg === 'sea' || reg === 'river' || reg === 'quay') continue;
        if (!ground(x, z, 0.4) || edgeDist(x, z) < 1.5) continue;
        const l = lush(x, z), u = rnd();
        if (reg === 'town') {
          if (u < 0.45 && free(x, z, 1.4)) { if (u < 0.2) tree(x, z, 0.8); else bush(x, z, 0.8); }
        } else if (reg === 'wood' || reg === 'hills') {
          if (l > (reg === 'wood' ? 0.22 : 0.36) && free(x, z, 1.7)) { if (u < 0.8) pine(x, z, reg === 'hills' ? 1.1 : between(0.9, 1.25)); else tree(x, z); }
          else if (u < 0.35 && free(x, z, 1.2)) bush(x, z);
        } else {   // farm and meadows
          const f = fieldN(x, z);
          if (f > 0.8 && TRACK.dist(x, z) > 24) { if (u < 0.28 && free(x, z, 1.4)) hay(x, z); continue; }
          if (f > 0.72 && TRACK.dist(x, z) > 24) continue;   // the ploughed fields stay open (away from the line)
          if (l > 0.56 && free(x, z, 1.6)) { if (u < 0.75) tree(x, z); else pine(x, z, between(0.6, 0.85)); }
          else if (l > 0.36 && u < 0.7 && free(x, z, 1.0)) { const r2 = rnd(); if (r2 < 0.35) bush(x, z); else if (r2 < 0.55) tree(x, z, 0.8); else if (r2 < 0.7) strip(x, z, faceYaw(1, (rnd() - 0.5) * 0.3)); else if (r2 < 0.85) tuft(x, z); else fence(x, z, faceYaw(1, (rnd() - 0.5) * 0.4)); }
          else if (u < 0.3 && free(x, z, 0.6)) { if (u < 0.08) sheep(x, z); else tuft(x, z); }
        }
        await step();
      }
    }
    // river banks: bushes and reeds of flowers
    for (let i = 0; i < RIVER.length; i += 4) {
      const [x, z] = RIVER[i];
      for (const sd of [-1, 1]) { const bx = x + sd * (4.2 + rnd() * 1.5), bz = z + (rnd() - 0.5) * 2; if (ground(bx, bz, 0.2) && free(bx, bz, 1.2) && rnd() < 0.5) bush(bx, bz, 0.8); }
    }
    await tick();

    // ---- 8. the unfinished map: white engraved pieces standing in the margin, torn scraps lifting ------------------------
    onStatus('map');
    {
      const wD = { w: 3.4, d: 3.2, wallH: 3.6, roofH: 2.4 };
      const whiteHouse = K.houseDesign('white', { ...wD, scheme: K.SCHEMES[5], gablePaint: PR.paintEngravedWall({ cols: 1 }), roofPaint: PR.paintEngravedRoof() });
      // the white house's front wall too: re-print it engraved
      whiteHouse.front = K.print(P2.shape.rect(wD.w, wD.wallH), PR.paintEngravedWall({ cols: 2 }), { folds: ['bottom', 'left', 'right'] });
      const tPts = K.treeV[0].pts, tMats = K.print(tPts, PR.paintEngravedTree(), { back: 'mirror' });
      const scrapV = [0, 1, 2, 3].map((i) => { const r2 = P2.rng(90 + i), w = 2 + r2() * 2.4, hh = 1.4 + r2() * 1.6; const pts = P2.roughen([[-w / 2, 0], [w / 2, 0], [w * 0.4, hh * 0.8], [0, hh], [-w * 0.45, hh * 0.7]], r2, { amp: 0.04, tear: 0.02 }); return { pts, mats: K.print(pts, PR.paintScrap(), { back: 'mirror', folds: [] }) }; });
      for (let i = 0; i < EDGE.length; i += 5) {
        const [ex, ez] = EDGE[i], a = rnd() * Math.PI * 2, d = 2 + rnd() * 10, x = ex + Math.cos(a) * d, z = ez + Math.sin(a) * d;
        if (!inMap(x, z) || TRACK.dist(x, z) < 3 || !free(x, z, 1.6) || (inSea(x, z) && z < 70)) continue;
        const u = rnd();
        if (u < 0.18) houseAt(whiteHouse, x, z, (rnd() - 0.5) * 0.5, { chimney: false });
        else if (u < 0.45) { const h = H.popup(tPts, null, { materials: tMats, x, z, cross: true, scale: between(0.8, 1.05) }); keep(x, z, 1.8); put(h, x, z, { white: true }); }
        else if (u < 0.85) { const V = pick(scrapV); const h = H.popup(V.pts, null, { materials: V.mats, x, z, yaw: camYaw() * 2 }); keep(x, z, 1.4); put(h, x, z, { scrap: 0.25 + rnd() * 0.4 }); }
        await step();
      }
    }
    // big blurred pieces close to the lens are the train camera's own (the line is dressed close on both sides)
    await tick();

  };

  // ---- 9. life: steam, smoke, birds, butterflies, grazing, floating; fireflies at night --------------------------------
  // made once the rest of the world has grown (its chimneys, flowers and flocks are there to anchor it)
  let life = { update() {}, setNight() {}, reset() {} }, nightNow = 0;
  const makeLife = () => {
    const L = createLife({ scene, camera: H.camera, heroHeight: 3.6, seed: 41, wind: [0.9, -0.42], box: { w: 40, d: 34, h: 6 } });
    L.puffs({ at: LIFE.chimneys.filter((_, i) => i % 7 === 3).slice(0, 5), perEmitter: 2, life: 4.5, rise: 0.42, size: [0.2, 0.42], colors: ['#f6ecd8', '#efe2c8'] });
    L.flock({ size: 5, height: 3.4, every: 22, cross: 14, colors: ['#f6f1e6', '#e9e2d4'] });
    L.flyers({ count: 14, colors: ['#fff3dc', '#f2c34a', '#e8738c'], anchors: LIFE.flowers.filter((_, i) => i % 9 === 0).slice(0, 12), roam: 1.6 });
    L.flyers({ count: 60, glow: 1, size: 0.16, colors: ['#ffe08a', '#fff2b0'], anchors: RIVER.filter((_, i) => i % 14 === 0).map(([x, z]) => [x, z]), roam: 2.6, height: [0.4, 1.6], day: 0, night: 1 });
    L.cloudShadows({ count: 4 });
    for (const h of LIFE.floaters) L.critter(h.group, { behaviour: 'float', roam: 0.8 });
    for (const h of LIFE.grazers.slice(0, 24)) L.critter(h.group, { behaviour: 'graze', roam: 0.9 });
    L.reset(H.target); L.setNight(nightNow);
    life = L;
  };
  // the engine's steam: paper puffs left behind along the line (a trail, not a plume stuck to the chimney)
  const steam = makeSteam(scene, H);

  // ---- 10. light, the reveal overlay, the camera ---------------------------------------------------------------------
  const reveal = makeReveal(scene, H, tile);
  const cam = makeCamera(H, train, { reduced, trackAt: (q, o) => TRACK.at(((q % TRACK.len) + TRACK.len) % TRACK.len, o) });
  H.setCameraController((t, dt, ctx) => cam.update(t, dt, ctx));

  const mood = { from: 'day', to: 'day', k: 0, cur: 0, target: 0 };   // 0 golden, 1 dusk, 2 night
  const moodAt = (v) => (v <= 1 ? ['day', 'dusk', v] : ['dusk', 'night', v - 1]);
  let moodV = 0, moodGoal = 0;
  const applyMood = (v) => { const [a, b, k] = moodAt(v); H.mixMood(a, b, THREE.MathUtils.smootherstep(k, 0, 1)); nightNow = Math.max(0, Math.min(1, v - 0.6)); life.setNight(nightNow); steam.setNight(v); };
  void mood;

  const drive = { fn: null };
  H.onStep((t, dt) => {
    // the train: the page's ride sets where it is (one eased timeline for the train and the camera)
    if (drive.fn && dt > 0) {
      const prev = train.s; drive.fn(t, dt);
      const v = (train.s - prev) / dt; train.speed += (v - train.speed) * Math.min(1, dt * 12);
      placeTrain(train.s); train.wheel += (train.s - prev);
      for (const w of wheels) w.rotation.z = -train.wheel / w.userData.wheel;
      steam.update(t, dt, engine.userData.chimneyTop, drive.quiet ? 0 : Math.abs(train.speed), drive.quiet || Math.abs(train.speed) < 0.3);
      life.update(dt, H.target); reveal.update(t, dt, train.pos);
      if (Math.abs(moodV - moodGoal) > 1e-4) { const sp = dt / 1.2; moodV += Math.max(-sp, Math.min(sp, moodGoal - moodV)); applyMood(moodV); }
      return;
    }
    if (train.goal != null) {   // driven by the page: chase the stop the reader has scrolled to, ease in, ease out
      const d = train.goal - train.s, want = Math.sign(d) * Math.min(13, Math.sqrt(2 * 3.2 * Math.abs(d)));
      if (Math.abs(want) > Math.abs(train.speed) && Math.sign(want) === Math.sign(train.speed || want)) train.speed += Math.sign(want) * Math.min(4.2 * dt, Math.abs(want - train.speed));
      else train.speed = want;
      if (Math.abs(d) < 0.02) { train.speed = 0; train.s = train.goal; }
    }
    train.s += train.speed * dt; placeTrain(train.s);
    train.wheel += train.speed * dt;
    for (const w of wheels) w.rotation.z = -train.wheel / w.userData.wheel;
    steam.update(t, dt, engine.userData.chimneyTop, cam.mode === 'frame' ? 0 : Math.abs(train.speed), cam.mode === 'frame');
    life.update(dt, H.target);
    reveal.update(t, dt, train.pos);
    if (Math.abs(moodV - moodGoal) > 1e-4) { const sp = dt / 1.2; moodV += Math.max(-sp, Math.min(sp, moodGoal - moodV)); applyMood(moodV); }
  });
  H.onRestart(() => { train.s = s0; placeTrain(s0); life.reset(H.target); steam.reset(); });
  // the world stands open at t = 0 (cues replay on restart): every hinge up, the map's scraps half lifted
  H.cue(0, () => { for (const p of pieces) p.h.reset(p.scrap ?? 1); });
  onStatus('light');
  H.start();
  for (const p of pieces) p.h.reset(p.scrap ?? 1);
  if (moodV !== 0) applyMood(moodV);
  H.mixMood('day');
  // compile every program now (the lamps too: they are made, dark, by the first blend with a lamp mood)
  H.mixMood('day', 'dusk', 0.0001); H.mixMood('day');
  renderer.compile(scene, H.camera);

  // the reveal choreography: fold everything flat (nearest last), the map comes back over the ground; then the
  // colour spreads from the train and each piece rises as it arrives
  let grown = null;
  const api = {
    H, THREE: { Vector2: THREE.Vector2, Vector3: THREE.Vector3, Raycaster: THREE.Raycaster }, train, cam, pieces, sets, picks, focus, heads, screens,
    focusStop(i) { const b = focus[i]; if (b) cam.go('frame', b); },
    set driver(fn) { drive.fn = fn; },
    set quiet(v) { drive.quiet = v; },   // the camera is on a piece: no steam across it
    get driver() { return drive.fn; },
    drive(s) {   // a far jump (a stop picked on the rail, ride again) cuts in close instead of running the whole loop
      if (Math.abs(s - train.s) > 120) { train.s = s - Math.sign(s - train.s) * 36; train.speed = 0; }
      train.goal = s;
    },
    jumpTrain(s) { train.s = s; train.goal = s; train.speed = 0; placeTrain(s); },
    boardsDown() { for (const set of sets) for (const h of set) h.reset(0); },
    raiseSet(i) {   // the stop's pieces rise one after another, nearest the train first
      const set = sets[i]; if (!set || reveal.busy) return;
      set.slice().sort((a, b) => Math.hypot(a.x - train.pos.x, a.z - train.pos.z) - Math.hypot(b.x - train.pos.x, b.z - train.pos.z)).forEach((h, k) => H.fold(h, true, 0.25 + k * 0.16));
    },
    get revealing() { return reveal.busy; },
    /** Grow the rest of the world (town, hills, orchards, margin, life) in small slices while the ride runs; each slice's
     *  pieces rise as it is placed (silently: a few hundred flaps would drown the ride). Resolves when all is there. */
    grow() {
      if (grown) return grown;
      grown = (async () => {
        budget = 8; fresh = []; last = performance.now();
        const raise = () => { const now = fresh.splice(0); now.forEach((p, k) => { if (!reveal.busy) p.h.set(p.scrap ?? 1, Math.min(0.5, k * 0.01) + p.h.jit); }); };
        onYield = raise;
        await growRest();
        raise(); onYield = null; fresh = null;
        makeLife();
        budget = 24;
      })();
      return grown;
    },
    get time() { return window.__papercraft?.time ?? 0; },
    /** Boards past the first stops print after the page is live: printNext(want) prints the pending board nearest beat
     *  `want`; printThrough(i) every pending board up to beat i; printAround(i) those of beats i-1..i+1 (a jump's goal).
     *  ready(beat): false while a board's picture is still downloading (it waits; printNext returns the count left). */
    printNext(want = 0, ready = () => true) { return H.printNext((tags) => { let best = -1, bs = Infinity; tags.forEach((t, k) => { if (!ready(t)) return; const d = Math.abs(t - want) + (t < want - 1 ? 50 : 0); if (d < bs) { bs = d; best = k; } }); return best; }); },
    printThrough(i, ready = () => true) { H.printAll((t) => t <= i && ready(t)); },
    printAround(i, ready = () => true) { H.printAll((t) => t >= i - 1 && t <= i + 1 && ready(t)); },
    get pendingPrints() { return H.pendingPrints; },
    setMood(v) { moodGoal = v; },
    jumpMood(v) { moodGoal = moodV = v; applyMood(v); },
    get mood() { return moodV; },
    reveal() {
      if (reveal.busy) return;
      const o = train.pos.clone(), sorted = pieces.slice().sort((a, b) => Math.hypot(b.x - o.x, b.z - o.z) - Math.hypot(a.x - o.x, a.z - o.z));
      sorted.forEach((p, i) => H.fold(p.h, false, Math.min(1.4, i * 0.0012) + (p.big ? 0.25 : 0)));
      reveal.run(o, (dist, done) => {   // the colour front reached `dist`: raise what it passed
        for (const p of pieces) if (!p.up && Math.hypot(p.x - o.x, p.z - o.z) < dist) { p.up = true; H.fold(p.h, p.scrap ?? true, 0); if (p.scrap) p.h.set(p.scrap, 0); }
        if (done) for (const p of pieces) p.up = false;
      });
    },
    place(name) {
      cam.go(name);
      // bring the train through the place: it enters the frame a couple of seconds after the camera arrives
      const P = { farm: [24, 18], viaduct: [-30, -42], wood: [6, -43], harbour: [-58, 15] }[name];
      if (P && !reveal.busy) { const sp = TRACK.nearest(P[0], P[1]).s, ahead = ((sp - train.s) % TRACK.len + TRACK.len) % TRACK.len; if (ahead > 40 || ahead < 4) train.s = sp - 26; }
    },
    stats: () => ({ pieces: pieces.length, hinges: H.hinges.length }),
  };
  return api;
}

// ---- the engine's steam: puffs dropped along the line, rising and swelling, then shrinking away ---------------------
function makeSteam(scene, H) {
  const N = 26, tex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#f7efdf';
    for (const [x, y, r] of [[64, 70, 36], [40, 62, 26], [88, 62, 26], [52, 44, 24], [78, 46, 22]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'source-atop';
    const gr = g.createLinearGradient(30, 20, 100, 110); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(150,120,90,0.35)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    // a cut lip on the lit side: a pale crescent inside the top-left of each lobe
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,252,244,0.55)';
    for (const [x, y, r] of [[60, 66, 30], [36, 58, 21], [48, 40, 19]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.arc(x + 6, y + 6, r, 0, 7, true); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const mat = new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide });
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, N); mesh.frustumCulled = false; mesh.castShadow = false;
  scene.add(mesh);
  const P = Array.from({ length: N }, () => ({ x: 0, y: -99, z: 0, age: 99, life: 3, s: 1, rot: 0 }));
  let next = 0, acc = 0, night = 0;
  const o = new THREE.Object3D(), w = new THREE.Vector3();
  return {
    setNight(v) { night = v; mat.color.setScalar(v > 1.4 ? 0.8 : 1); },
    reset() { for (const p of P) { p.age = 99; } acc = 0; },
    update(t, dt, src, speed, quiet = false) {
      acc += dt;
      if (acc > 0.32 && speed > 0.1) { acc = 0; src.getWorldPosition(w); const p = P[next++ % N]; Object.assign(p, { x: w.x, y: w.y, z: w.z, age: 0, life: 2.6 + (next % 3) * 0.4, s: 0.9 + (next % 4) * 0.12, rot: next * 1.7 }); }
      for (let i = 0; i < N; i++) {
        const p = P[i]; p.age += dt * (quiet ? 3 : 1);
        const k = p.age / p.life, alive = k < 1;
        const s = alive ? p.s * (0.25 + 1.5 * Math.min(1, k * 3)) * (1 - THREE.MathUtils.smoothstep(k, 0.7, 1)) : 0;
        o.position.set(p.x + 0.35 * p.age, p.y + 0.55 * p.age, p.z - 0.2 * p.age);
        o.quaternion.copy(H.camera.quaternion); o.rotateZ(p.rot + p.age * 0.3);
        o.scale.setScalar(Math.max(1e-4, s * 1.25)); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}

// ---- the reveal: an engraved map overlay over the ground whose hole grows from the train with a torn edge -------------
function makeReveal(scene, H, tile) {
  const G = SHEET, R = 512, c = document.createElement('canvas'); c.width = R; c.height = Math.round(R * (G.z1 - G.z0) / (G.x1 - G.x0));
  const g = c.getContext('2d'), alpha = new THREE.CanvasTexture(c);
  const tt = new THREE.CanvasTexture(tile); tt.colorSpace = THREE.SRGBColorSpace; tt.wrapS = tt.wrapT = THREE.RepeatWrapping;
  const W = G.x1 - G.x0, D = G.z1 - G.z0; tt.repeat.set(W / 48, D / 48);
  tt.offset.set(((G.x0 % 48) + 48) % 48 / 48, 0);
  const mat = paperMaterial({ map: tt, normalMap: H.paper.normalMap, normalScale: 0.6, alphaTest: 0.5 });
  mat.alphaMap = alpha; mat.needsUpdate = true;
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat);
  plane.rotation.x = -Math.PI / 2; plane.position.set((G.x0 + G.x1) / 2, 0.35, (G.z0 + G.z1) / 2); plane.receiveShadow = true; plane.visible = false;
  scene.add(plane);
  const st = { busy: false, t: 0, o: null, cb: null };
  const X = (x) => (x - G.x0) / W * c.width, Z = (z) => (z - G.z0) / D * c.height;
  const draw = (cover, radius) => {   // white = the map shows; a torn hole of `radius` round the origin
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    if (!cover) { g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); }
    if (radius > 0 && st.o) {
      g.fillStyle = '#000'; g.beginPath();
      for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, rr = radius * (1 + 0.07 * Math.sin(a * 5 + radius * 0.05) + 0.04 * Math.sin(a * 13 + 1)); const x = X(st.o.x + Math.cos(a) * rr), y = Z(st.o.z + Math.sin(a) * rr); i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.fill();
    }
    alpha.needsUpdate = true;
  };
  return {
    get busy() { return st.busy; },
    run(o, cb) { st.busy = true; st.t = 0; st.o = o.clone(); st.cb = cb; },
    update(t, dt) {
      if (!st.busy) return;
      st.t += dt;
      const T = st.t;
      // 0-1.9 s: the pieces fold down; 1.2-2.4 s: the map closes over the ground; 2.6 s on: the colour spreads
      if (T < 1.2) return;
      plane.visible = true;
      if (T < 2.6) { const k = THREE.MathUtils.smoothstep(T, 1.2, 2.4); draw(true, 0); mat.opacity = 1; plane.position.y = 0.35; alpha.offset.set(0, 0); void k; return; }
      const radius = Math.pow(T - 2.6, 1.4) * 7;
      draw(true, radius);
      st.cb(radius, false);
      if (radius > 260) { st.busy = false; plane.visible = false; st.cb(1e9, true); }
    },
  };
}

// ---- the camera: one continuous ride ---------------------------------------------------------------------------------
// The page's ride hands the camera a blend every step: framing A -> framing B (f), pulled toward a tracking shot beside
// the train (w) and up into the air (air) on a long hop. Every pose is a point in one space (aim, yaw, pitch, distance,
// lens), so a blend of poses is a pose, and a pose that moves with a smooth number moves smoothly. A light critically
// damped follow on top keeps a scrub or a jump in the input from ever showing as a jolt. 'map' and the places are the
// old glides (the terminus rises to the whole map).
function makeCamera(H, train, { reduced, trackAt }) {
  const S = { mode: 'follow', place: null, t: new THREE.Vector3().copy(H.target), yaw: 0, pitch: 32, dist: 56, band: 0.3, blur: 18, pk: 0.9 };
  const goal = { t: new THREE.Vector3(), yaw: 0, pitch: 32, dist: 56, band: 0.3, blur: 18, pk: 0.9 };
  const look = new THREE.Vector3(), lead = new THREE.Vector3(), shadowAt = new THREE.Vector3(1e9, 0, 0);
  const _q = { p: new THREE.Vector3(), t: new THREE.Vector3(), grade: 0 }, _r = { p: new THREE.Vector3(), t: new THREE.Vector3(), grade: 0 };
  let user = { yaw: 0, pitch: 0, zoom: 0 };
  const PL = {
    farm: { t: [24, 1.5, 14], yaw: -6, pitch: 31, dist: 52 },
    viaduct: { t: [-30, 3, -38], yaw: 4, pitch: 26, dist: 60 },
    wood: { t: [10, 2, -44], yaw: -6, pitch: 30, dist: 60 },
    harbour: { t: [-60, 2.5, 7], yaw: 12, pitch: 33, dist: 58 },
    map: { t: [-24, 0, -10], yaw: 0, pitch: 50, dist: 245, band: 0.55, blur: 10, pk: 1.6 },
  };
  let snap = true, ride = null;
  const vel = {};
  const sd = (cur, tgt, key, T, dt) => {
    const om = 2 / T, x = om * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x), ch = cur - tgt, tmp = ((vel[key] || 0) + om * ch) * dt;
    vel[key] = ((vel[key] || 0) - om * tmp) * e;
    return tgt + (ch + tmp) * e;
  };
  const mk = () => ({ t: new THREE.Vector3(), yaw: 0, pitch: 0, dist: 1, band: 0.5, blur: 12, pk: 0 });
  const PA = mk(), PB = mk(), PF = mk(), PR = mk();
  // a framing: square to its piece, far enough back that its box fits the screen (the width decides on a phone)
  function poseFrame(B, P, ctx, time) {
    const asp = ctx.camera.aspect, vf = THREE.MathUtils.degToRad(ctx.camera.fov) / 2, hf = Math.atan(Math.tan(vf) * asp);
    P.dist = Math.max(B.w / 2 / Math.tan(hf), (B.h / 2 / Math.tan(vf)) * (asp < 1 ? 1 : 1.12));
    P.t.set(B.x, B.y, B.z); P.yaw = THREE.MathUtils.radToDeg(B.yaw) + (reduced ? 0 : 0.8 * Math.sin(time * 0.07)); P.pitch = B.pitch ?? 17; P.band = 0.6; P.blur = 12; P.pk = 0;
    return P;
  }
  // the tracking shot: beside the engine, a little ahead of it, the world going by behind
  function poseFollow(s, P, time) {
    trackAt(s - 5, _q); trackAt(s - 1, _r);
    lead.copy(_r.t).multiplyScalar(4);
    P.t.set(_q.p.x + lead.x, 1.3 + _q.p.y * 0.9, _q.p.z + lead.z);
    P.yaw = (reduced ? 0 : 5 * Math.sin(time * 0.05)) + _r.t.z * 8; P.pitch = 24; P.dist = 40; P.band = 0.55; P.blur = 15; P.pk = 0.8;
    return P;
  }
  function poseAir(s, P) {
    trackAt(s - 4, _q);
    P.t.set(_q.p.x * 0.6 - 24 * 0.4, 0, _q.p.z * 0.6 - 10 * 0.4); P.yaw = 0; P.pitch = 50; P.dist = 150; P.band = 0.55; P.blur = 9; P.pk = 1.3;
    return P;
  }
  const mix = (o, a, b, k) => {   // o = a..b at k (distance in log space: a dolly reads even)
    if (k <= 0) { if (o !== a) { o.t.copy(a.t); o.yaw = a.yaw; o.pitch = a.pitch; o.dist = a.dist; o.band = a.band; o.blur = a.blur; o.pk = a.pk; } return o; }
    o.t.lerpVectors(a.t, b.t, k); o.yaw = a.yaw + (b.yaw - a.yaw) * k; o.pitch = a.pitch + (b.pitch - a.pitch) * k;
    o.dist = Math.exp(Math.log(a.dist) + (Math.log(b.dist) - Math.log(a.dist)) * k); o.band = a.band + (b.band - a.band) * k; o.blur = a.blur + (b.blur - a.blur) * k; o.pk = a.pk + (b.pk - a.pk) * k;
    return o;
  };
  return {
    get mode() { return S.mode; },
    go(name, box) { ride = null; if (name === 'follow') { S.mode = 'follow'; S.place = null; } else if (name === 'frame') { S.mode = 'frame'; S.place = box; } else { S.mode = 'place'; S.place = PL[name]; } if (reduced) snap = true; },
    ride(spec) { ride = spec; S.mode = 'ride'; },
    nudge(dyaw, dpitch, dzoom = 0) { user.yaw = THREE.MathUtils.clamp(user.yaw + dyaw, -22, 22); user.pitch = THREE.MathUtils.clamp(user.pitch + dpitch, -6, 12); user.zoom = THREE.MathUtils.clamp(user.zoom + dzoom, -0.3, 0.5); },
    snap() { snap = true; },
    update(time, dt, ctx) {
      let T = 1.05;
      if (S.mode === 'ride' && ride) {
        const r = ride, A = r.A ? poseFrame(r.A, PA, ctx, time) : poseFollow(r.s, PA, time), B = r.B ? poseFrame(r.B, PB, ctx, time) : poseFollow(r.s, PB, time);
        mix(PR, A, B, r.f);
        if (r.w > 0) mix(PR, PR, poseFollow(r.s, PF, time), r.w);
        if (r.air > 0) mix(PR, PR, poseAir(r.s, PF), r.air);
        goal.t.copy(PR.t); goal.yaw = PR.yaw; goal.pitch = PR.pitch; goal.dist = PR.dist; goal.band = PR.band; goal.blur = PR.blur; goal.pk = PR.pk;
        T = r.T ?? 0.22;
      } else if (S.mode === 'follow') {
        poseFollow(train.s, PF, time); goal.t.copy(PF.t); goal.yaw = PF.yaw; goal.pitch = PF.pitch; goal.dist = PF.dist; goal.band = PF.band; goal.blur = PF.blur; goal.pk = PF.pk; T = 0.6;
      } else if (S.mode === 'frame') {
        poseFrame(S.place, PA, ctx, time); goal.t.copy(PA.t); goal.yaw = PA.yaw; goal.pitch = PA.pitch; goal.dist = PA.dist; goal.band = PA.band; goal.blur = PA.blur; goal.pk = 0;
      } else {
        const P = S.place; goal.t.set(...P.t); goal.yaw = P.yaw + (reduced ? 0 : 2.5 * Math.sin(time * 0.06)); goal.pitch = P.pitch; goal.dist = P.dist; goal.band = P.band ?? 0.3; goal.blur = P.blur ?? 18; goal.pk = P.pk ?? 0.9; T = 1.6;
      }
      if (snap) {
        S.t.copy(goal.t); S.yaw = goal.yaw + user.yaw; S.pitch = goal.pitch + user.pitch; S.dist = goal.dist * (1 - user.zoom); S.band = goal.band; S.blur = goal.blur; S.pk = goal.pk;
        for (const key in vel) vel[key] = 0; snap = false;
      } else {
        const h = Math.min(dt, 0.05);
        S.t.set(sd(S.t.x, goal.t.x, 'x', T, h), sd(S.t.y, goal.t.y, 'y', T, h), sd(S.t.z, goal.t.z, 'z', T, h));
        S.yaw = sd(S.yaw, goal.yaw + user.yaw, 'yaw', T, h); S.pitch = sd(S.pitch, goal.pitch + user.pitch, 'pitch', T, h);
        S.dist = Math.exp(sd(Math.log(S.dist), Math.log(goal.dist * (1 - user.zoom)), 'dist', T, h));
        S.band = sd(S.band, goal.band, 'band', T, h); S.blur = sd(S.blur, goal.blur, 'blur', T, h); S.pk = sd(S.pk, goal.pk, 'pk', T, h);
      }
      // portrait screens: the horizontal view is narrow, so a wide pose stands farther back and looks down a little more
      const por = THREE.MathUtils.clamp((1.2 - ctx.camera.aspect) / 0.74, 0, 1);
      const yaw = THREE.MathUtils.degToRad(S.yaw), pit = THREE.MathUtils.degToRad(S.pitch + por * 8 * Math.min(1, S.pk));
      const dist = S.dist * (1 + por * S.pk);
      ctx.target.copy(S.t);
      ctx.camera.position.set(S.t.x + Math.sin(yaw) * Math.cos(pit) * dist, S.t.y + Math.sin(pit) * dist, S.t.z + Math.cos(yaw) * Math.cos(pit) * dist);
      ctx.camera.lookAt(S.t);
      const far = Math.max(600, dist * 1.7); if (Math.abs(ctx.camera.far - far) > 1) { ctx.camera.far = far; ctx.camera.updateProjectionMatrix(); }
      ctx.post.o.focusBand = Math.min(0.7, S.band * (1 + por * 0.5)); ctx.post.o.maxBlur = S.blur;
      // the shadow box: big enough for a wide view, re-centred on what the camera looks at
      const ext = dist > 120 ? 150 : 46, L = ctx.lights.key.shadow.camera;
      if (Math.abs(L.right - ext) > 1) { L.left = -ext; L.right = ext; L.top = ext; L.bottom = -ext; L.updateProjectionMatrix(); }
      look.copy(S.t);
      if (look.distanceTo(shadowAt) > 1.5) { shadowAt.copy(look); ctx.fitShadow(ctx.lights, look); }
    },
  };
}
export { fitShadowK };
