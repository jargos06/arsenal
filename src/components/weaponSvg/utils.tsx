import type { WeaponColors, WeaponCustomization } from '../../types';

export interface SvgIds {
  metal: string;
  grip: string;
  accent: string;
  glow: string;
  aura: string;
  texture: string;
}

export interface RenderProps {
  c: WeaponColors;
  cu: WeaponCustomization;
  ids: SvgIds;
}

export function shade(hex: string, amount: number): string {
  const raw = hex.replace('#', '');
  const full = raw.length === 3 ? raw.split('').map((x) => x + x).join('') : raw;
  const num = parseInt(full, 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
  const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

export function bladePath(tipY: number, guardY: number, w: number, curve: number, cx = 200): string {
  const tipX = cx + curve * 60;
  const midY = (tipY + guardY) / 2;
  return `M ${tipX} ${tipY} Q ${cx + curve * 30} ${midY} ${cx + w} ${guardY} L ${cx - w} ${guardY} Q ${cx - w + curve * 30} ${midY} ${tipX} ${tipY} Z`;
}

export function jaggedBladePath(tipY: number, guardY: number, w: number, cx = 200): string {
  const steps = 6;
  let d = `M ${cx} ${tipY} `;
  for (let i = 0; i < steps; i += 1) {
    const y0 = tipY + ((guardY - tipY) * i) / steps;
    const y1 = tipY + ((guardY - tipY) * (i + 1)) / steps;
    const base = cx + w * (0.35 + (0.65 * (i + 1)) / steps);
    const xOut = base + (i % 2 === 0 ? 12 : -3);
    d += `L ${xOut} ${(y0 + y1) / 2} L ${base} ${y1} `;
  }
  d += `L ${cx - w} ${guardY} L ${cx - w * 0.55} ${tipY + (guardY - tipY) * 0.35} Z`;
  return d;
}

export function TextureDef({ id, texture, color }: { id: string; texture: string; color: string }) {
  switch (texture) {
    case 'brossé':
      return (
        <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 3 H6" stroke={color} strokeWidth="0.7" opacity="0.5" />
        </pattern>
      );
    case 'martelé':
      return (
        <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" fill="none" stroke={color} strokeWidth="0.7" opacity="0.6" />
          <circle cx="8" cy="8" r="1.6" fill="none" stroke={color} strokeWidth="0.7" opacity="0.6" />
        </pattern>
      );
    case 'carbone':
      return (
        <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 8 L8 0 M-2 2 L2 -2 M6 10 L10 6" stroke={color} strokeWidth="1" opacity="0.5" />
          <path d="M0 0 L8 8" stroke={color} strokeWidth="1" opacity="0.35" />
        </pattern>
      );
    case 'organique':
      return (
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="4.5" fill="none" stroke={color} strokeWidth="1" opacity="0.55" />
          <circle cx="0" cy="0" r="4.5" fill="none" stroke={color} strokeWidth="1" opacity="0.55" />
        </pattern>
      );
    case 'rouille':
      return (
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect x="2" y="2" width="3" height="3" fill={color} opacity="0.5" />
          <rect x="8" y="7" width="2" height="2" fill={color} opacity="0.4" />
        </pattern>
      );
    default:
      return null;
  }
}

export function Engraving({ type, color, y0, y1, cx = 200 }: { type: string; color: string; y0: number; y1: number; cx?: number }) {
  if (type === 'aucune') return null;
  const marks = [];
  const count = 4;
  for (let i = 0; i < count; i += 1) {
    const y = y0 + ((y1 - y0) * (i + 0.5)) / count;
    const key = `${type}-${i}`;
    if (type === 'runes') {
      marks.push(
        <path key={key} d={`M${cx - 5} ${y - 5} h10 M${cx} ${y - 6} v12 M${cx - 5} ${y + 1} h10`} stroke={color} strokeWidth="1.6" fill="none" />,
      );
    } else if (type === 'tribal') {
      marks.push(<path key={key} d={`M${cx - 6} ${y + 4} L${cx} ${y - 5} L${cx + 6} ${y + 4} Z`} stroke={color} strokeWidth="1.4" fill="none" />);
    } else if (type === 'circuit') {
      marks.push(
        <path key={key} d={`M${cx - 6} ${y} h4 v-4 h6 M${cx + 4} ${y + 4} h4`} stroke={color} strokeWidth="1.4" fill="none" />,
      );
    } else if (type === 'héroglyphes') {
      marks.push(
        <g key={key} stroke={color} strokeWidth="1.3" fill="none">
          <ellipse cx={cx} cy={y} rx="5" ry="3" />
          <circle cx={cx} cy={y} r="1" fill={color} />
        </g>,
      );
    } else if (type === 'écailles') {
      marks.push(<path key={key} d={`M${cx - 6} ${y + 3} Q${cx} ${y - 6} ${cx + 6} ${y + 3}`} stroke={color} strokeWidth="1.4" fill="none" />);
    }
  }
  return <g opacity="0.85">{marks}</g>;
}

export function Grip({ c, ids, cu, y = 288, height = 52 }: { c: WeaponColors; ids: SvgIds; cu: WeaponCustomization; y?: number; height?: number }) {
  const w = 14 * cu.gripWidth;
  const wraps = [];
  for (let i = 0; i < 4; i += 1) {
    wraps.push(<line key={i} x1={200 - w} y1={y + 8 + i * 12} x2={200 + w} y2={y + 4 + i * 12} stroke={shade(c.secondary, 40)} strokeWidth="2.5" />);
  }
  return (
    <g>
      <rect x={200 - w} y={y} width={w * 2} height={height} rx="6" fill={`url(#${ids.grip})`} stroke={shade(c.secondary, -40)} strokeWidth="1.5" />
      {wraps}
    </g>
  );
}

export function Pommel({ c, y = 344 }: { c: WeaponColors; y?: number }) {
  return (
    <g>
      <circle cx="200" cy={y} r="10" fill={c.accent} stroke={shade(c.accent, -50)} strokeWidth="1.5" />
      <circle cx="200" cy={y} r="4" fill={shade(c.accent, 60)} />
    </g>
  );
}
