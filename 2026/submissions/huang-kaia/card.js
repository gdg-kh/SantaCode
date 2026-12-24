// SantaCode 2026 - by @huang-kaia
// A tree grown from the receiver's GitHub ID.
// Same receiver, same tree; a different receiver grows different ornaments.

const raw = (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "gdg-friend";
const receiver = raw.replace(/[^\x20-\x7e]/g, "").trim().slice(0, 24) || "gdg-friend";

// Small deterministic hash + PRNG, seeded by the receiver's ID.
let seed = 2166136261;
for (const ch of receiver) {
  seed ^= ch.charCodeAt(0);
  seed = Math.imul(seed, 16777619);
}
const rand = () => {
  seed = Math.imul(seed ^ (seed >>> 15), 2246822519);
  seed ^= seed >>> 13;
  return ((seed >>> 0) % 10000) / 10000;
};

const paint = (r, g, b, s) => `\x1b[38;2;${r};${g};${b}m${s}\x1b[0m`;
const gold = (s) => paint(255, 209, 102, s);
const green = (s) => paint(74, 222, 128, s);
const deepGreen = (s) => paint(34, 163, 96, s);
const red = (s) => paint(248, 113, 113, s);
const cyan = (s) => paint(125, 211, 252, s);
const snow = (s) => paint(226, 240, 255, s);
const dim = (s) => paint(148, 163, 196, s);

const W = 64;
const centre = (s) => {
  const pad = Math.max(0, Math.floor((W - s.length) / 2));
  return " ".repeat(pad) + s;
};
// Scatter a few snowflakes into the empty sky around a centred line.
const sky = (s) => {
  const chars = centre(s).padEnd(W).split("");
  for (let i = 0; i < W; i++) {
    if (chars[i] === " " && rand() < 0.06) chars[i] = rand() < 0.5 ? "." : "+";
  }
  return chars.join("").trimEnd();
};

console.log("---");
console.log('title: "一棵用你的 ID 長出來的聖誕樹"');
console.log(`to_message: "嗨 @${receiver}，這棵樹的裝飾是用你的 GitHub ID 當種子長出來的，全世界只有這一棵。祝你 2027 build 一次過、PR 秒 merge、半夜不用被 on-call 叫醒！"`);
console.log('theme: "midnight"');
console.log("---");
// Santa in his sleigh, pulled by two reindeer across the top.
const S = " ".repeat(4);
// Three small reindeer, four legs each, pulling a reclining Santa.
console.log(S + gold("\\/=<    \\/=<    \\/=<") + red("          o^|"));
console.log(S + gold(" o-__    o-__    o-__") + dim("----") + red("   =>/  |"));
console.log(S + gold("/\\/\\    /\\/\\    /\\/\\") + red("  \"=/    |"));
console.log(S + red("                             \\___/"));
console.log(snow(sky("")));
console.log(snow(sky("*")));
console.log(gold(sky("\\|/")));
console.log(gold(sky("--*--")));
console.log(gold(sky("/|\\")));

// Tree body: widening rows of / \ branches with seeded ornaments
// and random sparkles (+ . in gold / snow / cyan), all seeded by
// the receiver's ID so every receiver's tree sparkles differently.
const ornaments = ["o", "O", "@", "o", "O", "@"];
const ornamentPaints = [red, gold, cyan, paint.bind(null, 244, 114, 182)];
const sparkles = ["+", "+", ".", "+"];
const sparklePaints = [gold, snow, cyan, gold];
for (let row = 0; row < 9; row++) {
  const half = row + 2;
  let line = "";
  for (let i = -half; i <= half; i++) {
    if (i === -half) line += "/";
    else if (i === half) line += "\\";
    else if (rand() < 0.22) {
      const pick = Math.floor(rand() * sparkles.length);
      line += sparklePaints[pick](sparkles[pick]);
    } else if (rand() < 0.18) {
      const pick = Math.floor(rand() * ornaments.length);
      line += ornamentPaints[pick % ornamentPaints.length](ornaments[pick]);
    } else line += rand() < 0.5 ? "*" : "^";
  }
  // Colour the plain foliage green, keeping ornament colours as they are.
  line = line.replace(/[\\\/^]/g, (c) => deepGreen(c)).replace(/\*/g, (c) => green(c));
  const pad = " ".repeat(Math.max(0, Math.floor((W - (half * 2 + 1)) / 2)));
  console.log(pad + line);
}

console.log(dim(centre("|   |")));
console.log(dim(centre("|___|")));
console.log("");
// Dense crowd gathered in front of the tree, some in Santa hats.
console.log(red(centre("^o   ^o   ^o   ^o   ^o   ^o   ^o   ^o   ^o   ^o")));
console.log(dim(centre("/|\\  /|\\  /|\\  /|\\  /|\\  /|\\  /|\\  /|\\  /|\\  /|\\")));
console.log(snow(centre("  o    o    o    o    o    o    o    o    o")));
console.log(dim(centre(" /|\\  /|\\  /|\\  /|\\  /|\\  /|\\  /|\\  /|\\  /|\\")));
console.log("");
// Selfie in the foreground: peace sign, bow, arm stretched to camera.
const pink = paint.bind(null, 244, 114, 182);
const P = " ".repeat(16);
// Selfie: phone hand the same length as the left hand, three
// segments each; // directly under [#], one space left per row.
console.log(P + snow("    .-\"\"-.") + pink(" **") + cyan(" [#]"));
console.log(P + snow("   / ^  ^ \\") + cyan("    //"));
console.log(P + pink("V") + snow(" |  \\__/  |") + cyan("  //"));
console.log(P + snow(" \\ \\____/  |") + cyan(" //"));
console.log(P + snow("  \\ |    | /"));
console.log(P + snow("    |____|/"));
console.log(dim(centre("~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~")));
console.log("");
console.log(cyan(centre(`MERRY CHRISTMAS, @${receiver}!`)));
console.log(snow(centre("may your builds pass on the first try,")));
console.log(snow(centre("your PRs merge without a conflict,")));
console.log(snow(centre("and your only surprise this year be this card.")));
console.log("");
console.log(dim(centre("// from @huang-kaia - grown from your ID, no two trees alike")));
