// SantaCode 2026 (@liren0907) — Aurora Kaohsiung Love River Bay Sky Island
// Pure Zero-Dependency TypeScript (Deno zero-permission sandbox & Node 22+ compatible)
// Procedural 2.5D/3D HDR ASCII Graphics Engine:
//   - Optical Sky & Lighting: Receiver-seeded dual-ribbon Aurora Borealis, crescent moon,
//     starfield, moonlit cloud sea, volumetric HDR bloom, ACES Filmic tone mapping & snow
//   - Elevated (~17 deg) 3D Elliptical Kaohsiung Love River Bay Sky Island:
//     * Back-Left  : True Axial Hexagonal-SDF Kaohsiung Music Center (音浪塔) in rainbow
//                    blue/violet/magenta/cyan/gold honeycomb lighting + glass Sea Sound Hall
//     * Mid-Left   : Buffer-sampled Love River Bay mirror lagoon reflecting rainbow KMC,
//                    spilling off the curved front-left cliff into a luminous starry waterfall
//     * Front-Right: Towering conical LED light-waterfall Christmas Tree on a curved golden
//                    plinth with 3D golden orb topper, neon "Merry Christmas" sign, blazing
//                    golden archway tunnel, gifts, stone promenade & curved white railings
//     * Underside  : 3D faceted basalt hanging crags, 3 levitating mini crag shards, and
//                    5 embedded GDG 4-color glowing energy crystal clusters
//   - RLE 24-bit TrueColor ANSI encoder (zero external dependencies)

type GlobalWithCli = typeof globalThis & {
  Deno?: { args?: readonly string[] };
  process?: { argv?: readonly string[] };
};

type Vec3 = readonly [number, number, number];
type Rgb = readonly [number, number, number];

interface AuroraPalette {
  readonly name: string;
  readonly low: Vec3;
  readonly mid: Vec3;
  readonly high: Vec3;
  readonly skyTop: Vec3;
  readonly skyMid: Vec3;
}

interface Cell {
  ch: string;
  fg: Rgb | null;
  bg: Rgb | null;
}

const g = globalThis as GlobalWithCli;
const rawReceiver = (g.Deno?.args?.[0] ?? g.process?.argv?.[2]) || "gdg-friend";
const receiver =
  rawReceiver.replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 24) || "gdg-friend";

// ---------------------------------------------------------------------------
// 1. Deterministic Hash (FNV-1a) & Mulberry32 PRNG keyed by @receiver
// ---------------------------------------------------------------------------
let seedHash = 0x811c9dc5;
for (let i = 0; i < receiver.length; i++) {
  seedHash ^= receiver.charCodeAt(i);
  seedHash = Math.imul(seedHash, 0x01000193) >>> 0;
}
const islandSerial = (seedHash & 0xffff).toString(16).toUpperCase().padStart(4, "0");

let prng = (seedHash ^ 0x20261225) >>> 0;
const rand = (): number => {
  prng = (prng + 0x6d2b79f5) >>> 0;
  let t = Math.imul(prng ^ (prng >>> 15), 1 | prng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 0x100000000;
};

// ---------------------------------------------------------------------------
// 2. Vector Math, ACES Filmic Tone Mapping & Deterministic Hash Helpers
// ---------------------------------------------------------------------------
const clamp = (v: number, lo: number, hi: number): number =>
  v < lo ? lo : v > hi ? hi : v;
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstep = (e0: number, e1: number, x: number): number => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const add3 = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul3 = (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s];
const dot3 = (a: Vec3, b: Vec3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mix3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
  mix(a[2], b[2], t),
];
const norm3 = (a: Vec3): Vec3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

const aces = (x: number): number => {
  const v = Math.max(0, x);
  const m = (v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14);
  return Math.pow(clamp(m, 0, 1), 1 / 2.2);
};
const qStep = (v: number, step: number): number =>
  clamp(Math.round((v * 255) / step) * step, 0, 255);
const toRgb = (c: Vec3, step = 6): Rgb => [
  qStep(aces(c[0]), step),
  qStep(aces(c[1]), step),
  qStep(aces(c[2]), step),
];
const scaleRgb = (c: Rgb, s: number, step = 6): Rgb => [
  clamp(Math.round((c[0] * s) / step) * step, 0, 255),
  clamp(Math.round((c[1] * s) / step) * step, 0, 255),
  clamp(Math.round((c[2] * s) / step) * step, 0, 255),
];

const hash2 = (x: number, y: number, salt = 0): number => {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ (seedHash + salt);
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return (h >>> 0) / 0x100000000;
};

// ---------------------------------------------------------------------------
// 3. HDR Framebuffer Setup (152 x 52 -> 1888 x 1168 Widescreen PNG)
// ---------------------------------------------------------------------------
const W = 152;
const H = 52;
const ASPECT = 20 / 12; // 1 row visually equals 1.667 columns

const hdrBuf: Vec3[] = new Array(W * H);
const chBuf: string[] = new Array(W * H).fill(" ");
const fgBoostBuf = new Float32Array(W * H).fill(1.26);
const bgDimBuf = new Float32Array(W * H).fill(0.76);
const layerBuf = new Uint8Array(W * H); // 0=sky, 1=rock, 2=kmc, 3=hall, 4=water, 5=plaza, 6=tree, 7=waterfall

const setPx = (
  x: number,
  y: number,
  col: Vec3,
  ch: string,
  layer: number,
  fgBoost = 1.28,
  bgDim = 0.74
): void => {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix <= 0 || ix >= W - 1 || iy <= 0 || iy >= H - 4) return;
  const idx = iy * W + ix;
  hdrBuf[idx] = col;
  chBuf[idx] = ch;
  layerBuf[idx] = layer;
  fgBoostBuf[idx] = fgBoost;
  bgDimBuf[idx] = bgDim;
};

const addGlow = (
  cx: number,
  cy: number,
  radius: number,
  glowCol: Vec3,
  power: number,
  maxY = H - 5
): void => {
  const rx = Math.ceil(radius * ASPECT);
  const ry = Math.ceil(radius);
  for (let dy = -ry; dy <= ry; dy++) {
    for (let dx = -rx; dx <= rx; dx++) {
      const ix = Math.round(cx + dx);
      const iy = Math.round(cy + dy);
      if (ix <= 0 || ix >= W - 1 || iy <= 0 || iy > maxY) continue;
      const d = Math.hypot(dx / ASPECT, dy);
      if (d > radius) continue;
      const w = Math.pow(1 - d / radius, 2.0) * power;
      const idx = iy * W + ix;
      hdrBuf[idx] = add3(hdrBuf[idx], mul3(glowCol, w));
    }
  }
};

