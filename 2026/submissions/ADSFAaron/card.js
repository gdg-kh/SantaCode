// The Other Wall — each slice constrains the two shadows of the same points.
// Layer | offsets along y (fir) | offsets along x (reindeer), inclusive.
const slices = `00|55-56|23-25,41-43
01|55-56|23-25,32-33,41-43
02|54-57|18-19,23-24,31-33,42-43
03|53-58|17-19,22-24,31-33,42-43,50-51
04|48-63|11-12,17-19,22-24,31-32,42-43,49-51
05|50-61|3-4,11-12,16-18,22-24,30-32,41-43,47-50
06|51-60|3-5,10-12,16-18,22-24,30-32,41-43,46-49
07|52-59|3-6,11-12,16-18,22-24,30-32,40-48
08|51-60|4-7,11-12,16-18,22-24,30-32,38-46
09|51-52,55,59-60|5-9,11-13,16-18,22-24,31-44
10|54-56|7-14,16-18,22-26,31-41
11|53-57|8-19,23-27,29-35
12|52-58|11-19,23-32
13|51-59|15-20,23-30
14|50-60|18-22,24-28,39
15|50-61|20-27,35-39
16|50-62|18-38
17|48-52,55-62|16-37
18|46-52,55-65|14-34
19|44-67|10-32
20|45-66|6-35
21|42-58,61-69|4-38
22|40-58,61-71|3-20,22-41
23|38-73|3-17,23-44
24|43-66|4-8,24-47
25|42-44,47-62,66-67|24-50
26|45-64|24-56,72-87,102-103
27|44-65|25-91,99-103
28|43-66|25-93,96-103
29|40-45,48-67|25-103
30|37-45,48-71|25-102
31|34-62,65-75|26-100
32|33-62,65-75|26-98
33|31-77|26-97
34|26-82|26-98
35|27-81|27-98
36|30-54,57-64,67-69,71-78|27-98
37|29-33,37-42,45-54,57-65,70,77-78|28-97
38|37-38,43-67|28-97
39|39-71|29-96
40|35-74|30-95
41|31-78|31-47,51-95
42|30-39,42-71,74-78|31-47,58-69,72-96
43|29-39,42-71,74-80|30-46,72-78,81-96
44|24-85|29-36,38-46,71-78,84-97
45|19-89|28-35,38-46,71-77,85-98
46|21-50,53-88|27-34,38-45,70-77,87-99
47|24-31,35-40,43-50,53-69,72-75,78-85|26-32,38-45,69-77,88-100
48|23-25,36-37,41-71,75-76,84-85|25-31,38-44,68-76,90-101
49|40-72|24-30,38-43,68-75,91-100
50|37-73|23-29,38-43,68-74,92-99
51|33-76|22-28,38-44,67-73,93-98
52|29-80|21-27,39-44,67-72,94-99
53|26-43,46-84|21-26,39-44,67-71,94-99
54|25-31,34-43,46-59,62-85|20-25,40-45,67-71,95-99
55|21-31,34-59,62-75,78-87|19-24,40-45,66-71,95-100
56|17-75,78-92|18-23,40-45,66-70,95-100
57|13-97|17-22,41-46,65-70,95-101
58|16-41,44-49,52-59,62-70,72-96|16-21,41-46,65-69,96-101
59|21-29,33-37,43-45,52-59,67-69,76-81,85-93|15-20,41-47,64-69,96-101
60|20-23,32-33,52-59,79-80,91-94|14-20,42-47,63-68,96-102
61|52-59|13-19,42-48,62-68,96-103
62|52-59|12-19,42-49,61-68,97-104
63|52-59|11-18,43-50,60-68,98-105`;

const WIDTH = 336;
const HEIGHT = 112;
const CENTER = WIDTH / 2;
const SLOPE = 0.135;
const HORIZON = 66;

function decodeMasks() {
  function expand(ranges) {
    const indices = [];
    for (const range of ranges.split(",")) {
      const [start, end = start] = range.split("-").map(Number);
      for (let i = start; i <= end; i++) indices.push(i);
    }
    return indices;
  }

  return slices.split("\n").map(line => {
    const [layer, tree, deer] = line.split("|");
    return { k: Number(layer), tree: expand(tree), deer: expand(deer) };
  });
}

