// SantaCode 2026 - GDG Kaohsiung Procedural 3D Holiday Card by @AndyAWD
// Pure zero-dependency JavaScript (Deno zero-permission sandbox & Node 22+ compatible)
// Local test: node 2026/submissions/AndyAWD/card.js gdg-friend

const rawReceiver =
  (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "gdg-friend";
const receiver =
  rawReceiver.replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 24) || "gdg-friend";

// 1. Deterministic FNV-1a Hash + Mulberry32 PRNG keyed by receiver ID
let hash = 0x811c9dc5;
for (let i = 0; i < receiver.length; i++) {
  hash ^= receiver.charCodeAt(i);
  hash = Math.imul(hash, 0x01000193) >>> 0;
}
const receiverTag = (hash & 0xffff).toString(16).toUpperCase().padStart(4, "0");

let rngState = (hash ^ 0x20261225) >>> 0;
const rand = () => {
  rngState = (rngState + 0x6d2b79f5) >>> 0;
  let t = Math.imul(rngState ^ (rngState >>> 15), 1 | rngState);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 0x100000000;
};

// 2. Canvas Grid & Color Helpers (100x38 -> 1264x888 PNG; cell aspect ratio 12x20)
const W = 100;
const H = 38;
const ASPECT = 20 / 12;

const clampByte = (v) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);
const lerp = (a, b, t) => a + (b - a) * t;
const mixRgb = (c1, c2, t) => [
  clampByte(lerp(c1[0], c2[0], t)),
  clampByte(lerp(c1[1], c2[1], t)),
  clampByte(lerp(c1[2], c2[2], t)),
];
const addRgb = (c1, c2, weight = 1) => [
  clampByte(c1[0] + c2[0] * weight),
  clampByte(c1[1] + c2[1] * weight),
  clampByte(c1[2] + c2[2] * weight),
];

const grid = Array.from({ length: H }, () =>
  Array.from({ length: W }, () => ({
    ch: " ",
    fg: null,
    bg: null,
    bold: false,
    z: -999,
  }))
);

const inBounds = (x, y) => x >= 0 && x < W && y >= 0 && y < H;

const setCell = (x, y, ch, fg, opts = {}) => {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (!inBounds(ix, iy)) return;
  const z = opts.z ?? 0;
  const cell = grid[iy][ix];
  if (z < cell.z) return;
  cell.z = z;
  if (ch !== null && ch !== undefined) cell.ch = ch;
  if (fg !== undefined) cell.fg = fg;
  if (opts.bg !== undefined) cell.bg = opts.bg;
  if (opts.bold !== undefined) cell.bold = opts.bold;
};

const addBgGlow = (cx, cy, radius, glowRgb, intensity) => {
  const rx = Math.ceil(radius * ASPECT);
  const ry = Math.ceil(radius);
  for (let dy = -ry; dy <= ry; dy++) {
    for (let dx = -rx; dx <= rx; dx++) {
      const ix = Math.round(cx + dx);
      const iy = Math.round(cy + dy);
      if (ix <= 0 || ix >= W - 1 || iy <= 0 || iy >= H - 1) continue;
      const dist = Math.hypot(dx / ASPECT, dy);
      if (dist > radius) continue;
      const falloff = Math.pow(1 - dist / radius, 2) * intensity;
      const cell = grid[iy][ix];
      const baseBg = cell.bg ?? [16, 7, 11];
      cell.bg = addRgb(baseBg, glowRgb, falloff);
      if (cell.fg && cell.ch !== " ") {
        cell.fg = addRgb(cell.fg, glowRgb, falloff * 0.65);
      }
    }
  }
};

const drawText = (x, y, text, fg, opts = {}) => {
  for (let i = 0; i < text.length; i++) {
    setCell(x + i, y, text[i], fg, opts);
  }
};

const drawLine = (x0, y0, x1, y1, chFn, fgFn, z = -40) => {
  let dx = Math.abs(x1 - x0);
  let dy = Math.abs(y1 - y0);
  let sx = x0 < x1 ? 1 : -1;
  let sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;
  let x = x0;
  let y = y0;
  let step = 0;
  while (true) {
    const ch = typeof chFn === "function" ? chFn(x, y, step) : chFn;
    const fg = typeof fgFn === "function" ? fgFn(x, y, step) : fgFn;
    if (ch) setCell(x, y, ch, fg, { z });
    if (x === x1 && y === y1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      x += sx;
    }
    if (e2 < dx) {
      err += dx;
      y += sy;
    }
    step++;
  }
};

