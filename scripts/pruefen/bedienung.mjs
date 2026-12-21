// Bedienung im echten Browser: Konsole aller Seiten, Hauptknopf auf dem Handy, Cookie-Hinweis,
// hell und dunkel, Kontaktformular (abgefangen, es wird nichts verschickt), Widerspruch.
// Aufruf: node scripts/pruefen/bedienung.mjs <adresse> [ordner für Bilder]
import { chromium, isLive, ownErrors, sitemapPaths, watch } from "./browser.mjs";

const BASE = process.argv[2].replace(/\/$/, "");
const SHOTS = process.argv[3];
const LIVE = isLive(BASE);
const BANNER = '[role="dialog"]:visible, [data-cookie-banner]:visible';
const browser = await chromium.launch();
const lines = [];
let failed = 0;

function report(good, text) {
  if (!good) failed++;
  lines.push(`${good ? "OK     " : "FEHLER "}${text}`);
}

/** Nur live darf Cloudflares Bot-Skript Meldungen auslösen, sonst zählt jede. */
const relevant = (errors, allowed) => ownErrors(errors, LIVE ? allowed : 0);

async function konsole() {
  const paths = [...sitemapPaths(), "/de/do-not-sell/", "/en/do-not-sell/", "/pt-br/do-not-sell/", "/verwaltung/"];
  const total = paths.length;
  const bad = [];
  const worker = async () => {
    const context = await browser.newContext();
    for (let path = paths.shift(); path; path = paths.shift()) {
      const page = await context.newPage();
      const errors = watch(page);
      page.on("response", (answer) => answer.status() >= 400 && errors.push(`${answer.status()} ${answer.url()}`));
      await page.goto(BASE + path, { waitUntil: "load" });
      await page.waitForTimeout(300);
      // Die Anmeldeseite vor der Verwaltung gehört nicht zur Website.
      const own = new URL(page.url()).origin === new URL(BASE).origin;
      const injected = await page.evaluate(() => [...document.scripts].filter((s) => s.textContent.includes("__CF$cv$params")).length);
      const left = own ? relevant(errors, injected) : [];
      if (left.length) bad.push(`\n       ${path} ${left.join(" | ")}`);
      await page.close();
    }
    await context.close();
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  report(!bad.length, `Konsole auf ${total} Seiten${bad.slice(0, 5).join("")}`);
}

async function hauptknopf() {
  const paths = ["de", "en", "pt-br"].flatMap((lang) => ["", "private-5g/", "automotive/", "frmcs/"].map((page) => `/${lang}/${page}`));
  for (const [width, height] of [
    [375, 812],
    [390, 844],
  ]) {
    for (const path of paths) {
      // Eigener Kontext je Seite: der Cookie-Hinweis soll jedes Mal erscheinen.
      const visitor = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true });
      const page = await visitor.newPage();
      await page.goto(BASE + path);
      await page.waitForTimeout(500);
      const { button, banner, pageWidth } = await page.evaluate(() => {
        const link = [...document.querySelectorAll("main a, section a")].find((a) => /\/contact\/$/.test(a.href));
        const fixed = [...document.querySelectorAll("body *")].filter(
          (el) => getComputedStyle(el).position === "fixed" && el.offsetHeight > 40 && el.offsetHeight < 400,
        );
        return {
          button: link?.getBoundingClientRect().bottom,
          banner: Math.min(...fixed.map((el) => el.getBoundingClientRect().top)),
          pageWidth: document.documentElement.scrollWidth,
        };
      });
      const text = `Hauptknopf ${width}px ${path} endet bei ${Math.round(button)}, Hinweis ab ${Math.round(banner)}`;
      report(button < banner && pageWidth <= width, text);
      if (SHOTS && width === 375) await page.screenshot({ path: `${SHOTS}/hauptknopf${path.replace(/\//g, "-")}375.png` });
      await visitor.close();
    }
  }
}

