// Nandini's paper railway. The world is Folded Earth (skills-atlas apps/papercraft: three.js and the papercraft kit,
// MIT); the page is her ride, and it rides itself. One clock drives everything: the train glides from piece to piece,
// slows to let you read, passes a run of books or photos without ever stopping, and the camera is a function of the
// same clock, so every move is one continuous, eased shot. A scroll or a swipe scrubs that clock (forward or back),
// the arrows and the line at the top hop along it, and a long hop rises over the map and fast-forwards the train.
// At each stop her own piece stands behind the platform and she says hello; at Nandini Talkies the trailers play on
// the big painted billboard over the door. The light walks from golden hour into the night at her North Star and to
// dusk in town; at the terminus the camera rises to the whole map and the world folds back into it and inks in again.
// Everything written on the line is also in the page as text (the sections), opened as a sheet by "Read as text".
import './style.css';
import { makeTimeline, smooth5, smoothR } from './ride.js';
import { RideSound } from './ride-sound.js';

const Q = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = Math.min(innerWidth, innerHeight) < 700 || matchMedia('(pointer: coarse)').matches;
// a phone with little memory or few cores (most budget Android phones) builds a lighter world: coarser prints, smaller
// shadows, fewer pixels per frame; it looks much the same on its screen and starts in about two thirds of the time
const weak = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
const quality = Q.get('q') || (small ? (weak ? 'lite' : 'low') : 'high');
const stage = document.getElementById('stage');
const status = document.getElementById('status');
document.getElementById('film')?.remove();   // her ride starts standing at her own station: the still is that moment
document.documentElement.classList.add('world');

// ---- the story: chapters (the line's stops) and their beats --------------------------------------------------------
const LOOP = 350.5;
const touch = matchMedia('(pointer: coarse)').matches;
const CH = [
  { id: 'top', no: 'Platform 1', hi: 'नंदिनी', en: 'Nandini', mood: 0 },
  { id: 'about', no: 'Stop I', hi: 'परिचय', en: 'About me', mood: 0 },
  { id: 'journey', no: 'Stop II', hi: 'सफ़र', en: 'The route so far', mood: 0.25 },
  { id: 'north-star', no: 'Stop III', hi: 'ध्रुव तारा', en: 'My North Star', mood: 2 },
  { id: 'books', no: 'Stop IV', hi: 'पुस्तकें', en: 'Bookstall', mood: 0 },
  { id: 'walks', no: 'Stop V', hi: 'प्रकृति', en: 'Nature walks', mood: 0.72 },
  { id: 'stage-sec', no: 'Stop VI', hi: 'मंच', en: 'On stage', mood: 0.7 },
  { id: 'watch', no: 'Stop VII', hi: 'सिनेमा', en: 'Nandini Talkies', mood: 1.35 },
  { id: 'contact', no: 'Terminus', hi: 'नंदिनी', en: 'Back where we started', mood: 0.45 },
];
const capsOf = (sel) => [...document.querySelectorAll(`${sel} [data-cap]`)].map((b) => b.dataset.cap);
const SHORT = { 'Dear Stranger, I Know How You Feel': 'Dear Stranger', 'गबन Gaban': 'Gaban', 'गोदान Godaan': 'Godaan' };
const HOBBIES = [
  ['Cooking', 'Off the clock, I’m at the stove. Ask me for my dal.'],
  ['Music', 'Headphones on, the world on mute.'],
  ['K-dramas', 'Always one episode from the end.'],
  ['Movies', 'Front row, popcorn, no phone.'],
  ['Nature walks', 'Out on a trail with my camera.'],
  ['Yoga', 'And on the mat at sunrise.'],
];
// what she says when the train pulls in (or when you tap her), and her answer when you pick your own hobby
const SAY = {
  hoarding: ['Namaste! Hop on, I’ll show you around.', 'Hi! 👋 Tap me anywhere on the line.'],
  hobby: [['Something’s simmering. Stay for dinner?', 'Taste? It needs more jeera.'], ['Headphones on, world off.', '♪ ♫ (she can’t hear you)'], ['Just one more episode…', 'Okay, maybe two.'], ['Shh, it’s starting!', 'Popcorn? Take a handful.'], ['Look, a butterfly!', 'Hold still, I’m taking a picture.'], ['Breathe in… and out.', 'Namaste. 🙏']],
  school: ['Bye! See you after the bell.', 'Homework done. Mostly.'],
  college: ['Graduated! On to the next station.', 'Geography: reading the world, one map at a time.'],
  upsc: ['One more chapter, then sleep. Maybe.', 'Polity, then the newspaper, then chai.'],
  stage: ['Ahem… is this mic on?', 'Good morning, everyone!'],
  cinema: ['Popcorn’s ready. Pick a film!', 'I’m in the queue. Join me?'],
};
const YOURS = [['🍳', 'Cooking', 'A fellow cook! Tell me your best recipe.', 0], ['🎧', 'Music', 'Send me your playlist!', 1], ['📺', 'K-dramas', 'Which one made you cry the most?', 2], ['🍿', 'Movies', 'Popcorn’s on me next time.', 3], ['🌿', 'Walks', 'Let’s take the long way round.', 4], ['🧘', 'Yoga', 'Same time tomorrow, at sunrise?', 5]];
const BOOK_INFO = [
  'The Japanese idea of a reason to get up in the morning.',
  'Seven steps to get clear on what you want, and go after it.',
  'Red, yellow, green, blue: four ways people behave, and how to talk to each.',
  'Short, gentle letters for the days you feel alone or stuck.',
  'A shepherd boy follows a dream of treasure to the pyramids.',
  'A necklace, a lie, a debt that pulls a young man under. Premchand, 1931.',
  'Hori, a poor farmer, longs all his life to own a cow. Premchand, 1936.',
  'Dr Kalam’s own story: from a boy in Rameswaram to the Missile Man.',
  'Elizabeth Bennet, Mr Darcy, and how wrong first impressions can be.',
  'Small, practical ways to quiet a racing mind.',
];
// the films: a trailer each (every one checked to play when embedded: a blocked embed shows "Video unavailable") and a line
const FILM_INFO = [
  { yt: 'xvszmNXdM4w', at: 20, zoom: 1.84, line: 'Three engineering students and one rule: chase excellence, not success. All izz well.' },
  { yt: '0oDz-fD8hRI', at: 3, line: 'An army captain and a surgeon fall in love in a country at war.' },
  { yt: 'ERGkaV8p4k4', at: 5, line: 'Radha raises her sons alone through flood and debt. Nargis, in the Oscar-nominated classic.', unofficial: true },
  { yt: 'f_bKjZeJBBI', at: 6, line: 'Christopher Nolan’s epic of Odysseus’ ten-year voyage home.' },
  { yt: 'QpvEWVVnICE', at: 12, line: 'Anand Kumar teaches thirty poor students, for free, to crack the IIT entrance.' },
  { yt: 'KjbtuqENvVE', at: 8, line: 'He failed Class 12, then took on the UPSC, and did not give up.' },
  { yt: '_rY5mZbCHqg', at: 4, line: '1893: a village bets its land tax on one cricket match against the British.', unofficial: true },
  { yt: 'x_7YlGv9u1g', at: 10, line: 'A wrestler trains his daughters into world champions.' },
];
const PHOTO_SHORT = ['A big sunrise', 'Morning rose', "By the water's edge", 'Rose at dusk', 'In full bloom', 'Fresh from the garden'];
const BEATS = [
  { ch: 0, s: 58, kind: 'hoarding', half: 5.5, title: "Namaste, I'm Nandini", line: 'A Geography graduate on her way to the UPSC Civil Services.', tip: touch ? 'Sit back: the train runs itself. Swipe to go faster.' : 'Sit back: the train runs itself. Scroll to go faster.' },
  { ch: 1, s: 68.3, kind: 'home', half: 3.7, title: 'Home: Bokaro Steel City', line: 'Jharkhand. My school years were here, in the steel city.' },
  ...HOBBIES.map(([title, line], i) => ({ ch: 1, s: 75 + i * 3.45, kind: 'hobby', half: 1.75, i, title, line })),
  { ch: 2, s: 99.2, kind: 'school', half: 4.4, title: 'Bokaro Ispat Sr. Sec. School', line: "Class 10 in 2019, Class 12 in 2021 (Humanities, 95.40%). Finalist at the National Children's Science Congress and the Child Rights Congress." },
  { ch: 2, s: 108.7, kind: 'college', half: 4.8, title: 'B.A. Geography (Hons), CGPA 7.31', line: 'Binod Bihari Mahto Koyalanchal University, Dhanbad, the coal capital. Geography taught me to read a place.' },
  { ch: 2, s: 173.4, kind: 'upsc', half: 2.8, mood: 1.6, title: 'Next station: UPSC Civil Services', line: 'Preparing now, one chapter at a time.' },
  { ch: 3, s: 181, kind: 'star', half: 7, title: 'No child in a mine, a kiln or a factory', line: 'My North Star: ending child labour, above all in hazardous work, from inside the civil services.' },
  { ch: 3, s: 191, kind: 'stat', num: '138', cap: 'children in child labour', title: '138 million children', line: 'in child labour worldwide in 2024 (ILO and UNICEF, 2025).' },
  { ch: 3, s: 195.5, kind: 'stat', num: '54', cap: 'of them in hazardous work', title: '54 million of them', line: 'in hazardous work that endangers their health, safety or growth.' },
  { ch: 3, s: 200, kind: 'stat', num: '10.1', cap: 'working children in India', title: '10.1 million in India', line: 'working children aged 5–14 (Census of India, 2011).' },
  ...capsOf('#books').map((c, i) => { const [t, by] = c.split(' · '); const title = t.replace(/^\S+ (?=Ga|Go)/, ''); return { ch: 4, s: 203.5 + i * 3.05, kind: 'book', half: 1.55, i, title, short: SHORT[t] || t, by, line: BOOK_INFO[i] || by, tip: `by ${by}`, link: { href: `https://www.goodreads.com/search?q=${encodeURIComponent(`${title} ${by}`)}`, label: 'Goodreads' } }; }),
  ...capsOf('#walks').map((c, i) => ({ ch: 5, s: 280 + i * 3.6, kind: 'photo', half: 2, i, title: c, short: PHOTO_SHORT[i], line: 'From my nature walks.' })),
  { ch: 6, s: 16 + LOOP, kind: 'stage', half: 6, title: 'I like the hush just before a speech', line: "Hosted our induction and farewell; spoke on Republic Day, Independence Day and Teachers' Day." },
  { ch: 7, s: 31 + LOOP, kind: 'cinema', half: 5.5, title: 'Eight I’d hand you a ticket for', line: 'One K-drama, one Hollywood epic and six from home. Their trailers are on the billboard.' },
  ...capsOf('#watch').map((c, i) => { const [t, ...rest] = c.split(' · '); const f = FILM_INFO[i] || {}; return { ch: 7, s: 31 + LOOP, kind: 'poster', i, title: t, line: f.line || rest.join(' · '), tip: rest.join(' · '), film: f.yt ? f : null }; }),
  { ch: 8, s: 58 + LOOP, kind: 'end', title: 'Write to me?', line: "Want to talk about the UPSC grind, swap a book or argue about the best K-drama? I'll write back." },
];
BEATS.forEach((b, i) => { b.k = BEATS.slice(0, i).filter((q) => q.ch === b.ch).length; b.n = BEATS.filter((q) => q.ch === b.ch).length; });
const LAST = BEATS.length - 1;
const CINEMA = BEATS.findIndex((b) => b.kind === 'cinema');
// where the train stands for a beat: short of a small piece (nothing between it and the camera), alongside a big one
const SMALL = new Set(['book', 'photo', 'stat', 'hobby', 'upsc']), SHORT_OF = new Set(['school', 'college', 'home']);
const stopAt = (b) => (SMALL.has(b.kind) ? b.s - 5.0 : SHORT_OF.has(b.kind) ? b.s - 5.4 : b.kind === 'cinema' || b.kind === 'poster' ? b.s - 7.4 : b.kind === 'stage' ? b.s - 7.4 : b.s + 1.5);
const STILL_T = 3;
const sections = CH.map((c) => document.getElementById(c.id));
const say = (s) => { if (status) status.textContent = s; };
let api = null;
// the page's own pictures (the text read in the sheet) load when the sheet opens, never at start: the ride's boards use
// their own small copies

