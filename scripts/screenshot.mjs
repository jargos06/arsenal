import { chromium } from 'playwright';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:4173';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
await page.goto(base);
await page.waitForTimeout(900);
await page.screenshot({ path: '/tmp/arsenal-library.png' });

await page.click('a[href="/generateur"]');
await page.selectOption('select >> nth=0', 'epées');
await page.selectOption('select >> nth=1', 'legendary');
await page.click('text=Générer une arme aléatoire');
await page.waitForTimeout(400);
await page.screenshot({ path: '/tmp/arsenal-generator.png' });

await page.click('a[href="/"]');
await page.locator('a[href^="/arme/"]').first().click();
await page.waitForTimeout(400);
await page.screenshot({ path: '/tmp/arsenal-detail.png' });

await browser.close();
console.log('captures enregistrées');
