// SantaCode 2026 - a little scooter delivering Christmas
// Run: node card.js <recipient-github-id>
const to = (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "friend";

const ESC = "\x1b[";
const rgb = (r, g, b) => `${ESC}38;2;${r};${g};${b}m`;
const RESET = `${ESC}0m`;
const paint = (color, text) => color + text + RESET;

const GOLD = rgb(255, 209, 102);
const RED = rgb(255, 92, 92);
const PINK = rgb(255, 150, 190);
const BLUE = rgb(120, 200, 255);
const GREEN = rgb(72, 199, 116);
const DARK_GREEN = rgb(34, 139, 84);
const BROWN = rgb(176, 116, 72);
const SNOW = rgb(235, 244, 255);
const DIM = rgb(140, 160, 200);
const SCOOTER = rgb(96, 180, 255);

// Deterministic pseudo-random stars, so every render looks the same.
let seed = 20261225;
const rand = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};

const W = 64;
const lines = [];

// Front matter understood by the SantaCode renderer.
lines.push("---");
lines.push('title: "A Scooter Full of Christmas"');
lines.push(`to_message: "Merry Christmas @${to}! May your battery always be full."`);
lines.push('theme: "midnight"');
lines.push("---");

// Sky with a moon and stars.
for (let y = 0; y < 4; y++) {
  const row = Array(W).fill(" ");
  for (let x = 0; x < W; x++) {
    if (rand() < 0.045) row[x] = rand() < 0.5 ? "." : "*";
  }
  if (y === 0) { row[55] = "("; row[57] = ")"; }
  if (y === 1) { row[54] = "("; row[58] = ")"; }
  lines.push(paint(y < 2 ? DIM : SNOW, row.join("").trimEnd()));
}

// The tree: three layered tiers with ornaments and a garland.
const CX = 30;
const ornaments = [RED, GOLD, PINK, BLUE];
let ornamentIndex = 0;
let treeRow = 0;
lines.push(" ".repeat(CX) + paint(GOLD, "*"));
const tiers = [
  { top: 1, bottom: 5 },
  { top: 3, bottom: 8 },
  { top: 5, bottom: 11 },
];
for (const tier of tiers) {
  for (let half = tier.top; half <= tier.bottom; half += 2) {
    let row = "";
    for (let x = -half; x <= half; x++) {
      const edge = Math.abs(x) === half;
      if (!edge && (x + half + treeRow * 2) % 5 === 2) {
        row += paint(ornaments[ornamentIndex++ % ornaments.length], "o");
      } else if (!edge && (x + half + treeRow * 3) % 7 === 4) {
        row += paint(GOLD, "+");
      } else {
        row += paint(half % 4 === 1 ? GREEN : DARK_GREEN, x === -half ? "/" : x === half ? "\\" : "^");
      }
    }
    lines.push(" ".repeat(CX - half) + row);
    treeRow++;
  }
}
lines.push(" ".repeat(CX - 1) + paint(BROWN, "|||"));
lines.push(" ".repeat(CX - 1) + paint(BROWN, "|||"));

// Gifts under the tree, and a scooter that just delivered one more.
const gift = (color) => paint(color, "[_]") ;
lines.push(
  " ".repeat(14) + gift(RED) + "  " + gift(BLUE) + "   " +
  paint(BROWN, "___") + "        " + gift(PINK) + "  " + gift(GOLD)
);
lines.push(
  " ".repeat(38) + paint(SCOOTER, "  __") + paint(RED, "[_]") + paint(SCOOTER, "__")
);
lines.push(
  " ".repeat(37) + paint(SCOOTER, " /  \\___/  \\")
);
lines.push(
  " ".repeat(36) + paint(SNOW, "(o)") + " ".repeat(7) + paint(SNOW, "(o)") +
  paint(DIM, "  ~ ~ ~")
);

// Snowy ground.
lines.push(paint(SNOW, "_".repeat(W)));
lines.push(paint(DIM, "  .  *   .    *   .   *    .    *   .   *    .   *   .  *"));

lines.push("");
lines.push(paint(GOLD, `              Merry Christmas, @${to}!`));
lines.push(paint(SNOW, "        May your code compile on the first try,"));
lines.push(paint(SNOW, "        your battery never run low on the road home,"));
lines.push(paint(SNOW, "        and 2027 bring you more merges than conflicts."));
lines.push("");
lines.push(paint(DIM, "                                      -- from @rhaung"));

console.log(lines.join("\n"));