// ---- the pace: how long each beat holds, from how people actually read a screen --------------------------------------
// A glance takes in the picture (~0.9 s); people skim a caption at ~4-5 words a second and mostly read the title. A run
// of like things (books, photos, hobbies, lanterns) is skimmed faster still and the train never stops in it.
const words = (t) => (t || '').split(/\s+/).filter(Boolean).length;
const SERIES = new Set(['book', 'photo', 'stat', 'hobby']);
const speaks = (b) => b.kind === 'hobby' || !!SAY[b.kind];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function dwellOf(b, i) {
  if (b.kind === 'poster') return 2.3;
  if (b.kind === 'cinema') return 2.0;
  if (b.kind === 'end') return 1;
  const w = words(b.title) + 0.8 * words(b.line) + (speaks(b) ? 1.5 : 0);
  if (i === 0) return 4.0;
  return SERIES.has(b.kind) ? clamp(0.6 + 0.085 * w, 1.25, 2.1) : clamp(0.85 + 0.11 * w, 2.0, 3.6);
}
const P = BEATS.map(stopAt);
// the light: golden by day, dusk at the photos, night under her North Star and its lanterns; between two stops it
// turns with the train (the scene eases it further, so a jump never snaps the sky)
const MOOD = BEATS.map((b) => b.mood ?? CH[b.ch].mood);
const moodOf = (beta) => { if (beta <= 0) return MOOD[0]; const i = Math.min(LAST, Math.floor(beta)), j = Math.min(LAST, i + 1); return MOOD[i] + (MOOD[j] - MOOD[i]) * smooth5(beta - i); };
// a run is passed without stopping; a big piece is stood at, inching
const CREEP = BEATS.map((b) => (SERIES.has(b.kind) ? 0.16 : b.kind === 'poster' ? 0.0 : 0.035));
const DWELL = BEATS.map(dwellOf), TL = makeTimeline({ P, dwell: DWELL, creep: CREEP });
const centre = (i) => TL.A[i] + (CREEP[i] > 0.05 ? DWELL[i] / 2 : 0.05);   // the moment the ride is right at beat i
// when each chapter starts on the clock (for the line at the top)
const CH_T = CH.map((_, k) => TL.A[BEATS.findIndex((b) => b.ch === k)]);

