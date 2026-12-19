import { ART_STYLES, CATEGORIES, MATERIALS, RARITIES, UNIVERSES, getRarity } from '../data/catalog';
import {
  ACCESSORIES,
  DESCRIPTION_TEMPLATES,
  EPITHETS,
  ENGRAVING_STYLES,
  ORNAMENT_STYLES,
  NAME_HEADS,
  NAME_TAILS,
  ORNAMENTS,
  POWERS,
  SHAPES,
  SILHOUETTES,
  TEXTURES,
} from '../data/lexicon';
import type { RarityId, Weapon, WeaponColors, WeaponCustomization, WeaponStats } from '../types';
import { chance, int, mulberry32, pick, pickMany, uid, weightedPick, type RNG } from './random';

const SHAPE_GROUPS: Record<string, keyof typeof SHAPES> = {
  'epées': 'lame',
  'haches': 'hache',
  "armes-d-hast": 'hast',
  'armes-contondantes': 'contondant',
  'armes-de-tir': 'tir',
  'armes-a-feu': 'feu',
  'armes-energetiques': 'energie',
  'armes-extraterrestres': 'alien',
  'armes-cyberpunk': 'cyber',
  'armes-fantastiques': 'fantastique',
  'armes-antiques': 'antique',
  'armes-futuristes': 'futuriste',
};

const STYLE_PALETTES: Record<string, WeaponColors[]> = {
  'photoréalisme': [
    { primary: '#cbd5e1', secondary: '#44403c', accent: '#a8a29e', glow: '#7dd3fc' },
    { primary: '#94a3b8', secondary: '#292524', accent: '#d6d3d1', glow: '#fbbf24' },
  ],
  'dark-fantasy': [
    { primary: '#57534e', secondary: '#1c1917', accent: '#7f1d1d', glow: '#ef4444' },
    { primary: '#3f3f46', secondary: '#18181b', accent: '#581c87', glow: '#a855f7' },
  ],
  'science-fiction': [
    { primary: '#e2e8f0', secondary: '#334155', accent: '#38bdf8', glow: '#22d3ee' },
    { primary: '#cbd5e1', secondary: '#0f172a', accent: '#818cf8', glow: '#60a5fa' },
  ],
  cyberpunk: [
    { primary: '#374151', secondary: '#111827', accent: '#f472b6', glow: '#22d3ee' },
    { primary: '#4b5563', secondary: '#030712', accent: '#facc15', glow: '#f472b6' },
  ],
  steampunk: [
    { primary: '#b45309', secondary: '#44403c', accent: '#fbbf24', glow: '#fb923c' },
    { primary: '#a16207', secondary: '#292524', accent: '#fdba74', glow: '#facc15' },
  ],
  'post-apocalyptique': [
    { primary: '#78716c', secondary: '#44403c', accent: '#9a3412', glow: '#fb923c' },
    { primary: '#57534e', secondary: '#1c1917', accent: '#65a30d', glow: '#a3e635' },
  ],
  'medieval-historique': [
    { primary: '#cbd5e1', secondary: '#78350f', accent: '#b45309', glow: '#fbbf24' },
    { primary: '#94a3b8', secondary: '#44403c', accent: '#a8a29e', glow: '#fdba74' },
  ],
  'japon-féodal': [
    { primary: '#e2e8f0', secondary: '#1c1917', accent: '#be123c', glow: '#fb7185' },
    { primary: '#cbd5e1', secondary: '#292524', accent: '#0f766e', glow: '#2dd4bf' },
  ],
  'univers-extraterrestre': [
    { primary: '#65a30d', secondary: '#1a2e05', accent: '#a3e635', glow: '#4ade80' },
    { primary: '#0e7490', secondary: '#082f49', accent: '#67e8f9', glow: '#22d3ee' },
  ],
  biomécanique: [
    { primary: '#9f1239', secondary: '#450a0a', accent: '#fda4af', glow: '#fb7185' },
    { primary: '#6d28d9', secondary: '#2e1065', accent: '#c4b5fd', glow: '#a78bfa' },
  ],
  'militaire-futuriste': [
    { primary: '#4b5563', secondary: '#111827', accent: '#6b7280', glow: '#34d399' },
    { primary: '#374151', secondary: '#030712', accent: '#9ca3af', glow: '#60a5fa' },
  ],
  'art-conceptuel-aaa': [
    { primary: '#e2e8f0', secondary: '#1e293b', accent: '#f59e0b', glow: '#38bdf8' },
    { primary: '#a5b4fc', secondary: '#0f172a', accent: '#f472b6', glow: '#c084fc' },
  ],
};

