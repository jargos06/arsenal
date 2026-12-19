import { useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import RarityBadge from '../components/RarityBadge';
import StatsBars from '../components/StatsBars';
import WeaponSVG from '../components/WeaponSVG';
import { getCategory, getRarity, getStyle } from '../data/catalog';
import { useArsenal } from '../hooks/useArsenal';
import { exportWeaponJSON, exportWeaponPNG } from '../utils/exporters';

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getWeapon, deleteWeapon, duplicateWeapon, toggleFavorite, logHistory, notify } = useArsenal();
  const previewRef = useRef<HTMLDivElement>(null);
  const weapon = id ? getWeapon(id) : undefined;

  if (!weapon) {
    return (
      <div className="py-24 text-center">
        <p className="text-4xl">🕳️</p>
        <p className="mt-4 text-slate-400">Cette arme est introuvable (peut-être supprimée).</p>
        <Link to="/" className="mt-4 inline-block text-amber-400 hover:underline">← Retour à la bibliothèque</Link>
      </div>
    );
  }

  const category = getCategory(weapon.categoryId);
  const rarity = getRarity(weapon.rarity);
  const style = getStyle(weapon.styleId);

  function onExportJSON() {
    if (!weapon) return;
    exportWeaponJSON(weapon);
    void logHistory(weapon, 'export');
    notify('Fiche JSON exportée.');
  }

  function onExportPNG() {
    if (!weapon) return;
    const svg = previewRef.current?.querySelector('svg');
    if (!svg) {
      notify("Aperçu introuvable, export PNG impossible.", 'error');
      return;
    }
    exportWeaponPNG(svg, weapon.name);
    void logHistory(weapon, 'export');
    notify('Fiche PNG exportée.');
  }

  async function onDelete() {
    if (!weapon) return;
    if (window.confirm(`Supprimer définitivement « ${weapon.name} » ?`)) {
      await deleteWeapon(weapon.id);
      navigate('/');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="text-sm text-slate-400 hover:text-amber-300">← Bibliothèque</Link>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => void toggleFavorite(weapon.id)} className="rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 hover:bg-surface-700">
            {weapon.favorite ? '⭐ Favori' : '☆ Favori'}
          </button>
          <button type="button" onClick={() => void duplicateWeapon(weapon.id)} className="rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 hover:bg-surface-700">
            ⧉ Dupliquer
          </button>
          <button type="button" onClick={onExportJSON} className="rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 hover:bg-surface-700">
            ⬇ JSON
          </button>
          <button type="button" onClick={onExportPNG} className="rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 hover:bg-surface-700">
            ⬇ PNG
          </button>
          <Link to={`/arme/${weapon.id}/modifier`} className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-surface-950 hover:bg-amber-400">
            ✏ Modifier
          </Link>
          <button type="button" onClick={() => void onDelete()} className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-sm text-red-300 hover:bg-red-950/70">
            🗑 Supprimer
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-surface-600" style={{ background: `radial-gradient(circle at 50% 45%, ${rarity.glow}22, #101018 75%)` }}>
          <div ref={previewRef}>
            <WeaponSVG weapon={weapon} className="aspect-square w-full" />
          </div>
          <div className="flex items-center justify-center gap-2 border-t border-surface-700 py-3">
            {(['primary', 'secondary', 'accent', 'glow'] as const).map((key) => (
              <span key={key} className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <span className="inline-block h-4 w-4 rounded-full border border-white/20" style={{ backgroundColor: weapon.colors[key] }} />
                {key}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-5 rounded-xl border border-surface-700 bg-surface-900 p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <RarityBadge rarity={weapon.rarity} />
              <span className="rounded-full bg-surface-700 px-3 py-1 text-xs text-slate-300">{category?.icon} {category?.label}</span>
              <span className="rounded-full bg-surface-700 px-3 py-1 text-xs text-slate-300">{style?.label}</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-slate-100">{weapon.name}</h2>
            <p className="mt-1 text-sm italic text-slate-400">{weapon.description}</p>
          </div>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            <dt className="text-slate-500">Archétype</dt>
            <dd className="text-slate-200">{category?.archetypes.find((a) => a.id === weapon.archetype)?.label ?? weapon.archetype}</dd>
            <dt className="text-slate-500">Univers</dt>
            <dd className="text-slate-200">{weapon.universe}</dd>
            <dt className="text-slate-500">Matériaux</dt>
            <dd className="text-slate-200">{weapon.materials.join(', ') || '—'}</dd>
            <dt className="text-slate-500">Forme</dt>
            <dd className="text-slate-200">{weapon.shape}</dd>
            <dt className="text-slate-500">Silhouette</dt>
            <dd className="text-slate-200">{weapon.customization.silhouette}</dd>
            <dt className="text-slate-500">Texture</dt>
            <dd className="text-slate-200">{weapon.customization.texture}</dd>
          </dl>

          {weapon.ornaments.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Ornements & gravures</p>
              <div className="mt-1 flex flex-wrap gap-1">
                {weapon.ornaments.map((o) => (
                  <span key={o} className="rounded bg-surface-700 px-2 py-0.5 text-xs text-slate-300">{o}</span>
                ))}
                {weapon.customization.engraving !== 'aucune' && (
                  <span className="rounded bg-surface-700 px-2 py-0.5 text-xs text-slate-300">Gravure : {weapon.customization.engraving}</span>
                )}
              </div>
            </div>
          )}

          {weapon.powers.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Pouvoirs fictifs</p>
              <ul className="mt-1 list-inside list-disc space-y-0.5 text-sm text-slate-300">
                {weapon.powers.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="mb-2 text-xs uppercase tracking-wide text-slate-500">Caractéristiques imaginaires</p>
            <StatsBars stats={weapon.stats} />
          </div>

          <p className="text-xs text-slate-600">Identité de rareté : {rarity.description}</p>
        </div>
      </div>
    </div>
  );
}