// ---------------------------------------------------------------------------
// 4. Layer 0: Plan A Cinematic Aurora Borealis, Crescent Moon & Horizon Sky
// ---------------------------------------------------------------------------
const AURORA_PALETTES: readonly AuroraPalette[] = [
  {
    name: "BOREAL EMERALD",
    low: [0.06, 0.90, 0.48],
    mid: [0.12, 0.66, 0.95],
    high: [0.55, 0.20, 0.95],
    skyTop: [0.006, 0.010, 0.028],
    skyMid: [0.014, 0.024, 0.056],
  },
  {
    name: "POLAR GOLD",
    low: [0.16, 0.86, 0.54],
    mid: [0.96, 0.72, 0.18],
    high: [0.90, 0.28, 0.44],
    skyTop: [0.008, 0.008, 0.024],
    skyMid: [0.020, 0.016, 0.048],
  },
  {
    name: "ARCTIC SAPPHIRE",
    low: [0.10, 0.84, 0.98],
    mid: [0.24, 0.48, 1.00],
    high: [0.82, 0.24, 0.88],
    skyTop: [0.005, 0.009, 0.032],
    skyMid: [0.014, 0.024, 0.064],
  },
  {
    name: "SOLSTICE ROSE",
    low: [0.14, 0.90, 0.62],
    mid: [0.95, 0.34, 0.58],
    high: [0.46, 0.24, 0.96],
    skyTop: [0.009, 0.007, 0.028],
    skyMid: [0.022, 0.015, 0.052],
  },
];
const aurora = AURORA_PALETTES[seedHash % AURORA_PALETTES.length];
const auroraPhase = rand() * Math.PI * 2;

const MOON_DIR = norm3([-0.55, 0.305, -0.778]);
const MOON_CUT = norm3([-0.522, 0.321, -0.793]);
const SKY_FOV = 1.62;

// Track crisp foreground stars separately so they float cleanly over the sky bg with zero box artifacts!
const starCharBuf: string[] = new Array(W * H).fill("");
const starColBuf: (Vec3 | null)[] = new Array(W * H).fill(null);

for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const idx = y * W + x;
    const su = ((x + 0.5) / W - 0.5) * 2.0 * ((W * (1 / ASPECT)) / (H - 4));
    const sv = (0.5 - (y + 0.5) / (H - 4)) * 2.0;
    const rd = norm3([su, sv, -SKY_FOV]);

    // Deep velvet cosmic midnight sky transitioning gently to soft twilight sapphire at bottom
    let col = mix3(aurora.skyMid, aurora.skyTop, smoothstep(-0.35, 0.42, rd[1]));
    let ch = " ";

    // Soft Laputa-style high-altitude Sea of Clouds drifting beneath & behind the 17° elevated sky island
    const az = Math.atan2(rd[0], -rd[2]);
    const cloudTop =
      -0.29 +
      0.024 * Math.sin(az * 3.2 + 0.8) +
      0.015 * Math.cos(az * 6.8 - 1.1) +
      0.008 * Math.sin(az * 12.5 + 0.3);
    const cloudBand = smoothstep(cloudTop + 0.065, cloudTop - 0.035, rd[1]);
    if (cloudBand > 0.02) {
      const billow =
        0.55 +
        0.45 * Math.sin(az * 9.5 + rd[1] * 24.0 + 0.7) * Math.cos(az * 5.0 - 0.4);
      const crest = smoothstep(cloudTop + 0.032, cloudTop - 0.006, rd[1]) *
        smoothstep(cloudTop - 0.095, cloudTop - 0.006, rd[1]);
      const cloudCol = mix3([0.026, 0.046, 0.112], [0.11, 0.19, 0.34], billow * 0.75 + crest * 0.45);
      col = mix3(col, add3(cloudCol, mul3(aurora.low, crest * 0.08)), cloudBand * 0.76);
      if (crest > 0.44 && billow > 0.64) ch = "~";
      else if (cloudBand > 0.56 && billow > 0.74) ch = ".";
    }

    // Sculpted dual-ribbon Plan A Aurora Borealis curtains sweeping across the upper sky!
    if (rd[1] > -0.06) {
      const ux = rd[0] / (Math.max(0.08, rd[1] + 0.14) + 0.42);
      const wave1 =
        0.18 +
        0.082 * Math.sin(ux * 1.65 + auroraPhase) +
        0.034 * Math.sin(ux * 3.8 - auroraPhase * 0.7);
      const band1 = Math.exp(-Math.pow((rd[1] - wave1) * 14.5, 2));
      const curtain1 =
        (0.52 + 0.48 * Math.sin(ux * 12.0 + rd[1] * 10.0 + auroraPhase)) *
        (0.72 + 0.28 * Math.sin(ux * 26.0 - auroraPhase * 1.4));

      const wave2 =
        0.31 +
        0.068 * Math.cos(ux * 1.4 - auroraPhase * 0.85) +
        0.028 * Math.sin(ux * 3.4 + auroraPhase * 1.1);
      const band2 = Math.exp(-Math.pow((rd[1] - wave2) * 16.5, 2));
      const curtain2 = 0.54 + 0.46 * Math.cos(ux * 10.5 - rd[1] * 8.0);

      // Frame KMC & Christmas Tree cleanly while sweeping boldly across both wings
      const wingMask = 0.46 + 0.54 * smoothstep(0.12, 0.48, Math.abs(rd[0]));
      const a1 = mix3(aurora.low, aurora.mid, smoothstep(0.08, 0.28, rd[1]));
      const a2 = mix3(aurora.mid, aurora.high, smoothstep(0.20, 0.42, rd[1]));
      const aur1 = band1 * curtain1 * 0.58 * wingMask;
      const aur2 = band2 * curtain2 * 0.40 * wingMask;
      col = add3(col, mul3(a1, aur1));
      col = add3(col, mul3(a2, aur2));

      const lumA = aur1 + aur2;
      if (lumA > 0.34) ch = "~";
      else if (lumA > 0.20) ch = ":";
      else if (lumA > 0.11) ch = ".";
    }

    // Crisp luminous golden-silver crescent moon with tight atmospheric halo (no grey wash!)
    const moonDot = dot3(rd, MOON_DIR);
    const moonTightHalo =
      Math.pow(Math.max(0, moonDot), 260) * 0.46 +
      Math.pow(Math.max(0, moonDot), 950) * 0.85;
    col = add3(col, mul3([1.05, 0.90, 0.54], moonTightHalo));

    if (moonDot > 0.9966) {
      const cutDot = dot3(rd, MOON_CUT);
      if (cutDot < 0.9974) {
        const edgeMask =
          smoothstep(0.9966, 0.9972, moonDot) * (1 - smoothstep(0.9969, 0.9974, cutDot));
        if (edgeMask > 0.15) {
          col = add3(col, mul3([2.35, 2.08, 1.32], 0.35 + edgeMask * 0.85));
          ch = edgeMask > 0.72 ? "*" : edgeMask > 0.40 ? "+" : ":";
        }
      }
    }

    // Pinpoint twinkling stars recorded into separate foreground overlay (no boxy tiles!)
    const sp = hash2(x, y, 71);
    if (sp > 0.988 && rd[1] > cloudTop + 0.04 && ch === " ") {
      const sb = 0.65 + ((sp - 0.988) / 0.012) * 1.15;
      starColBuf[idx] = mul3([1.15, 1.08, 0.92], sb);
      starCharBuf[idx] = sp > 0.9968 ? "*" : sp > 0.993 ? "+" : ".";
    }

    hdrBuf[idx] = col;
    chBuf[idx] = ch;
    layerBuf[idx] = 0;
    fgBoostBuf[idx] = 1.28;
    bgDimBuf[idx] = 0.88;
  }
}