// 3. Sky Backdrop Gradient (y = 1..23, crimson-midnight atmosphere) + Starfield & Snow
const SKY_TOP = [16, 7, 13];
const SKY_HORIZON = [46, 17, 29];
const WATER_TOP = [18, 12, 22];
const WATER_BOTTOM = [11, 7, 13];

for (let y = 1; y <= 23; y++) {
  const t = Math.pow((y - 1) / 22, 1.3);
  const bg = mixRgb(SKY_TOP, SKY_HORIZON, t);
  for (let x = 1; x < W - 1; x++) {
    grid[y][x].bg = bg;
    grid[y][x].z = -100;
  }
}

for (let y = 25; y <= 32; y++) {
  const t = (y - 25) / 7;
  const bg = mixRgb(WATER_TOP, WATER_BOTTOM, t);
  for (let x = 1; x < W - 1; x++) {
    grid[y][x].bg = bg;
    grid[y][x].z = -100;
  }
}

// Starfield & gentle falling snow
for (let y = 1; y <= 22; y++) {
  for (let x = 2; x < W - 2; x++) {
    const p = rand();
    if (p > 0.992) {
      setCell(x, y, "*", [255, 232, 170], { z: -90, bold: true });
    } else if (p > 0.984) {
      setCell(x, y, "+", [235, 210, 225], { z: -90 });
    } else if (p > 0.968) {
      setCell(x, y, ".", [165, 132, 156], { z: -90 });
    } else if (p > 0.957 && y > 3) {
      setCell(x, y, "'", [195, 215, 240], { z: -90 });
    }
  }
}

// 4. Personalized Receiver Constellation (top-left, x = 5..30, y = 2..8)
const starAnchorCount = 5 + (hash % 2);
const cStars = [];
for (let i = 0; i < starAnchorCount; i++) {
  const sx = 5 + Math.floor((i * 23) / Math.max(1, starAnchorCount - 1) + (rand() - 0.5) * 2);
  const sy = 2 + Math.floor(rand() * 5.2);
  cStars.push([Math.max(4, Math.min(30, sx)), Math.max(2, Math.min(7, sy))]);
}
for (let i = 0; i < cStars.length - 1; i++) {
  const [x0, y0] = cStars[i];
  const [x1, y1] = cStars[i + 1];
  const dx = x1 - x0;
  const dy = y1 - y0;
  const segChar =
    Math.abs(dy) <= 1 ? "-" : (dx * dy > 0 ? "\\" : "/");
  drawLine(
    x0,
    y0,
    x1,
    y1,
    (lx, ly, step) => {
      if ((lx === x0 && ly === y0) || (lx === x1 && ly === y1)) return null;
      return step % 2 === 0 ? "." : segChar;
    },
    [138, 154, 198],
    -70
  );
}
for (let i = 0; i < cStars.length; i++) {
  const [sx, sy] = cStars[i];
  const ch = i === 0 || i === cStars.length - 1 ? "*" : "+";
  const col = i % 2 === 0 ? [255, 232, 136] : [180, 224, 255];
  setCell(sx, sy, ch, col, { z: -60, bold: true });
}
drawText(4, 8, `CONSTELLATION #${receiverTag}`, [192, 152, 168], { z: -65 });

// 5. GDG Official Four-Color < > Emblem (Capsule SDF + 3D Cylindrical Shading, top-right)
// Left '<': Red top-right bar + Blue bottom-right bar (Blue overlaps Red at apex)
// Right '>': Yellow bottom-left bar + Green top-left bar (Green overlaps Yellow at apex)
const gdgSegments = [
  { ax: 75.0, ay: 5.0, bx: 80.2, by: 2.0, base: [234, 67, 53], hi: [255, 146, 134], ch: "/", z: -48 },
  { ax: 75.0, ay: 5.0, bx: 80.2, by: 8.0, base: [66, 133, 244], hi: [148, 200, 255], ch: "\\", z: -47 },
  { ax: 87.8, ay: 8.0, bx: 93.0, by: 5.0, base: [249, 171, 0], hi: [255, 228, 120], ch: "/", z: -48 },
  { ax: 87.8, ay: 2.0, bx: 93.0, by: 5.0, base: [52, 168, 83], hi: [122, 238, 154], ch: "\\", z: -47 },
];

