import { useId } from 'react';
import type { ReactElement } from 'react';
import { getRarity } from '../data/catalog';
import type { Weapon } from '../types';
import { renderArchetype } from './weaponSvg/renderers';
import { shade, TextureDef, type SvgIds } from './weaponSvg/utils';

function Accessory({ name, x, y, c }: { name: string; x: number; y: number; c: Weapon['colors'] }) {
  switch (name) {
    case 'Gemme sertie':
      return <path d={`M${x} ${y - 8} L${x + 6} ${y} L${x} ${y + 8} L${x - 6} ${y} Z`} fill={c.accent} stroke={shade(c.accent, -60)} strokeWidth="1" />;
    case "Chaîne d'âme":
      return (
        <g fill="none" stroke={c.accent} strokeWidth="2">
          <circle cx={x} cy={y} r="4" />
          <circle cx={x + 6} cy={y + 8} r="4" />
          <circle cx={x + 2} cy={y + 17} r="4" />
        </g>
      );
    case 'Plume de phoenix':
      return <path d={`M${x} ${y + 12} Q${x - 10} ${y} ${x} ${y - 12} Q${x + 10} ${y} ${x} ${y + 12} Z`} fill={c.glow} opacity="0.85" />;
    case 'Petite lanterne':
      return (
        <g>
          <rect x={x - 5} y={y - 6} width="10" height="14" rx="2" fill={c.secondary} stroke={c.accent} strokeWidth="1" />
          <circle cx={x} cy={y + 1} r="3" fill={c.glow} />
        </g>
      );
    case 'Anneau de pouvoir':
      return <circle cx={x} cy={y} r="8" fill="none" stroke={c.accent} strokeWidth="2.5" />;
    case 'Glands de cristal':
      return (
        <g fill={c.accent}>
          <path d={`M${x} ${y - 6} L${x + 4} ${y + 6} L${x - 4} ${y + 6} Z`} />
          <path d={`M${x + 8} ${y - 2} L${x + 12} ${y + 8} L${x + 4} ${y + 8} Z`} opacity="0.8" />
        </g>
      );
    case 'Mâchoire de bête':
      return (
        <g stroke={c.accent} strokeWidth="2" fill="none">
          <path d={`M${x - 10} ${y} Q${x} ${y + 12} ${x + 10} ${y}`} />
          <path d={`M${x - 6} ${y + 3} l2 5 M${x} ${y + 6} v5 M${x + 6} ${y + 3} l-2 5`} />
        </g>
      );
    case 'Rubans ensorcelés':
      return (
        <g fill="none" stroke={c.accent} strokeWidth="2.5" strokeLinecap="round">
          <path d={`M${x - 8} ${y - 8} Q${x + 8} ${y} ${x - 8} ${y + 10}`} />
          <path d={`M${x + 8} ${y - 8} Q${x - 8} ${y} ${x + 8} ${y + 10}`} opacity="0.7" />
        </g>
      );
    default:
      return null;
  }
}

interface WeaponSVGProps {
  weapon: Weapon;
  background?: boolean;
  className?: string;
}

export default function WeaponSVG({ weapon, background = true, className }: WeaponSVGProps): ReactElement {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const ids: SvgIds = {
    metal: `metal-${uid}`,
    grip: `grip-${uid}`,
    accent: `accent-${uid}`,
    glow: `glow-${uid}`,
    aura: `aura-${uid}`,
    texture: `texture-${uid}`,
  };
  const c = weapon.colors;
  const cu = weapon.customization;
  const rarity = getRarity(weapon.rarity);
  const rare = ['epic', 'legendary', 'mythic'].includes(weapon.rarity);
  const particles = [
    [70, 90], [330, 120], [90, 300], [320, 290], [60, 200], [345, 210], [120, 50], [290, 350],
  ];

  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label={weapon.name}>
      <defs>
        <linearGradient id={ids.metal} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shade(c.primary, -50)} />
          <stop offset="35%" stopColor={shade(c.primary, 40)} />
          <stop offset="55%" stopColor={c.primary} />
          <stop offset="100%" stopColor={shade(c.primary, -60)} />
        </linearGradient>
        <linearGradient id={ids.grip} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shade(c.secondary, -30)} />
          <stop offset="50%" stopColor={shade(c.secondary, 25)} />
          <stop offset="100%" stopColor={shade(c.secondary, -30)} />
        </linearGradient>
        <linearGradient id={ids.accent} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={shade(c.accent, 40)} />
          <stop offset="100%" stopColor={shade(c.accent, -40)} />
        </linearGradient>
        <radialGradient id={ids.aura} cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor={rarity.glow} stopOpacity={rare ? 0.32 : 0.18} />
          <stop offset="70%" stopColor={rarity.glow} stopOpacity="0.05" />
          <stop offset="100%" stopColor={rarity.glow} stopOpacity="0" />
        </radialGradient>
        <filter id={ids.glow} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <TextureDef id={ids.texture} texture={cu.texture} color={shade(c.primary, -80)} />
      </defs>
      {background && <rect x="0" y="0" width="400" height="400" fill={`url(#${ids.aura})`} />}
      {rare &&
        particles.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.6} fill={rarity.color} opacity="0.7" />
        ))}
      <g transform={`translate(200 200) scale(${cu.bladeWidth} ${cu.length}) translate(-200 -200)`}>
        {renderArchetype(weapon.archetype, { c, cu, ids })}
      </g>
      {cu.accessories.slice(0, 3).map((name, i) => {
        const angle = (-40 + i * 40 * (cu.accessories.length > 1 ? 1 : 0)) * (Math.PI / 180);
        const x = 200 + Math.sin(angle) * 70;
        const y = 280 + Math.cos(angle) * 18;
        return <Accessory key={`${name}-${i}`} name={name} x={x} y={y} c={c} />;
      })}
    </svg>
  );
}