// ---------------------------------------------------------------------------
// 5. Layer 1: Elevated (~17 deg) 3D Elliptical Floating Sky Island + Basalt Crag
//    True bird's-eye elliptical plateau (back rim curves up behind KMC & Tree,
//    front rim arcs down toward viewer) with sculpted 3D basalt underside and
//    embedded GDG 4-color glowing levitation crystal clusters!
// ---------------------------------------------------------------------------
const ISL_CX = 76;
const ISL_CY = 29.5;
const DECK_RX = 53.0; // Island spans x = 23 .. 129
const DECK_RY = 7.6; // ~17-degree elevated bird's-eye foreshortened ellipse!
const KMC_BASE_Y = 27; // Back-left waterfront terrace (Z-depth further back!)
const TREE_CX = 100;
const TREE_BOT_Y = 33; // Front-right golden promenade (Z-depth 6 rows closer!)
const wavePhase = (seedHash % 360) * (Math.PI / 180);

const deckSpanAt = (x: number): number => {
  const u = (x - ISL_CX) / DECK_RX;
  return Math.abs(u) >= 1.0 ? 0 : DECK_RY * Math.sqrt(1 - u * u);
};
const deckBackY = (x: number): number => ISL_CY - deckSpanAt(x);
const deckFrontY = (x: number): number => ISL_CY + deckSpanAt(x);

// Curved diagonal Love River Bay quay line dividing Lagoon (left) & Golden Plaza (right)
const shoreXAt = (y: number): number => {
  const ey = clamp((y - ISL_CY) / DECK_RY, -1, 1);
  return 77.5 - ey * 9.0 + Math.sin(ey * 2.6) * 2.2;
};

// Organic multi-stalactite hanging basalt crag emerging directly below the curved front arc!
const islandBottomAt = (x: number): number => {
  const u = (x - ISL_CX) / DECK_RX;
  if (Math.abs(u) >= 1.0) return ISL_CY;
  const bowl = Math.sqrt(Math.max(0, 1 - u * u));
  const crags =
    1.35 * Math.sin(x * 0.25 + 0.4) +
    0.85 * Math.cos(x * 0.52 - 1.1) +
    0.45 * Math.sin(x * 0.92);
  return Math.min(46.2, deckFrontY(x) + 1.5 + bowl * 6.0 + crags * bowl);
};

// Subtle magical anti-gravity aura glowing beneath the tilted sky island into the cloud sea
addGlow(ISL_CX - 6, 42.5, 11.0, aurora.low, 0.14, H - 5);
addGlow(TREE_CX, 35.5, 9.5, [0.98, 0.68, 0.22], 0.16, H - 5);

const KEY_LIGHT = norm3([-0.56, -0.62, 0.55]);
const GDG_CRYSTALS: readonly (readonly [number, number, Vec3])[] = [
  [56, 40, [2.35, 0.28, 0.24]], // Google Red
  [70, 42, [0.24, 0.84, 2.45]], // Google Blue
  [85, 41, [2.40, 1.78, 0.16]], // Google Yellow
  [100, 39, [0.20, 2.15, 0.72]], // Google Green
  [113, 37, [0.28, 0.92, 2.35]], // Sapphire accent
];

for (let x = ISL_CX - Math.floor(DECK_RX) + 1; x <= ISL_CX + Math.floor(DECK_RX) - 1; x++) {
  const frontY = deckFrontY(x);
  const botY = islandBottomAt(x);
  const topY = Math.floor(frontY);
  for (let y = topY; y <= Math.floor(botY); y++) {
    const u = (x - ISL_CX) / DECK_RX;
    const v = clamp((y - frontY) / Math.max(1.2, botY - frontY), 0, 1);

    // Multi-frequency faceted basalt normal wrapping around the curved 3D oval underside
    const hRock = hash2(x, y, 404);
    const facet =
      Math.cos(x * 0.34 + y * 0.55) * 0.42 +
      Math.sin(x * 0.72 - y * 0.40) * 0.24;
    const n = norm3([u * 0.84 + facet, 0.26 + v * 0.58, Math.sqrt(Math.max(0.08, 1 - u * u))]);
    const ndl = Math.max(0, dot3(n, KEY_LIGHT));
    const strata = 0.82 + 0.18 * Math.sin((y - frontY) * 1.9 + Math.sin(x * 0.22) * 1.6);

    // Warm cliff-crust rim directly beneath the curved oval deck edge -> deep dark basalt below
    const isCrustRim = y <= topY + 1;
    const baseRock: Vec3 = isCrustRim
      ? [0.22, 0.16, 0.14]
      : mix3([0.11, 0.13, 0.22], [0.045, 0.062, 0.118], v);

    let col = mul3(baseRock, (0.34 + ndl * 1.12) * strata);

    // Local bounce light spilling over the curved oval rim from Golden Tree (right) & KMC (left)
    if (y <= topY + 4) {
      const topFalloff = Math.pow(clamp(1 - (y - frontY) / 4.2, 0, 1), 1.6);
      if (x >= 72 && x <= 125) {
        const treeProx = Math.exp(-Math.pow((x - TREE_CX) / 22, 2));
        col = add3(col, mul3([0.68, 0.44, 0.12], topFalloff * treeProx * 0.68));
      } else if (x >= 26 && x <= 71) {
        const kmcProx = Math.exp(-Math.pow((x - 48) / 18, 2));
        col = add3(col, mul3([0.24, 0.32, 0.58], topFalloff * kmcProx * 0.45));
      }
    }

    // Focused aurora rim highlight along the lower hanging stalactite faces only
    const auroraRim = Math.pow(clamp(v, 0, 1), 2.9) * (0.28 + Math.max(0, facet) * 0.22);
    col = add3(col, mul3(aurora.low, auroraRim));

    // Embedded GDG 4-color glowing crystalline prism clusters + local basalt bounce light!
    let crystalKind = 0; // 0=none, 1=core, 2=facet
    for (const [cx, cy, cCol] of GDG_CRYSTALS) {
      const dx = (x - cx) / ASPECT;
      const dy = y - cy;
      const diamond = Math.abs(dx) * 1.15 + Math.abs(dy);
      const d = Math.hypot(dx, dy);
      if (diamond < 0.72) {
        col = add3(cCol, [0.45, 0.45, 0.45]);
        crystalKind = 1;
        break;
      } else if (diamond < 1.38) {
        col = mul3(cCol, 0.82);
        crystalKind = 2;
        break;
      } else if (d < 4.6) {
        const w = Math.pow(1 - d / 4.6, 2.3) * 0.42;
        col = add3(col, mul3(cCol, w));
      }
    }

    const isBottomEdge = y >= Math.floor(botY);
    const ch =
      crystalKind === 1
        ? "*"
        : crystalKind === 2
        ? (x % 2 === 0 ? "/" : "\\")
        : isBottomEdge
        ? (u < 0 ? "\\" : "/")
        : isCrustRim
        ? (u < -0.45 ? "\\" : u > 0.45 ? "/" : "=")
        : ndl > 0.56 && facet > 0.1
        ? "#"
        : facet > 0.18
        ? "="
        : hRock > 0.62
        ? "%"
        : hRock > 0.28
        ? ":"
        : ".";

    setPx(
      x,
      y,
      col,
      ch,
      1,
      crystalKind > 0 ? 1.40 : 1.24,
      crystalKind === 1 ? 0.68 : 0.78
    );
  }
}

