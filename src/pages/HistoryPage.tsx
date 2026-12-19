import { Link } from 'react-router-dom';
import RarityBadge from '../components/RarityBadge';
import { getCategory } from '../data/catalog';
import { useArsenal } from '../hooks/useArsenal';
import type { HistoryAction } from '../types';

const ACTION_LABELS: Record<HistoryAction, string> = {
  generate: 'Génération',
  save: 'Sauvegarde',
  export: 'Export',
  import: 'Import',
  duplicate: 'Duplication',
  delete: 'Suppression',
};

const ACTION_ICONS: Record<HistoryAction, string> = {
  generate: '⚔',
  save: '💾',
  export: '⬇',
  import: '⬆',
  duplicate: '⧉',
  delete: '🗑',
};

export default function HistoryPage() {
  const { history, weapons, clearHistory } = useArsenal();
  const knownIds = new Set(weapons.map((w) => w.id));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-100">Historique des générations</h2>
          <p className="text-sm text-slate-400">{history.length} entrée(s) récente(s)</p>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Effacer tout l\'historique ?')) void clearHistory();
            }}
            className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-sm text-red-300 hover:bg-red-950/70"
          >
            🗑 Effacer l'historique
          </button>
        )}
      </header>

      {history.length === 0 ? (
        <div className="rounded-xl border border-dashed border-surface-600 py-20 text-center text-slate-400">
          Aucune génération pour le moment. Lancez le <Link to="/generateur" className="text-amber-400 hover:underline">générateur</Link>.
        </div>
      ) : (
        <ul className="divide-y divide-surface-700 overflow-hidden rounded-xl border border-surface-700 bg-surface-900">
          {history.map((entry) => {
            const category = getCategory(entry.categoryId);
            const exists = entry.weaponId ? knownIds.has(entry.weaponId) : false;
            return (
              <li key={entry.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <span className="text-lg">{ACTION_ICONS[entry.action]}</span>
                <div className="min-w-0 flex-1">
                  {exists && entry.weaponId ? (
                    <Link to={`/arme/${entry.weaponId}`} className="block truncate text-sm font-medium text-slate-200 hover:text-amber-300">
                      {entry.name}
                    </Link>
                  ) : (
                    <span className="block truncate text-sm font-medium text-slate-400">{entry.name}</span>
                  )}
                  <span className="text-xs text-slate-500">
                    {ACTION_LABELS[entry.action]} · {category?.icon} {category?.label} · {new Date(entry.generatedAt).toLocaleString('fr-FR')}
                  </span>
                </div>
                <RarityBadge rarity={entry.rarity} small />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