const capsuleDist = (px, py, ax, ay, bx, by) => {
  const vx = (bx - ax) / ASPECT;
  const vy = by - ay;
  const wx = (px - ax) / ASPECT;
  const wy = py - ay;
  const len2 = vx * vx + vy * vy;
  const t = len2 > 0 ? Math.max(0, Math.min(1, (wx * vx + wy * vy) / len2)) : 0;
  const cx = wx - t * vx;
  const cy = wy - t * vy;
  return Math.hypot(cx, cy);
};

for (const seg of gdgSegments) {
  addBgGlow((seg.ax + seg.bx) * 0.5, (seg.ay + seg.by) * 0.5, 3.6, seg.base, 0.24);
}

const capsuleRadius = 0.92;
for (let y = 1; y <= 9; y++) {
  for (let x = 72; x <= 96; x++) {
    for (const seg of gdgSegments) {
      const dist = capsuleDist(x, y, seg.ax, seg.ay, seg.bx, seg.by);
      if (dist > capsuleRadius) continue;
      const h = Math.sqrt(Math.max(0, 1 - (dist / capsuleRadius) ** 2));
      const fg = mixRgb(seg.base, seg.hi, 0.2 + h * 0.8);
      const cellBg = mixRgb(grid[y][x].bg ?? [18, 8, 14], seg.base, 0.28 + h * 0.22);
      setCell(x, y, seg.ch, fg, { z: seg.z, bg: cellBg, bold: true });
    }
  }
}
drawText(77, 9, "GDG KAOHSIUNG", [218, 210, 224], { z: -45, bold: true });

// 6. Midground Left: Kaohsiung 85 Sky Tower (x = 7..27, y = 9..23)
const draw85Tower = () => {
  const cx = 17;
  // Aviation warning beacon & spire
  setCell(cx, 9, "*", [255, 84, 84], { z: -20, bold: true });
  setCell(cx, 10, "|", [228, 175, 130], { z: -20 });
  setCell(cx, 11, "|", [215, 160, 120], { z: -20 });
  // Crown / pyramidal upper body (y = 12..14)
  const crownRows = [
    [12, "/^\\", 1],
    [13, "/###\\", 2],
    [14, "/#####\\", 3],
  ];
  for (const [y, txt, half] of crownRows) {
    for (let i = 0; i < txt.length; i++) {
      const ch = txt[i];
      const isEdge = i === 0 || i === txt.length - 1;
      const col = isEdge ? [208, 152, 138] : [132, 92, 104];
      setCell(cx - half + i, y, ch, col, { z: -20, bg: [34, 18, 28] });
    }
  }
  // Upper unified torso (y = 15..18, width 13 -> x = 11..23)
  for (let y = 15; y <= 18; y++) {
    for (let x = 11; x <= 23; x++) {
      const isWall = x === 11 || x === 23;
      const isRib = x === 14 || x === 20;
      const lit = !isWall && !isRib && rand() > 0.42;
      const ch = isWall ? "|" : isRib ? ":" : lit ? (rand() > 0.5 ? "#" : "+") : ".";
      const col = isWall
        ? [196, 146, 136]
        : lit
        ? [255, 210, 122]
        : [92, 62, 78];
      setCell(x, y, ch, col, { z: -20, bg: [30, 16, 26], bold: lit });
    }
  }
  // Signature twin-leg void of the "Gao" character silhouette (y = 19..23)
  for (let y = 19; y <= 23; y++) {
    const legHalf = y >= 22 ? 6 : 5;
    for (let x = cx - 8; x <= cx + 8; x++) {
      const dist = Math.abs(x - cx);
      if (dist < 3) continue; // central archway open to sky
      if (dist > legHalf + 2) continue;
      const outerWall = dist === legHalf + 2;
      const innerWall = dist === 3;
      const isWall = outerWall || innerWall;
      const lit = !isWall && rand() > 0.38;
      const ch = isWall
        ? "|"
        : y === 19
        ? "_"
        : lit
        ? (rand() > 0.45 ? "=" : "+")
        : ".";
      const col = isWall
        ? [188, 140, 132]
        : lit
        ? [255, 206, 118]
        : [86, 58, 74];
      setCell(x, y, ch, col, { z: -20, bg: [28, 15, 25], bold: lit });
    }
  }
  // Archway lintel highlight
  drawText(cx - 2, 19, "_____", [230, 178, 145], { z: -19, bg: [30, 16, 26] });
};
draw85Tower();