function randomSource(name) {
  let seed = 2166136261;
  for (const ch of name) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619) >>> 0;
  let x = seed || 1;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 4294967296;
  };
}

function makeCloud(layers, name) {
  const random = randomSource(name);
  const points = [];

  // Repeat samples from the shorter silhouette without skipping any offsets.
  function shuffle(group, n) {
    const seq = Array.from({ length: n }, (_, i) => group[Math.floor(i * group.length / n)]);
    for (let i = 0; i < n; i++) {
      const j = i + Math.floor((n - i) * 0.26 * random());
      [seq[i], seq[j]] = [seq[j], seq[i]];
    }
    return seq;
  }

  for (const { k, tree, deer } of layers) {
    const n = Math.max(tree.length, deer.length);
    const seen = new Set();
    for (let pass = 0; pass < 2; pass++) {
      const a = shuffle(tree, n);
      const b = shuffle(deer, n);
      const shift = pass === 1 && k >= 16 && k <= 54
        ? Math.floor(n * (0.115 + 0.105 * Math.sin(0.211 * k))) : 0;
      for (let i = 0; i < n; i++) {
        const y = a[i];
        const x = b[(i + shift) % n];
        const pair = y * 112 + x; // Each offset is in [0, 111].
        if (seen.has(pair)) continue;
        seen.add(pair);
        points.push({ x: 40.5 + x, y: 40.5 + y, z: 67.5 - k });
      }
    }
  }
  return points;
}

function projectCloud(points) {
  const tree = new Set();
  const deer = new Set();
  const gold = new Map();
  const reflection = new Set();

  function project(x, y, z) {
    const col = Math.floor(CENTER + x - y);
    const row = Math.round(HORIZON + SLOPE * (x + y) - z);
    return row * WIDTH + col;
  }

  for (const { x, y, z } of points) {
    tree.add(project(0, y, z));
    deer.add(project(x, 0, z));

    const cell = project(x, y, z);
    const previous = gold.get(cell);
    gold.set(cell, {
      depth: Math.max(x + y, previous?.depth ?? 0),
      count: 1 + (previous?.count ?? 0),
    });
    // Foreshorten the inverted cloud on the floor.
    reflection.add(project(x, y, -0.31 * z - 4));
  }
  return { tree, deer, gold, reflection };
}

const mint = [0x13454b, 0x237c82, 0x40b8b7, 0x4cebd7, 0x7effe0, 0xacffed, 0xe7fff7];
const ice = [0x253e67, 0x466ba2, 0x6fa1f3, 0x91ccff, 0xb2e2ff, 0xd1efff, 0xf2f9ff];
const amber = [0xba5918, 0xe88a26, 0xffaf42, 0xffce6e, 0xffe598, 0xfff3bf, 0xfffede];
const jadeFloor = [0x123439, 0x155c5d, 0x258f88, 0x47c8b9];
const blueFloor = [0x1e304c, 0x325792, 0x5889ca, 0x86baff];
const goldFloor = [0x503417, 0x885220, 0xb67a34, 0xe3ab55];

function ramp(colors, t) {
  const level = Math.round(Math.max(0, Math.min(1, t)) * (colors.length - 1));
  return colors[level];
}