// ---- the strip: where you are, what this is, what you can do here ---------------------------------------------------
const rail = document.querySelector('.rail'), railLinks = [...rail.querySelectorAll('a')];
const railTrain = document.createElement('b'); railTrain.className = 'rail-train'; railTrain.setAttribute('aria-hidden', 'true');
railTrain.innerHTML = '<svg viewBox="0 0 34 22"><path class="t-b" d="M3 6h14v11H3z"/><path class="t-c" d="M17 9h11l3 4v4H17z"/><path class="t-r" d="M5 2h6v4H5z"/><circle class="t-w" cx="8" cy="18" r="3"/><circle class="t-w" cx="22" cy="18" r="3"/><circle class="t-w" cx="29" cy="18" r="2.3"/><path class="t-g" d="M6 8h4v4H6z"/></svg>';
rail.querySelector('ol').appendChild(railTrain);
const hud = document.getElementById('hud'), hudNo = hud.querySelector('.hud-no'), hudName = hud.querySelector('.hud-name'), hudTip = hud.querySelector('.hud-tip'), hudChips = hud.querySelector('.hud-chips');
const hudPlay = hud.querySelector('.hud-play'), hudNextB = hud.querySelector('.hud-nextb'), hudSound = hud.querySelector('.hud-sound');
const bubble = document.getElementById('bubble'), bubbleIn = bubble.querySelector('span');
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let live = false, capKey = '', capFor = -1;
function caption(i, transit) {
  const key = `${i}|${transit ? 1 : 0}`; if (key === capKey) return; capKey = key; capFor = transit ? -1 : i;
  const b = BEATS[i], c = CH[b.ch];
  hud.classList.toggle('transit', !!transit);
  hud.classList.toggle('end', i === LAST && !transit);
  if (transit) {
    hudNo.innerHTML = `<b>Next stop</b><span class="dev" lang="hi">${c.hi}</span><span>${esc(c.en)}</span>`;
    hudName.textContent = b.title; hudTip.textContent = ''; hudChips.hidden = true;
  } else {
    hudNo.innerHTML = `<b>${c.no}</b><span class="dev" lang="hi">${c.hi}</span><span>${esc(c.en)}</span>${b.n > 1 ? `<em>${b.k + 1}/${b.n}</em>` : ''}`;
    hudName.textContent = b.title;
    hudTip.innerHTML = `${esc(b.line || '')}${b.tip ? ` <small>${esc(b.tip)}</small>` : ''}`;
    let chips = '';
    if (i === 0 && !soundOn) chips += '<button class="chip chip-snd" type="button">🔊 Turn on the train sounds</button>';
    if (b.link) chips += `<a class="chip" href="${b.link.href}" target="_blank" rel="noopener">${esc(b.link.label)} ↗</a>`;
    if (b.film) chips += `<button class="chip chip-watch" type="button" data-film="${b.i}">▶ Watch the trailer</button>`;
    if (b.kind === 'hobby' && b.i === 5) chips += `<span class="chip-q">And you?</span>${YOURS.map(([e, n], k) => `<button class="chip chip-you" type="button" data-k="${k}" aria-label="${n}" title="${n}">${e}</button>`).join('')}`;
    if (i === LAST) chips += '<a class="chip chip-main" href="https://github.com/hi-nandini">Write to me ↗</a><button class="chip chip-again" type="button">↺ Ride again</button><a class="chip" href="/plain/">Plain version</a>';
    hudChips.innerHTML = chips; hudChips.hidden = !chips;
  }
  hud.classList.remove('flip'); void hud.offsetWidth; hud.classList.add('flip');
}
function railAt(clock) {
  let k = 0; while (k < CH.length - 1 && clock >= CH_T[k + 1]) k++;
  const frac = k < CH.length - 1 ? clamp((clock - CH_T[k]) / (CH_T[k + 1] - CH_T[k]), 0, 1) : 0, pos = (k + frac) / (CH.length - 1);
  rail.style.setProperty('--prog', pos.toFixed(4));
  railLinks.forEach((a, j) => { a.classList.toggle('on', j === k); a.classList.toggle('past', j < k || (j === k && frac > 0)); if (j === k) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
}

// ---- the ride: one clock, played, scrubbed or sought -----------------------------------------------------------------
const R = { clock: 0, pending: 0, seek: null, air: 0, beta: -1, u: P[0] - 12, holdUntil: 0, lastInput: 0, mapping: false };
let playing = !reduced && Q.get('auto') !== '0';
let nextRaise = 0, endT = 0, revealed = false, lastCh = -1, lastTravel = null;
const blocked = () => sheet.open || viewer.open || document.hidden || !live;
// the boards past the first stops are painted after the ride starts, one at a time in the browser's idle moments,
// nearest the train (or a jump's goal) first; each is certainly done before it is raised (driver: printThrough)
// (a board whose picture is still downloading waits for it; the picture's arrival wakes the queue)
let printT = 0;
function printSoon(wait = 0) {
  if (!api?.pendingPrints || printT) return;
  printT = 1; const run = () => { printT = 0; printOne(); };
  if (wait) printT = setTimeout(run, wait); else if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 300 }); else setTimeout(run, 80);
}
function printOne() {
  if (!api) return;
  const before = api.pendingPrints, left = api.printNext(R.seek ? beatAt(TL.beta(R.seek.to)) : Math.round(R.beta) + 1, boardReady);
  printSoon(left === before ? 600 : 0);
}
// a stop's pictures: a book's cover, a photo, the cinema's eight posters (null: a board with none still to come)
function boardArt(bi) {
  const b = BEATS[bi], A = artNow; if (!b || !A) return null;
  if (b.kind === 'book') return [A.covers[b.i]];
  if (b.kind === 'photo') return [A.photos[b.i]];
  if (b.kind === 'cinema') return A.posters;
  return null;
}
const boardReady = (bi) => (boardArt(bi) || []).every(artReady);
function wantArt(bi) { for (const im of boardArt(bi) || []) im?.go?.().then(() => printSoon()); }
function seek(to, { instant = false } = {}) {
  to = clamp(to, 0, TL.end);
  const d = Math.abs(to - R.clock);
  { const at = beatAt(TL.beta(to)); for (let k = at - 1; k <= at + 1; k++) wantArt(k); api?.printAround(at, boardReady); }   // a jump paints where it lands first
  if (instant || reduced || d < 0.05) { R.clock = to; R.seek = null; R.pending = 0; if (api && (instant || reduced)) api.cam.snap(); return; }
  // a hop: quick for a neighbour, longer (and up over the map, fast-forwarding the train) for a far one
  R.seek = { from: R.clock, to, k: 0, dur: clamp(0.7 + 0.028 * d, 0.7, 2.6), air: smoothR(14, 40, d) };
  R.pending = 0;
}
const beatAt = (b) => clamp(Math.round(b), 0, LAST);
const go = (i) => { i = clamp(i, 0, LAST); if (i === 0 && R.clock > TL.A[LAST] - 0.5) revealed = false; seek(playing ? TL.A[i] + (i === 0 ? 0.6 : 0.05) : centre(i)); R.lastInput = performance.now(); };
const nextBeat = () => go(Math.floor(R.beta + 0.55) + 1);
const prevBeat = () => go(Math.ceil(R.beta - 0.55) - 1);

// the camera's blend for a beta: framing i -> framing i+1; across a long gap it rides beside the train in between
function spec(beta, u) {
  const F = api.focus;
  if (beta <= 0) return { A: F[0], B: F[0], f: 0, w: 0, s: u, air: R.air };
  const i = Math.min(Math.floor(beta), LAST), f = beta - i, j = Math.min(LAST, i + 1);
  const far = smoothR(11, 22, Math.abs(P[j] - P[i]));
  // across a long gap the move fits inside the travel (the dwells at both ends hold their own framing)
  const ft = clamp((beta - i - CREEP[i]) / Math.max(0.05, 1 - CREEP[i] - CREEP[j]), 0, 1), fe = f + (ft - f) * far;
  const w = far * smoothR(0, 0.3, fe) * (1 - smoothR(0.7, 1, fe));
  const g = fe + (smoothR(0.28, 0.72, fe) - fe) * far;
  return { A: F[i], B: F[j], f: g, w, s: u, air: R.air, T: R.seek ? 0.28 : 0.2 };
}
// every step of the world: the clock moves, the train and the camera follow it
function driver(t, dt) {
  if (!live) return;
  const now = performance.now();
  if (R.seek) {
    const S = R.seek; S.k = Math.min(1, S.k + dt / S.dur);
    R.clock = S.from + (S.to - S.from) * smooth5(S.k);
    R.air = S.air * Math.sin(Math.PI * S.k) ** 1.4;
    if (S.k >= 1) { R.seek = null; R.air = 0; }
  } else {
    R.air = 0;
    if (playing && !blocked() && now > R.holdUntil && R.clock < TL.end) R.clock += dt;
    if (R.pending) { const d = R.pending * (1 - Math.exp(-dt * 7)); R.clock += d; R.pending -= d; if (Math.abs(R.pending) < 1e-3) R.pending = 0; }
    // paused and left between two stops: settle on the nearer one
    if (!playing && !R.pending && now - R.lastInput > 700) { const r = beatAt(R.beta); if (Math.abs(R.clock - centre(r)) > 0.08 && Math.abs(R.beta - r) > 0.05 && R.beta > 0) seek(centre(r)); }
  }
  if (R.clock >= TL.A[0]) R.floor = TL.A[0];   // once she has pulled in, a scroll back stops at the first platform
  R.clock = clamp(R.clock, R.floor || 0, TL.end);
  const beta = TL.beta(R.clock), u = TL.u(beta), du = u - R.u;
  R.beta = beta; R.u = u; api.train.s = u;
  if (!R.mapping) api.cam.ride(spec(beta, u));
  api.quiet = Math.abs(beta - Math.round(beta)) < 0.42 && !R.air;
  if (!R.mapping) api.setMood(moodOf(beta));
  sound?.update(du, api.train.speed);
  // the pieces rise as the train comes up to them (a hop raises everything it passes)
  while (nextRaise <= LAST && (beta > nextRaise - 0.7 || P[nextRaise] - u < 13)) {
    const b = BEATS[nextRaise];
    if (b.kind !== 'poster' && b.kind !== 'end') { wantArt(nextRaise); api.printThrough(nextRaise, boardReady); api.raiseSet(nextRaise); if (!R.seek) sound?.flap(0.7); }
    nextRaise++;
  }
}

