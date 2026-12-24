// SantaCode 2026 - Rabbit Squad Sequel (2025 -> 2026 Full-Color Edition)
// Pure zero-dependency JS (Deno & Node.js v22+ compatible)
// Run locally:
//   node card.js gdg-friend
//   deno run --no-prompt --no-config card.js gdg-friend

const rawReceiver =
  (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "gdg-friend";

// Strictly half-width printable ASCII (0x20-0x7E) for canvas & YAML safety
const receiver =
  rawReceiver.replace(/[^\x20-\x7e]/g, "").replace(/["'\\]/g, "").slice(0, 24) ||
  "gdg-friend";

// Deterministic PRNG seeded by receiver GitHub ID
let seed = 20261225;
for (let i = 0; i < receiver.length; i++) {
  seed = (Math.imul(seed, 31) + receiver.charCodeAt(i)) >>> 0;
}
const rand = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 0x100000000;
};

const pick = (arr) => arr[Math.floor(rand() * arr.length)];

const shuffle = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// 24-bit TrueColor ANSI helper (SGR codes do not add column width)
const rgb = (r, g, b, ch, bold = false) =>
  `${bold ? "\x1b[1m" : ""}\x1b[38;2;${r};${g};${b}m${ch}\x1b[0m`;

// Canvas: 77 cols x 25 rows (exact bilateral symmetry around CX = 38)
const W = 77;
const H = 25;
const CX = 38;

const grid = Array.from({ length: H }, () =>
  Array.from({ length: W }, () => " ")
);

const put = (x, y, ch, r, g, b, bold = false) => {
  if (x >= 0 && x < W && y >= 0 && y < H) {
    grid[y][x] = rgb(r, g, b, ch, bold);
  }
};

const putText = (x, y, text, r, g, b, bold = false) => {
  for (let i = 0; i < text.length; i++) {
    put(x + i, y, text[i], r, g, b, bold);
  }
};

const clearRect = (x0, y0, x1, y1) => {
  for (let y = Math.max(0, y0); y <= Math.min(H - 1, y1); y++) {
    for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) {
      grid[y][x] = " ";
    }
  }
};

// ---------------------------------------------------------------------------
// 1. Starry Night Sky & Gentle Snowflakes (y = 0..13, clean horizon below)
// ---------------------------------------------------------------------------
for (let y = 0; y <= 13; y++) {
  for (let x = 2; x < W - 2; x++) {
    const p = rand();
    if (p < 0.052) {
      const t = rand();
      if (t < 0.64) {
        const tint = rand() < 0.5 ? [142, 178, 228] : [192, 216, 248];
        put(x, y, ".", tint[0], tint[1], tint[2]);
      } else if (t < 0.88) {
        const tint = rand() < 0.55 ? [115, 212, 255] : [245, 218, 148];
        put(x, y, "+", tint[0], tint[1], tint[2]);
      } else {
        put(x, y, "*", 255, 234, 128, true);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 2. Crescent Moon (Top-Right, evolved homage to 2025's 'C' moon)
// ---------------------------------------------------------------------------
const moonArt = [
  "  .--.",
  " /  .'",
  "|  (  ",
  " \\  '.",
  "  '--'",
];
const moonX = 64;
const moonY = 1;
clearRect(moonX - 2, moonY - 1, moonX + 7, moonY + 5);
moonArt.forEach((row, dy) => {
  for (let dx = 0; dx < row.length; dx++) {
    if (row[dx] !== " ") {
      put(moonX + dx, moonY + dy, row[dx], 255, 226, 118, true);
    }
  }
});
put(moonX - 1, moonY + 1, "*", 255, 244, 180, true);
put(moonX + 6, moonY + 4, ".", 255, 222, 138);

// ---------------------------------------------------------------------------
// 3. Cute Bunny Speech Bubble (Top-Left, pointing cleanly toward the bunnies)
// ---------------------------------------------------------------------------
const cheer = "Bunnies are back in RGB";
const bubbleInnerW = cheer.length + 2;
const bubbleX = 3;
const bubbleY = 2;

clearRect(bubbleX - 1, bubbleY - 1, bubbleX + bubbleInnerW + 2, bubbleY + 4);

const bCol = [132, 198, 255];
putText(bubbleX, bubbleY, "." + "-".repeat(bubbleInnerW) + ".", bCol[0], bCol[1], bCol[2]);
put(bubbleX, bubbleY + 1, "|", bCol[0], bCol[1], bCol[2]);
putText(bubbleX + 2, bubbleY + 1, cheer, bCol[0], bCol[1], bCol[2], true);
put(bubbleX + bubbleInnerW + 1, bubbleY + 1, "|", bCol[0], bCol[1], bCol[2]);
const tailOffset = 5;
const bottomLine =
  "'" +
  "-".repeat(tailOffset) +
  ".  ." +
  "-".repeat(Math.max(1, bubbleInnerW - tailOffset - 4)) +
  "'";
putText(bubbleX, bubbleY + 2, bottomLine, bCol[0], bCol[1], bCol[2]);
putText(bubbleX + tailOffset + 2, bubbleY + 3, "\\/", bCol[0], bCol[1], bCol[2]);

// ---------------------------------------------------------------------------
// 4. Upgraded Layered Glowing Christmas Tree (Centered at CX = 38)
// ---------------------------------------------------------------------------
// 3 lush evergreen tiers (y = 3..16)
const tierHalfWidths = [
  1, 2, 3, 4,          // Tier 1 (y = 3..6)
  3, 4, 5, 6, 7,       // Tier 2 (y = 7..11)
  5, 6, 7, 8, 9,       // Tier 3 (y = 12..16)
];

// Clear subtle halo around star topper and tree silhouette so sky stars don't collide
clearRect(CX - 3, 0, CX + 3, 2);
for (let i = 0; i < tierHalfWidths.length; i++) {
  const y = 3 + i;
  const half = tierHalfWidths[i] + 2;
  clearRect(CX - half, y, CX + half, y);
}

// Star topper + radiant halo
put(CX, 1, "*", 255, 242, 112, true);
put(CX - 1, 2, "\\", 255, 212, 78);
put(CX, 2, "*", 255, 250, 185, true);
put(CX + 1, 2, "/", 255, 212, 78);

const ornamentPalette = [
  [255, 95, 108],  // Ruby Red
  [255, 218, 82],  // Warm Gold
  [95, 215, 255],  // Ice Cyan
  [245, 145, 255], // Pastel Violet
  [255, 168, 92],  // Tangerine Glow
];

for (let i = 0; i < tierHalfWidths.length; i++) {
  const y = 3 + i;
  const half = tierHalfWidths[i];
  const isTierBottom = i === 3 || i === 8 || i === 13;

  for (let dx = -half; dx <= half; dx++) {
    const x = CX + dx;
    if (dx === -half) {
      put(x, y, "/", 72, 218, 124, true);
    } else if (dx === half) {
      put(x, y, "\\", 72, 218, 124, true);
    } else if (i === 13 && Math.abs(dx) % 2 === 1) {
      const col = ornamentPalette[(Math.abs(dx) + i) % ornamentPalette.length];
      put(x, y, "*", col[0], col[1], col[2], true);
    } else {
      const p = rand();
      if (i > 0 && p < 0.19) {
        const col = pick(ornamentPalette);
        put(x, y, rand() < 0.65 ? "o" : "@", col[0], col[1], col[2], true);
      } else if (p < 0.34) {
        put(x, y, "+", 128, 244, 155);
      } else {
        const gShade = isTierBottom ? 198 : 140 + Math.min(72, i * 5);
        put(x, y, "*", 42, gShade, 92);
      }
    }
  }
}

// Sturdy warm wooden trunk (y = 17..18)
for (let y = 17; y <= 18; y++) {
  put(CX - 1, y, "|", 168, 110, 60);
  put(CX, y, "#", 198, 136, 78, true);
  put(CX + 1, y, "|", 168, 110, 60);
}

// ---------------------------------------------------------------------------
// 5. Upgraded Colorful Gifts (Direct homage to 2025's Left & Right Gifts)
// ---------------------------------------------------------------------------
// Left Gift: 2025 '  v  ' / ' [ ] ' -> crimson parcel with golden bow & ribbon
const lgX = 28;
put(lgX + 2, 17, "v", 255, 222, 88, true);
put(lgX + 1, 18, "[", 242, 88, 98, true);
put(lgX + 2, 18, "+", 255, 222, 88, true);
put(lgX + 3, 18, "]", 242, 88, 98, true);

// Right Gift: 2025 ' _&_ ' / ' | | ' -> sky-blue ribboned box with gold bow
const rgX = 44;
put(rgX + 1, 17, "_", 255, 222, 88);
put(rgX + 2, 17, "&", 255, 222, 88, true);
put(rgX + 3, 17, "_", 255, 222, 88);
put(rgX + 1, 18, "|", 92, 198, 255, true);
put(rgX + 2, 18, "=", 255, 222, 88, true);
put(rgX + 3, 18, "|", 92, 198, 255, true);

// ---------------------------------------------------------------------------
// 6. The 4 Iconic 2025 Bunnies — Uniform Coat Colors + Pink Nose + Custom Eyes
//    Left to right: Beige, Light Brown, Gray, Dark Brown
// ---------------------------------------------------------------------------
const noseColor = [255, 152, 185]; // Pink dot nose for all 4 bunnies

const bunnySpecs = [
  { x: 7,  fur: [245, 226, 192], eye: [135, 82, 48] },  // Beige + Dark Brown eyes
  { x: 17, fur: [206, 152, 102], eye: [135, 82, 48] },  // Light Brown + Dark Brown eyes
  { x: 53, fur: [168, 174, 184], eye: [135, 82, 48] },  // Gray + Dark Brown eyes
  { x: 63, fur: [145, 92, 58],   eye: [205, 212, 222] }, // Dark Brown + Light Gray eyes
];

// Classic 2025 faces pool + deterministic shuffle per receiver
const classicFaces = [
  { text: "(-.-)", mood: "Cozy" },
  { text: "(0.<)", mood: "Winky" },
  { text: "(O.O)", mood: "Starry" },
  { text: "(^.^)", mood: "Happy" },
];
const assignedFaces = shuffle(classicFaces);

// Deterministically pick 2 bunnies to wear festive mini Santa hats
const hatFlags = shuffle([true, true, false, false]);

bunnySpecs.forEach((b, idx) => {
  const faceObj = assignedFaces[idx];
  const hasHat = hatFlags[idx];
  const bx = b.x;
  const [fr, fg, fb] = b.fur;
  const [er, eg, eb] = b.eye;
  const [nr, ng, nb] = noseColor;

  // Optional mini Santa hat perched above ears (y = 14..15)
  if (hasHat) {
    put(bx + 3, 14, "*", 255, 250, 240, true);
    put(bx + 2, 15, "/", 242, 78, 88, true);
    put(bx + 3, 15, "_", 245, 248, 255, true);
    put(bx + 4, 15, "\\", 242, 78, 88, true);
  }

  // Row y = 16: Ears (\_/) — uniform bunny fur color
  put(bx + 1, 16, "(", fr, fg, fb, true);
  put(bx + 2, 16, "\\", fr, fg, fb, true);
  put(bx + 3, 16, "_", fr, fg, fb, true);
  put(bx + 4, 16, "/", fr, fg, fb, true);
  put(bx + 5, 16, ")", fr, fg, fb, true);

  // Row y = 17: Face — uniform fur outline, custom eyes, pink dot nose
  const f = faceObj.text;
  put(bx + 1, 17, f[0], fr, fg, fb, true);
  put(bx + 2, 17, f[1], er, eg, eb, true);
  put(bx + 3, 17, f[2], nr, ng, nb, true);
  put(bx + 4, 17, f[3], er, eg, eb, true);
  put(bx + 5, 17, f[4], fr, fg, fb, true);

  // Row y = 18: Feet (> <) — uniform bunny fur color
  put(bx + 1, 18, "(", fr, fg, fb, true);
  put(bx + 2, 18, ">", fr, fg, fb, true);
  put(bx + 3, 18, " ", fr, fg, fb);
  put(bx + 4, 18, "<", fr, fg, fb, true);
  put(bx + 5, 18, ")", fr, fg, fb, true);
});

// ---------------------------------------------------------------------------
// 7. Gentle Organic Snowy Ground Line (y = 19)
// ---------------------------------------------------------------------------
for (let x = 3; x < W - 3; x++) {
  const p = rand();
  if (p < 0.34) put(x, 19, "_", 112, 162, 208);
  else if (p < 0.56) put(x, 19, "~", 162, 212, 246);
  else if (p < 0.74) put(x, 19, ".", 210, 235, 255);
  else if (p < 0.82) put(x, 19, ",", 138, 185, 224);
}

// ---------------------------------------------------------------------------
// 8. Iconic 2025 Banner Pattern `.:*~*:._` (Symmetric 71-char Gradient)
// ---------------------------------------------------------------------------
const drawDecorLine = (y) => {
  const fullPattern = ".:*~*:._".repeat(8) + ".:*~*:."; // 71 chars, exact palindrome!
  const startX = 3;
  for (let i = 0; i < fullPattern.length; i++) {
    const ch = fullPattern[i];
    let col;
    if (ch === "*") col = [255, 224, 102];
    else if (ch === "~") col = [105, 232, 155];
    else if (ch === ":") col = [115, 208, 255];
    else col = [148, 168, 214];
    put(startX + i, y, ch, col[0], col[1], col[2], ch === "*");
  }
};

// Centered Greeting with personalized @receiver
const prefix = "MERRY CHRISTMAS 2026, ";
const target = `@${receiver}`;
const suffix = " !";
const fullGreeting = prefix + target + suffix;
const gx = Math.max(3, Math.floor((W - fullGreeting.length) / 2));
putText(gx, 22, prefix, 255, 224, 108, true);
putText(gx + prefix.length, 22, target, 120, 232, 255, true);
putText(gx + prefix.length + target.length, 22, suffix, 255, 224, 108, true);

drawDecorLine(24);

// ---------------------------------------------------------------------------
// 9. Output YAML Frontmatter + Colored ASCII Grid to stdout
// ---------------------------------------------------------------------------
console.log("---");
console.log('title: "星夜兔兔聖誕樹 2026 (Rabbit Squad Sequel)"');
console.log(
  `to_message: "嗨 @${receiver}！去年 2025 的四隻小兔兔今年全彩回歸啦，祝你聖誕快樂、2027 零 Bug！"`
);
console.log('theme: "midnight"');
console.log("---");

for (const row of grid) {
  console.log(row.join(""));
}
