import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

await page.evaluate(() => {
  document.getElementById("antes-despues")?.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(1000);

const info = await page.evaluate(() => {
  const section = document.getElementById("antes-despues");
  const card = section?.querySelector("article")?.parentElement;
  return {
    style: card?.getAttribute("style"),
    rect: card?.getBoundingClientRect(),
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