// ---- every frame: the strip, her bubble, the billboard ----------------------------------------------------------------
let sayFor = -1, sayT = 0, wasMoving = false;
function tick() {
  requestAnimationFrame(tick);
  if (!api || !live) return;
  const b = R.beta, r = beatAt(b), off = Math.abs(b - r), tr = TL.travelAt(R.clock);
  // the caption: the beat you are at; on a long run between two, the next stop
  const longTravel = tr && tr.t1 - tr.t0 > 2.2 && off > 0.22 && !R.seek;
  const hopTo = R.seek && R.seek.air > 0.05 ? beatAt(TL.beta(R.seek.to)) : -1;   // a long hop: name where it lands, not every stop it flies over
  if (b < -0.25) caption(0, false); else if (hopTo >= 0) caption(hopTo, Math.abs(b - hopTo) > 0.3); else caption(longTravel ? Math.min(LAST, tr.i + 1) : r, longTravel);
  railAt(R.clock);
  // a chapter's first beat: a chime; a long run starts with the whistle and ends with a sigh of steam
  if (!longTravel && off < 0.3 && BEATS[r].ch !== lastCh) { if (lastCh >= 0 && !R.seek) sound?.chime(); lastCh = BEATS[r].ch; }
  if (tr !== lastTravel) {
    if (tr && !R.seek && tr.i >= 0 && (tr.t1 - tr.t0 > 2.2 || tr.i === 0)) sound?.whistle(tr.i === 0 ? 'long' : 'double');
    else if (!tr && lastTravel && lastTravel.t1 - lastTravel.t0 > 1.8 && !R.seek) sound?.brake(0.8);
    if (!tr && lastTravel?.b0 < 0 && !R.seek) sound?.brake(0.6);
    lastTravel = tr;
  }
  // she speaks once the camera has settled on her
  if (off < 0.2 && !R.seek && lines(r)) { if (sayFor !== r) { sayFor = r; clearTimeout(sayT); sayT = setTimeout(() => { if (sayFor === r && Math.abs(R.beta - r) < 0.3) { sayAt(r, lines(r)[0], 2600 + 30 * words(lines(r)[0]) * 10); hop(r, 0.5); } }, 380); } }
  else if (off > 0.4 && sayFor >= 0) { sayFor = -1; hush(); }
  hopStep(); placeBubble(); cinemaStep(r, off);
  // the terminus: rise to the whole map, then fold it all back and ink it in again
  const atEnd = b > LAST - 0.02;
  if (atEnd && !endT && !R.mapping) endT = setTimeout(() => { R.mapping = true; api.cam.go('map'); if (!revealed && !reduced) { revealed = true; setTimeout(() => { if (R.mapping) api.reveal(); }, 2600); } }, 1100);
  if (!atEnd) { clearTimeout(endT); endT = 0; R.mapping = false; }
  const moving = !!tr; if (moving !== wasMoving) { hud.classList.toggle('riding', moving && longTravel); wasMoving = moving; }
  hudPlay.classList.toggle('done', R.clock >= TL.end - 0.01);
}
requestAnimationFrame(tick);
function setPlay(on) {
  playing = on; hud.classList.toggle('paused', !on);
  hudPlay.innerHTML = on ? '<i>❚❚</i>' : '<i>▶</i>'; hudPlay.setAttribute('aria-label', on ? 'Pause the ride' : 'Play the ride');
  if (on && R.clock >= TL.end - 0.01) { revealed = false; go(0); }
}

// ---- input: scroll, swipe, keys -----------------------------------------------------------------------------------------
// A scroll or a swipe moves the clock (the ride's own seconds): a flick fast-forwards, a pull back rewinds. The page
// itself never scrolls; the text sheet and the viewer keep their own scrolling.
const inDialog = (e) => !!e.target.closest?.('dialog');
const WHEEL_S = 0.0062, TOUCH_S = 0.024;
addEventListener('wheel', (e) => {
  if (inDialog(e) || !live) return;
  e.preventDefault();
  let d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (e.deltaMode === 1) d *= 32; else if (e.deltaMode === 2) d *= innerHeight;
  if (R.seek) { R.clock = clamp(R.clock, 0, TL.end); R.seek = null; R.air = 0; }
  R.pending = clamp(R.pending + clamp(d, -240, 240) * WHEEL_S, -14, 14); R.lastInput = performance.now();
}, { passive: false });
let tp = null;
addEventListener('touchstart', (e) => { if (inDialog(e) || e.touches.length !== 1) { tp = null; return; } const q = e.touches[0]; tp = { x: q.clientX, y: q.clientY, t: performance.now(), v: 0, moved: 0 }; }, { passive: true });
addEventListener('touchmove', (e) => {
  if (!tp || inDialog(e) || !live) return;
  const q = e.touches[0], dx = tp.x - q.clientX, dy = tp.y - q.clientY, now = performance.now();
  const d = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
  tp.moved += Math.abs(d); if (tp.moved < 6) return;
  e.preventDefault();
  if (R.seek) { R.seek = null; R.air = 0; }
  R.pending += d * TOUCH_S; tp.v = tp.v * 0.6 + 0.4 * (d / Math.max(8, now - tp.t)) * 1000;
  tp.x = q.clientX; tp.y = q.clientY; tp.t = now; R.lastInput = now;
}, { passive: false });
addEventListener('touchend', () => { if (tp && tp.moved > 6) { R.pending = clamp(R.pending + clamp(tp.v, -4000, 4000) * TOUCH_S * 0.22, -16, 16); R.lastInput = performance.now(); } tp = null; }, { passive: true });
addEventListener('keydown', (e) => {
  if (sheet.open || viewer.open) return;
  if (['ArrowDown', 'PageDown', ' ', 'ArrowRight'].includes(e.key)) { e.preventDefault(); nextBeat(); }
  if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); prevBeat(); }
  if (e.key === 'p' || e.key === 'P' || e.key === 'k') setPlay(!playing);
  if (e.key === 'Home') go(0); if (e.key === 'End') go(LAST);
});
hudPlay.addEventListener('click', () => setPlay(!playing));
hudNextB.addEventListener('click', () => (R.clock >= TL.end - 0.01 ? (revealed = false, go(0)) : nextBeat()));
railLinks.forEach((a, j) => a.addEventListener('click', (e) => { e.preventDefault(); go(BEATS.findIndex((b) => b.ch === j)); }));

