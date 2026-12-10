const { chromium } = require('playwright');

async function scrapeGoogleMaps(niche, location, maxResults = 3) {
  console.log(`Starting scrape for "${niche}" in "${location}"...`);
  
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  try {
    const searchQuery = encodeURIComponent(`${niche} in ${location}`);
    await page.goto(`https://www.google.com/maps/search/${searchQuery}`, { waitUntil: 'domcontentloaded' });

    try {
      await page.click('button[aria-label="Accept all"]', { timeout: 3000 });
    } catch (e) {}

    await page.waitForSelector('div[role="feed"]', { timeout: 10000 });
    await page.waitForTimeout(2000);

    const cardLinks = await page.$$('div[role="feed"] > div > div > a');
    const leads = [];

    for (let i = 0; i < Math.min(cardLinks.length, maxResults); i++) {
      try {
        await cardLinks[i].click();
        
        // Wait for the specific business title to appear in the detail panel
        await page.waitForSelector('h1.DUwDvf', { timeout: 5000 });
        await page.waitForTimeout(1000);

        const leadData = await page.evaluate(() => {
          // 1. Get Name (Targeting the specific class for the business title)
          const name = document.querySelector('h1.DUwDvf')?.innerText || "Unknown Business";
          
          // 2. Get Phone & Clean hidden characters
          const phoneEl = document.querySelector('button[data-item-id^="phone:tel:"]');
          let phone = phoneEl ? phoneEl.innerText : "No Phone";
          phone = phone.replace(/[\uE000-\uF8FF]/g, "").replace(/\n/g, " ").trim(); // Removes icon characters and newlines

          // 3. Get Website
          const websiteEl = document.querySelector('a[data-item-id="authority"]');
          const website = websiteEl ? websiteEl.href : "No Website";

          // 4. Get Address & Clean hidden characters
          const addressEl = document.querySelector('button[data-item-id="address"]');
          let address = addressEl ? addressEl.innerText : "Unknown";
          address = address.replace(/[\uE000-\uF8FF]/g, "").replace(/Address:\s*/i, "").replace(/\n/g, " ").trim();

          // 5. Get Rating
          const ratingEl = document.querySelector('div.F7nice span[aria-hidden="true"]');
          const rating = ratingEl ? ratingEl.innerText : "N/A";

          return { name, phone, website, address, rating };
        });

        console.log(`Scraped: ${leadData.name} | ${leadData.phone}`);
        leads.push(leadData);

        await page.goBack();
        await page.waitForTimeout(1000);

      } catch (err) {
        console.log(`Failed to scrape result ${i + 1}, skipping...`);
        await page.goBack();
        await page.waitForTimeout(1000);
      }
    }

    return leads;

  } catch (error) {
    console.error("Scraping failed:", error);
    return [];
  } finally {
    await browser.close();
  }
}

(async () => {
  const results = await scrapeGoogleMaps("Roofing Contractor", "Austin, TX", 3);
  console.log(JSON.stringify(results, null, 2));
})();