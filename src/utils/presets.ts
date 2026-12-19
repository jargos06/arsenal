import { DEFAULT_PRESETS } from '../data/lexicon';
import type { WeaponColors, WeaponCustomization } from '../types';

export function applyPreset(customization: WeaponCustomization, presetId: string): WeaponCustomization {
  const preset = DEFAULT_PRESETS.find((p) => p.id === presetId);
  if (!preset) return customization;
  return { ...customization, ...preset.patch };
}

const COLOR_PALETTES: WeaponColors[] = [
  { primary: '#cbd5e1', secondary: '#44403c', accent: '#fbbf24', glow: '#7dd3fc' },
  { primary: '#94a3b8', secondary: '#1c1917', accent: '#ef4444', glow: '#fb7185' },
  { primary: '#a5b4fc', secondary: '#0f172a', accent: '#f472b6', glow: '#c084fc' },
  { primary: '#6ee7b7', secondary: '#022c22', accent: '#facc15', glow: '#4ade80' },
  { primary: '#fdba74', secondary: '#431407', accent: '#67e8f9', glow: '#fb923c' },
  { primary: '#f0abfc', secondary: '#2e1065', accent: '#22d3ee', glow: '#e879f9' },
  { primary: '#bef264', secondary: '#1a2e05', accent: '#fb7185', glow: '#a3e635' },
  { primary: '#e2e8f0', secondary: '#111827', accent: '#f59e0b', glow: '#38bdf8' },
];

export function randomizeColors(): WeaponColors {
  return COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
}

export function randomizeCustomization(current: WeaponCustomization): WeaponCustomization {
  const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];
  return {
    ...current,
    silhouette: pick(['Élancée', 'Massive', 'Compacte', 'Allongée', 'Anguleuse', 'Organique', 'Modulaire']),
    length: 0.8 + Math.random() * 0.5,
    gripWidth: 0.8 + Math.random() * 0.5,
    bladeWidth: 0.8 + Math.random() * 0.5,
    curve: Math.random(),
    texture: pick(['lisse', 'brossé', 'martelé', 'carbone', 'organique', 'rouille']),
    engraving: pick(['aucune', 'runes', 'tribal', 'circuit', 'héroglyphes', 'écailles']),
    glow: Math.random() > 0.5,
  };
}
