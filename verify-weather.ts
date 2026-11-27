import { chromium } from 'playwright-core';
import path from 'path';

async function main() {
  console.log('🚀 Launching Chrome to verify Weather Advisory Card...');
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

  // Navigate to Dashboard
  console.log('2. Navigating to Dashboard (Page 2)...');
  await page.click('button:has-text("मंडी तुलना और स्मार्ट निर्णय देखें")');
  await page.waitForTimeout(1500);

  // Wait for Weather Advisory Card to appear
  await page.waitForSelector('text=मौसम परामर्श', { timeout: 10000 });
  await page.waitForTimeout(500);

  // Capture Dashboard with Weather Card
  await page.screenshot({ path: path.join(artifactDir, 'dashboard-with-weather.png') });
  console.log('✅ Captured Screen: dashboard-with-weather.png');

  // Test Gujarati language toggle to check weather card in Gujarati
  console.log('3. Testing Gujarati Weather Advisory...');
  await page.click('button:has-text("ગુજરાતી")');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(artifactDir, 'dashboard-weather-gujarati.png') });
  console.log('✅ Captured Screen: dashboard-weather-gujarati.png');

  await browser.close();
  console.log('🎉 Weather verification complete!');
}

main().catch((err) => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
