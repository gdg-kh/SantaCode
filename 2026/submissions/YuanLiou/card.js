// SantaCode 2026 - YuanLiou
// A gachapon machine that dispenses a Christmas capsule for the recipient. Ho ho ho!
const to = (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "friend";

// Deterministic pseudo-random from recipient id, so each person gets their own capsule.
let seed = 0;
for (const ch of to) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};

const prizes = [
  "the vibe of Second Space",
  "cool weather like today",
  "free snacks",
  "a blessing from Mant0u sensei",
  "a lovely image generator",
  "oxygen",
  "a cozy night view of Central Park",
  "a complimentary charger",
];
const prize = prizes[Math.floor(rand() * prizes.length)];

const C = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  magenta: "\x1b[35m",
  white: "\x1b[37m",
};
const capsuleColors = [C.red, C.green, C.yellow, C.cyan, C.magenta];
const ball = (i) => capsuleColors[Math.floor(rand() * capsuleColors.length)] + "o" + C.reset;

console.log("---");
console.log('title: "Gachapon Christmas"');
console.log(`to_message: "Merry Christmas @${to}! Your capsule contains ${prize}."`);
console.log('theme: "midnight"');
console.log("---");
console.log("");
console.log(`        ${C.yellow}*${C.reset}  Merry Christmas, @${to}!  ${C.yellow}*${C.reset}`);
console.log("");
console.log("          .----------------.");
console.log("         /  " + ball() + "  " + ball() + "  " + ball() + "  " + ball() + "  \\");
console.log("        |  " + ball() + "  " + ball() + "  " + ball() + "  " + ball() + "  " + ball() + " |");
console.log("        |   " + ball() + "  " + ball() + "  " + ball() + "  " + ball() + "   |");
console.log("         \\  " + ball() + "  " + ball() + "  " + ball() + "  " + ball() + "  /");
console.log("          '----------------'");
console.log("          |   GACHAGO!     |");
console.log("          |     ____       |");
console.log("          |    /    \\      |");
console.log(`          |   |  ${C.red}@@${C.reset}  |     |`);
console.log("          |    \\____/      |");
console.log("          '----------------'");
console.log("");
console.log(`   *  You got: ${prize}!  *`);
console.log("   May your 2027 be full of lucky draws.");
console.log("");
console.log(`   ${C.cyan}~ powered by Miu (Muse) ~${C.reset}`);
console.log("   Get yours: https://muse.ai/join");
console.log(`   Invite code: ${C.yellow}6N9VS5${C.reset}  ^_<~*`);
console.log("");
