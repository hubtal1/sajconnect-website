// Bildschirmfotos ganzer Seiten ohne Cookie-Hinweis.
// Aufruf: node scripts/pruefen/bilder.mjs <adresse> <ordner> <breite> <light|dark> <pfad> [weitere Pfade …]
import { mkdirSync } from "node:fs";
import { chromium, url } from "./browser.mjs";

const [base, dir, width, mode, ...paths] = process.argv.slice(2);
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch();

async function shoot(path) {
  const context = await browser.newContext({ viewport: { width: Number(width), height: 900 } });
  await context.addInitScript((theme) => {
    localStorage.setItem("saj_theme", theme);
    localStorage.setItem("saj_cookie_consent_v1", JSON.stringify({ consent: "decline", at: new Date().toISOString() }));
  }, mode);
  const page = await context.newPage();
  await page.goto(url(base, path));
  await page.waitForTimeout(400);
  // Einmal durchrollen, damit nachladende Bilder erscheinen.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      scrollTo(0, y);
      await new Promise((next) => setTimeout(next, 40));
    }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
  const file = `${dir}/${path.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "start"}-${width}-${mode}.png`;
  await page.screenshot({ path: file, fullPage: true });
  console.log(file);
  await context.close();
}

await Promise.all(paths.map(shoot));
await browser.close();
