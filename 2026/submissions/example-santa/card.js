// SantaCode 2026 — Official Example Generative Card (Pure Zero-Dependency JS)
// Run locally:  node 2026/submissions/example-santa/card.js gdg-friend
//               deno run --no-prompt 2026/submissions/example-santa/card.js gdg-friend

const rawReceiver =
  (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "gdg-friend";
const receiver = rawReceiver.replace(/[^\x20-\x7e]/g, "").slice(0, 24) || "gdg-friend";

// ANSI 24-bit TrueColor helper (escape sequences do not add visible column width)
const rgb = (r, g, b, text) => `\x1b[38;2;${r};${g};${b}m${text}\x1b[0m`;

// Deterministic PRNG based on receiver name so every card has unique twinkling stars
let seed = 20261225;
for (const ch of receiver) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 0x100000000;
};

const W = 78;
const H = 28;
const grid = Array.from({ length: H }, () => Array.from({ length: W }, () => " "));

const put = (x, y, ch, r, g, b) => {
  if (x >= 0 && x < W && y >= 0 && y < H) {
    grid[y][x] = rgb(r, g, b, ch);
  }
};

// 1. Twinkling starry night sky over Kaohsiung Harbor
for (let y = 1; y < H - 7; y++) {
  for (let x = 2; x < W - 2; x++) {
    const p = rand();
    if (p > 0.986) put(x, y, "*", 255, 232, 130);
    else if (p > 0.968) put(x, y, ".", 120, 175, 245);
  }
}

// 2. Crescent moon in top-right sky
const moon = ["  .--.", " /   /", "(   ( ", " \\   \\", "  '--'"];
moon.forEach((row, dy) => {
  [...row].forEach((ch, dx) => {
    if (ch !== " ") put(63 + dx, 2 + dy, ch, 255, 224, 115);
  });
});

// 3. Layered glowing Christmas tree (center x = 38)
const cx = 38;
put(cx, 2, "*", 255, 230, 80);
put(cx - 1, 3, "\\", 255, 210, 70);
put(cx, 3, "|", 255, 245, 160);
put(cx + 1, 3, "/", 255, 210, 70);

const ornamentColors = [
  [255, 95, 95],
  [255, 215, 75],
  [90, 210, 255],
  [240, 130, 255],
];

for (let row = 0; row < 15; row++) {
  const y = 4 + row;
  const half = Math.floor(row * 1.15) + 1;
  for (let dx = -half; dx <= half; dx++) {
    const x = cx + dx;
    if (dx === -half) {
      put(x, y, "/", 65, 205, 110);
    } else if (dx === half) {
      put(x, y, "\\", 65, 205, 110);
    } else if ((row + Math.abs(dx) * 3) % 7 === 0 && row > 1) {
      const [r, g, b] = ornamentColors[(row + dx + 32) % ornamentColors.length];
      put(x, y, "o", r, g, b);
    } else if ((row * 5 + dx) % 5 === 0) {
      put(x, y, "+", 120, 238, 145);
    } else {
      const gShade = 135 + Math.min(85, row * 5);
      put(x, y, "*", 42, gShade, 88);
    }
  }
}

// Tree base & trunk + gift boxes
for (let dx = -17; dx <= 17; dx++) put(cx + dx, 19, "=", 72, 195, 110);
for (let dy = 0; dy < 2; dy++) {
  for (let dx = -2; dx <= 2; dx++) put(cx + dx, 20 + dy, "#", 180, 118, 64);
}
const giftLeft = "[===]";
const giftRight = "[+++]";
[...giftLeft].forEach((ch, i) => put(cx - 10 + i, 21, ch, 245, 95, 95));
[...giftRight].forEach((ch, i) => put(cx + 6 + i, 21, ch, 95, 195, 255));

// 4. Shimmering Kaohsiung harbor reflection wave
for (let x = 2; x < W - 2; x++) {
  const wave = Math.sin(x * 0.35) > 0 ? "~" : "-";
  const nearCenter = Math.abs(x - cx) < 16;
  put(x, 23, wave, nearCenter ? 75 : 55, nearCenter ? 195 : 130, nearCenter ? 165 : 195);
}

// 5. Personalized holiday banner (centered inside the 78-col frame)
const banner = `*** MERRY CHRISTMAS 2026, @${receiver}! ***`;
const bx = Math.max(2, Math.floor((W - banner.length) / 2));
[...banner].forEach((ch, i) => put(bx + i, 25, ch, 255, 223, 108));

const sub = "GDG Kaohsiung  |  Generated Live in Deno Sandbox  |  Dec 25, 2026";
const sx = Math.max(2, Math.floor((W - sub.length) / 2));
[...sub].forEach((ch, i) => put(sx + i, 26, ch, 130, 205, 255));

// Golden border frame
for (let x = 1; x < W - 1; x++) {
  put(x, 0, "=", 227, 179, 65);
  put(x, H - 1, "=", 227, 179, 65);
}
for (let y = 1; y < H - 1; y++) {
  put(0, y, "|", 227, 179, 65);
  put(W - 1, y, "|", 227, 179, 65);
}
put(0, 0, "+", 255, 223, 108);
put(W - 1, 0, "+", 255, 223, 108);
put(0, H - 1, "+", 255, 223, 108);
put(W - 1, H - 1, "+", 255, 223, 108);

// Output YAML frontmatter + 78x28 colored ASCII art to stdout
console.log("---");
console.log('title: "高雄港星夜聖誕樹 (Generative JS)"');
console.log(`to_message: "嗨 @${receiver}！祝你 2027 零 Bug、PR 秒過、部署順利！"`);
console.log('theme: "midnight"');
console.log("---");
for (const row of grid) {
  console.log(row.join(""));
}
