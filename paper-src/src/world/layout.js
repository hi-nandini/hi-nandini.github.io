// Folded Earth: the plan of the world. One leading line (the railway loop); a river from the northern hills that the
// line crosses twice (a stone viaduct in the north, a low bridge by the harbour); the sea in the south-west under the
// harbour town; and all round, the white engraved map the coloured world is cut out of (widest in the east, where the
// rails run on over the bare sheet).
// Units: the harness's world units (a train car stands ~3.2 tall, a house ~6); x east, z south (toward the camera,
// which looks north), y up.
import * as THREE from 'three';

// the ground sheet: the coloured world and the map round it
export const BOUNDS = { x0: -150, x1: 150, z0: -130, z1: 105 };

// ---- the railway: a closed loop, sampled by arc length -----------------------------------------------------------
// harbour quay and station (SW, by the sea) -> low bridge over the river mouth -> the farm (S) -> the east curve,
// over the bare map -> the north line through the pine wood -> the stone viaduct over the river (straight, NW) ->
// the floral hills -> the west curve behind the town -> back onto the quay
const LOOP = [
  [-66, 15], [-46, 17], [-30, 17.5], [-14, 16.5], [2, 18.5], [18, 20], [34, 17], [50, 9], [61, -4], [62, -19], [53, -31],
  [38, -38], [20, -41], [2, -43], [-12, -42.6], [-24, -42], [-36, -41.4], [-48, -40.6], [-62, -36], [-76, -24], [-82, -9], [-79, 5],
];
// the viaduct: the north line is straight between these x (the control points lie on one line), the deck at height h
export const VIADUCT = { x0: -42, x1: -18, h: 5.2, ramp: 13 };

function buildTrack() {
  const curve = new THREE.CatmullRomCurve3(LOOP.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal', 0.5);
  const N = 3200, pts = curve.getSpacedPoints(N), len = curve.getLength();
  const { x0, x1, h, ramp } = VIADUCT;
  const yAt = (x, z) => {
    if (z > -30) return 0;                                    // only the north line climbs onto the viaduct
    if (x < x0 - ramp || x > x1 + ramp) return 0;
    const t = x < x0 ? (x - (x0 - ramp)) / ramp : x > x1 ? ((x1 + ramp) - x) / ramp : 1;
    return h * t * t * (3 - 2 * t);
  };
  for (const p of pts) p.y = yAt(p.x, p.z);
  const S = pts.length - 1;
  const _a = new THREE.Vector3();
  // position, unit tangent in xz, height at arc length s (wraps)
  const at = (s, out = { p: new THREE.Vector3(), t: new THREE.Vector3(), grade: 0 }) => {
    const u = ((s % len) + len) % len / len * S;
    const i = Math.floor(u), f = u - i, a = pts[i], b = pts[Math.min(S, i + 1)];
    out.p.lerpVectors(a, b, f);
    out.t.subVectors(b, a); out.grade = out.t.y / Math.max(1e-6, Math.hypot(out.t.x, out.t.z)); out.t.y = 0; out.t.normalize();
    return out;
  };
  // a coarse spatial hash of the samples: fast "how far from the rails" queries
  const cell = 4, hash = new Map();
  pts.forEach((p, i) => { const k = `${Math.floor(p.x / cell)},${Math.floor(p.z / cell)}`; if (!hash.has(k)) hash.set(k, []); hash.get(k).push(i); });
  const nearest = (x, z) => {
    const cx = Math.floor(x / cell), cz = Math.floor(z / cell);
    let d = 1e9, best = 0;
    for (let r = 0; r <= 6 && d > (r - 1) * cell; r++) {
      for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) {
        if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue;
        const L = hash.get(`${cx + i},${cz + j}`); if (!L) continue;
        for (const k of L) { const q = pts[k]; const dd = Math.hypot(q.x - x, q.z - z); if (dd < d) { d = dd; best = k; } }
      }
    }
    return { d, s: best / S * len };
  };
  const dist = (x, z) => nearest(x, z).d;
  _a.set(0, 0, 0);
  return { curve, pts, len, at, dist, nearest, yAt };
}
export const TRACK = buildTrack();

