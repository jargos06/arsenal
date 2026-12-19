import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RarityBadge from '../components/RarityBadge';
import StatsBars from '../components/StatsBars';
import WeaponSVG from '../components/WeaponSVG';
import { CATEGORIES, getCategory, getStyle, RARITIES } from '../data/catalog';
import { useArsenal } from '../hooks/useArsenal';
import type { RarityId, Weapon } from '../types';

const selectClass = 'rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 focus:border-amber-500/60 focus:outline-none';

export default function GeneratorPage() {
  const { generate, saveWeapon } = useArsenal();
  const navigate = useNavigate();
  const [category, setCategory] = useState('all');
  const [rarity, setRarity] = useState<'all' | RarityId>('all');
  const [current, setCurrent] = useState<Weapon | null>(null);
  const [saved, setSaved] = useState(false);

  function onGenerate() {
    const weapon = generate({
      categoryId: category === 'all' ? undefined : category,
      rarity: rarity === 'all' ? undefined : rarity,
    });
    setCurrent(weapon);
    setSaved(false);
  }

  async function onSave() {
    if (!current || saved) return;
    await saveWeapon(current);
    setSaved(true);
  }

  async function onCustomize() {
    if (!current) return;
    if (!saved) await saveWeapon(current);
    navigate(`/arme/${current.id}/modifier`);
  }

  const categoryDef = current ? getCategory(current.categoryId) : undefined;
  const styleDef = current ? getStyle(current.styleId) : undefined;

  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-display text-2xl font-bold text-slate-100">Générateur procédural</h2>
        <p className="text-sm text-slate-400">Chaque génération produit une combinaison différente et cohérente.</p>
      </header>

      <div className="flex flex-wrap items-end gap-3 rounded-xl border border-surface-700 bg-surface-900 p-4">
        <label className="flex flex-col gap-1 text-xs text-slate-400">
          Catégorie
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
            <option value="all">Toutes</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs text-slate-400">
          Rareté
          <select value={rarity} onChange={(e) => setRarity(e.target.value as 'all' | RarityId)} className={selectClass}>
            <option value="all">Aléatoire</option>
            {RARITIES.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={onGenerate}
          className="rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-2.5 font-display text-sm font-bold tracking-wide text-surface-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-400 hover:to-orange-500"
        >
          ⚔ Générer une arme aléatoire
        </button>
      </div>

      {!current ? (
        <div className="rounded-xl border border-dashed border-surface-600 py-24 text-center">
          <p className="text-5xl">🏺</p>
          <p className="mt-4 text-slate-400">Lancez le générateur pour forger votre première arme fictive.</p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-surface-600 bg-surface-900">
            <WeaponSVG weapon={current} className="aspect-square w-full" />
          </div>
          <div className="space-y-4 rounded-xl border border-surface-700 bg-surface-900 p-5">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-100">{current.name}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <RarityBadge rarity={current.rarity} />
                <span className="rounded-full bg-surface-700 px-3 py-1 text-xs text-slate-300">
                  {categoryDef?.icon} {categoryDef?.label} — {current.archetype}
                </span>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <dt className="text-slate-500">Univers</dt>
              <dd className="text-slate-200">{current.universe}</dd>
              <dt className="text-slate-500">Style</dt>
              <dd className="text-slate-200">{styleDef?.label}</dd>
              <dt className="text-slate-500">Matériaux</dt>
              <dd className="text-slate-200">{current.materials.join(', ')}</dd>
              <dt className="text-slate-500">Forme</dt>
              <dd className="text-slate-200">{current.shape}</dd>
            </dl>
            {current.ornaments.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Ornements</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {current.ornaments.map((o) => (
                    <span key={o} className="rounded bg-surface-700 px-2 py-0.5 text-xs text-slate-300">{o}</span>
                  ))}
                </div>
              </div>
            )}
            <p className="text-sm italic text-slate-400">{current.description}</p>
            {current.powers.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Pouvoirs fictifs</p>
                <ul className="mt-1 list-inside list-disc space-y-0.5 text-sm text-slate-300">
                  {current.powers.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
            <StatsBars stats={current.stats} />
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => void onSave()}
                disabled={saved}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saved ? '✓ Sauvegardée' : '💾 Sauvegarder'}
              </button>
              <button
                type="button"
                onClick={() => void onCustomize()}
                className="rounded-lg border border-surface-600 bg-surface-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-surface-700"
              >
                🎨 Personnaliser
              </button>
              <button
                type="button"
                onClick={onGenerate}
                className="rounded-lg border border-surface-600 bg-surface-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-surface-700"
              >
                ↻ Une autre
              </button>
            </div>
            {styleDef && <p className="text-xs text-slate-500">{styleDef.description}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
