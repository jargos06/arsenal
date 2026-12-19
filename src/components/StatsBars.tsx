import type { WeaponStats } from '../types';

const LABELS: { key: keyof WeaponStats; label: string; color: string }[] = [
  { key: 'force', label: 'Force', color: '#f87171' },
  { key: 'rapidite', label: 'Rapidité', color: '#fbbf24' },
  { key: 'precision', label: 'Précision', color: '#60a5fa' },
  { key: 'controle', label: 'Contrôle', color: '#a78bfa' },
];

export default function StatsBars({ stats }: { stats: WeaponStats }) {
  return (
    <div className="space-y-2">
      {LABELS.map(({ key, label, color }) => (
        <div key={key} className="flex items-center gap-3">
          <span className="w-20 text-xs text-slate-400">{label}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-700">
            <div className="h-full rounded-full" style={{ width: `${stats[key]}%`, backgroundColor: color }} />
          </div>
          <span className="w-8 text-right text-xs font-semibold text-slate-300">{stats[key]}</span>
        </div>
      ))}
    </div>
  );
}