// 3 Sculpted Mini Floating Crag Shards (asymmetric oval-top + tapered stalactite tip + tiny crystal!)
const shards: readonly (readonly [number, number, number, number, Vec3])[] = [
  [15, 34, 5.2, 3.6, [0.30, 0.90, 2.35]], // Left floating crag (GDG Blue glint)
  [137, 32, 5.6, 3.8, [2.35, 1.75, 0.25]], // Upper-right floating crag (Gold glint)
  [129, 39, 3.6, 2.5, [0.22, 2.05, 0.76]], // Lower-right floating crag (GDG Green glint)
];
for (const [sx, sy, halfW, depth, glintCol] of shards) {
  for (let dy = -1; dy <= Math.ceil(depth); dy++) {
    const t = clamp((dy + 1) / (depth + 1), 0, 1);
    const span = dy < 0 ? halfW * 0.78 : halfW * Math.pow(1 - t, 0.85);
    const shift = Math.sin(dy * 1.4 + sx) * 0.45;
    for (let dx = -Math.ceil(span); dx <= Math.ceil(span); dx++) {
      if (Math.abs(dx - shift) > span) continue;
      const isTop = dy <= 0;
      const isTip = dy >= Math.floor(depth);
      const isGlint = dy === 1 && Math.abs(dx) <= 0.5;
      let col: Vec3;
      let ch: string;
      if (isGlint) {
        col = glintCol;
        ch = "*";
      } else if (isTop) {
        col = add3([0.16, 0.20, 0.30], mul3(aurora.low, 0.14));
        ch = "=";
      } else {
        const shade = 0.65 - t * 0.35 + (dx < 0 ? 0.25 : 0);
        col = mul3([0.11, 0.14, 0.23], shade);
        col = add3(col, mul3(aurora.low, t * 0.14));
        ch = isTip ? "v" : dx < 0 ? "#" : ":";
      }
      setPx(sx + dx, sy + dy, col, ch, 1, isGlint ? 1.38 : 1.22, 0.78);
    }
  }
}

// ---------------------------------------------------------------------------
// 6. Layer 2: Base Tilted Elliptical Island Top Deck (Back Shoreline + Plaza + Bay)
//    Rendered BEFORE the heroes so the curving back shore wraps naturally behind
//    both KMC and the Christmas Tree, creating authentic 3D俯視 depth!
// ---------------------------------------------------------------------------
for (let y = Math.floor(ISL_CY - DECK_RY); y <= Math.ceil(ISL_CY + DECK_RY); y++) {
  for (let x = ISL_CX - Math.floor(DECK_RX); x <= ISL_CX + Math.floor(DECK_RX); x++) {
    const ex = (x - ISL_CX) / DECK_RX;
    const ey = (y - ISL_CY) / DECK_RY;
    const r = Math.hypot(ex, ey);
    if (r > 1.0) continue;

    const sx = shoreXAt(y);
    const isOuterBackRim = r > 0.89 && ey < -0.10;

    if (isOuterBackRim) {
      // Sleek curved distant harbor rim wrapping smoothly along the back oval arc with pinpoint lights!
      const hLit = hash2(x, y, 521);
      const isLamp = hLit > 0.72;
      const col: Vec3 = isLamp
        ? [1.55, 1.24, 0.62]
        : [0.16, 0.21, 0.34];
      const ch = isLamp ? "*" : ex < -0.25 ? "/" : ex > 0.25 ? "\\" : "-";
      setPx(x, y, col, ch, 5, isLamp ? 1.38 : 1.20, 0.76);
    } else if (x >= sx) {
      // Right-Front Golden Stone Promenade with radial elliptical paving perspective!
      const distTree = Math.hypot((x - TREE_CX) / (ASPECT * 1.9), (y - TREE_BOT_Y) * 1.25);
      const warmFalloff = Math.exp(-distTree * 0.12);
      const brightCore = Math.exp(-distTree * 0.38);
      // Perspective-curved paving arcs following the tilted oval island!
      const isArcJoint = Math.abs((r * 7.5) % 1.0 - 0.5) > 0.43;
      const isRadialJoint = Math.abs(Math.atan2(ey, ex) * 14) % 1.0 > 0.88;
      const isQuayEdge = x - sx < 1.3;

      // Gently cool & darken the far back-right rim for natural depth falloff
      const backDepth = smoothstep(-0.20, -0.95, ey);
      let col = mix3([0.15, 0.12, 0.17], [1.14, 0.78, 0.28], clamp(warmFalloff * 0.96, 0, 1));
      col = add3(col, mul3([1.50, 1.14, 0.46], brightCore * 0.74));
      col = mix3(col, [0.16, 0.16, 0.24], backDepth * 0.52);
      if (isQuayEdge) {
        col = mix3(col, [1.22, 1.08, 0.78], 0.52);
      } else if (isArcJoint || isRadialJoint) {
        col = mul3(col, 0.82);
      }

      const ch = isQuayEdge
        ? "/"
        : brightCore > 0.36
        ? "="
        : isArcJoint
        ? "-"
        : isRadialJoint
        ? ":"
        : ".";
      setPx(x, y, col, ch, 5, 1.20, 0.80);
    } else {
      // Left-Front Love River Bay Lagoon base water (reflections painted after KMC!)
      const col: Vec3 = mix3([0.015, 0.044, 0.122], [0.028, 0.072, 0.168], 1 - r);
      setPx(x, y, col, "~", 4, 1.20, 0.80);
    }
  }
}

