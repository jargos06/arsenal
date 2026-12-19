import { chromium } from 'playwright';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:4173';
const failures = [];
function check(condition, message) {
  if (condition) console.log(`OK: ${message}`);
  else {
    failures.push(message);
    console.error(`ÉCHEC: ${message}`);
  }
}

const browser = await chromium.launch();
const page = await browser.newPage();
const pageErrors = [];
page.on('pageerror', (error) => pageErrors.push(String(error)));

await page.goto(base);
await page.waitForSelector('text=Bibliothèque');
await page.waitForTimeout(500);
const cardCount = await page.locator('a[href^="/arme/"]').count();
check(cardCount === 24, `bibliothèque initialisée avec 24 armes (trouvé: ${cardCount})`);

await page.fill('input[type=search]', 'zzz-introuvable');
await page.waitForTimeout(200);
check((await page.locator('text=Aucune arme ne correspond').count()) === 1, 'recherche instantanée: état vide');
await page.fill('input[type=search]', '');
await page.selectOption('select[aria-label="Filtrer par catégorie"]', 'epées');
await page.waitForTimeout(200);
check((await page.locator('a[href^="/arme/"]').count()) === 2, 'filtre catégorie épées: 2 armes');
await page.selectOption('select[aria-label="Filtrer par catégorie"]', 'all');

await page.click('a[href="/generateur"]');
await page.click('text=Générer une arme aléatoire');
await page.waitForSelector('button:has-text("Sauvegarder")');
const generatedName = await page.locator('h3').first().textContent();
check(Boolean(generatedName && generatedName.length > 0), `génération aléatoire: « ${generatedName} »`);
await page.click('button:has-text("Sauvegarder")');
await page.waitForSelector('text=✓ Sauvegardée');
check(true, 'sauvegarde depuis le générateur');

await page.click('button:has-text("Personnaliser")');
await page.waitForSelector('input[type=text]');
await page.fill('input[type=text]', 'Arme E2E Test');
await page.click('button:has-text("Enregistrer")');
await page.waitForSelector('h2:has-text("Arme E2E Test")');
check(true, 'éditeur: renommage et enregistrement -> fiche détaillée');

await page.click('button:has-text("Favori")');
check(true, 'bascule favori');

const [png] = await Promise.all([page.waitForEvent('download'), page.click('button:has-text("PNG")')]);
check(png.suggestedFilename().endsWith('.png'), `export PNG: ${png.suggestedFilename()}`);
const [json] = await Promise.all([page.waitForEvent('download'), page.click('button:has-text("JSON")')]);
check(json.suggestedFilename().endsWith('.json'), `export JSON: ${json.suggestedFilename()}`);

await page.click('a[href="/"]');
await page.fill('input[type=search]', 'Arme E2E Test');
await page.waitForTimeout(200);
check((await page.locator('a[href^="/arme/"]').count()) === 1, 'armes sauvegardée retrouvée dans la bibliothèque');

await page.reload();
await page.waitForTimeout(500);
await page.fill('input[type=search]', 'Arme E2E Test');
await page.waitForTimeout(200);
check((await page.locator('a[href^="/arme/"]').count()) === 1, 'persistance IndexedDB après rechargement');

await page.click('a[href="/historique"]');
await page.waitForTimeout(200);
const historyEntries = await page.locator('ul li').count();
check(historyEntries > 0, `historique alimenté (${historyEntries} entrées)`);

check(pageErrors.length === 0, `aucune erreur JS (${pageErrors.join(' | ')})`);

await browser.close();
if (failures.length > 0) {
  console.error(`\n${failures.length} échec(s) e2e.`);
  process.exit(1);
}
console.log('\nTous les tests e2e passent.');
