// SantaCode 2026 - Mant0u
// 彩虹壓克力聖誕樹：十一片三角形壓克力繞著中軸排成一棵樹，用光線投射逐點算出折射的彩光。
//
//   看賀卡：node card.js <收禮人>
//   轉起來：node card.js <收禮人> spin      （Ctrl+C 結束，終端機需支援 TrueColor）
//
// 每位收禮人的 ID 會決定樹停在哪個角度，所以每個人看到的光都不一樣。

const 參數 = globalThis.Deno?.args ?? globalThis.process?.argv?.slice(2) ?? [];
const 收禮人 = (參數[0] || "gdg-friend").replace(/[^\x21-\x7e]/g, "").replace(/["\\]/g, "").slice(0, 40) || "gdg-friend";
const 要旋轉 = 參數[1] === "spin";

// ---------- 小工具 ----------
const 一圈 = Math.PI * 2;
const 夾住 = (v, 小 = 0, 大 = 1) => Math.min(大, Math.max(小, v));
const 小數 = (v) => v - Math.floor(v);

// FNV-1a：把 ID 變成固定的數字
let 種子 = 2166136261;
for (const 字 of 收禮人) 種子 = Math.imul(種子 ^ 字.charCodeAt(0), 16777619) >>> 0;
種子 = Math.imul(種子 ^ (種子 >>> 15), 2246822507) >>> 0;

// 色相 0~1 -> 飽和的光譜色 [r, g, b]
const 光譜 = (h) =>
  [0, 2 / 3, 1 / 3].map((差) => 夾住(Math.abs(小數(h + 差) * 6 - 3) - 1) ** 1.25);

// ---------- 場景（樹高 = 1，y 軸是樹的中軸） ----------
const 片數 = 11;
const 底半徑 = 0.43;
// 畫布只收半形 ASCII，所以挑的都是半形顏文字
const 顏文字 = [
  "(^_^)", "^w^", "(o.o)", "<3", "(>_<)", "UwU", "(^o^)", "(-_-)zZ", ":3", "\\(^o^)/", "(*^-^*)", "=^.^=", "(^_~)",
  "OwO", "(T_T)", ":D", "(='.'=)", "xD", "(@_@)", ">w<", "d(^_^)b", ":P", "(^3^)", "(u_u)", "<(^.^)>", "^_^", "(*_*)", "n_n",
];
// 今年一起交換禮物的人（收禮人不在名單上也會自動加進來）
const 參與者 = ["Mant0u", "zonble", "rhaung", "AndyAWD", "YuanLiou", "mosquitojoe85", "gamevoutube-tech"];
if (!參與者.some((名) => 名.toLowerCase() === 收禮人.toLowerCase())) 參與者.push(收禮人);
參與者.sort((a, b) => a.length - b.length); // 短的在上、長的在下，剛好順著樹形
const 鏡頭 = { 距離: 2.9, 高度: 0.34 };

// 一道光穿過所有壓克力片，把每片的顏色加起來
function 投射(u, v, 葉片, 線寬) {
  const 光 = [0, 0, 0];
  for (const 片 of 葉片) {
    const 分母 = u * 片.sin + 片.cos;
    if (Math.abs(分母) < 1e-6) continue;
    const t = (鏡頭.距離 * 片.cos) / 分母;
    if (t <= 0) continue;

    // 命中點換算成片上的座標：離中軸多遠、離地多高（y < 0 是地板的倒影）
    const 半徑 = u * t * 片.cos + (鏡頭.距離 - t) * 片.sin;
    const y = 鏡頭.高度 + v * t;
    const 高 = Math.abs(y);
    const 邊界 = 底半徑 * (1 - 高);
    if (高 >= 1 || 半徑 < 0 || 半徑 > 邊界) continue;

    const s = 半徑 / 邊界; // 0 = 中軸、1 = 外緣；等 s 線全部匯聚到樹頂
    const 倒影 = y < 0 ? 0.42 * Math.exp(高 * -13) : 1;

    // 片內分成三道光帶，每道折射出不同的顏色
    const 光帶 = s > 0.8 ? 2 : s > 0.46 ? 1 : 0;
    const 帶色 = 光譜(片.色相 + [0.17, 0.07, 0][光帶]);
    const 面光 = 片.亮度 * [0.06, 0.3, 1][光帶] * (0.72 + 0.28 * (1 - 高));

    // 切邊會導光，比面更亮、更白
    const 邊 = Math.exp(-((((邊界 - 半徑) * 片.壓縮) / 線寬) ** 2)) * 片.邊亮;
    const 底 = Math.exp(-((高 / (線寬 * 0.9)) ** 2)) * 0.6;
    for (let c = 0; c < 3; c++) {
      光[c] += 倒影 * (帶色[c] * (面光 + 底) + (0.35 + 0.65 * 帶色[c]) * 邊);
    }
  }
  return 光;
}

// ---------- 把場景畫成字元 ----------
function 畫一幀(角度, 寬, 高, 字元比 = 0.6) {
  const 每單位列數 = Math.min(高 * 0.83, (寬 * 字元比) / (底半徑 * 2.45));
  const 頂列 = Math.max(1, Math.round((高 - 每單位列數 * 1.13) * 0.4));
  const 焦距 = 鏡頭.距離 * 每單位列數;
  const 地平列 = 頂列 + (1 - 鏡頭.高度) * 每單位列數;
  const 中欄 = (寬 - 1) / 2;
  const 線寬 = 0.55 / 每單位列數;

  const 葉片 = Array.from({ length: 片數 }, (_, i) => {
    const θ = 角度 + (i / 片數) * 一圈;
    const cos = Math.cos(θ), sin = Math.sin(θ);
    const 側 = Math.abs(cos);
    return {
      cos, sin,
      壓縮: Math.max(0.12, 側),
      // 色相同時跟著片號與視角走，轉動時顏色會流動，就像雙色鍍膜
      色相: (i * 4) / 片數 + 0.2 * sin,
      亮度: 0.07 + 1.05 * (0.5 + 0.5 * Math.cos(2 * θ - 0.7)) ** 5,
      邊亮: 0.55 + 0.4 * 夾住(sin),
    };
  });

  // 1. 光線投射（每格取 2x3 個樣本）
  const 光圖 = Array.from({ length: 高 }, (_, 列) =>
    Array.from({ length: 寬 }, (_, 欄) => {
      const 和 = [0, 0, 0];
      for (let k = 0; k < 6; k++) {
        const u = ((欄 - 中欄 + ((k % 2) - 0.5) * 0.5) * 字元比) / 焦距;
        const v = (地平列 - 列 - (Math.floor(k / 2) - 1) / 3) / 焦距;
        投射(u, v, 葉片, 線寬).forEach((值, c) => (和[c] += 值 / 6));
      }
      return 和;
    }));

  // 2. 光暈：橫直各模糊一次再疊回去
  const 核 = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((d) => [d, Math.exp((-d * d) / 9)]);
  const 核和 = 核.reduce((a, [, w]) => a + w, 0);
  const 模糊 = (圖, dx, dy) => 圖.map((行, y) => 行.map((_, x) => {
    const 和 = [0, 0, 0];
    for (const [d, w] of 核) {
      const 點 = 圖[y + d * dy]?.[x + d * dx];
      if (點) for (let c = 0; c < 3; c++) 和[c] += (Math.min(1.2, 點[c]) * w) / 核和;
    }
    return 和;
  }));
  const 光暈 = 模糊(模糊(光圖, 1, 0), 0, 1);

  // 3. 用 / | \ 描出每片壓克力的輪廓，其餘依亮度挑字元
  const 筆畫 = Array.from({ length: 高 }, () => Array(寬).fill(""));
  const 投影 = (半徑, y, 片) => {
    const 深 = 鏡頭.距離 - 半徑 * 片.sin;
    return [中欄 + (半徑 * 片.cos * 焦距) / 深 / 字元比, 地平列 - ((y - 鏡頭.高度) * 焦距) / 深];
  };
  const 描線 = ([x0, y0], [x1, y1]) => {
    const 步數 = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) || 1;
    const 斜率 = (x1 - x0) / (y1 - y0 || 1e-6);
    const 字 = Math.abs(斜率) > 2.4 ? "=" : Math.abs(斜率) < 0.22 ? "|" : 斜率 < 0 ? "/" : "\\";
    for (let i = 0; i <= 步數; i++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / 步數), y = Math.round(y0 + ((y1 - y0) * i) / 步數);
      if (筆畫[y]?.[x] !== undefined) 筆畫[y][x] = 字;
    }
  };
  for (const 片 of 葉片) {
    描線(投影(0, 0, 片), 投影(底半徑, 0, 片));
    描線(投影(0, 1, 片), 投影(底半徑, 0, 片));
  }

  const 濃淡 = " .:-=+*#%@";
  const 畫布 = 光圖.map((行, y) => 行.map((光, x) => {
    const 合 = 光.map((v, c) => 1 - Math.exp(-(v * 1.25 + 光暈[y][x][c] * 0.5)));
    const 亮 = Math.max(...合);
    const 字 = 筆畫[y][x] || 濃淡[Math.min(9, Math.floor(亮 * 10.5))];
    const 提亮 = 筆畫[y][x] ? 0.3 : 0.06;
    return {
      字,
      前景: 合.map((v) => 夾住(v * 1.15 + 提亮) * 255),
      背景: 合.map((v, c) => v * 0.74 * 255 + [3, 4, 8][c]),
    };
  }));

  const 寫字 = (列, 欄, 文字, 前景) => [...文字].forEach((字, i) => {
    const 格 = 畫布[列]?.[欄 + i];
    if (格) Object.assign(格, { 字, 前景 });
  });

  // 顏文字貼在壓克力片上（用片上的 3D 座標定位），所以會跟著樹一起轉
  const 佔用 = new Set();
  const 由近到遠 = 葉片.map((片, i) => ({ 片, i })).sort((a, b) => b.片.sin - a.片.sin);

  // 先放名字：每個人固定一個高度，挑最不會蓋到輪廓線的那片壓克力
  參與者.forEach((名, 順位) => {
    // 高度、左右、離中軸多遠都由種子打散，才會自然地混在顏文字裡
    const 亂數 = (n) => 小數(Math.sin(種子 % 9973 + 順位 * 12.99 + n * 78.23) * 43758.5);
    const y = 0.7 - (0.6 * (順位 + 亂數(1) * 0.7)) / 參與者.length;
    const 靠右 = 亂數(2) > 0.5, 目標 = 0.35 + 0.4 * 亂數(3);
    let 最佳 = null;
    for (const { 片 } of 由近到遠) {
      for (let s = 0.2; s <= 0.85; s += 0.05) {
        const [中心, 列] = 投影(底半徑 * (1 - y) * s, y, 片).map(Math.round);
        const 欄 = 中心 - Math.floor(名.length / 2);
        let 代價 = (1 - 片.sin) * 0.4 + Math.abs(s - 目標) * 2;
        if (片.cos > 0 !== 靠右) 代價 += 1.5;
        for (let n = 0; n < 名.length; n++) {
          if (筆畫[列]?.[欄 + n] !== "") 代價 += 1;
          if (佔用.has(`${列},${欄 + n}`)) 代價 += 99;
        }
        // 頭尾超出樹的外緣就不算貼在片上
        const 樹寬 = (底半徑 * (1 - y) * 每單位列數) / 字元比;
        if (Math.max(中欄 - 欄, 欄 + 名.length - 中欄) > 樹寬) 代價 += 20;
        if (!最佳 || 代價 < 最佳.代價) 最佳 = { 代價, 列, 欄, 片 };
      }
    }
    const { 列, 欄, 片 } = 最佳;
    for (let n = -1; n <= 名.length; n++) 佔用.add(`${列},${欄 + n}`);
    寫字(列, 欄, 名, 光譜(片.色相).map((v) => 165 + 90 * v)); // 和顏文字同色
  });

  for (const { 片, i } of 由近到遠) {
    const 臉色 = 光譜(片.色相).map((v) => 165 + 90 * v);
    for (let j = 0; j < 40; j++) {
      const y = 0.05 + (Math.floor(j / 2) + ((i * 5) % 11) / 11) * 0.04;
      const s = (j % 2 ? 0.36 : 0.74) + 0.09 * Math.sin(i * 3 + j * 2.4);
      if (y > 0.86) continue;
      const [中心, 列] = 投影(底半徑 * (1 - y) * s, y, 片).map(Math.round);
      // 從種子指定的那個開始找，挑第一個不會蓋到輪廓線、也不會撞到別人的
      const 起 = (種子 + i * 7 + j * 5) % 顏文字.length;
      for (let k = 0; k < 顏文字.length; k++) {
        const 臉 = 顏文字[(起 + k) % 顏文字.length];
        const 欄 = 中心 - Math.floor(臉.length / 2);
        const 格子 = Array.from({ length: 臉.length }, (_, n) => 欄 + n);
        if (格子.some((x) => 筆畫[列]?.[x] !== "")) continue;
        if ([欄 - 1, ...格子, 欄 + 臉.length].some((x) => 佔用.has(`${列},${x}`))) continue;
        格子.forEach((x) => 佔用.add(`${列},${x}`));
        寫字(列, 欄, 臉, 臉色);
        break;
      }
    }
  }

  // 樹頂的光點
  寫字(頂列, Math.round(中欄), "*", [255, 255, 255]);

  return { 畫布, 寫字 };
}