// ---------------------------------------------------------------------------
// 7. Layer 3 (Back-Left Terrace): TRUE AXIAL HEXAGONAL-SDF KAOHSIUNG MUSIC CENTER!
//    Positioned 6 rows further back in Z-depth (base y = 27) overlooking the curved bay!
// ---------------------------------------------------------------------------
const inKmcTower = (x: number, y: number): boolean => {
  if (y < 7 || y >= KMC_BASE_Y || x < 29 || x > 63) return false;
  if (y <= 17) {
    const t = (y - 7) / 10;
    const leftEdge = mix(49, 39, t) - (y > 12 ? 2 : 0);
    const rightEdge = y < 12 ? mix(56, 62, (y - 7) / 5) : mix(62, 58, (y - 12) / 5);
    return x >= leftEdge && x <= rightEdge;
  }
  const t = (y - 17) / (KMC_BASE_Y - 17);
  const leftStep = y < 22 ? 35 - (y - 17) * 0.7 : 30 - (y - 22) * 0.35;
  const rightEdge = mix(58, 50, t);
  return x >= leftStep && x <= rightEdge;
};

const SQRT3 = Math.sqrt(3);
const sampleHexGrid = (
  x: number,
  y: number,
  hexScale: number
): { readonly edgeDist: number; readonly cellHash: number } => {
  const ang = -0.20;
  const px = (x - 47) / ASPECT;
  const py = y - 17;
  const rx = (px * Math.cos(ang) - py * Math.sin(ang)) / hexScale;
  const ry = (px * Math.sin(ang) + py * Math.cos(ang)) / hexScale;

  const fq = (SQRT3 / 3) * rx - (1 / 3) * ry;
  const fr = (2 / 3) * ry;
  const fs = -fq - fr;

  let rq = Math.round(fq);
  let rr = Math.round(fr);
  const rs = Math.round(fs);
  const dq = Math.abs(rq - fq);
  const dr = Math.abs(rr - fr);
  const ds = Math.abs(rs - fs);
  if (dq > dr && dq > ds) rq = -rr - rs;
  else if (dr > ds) rr = -rq - rs;

  const hx = SQRT3 * (rq + rr * 0.5);
  const hy = 1.5 * rr;
  const ax = Math.abs(rx - hx);
  const ay = Math.abs(ry - hy);
  const hexD = Math.max(ax, ax * 0.5 + ay * (SQRT3 * 0.5));
  return { edgeDist: hexD / (SQRT3 * 0.5), cellHash: hash2(rq + 40, rr + 40, 313) };
};

// Render Rainbow-Lit Hexagonal Kaohsiung Music Center High Tower on Back-Left Deck!
for (let y = 7; y < KMC_BASE_Y; y++) {
  for (let x = 29; x <= 63; x++) {
    if (!inKmcTower(x, y)) continue;

    const isUpperCrown = y <= 18 && x >= 41;
    const hex = sampleHexGrid(x, y, isUpperCrown ? 1.95 : 1.48);
    const u = clamp((x - 29) / 34, 0, 1);
    const v = clamp((y - 7) / 20, 0, 1);

    let paletteCol: Vec3;
    if (isUpperCrown) {
      const distCore = Math.hypot((x - 53) / ASPECT, y - 13);
      if (distCore < 3.2) {
        paletteCol = mix3([1.95, 0.34, 0.88], [2.15, 1.58, 0.45], clamp(distCore / 3.2, 0, 1));
      } else if (x < 48 && y < 15) {
        paletteCol = [0.22, 1.58, 1.38];
      } else if (hex.cellHash > 0.72) {
        paletteCol = [0.25, 1.38, 1.98];
      } else {
        paletteCol = [2.18, 1.60, 0.42];
      }
    } else if (u < 0.38) {
      paletteCol = mix3([0.16, 0.65, 2.0], [0.20, 1.38, 1.88], 1 - v);
    } else if (u < 0.64) {
      paletteCol = mix3([1.60, 0.25, 1.40], [0.70, 0.24, 1.88], v);
    } else {
      paletteCol = mix3([0.24, 1.58, 1.48], [1.48, 0.45, 0.98], hex.cellHash);
    }

    const isOuterSilhouette =
      !inKmcTower(x - 1, y) || !inKmcTower(x + 1, y) || !inKmcTower(x, y - 1);
    const isHexFrame = hex.edgeDist > 0.68;
    const isHexCenter = hex.edgeDist < 0.34;

    let col: Vec3;
    let ch: string;
    if (isOuterSilhouette) {
      col = mix3(paletteCol, [0.95, 0.98, 1.0], 0.45);
      ch = !inKmcTower(x, y - 1) ? "=" : "/";
    } else if (isHexFrame) {
      col = mul3(mix3(paletteCol, [1.2, 1.25, 1.35], 0.30), 0.95);
      ch = isUpperCrown ? "#" : "+";
    } else if (isHexCenter) {
      col = mul3(paletteCol, isUpperCrown ? 0.28 : 0.36);
      ch = "o";
    } else {
      col = mul3(paletteCol, 0.72);
      ch = ":";
    }

    setPx(x, y, col, ch, 2, 1.30, 0.74);
  }
}

addGlow(51, 13, 7.5, [0.75, 0.55, 0.24], 0.20, KMC_BASE_Y - 1);
addGlow(38, 22, 6.5, [0.42, 0.16, 0.78], 0.22, KMC_BASE_Y - 1);

// Curved Silver-Glass Sea Sound Concert Hall (海音館, x = 50..81, y = 20..26)
for (let x = 50; x <= 81; x++) {
  const t = (x - 50) / 31;
  const roofY = Math.round(21 - Math.sin(t * Math.PI) * 1.4);
  for (let y = roofY; y < KMC_BASE_Y; y++) {
    const isRoof = y === roofY;
    const isMullion = (x - 50) % 4 === 0;
    const isFloorLine = y === 24 || y === 26;
    const isWarmLobby = y >= 25 && x % 3 !== 0;
    let col: Vec3;
    let ch: string;
    if (isRoof) {
      col = [0.70, 0.78, 0.92];
      ch = "=";
    } else if (isWarmLobby) {
      col = [1.48, 1.18, 0.62];
      ch = "+";
    } else if (isMullion) {
      col = [0.42, 0.52, 0.68];
      ch = "|";
    } else if (isFloorLine) {
      col = [0.48, 0.60, 0.76];
      ch = "-";
    } else {
      col = [0.10, 0.15, 0.24];
      ch = ":";
    }
    setPx(x, y, col, ch, 3, 1.22, 0.78);
  }
}

// Crisp silver-lit waterfront pier deck anchoring KMC & Sea Sound Hall along y = 27
for (let x = 28; x <= 81; x++) {
  const ex = (x - ISL_CX) / DECK_RX;
  const ey = (KMC_BASE_Y - ISL_CY) / DECK_RY;
  if (Math.hypot(ex, ey) > 0.96) continue;
  const isPost = x % 6 === 0;
  setPx(x, KMC_BASE_Y, isPost ? [1.22, 1.16, 0.95] : [0.55, 0.64, 0.78], isPost ? "+" : "=", 3, 1.26, 0.74);
}