// ---- she talks back: a speech bubble beside her head, never over her face; tap her and she hops and says more --------
let sayIdx = 0, bubbleFor = -1, bubbleT = 0, bubbleSide = '';
const lines = (i) => { const b = BEATS[i]; if (!b || !api?.heads?.[i]) return null; return b.kind === 'hobby' ? SAY.hobby[b.i] : SAY[b.kind] || null; };
function sayAt(i, text, ms = 3200) {
  if (!api || !api.heads[i]) return;
  bubbleIn.textContent = text; bubbleFor = i; bubbleSide = ''; bubble.classList.remove('narrow');
  bubble.classList.remove('on'); void bubble.offsetWidth; bubble.classList.add('on');
  clearTimeout(bubbleT); bubbleT = setTimeout(hush, ms);
  placeBubble();
}
function hush() { bubble.classList.remove('on'); clearTimeout(bubbleT); bubbleFor = -1; }
const _p = () => new api.THREE.Vector3();
let _hc, _ht, _kp;
function placeBubble() {
  if (bubbleFor < 0) return;
  const h = api.heads[bubbleFor], g = api.sets[bubbleFor]?.[0]?.group, lift = g ? g.position.y - (g.userData.y0 ?? g.position.y) : 0, cam = api.H.camera;
  _hc ??= _p(); _ht ??= _p(); _kp ??= _p();
  let c, top;
  if (h.card) { h.card.updateWorldMatrix(true, false); c = h.card.localToWorld(_hc.set(h.lx, h.cy, 0.05)).project(cam); top = h.card.localToWorld(_ht.set(h.lx, h.cy + h.r, 0.05)).project(cam); }
  else { c = _hc.set(h.x, (h.cy ?? h.y - 0.75) + lift, h.z).project(cam); top = _ht.set(h.x, (h.cy ?? h.y - 0.75) + (h.r ?? 0.6) + lift, h.z).project(cam); }
  if (c.z > 1 || Math.abs(c.x) > 1.15 || Math.abs(c.y) > 1.15) { bubble.style.opacity = '0'; return; }
  bubble.style.opacity = '';
  const W = innerWidth, H = innerHeight, cx = (c.x + 1) / 2 * W, cy = (1 - c.y) / 2 * H, rad = Math.max(10, Math.abs((1 - top.y) / 2 * H - cy));
  const bw = bubble.offsetWidth, bh = bubble.offsetHeight;
  const rr = rail.getBoundingClientRect(), topSafe = rr.width > rr.height ? rr.bottom + 8 : 10, botSafe = Math.min(H - 8, hud.getBoundingClientRect().top - 8);   // the line runs along the top on a phone, down the side on a desktop
  // places beside the head (upper right/left, level with her face, above), scored by how much of the piece's own
  // lettering they would cover (its keep-clear boxes, projected); the last choice stays unless another is clearly better
  const C = {
    r: { x: cx + rad * 0.72, y: cy - rad * 0.62 - bh, s: 'r' },
    l: { x: cx - rad * 0.72 - bw, y: cy - rad * 0.62 - bh, s: 'l' },
    t: { x: cx - bw / 2, y: cy - rad * 1.32 - bh - 8, s: 't' },
    r2: { x: cx + rad * 1.05, y: cy + rad * 0.15 - bh, s: 'r' },
    l2: { x: cx - rad * 1.05 - bw, y: cy + rad * 0.15 - bh, s: 'l' },
    tl: { x: cx - bw + 22, y: cy - rad * 1.32 - bh - 8, s: 't' },
    tr: { x: cx - 22, y: cy - rad * 1.32 - bh - 8, s: 't' },
    b: { x: cx - bw / 2, y: cy + rad * 1.05 + 10, s: 'b' },
  };
  const keep = (h.keep && h.card ? h.keep : []).map(([x0, y0, x1, y1]) => {
    let a = Infinity, b = Infinity, A = -Infinity, B = -Infinity;
    for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) { const v = h.card.localToWorld(_kp.set(x, y, 0.05)).project(cam); const sx = (v.x + 1) / 2 * W, sy = (1 - v.y) / 2 * H; a = Math.min(a, sx); A = Math.max(A, sx); b = Math.min(b, sy); B = Math.max(B, sy); }
    return [a, b, A, B];
  });
  const fits = (q) => (q.s === 't' || q.s === 'b' || (q.x >= 8 && q.x + bw <= W - 8)) && q.y >= topSafe && q.y + bh <= botSafe;
  for (const q of Object.values(C)) if (q.s === 't' || q.s === 'b') q.x = clamp(q.x, 8, W - bw - 8);   // above or below may slide sideways
  const order = h.narrow ? ['l', 't', 'r', 'tl', 'tr', 'l2', 'r2', 'b'] : ['r', 'l', 't', 'tr', 'tl', 'r2', 'l2', 'b'];
  const over = (q) => { let o = 0; for (const [a, b, A, B] of keep) o += Math.max(0, Math.min(A, q.x + bw) - Math.max(a, q.x)) * Math.max(0, Math.min(B, q.y + bh) - Math.max(b, q.y)); return o / (bw * bh); };
  const cost = (k) => (fits(C[k]) ? over(C[k]) + order.indexOf(k) * 0.03 : Infinity);
  let best = order.reduce((m, k) => (cost(k) < cost(m) ? k : m), order[0]);
  if (!isFinite(cost(best))) best = 't';
  const side = bubbleSide && C[bubbleSide] && cost(bubbleSide) <= cost(best) + 0.1 ? bubbleSide : best;
  bubbleSide = side;
  // still over her lettering: try the bubble narrower (two short lines) and place again
  if (over(C[side]) > 0.03 && !bubble.classList.contains('narrow')) { bubble.classList.add('narrow'); bubbleSide = ''; return placeBubble(); }
  const q = C[side], x = clamp(q.x, 8, W - bw - 8), y = clamp(q.y, topSafe, Math.max(topSafe, botSafe - bh));
  bubble.style.transform = `translate(${x}px, ${y}px)`;
  const ts = q.s; bubble.dataset.side = ts;
  const tailX = ts === 'r' ? 14 : ts === 'l' ? bw - 14 : clamp(cx - x, 16, bw - 16);
  bubble.style.setProperty('--tail', `${tailX}px`);
}
const hops = new Map();
function hop(i, amt = 1) { const g = api?.sets[i]?.[0]?.group; if (!g) return; g.userData.y0 ??= g.position.y; hops.set(i, { t0: performance.now(), amt }); sound?.flap(0.35 * amt); }
function hopStep() {
  const now = performance.now();
  for (const [i, { t0, amt }] of hops) {
    const g = api.sets[i][0].group, k = (now - t0) / 560;
    if (k >= 1) { g.position.y = g.userData.y0; g.scale.set(1, 1, 1); hops.delete(i); continue; }
    const up = Math.sin(Math.min(1, k / 0.8) * Math.PI) * 0.5 * amt, land = k > 0.8 ? Math.sin((k - 0.8) / 0.2 * Math.PI) * 0.06 * amt : 0;
    g.position.y = g.userData.y0 + up; g.scale.set(1 + land * 0.6, 1 - land, 1);
  }
}
function cheer(i) {
  const L = lines(i); if (!L) return;
  sayIdx = (sayIdx + 1) % L.length; hop(i); sayAt(i, L[sayIdx]); sound?.sparkle();
  R.holdUntil = performance.now() + 2600;   // you're playing with her: the ride waits a moment
}

// ---- sound: the train, the score and the paper, off until asked for ------------------------------------------------
let sound = null, soundOn = false;
function setSound(on) {
  if (!sound) sound = new RideSound();
  sound.unlock(); soundOn = on; sound.setOn(on);
  hudSound.classList.toggle('on', on); hudSound.setAttribute('aria-pressed', String(on)); hudSound.setAttribute('aria-label', on ? 'Turn the sound off' : 'Turn the sound on');
  hudSound.innerHTML = on ? '<i>🔊</i>' : '<i>🔈</i>';
  if (on) { setTimeout(() => sound.whistle('toot'), 150); }
  hudChips.querySelector('.chip-snd')?.remove();
  try { localStorage.setItem('nandini-sound', on ? '1' : '0'); } catch { /* private mode */ }
}
hudSound.addEventListener('click', () => setSound(!soundOn));
hudChips.addEventListener('click', (e) => {
  if (e.target.closest('.chip-snd')) { setSound(true); return; }
  const w = e.target.closest('.chip-watch'); if (w) { openFilm(+w.dataset.film); return; }
  if (e.target.closest('.chip-again')) { revealed = false; go(0); setPlay(true); return; }
  const you = e.target.closest('.chip-you');
  if (you) {
    const [, , reply, k] = YOURS[+you.dataset.k], hi = BEATS.findIndex((b) => b.kind === 'hobby' && b.i === 5);
    hop(BEATS.findIndex((b) => b.kind === 'hobby' && b.i === k), 1);
    sayAt(hi, reply, 4200); hop(hi, 0.6); sound?.sparkle();
    hudChips.querySelectorAll('.chip-you').forEach((c) => c.classList.toggle('picked', c === you));
    R.holdUntil = performance.now() + 3600;
  }
});

