import type { Weapon } from '../types';
import { uid } from '../generator/random';

function download(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9À-ÿ _-]/g, '').trim().replace(/\s+/g, '-') || 'arme';
}

export function exportWeaponJSON(weapon: Weapon): void {
  const blob = new Blob([JSON.stringify(weapon, null, 2)], { type: 'application/json' });
  download(blob, `${sanitizeFilename(weapon.name)}.json`);
}

export function exportWeaponPNG(svg: SVGSVGElement, weaponName: string): void {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', '800');
  clone.setAttribute('height', '800');
  const data = new XMLSerializer().serializeToString(clone);
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#101018';
    ctx.fillRect(0, 0, 800, 800);
    ctx.drawImage(image, 0, 0, 800, 800);
    canvas.toBlob((blob) => {
      if (blob) download(blob, `${sanitizeFilename(weaponName)}.png`);
    }, 'image/png');
  };
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(data)}`;
}

export function parseWeaponImport(text: string): Weapon {
  const data = JSON.parse(text) as Partial<Weapon>;
  if (typeof data.name !== 'string' || typeof data.archetype !== 'string' || typeof data.categoryId !== 'string') {
    throw new Error('Fiche invalide : champs name, archetype ou categoryId manquants.');
  }
  const now = Date.now();
  const weapon: Weapon = {
    id: uid(),
    name: data.name,
    categoryId: data.categoryId,
    archetype: data.archetype,
    universe: typeof data.universe === 'string' ? data.universe : 'Inconnu',
    styleId: typeof data.styleId === 'string' ? data.styleId : 'art-conceptuel-aaa',
    materials: Array.isArray(data.materials) ? data.materials.filter((m): m is string => typeof m === 'string') : [],
    colors: data.colors ?? { primary: '#cbd5e1', secondary: '#44403c', accent: '#fbbf24', glow: '#7dd3fc' },
    shape: typeof data.shape === 'string' ? data.shape : 'Lame fictive',
    ornaments: Array.isArray(data.ornaments) ? data.ornaments.filter((o): o is string => typeof o === 'string') : [],
    rarity: data.rarity ?? 'common',
    description: typeof data.description === 'string' ? data.description : '',
    powers: Array.isArray(data.powers) ? data.powers.filter((p): p is string => typeof p === 'string') : [],
    stats: data.stats ?? { force: 50, rapidite: 50, precision: 50, controle: 50 },
    customization: data.customization ?? {
      silhouette: 'Élancée',
      length: 1,
      gripWidth: 1,
      bladeWidth: 1,
      curve: 0,
      texture: 'lisse',
      engraving: 'aucune',
      glow: false,
      accessories: [],
    },
    favorite: false,
    source: 'import',
    createdAt: now,
    updatedAt: now,
  };
  return weapon;
}
