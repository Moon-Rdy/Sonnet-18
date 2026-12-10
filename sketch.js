// Sonnet 18, shaped reading
// ITEMS: [text, source line (0-13), kind, prototype visual weight]
// kind: core = the poem's own phrase, direct = what the image directly means,
//       public = readings built up by readers and critics, free = loose associations
// Fixed Sonnet 18 study. These readings and weights are curated prototype data.
const POEM = ["Shall I compare thee to a summer's day?", "Thou art more lovely and more temperate:", "Rough winds do shake the darling buds of May,", "And summer's lease hath all too short a date;", "Sometime too hot the eye of heaven shines,", "And often is his gold complexion dimm'd;", "And every fair from fair sometime declines,", "By chance or nature's changing course untrimm'd;", "But thy eternal summer shall not fade,", "Nor lose possession of that fair thou ow'st;", "Nor shall Death brag thou wander'st in his shade,", "When in eternal lines to time thou grow'st:", "So long as men can breathe or eyes can see,", "So long lives this, and this gives life to thee."];
const ITEMS = [
  ["summer's day", 0, "core", 10],
  ["warmth", 0, "direct", 9],
  ["youth", 0, "direct", 8], 
  ["the beloved", 0, "direct", 7],
  ["beauty", 0, "direct", 9],
  ["brightness", 0, "direct", 5],
  ["a perfect day", 0, "direct", 6],
  ["comparison", 0, "direct", 5],
  ["Fair Youth", 0, "public", 8],
  ["rhetorical question", 0, "public", 6],
  ["the poet hesitates", 0, "public", 4],
  ["blazon tradition", 0, "public", 4],
  ["Petrarchan conceit", 0, "public", 5],
  ["most quoted line in English", 0, "public", 5],
  ["sunscreen", 0, "free", 2],
  ["a picnic blanket", 0, "free", 3],
  ["a polaroid", 0, "free", 2],
  ["ice cream melting", 0, "free", 3],
  ["school's out", 0, "free", 2],
  ["lovely, temperate", 1, "core", 10],
  ["gentleness", 1, "direct", 7],
  ["balance", 1, "direct", 6],
  ["moderation", 1, "direct", 6],
  ["calm", 1, "direct", 5],
  ["more than nature", 1, "direct", 5],
  ["beloved surpasses nature", 1, "public", 7],
  ["humoral temperament", 1, "public", 4],
  ["the comparison fails", 1, "public", 6],
  ["Elizabethan ideal of temperance", 1, "public", 4],
  ["room temperature", 1, "free", 2],
  ["a mild voice", 1, "free", 3],
  ["someone who never shouts", 1, "free", 2],
  ["darling buds of May", 2, "core", 10],
  ["fragility", 2, "direct", 9],
  ["wind", 2, "direct", 6],
  ["blossoms", 2, "direct", 7],
  ["spring", 2, "direct", 6],
  ["vulnerability", 2, "direct", 6],
  ["May was still spring then", 2, "public", 5],
  ["Julian calendar", 2, "public", 3],
  ["carpe diem", 2, "public", 5],
  ["transience of beauty", 2, "public", 7],
  ["a storm at a garden wedding", 2, "free", 2],
  ["petals on wet pavement", 2, "free", 3],
  ["cherry blossom season", 2, "free", 3],
  ["summer's lease", 3, "core", 10],
  ["brevity", 3, "direct", 8],
  ["time running out", 3, "direct", 7],
  ["rented time", 3, "direct", 6],
  ["ending", 3, "direct", 6],
  ["legal metaphor of lease", 3, "public", 7],
  ["property and ownership", 3, "public", 5],
  ["life as borrowed", 3, "public", 5],
  ["the law and the sonnets", 3, "public", 3],
  ["a summer sublet", 3, "free", 3],
  ["a library book due back", 3, "free", 2],
  ["a visa expiring", 3, "free", 2],
  ["the last week of vacation", 3, "free", 3],
  ["eye of heaven", 4, "core", 10],
  ["the sun", 4, "direct", 9],
  ["heat", 4, "direct", 7],
  ["excess", 4, "direct", 5],
  ["nature's flaws", 4, "direct", 5],
  ["sun as eye of god", 4, "public", 5],
  ["celestial imagery", 4, "public", 5],
  ["cosmic order", 4, "public", 4],
  ["a heatwave", 4, "free", 3],
  ["squinting", 4, "free", 2],
  ["being watched", 4, "free", 3],
  ["sunburn", 4, "free", 2],
  ["gold complexion", 5, "core", 10],
  ["clouds", 5, "direct", 7],
  ["dimming", 5, "direct", 6],
  ["gold fading", 5, "direct", 6],
  ["imperfection", 5, "direct", 5],
  ["alchemy of gold", 5, "public", 3],
  ["sun personified", 5, "public", 5],
  ["beauty is unstable", 5, "public", 5],
  ["an overcast afternoon", 5, "free", 3],
  ["tarnished jewelry", 5, "free", 2],
  ["a dimmer switch", 5, "free", 2],
  ["every fair declines", 6, "core", 10],
  ["decline", 6, "direct", 8],
  ["aging", 6, "direct", 8],
  ["loss of beauty", 6, "direct", 7],
  ["every beautiful thing", 6, "direct", 5],
  ["mutability", 6, "public", 7],
  ["Ovid's Metamorphoses", 6, "public", 5],
  ["memento mori", 6, "public", 5],
  ["fair as noun for beauty", 6, "public", 4],
  ["old photographs", 6, "free", 3],
  ["wilting flowers in a vase", 6, "free", 3],
  ["a grandmother young in a picture", 6, "free", 3],
  ["nature's changing course", 7, "core", 10],
  ["chance", 7, "direct", 6],
  ["accident", 7, "direct", 5],
  ["natural change", 7, "direct", 7],
  ["seasons turning", 7, "direct", 6],
  ["fortune and nature", 7, "public", 5],
  ["untrimmed sails", 7, "public", 4],
  ["untrimmed as stripped of ornament", 7, "public", 4],
  ["Elizabethan cosmology", 7, "public", 3],
  ["a ship losing its sails", 7, "free", 2],
  ["haircut", 7, "free", 1],
  ["entropy", 7, "free", 3],
  ["weather forecast", 7, "free", 2],
  ["eternal summer", 8, "core", 10],
  ["eternity", 8, "direct", 9],
  ["permanence", 8, "direct", 8],
  ["timeless beauty", 8, "direct", 7],
  ["the turn", 8, "direct", 7],
  ["the volta", 8, "public", 8],
  ["immortality through art", 8, "public", 9],
  ["the poem preserves", 8, "public", 7],
  ["Horace's monument", 8, "public", 4],
  ["a pressed flower", 8, "free", 3],
  ["a song on repeat", 8, "free", 2],
  ["a frozen moment", 8, "free", 3],
  ["that fair thou ow'st", 9, "core", 10],
  ["ownership of beauty", 9, "direct", 5],
  ["keeping", 9, "direct", 6],
  ["possession", 9, "direct", 6],
  ["ow'st as own and owe", 9, "public", 6],
  ["beauty as debt", 9, "public", 5],
  ["economic language", 9, "public", 4],
  ["a debt never paid", 9, "free", 2],
  ["a borrowed coat", 9, "free", 2],
  ["Death's shade", 10, "core", 10],
  ["death", 10, "direct", 9],
  ["shadow", 10, "direct", 7],
  ["mortality", 10, "direct", 8],
  ["defiance", 10, "direct", 6],
  ["valley of the shadow of death", 10, "public", 7],
  ["Psalm 23", 10, "public", 5],
  ["death personified", 10, "public", 6],
  ["Death boasting", 10, "public", 4],
  ["a ghost story", 10, "free", 2],
  ["a graveyard at dusk", 10, "free", 3],
  ["walking alone at night", 10, "free", 2],
  ["eternal lines", 11, "core", 10],
  ["poetry", 11, "direct", 8],
  ["lines of verse", 11, "direct", 7],
  ["growing", 11, "direct", 5],
  ["time", 11, "direct", 7],
  ["grafting metaphor", 11, "public", 5],
  ["the poet's power", 11, "public", 7],
  ["art defeats time", 11, "public", 8],
  ["genealogy and lines of descent", 11, "public", 4],
  ["a family tree", 11, "free", 3],
  ["tree rings", 11, "free", 2],
  ["lines on a face", 11, "free", 3],
  ["men can breathe", 12, "core", 10],
  ["readers", 12, "direct", 7],
  ["living", 12, "direct", 6],
  ["breath", 12, "direct", 6],
  ["sight", 12, "direct", 6],
  ["the reader keeps it alive", 12, "public", 8],
  ["future audience", 12, "public", 6],
  ["reading as resurrection", 12, "public", 4],
  ["us reading now", 12, "free", 4],
  ["a classroom", 12, "free", 3],
  ["a recitation at a wedding", 12, "free", 3],
  ["this gives life", 13, "core", 10],
  ["the poem itself", 13, "direct", 9],
  ["life", 13, "direct", 7],
  ["the couplet", 13, "direct", 6],
  ["immortality", 13, "direct", 8],
  ["self-referential poem", 13, "public", 7],
  ["heroic couplet", 13, "public", 5],
  ["Ovid's ending", 13, "public", 4],
  ["the poet's arrogance", 13, "public", 4],
  ["who is thee", 13, "public", 5],
  ["a time capsule", 13, "free", 3],
  ["a tattoo", 13, "free", 2],
  ["a screenshot", 13, "free", 2],
  ["a voice memo", 13, "free", 2],
];

