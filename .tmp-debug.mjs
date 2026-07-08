import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

const info = await page.evaluate(() => {
  const section = document.getElementById("antes-despues");
  if (!section) return { found: false };
  const cards = section.querySelectorAll("article");
  return {
    found: true,
    sectionHTML: section.outerHTML.slice(0, 2000),
    cardCount: cards.length,
    firstCardRect: cards[0] ? cards[0].getBoundingClientRect() : null,
    firstCardStyle: cards[0] ? getComputedStyle(cards[0]).cssText.slice(0, 500) : null,
  };
});
console.log(JSON.stringify(info, null, 2));

await browser.close();