// 7. Midground Right: Kaohsiung Music Center (Hexagonal Wave Towers) & Great Harbor Bridge (x = 70..96, y = 15..23)
const drawHarborLandmarks = () => {
  // Great Harbor Bridge cable-stayed mast & diagonal cables (x = 71..84)
  const mastX = 76;
  for (let y = 16; y <= 22; y++) {
    setCell(mastX, y, "|", [240, 212, 196], { z: -22, bold: true });
  }
  setCell(mastX, 15, "^", [255, 224, 150], { z: -22, bold: true });
  // Stay cables radiating left and right
  for (let i = 1; i <= 5; i++) {
    drawLine(mastX, 16 + Math.floor(i / 2), mastX - i - 1, 22, "/", [185, 138, 155], -25);
    drawLine(mastX, 16 + Math.floor(i / 2), mastX + i + 1, 22, "\\", [185, 138, 155], -25);
  }
  // Bridge deck
  for (let x = 69; x <= 84; x++) {
    setCell(x, 22, "=", [238, 186, 154], { z: -20, bold: true });
    if (x % 3 === 0) setCell(x, 23, "|", [150, 108, 120], { z: -21 });
  }

  // Kaohsiung Music Center twin geometric towers (x = 85..96, y = 15..23)
  const drawWaveTower = (tx, topY, halfW, accent) => {
    for (let y = topY; y <= 23; y++) {
      const span = Math.min(halfW, 1 + Math.floor((y - topY) * 0.85));
      for (let dx = -span; dx <= span; dx++) {
        const x = tx + dx;
        const isEdgeL = dx === -span;
        const isEdgeR = dx === span;
        let ch = "#";
        let col = accent;
        if (y === topY) {
          ch = "^";
          col = [255, 224, 160];
        } else if (isEdgeL) {
          ch = "/";
          col = [242, 186, 198];
        } else if (isEdgeR) {
          ch = "\\";
          col = [242, 186, 198];
        } else {
          const hex = (x + y) % 2 === 0;
          ch = hex ? "o" : ":";
          col = hex ? accent : [132, 92, 118];
        }
        setCell(x, y, ch, col, { z: -18, bg: [34, 16, 30], bold: (x + y) % 3 === 0 });
      }
    }
  };
  drawWaveTower(88, 16, 3, [145, 212, 245]);
  drawWaveTower(93, 18, 3, [255, 168, 192]);
};
drawHarborLandmarks();

// 8. Hero Centerpiece: 3D Ray-Shaded Layered Christmas Tree (cx = 50, y = 2..23)
const treeCx = 50;
const starY = 3;

// Star halo & 8-ray topper
addBgGlow(treeCx, starY, 5.2, [195, 136, 40], 0.65);
const starRays = [
  [0, -2, "|", [255, 242, 165]],
  [0, -1, "|", [255, 248, 190]],
  [-2, -1, "\\", [255, 220, 120]],
  [2, -1, "/", [255, 220, 120]],
  [-3, 0, "-", [255, 214, 110]],
  [-2, 0, "=", [255, 232, 150]],
  [-1, 0, "<", [255, 245, 185]],
  [0, 0, "*", [255, 255, 220]],
  [1, 0, ">", [255, 245, 185]],
  [2, 0, "=", [255, 232, 150]],
  [3, 0, "-", [255, 214, 110]],
  [-2, 1, "/", [255, 220, 120]],
  [2, 1, "\\", [255, 220, 120]],
];
for (const [dx, dy, ch, col] of starRays) {
  setCell(treeCx + dx, starY + dy, ch, col, { z: 30, bold: true });
}

