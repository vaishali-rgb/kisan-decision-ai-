import { chromium } from 'playwright-core';
import path from 'path';

async function main() {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();

  console.log('1. Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const artifactDir = 'C:/Users/HP/.gemini/antigravity/brain/e6e4a470-60c0-4372-aacf-bb5589e7bd74';

  // Screen 1: Page 1 Welcome
  await page.screenshot({ path: path.join(artifactDir, 'hybrid-p1-welcome.png') });
  console.log('✅ Captured Screen 1: Page 1 Welcome');

  // Click on the Okra demo scenario card
  console.log('2. Clicking Okra Demo Prompt...');
  await page.click('button:has-text("भिंडी")');

  // Wait for Stage 2: Extracted Harvest Cards
  await page.waitForSelector('text=मॉडल इनपुट', { timeout: 15000 });
  await page.waitForTimeout(800);

  // Screen 2: Page 1 Confirmation
  await page.screenshot({ path: path.join(artifactDir, 'hybrid-p1-confirm-okra.png') });
  console.log('✅ Captured Screen 2: Page 1 Confirmation (4 Cards + Action Bar)');

  // Click on "Confirm Details & Compare Markets"
  console.log('3. Clicking Confirm Details & Compare Markets...');
  await page.click('button:has-text("विवरण सही है: मंडियों की तुलना करें")');

  // Wait for Page 2: Smart Market Decision Dashboard
  await page.waitForSelector('text=आपका स्मार्ट बिक्री निर्णय', { timeout: 10000 });
  await page.waitForTimeout(800);

  // Screen 3: Page 2 Dashboard Hero & Bar Chart
  await page.screenshot({ path: path.join(artifactDir, 'hybrid-p2-dashboard-top.png') });
  console.log('✅ Captured Screen 3: Page 2 Top (Recommendation Hero & Bar Chart)');

  // Scroll down to capture Market Comparison Deck and AI Explanation Panel
  await page.evaluate(() => window.scrollBy(0, 600));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactDir, 'hybrid-p2-dashboard-deck.png') });
  console.log('✅ Captured Screen 4: Page 2 Market Comparison Deck & AI Voice Panel');

  // Click on "हिसाब समझें" to open Deduction Breakdown Sheet Modal
  console.log('4. Opening Deduction Breakdown Modal...');
  const breakdownBtn = page.locator('button:has-text("हिसाब समझें")').first();
  if (await breakdownBtn.isVisible()) {
    await breakdownBtn.click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(artifactDir, 'hybrid-p2-breakdown-modal.png') });
    console.log('✅ Captured Screen 5: Deduction Waterfall Modal');
    
    // Close modal cleanly via bottom action button
    await page.click('button:has-text("समझ गया (बंद करें)")');
    await page.waitForTimeout(500);
  }

  // Test Gujarati Language Toggle
  console.log('5. Testing Gujarati Language Toggle...');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.click('button:has-text("ગુજરાતી")');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(artifactDir, 'hybrid-p2-gujarati.png') });
  console.log('✅ Captured Screen 6: Gujarati Dashboard');

  // Test Back button navigation back to Page 1
  console.log('6. Testing Back to Edit Harvest Details...');
  await page.click('button:has-text("પાક વિગતો બદલો")');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(artifactDir, 'hybrid-p1-back-to-edit.png') });
  console.log('✅ Captured Screen 7: Back Navigation to Page 1');

  await browser.close();
  console.log('🎉 All UI/UX verification tests completed successfully!');
}

main().catch((e) => {
  console.error('Error running verification:', e);
  process.exit(1);
});
