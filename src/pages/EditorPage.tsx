import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import WeaponSVG from '../components/WeaponSVG';
import { RARITIES } from '../data/catalog';
import { ACCESSORIES, DEFAULT_PRESETS, ENGRAVINGS, SILHOUETTES, TEXTURES } from '../data/lexicon';
import { useArsenal } from '../hooks/useArsenal';
import type { Weapon } from '../types';
import { applyPreset, randomizeColors, randomizeCustomization } from '../utils/presets';

const selectClass = 'w-full rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 focus:border-amber-500/60 focus:outline-none';
const labelClass = 'flex flex-col gap-1 text-xs text-slate-400';

function Slider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className={labelClass}>
      <span className="flex justify-between">
        {label}
        <span className="font-semibold text-slate-300">{value.toFixed(2)}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-amber-500" />
    </label>
  );
}

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getWeapon, saveWeapon } = useArsenal();
  const [weapon, setWeapon] = useState<Weapon | null>(() => (id ? getWeapon(id) ?? null : null));

  useEffect(() => {
    setWeapon(id ? getWeapon(id) ?? null : null);
  }, [id, getWeapon]);

  if (!weapon) {
    return (
      <div className="py-24 text-center">
        <p className="text-slate-400">Arme introuvable.</p>
        <Link to="/" className="mt-4 inline-block text-amber-400 hover:underline">← Bibliothèque</Link>
      </div>
    );
  }

  const cu = weapon.customization;
  const patch = (p: Partial<Weapon['customization']>) => setWeapon({ ...weapon, customization: { ...cu, ...p } });

  async function onSave() {
    if (!weapon) return;
    await saveWeapon(weapon);
    navigate(`/arme/${weapon.id}`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to={`/arme/${weapon.id}`} className="text-sm text-slate-400 hover:text-amber-300">← Fiche détaillée</Link>
        <div className="flex gap-2">
          <button type="button" onClick={() => setWeapon({ ...weapon, colors: randomizeColors() })} className="rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 hover:bg-surface-700">
            🎲 Couleurs aléatoires
          </button>
          <button type="button" onClick={() => setWeapon({ ...weapon, customization: randomizeCustomization(cu) })} className="rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 hover:bg-surface-700">
            🎲 Personnalisation aléatoire
          </button>
          <button type="button" onClick={() => void onSave()} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500">
            💾 Enregistrer
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="h-fit overflow-hidden rounded-xl border border-surface-600 bg-surface-900 xl:sticky xl:top-6">
          <WeaponSVG weapon={weapon} className="aspect-square w-full" />
          <p className="border-t border-surface-700 py-3 text-center text-xs text-slate-500">Aperçu en temps réel</p>
        </div>

        <div className="space-y-6">
          <section className="space-y-3 rounded-xl border border-surface-700 bg-surface-900 p-5">
            <h3 className="font-display text-lg font-semibold text-slate-100">Identité</h3>
            <label className={labelClass}>
              Nom de l'arme
              <input type="text" value={weapon.name} onChange={(e) => setWeapon({ ...weapon, name: e.target.value })} className={selectClass} />
            </label>
            <label className={labelClass}>
              Rareté
              <select value={weapon.rarity} onChange={(e) => setWeapon({ ...weapon, rarity: e.target.value as Weapon['rarity'] })} className={selectClass}>
                {RARITIES.map((r) => (
                  <option key={r.id} value={r.id}>{r.label}</option>
                ))}
              </select>
            </label>
          </section>

          <section className="space-y-3 rounded-xl border border-surface-700 bg-surface-900 p-5">
            <h3 className="font-display text-lg font-semibold text-slate-100">Préréglages</h3>
            <div className="flex flex-wrap gap-2">
              {DEFAULT_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => patch(applyPreset(cu, preset.id))}
                  className="rounded-lg border border-surface-600 bg-surface-800 px-3 py-1.5 text-xs text-slate-200 hover:border-amber-500/60 hover:text-amber-300"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-4 rounded-xl border border-surface-700 bg-surface-900 p-5">
            <h3 className="font-display text-lg font-semibold text-slate-100">Proportions & silhouette</h3>
            <label className={labelClass}>
              Silhouette
              <select value={cu.silhouette} onChange={(e) => patch({ silhouette: e.target.value })} className={selectClass}>
                {SILHOUETTES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <Slider label="Longueur" value={cu.length} min={0.7} max={1.4} step={0.05} onChange={(v) => patch({ length: v })} />
            <Slider label="Largeur de lame" value={cu.bladeWidth} min={0.7} max={1.5} step={0.05} onChange={(v) => patch({ bladeWidth: v })} />
            <Slider label="Épaisseur de poignée" value={cu.gripWidth} min={0.7} max={1.5} step={0.05} onChange={(v) => patch({ gripWidth: v })} />
            <Slider label="Courbure" value={cu.curve} min={0} max={1} step={0.05} onChange={(v) => patch({ curve: v })} />
          </section>

          <section className="space-y-4 rounded-xl border border-surface-700 bg-surface-900 p-5">
            <h3 className="font-display text-lg font-semibold text-slate-100">Matières & effets</h3>
            <div className="grid grid-cols-2 gap-3">
              <label className={labelClass}>
                Texture
                <select value={cu.texture} onChange={(e) => patch({ texture: e.target.value })} className={selectClass}>
                  {TEXTURES.map((t) => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                Gravure
                <select value={cu.engraving} onChange={(e) => patch({ engraving: e.target.value })} className={selectClass}>
                  {ENGRAVINGS.map((g) => (
                    <option key={g.id} value={g.id}>{g.label}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(['primary', 'secondary', 'accent', 'glow'] as const).map((key) => (
                <label key={key} className={labelClass}>
                  {key}
                  <input
                    type="color"
                    value={weapon.colors[key]}
                    onChange={(e) => setWeapon({ ...weapon, colors: { ...weapon.colors, [key]: e.target.value } })}
                    className="h-9 w-full cursor-pointer rounded-lg border border-surface-600 bg-surface-800"
                  />
                </label>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input type="checkbox" checked={cu.glow} onChange={(e) => patch({ glow: e.target.checked })} className="h-4 w-4 accent-amber-500" />
              Effet lumineux (lame / énergie)
            </label>
          </section>

          <section className="space-y-3 rounded-xl border border-surface-700 bg-surface-900 p-5">
            <h3 className="font-display text-lg font-semibold text-slate-100">Accessoires décoratifs</h3>
            <div className="grid grid-cols-2 gap-2">
              {ACCESSORIES.map((accessory) => {
                const checked = cu.accessories.includes(accessory);
                return (
                  <label key={accessory} className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        patch({ accessories: checked ? cu.accessories.filter((a) => a !== accessory) : [...cu.accessories, accessory] })
                      }
                      className="h-4 w-4 accent-amber-500"
                    />
                    {accessory}
                  </label>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