const RARITY_POWER_COUNT: Record<RarityId, [number, number]> = {
  common: [0, 1],
  uncommon: [1, 1],
  rare: [1, 2],
  epic: [2, 2],
  legendary: [2, 3],
  mythic: [3, 4],
};

const RARITY_ORNAMENT_COUNT: Record<RarityId, [number, number]> = {
  common: [0, 1],
  uncommon: [1, 1],
  rare: [1, 2],
  epic: [2, 2],
  legendary: [2, 3],
  mythic: [3, 3],
};

const CATEGORY_STAT_BIAS: Record<string, Partial<WeaponStats>> = {
  'epées': { rapidite: 12, precision: 8 },
  'haches': { force: 14, rapidite: -8 },
  "armes-d-hast": { precision: 12, force: 6, rapidite: -6 },
  'armes-contondantes': { force: 18, rapidite: -12, precision: -6 },
  'armes-de-tir': { precision: 16, force: -6 },
  'armes-a-feu': { force: 8, precision: 6, controle: -8 },
  'armes-energetiques': { force: 10, controle: -6 },
  'armes-extraterrestres': { force: 8, precision: 8, controle: 4 },
  'armes-cyberpunk': { rapidite: 12, precision: 6 },
  'armes-fantastiques': { controle: 14, precision: 4, force: -4 },
  'armes-antiques': { controle: 8, rapidite: 4 },
  'armes-futuristes': { force: 10, precision: 10, rapidite: 4 },
};

function clampStat(value: number): number {
  return Math.max(5, Math.min(99, Math.round(value)));
}

function buildStats(rng: RNG, categoryId: string, rarity: RarityId): WeaponStats {
  const rarityIndex = RARITIES.findIndex((r) => r.id === rarity);
  const bonus = rarityIndex * 6;
  const bias = CATEGORY_STAT_BIAS[categoryId] ?? {};
  const base = () => int(rng, 30, 65) + bonus;
  return {
    force: clampStat(base() + (bias.force ?? 0)),
    rapidite: clampStat(base() + (bias.rapidite ?? 0)),
    precision: clampStat(base() + (bias.precision ?? 0)),
    controle: clampStat(base() + (bias.controle ?? 0)),
  };
}

function buildName(rng: RNG, categoryId: string, rarity: RarityId): string {
  const heads = NAME_HEADS[categoryId] ?? NAME_HEADS['epées'];
  const head = pick(rng, heads);
  const tail = pick(rng, NAME_TAILS);
  let name = `${head} ${tail}`;
  if ((rarity === 'epic' || rarity === 'legendary' || rarity === 'mythic') && chance(rng, 0.65)) {
    name += `, ${pick(rng, EPITHETS)}`;
  }
  return name;
}

function buildDescription(rng: RNG, universe: string, styleLabel: string): string {
  const template = pick(rng, DESCRIPTION_TEMPLATES);
  return template.replace('{universe}', universe).replace('{style}', styleLabel.toLowerCase());
}

const ALL_ENGRAVING_IDS = ['runes', 'tribal', 'circuit', 'héroglyphes', 'écailles'];

function engravingsForStyle(styleId: string): string[] {
  const compatible = ALL_ENGRAVING_IDS.filter((id) => ENGRAVING_STYLES[id]?.includes(styleId));
  return compatible.length > 0 ? compatible : ALL_ENGRAVING_IDS;
}

