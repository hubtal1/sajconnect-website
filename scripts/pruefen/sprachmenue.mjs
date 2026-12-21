// Sprachmenü auf Handy und Desktop: öffnen, schließen, Tastatur, Wechsel.
// Aufruf: node scripts/pruefen/sprachmenue.mjs <adresse>
import { chromium, watch } from "./browser.mjs";

const BASE = process.argv[2].replace(/\/$/, "");
const browser = await chromium.launch();
let failed = 0;

async function run(width, path, language, target) {
  const page = await browser.newPage({ viewport: { width, height: 812 } });
  page.setDefaultTimeout(10000);
  const errors = watch(page);
  const steps = [];
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  const list = page.locator("header ul:has(a[hreflang])");
  const button = page.locator("header button[aria-haspopup]");

  steps.push(["anfangs zu", !(await list.isVisible())]);
  await button.click();
  steps.push(["öffnet sich", await list.isVisible()]);
  steps.push(["drei Links", (await list.locator("a").count()) === 3]);
  const box = await list.boundingBox();
  steps.push(["ganz im Bild", !!box && box.x >= 0 && box.x + box.width <= width]);
  await page.mouse.click(5, 600);
  steps.push(["Klick daneben schließt", !(await list.isVisible())]);
  await button.focus();
  await page.keyboard.press("Tab");
  steps.push(["zu: nicht per Tabulator erreichbar", !(await page.evaluate(() => document.activeElement?.hasAttribute("hreflang")))]);
  await button.click();
  await list.getByText(language).click();
  await page.waitForURL("**" + target);
  steps.push([`Wechsel nach ${target}`, (await page.locator("html").getAttribute("lang"))?.toLowerCase() === target.split("/")[1]]);
  await page.waitForTimeout(1000);
  steps.push(["danach wieder zu", !(await list.isVisible())]);
  const breaks = errors.filter((text) => /hydrat|Minified React|TypeError/i.test(text));
  steps.push([`keine Skriptfehler ${breaks.join(" | ")}`, !breaks.length]);

  const bad = steps.filter(([, good]) => !good).map(([text]) => text);
  failed += bad.length;
  console.log(`${bad.length ? "FEHLER" : "OK"} ${width}px ${path}${bad.length ? ": " + bad.join(", ") : ""}`);
  await page.close();
}

const runs = await Promise.allSettled([
  run(1280, "/de/6g/", "English", "/en/6g/"),
  run(375, "/de/6g/", "Português", "/pt-br/6g/"),
  run(1280, "/en/blog/cause-15/", "Deutsch", "/de/blog/cause-15/"),
  run(375, "/pt-br/", "English", "/en/"),
]);
for (const { reason } of runs.filter((result) => result.status === "rejected")) {
  failed++;
  console.log("ABBRUCH", reason.message.slice(0, 300));
}
await browser.close();
process.exit(failed ? 1 : 0);
