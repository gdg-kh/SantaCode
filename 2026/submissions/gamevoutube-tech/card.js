const height = 10;
const trunk = Math.round(height / 3);

// 畫樹葉部分
for (let i = 0; i < height; i++) {
    const spaces = " ".repeat(height - i);
    const stars = "*".repeat(2 * i + 1);
    console.log(spaces + stars);
}

// 畫樹幹部分
for (let i = 0; i < trunk; i++) {
    const spaces = " ".repeat(height - 1);
    console.log(spaces + "| |");
}
