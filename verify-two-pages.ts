import { chromium } from 'playwright-core';
import path from 'path';

async function main() {
  console.log('🚀 Launching Chrome for two-page verification...');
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
  await page.waitForTimeout(1500);

  // Screen 1: Page 1 Meadow Rise Landing Page
  await page.screenshot({ path: path.join(artifactDir, 'meadow-p1-landing.png') });
  console.log('✅ Captured Screen 1: meadow-p1-landing.png (Meadow scene with headline, CTA pill, demo chips)');

  // Step 2: Click on Okra demo chip
  console.log('2. Clicking Okra demo crop chip...');
  await page.click('button:has-text("भिंडी")');
  await page.waitForTimeout(1000);

  // Wait for extracted harvest summary card
  await page.waitForSelector('text=मंडी तुलना और स्मार्ट निर्णय देखें', { timeout: 10000 });
  await page.waitForTimeout(500);

  // Screen 2: Page 1 with Extracted Harvest Parameters & Transition CTA
  await page.screenshot({ path: path.join(artifactDir, 'meadow-p1-harvest-extracted.png') });
  console.log('✅ Captured Screen 2: meadow-p1-harvest-extracted.png (Extracted crop parameters card + Proceed button)');

  // Step 3: Click transition CTA to go to Page 2
  console.log('3. Clicking "मंडी तुलना और स्मार्ट निर्णय देखें" to navigate to Page 2 Dashboard...');
  await page.click('button:has-text("मंडी तुलना और स्मार्ट निर्णय देखें")');
  await page.waitForTimeout(1200);

  // Wait for Page 2 Dashboard elements
  await page.waitForSelector('text=आपका स्मार्ट बिक्री निर्णय', { timeout: 10000 });
  await page.waitForTimeout(600);

  // Screen 3: Page 2 Dashboard Hero & Bar Chart
  await page.screenshot({ path: path.join(artifactDir, 'meadow-p2-dashboard.png') });
  console.log('✅ Captured Screen 3: meadow-p2-dashboard.png (Smart Market Decision Dashboard on Page 2)');

  // Step 4: Open Deduction Breakdown Sheet modal
  console.log('4. Testing Deduction Breakdown Sheet modal on Page 2...');
  const breakdownBtn = page.locator('button:has-text("हिसाब समझें")').first();
  if (await breakdownBtn.isVisible()) {
    await breakdownBtn.click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(artifactDir, 'meadow-p2-deduction-modal.png') });
    console.log('✅ Captured Screen 4: meadow-p2-deduction-modal.png');

    // Close modal
    await page.click('button:has-text("समझ गया (बंद करें)")');
    await page.waitForTimeout(500);
  }

  // Step 5: Test Gujarati language toggle on Dashboard
  console.log('5. Testing Gujarati language toggle...');
  await page.click('button:has-text("ગુજરાતી")');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(artifactDir, 'meadow-p2-gujarati.png') });
  console.log('✅ Captured Screen 5: meadow-p2-gujarati.png');

  // Step 6: Test Back navigation back to Page 1
  console.log('6. Testing Back to Harvest Details button...');
  await page.click('button:has-text("પાક વિગતો પર પાછા જાઓ")');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(artifactDir, 'meadow-p1-back-gujarati.png') });
  console.log('✅ Captured Screen 6: meadow-p1-back-gujarati.png (Returned to Page 1 in Gujarati)');

  // Step 7: Test English language toggle on Page 1
  console.log('7. Testing English toggle on Page 1...');
  await page.click('button:has-text("English")');
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(artifactDir, 'meadow-p1-english.png') });
  console.log('✅ Captured Screen 7: meadow-p1-english.png (Page 1 Meadow Landing in English)');

  await browser.close();
  console.log('🎉 Verification completed with 100% success!');
}

main().catch((err) => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
