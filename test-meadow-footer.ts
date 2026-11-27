import { chromium } from 'playwright-core';
import path from 'path';

async function main() {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 1000 },
  });
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Scroll to bottom to view the Meadow Rise Footer
  console.log('Scrolling to Meadow Rise Footer...');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(2500); // Allow canvas animation to render

  const artifactDir = 'C:/Users/HP/.gemini/antigravity/brain/e6e4a470-60c0-4372-aacf-bb5589e7bd74';
  await page.screenshot({ path: path.join(artifactDir, 'meadow-footer-integrated.png') });
  console.log('✅ Captured meadow-footer-integrated.png');

  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