function ornamentsForStyle(styleId: string, min: number): string[] {
  if (styleId === 'art-conceptuel-aaa') return ORNAMENTS;
  const compatible = ORNAMENTS.filter((o) => ORNAMENT_STYLES[o]?.includes(styleId));
  return compatible.length >= min ? compatible : ORNAMENTS;
}

function defaultCustomization(rng: RNG, categoryId: string, styleId: string): WeaponCustomization {
  const longCategories = ["armes-d-hast", 'armes-de-tir', 'armes-a-feu', 'armes-energetiques', 'armes-futuristes'];
  return {
    silhouette: pick(rng, SILHOUETTES),
    length: longCategories.includes(categoryId) ? 1.15 : 1,
    gripWidth: 1,
    bladeWidth: 1,
    curve: categoryId === 'epées' || categoryId === 'armes-antiques' ? int(rng, 0, 4) / 10 : 0,
    texture: pick(rng, TEXTURES).id,
    engraving: chance(rng, 0.6) ? pick(rng, engravingsForStyle(styleId)) : 'aucune',
    glow: ['armes-energetiques', 'armes-cyberpunk', 'armes-extraterrestres', 'armes-fantastiques'].includes(categoryId),
    accessories: pickMany(rng, ACCESSORIES, 0, 2),
  };
}

export interface GenerateOptions {
  categoryId?: string;
  rarity?: RarityId;
  source?: Weapon['source'];
}

export function generateWeapon(rng: RNG = Math.random, options: GenerateOptions = {}): Weapon {
  const category = options.categoryId
    ? CATEGORIES.find((c) => c.id === options.categoryId) ?? pick(rng, CATEGORIES)
    : pick(rng, CATEGORIES);
  const archetype = pick(rng, category.archetypes);
  const rarity: RarityId = options.rarity ?? weightedPick(rng, RARITIES, (r) => r.weight).id;
  const style = pick(rng, ART_STYLES);
  const universe = pick(rng, UNIVERSES);
  const palette = pick(rng, STYLE_PALETTES[style.id] ?? STYLE_PALETTES['photoréalisme']);

  const compatibleMaterials = MATERIALS.filter((m) => m.categories === 'all' || m.categories.includes(category.id));
  const materials = pickMany(rng, compatibleMaterials, 1, 2).map((m) => m.label);
  const materialColor = compatibleMaterials.find((m) => materials.includes(m.label))?.color;

  const colors: WeaponColors = {
    ...palette,
    accent: chance(rng, 0.4) && materialColor ? materialColor : palette.accent,
  };

  const rarityDef = getRarity(rarity);
  const [minPowers, maxPowers] = RARITY_POWER_COUNT[rarity];
  const [minOrnaments, maxOrnaments] = RARITY_ORNAMENT_COUNT[rarity];
  const now = Date.now();

  const weapon: Weapon = {
    id: uid(),
    name: buildName(rng, category.id, rarity),
    categoryId: category.id,
    archetype: archetype.id,
    universe,
    styleId: style.id,
    materials,
    colors,
    shape: pick(rng, SHAPES[SHAPE_GROUPS[category.id]]),
    ornaments: pickMany(rng, ornamentsForStyle(style.id, minOrnaments), minOrnaments, maxOrnaments),
    rarity,
    description: buildDescription(rng, universe, style.label),
    powers: pickMany(rng, POWERS, minPowers, maxPowers),
    stats: buildStats(rng, category.id, rarity),
    customization: defaultCustomization(rng, category.id, style.id),
    favorite: false,
    source: options.source ?? 'generator',
    createdAt: now,
    updatedAt: now,
  };
  if (rarity === 'mythic' && chance(rng, 0.5)) {
    weapon.name = `${weapon.name} — ${rarityDef.label}`;
  }
  return weapon;
}

export function generateStarterCatalog(seed = 1337, perCategory = 2): Weapon[] {
  const rng = mulberry32(seed);
  const weapons: Weapon[] = [];
  for (const category of CATEGORIES) {
    for (let i = 0; i < perCategory; i += 1) {
      weapons.push(generateWeapon(rng, { categoryId: category.id, source: 'catalog' }));
    }
  }
  return weapons;
}