// Sonnet 18: silent opening, word relief, viewer's selection path.
// Enter opens the relief; Back returns to the whole view; Finish releases unselected words.
// The final frame preserves the viewer's selected path from their chosen viewpoint.

const KIND_ORDER = { core: 0, direct: 1, public: 2, free: 3 };
const KIND_LABEL = { core: 'the poem', direct: 'direct meaning', public: 'public reading', free: 'free association' };
const INK = { core: 0, direct: 30, public: 75, free: 120, fill: 150 };
// how deep inside the shape each layer sits (0 = on the edge, 1 = the very middle)
const BAND = { core: [0.5, 1.0], direct: [0.3, 0.6], public: [0.12, 0.36], free: [0.0, 0.15] };

// ---- easy to change ----
const KEEP_COLOR = [222, 92, 140];   // the words you keep (pink)
let pickSequence = 0;
const POEM_TITLE = 'William Shakespeare, Sonnet 18';
const SHAPE_SIZE = 860;              // size of the shape, in 1080p units
const RELIEF = 110;                  // how thick the shape is when you turn it
const FILL_ALPHA = 120;              // how visible the faint filling words are (0-255)
// Prototype visual-weight thresholds; these are not measured model frequencies.
const SHOW_MIN = { core: 0, direct: 7, public: 6, free: 3 };

// the shapes a reading can take, and the words that call each one up
const THEMES = {
  sun:       ['sun', 'summer', 'heat', 'warm', 'light', 'gold', 'day', 'bright', 'heaven', 'shine', 'burn'],
  flower:    ['bud', 'blossom', 'flower', 'spring', 'petal', 'garden', 'may', 'bloom', 'fair', 'beauty', 'wilt'],
  eye:       ['eye', 'see', 'sight', 'watch', 'look', 'photo', 'picture', 'polaroid', 'screenshot', 'read'],
  hourglass: ['time', 'lease', 'short', 'brief', 'brevity', 'ending', 'aging', 'decline', 'clock', 'late', 'running', 'expir', 'due', 'last'],
  moon:      ['night', 'moon', 'dusk', 'dark', 'shadow', 'shade', 'death', 'ghost', 'grave', 'sleep', 'dim'],
  heart:     ['love', 'beloved', 'lovely', 'thee', 'you', 'friend', 'youth', 'gentle', 'dear', 'darling', 'kiss'],
  infinity:  ['eternal', 'eternity', 'forever', 'immortal', 'permanen', 'timeless', 'repeat', 'lines', 'poem', 'verse', 'life', 'living', 'breath'],
};
const STOP = new Set(['the', 'and', 'thy', 'thou', 'that', 'his', 'for', 'with', 'not', 'are', 'was', 'who', 'than', 'all', 'art', 'hath', 'shall', 'nor', 'this', 'can', 'its', 'too', 'from', 'when', 'but', 'more', 'every', 'often', 'sometime', 'thee']);

let U = 1;
let seeds = [], fillers = [], pool = [], poolVecs = {};
let phase = 'intro';             // reading | thinking | bloom | blown | kept
let phaseStart = 0;
let layoutReady = false, layoutError = '';
let poemScores = {}, shapeName = '', paraShape = '';

let rotX = 0, rotY = 0, lastTouch = -99999;
let dragging = false, dragMoved = false;
let hoverSeed = null, lastHover = null;
let pickTargets = [], pressedWord = null;

// Both large readings and small words participate in the same selection flow.
function allWords() { return seeds.concat(fillers); }
function selectedWords() { return allWords().filter(s => s.picked); }

function setup() {
  createCanvas(windowWidth, windowHeight);
  U = Math.min(width / 1920, height / 1080);
  textFont('Times New Roman');
  phaseStart = millis();

  // the small words that fill the shape: every word the machine read, and the poem's own
  const seen = new Set();
  [...ITEMS.map(it => it[0]), ...POEM].forEach(t => t.toLowerCase().split(/[^a-z']+/).forEach(wd => {
    if (wd.length >= 3 && !STOP.has(wd) && !seen.has(wd)) {
      seen.add(wd);
      pool.push(wd);
    }
  }));
  // which shapes this poem tends to call up (the more often a reading names it, the likelier)
  poemScores = themeScores([...ITEMS.map(it => [it[0], it[3]]), ...POEM.map(l => [l, 4])]);

  buildLayout();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  U = Math.min(width / 1920, height / 1080);
}

function CX() { return width / 2; }
function CY() { return height / 2; }

// ---------------- embedding ----------------
// Embedding distance sorts readings within their categories;
// word vectors support the initial semantic relationships.
async function buildLayout() {
  try {
    const T = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2');
    const embed = await T.pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2', { dtype: 'q8' });
    const texts = ITEMS.map(([t, li, kind]) => kind === 'core' ? POEM[li] : t);
    const out = await embed(texts, { pooling: 'mean', normalize: true });
    const dim = out.dims[1];
    const vecs = texts.map((_, i) => Array.from(out.data.slice(i * dim, (i + 1) * dim)));

    const poolOut = await embed(pool, { pooling: 'mean', normalize: true });
    pool.forEach((wd, i) => {
      poolVecs[wd] = Array.from(poolOut.data.slice(i * dim, (i + 1) * dim));
    });

    const lineVecs = {};
    ITEMS.forEach(([t, li, kind], i) => {
      if (kind === 'core') {
        lineVecs[li] = vecs[i];
      }
    });
    seeds = ITEMS.map(([txt, li, kind, n], i) => ({
      text: txt, line: li, kind, n,
      vec: vecs[i],
      away: 1 - cosSim(vecs[i], lineVecs[li])
    })).filter(s => s.n >= SHOW_MIN[s.kind]);
    placeIntoShape(pickTheme(poemScores, false));
    layoutReady = true;
  } catch (e) {
    layoutError = e.message;
    console.error(e);
  }
}

// ---------------- themes ----------------
function themeScores(weighted) {
  const sc = {};
  for (const name in THEMES) {
    sc[name] = 0;
  }
  for (const [str, wt] of weighted) {
    const low = str.toLowerCase();
    for (const name in THEMES) {
      if (THEMES[name].some(kw => low.includes(kw))) {
        sc[name] += wt;
      }
    }
  }
  return sc;
}

// strongest = true: take the strongest theme. otherwise draw one, weighted by score,
// so the same poem can be read into a different shape next time
function pickTheme(sc, strongest) {
  const names = Object.keys(sc);
  if (strongest) {
    const best = Math.max(...names.map(k => sc[k]));
    const top = names.filter(k => sc[k] === best);
    return top[Math.floor(Math.random() * top.length)];
  }
  const wts = names.map(k => Math.pow(sc[k] + 0.5, 1.5));
  let r = Math.random() * wts.reduce((a, b) => a + b, 0);
  for (let i = 0; i < names.length; i++) {
    r -= wts[i];
    if (r <= 0) {
      return names[i];
    }
  }
  return names[0];
}

