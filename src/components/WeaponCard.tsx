import { Link } from 'react-router-dom';
import { getCategory } from '../data/catalog';
import { useArsenal } from '../hooks/useArsenal';
import type { Weapon } from '../types';
import RarityBadge from './RarityBadge';
import WeaponSVG from './WeaponSVG';

export default function WeaponCard({ weapon }: { weapon: Weapon }) {
  const { toggleFavorite } = useArsenal();
  const category = getCategory(weapon.categoryId);
  return (
    <div className="group relative overflow-hidden rounded-xl border border-surface-600 bg-surface-800 transition hover:border-surface-600 hover:shadow-lg hover:shadow-black/40">
      <Link to={`/arme/${weapon.id}`} className="block">
        <div className="aspect-square w-full bg-surface-900">
          <WeaponSVG weapon={weapon} className="h-full w-full" />
        </div>
        <div className="space-y-2 p-4">
          <h3 className="truncate font-display text-sm font-semibold text-slate-100 group-hover:text-amber-200">{weapon.name}</h3>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs text-slate-400">
              {category?.icon} {category?.label}
            </span>
            <RarityBadge rarity={weapon.rarity} small />
          </div>
        </div>
      </Link>
      <button
        type="button"
        aria-label={weapon.favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        onClick={() => void toggleFavorite(weapon.id)}
        className="absolute right-3 top-3 rounded-full bg-surface-950/70 p-1.5 text-lg leading-none backdrop-blur transition hover:scale-110"
      >
        {weapon.favorite ? '⭐' : '☆'}
      </button>
    </div>
  );
}
