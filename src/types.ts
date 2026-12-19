export type RarityId = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';

export interface WeaponColors {
  primary: string;
  secondary: string;
  accent: string;
  glow: string;
}

export interface WeaponCustomization {
  silhouette: string;
  length: number;
  gripWidth: number;
  bladeWidth: number;
  curve: number;
  texture: string;
  engraving: string;
  glow: boolean;
  accessories: string[];
}

export interface WeaponStats {
  force: number;
  rapidite: number;
  precision: number;
  controle: number;
}

export type WeaponSource = 'generator' | 'manual' | 'import' | 'catalog';

export interface Weapon {
  id: string;
  name: string;
  categoryId: string;
  archetype: string;
  universe: string;
  styleId: string;
  materials: string[];
  colors: WeaponColors;
  shape: string;
  ornaments: string[];
  rarity: RarityId;
  description: string;
  powers: string[];
  stats: WeaponStats;
  customization: WeaponCustomization;
  favorite: boolean;
  source: WeaponSource;
  createdAt: number;
  updatedAt: number;
}

export type HistoryAction = 'generate' | 'save' | 'export' | 'import' | 'duplicate' | 'delete';

export interface HistoryEntry {
  id: string;
  weaponId?: string;
  name: string;
  categoryId: string;
  rarity: RarityId;
  generatedAt: number;
  action: HistoryAction;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
  archetypes: { id: string; label: string }[];
}

export interface Rarity {
  id: RarityId;
  label: string;
  color: string;
  glow: string;
  weight: number;
  description: string;
}

export interface ArtStyle {
  id: string;
  label: string;
  description: string;
}

export interface Material {
  id: string;
  label: string;
  color: string;
  categories: string[] | 'all';
}