// 5-tier 3D shaded pine canopy (y = 5..20)
const treeTopY = 5;
const treeBotY = 20;
const tierCount = 5;
const treeHalfWidthAt = (y) => {
  const norm = (y - treeTopY) / (treeBotY - treeTopY); // 0..1
  const tierPos = norm * tierCount;
  const tierIdx = Math.floor(tierPos);
  const inTier = tierPos - tierIdx; // 0..1 within tier
  const baseRadius = 2.0 + norm * 14.5;
  const skirtFlare = Math.pow(inTier, 0.78) * 3.4 - (inTier > 0.88 ? 0.5 : 0);
  return Math.max(1.5, baseRadius + skirtFlare);
};

// Precompute 3D ornament positions (golden angle spiral on front hemisphere)
const ornamentPalette = [
  [255, 88, 92],   // Ruby red
  [255, 218, 94],  // Champagne gold
  [112, 220, 255], // Ice cyan
  [255, 245, 235], // Pearl white
  [255, 148, 86],  // Warm amber
];
const paletteOffset = hash % ornamentPalette.length;
const ornaments = [];
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
for (let k = 0; k < 22; k++) {
  const t = (k + 0.6) / 22;
  const oy = Math.round(lerp(treeTopY + 1, treeBotY - 1, t));
  const r = treeHalfWidthAt(oy) * 0.82;
  const theta = ((k * goldenAngle + (hash % 17) * 0.37) % (Math.PI * 2)) - Math.PI;
  // Project onto front hemisphere (-PI/2 .. PI/2)
  const frontAngle = ((theta % Math.PI) + Math.PI) % Math.PI - Math.PI * 0.5;
  const ox = Math.round(treeCx + Math.sin(frontAngle) * r);
  const oz = Math.cos(frontAngle);
  if (oz > 0.22) {
    const col = ornamentPalette[(k + paletteOffset) % ornamentPalette.length];
    ornaments.push({ x: ox, y: oy, z: oz, col, ch: k % 3 === 0 ? "@" : "o" });
  }
}

// Render 3D pine foliage with multi-light shading (top star + moon + warm harbor rim + ornaments)
const shadeRamp = ",:;~^*#%";
for (let y = treeTopY; y <= treeBotY; y++) {
  const halfW = treeHalfWidthAt(y);
  const normY = (y - treeTopY) / (treeBotY - treeTopY);
  const rInt = Math.ceil(halfW);
  for (let dx = -rInt; dx <= rInt; dx++) {
    const u = dx / halfW; // -1..1 across cone
    if (Math.abs(u) > 1.0) continue;
    const nz = Math.sqrt(Math.max(0.05, 1 - u * u));
    const nx = u * 0.9;
    const ny = -0.35;
    const nLen = Math.hypot(nx, ny, nz);
    const Nx = nx / nLen;
    const Ny = ny / nLen;
    const Nz = nz / nLen;

    // Key light from top-star + upper-left sky & GDG emblem glow, warm rim on right
    const keyDot = Math.max(0, Nx * -0.45 + Ny * -0.58 + Nz * 0.68);
    const topDot = Math.max(0, (1 - normY) * 0.55 * Nz);
    const rimDot = Math.max(0, Nx * 0.72 + Nz * 0.25) * 0.35;

    // Ornament local illumination boost
    let ornBoost = [0, 0, 0];
    let ornScalar = 0;
    for (const orn of ornaments) {
      const dist = Math.hypot((treeCx + dx - orn.x) / ASPECT, y - orn.y);
      if (dist < 2.2) {
        const w = (1 - dist / 2.2) * 0.45;
        ornBoost = addRgb(ornBoost, orn.col, w);
        ornScalar += w;
      }
    }

    const lum = Math.min(1, 0.14 + keyDot * 0.65 + topDot * 0.45 + rimDot + ornScalar * 0.35);
    const isLeftEdge = dx === -rInt || Math.abs(dx + halfW) < 0.75;
    const isRightEdge = dx === rInt || Math.abs(dx - halfW) < 0.75;

    let ch;
    if (isLeftEdge) ch = "/";
    else if (isRightEdge) ch = "\\";
    else {
      const sIdx = Math.min(shadeRamp.length - 1, Math.floor(lum * shadeRamp.length));
      ch = shadeRamp[sIdx];
    }

    const deepPine = [16, 72, 46];
    const brightEmerald = [72, 214, 122];
    const warmHighlight = [178, 245, 138];
    let fg = lum < 0.65
      ? mixRgb(deepPine, brightEmerald, lum / 0.65)
      : mixRgb(brightEmerald, warmHighlight, (lum - 0.65) / 0.35);
    // Add warm starlight near tree top & warm crimson rim on right edge
    if (normY < 0.28) fg = mixRgb(fg, [255, 224, 128], (0.28 - normY) * 1.4);
    fg = addRgb(fg, [255, 118, 96], rimDot * 0.25);
    fg = addRgb(fg, ornBoost, 0.75);

    const pineBg = mixRgb([8, 24, 16], [18, 48, 28], lum * 0.7);
    setCell(treeCx + dx, y, ch, fg, {
      z: Math.round(nz * 10),
      bg: pineBg,
      bold: lum > 0.68,
    });
  }
}

