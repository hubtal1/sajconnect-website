// Größtes sichtbares Element (LCP) und Verschiebungen (CLS) auf einem gedrosselten Handy,
// Median aus fünf Aufrufen. Zum Vergleich mehrere Adressen angeben.
// Aufruf: node scripts/pruefen/ladezeit.mjs <pfad> <adresse> [weitere Adresse …]
import { chromium, url } from "./browser.mjs";

const [path, ...bases] = process.argv.slice(2);
const browser = await chromium.launch();

async function measure(address) {
  const context = await browser.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75, isMobile: true });
  const page = await context.newPage();
  const session = await context.newCDPSession(page);
  await session.send("Network.enable");
  await session.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 1638400 / 8,
    uploadThroughput: 768000 / 8,
  });
  await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.goto(address, { waitUntil: "load" });
  const result = await page.evaluate(
    () =>
      new Promise((done) => {
        let lcp = 0;
        let element = "";
        let cls = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            lcp = Math.round(entry.startTime);
            element = entry.element?.tagName ?? "";
          }
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) if (!entry.hadRecentInput) cls += entry.value;
        }).observe({ type: "layout-shift", buffered: true });
        setTimeout(() => done({ lcp, element, cls }), 800);
      }),
  );
  await context.close();
  return result;
}

// Nacheinander: gleichzeitige Aufrufe würden sich gegenseitig bremsen.
for (const base of bases) {
  const runs = [];
  for (let i = 0; i < 5; i++) runs.push(await measure(url(base, path)));
  const lcp = runs.map((run) => run.lcp).sort((a, b) => a - b);
  const cls = Math.max(...runs.map((run) => run.cls)).toFixed(3);
  console.log(`${url(base, path)}: LCP ${lcp[2]} ms (${lcp.join(", ")}), Element ${runs[0].element}, CLS ${cls}`);
}
await browser.close();