// ---- Nandini Talkies: the trailers play on the painted billboard over the door -------------------------------------
// Each poster beat lights its poster in the row (a gold frame that slides along it) and plays its trailer, muted, on
// the billboard: two players take turns, the next one primed while this one plays, and a trailer only shows once it is
// really playing (a blocked one never covers the painting). The billboard is mapped onto the card with a perspective
// transform from its four corners, so it sits on the paper exactly as the camera moves.
const bb = document.getElementById('bb'), bbIn = bb.querySelector('.bb-in'), bbPost = bb.querySelector('.bb-post'), hl = document.getElementById('hl');
const BBW = 800, BBH = 450;
const players = [0, 1].map((k) => ({ el: bb.querySelector(`.bb-v[data-k="${k}"]`), fr: null, film: -1, state: 'none', since: 0 }));
let bbFilm = -1, hlFrom = null, hlTo = null, hlT = 0;
// a player for a film: the one already loading or playing it, or the one not needed now. Each film gets a fresh
// iframe (switching films inside a running player makes YouTube flash its pause sign over the picture). The next film
// starts, hidden, while this one shows; state is read only from reports naming this film, so news of an old one never
// counts.
const ytUrl = (f) => `https://www.youtube-nocookie.com/embed/${f.yt}?autoplay=1&mute=1&playsinline=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&cc_load_policy=0&enablejsapi=1&start=${f.at || 0}&origin=${encodeURIComponent(location.origin)}`;
function ensure(film, fresh = false) {
  if (film < 0 || film >= FILM_INFO.length) return null;
  let p = players.find((q) => q.film === film);
  if (p && !fresh) return p;
  p ||= players.find((q) => q.film !== bbFilm) || players[0];
  const f = FILM_INFO[film], now = performance.now();
  Object.assign(p, { film, state: 'loading', since: 0, asked: now, nudged: now }); p.el.classList.remove('on');
  p.el.replaceChildren();
  const fr = document.createElement('iframe');
  fr.src = ytUrl(f); fr.allow = 'autoplay; encrypted-media'; fr.tabIndex = -1;
  fr.title = `${BEATS.find((b) => b.kind === 'poster' && b.i === film)?.title || 'Film'}: trailer`;
  if (f.zoom) fr.style.width = fr.style.height = `${f.zoom * 100}%`;
  fr.addEventListener('load', () => { ytSend(fr, { event: 'listening', id: p.el.dataset.k, channel: 'widget' }); ytCmd(fr, 'addEventListener', ['onStateChange']); ytCmd(fr, 'addEventListener', ['onError']); });
  p.fr = fr; p.el.append(fr);
  return p;
}
const ytSend = (fr, o) => fr?.contentWindow?.postMessage(JSON.stringify(o), '*');
const ytCmd = (fr, func, args = []) => ytSend(fr, { event: 'command', func, args });
addEventListener('message', (e) => {
  if (!/youtube/.test(e.origin)) return;
  const p = players.find((q) => q.fr && q.fr.contentWindow === e.source); if (!p || p.film < 0) return;
  let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }
  if (d.event === 'onError') { p.state = 'failed'; p.el.classList.remove('on'); return; }
  if (d.event !== 'infoDelivery' || d.info?.playerState === undefined) return;
  const vid = d.info.videoData?.video_id; if (vid && vid !== FILM_INFO[p.film].yt) return;
  const st = d.info.playerState;
  if (st === 1 && p.state !== 'playing') { p.state = 'playing'; p.since = performance.now(); }
  else if ((st === 2 || st === 5 || st === -1) && p.state === 'playing') p.state = 'loading';
});
function stopPlayers() { for (const p of players) { p.el.replaceChildren(); p.el.classList.remove('on'); p.fr = null; p.film = -1; p.state = 'none'; } }
function showFilm(film) {
  if (film === bbFilm) return;
  bbFilm = film;
  bbPost.style.setProperty('--img', film >= 0 ? `url("${fulls('#watch')[film]?.dataset.full}")` : 'none');
  bbPost.classList.remove('swap'); void bbPost.offsetWidth; bbPost.classList.add('swap');
  if (film < 0) return;
  ensure(film); ensure(film + 1);
}
// each frame: a trailer shows once it has really been playing a moment (past the player's own start-up chrome)
// YouTube's phone player keeps its pause sign up for the first ~3 s of autoplay; a touch screen waits it out
const SHOW_AFTER = matchMedia('(pointer: coarse)').matches ? 4200 : 1500;
function liveStep() {
  const now = performance.now();
  for (const p of players) {
    p.el.classList.toggle('on', p.film === bbFilm && p.state === 'playing' && now - p.since > SHOW_AFTER);
    if (p.film < 0 || p.state === 'playing' || p.state === 'failed' || !p.fr) continue;
    // a film that should be running but is not (a browser that holds back hidden video, a slow start): ask it to play;
    // the one on the billboard that still has not started after 9 s gets a fresh player, once
    if (now - p.nudged > 1500) { p.nudged = now; ytCmd(p.fr, 'mute'); ytCmd(p.fr, 'playVideo'); }
    if (p.film === bbFilm && now - p.asked > 9000 && p.retried !== p.film) { p.retried = p.film; ensure(p.film, true); }
  }
}
function quad(card, pts) {   // card-local corners -> screen points; null if any is behind the camera
  const cam = api.H.camera, V = api.THREE.Vector3, out = [];
  for (const [x, y] of pts) { const p = card.localToWorld(new V(x, y, 0.06)).project(cam); if (p.z > 1) return null; out.push([(p.x + 1) / 2 * innerWidth, (1 - p.y) / 2 * innerHeight]); }
  return out;
}
function homography(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {   // the CSS matrix3d taking a w x h box onto the quad tl, tr, br, bl
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let a, b, c, d, e, f, g = 0, k = 0;
  if (Math.abs(dx3) < 1e-9 && Math.abs(dy3) < 1e-9) { a = x1 - x0; b = x3 - x0; c = x0; d = y1 - y0; e = y3 - y0; f = y0; }
  else {
    const det = dx1 * dy2 - dx2 * dy1; g = (dx3 * dy2 - dx2 * dy3) / det; k = (dx1 * dy3 - dx3 * dy1) / det;
    a = x1 - x0 + g * x1; b = x3 - x0 + k * x3; c = x0; d = y1 - y0 + g * y1; e = y3 - y0 + k * y3; f = y0;
  }
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${k / h},0,0,1,0,${c},${f},0,1)`;
}
function cinemaStep(r, off) {
  const sc = api.screens?.find((q) => q), card = sc?.card;
  const isPoster = BEATS[r].kind === 'poster' && off < 0.62 && !R.mapping, here = (isPoster || (r === CINEMA && off < 0.6)) && !R.seek;
  const near = R.beta > CINEMA - 1.3 && R.beta < LAST - 0.4;
  if (near && R.beta < CINEMA + 0.6 && !players.some((p) => p.film === 0) && bbFilm < 0) ensure(0);   // the first trailer starts warming up as the train comes in
  if (!near && players.some((p) => p.fr)) { stopPlayers(); bbFilm = -1; }
  if (!card || !here) { if (bb.classList.contains('on')) { bb.classList.remove('on'); hl.classList.remove('on'); bbFilm = -1; } return; }
  liveStep();
  const B = sc.board, q = quad(card, [[B.x0, B.y1], [B.x1, B.y1], [B.x1, B.y0], [B.x0, B.y0]]);
  if (!q) return;
  bbIn.style.transform = homography(BBW, BBH, q);
  if (isPoster) {
    const film = BEATS[r].i; showFilm(film); bb.classList.add('on');
    // the gold frame slides along the row to this poster
    const sl = api.screens[r].slot, to = [sl.x0 - 0.1, sl.x1 + 0.1, sl.y0 - 0.1, sl.y1 + 0.1];
    if (!hlTo || hlTo.join() !== to.join()) { hlFrom = hlTo && hl.classList.contains('on') ? curHl() : to; hlTo = to; hlT = performance.now(); }
    const [x0, x1, y0, y1] = curHl(), hq = quad(card, [[x0, y1], [x1, y1], [x1, y0], [x0, y0]]);
    if (hq) { hl.style.transform = homography(100, 100, hq); hl.classList.add('on'); }
  } else { bb.classList.remove('on'); hl.classList.remove('on'); }
}
function curHl() { const k = smooth5((performance.now() - hlT) / 450); return hlTo.map((v, j) => hlFrom[j] + (v - hlFrom[j]) * k); }
bb.addEventListener('click', () => { if (bbFilm >= 0) openFilm(bbFilm); });
function openFilm(i) { const b = fulls('#watch')[i]; if (b) show(b.dataset.full, b.querySelector('img')?.alt, b.dataset.cap); }

// ---- the world ---------------------------------------------------------------------------------------------------
async function boot() {
  const t0 = performance.now();
  // the world's code, its pictures and the fonts its boards are lettered in all download at once (started below, as
  // the page script runs); the boards wait for the fonts, but never more than 2.5 s
  const fonts = Promise.race([Promise.all([document.fonts.load('800 100px "Big Shoulders"', 'NANDINI'), document.fonts.load('400 100px "Tiro Devanagari Hindi"', 'नंदिनी'), document.fonts.load('500 100px "Zilla Slab"', 'a'), document.fonts.load('600 100px "Zilla Slab"', 'a')]), new Promise((r) => setTimeout(r, 2500))]).catch(() => {});
  const [{ buildWorld }, art] = await Promise.all([sceneP, artP, fonts]);
  artNow = art;
  const LINES = { ground: 'Printing the ground', pieces: 'Cutting the cards', landmarks: 'Painting the boards', town: 'Folding the town', hills: 'Stacking the hills', fill: 'Planting the orchards', map: 'Inking the margin', life: 'Lighting the stove', light: 'Setting the light' };
  api = await buildWorld({ quality, reduced, art, stations: BEATS, startS: P[0] - 12, onStatus: (k) => { if (!live) hudTip.textContent = `${LINES[k] || 'Printing her world'}…`; } });
  const canvas = api.H.renderer.domElement;
  stage.appendChild(canvas);
  dispatchEvent(new Event('resize'));
  const pc = window.__papercraft;
  pc.restart();
  pc.step(STILL_T, 30);
  api.boardsDown();
  pc.resume();
  R.clock = playing ? 0 : centre(0); R.beta = TL.beta(R.clock); R.u = TL.u(R.beta);   // not playing: she is already at the platform
  api.jumpTrain(R.u); api.cam.ride(spec(R.beta, R.u)); api.cam.snap(); api.jumpMood(moodOf(R.beta));
  api.driver = driver;
  frame(true);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  canvas.classList.add('on');
  say(''); live = true; capKey = ''; fetchLaterArt(); for (const im of laterArt) im.ready.then(() => printSoon()); printSoon();
  document.documentElement.dataset.live = '1';
  wirePicks(canvas);
  window.__folded = { api, buildMs: Math.round(performance.now() - t0) };
  window.__ride = { go, seek, R, TL, setPlay, _p: players, get api() { return api; }, get playing() { return playing; } };
  setPlay(playing);
  // the town, the hills, the orchards and the map's margin grow around the line while she is at the first stops
  setTimeout(() => api.grow().then(() => { window.__folded.grownMs = Math.round(performance.now() - t0); keepPace(); }), 250);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pc.step(0.0001); else pc.resume(); });
}

// a phone that cannot keep up draws fewer pixels: every 3 s, if most frames took longer than 30 ms (under ~33 fps), the
// next lower pixel ratio (2, 1.6, 1.3, 1). Watched only once the world has grown, so building is never taken for slowness.
function keepPace() {
  const H = api.H, steps = [2, 1.6, 1.3, 1];
  if (!H.setPixelRatioCap || Q.has('ss')) return;
  let last = performance.now(), n = 0, slow = 0, t0 = last;
  const loop = (t) => {
    const dt = t - last; last = t;
    if (document.hidden || !playing || dt > 400) { n = slow = 0; t0 = t; } else { n++; if (dt > 30) slow++; }
    if (t - t0 > 3000 && n > 20) {
      if (slow / n > 0.6) { const pr = H.pixelRatio(), next = steps.find((v) => v < pr - 0.05); if (next) H.setPixelRatioCap(next); else return; }
      n = slow = 0; t0 = t;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// the picture's framing: on phones, lift it a little above the strip
let offNow = { x: 0, y: 0 };
const smooth = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
function frame(first) {
  if (!api) return;
  const cam = api.H.camera, W = innerWidth, H = innerHeight;
  const hh = hud.getBoundingClientRect().height, rh = rail.getBoundingClientRect().height;
  const goal = { x: 0, y: W < 700 ? Math.max(H * 0.04, (hh + 12 - rh - 10) / 2) : H * 0.02 };
  const t0 = performance.now(), from = first ? { ...goal } : { ...offNow };
  const stepF = () => {
    const k = reduced ? 1 : smooth((performance.now() - t0) / 900);
    offNow = { x: from.x + (goal.x - from.x) * k, y: from.y + (goal.y - from.y) * k };
    cam.setViewOffset(W, H, offNow.x, offNow.y, W, H); cam.updateProjectionMatrix();
    if (k < 1) requestAnimationFrame(stepF);
  };
  stepF();
}
let fT = 0; new ResizeObserver(() => { clearTimeout(fT); fT = setTimeout(() => frame(false), 120); }).observe(hud);
addEventListener('resize', () => frame(false));

// ---- the text: every stop's ticket, in a sheet --------------------------------------------------------------------
const sheet = document.getElementById('sheet'), sheetIn = sheet.querySelector('.sheet-in');
function openText(id) {
  if (!sheetIn.childElementCount) {
    for (const sec of sections) { const a = sec.querySelector('article').cloneNode(true); a.dataset.for = sec.id; a.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id')); sheetIn.appendChild(a); }
    const foot = document.querySelector('#contact .foot'); if (foot) sheetIn.appendChild(foot.cloneNode(true));
    sheetIn.querySelectorAll('.again').forEach((b) => b.remove());
    sheetIn.querySelectorAll('img[data-src]').forEach((img) => { img.src = img.dataset.src; });
    countUp(sheetIn);
  }
  if (sheet.showModal) sheet.showModal(); else sheet.setAttribute('open', '');
  const a = sheetIn.querySelector(`[data-for="${id}"]`); if (a) sheetIn.scrollTop = a.offsetTop - 12;
}
hud.querySelector('.hud-text').addEventListener('click', () => openText(CH[BEATS[beatAt(R.beta)].ch].id));
sheet.addEventListener('click', (e) => {
  if (e.target === sheet || e.target.closest('.close')) { sheet.close(); return; }
  const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); sheet.close(); go(BEATS.findIndex((b) => `#${CH[b.ch].id}` === a.getAttribute('href'))); }
});