// 3D Z-Buffered Helix Gold & Crimson Garland (3.5 turns around the cone)
const garlandSteps = 260;
const turns = 3.5;
for (let s = 0; s <= garlandSteps; s++) {
  const t = s / garlandSteps;
  const gy = lerp(treeTopY + 0.7, treeBotY - 0.4, t);
  const r = treeHalfWidthAt(gy) * 0.92;
  const angle = t * turns * Math.PI * 2 + 0.4;
  const pz = Math.cos(angle);
  if (pz <= 0.12) continue; // hidden behind the tree cone, keep pine edges clean
  const gx = Math.round(treeCx + Math.sin(angle) * r);
  const iy = Math.round(gy);
  const isCrimsonBead = s % 7 === 0;
  const ch = isCrimsonBead ? "*" : pz > 0.6 ? "=" : "~";
  const baseCol = isCrimsonBead
    ? [255, 92, 102]
    : mixRgb([212, 152, 54], [255, 236, 148], pz);
  setCell(gx, iy, ch, baseCol, { z: 18, bold: pz > 0.5 });
}

// Place 3D ornaments on top of foliage & garland
for (const orn of ornaments) {
  setCell(orn.x, orn.y, orn.ch, orn.col, { z: 22, bold: true });
}

// 9. 3D Shaded Trunk & Gift Boxes (y = 21..23)
for (let y = 21; y <= 23; y++) {
  for (let dx = -2; dx <= 2; dx++) {
    const shade = (dx + 2) / 4; // dark left to warm right highlight
    const ch = Math.abs(dx) === 2 ? "|" : "#";
    const col = mixRgb([112, 68, 38], [186, 126, 72], 1 - shade * 0.7);
    setCell(treeCx + dx, y, ch, col, { z: 5, bg: [32, 18, 12] });
  }
}

const drawGiftBox = (gx, gy, w, bodyCol, ribbonCol) => {
  for (let dy = 0; dy < 2; dy++) {
    for (let dx = 0; dx < w; dx++) {
      const isRibbonV = dx === Math.floor(w / 2);
      const isRibbonH = dy === 0 && !isRibbonV;
      const isEdge = dx === 0 || dx === w - 1;
      const ch = isEdge ? (dx === 0 ? "[" : "]") : isRibbonV ? "|" : isRibbonH ? "=" : "+";
      const col = isRibbonV || isRibbonH ? ribbonCol : bodyCol;
      setCell(gx + dx, gy + dy, ch, col, { z: 8, bg: [28, 12, 18], bold: isRibbonV });
    }
  }
  // Bow on top
  setCell(gx + Math.floor(w / 2), gy - 1, "*", ribbonCol, { z: 9, bold: true });
};
drawGiftBox(treeCx - 11, 22, 5, [242, 88, 92], [255, 224, 112]);
drawGiftBox(treeCx - 17, 22, 5, [92, 206, 245], [255, 242, 210]);
drawGiftBox(treeCx + 6, 22, 5, [76, 206, 128], [255, 216, 98]);
drawGiftBox(treeCx + 12, 22, 5, [248, 134, 88], [255, 242, 210]);