// 相同顏色的格子共用一組色碼，輸出才不會太肥
function 上色(畫布) {
  const 量化 = (色) => 色.map((v) => Math.min(255, Math.round(v / 8) * 8)).join(";");
  return 畫布.map((行) => {
    let 前 = "", 背 = "", 出 = "";
    for (const { 字, 前景, 背景 } of 行) {
      const 新背 = 量化(背景), 新前 = 字 === " " ? 前 : 量化(前景);
      const 碼 = [];
      if (新前 !== 前) 碼.push(`38;2;${新前}`);
      if (新背 !== 背) 碼.push(`48;2;${新背}`);
      if (碼.length) 出 += `\x1b[${碼.join(";")}m`;
      出 += 字;
      前 = 新前;
      背 = 新背;
    }
    return 出 + "\x1b[0m";
  });
}

function 題字(幀, 寬, 高) {
  const 灰 = [205, 208, 215], 暗 = [130, 134, 146];
  幀.寫字(1, 3, "Mant0u", 灰);
  幀.寫字(2, 3, "Acrylic Tree", 暗);
  const 右 = (列, 字, 色) => 幀.寫字(列, 寬 - 3 - 字.length, 字, 色);
  右(1, "Season's Greetings", 灰);
  右(2, "2026", 暗);
  const 署名 = `Merry Christmas, @${收禮人}`;
  幀.寫字(高 - 2, Math.round((寬 - 署名.length) / 2), 署名, [240, 240, 245]);
}

