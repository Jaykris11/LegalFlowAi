// Capture authentic screenshots of the live site for the Remotion ad.
// Run: node qa-shots.cjs
const puppeteer = require("puppeteer-core");
const fs = require("fs");
const path = require("path");

const BASE = "https://legalflow-ai-tawny.vercel.app";
const OUT = path.join(__dirname, "public", "assets");
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
].find((c) => { try { require("fs").accessSync(c); return true; } catch { return false; } }) || "chrome";

async function open(page, url, wait = 1600) {
  await page.goto(`${BASE}${url}`, { waitUntil: "networkidle2", timeout: 90000 });
  await sleep(wait);
}

async function shot(page, name, fullPage = false) {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file, fullPage });
  console.log("saved", file);
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ["--no-sandbox"],
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
  });

  // 1. Home hero
  {
    const page = await browser.newPage();
    await open(page, "/");
    await shot(page, "hero");
    // Open receptionist widget for the chat shot
    try {
      await page.click('button[aria-label="Open AI receptionist"]');
      await sleep(1400);
      await shot(page, "receptionist");
    } catch (e) { console.log("widget shot skipped", e.message); }
    await page.close();
  }

  // 2. Consultation form
  {
    const page = await browser.newPage();
    await open(page, "/consult");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await sleep(800);
    await shot(page, "consult");
    await page.close();
  }

  // 3. Staff dashboard (authenticated)
  {
    const page = await browser.newPage();
    await open(page, "/login");
    await page.type('input[type="email"]', "demo@legalflow.ai");
    await page.type('input[type="password"]', "Demo123!");
    await Promise.all([page.waitForNavigation({ waitUntil: "networkidle2", timeout: 90000 }).catch(() => {}), page.click('button[type="submit"]')]);
    await sleep(2200);
    await shot(page, "dashboard-overview");
    await page.goto(`${BASE}/dashboard/inquiries`, { waitUntil: "networkidle2", timeout: 90000 });
    await sleep(1800);
    await shot(page, "dashboard-inquiries");
    await page.goto(`${BASE}/dashboard/calendar`, { waitUntil: "networkidle2", timeout: 90000 });
    await sleep(1800);
    await shot(page, "dashboard-calendar");
    await page.close();
  }

  // 4. Client portal (authenticated)
  {
    const page = await browser.newPage();
    await open(page, "/login");
    await page.type('input[type="email"]', "jordan.whitfield@example.com");
    await page.type('input[type="password"]', "Demo123!");
    await Promise.all([page.waitForNavigation({ waitUntil: "networkidle2", timeout: 90000 }).catch(() => {}), page.click('button[type="submit"]')]);
    await sleep(2200);
    await shot(page, "portal-overview");
    await page.close();
  }

  await browser.close();
  console.log("SHOTS DONE");
})().catch((e) => { console.error(e); process.exit(1); });