// ---------------- shapes ----------------
// each shape is drawn once on a small hidden canvas; the sketch only reads which
// pixels are inside it, and how deep inside they are
const MS = 300;
function makeMask(name) {
  const g = createGraphics(MS, MS);
  g.pixelDensity(1);
  g.clear(); g.noStroke(); g.fill(0);
  g.translate(MS / 2, MS / 2);
  const R = MS * 0.5;
  if (name === 'sun') {
    g.circle(0, 0, R * 1.0);
    for (let i = 0; i < 12; i++) {
      g.push(); g.rotate(i / 12 * TWO_PI);
      g.triangle(R * 0.58, -R * 0.1, R * 0.58, R * 0.1, R * 0.97, 0);
      g.pop();
    }
  } else if (name === 'flower') {
    for (let i = 0; i < 7; i++) {
      g.push(); g.rotate(i / 7 * TWO_PI); g.ellipse(R * 0.5, 0, R * 0.8, R * 0.36); g.pop();
    }
    g.erase(); g.circle(0, 0, R * 0.5); g.noErase();
    g.circle(0, 0, R * 0.36);
  } else if (name === 'eye') {
    g.beginShape();
    for (let i = 0; i <= 40; i++) {
      g.vertex(lerp(-R * 0.96, R * 0.96, i / 40), -R * 0.5 * Math.sin(Math.PI * i / 40));
    }
    for (let i = 40; i >= 0; i--) {
      g.vertex(lerp(-R * 0.96, R * 0.96, i / 40), R * 0.5 * Math.sin(Math.PI * i / 40));
    }
    g.endShape(CLOSE);
    g.erase(); g.circle(0, 0, R * 0.66); g.noErase();
    g.circle(0, 0, R * 0.44);
  } else if (name === 'hourglass') {
    g.beginShape();
    [[-0.6, -0.82], [0.6, -0.82], [0.07, 0], [0.6, 0.82], [-0.6, 0.82], [-0.07, 0]].forEach(([x, y]) => g.vertex(x * R, y * R));
    g.endShape(CLOSE);
    g.rect(-R * 0.75, -R * 0.97, R * 1.5, R * 0.1);
    g.rect(-R * 0.75, R * 0.87, R * 1.5, R * 0.1);
  } else if (name === 'moon') {
    g.circle(0, 0, R * 1.75);
    g.erase(); g.circle(R * 0.45, -R * 0.2, R * 1.5); g.noErase();
  } else if (name === 'heart') {
    g.beginShape();
    for (let i = 0; i < 80; i++) {
      const t = i / 80 * TWO_PI;
      g.vertex(R * 0.056 * 16 * Math.pow(Math.sin(t), 3),
        -R * 0.056 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - R * 0.1);
    }
    g.endShape(CLOSE);
  } else { // infinity
    g.noFill(); g.stroke(0); g.strokeWeight(R * 0.3);
    g.beginShape();
    for (let i = 0; i < 100; i++) {
      const t = i / 100 * TWO_PI, q = 1 + Math.sin(t) * Math.sin(t);
      g.vertex(R * 0.8 * Math.cos(t) / q, R * 1.25 * 0.8 * Math.sin(t) * Math.cos(t) / q);
    }
    g.endShape(CLOSE);
  }
  g.loadPixels();
  const inside = new Uint8Array(MS * MS);
  for (let i = 0; i < MS * MS; i++) {
    inside[i] = g.pixels[i * 4 + 3] > 128 ? 1 : 0;
  }
  g.remove();

  // how far each inside pixel is from the edge (two-pass chamfer distance)
  const d = new Float32Array(MS * MS);
  for (let i = 0; i < MS * MS; i++) {
    d[i] = inside[i] ? 1e9 : 0;
  }
  const at = (x, y) => (x < 0 || y < 0 || x >= MS || y >= MS) ? 0 : d[y * MS + x];
  for (let y = 0; y < MS; y++) {
    for (let x = 0; x < MS; x++) {
      const i = y * MS + x;
      if (!inside[i]) {
        continue;
      }
      d[i] = Math.min(d[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.4, at(x + 1, y - 1) + 1.4);
    }
  }
  for (let y = MS - 1; y >= 0; y--) {
    for (let x = MS - 1; x >= 0; x--) {
      const i = y * MS + x;
      if (!inside[i]) {
        continue;
      }
      d[i] = Math.min(d[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.4, at(x - 1, y + 1) + 1.4);
    }
  }
  let dmax = 1;
  for (let i = 0; i < MS * MS; i++) {
    dmax = Math.max(dmax, d[i]);
  }
  for (let i = 0; i < MS * MS; i++) {
    d[i] /= dmax;
  }
  return { inside, d };
}

function placeIntoShape(name) {
  shapeName = name;
  console.log('this time the machine read it as: ' + name);
  const m = makeMask(name);
  const wpp = SHAPE_SIZE / MS;   // world units per mask pixel
  const toWorld = (mx, my, dn) => [(mx - MS / 2) * wpp, (my - MS / 2) * wpp, (Math.random() * 2 - 1) * RELIEF * Math.sqrt(dn)];

  // places a word could go
  const cand = [];
  for (let y = 1; y < MS; y += 3) {
    for (let x = 1; x < MS; x += 3) {
      const i = y * MS + x;
      if (m.inside[i]) {
        cand.push({ x, y, dn: m.d[i] });
      }
    }
  }
  const placed = [];
  const SPACE = 15;  // mask pixels between two readable words
  const roomFor = c => placed.every(p => (p.x - c.x) ** 2 + (p.y - c.y) ** 2 >= SPACE * SPACE);

  // 1. the 14 lines of the poem take the deepest places, spread as far apart as they can
  const cores = seeds.filter(s => s.kind === 'core').sort((a, b) => a.line - b.line);
  const deep = cand.filter(c => c.dn >= BAND.core[0]);
  const anchors = [deep.reduce((a, b) => (b.dn > a.dn ? b : a), deep[0])];
  while (anchors.length < cores.length) {
    let best = null, bestD = -1;
    for (const c of deep) {
      const dd = Math.min(...anchors.map(a => (a.x - c.x) ** 2 + (a.y - c.y) ** 2));
      if (dd > bestD) {
        bestD = dd;
        best = c;
      }
    }
    anchors.push(best);
  }
  // shuffle so neighbouring lines do not always sit side by side in the same order
  anchors.sort(() => Math.random() - 0.5);
  cores.forEach((s, i) => {
    const a = anchors[i];
    s.mx = a.x; s.my = a.y; s.pos = toWorld(a.x, a.y, a.dn); s.parent = null;
    placed.push(a);
  });

  // 2. every reading settles near its own line, at the depth of its layer
  const rest = seeds.filter(s => s.kind !== 'core').sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.away - b.away);
  for (const s of rest) {
    const core = cores.find(c => c.line === s.line);
    const [lo, hi] = BAND[s.kind];
    let pick = null;
    for (const pass of [0, 1]) {
      const opts = cand.filter(c => pass === 1 || (c.dn >= lo && c.dn <= hi))
        .map(c => ({ c, k: (c.x - core.mx) ** 2 + (c.y - core.my) ** 2 + Math.random() * 400 }))
        .sort((a, b) => a.k - b.k);
      for (const o of opts) {
        if (roomFor(o.c)) {
          pick = o.c;
          break;
        }
      }
      if (pick) {
        break;
      }
    }
    if (!pick) {
      pick = cand[Math.floor(Math.random() * cand.length)];
    }
    placed.push(pick);
    s.mx = pick.x; s.my = pick.y; s.pos = toWorld(pick.x, pick.y, pick.dn); s.parent = core;
  }

  // 3. the faint filling: many small words bound to their nearest core, fading in as cores bloom
  fillers = [];
  for (let y = 2; y < MS; y += 4.5) {
    for (let x = (Math.floor(y) % 3) * 3.3 + 1; x < MS; x += 10) {
      const i = Math.floor(y) * MS + Math.floor(x);
      if (!m.inside[i]) {
        continue;
      }
      if (placed.some(p => Math.abs(p.x - x) < 12 && Math.abs(p.y - y) < 5)) {
        continue;
      }
      let core = cores[0], bestDist = Infinity;
      for (const c of cores) {
        const d2 = (c.mx - x) ** 2 + (c.my - y) ** 2;
        if (d2 < bestDist) {
          bestDist = d2;
          core = c;
        }
      }
      const wd = pool[Math.floor(Math.random() * pool.length)];
      fillers.push({
        text: wd,
        kind: 'fill',
        n: 1,
        vec: poolVecs[wd],
        pos: toWorld(x, y, m.d[i]),
        a: 0,
        delay: Math.sqrt(bestDist) * 12 + Math.random() * 400,
        core,
        bloomed: false,
        bloomStart: 0,
        state: 'on',
        picked: false
      });
    }
  }

  seeds.sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.away - b.away);
  seeds.forEach((s, i) => Object.assign(s, {
    order: i,
    grow: s.kind === 'core' ? 1 : 0,
    growStart: 0,
    fly: 0,
    flyDelay: 0,
    startPos: null,
    bloomed: false,
    flash: 0,
    state: 'dormant',
    picked: false
  }));
}

//  main loop 
function draw() {
  updateExhibitionLoop();
  background(255);
  updatePhase();
  if (!focusCore && !dragging && !hoverSeed && millis() - lastTouch > 3000 && (phase === 'thinking' || phase === 'bloom')) {
    // when nobody touches it, it sways slowly so you can see it is a relief
    rotY += (Math.sin(millis() * 0.00025) * 0.55 - rotY) * 0.01;
    rotX += (0 - rotX) * 0.01;
  }

  updateFocusCamera();
  drawPoem();
  if (layoutReady && phase !== 'reading' && phase !== 'intro') {
    growSeeds();
    updateConstellation();
    drawCloud();
    moveFlying();
    drawFlying();
  }

  drawSide();
  drawTooltip();

  cursor(hoverSeed ? HAND : (dragging ? 'grabbing' : (phase === 'bloom' ? 'grab' : ARROW)));
}