// ---------- 輸出 ----------
const 起始角度 = (種子 / 2 ** 32) * 一圈;
if (要旋轉) {
  const 終端 = globalThis.process?.stdout;
  let 轉動中 = true;
  globalThis.process?.on?.("SIGINT", () => (轉動中 = false));
  const 寫 = (字串) => (終端?.write ? 終端.write(字串) : console.log(字串));
  寫("\x1b[?1049h\x1b[?25l"); // 切到替代畫面並藏起游標
  const 起點 = Date.now();
  while (轉動中) {
    const 開始 = Date.now();
    const 高 = Math.min(60, Math.max(20, (終端?.rows ?? 40) - 1));
    const 寬 = Math.min(終端?.columns ?? 100, Math.round(高 * 2.1));
    const 幀 = 畫一幀(起始角度 + ((開始 - 起點) / 9000) * 一圈, 寬, 高, 0.5);
    題字(幀, 寬, 高);
    寫("\x1b[H" + 上色(幀.畫布).join("\x1b[K\n") + "\x1b[J");
    await new Promise((好) => setTimeout(好, Math.max(5, 50 - (Date.now() - 開始))));
  }
  寫("\x1b[?25h\x1b[?1049l");
} else {
  const 寬 = 112, 高 = 70;
  const 幀 = 畫一幀(起始角度, 寬, 高);
  題字(幀, 寬, 高);
  console.log("---");
  console.log('title: "彩虹壓克力聖誕樹"');
  console.log(`to_message: "@${收禮人} 聖誕快樂！願你的 2027 每個角度都發光"`);
  console.log('theme: "midnight"');
  console.log("---");
  console.log(上色(幀.畫布).join("\n"));
}
