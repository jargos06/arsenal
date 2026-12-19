import { getRarity } from '../data/catalog';
import type { RarityId } from '../types';

export default function RarityBadge({ rarity, small = false }: { rarity: RarityId; small?: boolean }) {
  const def = getRarity(rarity);
  return (
    <span
      className={`inline-flex items-center rounded-full border font-semibold ${small ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'}`}
      style={{ color: def.color, borderColor: def.color, backgroundColor: `${def.color}1a` }}
    >
      {def.label}
    </span>
  );
}