async function hinweisUndDesign() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: "light" });
  const errors = watch(page);
  await page.goto(`${BASE}/de/`);
  await page.waitForTimeout(500);
  const theme = () => page.evaluate(() => `${document.documentElement.className}|${document.documentElement.dataset.theme ?? ""}`);
  const banner = page.locator(BANNER).first();

  const before = await theme();
  const names = await page.locator("header button").evaluateAll((all) => all.map((el) => el.getAttribute("aria-label") ?? ""));
  await page
    .locator("header button")
    .nth(names.findIndex((name) => /modus|design|theme|dunkel|hell/i.test(name)))
    .click();
  const chosen = await theme();
  report(before !== chosen, `Hell/dunkel wechselt: ${before} -> ${chosen}`);
  report(await banner.isVisible(), "Cookie-Hinweis erscheint");

  await page.locator('header a[href="/de/private-5g/"]').first().click();
  await page.waitForURL("**/de/private-5g/");
  await page.waitForTimeout(700);
  report((await theme()) === chosen, "Design bleibt nach Seitenwechsel");
  report(await banner.isVisible(), "Cookie-Hinweis bleibt ohne Auswahl");

  await banner.locator("button").first().click();
  await page.waitForTimeout(300);
  report((await page.locator(BANNER).count()) === 0, "Cookie-Hinweis verschwindet nach Auswahl");
  await page.reload();
  await page.waitForTimeout(500);
  report((await page.locator(BANNER).count()) === 0 && (await theme()) === chosen, "Auswahl und Design bleiben nach Neuladen");
  const left = relevant(errors);
  report(!left.length, `keine Konsolenfehler dabei ${left.join(" | ").slice(0, 300)}`);
  await page.close();
}

async function formular() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = watch(page);
  let sent;
  await page.route("**/api/contact", (route) => {
    sent = route.request().postDataJSON();
    return route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
  });
  await page.goto(`${BASE}/de/contact/`);
  await page.waitForTimeout(900);
  const form = page.locator("form");
  const submit = form.locator('button[type="submit"]');
  report((await form.locator('a[href="/de/privacy/"]').count()) > 0, "Datenschutz-Link im Formular");
  await submit.click();
  await page.waitForTimeout(300);
  report((await form.locator(".form-error").count()) >= 3, "leere Pflichtfelder melden Fehler");
  await form.locator('[name="name"]').fill("Test Person");
  await form.locator('[name="email"]').fill("test@example.com");
  await form.locator('[name="message"]').fill("Dies ist ein Test der Seite.");
  await form.locator('[name="consent"]').check();
  await submit.click();
  await page.waitForTimeout(700);
  report(sent?.email === "test@example.com", "Formular sendet die Eingaben (abgefangen)");
  const left = relevant(errors);
  report(!left.length, `keine Konsolenfehler im Formular ${left.join(" | ").slice(0, 200)}`);
  await page.close();
}

async function widerspruch() {
  const page = await browser.newPage();
  await page.goto(`${BASE}/en/do-not-sell/`);
  await page.waitForTimeout(600);
  const button = page.locator("main button, section button").first();
  const state = () => button.evaluate((el) => el.outerHTML.replace(/class="[^"]*"/, "").slice(0, 160));
  const before = await state();
  await button.click();
  await page.waitForTimeout(300);
  await page.reload();
  await page.waitForTimeout(500);
  report(before !== (await state()), "Widerspruch bleibt nach Neuladen gespeichert");
  await page.close();
}

const blocks = [konsole, hauptknopf, hinweisUndDesign, formular, widerspruch];
const results = await Promise.allSettled(blocks.map((block) => block()));
results.forEach(({ reason }, i) => reason && report(false, `${blocks[i].name} abgebrochen: ${reason.message.slice(0, 300)}`));
console.log(lines.join("\n"));
await browser.close();
process.exit(failed ? 1 : 0);