// ---------------------------------------------------------------------------
// 8. Layer 4: Expansive Bird's-Eye Love River Bay Mirror Lagoon + Curved Railings + Waterfall
//    Now 9-10 rows deep inside the curved oval basin, shimmering with KMC's rainbow reflection!
// ---------------------------------------------------------------------------
for (let y = KMC_BASE_Y + 1; y <= Math.ceil(ISL_CY + DECK_RY); y++) {
  const depth = y - KMC_BASE_Y; // 1..10 rows of real perspective water!
  const srcY = clamp(Math.round(KMC_BASE_Y - 1 - depth * 1.95), 8, KMC_BASE_Y - 1);
  const sxLim = shoreXAt(y);
  const fade = clamp(0.88 - depth * 0.055, 0.36, 0.88);

  for (let x = ISL_CX - Math.floor(DECK_RX); x < Math.floor(sxLim); x++) {
    const ex = (x - ISL_CX) / DECK_RX;
    const ey = (y - ISL_CY) / DECK_RY;
    const r = Math.hypot(ex, ey);
    if (r > 0.99) continue;

    // Sleek curved front-left stone seawall rim around the oval bay (breaks open at the waterfall!)
    const isFrontRim = r > 0.935 && ey > 0.15;
    if (isFrontRim && !(x >= 38 && x <= 46)) {
      setPx(
        x,
        y,
        [0.34, 0.42, 0.56],
        ex < -0.35 ? "\\" : "=",
        1,
        1.26,
        0.74
      );
      continue;
    }

    const ripple = Math.sin(y * 1.85 + x * 0.22 + wavePhase) * (0.55 + depth * 0.20);
    const sampleX = clamp(Math.round(x + ripple), 1, W - 2);
    const srcCol = hdrBuf[srcY * W + sampleX];
    const shimmer = 0.74 + 0.26 * Math.sin(x * 0.62 + y * 2.0 + wavePhase);
    const waterBase: Vec3 = [0.015, 0.046, 0.125];
    let reflCol = mix3(waterBase, mul3(srcCol, shimmer), fade * 0.86);

    // Subtle warm golden light bounce spilling across the water near the right-hand plaza quay!
    const distQuay = sxLim - x;
    if (distQuay < 8) {
      const qGlow = Math.pow(1 - distQuay / 8, 2.0) * 0.42;
      reflCol = add3(reflCol, mul3([1.15, 0.80, 0.28], qGlow));
    }

    const lum = aces(reflCol[0]) * 0.21 + aces(reflCol[1]) * 0.72 + aces(reflCol[2]) * 0.07;
    const ch = lum > 0.46 ? "=" : Math.abs(ripple) > 0.62 ? "~" : "-";
    setPx(x, y, reflCol, ch, 4, 1.26, 0.76);
  }
}

// Curved White Waterfront Railings along the oval front-right rim & diagonal Love River quay!
for (let x = 72; x <= 125; x++) {
  const fy = Math.round(deckFrontY(x)) - 1;
  const ex = (x - ISL_CX) / DECK_RX;
  const ey = (fy - ISL_CY) / DECK_RY;
  if (Math.hypot(ex, ey) > 1.02) continue;
  const isPost = x % 5 === 0;
  const ch = isPost ? "(" : ex > 0.55 ? "/" : "-";
  setPx(x, fy, isPost ? [1.32, 1.24, 1.02] : [0.86, 0.80, 0.68], ch, 5, 1.30, 0.72);
}
for (let y = 28; y <= 35; y++) {
  const qx = Math.round(shoreXAt(y));
  const isPost = y % 2 === 0;
  setPx(qx, y, isPost ? [1.32, 1.24, 1.02] : [0.88, 0.82, 0.68], isPost ? "(" : "/", 5, 1.30, 0.72);
}

// Cascading Luminous Love River Starry Waterfall spilling over the CURVED front-left cliff arc!
const WF_X0 = 39;
const WF_X1 = 45;
for (let x = WF_X0 - 4; x <= WF_X1 + 4; x++) {
  const crestY = Math.round(deckFrontY(clamp(x, WF_X0, WF_X1))) - 1;
  for (let y = crestY; y <= 46; y++) {
    const t = clamp((y - crestY) / Math.max(1, 46 - crestY), 0, 1);
    const spread = t > 0.65 ? Math.round((t - 0.65) * 11) : 0;
    if (x < WF_X0 - spread || x > WF_X1 + spread) continue;
    const h = hash2(x, y, 808);
    const isCrest = y <= crestY + 1;
    const isMist = y >= 43;
    const isCore = x >= WF_X0 + 1 && x <= WF_X1 - 1;
    let col: Vec3;
    let ch: string;
    if (isCrest) {
      col = [1.10, 1.50, 1.72];
      ch = "~";
    } else if (isMist) {
      const mFade = clamp(1 - Math.abs(x - 42) / (4 + spread), 0.14, 1) * (1 - (y - 43) * 0.22);
      col = mul3(mix3([0.42, 0.96, 1.18], aurora.low, 0.22), mFade * 1.18);
      ch = h > 0.62 ? "~" : h > 0.28 ? "." : "*";
    } else {
      col = isCore
        ? mix3([0.34, 0.96, 1.32], [1.28, 1.48, 1.62], h * 0.68)
        : [0.18, 0.72, 1.10];
      ch = h > 0.64 ? "|" : h > 0.34 ? ":" : "~";
    }
    setPx(x, y, col, ch, 7, 1.34, isMist ? 0.42 : 0.72);
  }
}
addGlow(42, 44, 5.5, [0.36, 0.92, 1.22], 0.36, H - 5);

// ---------------------------------------------------------------------------
// 9. Layer 6 (Foreground Right-Center Hero): GIANT KAOHSIUNG LED CHRISTMAS TREE!
//    Stands 6 rows closer to the viewer on a curved elliptical golden plinth!
// ---------------------------------------------------------------------------
const TREE_TOP_Y = 8;
const TREE_MAX_HALF_W = 13.8;

addGlow(TREE_CX, 5.4, 5.2, [1.55, 1.08, 0.26], 0.56, KMC_BASE_Y);
addGlow(TREE_CX, 31.0, 9.5, [1.55, 1.04, 0.28], 0.44, H - 5);