function updatePhase() {
  if (phase === 'thinking' && !seeds.some(s => s.kind === 'core' && s.state === 'fly')) {
    setPhase('bloom');
  }
  if (phase === 'blown' && !allWords().some(s => s.state === 'flying')) {
    buildConstellation();
    setPhase('kept');
  }
}

function setPhase(p) { phase = p; phaseStart = millis(); }

// reading (stationary with generous line spacing)
const POEM_LH = 54;

function coreSpanInLine(lineStr, coreText) {
  const lowLine = lineStr.toLowerCase();
  const lowCore = coreText.toLowerCase();
  const idx = lowLine.indexOf(lowCore);
  if (idx >= 0) {
    return [idx, idx + coreText.length];
  }

  const parts = lowCore.split(/[^a-z']+/).filter(Boolean);
  if (parts.length >= 2) {
    const first = lowLine.indexOf(parts[0]);
    const lastPart = parts[parts.length - 1];
    const last = first >= 0 ? lowLine.indexOf(lastPart, first) : -1;
    if (first >= 0 && last >= 0) {
      return [first, last + lastPart.length];
    }
  }
  return [0, lineStr.length];
}

function corePoemPos(s) {
  const lh = POEM_LH * U, top = CY() - (POEM.length - 1) * lh / 2;
  const lineStr = POEM[s.line];
  push();
  textFont('Times New Roman'); textStyle(NORMAL); textSize(22 * U);
  const fullW = textWidth(lineStr);
  const [st, en] = coreSpanInLine(lineStr, s.text);
  const preW = textWidth(lineStr.slice(0, st));
  const spanW = textWidth(lineStr.slice(st, en));
  pop();
  return {
    x: CX() - fullW / 2 + preW + spanW / 2,
    y: top + s.line * lh
  };
}

let enteredFromPoem = false;
function enterSculpture() {
  enteredFromPoem = phase === 'reading';
  for (const s of seeds) {
    if (s.kind === 'core') {
      s.startPos = enteredFromPoem ? corePoemPos(s) : {x:CX(), y:CY()};
      s.fly = 0;
      s.flyDelay = s.line * 35;
      s.state = 'fly';
    } else {
      s.state = 'dormant';
      s.grow = 0;
    }
  }
  setPhase('thinking');
}

function bloomCore(coreSeed) {
  coreSeed.bloomed = true;
  coreSeed.flash = 1;
  const now = millis();
  for (const s of seeds) {
    if (s.line === coreSeed.line && s.kind !== 'core' && s.state === 'dormant') {
      s.state = 'grow';
      s.grow = 0;
      s.growStart = now + s.away * 180;
    }
  }
  for (const f of fillers) {
    if (f.core === coreSeed && !f.bloomed) {
      f.bloomed = true;
      f.bloomStart = now + f.delay;
    }
  }
}

function drawPoem() {
  if (phase === 'thinking' && !enteredFromPoem) return;
  if (phase !== 'reading' && phase !== 'thinking') {
    return;
  }
  const a = phase === 'thinking' ? map(millis() - phaseStart, 0, 1200, 255, 0, true) : 255;
  if (a <= 0) {
    return;
  }
  const lh = POEM_LH * U, top = CY() - (POEM.length - 1) * lh / 2;
  noStroke(); textFont('Times New Roman'); textStyle(NORMAL); textAlign(CENTER, CENTER);
  fill(135, a); textSize(14 * U); text(POEM_TITLE, CX(), top - 72 * U);
  fill(0, a); textSize(22 * U);
  POEM.forEach((line, i) => {
    const ly = top + i * lh;
    if (phase === 'reading') {
      text(line, CX(), ly);
    } else {
      const core = seeds.find(s => s.kind === 'core' && s.line === i);
      const [st, en] = coreSpanInLine(line, core ? core.text : '');
      const fullW = textWidth(line);
      const pre = line.slice(0, st), suf = line.slice(en);
      const preW = textWidth(pre), spanW = textWidth(line.slice(st, en));
      textAlign(LEFT, CENTER);
      text(pre, CX() - fullW / 2, ly);
      text(suf, CX() - fullW / 2 + preW + spanW, ly);
      textAlign(CENTER, CENTER);
    }
  });
  fill(145, a); textSize(14 * U);
  // Entry is handled by the mouse-operated Enter button.
}

// Preserve the exact screen projection captured when Finish was clicked.
function buildConstellation() {
  const kept = selectedWords().filter(s => s.flat);
  for (const s of kept) {
    s.fromFlat = { ...s.flat };
    s.readingLayout = { x: s.flat.x, y: s.flat.y };
    s.toFlat = { ...s.flat };
  }
}

function updateConstellation() {
  if (phase !== 'kept') {
    return;
  }
  const t = constrain((millis() - phaseStart) / 1800, 0, 1);
  const e = easeInOut(t);
  for (const s of selectedWords()) {
    if (!s.fromFlat || !s.toFlat) {
      continue;
    }
    s.flat.x = lerp(s.fromFlat.x, s.toFlat.x, e);
    s.flat.y = lerp(s.fromFlat.y, s.toFlat.y, e);
    s.flat.k = lerp(s.fromFlat.k, s.toFlat.k, e);
  }
}

// the shape 
function growSeeds() {
  const now = millis();
  const t = now - phaseStart;
  for (const s of seeds) {
    if (s.flash > 0) {
      s.flash = Math.max(0, s.flash - 0.035);
    }
    if (s.state === 'fly') {
      if (t < s.flyDelay) {
        continue;
      }
      s.fly = constrain((t - s.flyDelay) / 2200, 0, 1);
      if (s.fly >= 1) {
        s.state = 'on';
      }
    } else if (s.state === 'grow') {
      if (now < s.growStart) {
        continue;
      }
      s.grow = Math.min(1, s.grow + 0.02);
      if (s.grow >= 1) {
        s.state = 'on';
      }
    }
  }
  // the filling fades in around each core after it blooms
  if (phase === 'bloom') {
    for (const f of fillers) {
      if (f.bloomed && now >= f.bloomStart) {
        f.a = Math.min(1, f.a + 0.025);
      }
    }
  }
}

let cloudFitFrame = -1, cloudFitScale = 1;
function cloudScale() {
  if (cloudFitFrame === frameCount) return cloudFitScale;
  cloudFitFrame = frameCount;
  const cy=Math.cos(rotY), sy=Math.sin(rotY), cx=Math.cos(rotX), sx=Math.sin(rotX);
  let maxX=1, maxY=1;
  for (const word of allWords()) {
    const p=word.pos; if (!p) continue;
    const x=p[0]*cy+p[2]*sy, z=-p[0]*sy+p[2]*cy;
    const y=p[1]*cx-z*sx, depth=p[1]*sx+z*cx, k=1500/(1500+depth);
    maxX=Math.max(maxX,Math.abs(x*k*U)); maxY=Math.max(maxY,Math.abs(y*k*U));
  }
  cloudFitScale=Math.min(1.65, Math.max(0.2,(width/2-100*U-20)/maxX), Math.max(0.2,(height/2-85)/maxY));
  return cloudFitScale;
}
function proj3d(p) {
  const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX);
  const x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy;
  const y1 = p[1] * cx - z1 * sx, z2 = p[1] * sx + z1 * cx;
  const k = 1500 / (1500 + z2);
  return { x: CX() + x1 * k * U * cloudScale(), y: CY() + y1 * k * U * cloudScale(), z: z2, k };
}

function seedPos(s) {
  if (s.flat) {
    return { x: CX() + s.flat.x * U, y: CY() + s.flat.y * U, z: 0, k: s.flat.k };
  }
  if (s.kind === 'fill') {
    return proj3d(s.pos);
  }
  if (s.state === 'fly' && s.startPos) {
    const target = proj3d(s.pos);
    const e = easeInOut(s.fly);
    return {
      x: lerp(s.startPos.x, target.x, e),
      y: lerp(s.startPos.y, target.y, e),
      z: lerp(0, target.z, e),
      k: lerp(1, target.k, e)
    };
  }
  const g = easeOut(s.grow);
  const drift = phase === 'bloom' ? 1 + Math.sin(millis() * 0.0005 + s.order) * 0.006 : 1;   // a slow breathing
  // the poem's lines appear where they sit; every reading grows out of its line
  const from = s.parent ? s.parent.pos : s.pos;
  return proj3d([0, 1, 2].map(k => lerp(from[k], s.pos[k], g) * drift));
}

function drawCloud() {
  drawConnections();
  hoverSeed = null;
  pickTargets = [];
  const focusLine = focusCore && phase === 'bloom' ? focusCore.line : -1;

  // the faint filling words, behind everything
  noStroke(); textFont('Times New Roman'); textStyle(NORMAL); textAlign(CENTER, CENTER);
  for (const f of fillers) {
    if (f.state !== 'on' || f.a <= 0) {
      continue;
    }
    const p = seedPos(f);
    const sz = 10 * U * p.k;
    const inFocus = !focusCore || f.core === focusCore;
    setSeedFont(f, sz);
    if (f.picked) {
      fill(...KEEP_COLOR);
    } else {
      fill(90, FILL_ALPHA * f.a * (inFocus ? 1 : 0.08));
    }
    text(f.text, p.x, p.y);
    if (f.a > 0.5 && inFocus) {
      pickTargets.push({ s: f, p, sz, w: wordWidth(f, sz) });
    }
  }

  const items = [];
  for (const s of seeds) {
    if (s.state !== 'fly' && s.state !== 'grow' && s.state !== 'on') {
      continue;
    }
    const p = seedPos(s);
    const depth = map(p.z, 300, -300, 0, 1, true);          // 0 = back, 1 = front
    let al = s.state === 'fly' ? 255 : s.grow * lerp(140, 255, depth);
    if (focusLine >= 0 && s.line !== focusLine && !s.picked) {
      al *= 0.08;
    }
    if (s.picked) {
      al = 255;
    }
    const sz = s.state === 'fly'
      ? lerp(22 * U, 17 * p.k * U, easeInOut(s.fly))
      : (s.kind === 'core' ? 17 : 11 + Math.sqrt(s.n) * 1.3) * p.k * U;
    items.push({ s, p, depth, al, sz });
  }

  // nearer and stronger words claim their space first; one that would land on top
  // of another is shown as a dot until the shape turns
  items.sort((a, b) => (b.s.picked - a.s.picked) || (b.s.kind === 'core') - (a.s.kind === 'core') || (b.depth - a.depth));
  const boxes = [];
  for (const it of items) {
    setSeedFont(it.s, it.sz);
    const w = wordWidth(it.s, it.sz);
    const bx = [it.p.x - w / 2 - 3, it.p.y - it.sz * 0.55, it.p.x + w / 2 + 3, it.p.y + it.sz * 0.55];
    const hit = boxes.some(o => bx[0] < o[2] && bx[2] > o[0] && bx[1] < o[3] && bx[3] > o[1]);
    it.label = !hit || it.s.picked || it.s.state === 'fly';
    if (it.label && (!focusCore || it.s.line === focusCore.line)) {
      boxes.push(bx);
    }
    it.w = w;
  }

  items.sort((a, b) => a.depth - b.depth);
  for (const it of items) {
    const { s, p, al, sz, w } = it;
    const ink = INK[s.kind];
    noStroke();
    if (!it.label) {
      if (s.picked) {
        fill(...KEEP_COLOR);
      } else {
        fill(ink, al * 0.6);
      }
      circle(p.x, p.y, 2.2 * U);
      continue;
    }
    if ((!focusCore || s.line === focusCore.line) && (s.state === 'on' || (s.state === 'grow' && s.grow > 0.35))) {
      pickTargets.push({ s, p, sz, w });
    }
    setSeedFont(s, sz);
    if (s.picked) {
      fill(...KEEP_COLOR);
    } else if (s.flash > 0) {
      fill(lerp(ink, KEEP_COLOR[0], s.flash), lerp(ink, KEEP_COLOR[1], s.flash), lerp(ink, KEEP_COLOR[2], s.flash), al);
    } else {
      fill(ink, al);
    }
    textAlign(CENTER, CENTER);
    text(s.text, p.x, p.y);
  }
  textStyle(NORMAL);
  hoverSeed = phase === 'bloom' && !dragMoved ? wordAt(mouseX, mouseY) : null;
  if (hoverSeed && !dragging) {
    const target = pickTargets.find(t => t.s === hoverSeed);
    if (target) {
      const sz = Math.max(16, target.sz);
      setSeedFont(hoverSeed, sz);
      const w = wordWidth(hoverSeed, sz);
      fill(255, 235); rect(target.p.x - w / 2 - 4, target.p.y - sz * 0.65, w + 8, sz * 1.3);
      if (hoverSeed.picked) fill(...KEEP_COLOR); else fill(45); textAlign(CENTER, CENTER);
      text(hoverSeed.text, target.p.x, target.p.y);
    }
  }
  textStyle(NORMAL);
  lastHover = hoverSeed;
}

function setSeedFont(s, sz) {
  textFont('Times New Roman'); textSize(sz);
  if (s.state === 'fly' && s.fly < 0.5) {
    textStyle(NORMAL);
    return;
  }
  textStyle(s.picked || s.kind === 'core' ? BOLD : (s.kind === 'public' ? ITALIC : NORMAL));
}

//  the viewer's path & semantic constellation filaments
function drawConnections() {
  const kept = selectedWords().sort((a, b) => a.pickOrder - b.pickOrder);
  if (kept.length < 2) {
    return;
  }
  push(); noFill();

  // The frozen view preserves positions and the viewer's selection order.
  stroke(...KEEP_COLOR, 125); strokeWeight(Math.max(0.8, U));
  beginShape();
  for (const s of kept) {
    const p = seedPos(s);
    vertex(p.x, p.y);
  }
  endShape();
  pop();
}

// letting go (SPACE) — words dissolve into parallel meteors streaking upper-right
function letGo() {
  if (phase !== 'bloom' || !selectedWords().length) {
    return;
  }
  for (const s of selectedWords()) {
    const p = seedPos(s);
    s.flat = { x: (p.x - CX()) / U, y: (p.y - CY()) / U, k: p.k };
  }
  setPhase('blown'); hoverSeed = null; lastHover = null;
  for (const s of allWords()) {
    if (s.picked) {
      continue;
    }
    if ((s.kind !== 'fill' && s.state === 'dormant') || (s.kind === 'fill' && s.a <= 0.05)) {
      s.state = 'gone';
      continue;
    }
    const p = seedPos(s);
    const sz = (s.kind === 'fill' ? 10 : s.kind === 'core' ? 17 : 11 + Math.sqrt(s.n) * 1.3) * U * p.k;
    const delay = map(p.x, CX() - 420 * U, CX() + 420 * U, 0, 500, true) + Math.random() * 180;
    Object.assign(s, {
      state: 'flying',
      x: p.x,
      y: p.y,
      sz,
      delay,
      duration: 1800 + Math.random() * 450,
      life: 1,
      trail: [],
      ang: -0.38 + (Math.random() - 0.5) * 0.04, // straight parallel upper-right angle
      spd: 420 + Math.random() * 140
    });
  }
}

function moveFlying() {
  if (phase !== 'blown') {
    return;
  }
  const dt = Math.min(deltaTime, 40) / 1000;
  for (const s of allWords()) {
    if (s.state !== 'flying') {
      continue;
    }
    const age = millis() - phaseStart - s.delay;
    if (age < 0) {
      continue;
    }
    s.life = Math.max(0, 1 - age / s.duration);
    s.trail.push({ x: s.x, y: s.y });
    if (s.trail.length > 22) {
      s.trail.shift();
    }
    const accel = 0.25 + Math.pow(age / 1000, 1.5) * 2.8;
    s.x += Math.cos(s.ang) * s.spd * accel * U * dt;
    s.y += Math.sin(s.ang) * s.spd * accel * U * dt;
    if (s.life <= 0) {
      s.state = 'gone';
      s.trail = [];
    }
  }
}

function drawFlying() {
  if (phase !== 'blown') {
    return;
  }
  push(); textAlign(CENTER, CENTER);
  for (const s of allWords()) {
    if (s.state !== 'flying') {
      continue;
    }
    const age = millis() - phaseStart - s.delay;
    const baseAlpha = s.kind === 'fill' ? FILL_ALPHA : 235;
    if (age < 0) {
      noStroke(); fill(INK[s.kind], baseAlpha); setSeedFont(s, s.sz);
      text(s.text, s.x, s.y);
      continue;
    }
    // Word dissolves quickly into a meteor streak as it accelerates
    const dissolve = constrain(age / 550, 0, 1);
    const alpha = baseAlpha * Math.pow(s.life, 1.2);
    if (dissolve < 1) {
      noStroke(); fill(INK[s.kind], alpha * (1 - dissolve)); setSeedFont(s, s.sz);
      text(s.text, s.x, s.y);
    }
    if (dissolve > 0 && s.trail.length > 1) {
      noFill();
      for (let j = 1; j < s.trail.length; j++) {
        const t = j / s.trail.length; // 0 = faint tail tip, 1 = bright meteor head
        stroke(35, 50, 75, alpha * dissolve * Math.pow(t, 1.6) * 0.9);
        strokeWeight(Math.max(0.3, 2.2 * U * t * s.life));
        line(s.trail[j - 1].x, s.trail[j - 1].y, s.trail[j].x, s.trail[j].y);
      }
      // Crisp pinpoint head
      noStroke();
      fill(25, 35, 55, alpha * dissolve);
      circle(s.x, s.y, Math.max(1.2, 2.2 * U * s.life));
    }
  }
  pop();
}

function resetFlower() {
  hoverSeed = null; lastHover = null; pressedWord = null; pickTargets = []; pickSequence = 0;
  for (const s of seeds) {
    delete s.flat;
    delete s.fromFlat;
    delete s.toFlat;
  }
  rotX = 0; rotY = 0;
  placeIntoShape(pickTheme(poemScores, false)); setPhase('intro');
}

// side text
function drawSide() {
  if (phase === 'reading' || phase === 'thinking') {
    return;
  }
  push(); noStroke(); textFont('Times New Roman'); textStyle(NORMAL); textSize(13 * U);
  textAlign(CENTER, TOP); fill(145);
  const n = selectedWords().length;
  text(phase === 'bloom'
    ? (n ? 'click to grow or keep · drag to turn · SPACE to let the rest go' : 'click a poem phrase to grow · drag to turn')
    : phase === 'kept' ? 'your semantic constellation · R to begin again' : '', CX(), 30 * U);
  if (phase === 'bloom') {
    textAlign(LEFT, TOP); let y = 60 * U;
    for (const k of ['core', 'direct', 'public', 'free']) {
      fill(INK[k]); textStyle(k === 'core' ? BOLD : k === 'public' ? ITALIC : NORMAL);
      text(KIND_LABEL[k], 60 * U, y); y += 20 * U;
    }
  }
  pop();
}

function drawTooltip() {
  if (!hoverSeed || dragging) {
    return;
  }
  const s = hoverSeed;
  const rows = s.kind === 'fill'
    ? [s.text, s.picked ? 'click to release' : 'click to keep this word']
    : s.kind === 'core'
    ? ['line ' + (s.line + 1) + (s.bloomed ? '' : ' · click to grow'), POEM[s.line]]
    : [KIND_LABEL[s.kind], 'from line ' + (s.line + 1) + ':  ' + POEM[s.line]];
  textFont('Times New Roman'); textSize(13); textStyle(NORMAL); textAlign(LEFT, TOP);
  const w = Math.max(...rows.map(r => textWidth(r))) + 20, h = rows.length * 19 + 12;
  let x = mouseX + 16, y = mouseY + 16;
  if (x + w > width) {
    x = mouseX - w - 10;
  }
  if (y + h > height) {
    y = mouseY - h - 10;
  }
  fill(255, 240); noStroke(); rect(x, y, w, h);
  fill(90);
  rows.forEach((r, i) => text(r, x + 10, y + 7 + i * 19));
}

// input
function mousePressed(e) {
  if (e && e.target && e.target.tagName && e.target.tagName !== 'CANVAS') {
    return;
  }
  if (phase !== 'bloom') {
    return;
  }
  pressedWord = wordAt(mouseX, mouseY);
  dragging = true; dragMoved = false; lastTouch = millis();
}

function mouseDragged() {
  if (!dragging) {
    return;
  }
  rotY += (mouseX - pmouseX) * 0.006;
  rotX = constrain(rotX + (mouseY - pmouseY) * 0.006, -1.3, 1.3);
  if (Math.abs(mouseX - pmouseX) + Math.abs(mouseY - pmouseY) > 2) {
    dragMoved = true;
  }
  lastTouch = millis();
}

function mouseReleased() {
  if (dragging && !dragMoved && phase === 'bloom') {
    const hit = wordAt(mouseX, mouseY);
    if (hit && hit === pressedWord) {
      if (hit.kind === 'core' && !hit.bloomed) {
        bloomCore(hit);
      } else {
        hit.picked = !hit.picked;
        if (hit.picked) {
          hit.pickOrder = ++pickSequence;
        }
      }
    }
  }
  dragging = false; dragMoved = false; pressedWord = null;
}

// Navigation uses visible buttons rather than keyboard shortcuts.
function keyPressed() {}

function cosSim(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) {
    s += a[i] * b[i];
  }
  return s;
}
function normalize3(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
function normalize2(x, y) { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; }
function seededRandom(s) { return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

// word picking
// Cache widths at a reference size instead of measuring every small word each frame.
function wordWidth(s, sz) {
  const style = s.picked || s.kind === 'core' ? BOLD : s.kind === 'public' ? ITALIC : NORMAL;
  if (!s.widthCache) {
    s.widthCache = {};
  }
  if (s.widthCache[style] === undefined) {
    push(); textFont('Times New Roman'); textStyle(style); textSize(100);
    s.widthCache[style] = textWidth(s.text) / 100;
    pop();
  }
  return s.widthCache[style] * sz;
}

function wordAt(x, y) {
  let best = null, bestScore = Infinity;
  for (const t of pickTargets) {
    const dx = Math.abs(x - t.p.x), dy = Math.abs(y - t.p.y);
    const hw = t.w / 2, hh = t.sz * 0.55;
    // A minimum 20px hit area; exact visible letters beat padded neighbours.
    if (dx > Math.max(hw + 4, 10) || dy > Math.max(hh + 4, 10)) {
      continue;
    }
    const exact = dx <= hw && dy <= hh;
    const score = (exact ? 0 : 10) + dy / Math.max(hh, 1) + dx / Math.max(hw, 1);
    if (score < bestScore) {
      bestScore = score;
      best = t.s;
    }
  }
  return best;
}

// Final reading: lightweight, selection-based interpretation (no extra model).
// The wording is a possible reading, never a claim about the viewer's memories.
// Contexts describe this prototype's interpretation of each source line, not audience statistics.
const LINE_READINGS = [
  'a comparison between the beloved and a summer day',
  'the beloved as gentler and more balanced than summer',
  'the vulnerability of spring blossoms to rough weather',
  'summer as a brief lease rather than a permanent possession',
  'the sun as a powerful, sometimes excessive source of beauty',
  'the changing brightness of the sun',
  'beauty as something that eventually declines',
  'chance and natural change as forces beyond anyone’s control',
  'a promise that the beloved’s summer will survive',
  'the preservation of the beloved’s beauty',
  'poetry’s challenge to death',
  'verse as a way of continuing through time',
  'future readers as the condition for the poem’s survival',
  'the poem itself as a source of continuing life'
];
let readingPanel = null, readingKey = '';
function composePossibleReading(words) {
  const chosen = words.filter((s,i,all) => all.findIndex(w => w.text === s.text) === i);
  if (!chosen.length) return '';
  // Notice one concrete detour, not a supposedly rare choice by other visitors.
  const detours = [
    { re: /\bvisa\b|passport|border/i, thought: 'It brings the poem’s passing time into the everyday question of where, and for how long, someone can stay.' },
    { re: /deadline|due date|subscription|expiry|expiration/i, thought: 'It turns the poem’s passing time into something with an everyday deadline.' },
    { re: /sunscreen|ice cream|picnic|sunburn|vacation|school.s out/i, thought: 'It brings the poem’s grand idea of summer down to an ordinary, lived moment.' },
    { re: /polaroid|photo|screenshot|voice memo|tattoo|pressed flower|time capsule/i, thought: 'It shifts the wish to preserve beauty toward the small ways we keep a trace of something.' },
    { re: /calendar|alarm|clock|rent|lease agreement/i, thought: 'It gives the poem’s sense of time a practical, everyday shape.' }
  ];
  const candidates = chosen.map(w => ({word:w, detour:detours.find(d => d.re.test(w.text))}))
    .filter(x => x.detour && (x.word.kind === 'free' || x.word.kind === 'fill'))
    .sort((a,b) => Number(/visa|passport|border/i.test(b.word.text))-Number(/visa|passport|border/i.test(a.word.text)) || (b.word.away || 0)-(a.word.away || 0));
  if (candidates.length) {
    const {word,detour}=candidates[0];
    return '“' + word.text + '” is an unexpected turn in your path. ' + detour.thought;
  }
  // A broad emphasis across all choices, without listing or interpreting each one.
  const themes = [
    {re:/time|short|lease|chang|declin|aging|season|melt|transien|brevity|fade|fleeting/i, text:'Overall, your reading leans toward change and things that do not last.'},
    {re:/eternal|immortal|forever|preserv|poetry|poem|verse|lasting|gives life|memory|remember/i, text:'Overall, your reading gathers around what can survive: a memory, a voice, or a few words.'},
    {re:/beloved|love|lovely|gentle|darling|care|temperate|tender/i, text:'Overall, your reading brings the poem closer to affection and the particular presence of someone loved.'},
    {re:/death|shade|shadow|loss|mortal|grave|ghost|absence/i, text:'Overall, your reading notices the possibility of loss beneath the poem’s promise of lasting beauty.'},
    {re:/summer|sun|warm|light|gold|bright|heaven|bud|blossom|flower|spring|wind|nature/i, text:'Overall, your reading stays close to the poem’s sensory world: weather, warmth, and living things.'},
    {re:/reader|reading|eyes|see|witness|audience|looking|breathe/i, text:'Overall, your reading gives attention to the people who keep the poem alive by encountering it.'}
  ].map(t=>({...t,score:chosen.filter(w=>t.re.test(w.text)).length})).sort((a,b)=>b.score-a.score);
  if (themes[0].score && (themes[0].score > themes[1].score || themes[0].score >= chosen.length/2)) return themes[0].text;
  return 'Your reading moves between several sides of the poem, without settling on one central idea. The connections remain open.';
}

function drawPossibleReading() {
  if (!readingPanel) {
    readingPanel = document.createElement('section');
    readingPanel.setAttribute('aria-label', 'A possible reading');
    Object.assign(readingPanel.style, {
      position: 'fixed', left: '50%', bottom: '14px', transform: 'translateX(-50%)',
      width: 'min(760px, calc(100vw - 40px))', maxHeight: '27vh', overflowY: 'auto',
      boxSizing: 'border-box', padding: '12px 18px', background: 'rgba(255,255,255,0.96)',
      color: '#555', font: '14px/1.55 Times New Roman, serif', textAlign: 'center',
      transition: 'opacity 900ms ease', opacity: '0', visibility: 'hidden'
    });
    document.body.appendChild(readingPanel);
  }
  if (phase !== 'kept') {
    readingPanel.style.opacity = '0'; readingPanel.style.visibility = 'hidden';
    readingKey = ''; return;
  }
  const words = selectedWords().sort((a, b) => a.pickOrder - b.pickOrder);
  if (!words.length) return;
  const signature = JSON.stringify(words.map(s => s.text));
  if (readingKey !== signature) {
    readingKey = signature;
    readingPanel.replaceChildren();
    const heading = document.createElement('div');
    heading.textContent = 'Possible reading of your path';
    Object.assign(heading.style, { color: '#b34d73', fontSize: '12px', marginBottom: '7px' });
    const body = document.createElement('div');
    body.textContent = composePossibleReading(words);
    readingPanel.append(heading, body);
  }
  if (millis() - phaseStart >= 1900) {
    readingPanel.style.visibility = 'visible'; readingPanel.style.opacity = '1';
  }
}
const drawSideBeforeReading = drawSide;
drawSide = function () {
  drawSideBeforeReading();
  drawPossibleReading();
};

// Interaction revision: hover reveals; click always selects.
let dwellWord = null, dwellStart = 0;
const HOVER_REVEAL_MS = 500;
function updateHoverReveal() {
  const candidate = phase === 'bloom' && !focusCore && millis() > focusCooldown && !dragging && hoverSeed &&
    hoverSeed.kind === 'core' ? hoverSeed : null;
  if (candidate !== dwellWord) { dwellWord = candidate; dwellStart = millis(); }
  if (candidate && millis() - dwellStart >= HOVER_REVEAL_MS) {
    if (!candidate.bloomed) bloomCore(candidate);
    focusCore = candidate; focusStarted = millis();
    dwellWord = null; lastTouch = millis();
  }
}
const drawCloudWithPicking = drawCloud;
drawCloud = function () {
  drawCloudWithPicking();
  updateHoverReveal();
};
mouseReleased = function () {
  if (dragging && !dragMoved && phase === 'bloom') {
    const hit = wordAt(mouseX, mouseY);
    if (hit && hit === pressedWord) {
      hit.picked = !hit.picked;
      if (hit.picked) hit.pickOrder = ++pickSequence;
    }
  }
  dragging = false; dragMoved = false; pressedWord = null;
};
// Remove category names from tooltips as well as the legend.
drawTooltip = function () {
  if (!hoverSeed || dragging) return;
  const s = hoverSeed;
  const action = s.picked ? 'Selected · click to undo' : 'Click to keep · choose as many as you like';
  const rows = s.kind === 'fill' ? [s.text] : [POEM[s.line]];
  push(); textFont('Times New Roman'); textSize(13); textStyle(NORMAL); textAlign(LEFT, TOP);
  const w = Math.max(...rows.map(r => textWidth(r))) + 20, h = rows.length * 20 + 14;
  const x = Math.max(6, Math.min(mouseX + 16, width - w - 6));
  const y = Math.max(6, Math.min(mouseY + 20, height - h - 6));
  fill(255, 245); noStroke(); rect(x, y, w, h);
  fill(80); rows.forEach((r, i) => text(r, x + 10, y + 7 + i * 20)); pop();
};
// Keep the final pattern and its reading together above the lower edge.
CY = function () {
  const t = phase === 'kept' ? easeInOut(constrain((millis() - phaseStart) / 1800, 0, 1)) : 0;
  return height * 0.5 + (finalPatternCenter() - height * 0.5) * t;
};
const buildConstellationFromView = buildConstellation;
buildConstellation = function () {
  buildConstellationFromView();
  fitFinalPattern();
};
function fitFinalPattern() {
  const kept = selectedWords().filter(s => s.toFlat);
  if (!kept.length) return;
  // Retain the frozen projection so resizing never compounds a previous scale.
  for (const s of kept) if (!s.readingLayout) s.readingLayout = { x: s.toFlat.x, y: s.toFlat.y };
  const xs = kept.map(s => s.readingLayout.x), ys = kept.map(s => s.readingLayout.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const labelPad = Math.max(...kept.map(s => wordWidth(s, (s.kind === 'fill' ? 10 : 18) * U * 1.08))) + 36;
  const fit = Math.max(0.001, Math.min(3,
    Math.max(40, width * 0.84 - labelPad) / (Math.max(1, maxX - minX) * U),
    finalPatternHeight() / (Math.max(1, maxY - minY) * U)));
  for (const s of kept) {
    s.toFlat.x = (s.readingLayout.x - (minX + maxX) / 2) * fit;
    s.toFlat.y = (s.readingLayout.y - (minY + maxY) / 2) * fit;
  }
}
const resetBeforeInteraction = resetFlower;
resetFlower = function () {
  for (const s of allWords()) delete s.readingLayout;
  dwellWord = null; dwellStart = 0;
  focusCore = null; focusCamera = {x:0, y:0, zoom:1}; focusCooldown = 0;
  patternPrinter.reset();
  resetBeforeInteraction();
};
const resizeBeforeInteraction = windowResized;
windowResized = function () {
  resizeBeforeInteraction();
  if (phase === 'kept') fitFinalPattern();
};
let selectionGuide = null, guideKey = '';
let guideInteracted = false;
drawSide = function () {
  if (!selectionGuide) {
    selectionGuide = document.createElement('div');
    Object.assign(selectionGuide.style, {
      position: 'fixed', top: '18px', left: '50%', transform: 'translateX(-50%)',
      width: 'min(880px, calc(100vw - 32px))', textAlign: 'center',
      font: '13px/1.6 Times New Roman, serif', color: '#666', pointerEvents: 'none',
      background: 'rgba(255,255,255,0.92)', padding: '7px 10px', boxSizing: 'border-box'
    });
    document.body.appendChild(selectionGuide);
  }
  if (phase === 'reading' || phase === 'intro') guideInteracted = false;
  if (phase === 'bloom' && (selectedWords().length > 0 || dragMoved)) guideInteracted = true;
  const isBloom = phase === 'bloom';
  Object.assign(selectionGuide.style, {
    top: isBloom ? 'auto' : '18px', bottom: isBloom ? '28px' : 'auto',
    fontFamily: isBloom ? 'Times New Roman, serif' : 'Times New Roman, serif',
    background: isBloom ? 'transparent' : 'rgba(255,255,255,0.92)',
    color: '#555', transformOrigin: 'center bottom',
    transition: isBloom ? 'transform 1200ms ease, opacity 1600ms ease' : 'none',
    transform: 'translateX(-50%) scale(' + (isBloom && guideInteracted ? 0.76 : 1) + ')',
    opacity: isBloom && guideInteracted ? '0.32' : '1'
  });
  const key = phase + ':' + patternPrinter.status;
  selectionGuide.style.display = phase === 'bloom' || phase === 'kept' ? 'block' : 'none';
  if (key !== guideKey) {
    guideKey = key; selectionGuide.replaceChildren();
    const main = document.createElement('div'), detail = document.createElement('div'), status = document.createElement('div');
    main.style.color = '#333'; main.style.fontSize = '15px';
    status.style.color = '#b34d73';
    if (phase === 'bloom') {
      main.textContent = 'Click the words that touch you · Drag to turn';
      main.style.fontSize = 'clamp(14px, 1.3vw, 18px)';
      main.style.fontWeight = '400';
      main.style.color = 'inherit';
    } else {
      // main.textContent = 'Your words. Your pattern.';
      // detail.textContent = 'The line keeps your selection order as the words find new positions.';
      // status.textContent = patternPrinter.status === 'simulated' ? 'Your receipt is ready to preview · R to begin again' : patternPrinter.status === 'sent' ? 'Your pattern has been sent to the printer. Take your print · R to begin again' : patternPrinter.status === 'error' ? 'Printing could not be confirmed. Please ask for help · R to begin again' : 'Preparing your print…';
    }
    selectionGuide.append(main, detail, status);
  }
  drawNavigation();
  drawPossibleReading();
  if (readingPanel) {
    Object.assign(readingPanel.style, { position: 'absolute', top: (finalPatternCenter() + finalPatternHeight()/2 + 24) + 'px', bottom: 'auto', maxHeight: 'none', overflowY: 'visible' });
    if (phase === 'kept') {
      fitFinalPattern();
      document.body.style.minHeight = (parseFloat(readingPanel.style.top) + readingPanel.offsetHeight + 24) + 'px';
      if (millis() - phaseStart > 2850) patternPrinter.printOnce(selectedWords().sort((a,b)=>a.pickOrder-b.pickOrder), composePossibleReading(selectedWords().sort((a,b)=>a.pickOrder-b.pickOrder)));
    } else document.body.style.minHeight = '';
  }
};

// Measured caption height reserves real space instead of a fixed 65% offset.
function finalPatternHeight() {
  const caption = readingPanel ? readingPanel.offsetHeight : 180;
  return Math.max(80, Math.min(height * 0.68, height - caption - 110));
}
function finalPatternCenter() { return 40 + finalPatternHeight()/2; }

const patternPrinter = new PatternPrinter();

// A single camera transform keeps every selected connection in the same coordinate space.
let focusCore = null, focusStarted = 0, focusCooldown = 0;
let focusCamera = {x:0, y:0, zoom:1};
const projectWholeView = proj3d;
proj3d = function (p) {
  const point = projectWholeView(p);
  return { ...point,
    x: CX() + (point.x - CX() - focusCamera.x) * focusCamera.zoom,
    y: CY() + (point.y - CY() - focusCamera.y) * focusCamera.zoom,
    k: point.k * Math.min(focusCamera.zoom, 2.5)
  };
};
function updateFocusCamera() {
  if (phase !== 'bloom') return;
  let target = {x:0, y:0, zoom:1};
  if (focusCore) {
    const group = seeds.filter(w => w.line === focusCore.line);
    const pts = group.map(w => projectWholeView(w.pos));
    const minX = Math.min(...pts.map(p=>p.x)), maxX = Math.max(...pts.map(p=>p.x));
    const minY = Math.min(...pts.map(p=>p.y)), maxY = Math.max(...pts.map(p=>p.y));
    const zoom = Math.max(1, Math.min(4, (width-100)/Math.max(80,maxX-minX+160*U), (height-180)/Math.max(80,maxY-minY+70*U)));
    target = {x:(minX+maxX)/2-CX(), y:(minY+maxY)/2-CY(), zoom};
  }
  const t = 1-Math.exp(-Math.min(deltaTime,50)/220);
  for (const key of ['x','y','zoom']) focusCamera[key] += (target[key]-focusCamera[key])*t;
}
let navigation = null;
function drawNavigation() {
  if (!navigation) {
    const bar = document.createElement('nav'); bar.setAttribute('aria-label','Reading navigation');
    Object.assign(bar.style,{position:'fixed',left:'24px',top:'20px',display:'flex',gap:'12px',zIndex:'20'});
    const make = (label, action) => {
      const button=document.createElement('button'); button.textContent=label;
      Object.assign(button.style,{font:'16px "Times New Roman", serif',color:'#333',background:'rgba(255,255,255,.94)',border:'1px solid #d8d0d3',borderRadius:'24px',padding:'9px 20px',cursor:'pointer'});
      button.onclick=action; bar.append(button); return button;
    };
    const back=make('Back',()=>{focusCore=null; focusCooldown=millis()+1100; dwellWord=null; hoverSeed=null; lastHover=null;});
    const finish=make('Finish',()=>{if(phase==='bloom' && selectedWords().length) letGo();});
    const again=make('Reset',()=>resetFlower());
    const entry=document.createElement('div');
    Object.assign(entry.style,{position:'fixed',left:'50%',bottom:'22px',transform:'translateX(-50%)',textAlign:'center',zIndex:'20',background:'rgba(255,255,255,.96)',padding:'6px 20px'});
    const enter=make('Enter',()=>{if((phase==='intro' || phase==='reading') && layoutReady) enterSculpture();});
    const title=document.createElement('h1'); title.textContent='Sonnet 18';
    Object.assign(title.style,{font:'normal clamp(26px, 3.2vw, 48px) "Times New Roman", serif',color:'#333',margin:'0 0 30px',lineHeight:'1.2'});
    const poemTitle=document.createElement('p'); poemTitle.textContent='William Shakespeare · Sonnet 18';
    Object.assign(poemTitle.style,{font:'18px "Times New Roman", serif',color:'#666',margin:'0 0 30px',lineHeight:'1.4'});
    const choices=document.createElement('div');
    Object.assign(choices.style,{display:'flex',gap:'14px',justifyContent:'center',flexWrap:'wrap'});
    const read=make('Read the whole poem',()=>{if(phase==='intro') setPhase('reading');});
    choices.append(enter,read);
    const caption=document.createElement('div'); caption.textContent='Enter the machine’s brain.';
    Object.assign(caption.style,{font:'14px "Times New Roman", serif',color:'#777',marginTop:'8px'});
    entry.append(title,poemTitle,choices,caption); document.body.append(bar,entry);
    navigation={bar,back,finish,again,entry,enter,caption,title,poemTitle,read};
  }
  const n=navigation;
  const intro=phase==='intro';
  n.entry.style.display=intro || phase==='reading'?'block':'none';
  Object.assign(n.entry.style,{top:intro?'50%':'auto',bottom:intro?'auto':'22px',transform:intro?'translate(-50%, -50%)':'translateX(-50%)',width:intro?'min(700px, calc(100vw - 40px))':'auto',boxSizing:'border-box'});
  n.title.style.display=intro?'block':'none';
  n.poemTitle.style.display='none';
  n.read.style.display=intro?'inline-block':'none';
  n.caption.style.display=intro && layoutReady?'none':'block';
  n.enter.disabled=!layoutReady; n.enter.style.opacity=layoutReady?'1':'.4';
  n.caption.textContent=layoutError?'Could not prepare the words. Please reload.':layoutReady?'Enter the machine’s brain.':'Preparing the machine’s brain…';
  n.back.style.display=phase==='bloom' && focusCore?'block':'none';
  n.finish.style.display=phase==='bloom'?'block':'none';
  n.finish.disabled=!selectedWords().length; n.finish.style.opacity=n.finish.disabled?'.35':'1';
  n.again.style.display=phase==='kept'?'block':'none';
  n.again.disabled=!['sent','error','simulated'].includes(patternPrinter.status);
  n.again.style.opacity=n.again.disabled?'.35':'1';
}

// Exhibition loop: confirmed submission -> 30 seconds without input -> animated standby.
const RESULT_IDLE_MS = 30000;
let resultIdleSince = null;
let lastPointerPosition = null;
function recordExhibitionActivity(event) {
  if (event.type === 'pointermove') {
    const point = {x:event.clientX, y:event.clientY};
    const changed = !lastPointerPosition || point.x !== lastPointerPosition.x || point.y !== lastPointerPosition.y;
    lastPointerPosition = point;
    if (!changed) return;
  }
  if (phase === 'standby') {
    resetFlower();
    return;
  }
  if (phase === 'kept' && patternPrinter.status === 'sent') resultIdleSince = millis();
}
function enterStandby() {
  resetFlower();
  for (const word of seeds) {
    word.picked = false; word.state = 'on'; word.grow = 1; word.bloomed = true; word.flash = 0;
  }
  for (const word of fillers) {
    word.picked = false; word.state = 'on'; word.a = 1; word.bloomed = true;
  }
  setPhase('standby');
}
function updateExhibitionLoop() {
  if (phase === 'kept' && patternPrinter.status === 'sent') {
    if (resultIdleSince === null) resultIdleSince = millis();
    if (millis() - resultIdleSince >= RESULT_IDLE_MS) enterStandby();
  } else resultIdleSince = null;
  if (phase === 'standby') {
    rotY += Math.min(deltaTime, 50) * 0.00012;
    rotX = Math.sin(millis() * 0.00016) * 0.16;
  }
}
const setupBeforeExhibition = setup;
setup = function () {
  setupBeforeExhibition();
  for (const type of ['pointermove','pointerdown','wheel','keydown']) {
    document.addEventListener(type, recordExhibitionActivity, {passive:true});
  }
};
const resetBeforeExhibition = resetFlower;
resetFlower = function () {
  resultIdleSince = null;
  dragging = false; dragMoved = false;
  resetBeforeExhibition();
};
