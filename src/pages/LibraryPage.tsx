import { useMemo, useRef, useState } from 'react';
import WeaponCard from '../components/WeaponCard';
import { ART_STYLES, CATEGORIES, getCategory, RARITIES } from '../data/catalog';
import { useArsenal } from '../hooks/useArsenal';
import type { RarityId } from '../types';
import { parseWeaponImport } from '../utils/exporters';

type SortMode = 'recent' | 'name' | 'rarity';

const selectClass = 'rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 focus:border-amber-500/60 focus:outline-none';

export default function LibraryPage() {
  const { weapons, importWeapon, notify, loading } = useArsenal();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [rarity, setRarity] = useState('all');
  const [style, setStyle] = useState('all');
  const [favOnly, setFavOnly] = useState(false);
  const [sort, setSort] = useState<SortMode>('recent');
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = weapons.filter((w) => {
      if (category !== 'all' && w.categoryId !== category) return false;
      if (rarity !== 'all' && w.rarity !== rarity) return false;
      if (style !== 'all' && w.styleId !== style) return false;
      if (favOnly && !w.favorite) return false;
      if (q) {
        const haystack = [w.name, w.universe, w.shape, ...w.materials, ...w.ornaments, getCategory(w.categoryId)?.label ?? '']
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    const rarityOrder = (r: RarityId) => RARITIES.findIndex((x) => x.id === r);
    return [...list].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name, 'fr');
      if (sort === 'rarity') return rarityOrder(b.rarity) - rarityOrder(a.rarity);
      return b.createdAt - a.createdAt;
    });
  }, [weapons, search, category, rarity, style, favOnly, sort]);

  async function onImportFile(file: File) {
    try {
      const weapon = parseWeaponImport(await file.text());
      await importWeapon(weapon);
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Import impossible.', 'error');
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-100">Bibliothèque</h2>
          <p className="text-sm text-slate-400">{filtered.length} arme(s) affichée(s) sur {weapons.length}</p>
        </div>
        <div className="flex gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void onImportFile(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="rounded-lg border border-surface-600 bg-surface-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-surface-700"
          >
            ⬇ Importer JSON
          </button>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Recherche instantanée..."
          className={`${selectClass} col-span-2 md:col-span-1 xl:col-span-2`}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass} aria-label="Filtrer par catégorie">
          <option value="all">Toutes catégories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
          ))}
        </select>
        <select value={rarity} onChange={(e) => setRarity(e.target.value)} className={selectClass} aria-label="Filtrer par rareté">
          <option value="all">Toutes raretés</option>
          {RARITIES.map((r) => (
            <option key={r.id} value={r.id}>{r.label}</option>
          ))}
        </select>
        <select value={style} onChange={(e) => setStyle(e.target.value)} className={selectClass} aria-label="Filtrer par style">
          <option value="all">Tous styles</option>
          {ART_STYLES.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as SortMode)} className={selectClass} aria-label="Trier">
          <option value="recent">Plus récentes</option>
          <option value="name">Nom A-Z</option>
          <option value="rarity">Rareté décroissante</option>
        </select>
      </div>

      <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-slate-300">
        <input type="checkbox" checked={favOnly} onChange={(e) => setFavOnly(e.target.checked)} className="h-4 w-4 accent-amber-500" />
        ⭐ Favoris uniquement
      </label>

      {loading ? (
        <p className="py-20 text-center text-slate-400">Chargement de la bibliothèque...</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-surface-600 py-20 text-center">
          <p className="text-4xl">🗡️</p>
          <p className="mt-4 text-slate-400">Aucune arme ne correspond à ces critères.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((weapon) => (
            <WeaponCard key={weapon.id} weapon={weapon} />
          ))}
        </div>
      )}
    </div>
  );
}
