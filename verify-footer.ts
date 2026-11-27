import { chromium } from 'playwright-core';
import path from 'path';

async function main() {
  console.log('🚀 Launching Chrome to verify updated footer...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();

  const artifactDir = 'C:/Users/HP/.gemini/antigravity/brain/e6e4a470-60c0-4372-aacf-bb5589e7bd74';

  console.log('1. Loading http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Scroll down to the footer
  console.log('2. Scrolling to footer...');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);

  // Capture footer screenshot
  await page.screenshot({ path: path.join(artifactDir, 'meadow-footer-updated.png') });
  console.log('✅ Captured Screen: meadow-footer-updated.png');

  // Also navigate to Dashboard (Page 2) and verify footer there
  console.log('3. Navigating to Page 2 Dashboard...');
  await page.click('button:has-text("मंडी तुलना और स्मार्ट निर्णय देखें")');
  await page.waitForTimeout(1000);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);

  await page.screenshot({ path: path.join(artifactDir, 'dashboard-footer-updated.png') });
  console.log('✅ Captured Screen: dashboard-footer-updated.png');

  await browser.close();
  console.log('🎉 Footer verification complete!');
}

main().catch((err) => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