// Curved 3D Elliptical Stepped Golden Plinth matching the 17-degree bird's-eye deck!
// Kept compact (y = 32..34) so a generous 2-row golden promenade + curved railing glows in front!
for (let dy = -1; dy <= 1; dy++) {
  for (let dx = -15; dx <= 15; dx++) {
    const d = Math.hypot(dx / 15.0, dy / 1.45);
    if (d > 1.0) continue;
    const isOuter = d > 0.78;
    const isFrontStep = dy === 1;
    const col: Vec3 = isFrontStep
      ? [1.38, 0.96, 0.28]
      : isOuter
      ? [1.98, 1.44, 0.46]
      : [1.62, 1.12, 0.32];
    const ch = isOuter ? (dx < -9 ? "\\" : dx > 9 ? "/" : "=") : isFrontStep ? "-" : "=";
    setPx(TREE_CX + dx, TREE_BOT_Y + dy, col, ch, 6, 1.32, 0.72);
  }
}

// Conical LED Light-Waterfall Christmas Tree Body (y = 8..32)
for (let y = TREE_TOP_Y; y < TREE_BOT_Y; y++) {
  const t = (y - TREE_TOP_Y) / (TREE_BOT_Y - TREE_TOP_Y);
  const halfW = 0.8 + t * TREE_MAX_HALF_W;
  const rInt = Math.ceil(halfW);

  for (let dx = -rInt; dx <= rInt; dx++) {
    const absDx = Math.abs(dx);
    if (absDx > halfW) continue;
    const x = TREE_CX + dx;
    const u = dx / Math.max(0.5, halfW);

    // Dual-Rib Glowing Golden Archway Tunnel at Tree Base (y = 26..32)!
    const archDx = (x - TREE_CX) / 5.6;
    const archDy = (y - 32.6) / 5.6;
    const archR = Math.hypot(archDx, archDy);
    if (y >= 26 && archR <= 1.06) {
      if (archR >= 0.76) {
        const deg = ((Math.atan2(archDy, archDx) * 180) / Math.PI + 360) % 180;
        const ch = deg < 26 || deg >= 154 ? "|" : deg < 68 ? "/" : deg < 112 ? "=" : "\\";
        setPx(x, y, [2.65, 2.05, 0.60], ch, 6, 1.38, 0.68);
      } else if (archR >= 0.44 && archR <= 0.56) {
        setPx(x, y, [1.95, 1.32, 0.34], ":", 6, 1.32, 0.42);
      } else {
        const isSpoke = Math.abs(dx) === 0 || (Math.abs(dx) === 3 && y >= 29);
        const innerCol: Vec3 = isSpoke ? [1.45, 0.88, 0.24] : [0.38, 0.18, 0.05];
        setPx(x, y, innerCol, Math.abs(dx) === 0 ? "|" : isSpoke ? ":" : ".", 6, 1.25, 0.62);
      }
      continue;
    }

    const isOuterRim = absDx >= halfW - 1.1;
    const hVal = hash2(x, y, 911);
    const strandWave = Math.sin(u * 13.5 + t * 4.8);
    const sparkle = hVal > 0.86;

    let col: Vec3;
    let ch: string;
    if (y === TREE_TOP_Y && dx === 0) {
      // Symmetrical centered golden neck joining the 3D Orb Topper to the tree spire!
      col = [2.55, 2.08, 0.72];
      ch = "|";
    } else if (isOuterRim) {
      col = [2.28, 1.70, 0.44];
      ch = dx < 0 ? "/" : "\\";
    } else if (sparkle) {
      col = [2.45, 2.25, 1.60];
      ch = "*";
    } else if (Math.abs(u) < 0.24 || (hVal > 0.42 && hVal < 0.64)) {
      col = mix3([1.48, 0.98, 0.22], [2.28, 1.80, 0.52], hVal);
      ch = hVal > 0.54 ? ":" : "+";
    } else if (strandWave > 0.15) {
      col = mix3([1.38, 0.16, 0.16], [2.18, 0.34, 0.22], hVal);
      ch = hVal > 0.5 ? "o" : "*";
    } else {
      col = mix3([0.14, 0.95, 0.32], [0.42, 1.58, 0.48], hVal);
      ch = hVal > 0.5 ? "+" : "^";
    }

    const cylShade = 0.72 + 0.38 * Math.sqrt(Math.max(0, 1 - u * u));
    setPx(x, y, mul3(col, cylShade), ch, 6, 1.32, 0.70);
  }
}

// Glowing 3D Golden Wireframe Orb Lantern Topper (cx = 99, y = 3..7)
const ORB_Y = 5.4;
const ORB_R = 2.15;
for (let y = 3; y <= 8; y++) {
  for (let x = TREE_CX - 4; x <= TREE_CX + 4; x++) {
    const d = Math.hypot((x - TREE_CX) / ASPECT, y - ORB_Y);
    if (d > ORB_R) continue;
    const isRim = d >= ORB_R - 0.55;
    const isCross = Math.abs(x - TREE_CX) <= 0.5 || Math.abs(y - ORB_Y) <= 0.4;
    const col: Vec3 = isRim
      ? [2.55, 2.02, 0.58]
      : isCross
      ? [2.60, 2.40, 1.50]
      : [1.58, 1.04, 0.24];
    setPx(x, y, col, isRim ? "o" : isCross ? "+" : "=", 6, 1.36, 0.74);
  }
}

// Two Crisp Ribbon-Wrapped Festive Gift Boxes beside the Golden Plinth!
const drawGift = (gx: number, gy: number, bodyCol: Vec3): void => {
  const ribCol: Vec3 = [2.35, 1.85, 0.45];
  for (let dy = 0; dy < 2; dy++) {
    for (let dx = 0; dx < 5; dx++) {
      const isRib = dx === 2 || (dy === 0 && dx !== 0 && dx !== 4);
      const ch = dx === 0 ? "[" : dx === 4 ? "]" : dx === 2 ? "|" : dy === 0 ? "=" : "#";
      setPx(gx + dx, gy + dy, isRib ? ribCol : bodyCol, ch, 6, 1.32, 0.70);
    }
  }
  setPx(gx + 2, gy - 1, ribCol, "*", 6, 1.38, 0.60);
};
drawGift(80, 32, [1.85, 0.22, 0.26]);
drawGift(115, 31, [0.22, 1.15, 2.15]);

// Gentle 3D Suspended Snowflakes added to foreground overlay (seamless over sky bg — no grey boxes!)
for (let i = 0; i < 40; i++) {
  const sx = 4 + Math.floor(rand() * (W - 8));
  const sy = 3 + Math.floor(rand() * 38);
  const idx = sy * W + sx;
  if (layerBuf[idx] === 0 && chBuf[idx] === " " && starCharBuf[idx] === "") {
    const bright = 0.85 + rand() * 0.75;
    starColBuf[idx] = [bright * 0.96, bright * 1.04, bright * 1.22];
    starCharBuf[idx] = rand() > 0.6 ? "*" : "+";
  }
}

// ---------------------------------------------------------------------------
// 9. Convert HDR Buffer -> Grid + Neon Tree Signs, Telemetry & Luxury Gold Frame
// ---------------------------------------------------------------------------
const grid: Cell[][] = Array.from({ length: H }, () =>
  Array.from({ length: W }, () => ({ ch: " ", fg: null, bg: null }))
);