function fade(start, end, x) {
  const t = Math.max(0, Math.min(1, (x - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function rimColor(shadow, i, left, col, h) {
  // A dot inside a small, enclosed gap in the fir is a fairy light.
  const near = step => shadow.has(i + step) || shadow.has(i + 2 * step);
  if (left && near(-1) && near(1) && near(-WIDTH) && near(WIDTH)) return 0xffdc63;
  if (left && h > 57.5) return 0xffe67c;
  if (!left && col < 214 && h > 42 && h < 48) return 0xff705d;
  return left ? 0xe7fff7 : 0xf2f9ff;
}

function shadeScene({ tree, deer, gold, reflection }) {
  // Keep the room's light and snow independent of the receiver's pairing.
  const random = randomSource("midnight");
  const neighbors = [-WIDTH - 1, -WIDTH, -WIDTH + 1, -1, 1, WIDTH - 1, WIDTH, WIDTH + 1];
  const pixels = new Uint32Array(WIDTH * HEIGHT);

  for (let i = 0; i < pixels.length; i++) {
    const col = i % WIDTH;
    const row = Math.floor(i / WIDTH);
    const left = col < CENTER;
    const d = Math.abs(col + 0.5 - CENTER);
    const h = HORIZON + SLOPE * d - row;
    const shadow = left ? tree : deer;
    const grain = random();
    const noise = random();
    if (shadow.has(i)) continue;

    // Reserve one bright cell around the silhouette, even at the leading hoof.
    if (neighbors.some(delta => shadow.has(i + delta))) {
      pixels[i] = rimColor(shadow, i, left, col, h);
      continue;
    }

    const inner = left ? fade(37, 64, d) : fade(25, 56, d);
    const falloff = inner * fade(169, 150, d) * fade(0, 8, row);
    if (h >= 0) {
      // Broaden the blue light above the muzzle so even the outer tines read.
      const center = left ? 96 : 96 - 10 * fade(32, 59, h);
      const radius = Math.hypot((d - center) / 67, (h - 35) / 45);
      const light = fade(1.20, 0.68, radius) * falloff;
      if (neighbors.some(delta => shadow.has(i + 2 * delta))) {
        pixels[i] = left ? 0xb6fff2 : 0xd1efff;
      } else if (grain < light) {
        pixels[i] = ramp(left ? mint : ice, 0.16 + 0.50 * (1 - radius) + 0.45 * light);
      }
    } else {
      const pool = fade(82, 12, Math.abs(d - 96)) * fade(34, 0, -h) * fade(110, 97, row) * falloff;
      if (grain < pool * 0.87) {
        pixels[i] = ramp(left ? jadeFloor : blueFloor, pool * 0.48 + noise * 0.17);
      }
    }

    if (Math.abs(h) < 0.5 && grain < falloff) pixels[i] = 0xd3e7ff;
    if (!pixels[i] && noise < 0.012 && row > 4 && row < HEIGHT - 4) pixels[i] = 0x98b7d8;

    // Broken glints below the sculpture. Leave a dark gap before the reflection.
    const drift = Math.round(2 * Math.sin(row * 1.6) + 4 * (noise - 0.5));
    if (reflection.has(i + drift) && grain < 0.8 * fade(111, 95, row) * fade(88, 94, row)) {
      pixels[i] = ramp(goldFloor, 0.53 * fade(109, 93, row) + 0.16 * noise);
    }

    const particle = gold.get(i);
    if (particle) {
      const front = (particle.depth - 130) / 145;
      const band = Math.sin(0.17 * col + 0.29 * row + 1.9 * Math.sin(row * 0.24));
      const intensity = 0.21 + 0.40 * front + 0.09 * Math.min(3, particle.count)
        + 0.23 * band + 0.58 * (noise - 0.5);
      pixels[i] = ramp(amber, grain < 0.06 ? 1 : intensity);
    }
  }
  return pixels;
}

function encodeAnsi(pixels) {
  const lines = [];
  for (let row = 0; row < HEIGHT; row++) {
    let line = "";
    let last = null;
    for (let col = 0; col < WIDTH; col++) {
      const color = pixels[row * WIDTH + col];
      if (!color) {
        line += " ";
        continue;
      }
      const rgb = [color >> 16, (color >> 8) & 255, color & 255];
      if (!last || rgb.some((v, j) => Math.abs(v - last[j]) > 34)) {
        line += `\x1b[38;2;${rgb.join(";")}m`;
        last = rgb;
      }
      line += ".";
    }
    lines.push(line + "\x1b[0m");
  }
  return lines.join("\n");
}

const input = globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2] ?? "";
const receiver = input.replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 40) || "gdg-friend";
const cloud = makeCloud(decodeMasks(), receiver);
const scene = shadeScene(projectCloud(cloud));
console.log(`---
title: "The Other Wall"
to_message: "Merry Christmas from Kaohsiung, @${receiver}!"
theme: "midnight"
---
${encodeAnsi(scene)}`);
