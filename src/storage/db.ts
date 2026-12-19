import type { HistoryEntry, Weapon } from '../types';

const DB_NAME = 'arsenal-forge';
const DB_VERSION = 1;
const WEAPONS_STORE = 'weapons';
const HISTORY_STORE = 'history';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(WEAPONS_STORE)) {
        db.createObjectStore(WEAPONS_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(HISTORY_STORE)) {
        db.createObjectStore(HISTORY_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withStore<T>(storeName: string, mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDB();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const request = action(tx.objectStore(storeName));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    tx.oncomplete = () => db.close();
  });
}

export const weaponStore = {
  getAll: () => withStore<Weapon[]>(WEAPONS_STORE, 'readonly', (s) => s.getAll() as IDBRequest<Weapon[]>),
  put: (weapon: Weapon) => withStore<IDBValidKey>(WEAPONS_STORE, 'readwrite', (s) => s.put(weapon)),
  delete: (id: string) => withStore<undefined>(WEAPONS_STORE, 'readwrite', (s) => s.delete(id) as IDBRequest<undefined>),
  clear: () => withStore<undefined>(WEAPONS_STORE, 'readwrite', (s) => s.clear() as IDBRequest<undefined>),
};

export const historyStore = {
  getAll: () => withStore<HistoryEntry[]>(HISTORY_STORE, 'readonly', (s) => s.getAll() as IDBRequest<HistoryEntry[]>),
  add: (entry: HistoryEntry) => withStore<IDBValidKey>(HISTORY_STORE, 'readwrite', (s) => s.add(entry)),
  clear: () => withStore<undefined>(HISTORY_STORE, 'readwrite', (s) => s.clear() as IDBRequest<undefined>),
};
