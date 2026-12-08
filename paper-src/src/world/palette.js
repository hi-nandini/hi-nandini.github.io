// Folded Earth palette, derived from the paper-rails reference (measured with measure.py) and the brief, never from
// the skill's example world. Roles: a fresh yellow-green patchwork ground paler and greyer than the cards; one warm
// lead family on the pieces (tomato red, cobalt, cream folk panels); teal water; lilac stone in town; a dark umber ink.
export const C = {
  // ground: patchwork greens (authored a step paler and greyer than they land: the golden key warms them)
  meadow: ['#b2cf72', '#a5c668', '#bdd47e', '#9dbe62', '#afcc6e', '#c4d384', '#a4c066', '#b9d078'],
  wood: ['#8fa452', '#7f9a4b', '#99ad5b', '#86a050', '#a1b462'],
  seam: '#5d6a34',
  wheat: ['#dcba62', '#d6ae55', '#e2c473'], plough: ['#b98d5a', '#a97e4f'],
  pave: ['#c8bcc2', '#bdb2bc', '#d0c6c6', '#c3b6b4'],
  sand: '#e6d6a8', rim: '#efe3c4',
  water: '#2f93a8', waterDeep: '#1f6a8a', waterLight: '#4aaab8', foam: '#f4ecd8',
  ballast: '#9a8467', sleeper: '#6b3f26', rail: '#4a3024',
  map: '#eee7d8', mapInk: '#5b4636',
  // pieces
  ink: '#3a2416', cream: '#f4e7c8', creamB: '#f7eed8',
  red: '#c8402e', redDeep: '#9e2f24', tomato: '#d9533a', orange: '#e0843a', gold: '#e4ac3c', mustard: '#d9a52e',
  cobalt: '#2f4a9a', navy: '#24356e', sky: '#5d8fc8', teal: '#2f8a86', mint: '#7fbfa4',
  purple: '#6d4d8e', lilac: '#a68cc4', pink: '#e48aa0', rose: '#c9566e',
  leaf: '#3f7a3a', leafDark: '#2c5a2e', leafLight: '#6e9e48', olive: '#6f7f36', pine: '#2f5a3c', pineB: '#3c6b44',
  bark: '#6a4028', wood_: '#8a5234', timber: '#a8683a', stone: '#d6c8ae', stoneB: '#bfae92', slate: '#6a6f86',
  window: '#ffc45a', windowOff: '#c99a52',
  barn: '#c63a2c', barnDeep: '#8a2820', straw: '#e2b24c', skin: '#f3d6b4', hill: '#5f8d3e', hillB: '#7a9a46',
  // the map: cream sheet, umber engraving
  mapLine: '#7a604a', mapFaint: '#b8a48c',
};

// Light. 'day' in the harness is the light the world is built with: here golden hour (a low warm key against a cool
// fill, long shadows; lights.json 'golden-hour'). Dusk and night re-light the same prints (lights.json 'dusk',
// 'night'), with this world's own haze: a peach-gold far distance, a lilac dusk, a navy night.
export const LIGHT_GOLDEN = {
  key: '#ffcf98', keyIntensity: 3.7, keyDir: [-0.9, 0.36, 0.4], fill: '#b4bce0', fillIntensity: 0.72, fillDir: [0.35, 0.55, 1.0],
  sky: '#f4e8d0', ground: '#7a6a60', skyIntensity: 0.44, leak: '#8f5034', softness: 0.26, maxPenumbra: 0.9,
  shadowExtent: 46, distance: 150, mapSize: 4096,
};
export const LENS_GOLDEN = {
  exposure: 1.24, tint: [1.0, 1.0, 0.99], saturation: 0.96, contrast: 1.12, greenDesat: 0, shadowLift: 0.035,
  haze: '#f2e2c2', hazeStart: 70, hazeEnd: 180, hazeAmount: 0.1, vignette: 0.07, vignetteColor: '#3a2210',
  focusBand: 0.26, ramp: 0.3, maxBlur: 18, nearGain: 1.6, depthWeight: 0.8, aoTint: '#5a3214', shadowTint: '#3a200c',
};
export const MOODS = {
  dusk: { key: '#ffad8a', ki: 3.0, dir: [-0.88, 0.4, 0.4], fill: '#7466b0', fi: 1.25, sky: '#a898d0', skyG: '#5a4a78', si: 1.0, leak: '#6a4a8a', glow: 1.15, lamp: 6,
    post: { exposure: 1.0, tint: [1.02, 0.97, 1.0], saturation: 1.04, haze: '#a88cc0', hazeStart: 40, hazeEnd: 140, hazeAmount: 0.28, vignette: 0.12, vignetteColor: '#1a1430', shadowTint: '#1e2050', greenDesat: 0.1 } },
  night: { key: '#a8bcff', ki: 0.7, dir: [-0.5, 0.85, 0.35], fill: '#5a6cc0', fi: 0.5, sky: '#24388a', skyG: '#12142a', si: 0.5, leak: '#26368a', wrap: 0.4, glow: 2.4, lamp: 6,
    post: { exposure: 0.78, tint: [0.94, 0.98, 1.06], saturation: 0.9, haze: '#0c1640', hazeStart: 40, hazeEnd: 150, hazeAmount: 0.55, vignette: 0.12, vignetteColor: '#0a0c24', shadowTint: '#141c48', shadowLift: 0.04, greenDesat: 0.1 } },
};
