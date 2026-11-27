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
  const artifactDir = 'C:/Users/HP/.gemini/antigravity/brain/e6e4a470-60c0-4372-aacf-bb5589e7bd74';

  console.log('1. Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000); // Allow initial Okra load

  // Verify elements are on the SAME page
  const hasWelcome = await page.isVisible('text=अपनी फसल के लिए');
  const hasHarvestCard = await page.isVisible('text=पहचाना गया फसल विवरण');
  const hasRecommendation = await page.isVisible('text=सर्वश्रेष्ठ सलाह');
  const hasBarChart = await page.isVisible('text=शुद्ध मुनाफा तुलना');
  const hasChannelDeck = await page.isVisible('text=बिक्री चैनल तुलना');
  const hasMeadowFooter = await page.isVisible('text=Kisan Decision AI');

  console.log('Elements present on single page:', {
    hasWelcome,
    hasHarvestCard,
    hasRecommendation,
    hasBarChart,
    hasChannelDeck,
    hasMeadowFooter,
  });

  // Take top view screenshot
  await page.screenshot({ path: path.join(artifactDir, 'single-page-top.png') });
  console.log('✅ Captured single-page-top.png');

  // Scroll to middle view (Harvest Cards + Recommendation + Bar Chart)
  await page.evaluate(() => {
    const el = document.getElementById('market-decision-section');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(artifactDir, 'single-page-middle.png') });
  console.log('✅ Captured single-page-middle.png');

  // Scroll to bottom (Meadow Rise Footer)
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(artifactDir, 'single-page-bottom.png') });
  console.log('✅ Captured single-page-bottom.png');

  // Full page screenshot
  await page.screenshot({ path: path.join(artifactDir, 'single-page-full.png'), fullPage: true });
  console.log('✅ Captured single-page-full.png');

  // Test Gujarati language switch
  console.log('2. Switching to Gujarati...');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.click('button:has-text("ગુજરાતી")');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(artifactDir, 'single-page-gujarati.png') });
  console.log('✅ Captured single-page-gujarati.png');

  // Test switching to Wheat crop demo
  console.log('3. Switching to Wheat crop demo...');
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.waitForTimeout(500);
  await page.locator('button:has-text("Wheat")').first().click();
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(artifactDir, 'single-page-wheat.png') });
  console.log('✅ Captured single-page-wheat.png');

  await browser.close();
  console.log('🎉 Single page verification complete!');
}

main().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