// ---- the river: from the hills in the north, under the viaduct, past the town, under the low bridge, into the sea --
const RIVER_CTRL = [[-26, -128], [-27, -100], [-30, -78], [-31, -60], [-30, -48], [-29.5, -36], [-30, -24], [-27, -8], [-22, 4], [-21, 14], [-22, 24], [-26, 36]];
const riverCurve = new THREE.CatmullRomCurve3(RIVER_CTRL.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
export const RIVER = riverCurve.getSpacedPoints(300).map((p) => [p.x, p.z]);
export const riverHalf = (z) => 3.4 + Math.max(0, Math.min(1, (z + 10) / 40)) * 1.6 + Math.sin(z * 0.19) * 0.35;
export function riverDist(x, z) {
  let d = 1e9, zz = 0;
  for (let i = 0; i < RIVER.length - 1; i++) {
    const [ax, az] = RIVER[i], [bx, bz] = RIVER[i + 1];
    if (Math.abs(az - z) > 12 && Math.abs(bz - z) > 12) continue;
    const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
    const dd = Math.hypot(ax + dx * t - x, az + dz * t - z);
    if (dd < d) { d = dd; zz = az + dz * t; }
  }
  return d - riverHalf(zz);   // < 0: in the water
}
export const riverXAt = (z) => { let best = RIVER[0]; for (const p of RIVER) if (Math.abs(p[1] - z) < Math.abs(best[1] - z)) best = p; return best[0]; };

// ---- the sea: the south-west, below the harbour quay --------------------------------------------------------------
// shoreZ(x): the sea lies south of it. The quay is straight built masonry (x -84..-36), a sandy shore runs east of it
// to the river mouth, then the land turns south and gives way to the map.
export const QUAY = { x0: -86, x1: -36, z: 25.5 };
export function shoreZ(x) {
  if (x > -1) return 1e9;
  if (x >= QUAY.x0 && x <= QUAY.x1) return QUAY.z;
  const wob = Math.sin(x * 0.11) * 1.6 + Math.sin(x * 0.29 + 1) * 0.8;
  if (x > -14) return QUAY.z + 12.6 + (x + 14) * 2.3 + wob;               // then curls away south into the margin
  if (x > QUAY.x1) return QUAY.z + 0.5 + (x - QUAY.x1) * 0.55 + wob;      // the shore bends south toward the river mouth
  return QUAY.z + 1 + (QUAY.x0 - x) * 0.25 + wob;                        // past the quay's west end
}
export const inSea = (x, z) => z > shoreZ(x);

// ---- the map: everything past the edge of the coloured world is the white engraved sheet -----------------------
// the coloured world: inside an irregular outline; outside it the page is still a plan in ink. Torn edges wander.
const edgeN = (a, k) => Math.sin(a * 1.0 + k) * 0.5 + Math.sin(a * 2.3 + k * 1.7) * 0.3 + Math.sin(a * 5.1 + k * 0.4) * 0.2;
export function mapEdge() {
  // the outline as a polygon (clockwise from the north-west), with a torn wander
  const pts = [];
  const ctrl = [[-100, -80], [-50, -87], [0, -86], [36, -78], [50, -58], [47, -40], [43, -22], [47, -4], [44, 16], [38, 36], [20, 54],
    [0, 62], [-14, 64], [-40, 64], [-78, 64], [-102, 56], [-108, 16], [-106, -40]];
  const c = new THREE.CatmullRomCurve3(ctrl.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal').getSpacedPoints(520);
  c.pop();
  c.forEach((p, i) => { const a = i / c.length * Math.PI * 2 * 9; pts.push([p.x + edgeN(a, 1) * 2.2, p.z + edgeN(a, 3) * 2.2]); });
  return pts;
}
export const EDGE = mapEdge();
const inPoly = (x, z, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
export const inMap = (x, z) => !inPoly(x, z, EDGE);
// distance to the map edge (positive inside the coloured world)
export function edgeDist(x, z) {
  let d = 1e9;
  for (let i = 0; i < EDGE.length; i += 2) { const [ex, ez] = EDGE[i]; const dd = (ex - x) ** 2 + (ez - z) ** 2; if (dd < d) d = dd; }
  return Math.sqrt(d) * (inMap(x, z) ? -1 : 1);
}

// ---- named places (camera stops) -------------------------------------------------------------------------------------
export const PLACES = {
  farm: { label: 'Farm', s: null, at: [22, 14] },
  viaduct: { label: 'Viaduct', at: [-30, -41] },
  wood: { label: 'Pine wood', at: [8, -42] },
  harbour: { label: 'Harbour', at: [-58, 14] },
};

// roads (printed into the page, pieces keep off them)
export const ROADS = [
  { pts: [[-64, 22], [-62, 4], [-60, -8], [-58, -20]], half: 1.6 },            // the high street from the station
  { pts: [[-80, -6], [-66, -4], [-52, -6], [-40, -10]], half: 1.3 },           // the cross street
  { pts: [[14, 26], [16, 10], [20, -2], [26, -14], [30, -24]], half: 1.0 },    // the farm lane
];
export function roadDist(x, z) {
  let d = 1e9;
  for (const R of ROADS) for (let i = 0; i < R.pts.length - 1; i++) {
    const [ax, az] = R.pts[i], [bx, bz] = R.pts[i + 1], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
    d = Math.min(d, Math.hypot(ax + dx * t - x, az + dz * t - z) - R.half);
  }
  return d;
}

// the town: houses north of the quay line, around the high street
export const inTown = (x, z) => x > -92 && x < -36 && z > -28 && z < 12 && !inMap(x, z);
// regions: what the ground is and what grows there
export function region(x, z) {
  if (inMap(x, z)) return 'map';
  if (inSea(x, z)) return 'sea';
  if (riverDist(x, z) < 0) return 'river';
  if (z > 19 && x < -34) return 'quay';
  if (inTown(x, z)) return 'town';
  if (z < -50) return 'hills';
  if (z < -30) return 'wood';
  return 'farm';
}
