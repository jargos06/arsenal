import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import WeaponSVG from '../src/components/WeaponSVG';
import { CATEGORIES, RARITIES } from '../src/data/catalog';
import { generateStarterCatalog, generateWeapon } from '../src/generator/weaponGenerator';
import { mulberry32 } from '../src/generator/random';
import type { Weapon } from '../src/types';

let failures = 0;
function check(condition: boolean, message: string) {
  if (!condition) {
    failures += 1;
    console.error(`ÉCHEC: ${message}`);
  }
}

function isHex(color: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(color);
}

function checkWeapon(weapon: Weapon, context: string) {
  check(weapon.name.trim().length > 0, `${context}: nom vide`);
  const category = CATEGORIES.find((c) => c.id === weapon.categoryId);
  check(Boolean(category), `${context}: catégorie inconnue ${weapon.categoryId}`);
  check(Boolean(category?.archetypes.some((a) => a.id === weapon.archetype)), `${context}: archétype ${weapon.archetype} hors catégorie ${weapon.categoryId}`);
  check(RARITIES.some((r) => r.id === weapon.rarity), `${context}: rareté inconnue`);
  check(isHex(weapon.colors.primary) && isHex(weapon.colors.secondary) && isHex(weapon.colors.accent) && isHex(weapon.colors.glow), `${context}: couleur non hex ${JSON.stringify(weapon.colors)}`);
  for (const key of ['force', 'rapidite', 'precision', 'controle'] as const) {
    check(weapon.stats[key] >= 5 && weapon.stats[key] <= 99, `${context}: stat ${key} hors bornes (${weapon.stats[key]})`);
  }
  check(weapon.customization.length >= 0.7 && weapon.customization.length <= 1.4, `${context}: longueur hors bornes`);
  check(weapon.powers.length <= 4, `${context}: trop de pouvoirs`);
}

const catalog = generateStarterCatalog();
check(catalog.length === CATEGORIES.length * 2, `catalog: ${catalog.length} armes au lieu de ${CATEGORIES.length * 2}`);
for (const weapon of catalog) checkWeapon(weapon, `catalog/${weapon.id}`);

const rng = mulberry32(20261219);
for (let i = 0; i < 500; i += 1) {
  const weapon = generateWeapon(rng);
  checkWeapon(weapon, `aléatoire#${i}`);
}

for (const category of CATEGORIES) {
  for (const archetype of category.archetypes) {
    const weapon = generateWeapon(mulberry32(42), { categoryId: category.id });
    weapon.archetype = archetype.id;
    weapon.customization.glow = true;
    weapon.customization.texture = 'carbone';
    weapon.customization.engraving = 'runes';
    weapon.customization.accessories = ['Gemme sertie', "Chaîne d'âme"];
    try {
      const html = renderToString(createElement(WeaponSVG, { weapon }));
      check(html.includes('<svg'), `${category.id}/${archetype.id}: SVG non généré`);
      check(!html.includes('NaN'), `${category.id}/${archetype.id}: NaN dans le SVG`);
      check(!html.includes('undefined'), `${category.id}/${archetype.id}: undefined dans le SVG`);
    } catch (error) {
      failures += 1;
      console.error(`ÉCHEC: ${category.id}/${archetype.id} lève ${String(error)}`);
    }
  }
}

if (failures > 0) {
  console.error(`\n${failures} échec(s).`);
  process.exit(1);
}
console.log(`OK: ${catalog.length} armes catalogue, 500 tirages aléatoires, ${CATEGORIES.reduce((n, c) => n + c.archetypes.length, 0)} archétypes rendus sans erreur.`);
