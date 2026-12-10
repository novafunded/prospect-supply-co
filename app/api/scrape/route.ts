import { NextResponse } from "next/server";
import { chromium as playwrightChromium } from "playwright-core";
import chromium from "@sparticuz/chromium";
import path from "path";
import fs from "fs";

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { niches, states, leadCount } = body;

    if (!niches || !states || niches.length === 0 || states.length === 0) {
      return NextResponse.json({ error: "Missing niches or states" }, { status: 400 });
    }

    const niche = niches[0];
    const location = states[0];
    const maxResults = Math.min(leadCount, 10);

    // Find the correct executable path for Chromium
    let executablePath = "";
    try {
      const binPath = path.join(process.cwd(), "node_modules/@sparticuz/chromium/bin");
      if (fs.existsSync(binPath)) {
        executablePath = await chromium.executablePath(binPath);
      } else {
        executablePath = await chromium.executablePath();
      }
    } catch (e) {
      console.error("Error resolving executable path:", e);
      executablePath = await chromium.executablePath();
    }

    const browser = await playwrightChromium.launch({
      args: chromium.args,
      executablePath,
      headless: true,
    });

    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    });
    const page = await context.newPage();

    const searchQuery = encodeURIComponent(`${niche} in ${location}`);
    await page.goto(`https://www.google.com/maps/search/${searchQuery}`, { waitUntil: 'domcontentloaded' });

    try {
      await page.click('button[aria-label="Accept all"]', { timeout: 3000 });
    } catch (e) {}

    await page.waitForSelector('div[role="feed"]', { timeout: 10000 });
    await page.waitForTimeout(2000);

    const cardLinks = await page.$$('div[role="feed"] > div > div > a');
    const leads = [];
    const seenNames = new Set();

    for (let i = 0; i < Math.min(cardLinks.length, maxResults); i++) {
      try {
        await cardLinks[i].click();
        await page.waitForSelector('h1.DUwDvf', { timeout: 5000 });
        await page.waitForTimeout(1000);

        const leadData = await page.evaluate(() => {
          const nameEl = document.querySelector('h1.DUwDvf') as HTMLElement | null;
          const name = nameEl?.innerText || "Unknown Business";
          
          const phoneEl = document.querySelector('button[data-item-id^="phone:tel:"]') as HTMLElement | null;
          let phone = phoneEl ? phoneEl.innerText : "No Phone";
          phone = phone.replace(/[\uE000-\uF8FF]/g, "").replace(/\n/g, " ").trim(); 

          const websiteEl = document.querySelector('a[data-item-id="authority"]') as HTMLAnchorElement | null;
          const website = websiteEl ? websiteEl.href : "No Website";

          const addressEl = document.querySelector('button[data-item-id="address"]') as HTMLElement | null;
          let address = addressEl ? addressEl.innerText : "Unknown";
          address = address.replace(/[\uE000-\uF8FF]/g, "").replace(/Address:\s*/i, "").replace(/\n/g, " ").trim();

          const ratingEl = document.querySelector('div.F7nice span[aria-hidden="true"]') as HTMLElement | null;
          const rating = ratingEl ? ratingEl.innerText : "N/A";

          return { name, phone, website, address, rating };
        });

        if (!seenNames.has(leadData.name)) {
          seenNames.add(leadData.name);
          leads.push({ id: leads.length, ...leadData });
        }

        await page.goBack();
        await page.waitForTimeout(1000);

      } catch (err) {
        console.log(`Failed to scrape result ${i + 1}`);
        await page.goBack();
        await page.waitForTimeout(1000);
      }
    }

    await browser.close();
    return NextResponse.json({ leads });

  } catch (error) {
    console.error("Scrape Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}