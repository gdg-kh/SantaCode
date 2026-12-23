// SantaCode 2026 -- a fractal Christmas tree.
// The tree is four stacked Sierpinski triangles: triangles made of triangles.
// The snowfall is seeded by the recipient's GitHub ID,
// so every person who receives this card gets their own snow.

const to =
  (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "friend";

// --- deterministic PRNG (mulberry32), seeded from the recipient ID ---
let seed = 2166136261;
for (const ch of to) {
  seed ^= ch.codePointAt(0);
  seed = Math.imul(seed, 16777619);
}
function rand() {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// --- canvas ---
const W = 63;
const H = 34;
const grid = Array.from({ length: H }, () => Array(W).fill(" "));
const put = (x, y, s) => {
  for (let i = 0; i < s.length; i++) {
    const px = x + i;
    if (px >= 0 && px < W && y >= 0 && y < H) grid[y][px] = s[i];
  }
};

// --- snow, first, so the tree stands in front of it ---
const flakes = [".", "*", "+", "'"];
for (let i = 0; i < 170; i++) {
  put(Math.floor(rand() * W), Math.floor(rand() * (H - 6)),
      flakes[Math.floor(rand() * flakes.length)]);
}

// --- Sierpinski triangle, drawn recursively ---
// (cx, top) is the apex; half is half the base width; height in rows.
function sierpinski(cx, top, half, height, depth) {
  if (depth === 0 || half < 1) {
    for (let r = 0; r < height; r++) {
      const w = Math.round((half * (r + 1)) / height);
      for (let x = cx - w; x <= cx + w; x++) {
        if (x >= 0 && x < W && top + r >= 0 && top + r < H)
          grid[top + r][x] = (x + r) % 2 ? "^" : "*";
      }
    }
    return;
  }
  const h2 = Math.ceil(height / 2), half2 = Math.ceil(half / 2);
  sierpinski(cx, top, half2, h2, depth - 1);                    // top
  sierpinski(cx - half2, top + h2, half2, height - h2, depth - 1); // bottom left
  sierpinski(cx + half2, top + h2, half2, height - h2, depth - 1); // bottom right
}

// four stacked fractal triangles, widest at the bottom
const cx = Math.floor(W / 2);
sierpinski(cx, 16, 21, 12, 3);
sierpinski(cx, 11, 16, 10, 3);
sierpinski(cx, 7, 12, 8, 2);
sierpinski(cx, 4, 8, 6, 2);

// star on top
put(cx - 2, 0, "  *  ");
put(cx - 2, 1, "\\ | /");
put(cx - 2, 2, "--*--");
put(cx - 2, 3, "/ | \\");

// trunk and gifts
put(cx - 2, 28, "|___|");
put(cx - 2, 29, " | | ");
put(cx - 14, 29, "[___]");
put(cx - 14, 30, "[_+_]");
put(cx + 9, 29, "[___]");
put(cx + 9, 30, "[_*_]");

// snowy ground
for (let x = 0; x < W; x++) grid[31][x] = rand() < 0.3 ? "~" : "_";

// --- front matter, then the picture ---
console.log("---");
console.log('title: "Triangles All the Way Down"');
console.log(`to_message: "Merry Christmas @${to}! Your snow is yours alone."`);
console.log('theme: "midnight"');
console.log("---");
for (const row of grid.slice(0, 32)) console.log(row.join("").trimEnd());

console.log("");
const line1 = `Merry Christmas, @${to}!`;
console.log(line1.padStart(Math.floor((W + line1.length) / 2)));
const line2 = "warm dumplings included, wherever you are";
console.log(line2.padStart(Math.floor((W + line2.length) / 2)));
const line3 = "-- zonble, SantaCode 2026";
console.log(line3.padStart(Math.floor((W + line3.length) / 2)));
