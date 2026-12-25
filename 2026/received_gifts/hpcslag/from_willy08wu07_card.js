// 讀取開獎收禮人 ID（PR 測試時預設為 gdg-friend，完全免權限！）
const raw = (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "gdg-friend";
const receiver = raw.replace(/[^\x20-\x7e]/g, "").slice(0, 24) || "gdg-friend";

const rgb = (r, g, b, s) => `\x1b[38;2;${r};${g};${b}m${s}\x1b[0m`;

console.log("---");
console.log('title: "我的 2026 聖誕賀卡"');
console.log(`to_message: "嗨 @${receiver}，祝你 2027 不會被資安事故打到！"`);
console.log('theme: "midnight"');
console.log("---");

const tree = [
  "          *",
  "         /|\\",
  "        /*|*\\",
  "       /*o|o*\\",
  "      /*|o|o|*\\",
  "     /_________\\",
  "         |#|    ",
  `  MERRY CHRISTMAS @${receiver}!`,
];

for (const [i, line] of tree.entries()) {
  if (i === 0) console.log(rgb(255, 224, 96, line));
  else if (i === tree.length - 1) console.log(rgb(120, 210, 255, line));
  else console.log(rgb(68, 210, 112, line));
}
