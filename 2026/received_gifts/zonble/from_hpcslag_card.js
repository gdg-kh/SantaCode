// SantaCode 2026 | hpcslag | A little tree, a little light.
// Static card: node card.js gdg-friend
// Scale-in preview: node card.js gdg-friend --animate
// No dependencies; the default output is deterministic and judge-compatible.
const args = globalThis.Deno?.args ?? globalThis.process?.argv?.slice(2) ?? [];
const receiver = (args.find(arg => !arg.startsWith('--')) || 'gdg-friend')
  .replace(/[^A-Za-z0-9-]/g, '').slice(0, 39) || 'gdg-friend';
const animate = args.includes('--animate');
const width = 70;
const height = 32;
const palette = {
  snow: [170, 205, 229], green: [65, 196, 134], dark: [32, 137, 108],
  gold: [255, 211, 105], red: [255, 113, 130], ice: [105, 222, 238],
  trunk: [193, 142, 102], white: [237, 246, 255],
};
const color = (text, tone) => `\x1b[38;2;${palette[tone].join(';')}m${text}\x1b[0m`;

function frame(scale = 1) {
  const grid = Array.from({ length: height }, () => Array.from({ length: width }, () => [' ', 'white']));
  function put(x, y, text, tone = 'white') {
    for (let i = 0; i < text.length; i++) {
      if (grid[y]?.[x + i]) grid[y][x + i] = [text[i], tone];
    }
  }
  function center(y, text, tone) { put(Math.floor((width - text.length) / 2), y, text, tone); }
  put(0, 0, '+' + '-'.repeat(width - 2) + '+', 'gold');
  put(0, height - 1, '+' + '-'.repeat(width - 2) + '+', 'gold');
  for (let y = 1; y < height - 1; y++) {
    put(0, y, '|', 'gold'); put(width - 1, y, '|', 'gold');
  }
  center(2, 'S A N T A C O D E   /   2 0 2 6', 'gold');
  center(3, 'a little tree, a little light', 'snow');
  // Seedless snowfall: repeatable in every runtime and on every render.
  for (let y = 5; y < 25; y++) {
    for (let x = 3; x < width - 3; x++) {
      if ((x * 29 + y * 43) % 97 === 0) put(x, y, '.', 'snow');
      if ((x * 17 + y * 31) % 193 === 0) put(x, y, '+', 'ice');
    }
  }
  const cx = Math.floor(width / 2);
  const base = 23;
  const treeHeight = Math.max(3, Math.round(16 * scale));
  const top = base - treeHeight;
  put(cx, top - 1, '*', 'gold');
  if (scale > 0.7) {
    put(cx - 2, top - 1, '-', 'gold'); put(cx + 2, top - 1, '-', 'gold');
    put(cx, top - 2, '|', 'gold');
  }
  for (let row = 0; row < treeHeight; row++) {
    // Three overlapping boughs create a layered fir silhouette.
    const tier = Math.floor(row * 3 / treeHeight);
    const local = row - Math.ceil(tier * treeHeight / 3);
    const half = Math.max(1, Math.round((tier * 4 + local + 1) * scale));
    for (let dx = -half; dx <= half; dx++) {
      const edge = Math.abs(dx) === half;
      let char = edge ? (dx < 0 ? '/' : '\\') : '^';
      let tone = row % 2 ? 'green' : 'dark';
      if (!edge && (dx + row * 2 + 50) % 7 === 0) { char = 'o'; tone = 'red'; }
      else if (!edge && (dx - row + 60) % 9 === 0) { char = '*'; tone = 'gold'; }
      else if (!edge && (dx + row + 40) % 6 === 0) { char = '~'; tone = 'gold'; }
      put(cx + dx, top + row, char, tone);
    }
  }
  put(cx - 1, base, '|#|', 'trunk');
  put(cx - 1, base + 1, '|#|', 'trunk');
  put(cx - 13, base + 1, '[==|==]', 'red');
  put(cx + 7, base + 1, '[+|+]', 'ice');
  center(25, '_'.repeat(42), 'snow');
  center(27, `MERRY CHRISTMAS, @${receiver}!`, 'gold');
  center(28, 'May your ideas grow and your builds stay green.', 'white');
  center(30, 'with light & good commits / @hpcslag', 'ice');
  return grid.map(row => {
    // Group adjacent colors to keep stdout comfortably below 256 KB.
    let result = '', run = '', tone = row[0][1];
    for (const [char, nextTone] of row) {
      if (nextTone !== tone) { result += color(run, tone); run = ''; tone = nextTone; }
      run += char;
    }
    return result + color(run, tone);
  }).join('\n');
}

async function main() {
  if (animate) {
    // One finite, GIF-like zoom: 24 frames in 1.7 seconds, then hold the card.
    for (let step = 0; step < 24; step++) {
      const t = step / 23;
      const scale = 0.12 + 0.88 * (1 - (1 - t) ** 3);
      console.log('\x1b[H\x1b[2J' + frame(scale));
      await new Promise(resolve => setTimeout(resolve, 70));
    }
  } else {
    console.log('---');
    console.log('title: "A Little Tree, A Little Light"');
    console.log(`to_message: "Dear @${receiver}, may your ideas grow and your builds stay green. Merry Christmas! From @hpcslag"`);
    console.log('theme: "midnight"');
    console.log('---');
    console.log(frame());
  }
}
main();
