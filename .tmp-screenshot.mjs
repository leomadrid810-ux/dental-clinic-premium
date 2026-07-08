import { chromium } from "playwright";

const url = process.argv[2] ?? "http://localhost:3000";
const outPrefix = process.argv[3] ?? "shot";

const browser = await chromium.launch();

for (const [name, viewport] of [
  ["desktop", { width: 1440, height: 900 }],
  ["mobile", { width: 390, height: 844 }],
]) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    const distance = 400;
    const delay = 60;
    for (let y = 0; y < document.body.scrollHeight; y += distance) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, delay));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(500);
  await page.screenshot({
    path: `C:/Users/LEODAN~1/AppData/Local/Temp/claude/C--Users-Leo-Dan/4e010bf0-bc06-4c99-a0f1-51639ba6dbde/scratchpad/${outPrefix}-${name}.png`,
    fullPage: true,
  });
  console.log(`${name}: screenshot saved, ${errors.length} console errors`);
  errors.forEach((e) => console.log("  ERROR:", e));
  await page.close();
}

await browser.close();
