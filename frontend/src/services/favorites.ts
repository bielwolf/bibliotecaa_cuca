import { useSyncExternalStore } from 'react';

export const FAVORITES_KEY = 'biblioteca-cuca:favoritos:v1';
type FavoriteSnapshot = { ids: number[]; ready: boolean; error: string };
type FavoriteStorage = Pick<Storage, 'getItem' | 'setItem'>;
const serverSnapshot: FavoriteSnapshot = { ids: [], ready: false, error: '' };

export function parseFavoriteIds(value: string | null): number[] {
  try {
    const parsed: unknown = JSON.parse(value ?? '[]');
    return Array.isArray(parsed) ? [...new Set(parsed.filter((id): id is number => typeof id === 'number' && Number.isSafeInteger(id) && id > 0))] : [];
  } catch { return []; }
}

export function createFavoritesStore(storage: () => FavoriteStorage) {
  let snapshot = serverSnapshot;
  const listeners = new Set<() => void>();
  function emit(next: FavoriteSnapshot) {
    snapshot = next;
    listeners.forEach(listener => listener());
  }
  function reload() {
    try { emit({ ids: parseFavoriteIds(storage().getItem(FAVORITES_KEY)), ready: true, error: '' }); }
    catch { emit({ ids: snapshot.ids, ready: true, error: 'Não foi possível acessar os favoritos deste navegador.' }); }
  }
  return {
    getSnapshot: () => snapshot,
    reload,
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (!snapshot.ready) reload();
      return () => { listeners.delete(listener); };
    },
    toggle(id: number) {
      if (!Number.isSafeInteger(id) || id <= 0) return false;
      if (!snapshot.ready) reload();
      const ids = snapshot.ids.includes(id) ? snapshot.ids.filter(value => value !== id) : [...snapshot.ids, id];
      try {
        storage().setItem(FAVORITES_KEY, JSON.stringify(ids));
        emit({ ids, ready: true, error: '' });
        return true;
      } catch {
        emit({ ...snapshot, error: 'Não foi possível salvar a alteração neste navegador. Tente novamente.' });
        return false;
      }
    },
  };
}

const favoritesStore = createFavoritesStore(() => window.localStorage);
function subscribe(listener: () => void) {
  const unsubscribe = favoritesStore.subscribe(listener);
  const onStorage = (event: StorageEvent) => { if (event.key === FAVORITES_KEY || event.key === null) favoritesStore.reload(); };
  window.addEventListener('storage', onStorage);
  return () => { unsubscribe(); window.removeEventListener('storage', onStorage); };
}
export function useFavorites() {
  const snapshot = useSyncExternalStore(subscribe, favoritesStore.getSnapshot, () => serverSnapshot);
  return { ...snapshot, toggle: favoritesStore.toggle };
}