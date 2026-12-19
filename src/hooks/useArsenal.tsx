import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { generateStarterCatalog, generateWeapon, type GenerateOptions } from '../generator/weaponGenerator';
import { uid } from '../generator/random';
import { historyStore, weaponStore } from '../storage/db';
import type { HistoryAction, HistoryEntry, Weapon } from '../types';

export interface Toast {
  id: string;
  message: string;
  kind: 'success' | 'error' | 'info';
}

interface ArsenalContextValue {
  weapons: Weapon[];
  history: HistoryEntry[];
  loading: boolean;
  toasts: Toast[];
  notify: (message: string, kind?: Toast['kind']) => void;
  getWeapon: (id: string) => Weapon | undefined;
  saveWeapon: (weapon: Weapon) => Promise<void>;
  deleteWeapon: (id: string) => Promise<void>;
  duplicateWeapon: (id: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  generate: (options?: GenerateOptions) => Weapon;
  logHistory: (weapon: Weapon, action: HistoryAction) => Promise<void>;
  importWeapon: (weapon: Weapon) => Promise<void>;
  clearHistory: () => Promise<void>;
}

const ArsenalContext = createContext<ArsenalContextValue | null>(null);

export function ArsenalProvider({ children }: { children: ReactNode }) {
  const [weapons, setWeapons] = useState<Weapon[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const seeded = useRef(false);

  const notify = useCallback((message: string, kind: Toast['kind'] = 'success') => {
    const id = uid();
    setToasts((prev) => [...prev, { id, message, kind }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        let stored = await weaponStore.getAll();
        if (stored.length === 0 && !seeded.current) {
          seeded.current = true;
          const catalog = generateStarterCatalog();
          await Promise.all(catalog.map((w) => weaponStore.put(w)));
          stored = catalog;
        }
        const entries = await historyStore.getAll();
        if (cancelled) return;
        setWeapons(stored.sort((a, b) => b.createdAt - a.createdAt));
        setHistory(entries.sort((a, b) => b.generatedAt - a.generatedAt).slice(0, 100));
      } catch {
        if (!cancelled) notify('Impossible de lire le stockage local (IndexedDB).', 'error');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [notify]);

  const pushHistory = useCallback((entry: HistoryEntry) => {
    setHistory((prev) => [entry, ...prev].slice(0, 100));
  }, []);

  const logHistory = useCallback(
    async (weapon: Weapon, action: HistoryAction) => {
      const entry: HistoryEntry = {
        id: uid(),
        weaponId: weapon.id,
        name: weapon.name,
        categoryId: weapon.categoryId,
        rarity: weapon.rarity,
        generatedAt: Date.now(),
        action,
      };
      pushHistory(entry);
      try {
        await historyStore.add(entry);
      } catch {
        notify('Historique non persisté.', 'error');
      }
    },
    [pushHistory, notify],
  );

  const saveWeapon = useCallback(
    async (weapon: Weapon) => {
      const updated = { ...weapon, updatedAt: Date.now() };
      setWeapons((prev) => {
        const exists = prev.some((w) => w.id === updated.id);
        const next = exists ? prev.map((w) => (w.id === updated.id ? updated : w)) : [updated, ...prev];
        return next.sort((a, b) => b.createdAt - a.createdAt);
      });
      await weaponStore.put(updated);
      await logHistory(updated, 'save');
      notify(`« ${updated.name} » sauvegardée.`);
    },
    [logHistory, notify],
  );

  const deleteWeapon = useCallback(
    async (id: string) => {
      const target = weapons.find((w) => w.id === id);
      setWeapons((prev) => prev.filter((w) => w.id !== id));
      await weaponStore.delete(id);
      if (target) await logHistory(target, 'delete');
      notify('Arme supprimée de la bibliothèque.', 'info');
    },
    [weapons, logHistory, notify],
  );

  const duplicateWeapon = useCallback(
    async (id: string) => {
      const target = weapons.find((w) => w.id === id);
      if (!target) return;
      const copy: Weapon = { ...target, id: uid(), name: `${target.name} (copie)`, createdAt: Date.now(), updatedAt: Date.now() };
      setWeapons((prev) => [copy, ...prev]);
      await weaponStore.put(copy);
      await logHistory(copy, 'duplicate');
      notify('Arme dupliquée.');
    },
    [weapons, logHistory, notify],
  );

  const toggleFavorite = useCallback(
    async (id: string) => {
      const target = weapons.find((w) => w.id === id);
      if (!target) return;
      const updated = { ...target, favorite: !target.favorite, updatedAt: Date.now() };
      setWeapons((prev) => prev.map((w) => (w.id === id ? updated : w)));
      await weaponStore.put(updated);
    },
    [weapons],
  );

  const generate = useCallback(
    (options?: GenerateOptions): Weapon => {
      const weapon = generateWeapon(Math.random, options);
      void logHistory(weapon, 'generate');
      return weapon;
    },
    [logHistory],
  );

  const importWeapon = useCallback(
    async (weapon: Weapon) => {
      setWeapons((prev) => [weapon, ...prev]);
      await weaponStore.put(weapon);
      await logHistory(weapon, 'import');
      notify(`« ${weapon.name} » importée.`);
    },
    [logHistory, notify],
  );

  const clearHistory = useCallback(async () => {
    setHistory([]);
    await historyStore.clear();
    notify('Historique effacé.', 'info');
  }, [notify]);

  const getWeapon = useCallback((id: string) => weapons.find((w) => w.id === id), [weapons]);

  const value = useMemo<ArsenalContextValue>(
    () => ({
      weapons,
      history,
      loading,
      toasts,
      notify,
      getWeapon,
      saveWeapon,
      deleteWeapon,
      duplicateWeapon,
      toggleFavorite,
      generate,
      logHistory,
      importWeapon,
      clearHistory,
    }),
    [weapons, history, loading, toasts, notify, getWeapon, saveWeapon, deleteWeapon, duplicateWeapon, toggleFavorite, generate, logHistory, importWeapon, clearHistory],
  );

  return <ArsenalContext.Provider value={value}>{children}</ArsenalContext.Provider>;
}

export function useArsenal(): ArsenalContextValue {
  const ctx = useContext(ArsenalContext);
  if (!ctx) throw new Error('useArsenal doit être utilisé dans ArsenalProvider');
  return ctx;
}
