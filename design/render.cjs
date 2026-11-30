// Renders design/cassistai-icon.svg into the web logo and the Android icons.
// Usage: node design/render.cjs  (CHROME=/path/to/chromium if Playwright has no browser)
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const svg = fs.readFileSync(path.join(__dirname, "cassistai-icon.svg"), "utf8");
const BG = "#5B1F5E";
// fill: share of the canvas the drawing takes; bg: square background or none.
const jobs = [
  { out: "public/cassis.png", size: 512, fill: 0.9, bg: true, radius: 0.22 },
  ...[["mdpi", 1], ["hdpi", 1.5], ["xhdpi", 2], ["xxhdpi", 3], ["xxxhdpi", 4]].flatMap(([d, k]) => [
    // Legacy icon (old Androids): the whole rounded square.
    { out: `android/app/src/main/res/mipmap-${d}/ic_launcher.png`, size: 48 * k, fill: 0.9, bg: true, radius: 0.22 },
    // Adaptive foreground: Android cuts the edges, so the drawing stays in the safe middle.
    { out: `android/app/src/main/res/mipmap-${d}/ic_launcher_foreground.png`, size: 108 * k, fill: 0.57, bg: false },
  ]),
];
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const p = await b.newPage();
  for (const j of jobs) {
    await p.setViewportSize({ width: j.size, height: j.size });
    await p.setContent(`<html><body style="margin:0;background:transparent">
      <div style="width:${j.size}px;height:${j.size}px;${j.bg ? `background:${BG};border-radius:${j.size * j.radius}px;` : ""}">
      ${svg.replace("<svg ", `<svg width="${j.size}" height="${j.size}" `)}</div></body></html>`);
    await p.evaluate((fill) => {
      const g = document.querySelector("#art"), bb = g.getBBox();
      const s = Math.min((220 * fill) / bb.width, (220 * fill) / bb.height);
      g.setAttribute("transform", `translate(${110 - (bb.x + bb.width / 2) * s} ${110 - (bb.y + bb.height / 2) * s}) scale(${s})`);
    }, j.fill);
    await p.screenshot({ path: path.join(root, j.out), omitBackground: true });
    console.log("ok", j.out);
  }
  await b.close();
})();