// ---- the viewer: a print bigger, a book's line and link, a film's trailer with sound --------------------------------
const viewer = document.getElementById('viewer');
function extraFor(src) {
  const bi = fulls('#books').findIndex((b) => b.dataset.full === src);
  if (bi >= 0) { const b = BEATS.find((q) => q.kind === 'book' && q.i === bi); return b && { blurb: b.line, link: { ...b.link, label: 'Find it on Goodreads' } }; }
  const fi = fulls('#watch').findIndex((b) => b.dataset.full === src), f = FILM_INFO[fi];
  if (f) return { blurb: f.line, yt: f.yt, at: f.at, link: { href: `https://www.youtube.com/watch?v=${f.yt}`, label: 'Open on YouTube' } };
  return null;
}
function show(src, alt, cap) {
  const img = viewer.querySelector('img'), media = viewer.querySelector('.v-media'), x = extraFor(src);
  img.src = src; img.alt = alt || '';
  viewer.querySelector('.cap').textContent = cap || '';
  viewer.querySelector('.blurb').textContent = x?.blurb || '';
  viewer.querySelector('.v-links').innerHTML = x?.link ? `<a class="chip" href="${x.link.href}" target="_blank" rel="noopener">${x.link.label} ↗</a>` : '';
  media.replaceChildren(); img.hidden = false; viewer.classList.toggle('film', !!x?.yt);
  if (x?.yt) {
    const fr = document.createElement('iframe');
    fr.src = `https://www.youtube-nocookie.com/embed/${x.yt}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;
    fr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; fr.allowFullscreen = true; fr.title = `${cap || 'Film'}: trailer`;
    media.append(fr); img.hidden = true;
    if (soundOn) sound?.music.setMuted(true);
  }
  if (viewer.open) return;
  if (viewer.showModal) viewer.showModal(); else viewer.setAttribute('open', '');
}
const fulls = (sel) => [...document.querySelectorAll(`main ${sel} [data-full]`)];
document.addEventListener('click', (e) => { const b = e.target.closest('[data-full]'); if (b) show(b.dataset.full, b.querySelector('img')?.alt, b.dataset.cap); });
viewer.addEventListener('close', () => {
  viewer.querySelector('.v-media').replaceChildren();
  if (soundOn) sound?.music.setMuted(false);
});
viewer.addEventListener('click', (e) => { if (e.target === viewer || e.target.closest('.close')) viewer.close(); });

// ---- the art the world prints: her portrait, the real covers and posters, her photos (in page order) ----------------
function loadImg(src) {
  return new Promise((res) => { const im = new Image(); im.decoding = 'async'; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
}
// Only her portrait and the seal (the first boards) load before the ride; the covers, photos and posters print later
// (their boards are painted once the ride is live), so they download after it starts, in ride order, and never compete
// with the world's code. Their sizes are known up front: a board is cut to its picture's shape before the picture comes.
const ART_WH = {
  'covers/ikigai': [241, 340], 'covers/manifest': [249, 340], 'covers/surrounded-by-idiots': [224, 340], 'covers/dear-stranger': [221, 340], 'covers/the-alchemist': [225, 340],
  'covers/gaban': [222, 340], 'covers/godaan': [218, 340], 'covers/wings-of-fire': [226, 340], 'covers/pride-and-prejudice': [221, 340], 'covers/art-of-not-overthinking': [203, 340],
  'photos/sunrise': [363, 460], 'photos/rose-sun': [361, 460], 'photos/crab': [362, 460], 'photos/rose-dusk': [460, 427], 'photos/rose-palm': [357, 460], 'photos/rose-leaf': [358, 460],
  'posters/3-idiots': [235, 340], 'posters/descendants-of-the-sun': [238, 340], 'posters/mother-india': [248, 340], 'posters/the-odyssey': [227, 340],
  'posters/super-30': [255, 340], 'posters/12th-fail': [272, 340], 'posters/lagaan': [238, 340], 'posters/dangal': [235, 340],
};
const laterArt = [];
let artNow = null;
function laterImg(src) {
  const wh = ART_WH[src.replace(/^\/assets\/t\/|\.webp$/g, '')];
  if (!wh) return loadImg(src);   // a picture with no known size: wait for it
  const im = new Image(); im.decoding = 'async'; im.ok = false;
  Object.defineProperty(im, 'naturalWidth', { value: wh[0] }); Object.defineProperty(im, 'naturalHeight', { value: wh[1] });
  im.ready = new Promise((res) => { im.onload = () => { im.ok = true; res(); }; im.onerror = () => { im.ok = null; res(); }; });
  im.go = () => { if (!im.getAttribute('src')) im.src = src; return im.ready; };
  laterArt.push(im);
  return im;
}
const artReady = (im) => !im || im.ok !== false;
function fetchLaterArt() {   // one or two at a time, so the next stop's pictures never wait behind the whole set
  let k = 0; const next = () => { const im = laterArt[k++]; if (im) im.go().then(next); };
  next(); next();
}
async function loadArt() {
  // the boards print from texture-sized copies (assets/t: WebP, a third of the bytes); the viewer opens the full ones
  const thumb = (src) => src.replace(/^\/assets\/(.*)\.(jpe?g|png)$/, '/assets/t/$1.webp');
  const srcs = (sel) => fulls(sel).map((b) => thumb(b.dataset.full));
  const [photo, seal, covers, photos, posters] = await Promise.all([
    loadImg('/assets/t/me.webp'), loadImg('/assets/t/logos/bbmku.webp'), Promise.all(srcs('#books').map(laterImg)), Promise.all(srcs('#walks').map(laterImg)), Promise.all(srcs('#watch').map(laterImg)),
  ]);
  return { photo, seal, covers, photos, posters };
}

// ---- the world answers back: point at a piece to see what it is; tap it to open it ------------------------------------
const peek = document.getElementById('peek');
const NAMES = Object.fromEntries(CH.map((s) => [s.id, s.en]));
function describe(pick, local) {
  if (pick.kind === 'full') { const b = fulls(pick.sel)[pick.i]; if (b) return { label: `${b.dataset.cap} · open`, act: () => show(b.dataset.full, b.querySelector('img')?.alt, b.dataset.cap) }; }
  if (pick.kind === 'slots') {
    const sl = local && pick.slots.find((q) => local.x >= q.x0 - 0.1 && local.x <= q.x1 + 0.1 && local.y >= q.y0 - 0.1 && local.y <= q.y1 + 0.1);
    const b = sl && fulls(pick.sel)[sl.i];
    if (b) return { label: `▶ ${b.dataset.cap.split(' · ')[0]}: trailer`, act: () => openFilm(sl.i) };
    const B = pick.board;
    if (B && local && local.x >= B.x0 && local.x <= B.x1 && local.y >= B.y0 && local.y <= B.y1) return { label: '▶ Watch the trailers', act: () => { if (BEATS[beatAt(R.beta)].kind === 'poster') openFilm(BEATS[beatAt(R.beta)].i); else go(CINEMA + 1); } };
    if (pick.her != null && local && local.y < 2.6 && local.x > 4.5) return { label: 'Say hi to her 👋', act: () => cheer(pick.her) };
  }
  if (pick.kind === 'her') return { label: 'Say hi to her 👋', act: () => cheer(pick.i) };
  const id = pick.id || 'top';
  return { label: `${id === 'contact' ? 'Write to her' : NAMES[id]}: read it as text →`, act: () => openText(id) };
}
function wirePicks(canvas) {
  if (!api.picks || !api.picks.length) return;
  const rc = new api.THREE.Raycaster(), ndc = new api.THREE.Vector2();
  const hitAt = (cx, cy) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    rc.setFromCamera(ndc, api.H.camera);
    for (const h of rc.intersectObjects(api.picks, true)) {
      let o = h.object; while (o && !o.userData.pick) o = o.parent;
      if (!o || !o.visible) continue;
      return describe(o.userData.pick, h.object.worldToLocal(h.point.clone()));
    }
    return null;
  };
  let raf = 0, last = null;
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    last = e; if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0; const d = hitAt(last.clientX, last.clientY);
      canvas.classList.toggle('picky', !!d); peek.classList.toggle('on', !!d);
      if (d) { peek.textContent = d.label; peek.style.left = `${Math.min(last.clientX, innerWidth - peek.offsetWidth - 30)}px`; peek.style.top = `${last.clientY}px`; }
    });
  });
  canvas.addEventListener('pointerleave', () => { peek.classList.remove('on'); canvas.classList.remove('picky'); });
  let down = null;
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('click', (e) => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) return;
    const d = hitAt(e.clientX, e.clientY); if (d) { peek.classList.remove('on'); d.act(); }
  });
}

// numbers count up the first time they are shown
function countUp(root) {
  root.querySelectorAll('[data-count]').forEach((b) => {
    const to = parseFloat(b.dataset.count), dec = (b.dataset.count.split('.')[1] || '').length;
    if (reduced) { b.textContent = to.toFixed(dec); return; }
    const t0 = performance.now(), D = 1400;
    const tick = () => { const k = Math.min(1, (performance.now() - t0) / D), e = 1 - (1 - k) ** 3; b.textContent = (to * e).toFixed(dec); if (k < 1) requestAnimationFrame(tick); };
    tick();
  });
}

// build the live world in slices once the page and its still have painted (at once on the first touch or key)
let booted = false;
const start = () => { if (booted) return; booted = true; boot().catch((err) => { console.error(err); say(''); hudTip.textContent = 'The live railway could not start here. Read it as text instead.'; }); };
addEventListener('pointerdown', start, { once: true }); addEventListener('keydown', start, { once: true });
// downloads start now; the building starts once the still has been painted (two frames), not after the page's load
const sceneP = import('./world/scene.js'), artP = loadArt();
if (Q.has('now')) start();
else requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(start, 30)));