for (let y = 1; y < H - 4; y++) {
  for (let x = 1; x < W - 1; x++) {
    const idx = y * W + x;
    const col = hdrBuf[idx] ?? [0.005, 0.007, 0.018];
    const ch = chBuf[idx];
    const step = layerBuf[idx] === 0 ? 8 : 6;
    const rgb = toRgb(col, step);
    const bg = scaleRgb(rgb, bgDimBuf[idx], step);
    if (layerBuf[idx] === 0 && starCharBuf[idx] !== "" && starColBuf[idx] !== null) {
      grid[y][x] = {
        ch: starCharBuf[idx],
        fg: toRgb(starColBuf[idx]!, 6),
        bg,
      };
    } else {
      const fg = ch === " " ? null : scaleRgb(rgb, fgBoostBuf[idx], step);
      grid[y][x] = { ch, fg, bg };
    }
  }
}

const putText = (
  x: number,
  y: number,
  text: string,
  fg: Rgb,
  bg: Rgb | null = null
): void => {
  for (let i = 0; i < text.length; i++) {
    const px = x + i;
    if (px > 0 && px < W - 1 && y > 0 && y < H - 1) {
      grid[y][px] = { ch: text[i], fg, bg: bg ?? grid[y][px].bg };
    }
  }
};

// Crisp Luminous Neon "Merry Christmas" Sign Mounted on the Tree
// Uses warm dark-amber backing so pure white letters pop cleanly off the LED tree!
const treeSignBg: Rgb = [54, 24, 8];
const putNeonSign = (cx: number, y: number, text: string, fg: Rgb): void => {
  const x0 = Math.round(cx - text.length / 2);
  for (let i = 0; i < text.length; i++) {
    if (text[i] === " ") continue;
    putText(x0 + i, y, text[i], fg, treeSignBg);
  }
};
putNeonSign(TREE_CX, 16, "Merry", [255, 255, 255]);
putNeonSign(TREE_CX, 17, "Christmas", [255, 255, 255]);

// Bottom greeting banner
const goldC: Rgb = [252, 222, 114];
const bannerBg: Rgb = [10, 12, 22];
for (let y = H - 4; y < H - 1; y++) {
  for (let x = 1; x < W - 1; x++) {
    grid[y][x] = { ch: " ", fg: null, bg: bannerBg };
  }
}
for (let x = 2; x < W - 2; x++) {
  const ch = x === 2 || x === W - 3 ? "+" : x % 8 === 0 ? "*" : "-";
  grid[H - 4][x] = {
    ch,
    fg: ch === "*" ? goldC : [112, 90, 48],
    bg: bannerBg,
  };
}

const line1 = `* * *  MERRY CHRISTMAS 2026, @${receiver}!  --  KAOHSIUNG LOVE RIVER BAY SKY ISLAND  * * *`;
putText(
  Math.max(2, Math.floor((W - line1.length) / 2)),
  H - 3,
  line1.slice(0, W - 4),
  [255, 228, 126],
  bannerBg
);

const line2 = `AURORA BOREALIS  |  HEX-SHADED KMC  |  GOLDEN ARCHWAY LED TREE  |  STARRY WATERFALL & GDG CRYSTALS  |  #${islandSerial}`;
putText(
  Math.max(2, Math.floor((W - line2.length) / 2)),
  H - 2,
  line2.slice(0, W - 4),
  [184, 216, 248],
  bannerBg
);

// Luxury Gold Frame
const frameBg: Rgb = [14, 16, 26];
const frameGold: Rgb = [238, 194, 80];
const frameDim: Rgb = [110, 90, 48];
for (let x = 1; x < W - 1; x++) {
  const c = x % 6 === 0 ? frameGold : frameDim;
  grid[0][x] = { ch: "=", fg: c, bg: frameBg };
  grid[H - 1][x] = { ch: "=", fg: c, bg: frameBg };
}
for (let y = 1; y < H - 1; y++) {
  const c = y % 4 === 0 ? frameGold : frameDim;
  grid[y][0] = { ch: "|", fg: c, bg: frameBg };
  grid[y][W - 1] = { ch: "|", fg: c, bg: frameBg };
}
grid[0][0] = { ch: "+", fg: frameGold, bg: frameBg };
grid[0][W - 1] = { ch: "+", fg: frameGold, bg: frameBg };
grid[H - 1][0] = { ch: "+", fg: frameGold, bg: frameBg };
grid[H - 1][W - 1] = { ch: "+", fg: frameGold, bg: frameBg };

const headerTag = `[ * SANTACODE 2026 :: KAOHSIUNG LOVE RIVER BAY SKY ISLAND (TS) :: #${islandSerial} * ]`;
const hx = Math.floor((W - headerTag.length) / 2);
for (let i = 0; i < headerTag.length; i++) {
  grid[0][hx + i] = { ch: headerTag[i], fg: [255, 234, 144], bg: frameBg };
}

// ---------------------------------------------------------------------------
// 10. Emit YAML Frontmatter + RLE-Compressed 24-bit TrueColor ANSI Output
// ---------------------------------------------------------------------------
console.log("---");
console.log('title: "極光愛河灣天空浮島 — 高流蜂巢 × 金拱門聖誕樹 (TS)"');
console.log(
  `to_message: "嗨 @${receiver}！送上 ${aurora.name} 極光下的高雄愛河灣天空浮島 #${islandSerial}，祝 2027 零 Bug！"`
);
console.log('theme: "gold"');
console.log("---");

const sameRgb = (a: Rgb | null, b: Rgb | null): boolean =>
  a === b || (a !== null && b !== null && a[0] === b[0] && a[1] === b[1] && a[2] === b[2]);

for (let y = 0; y < H; y++) {
  let out = "";
  let curFg: Rgb | null = null;
  let curBg: Rgb | null = null;

  for (let x = 0; x < W; x++) {
    const cell = grid[y][x];
    const targetFg = cell.ch === " " ? null : cell.fg;
    const targetBg = cell.bg;

    if ((curFg !== null && targetFg === null) || (curBg !== null && targetBg === null)) {
      out += "\x1b[0m";
      curFg = null;
      curBg = null;
    }

    const codes: string[] = [];
    if (targetFg && !sameRgb(curFg, targetFg)) {
      codes.push(`38;2;${targetFg[0]};${targetFg[1]};${targetFg[2]}`);
      curFg = targetFg;
    }
    if (targetBg && !sameRgb(curBg, targetBg)) {
      codes.push(`48;2;${targetBg[0]};${targetBg[1]};${targetBg[2]}`);
      curBg = targetBg;
    }
    if (codes.length > 0) out += `\x1b[${codes.join(";")}m`;
    out += cell.ch;
  }

  if (curFg !== null || curBg !== null) out += "\x1b[0m";
  console.log(out);
}
