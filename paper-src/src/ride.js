// The ride's timeline: one clock (seconds) -> one smooth number beta, the beat the ride is at (2.0 = standing at beat 2,
// 2.5 = halfway to beat 3). The train's place on the line and the camera's blend of framings are both functions of beta,
// so they can never disagree, and anything that moves the clock (playing, a scroll, a swipe, a seek) moves the whole
// world smoothly. Each beat has a dwell (time to look and read: the train inches through it, a run of like things is
// passed without ever stopping) and each gap a travel (eased; longer the farther apart the two are).
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const smooth5 = (x) => { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };
export const smoothR = (a, b, x) => smooth5((x - a) / (b - a));

export function makeTimeline({ P, dwell, creep, PRE = 2.8, PRE_U = 12 }) {
  const n = P.length, segs = [];
  let t = 0;
  const v = (i) => (creep[i] > 0 ? (2 * creep[i]) / dwell[i] : 0);   // beta per second while inching through beat i
  const A = [], D = [];
  // the pre-roll: the train pulls in to the first beat
  segs.push({ kind: 'travel', t0: 0, t1: PRE, b0: -1, b1: -creep[0], m0: 0, m1: v(0) * PRE, i: -1 });
  t = PRE;
  for (let i = 0; i < n; i++) {
    A[i] = t; segs.push({ kind: 'dwell', t0: t, t1: t + dwell[i], b0: i - creep[i], b1: i + creep[i], i }); t += dwell[i]; D[i] = t;
    if (i < n - 1) {
      const d = Math.abs(P[i + 1] - P[i]), tau = Math.max(0.95, 0.52 + 0.4 * Math.sqrt(d), d / 16), b0 = i + creep[i], b1 = i + 1 - creep[i + 1];
      segs.push({ kind: 'travel', t0: t, t1: t + tau, b0, b1, m0: Math.min(v(i) * tau, 2.4 * (b1 - b0)), m1: Math.min(v(i + 1) * tau, 2.4 * (b1 - b0)), i, d }); t += tau;
    }
  }
  const end = t;
  const find = (c) => { let lo = 0, hi = segs.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (segs[m].t0 <= c) lo = m; else hi = m - 1; } return segs[lo]; };
  function beta(c) {
    c = clamp(c, 0, end);
    const s = find(c), k = clamp((c - s.t0) / Math.max(1e-6, s.t1 - s.t0), 0, 1);
    if (s.kind === 'dwell') return s.b0 + (s.b1 - s.b0) * k;
    if (!s.m0 && !s.m1) return s.b0 + (s.b1 - s.b0) * smooth5(k);
    const k2 = k * k, k3 = k2 * k;   // cubic Hermite: leaves and arrives at the dwell's own pace
    return (2 * k3 - 3 * k2 + 1) * s.b0 + (k3 - 2 * k2 + k) * s.m0 + (-2 * k3 + 3 * k2) * s.b1 + (k3 - k2) * s.m1;
  }
  function u(b) {
    if (b <= 0) return P[0] + PRE_U * b;
    if (b >= n - 1) return P[n - 1];
    const i = Math.floor(b); return P[i] + (P[i + 1] - P[i]) * (b - i);
  }
  /** The travel that beta is in (null while dwelling). */
  const travelAt = (c) => { const s = find(clamp(c, 0, end)); return s.kind === 'travel' ? s : null; };
  return { segs, A, D, end, beta, u, travelAt, n };
}
