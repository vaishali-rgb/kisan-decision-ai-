import { chromium } from 'playwright-core';
import path from 'path';

async function main() {
  console.log('🚀 Launching Chrome to verify 22 Indian Languages Modal...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 950 },
  });
  const page = await context.newPage();

  const artifactDir = 'C:/Users/HP/.gemini/antigravity/brain/e6e4a470-60c0-4372-aacf-bb5589e7bd74';

  console.log('1. Loading http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Click on "+19 भाषाएं" button to open 22 Languages Modal
  console.log('2. Clicking +19 भाषाएं to open 22-Languages Modal...');
  await page.click('button:has-text("+19 भाषाएं")');
  await page.waitForTimeout(800);

  // Capture screenshot of 22 Languages Modal
  await page.screenshot({ path: path.join(artifactDir, 'languages-22-modal-open.png') });
  console.log('✅ Captured Screen: languages-22-modal-open.png');

  // Click on Marathi (मराठी)
  console.log('3. Selecting Marathi (मराठी)...');
  await page.click('button:has-text("मराठी")');
  await page.waitForTimeout(800);

  // Capture screenshot showing active Marathi selection in navbar
  await page.screenshot({ path: path.join(artifactDir, 'languages-selected-marathi.png') });
  console.log('✅ Captured Screen: languages-selected-marathi.png');

  await browser.close();
  console.log('🎉 22 Indian Languages verification complete!');
}

main().catch((err) => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