// 10. Kaohsiung Harbor Seawall & Warm Pier Lamps (y = 24)
for (let x = 1; x < W - 1; x++) {
  const isLamp = x % 8 === 4;
  const ch = isLamp ? "*" : "=";
  const col = isLamp ? [255, 226, 130] : [132, 84, 96];
  setCell(x, 24, ch, col, { z: 25, bg: [24, 12, 18], bold: isLamp });
  if (isLamp) addBgGlow(x, 24, 2.2, [120, 82, 32], 0.35);
}

// 11. Real-Time Procedural Harbor Water Reflection (y = 25..32)
// Samples rendered sky/buildings/tree buffer from y = 23 down to y = 7
const wavePhase = (hash % 360) * (Math.PI / 180);
for (let wy = 25; wy <= 32; wy++) {
  const depth = wy - 25; // 0..7
  const srcY = Math.max(4, Math.round(23 - depth * 2.45));
  const fade = Math.max(0.24, 0.78 - depth * 0.075);
  const waterTint = mixRgb(WATER_TOP, WATER_BOTTOM, depth / 7);

  for (let x = 2; x < W - 2; x++) {
    const ripple = Math.sin(wy * 1.45 + x * 0.24 + wavePhase) * (0.65 + depth * 0.28);
    const sx = Math.max(1, Math.min(W - 2, Math.round(x + ripple)));
    const src = grid[srcY][sx];
    const hasLight = src.ch !== " " && src.fg !== null;
    const isNearTree = Math.abs(x - treeCx) < 18;

    if (hasLight && (depth < 6 || (x + wy) % 2 === 0)) {
      const shimmer = 0.75 + 0.25 * Math.sin(x * 0.55 + wy * 1.9 + wavePhase);
      const reflCol = mixRgb(waterTint, src.fg, fade * shimmer);
      const waveCh =
        depth < 2
          ? (src.ch === "*" || src.ch === "o" ? "*" : "=")
          : depth < 5
          ? (Math.abs(ripple) > 0.7 ? "~" : "-")
          : ((x + wy) % 2 === 0 ? ":" : ".");
      setCell(x, wy, waveCh, reflCol, { z: -10, bg: mixRgb(waterTint, src.bg ?? waterTint, 0.35) });
    } else if ((x + wy * 3) % 5 === 0) {
      const baseWaveCol = isNearTree ? [112, 86, 108] : [78, 56, 78];
      setCell(x, wy, (x + wy) % 2 === 0 ? "~" : "-", baseWaveCol, { z: -15 });
    }
  }
}

// 12. Personalized Greeting & Signature Zone (y = 33..36)
for (let x = 1; x < W - 1; x++) {
  grid[33][x].bg = [26, 11, 17];
  grid[34][x].bg = [22, 9, 14];
  grid[35][x].bg = [20, 8, 13];
  grid[36][x].bg = [18, 7, 12];
}

for (let x = 2; x < W - 2; x++) {
  const ch = x === 2 || x === W - 3 ? "+" : x % 6 === 0 ? "*" : "-";
  const col = ch === "*" ? [255, 214, 110] : [132, 68, 82];
  setCell(x, 33, ch, col, { z: 40 });
}

const fortunes = [
  "2027 Fortune: Zero-Bug Deploys & Instant Green CI",
  "2027 Fortune: Clean Architecture & Effortless PR Merges",
  "2027 Fortune: Blazing Fast Builds & Peaceful On-Call Nights",
  "2027 Fortune: Infinite Inspiration & Joyful Pair Coding",
  "2027 Fortune: 100% Test Coverage & Zero Merge Conflicts",
  "2027 Fortune: Crisp Coffee, Smooth Releases & Happy Users",
  "2027 Fortune: Resilient Systems & Brilliant 3D Ideas",
  "2027 Fortune: Type-Safe Dreams & Serene Production Logs",
];
const fortune = fortunes[(hash >>> 4) % fortunes.length];

