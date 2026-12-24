const raw = globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2] ?? "";
const to = raw.replace(/[^a-z0-9-]/gi, "").slice(0, 24) || "gdg-friend";
let seed = 19;
for (const c of to) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
function sky() {
  let row = "";
  for (let x = 0; x < 63; x++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    row += seed >>> 28 === 0 ? "*" : seed >>> 28 === 1 ? "." : " ";
  }
  return row;
}
console.log("---");
console.log('title: "屬於碼農們的聖誕夜"');
console.log('to_message: "聖誕快樂！祝 @${to} 2027 年零 Bug、服務永不當機！🎄"');
console.log('theme: "midnight"');
console.log("---");
const ice = s => "\x1b[38;2;135;210;255m" + s + "\x1b[0m";
const gold = s => "\x1b[38;2;255;210;125m" + s + "\x1b[0m";
for (let y = 0; y < 3; y++) console.log(ice(sky().trimEnd()));
// Each character keeps one ASCII display cell; SGR only changes its color.
const green = s => "\x1b[38;2;92;211;148m" + s + "\x1b[0m";
const red = s => "\x1b[38;2;255;122;146m" + s + "\x1b[0m";
const bark = s => "\x1b[38;2;193;149;113m" + s + "\x1b[0m";
const tree = [
  "        *",
  "       / \\",
  "      / o \\",
  "     /_____\\",
  "      / + \\",
  "     /o   o\\",
  "    /_______\\",
  "     / + o \\",
  "    /o   +  \\",
  "   /_________\\",
  "       | |"
];
const cat = [
  "", "", "", "", "", "", "",
  " /\\_/\\",
  "( o.o )",
  " > ^ < _)",
  "/|___|/"
];
// The package is drawn with ASCII cells and ANSI background colors.
const kuai = [
  " LLLLLLLLLLLLLLLLLLLLLLLLLL ",
  "DLDLDLDLDLDLDLDLDLDLDLDLDLDD",
  "DGGGGGGGGGBBBBBBBBGGGRRRGGGD",
  "DGGGGGGGBBHHHHHHBBBBBRRRRGGD",
  "DGGGGGGBBHHHHHHHHHBBBBRRRRGD",
  "DGBBBGBBBBBBBBBBBBBBBBBGRRGD",
  "DBBBBBBBBBBSSSSSSSBBBBBBGGGD",
  "DBBBBBBBBSSKKSSSKKSSBBBBBBBD",
  "DGBBBBSSSSSKSSSSSKSSSSSBBBBD",
  "DGBBBSCSSSSSSSCSSSSSSSCSBBGD",
  "DGGBBBSSPPSKWWKWWKSPPSSBBGGD",
  "DGGGBBBBSSSKKPPPKKSSSBBBGGGD",
  "DGGGGGGGGSSSKPPPKSSSGGGGGGGD",
  "DGGGGGGGGGGSSSSSSSGGGGGGGGGD",
  "DGGGGGGGRRRYYYRYYYRRRGGGGGGD",
  "DGGGGGGRRRRRYYYYYRRRRRGGGGGD",
  "DGLGLGLGLGLGLGLGLGLGLGLGLGLD",
  " LLLLLLLLLLLLLLLLLLLLLLLLLL "
];
const packPalette = {
  D: "27;99;50",
  G: "43;158;69",
  L: "119;209;88",
  Y: "255;218;76",
  B: "18;52;128",
  H: "30;84;184",
  R: "232;45;42",
  S: "255;218;174",
  C: "191;117;77",
  P: "241;128;128",
  K: "35;25;33",
  W: "255;255;248"
};
function paintKuai(row) {
  return " " + [...row].map(c => {
    const color = packPalette[c];
    return color ? "\x1b[48;2;" + color + "m \x1b[0m" : " ";
  }).join("") + "  ";
}
function paintTree(line) {
  return [...line.padEnd(21)].map(c => {
    if (c === "*") return gold(c);
    if (c === "o") return red(c);
    if (c === "+") return gold(c);
    if (c === "|") return bark(c);
    if (c !== " ") return green(c);
    return c;
  }).join("");
}
for (let i = 0; i < kuai.length; i++) {
  const j = i - (kuai.length - tree.length);
  const scene = (cat[j] ?? "").replace(/o\.o/g, ice("o.o"));
  console.log("   " + paintTree(tree[j] ?? "") + paintKuai(kuai[i]) + scene);
}
console.log(ice("  " + "_".repeat(61)));
console.log("");