const banner = `* * *  MERRY CHRISTMAS 2026, @${receiver}!  * * *`;
const bx = Math.max(2, Math.floor((W - banner.length) / 2));
drawText(bx, 34, banner, [255, 224, 122], { z: 50, bold: true });

const fx = Math.max(2, Math.floor((W - fortune.length) / 2));
drawText(fx, 35, fortune, [248, 176, 186], { z: 50 });

const sig = `GDG KAOHSIUNG HARBOR  |  3D PROCEDURAL JS  |  STAR #${receiverTag}  |  BY @AndyAWD`;
const sx = Math.max(2, Math.floor((W - sig.length) / 2));
drawText(sx, 36, sig, [172, 134, 146], { z: 50 });

// 13. Crimson-Gold Postcard Border (x = 0, W-1, y = 0, H-1)
const borderGold = [245, 200, 82];
const borderCrimson = [196, 78, 86];
const borderBg = [28, 11, 18];

for (let x = 1; x < W - 1; x++) {
  const col = x % 4 === 0 ? borderGold : borderCrimson;
  setCell(x, 0, "=", col, { z: 60, bg: borderBg });
  setCell(x, H - 1, "=", col, { z: 60, bg: borderBg });
}
for (let y = 1; y < H - 1; y++) {
  const col = y % 3 === 0 ? borderGold : borderCrimson;
  setCell(0, y, "|", col, { z: 60, bg: borderBg });
  setCell(W - 1, y, "|", col, { z: 60, bg: borderBg });
}
setCell(0, 0, "+", borderGold, { z: 65, bg: borderBg, bold: true });
setCell(W - 1, 0, "+", borderGold, { z: 65, bg: borderBg, bold: true });
setCell(0, H - 1, "+", borderGold, { z: 65, bg: borderBg, bold: true });
setCell(W - 1, H - 1, "+", borderGold, { z: 65, bg: borderBg, bold: true });

const topTag = "[ * SANTACODE 2026 :: KAOHSIUNG HARBOR * ]";
const tx = Math.floor((W - topTag.length) / 2);
drawText(tx, 0, topTag, borderGold, { z: 70, bg: borderBg, bold: true });

// 14. Output YAML Frontmatter + Run-Length Encoded ANSI SGR TrueColor Grid
console.log("---");
console.log('title: "高雄港星夜 3D 光影聖誕樹 (Procedural JS)"');
console.log(
  `to_message: "嗨 @${receiver}！送上專屬星象 #${receiverTag} 與高雄港夜色，祝 2027 開發順心、零 Bug！"`
);
console.log('theme: "crimson"');
console.log("---");

const sameRgb = (a, b) =>
  (a === null && b === null) ||
  (a !== null && b !== null && a[0] === b[0] && a[1] === b[1] && a[2] === b[2]);

for (let y = 0; y < H; y++) {
  let out = "";
  let curFg = null;
  let curBg = null;
  let curBold = false;

  for (let x = 0; x < W; x++) {
    const cell = grid[y][x];
    const targetFg = cell.ch === " " ? null : cell.fg;
    const targetBg = cell.bg;
    const targetBold = cell.ch === " " ? false : cell.bold;

    const needReset =
      (curFg !== null && targetFg === null) ||
      (curBg !== null && targetBg === null) ||
      (curBold && !targetBold);

    if (needReset) {
      out += "\x1b[0m";
      curFg = null;
      curBg = null;
      curBold = false;
    }

    const codes = [];
    if (targetBold && !curBold) {
      codes.push("1");
      curBold = true;
    }
    if (targetFg && !sameRgb(curFg, targetFg)) {
      codes.push(`38;2;${targetFg[0]};${targetFg[1]};${targetFg[2]}`);
      curFg = targetFg;
    }
    if (targetBg && !sameRgb(curBg, targetBg)) {
      codes.push(`48;2;${targetBg[0]};${targetBg[1]};${targetBg[2]}`);
      curBg = targetBg;
    }
    if (codes.length > 0) {
      out += `\x1b[${codes.join(";")}m`;
    }
    out += cell.ch;
  }

  if (curFg !== null || curBg !== null || curBold) {
    out += "\x1b[0m";
  }
  console.log(out);
}
