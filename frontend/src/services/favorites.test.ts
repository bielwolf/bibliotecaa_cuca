import { describe, expect, it, vi } from 'vitest';
import { createFavoritesStore, FAVORITES_KEY, parseFavoriteIds } from './favorites';

function fixture(initial = '[]') {
  let value = initial;
  const storage = { getItem: vi.fn(() => value), setItem: vi.fn((_key: string, next: string) => { value = next; }) };
  return { storage, store: createFavoritesStore(() => storage) };
}
describe('Favoritos neste navegador', () => {
  it('persists a favorite ID in local storage and reads it in a new session', () => {
    const { store, storage } = fixture();
    store.toggle(12);
    expect(storage.setItem).toHaveBeenCalledWith(FAVORITES_KEY, '[12]');
    const next = createFavoritesStore(() => storage);
    next.reload();
    expect(next.getSnapshot().ids).toEqual([12]);
  });
  it('removes a favorite through the same toggle', () => {
    const { store, storage } = fixture('[12,14]');
    store.toggle(12);
    expect(store.getSnapshot().ids).toEqual([14]);
    expect(storage.setItem).toHaveBeenCalledWith(FAVORITES_KEY, '[14]');
  });
  it('immediately notifies every subscriber when favorites change', () => {
    const { store } = fixture();
    const detail = vi.fn();
    const page = vi.fn();
    store.subscribe(detail);
    store.subscribe(page);
    detail.mockClear(); page.mockClear();
    store.toggle(12);
    expect(detail).toHaveBeenCalledOnce();
    expect(page).toHaveBeenCalledOnce();
    expect(store.getSnapshot().ids).toEqual([12]);
  });
  it('does not claim persistence when browser storage fails', () => {
    const { store, storage } = fixture('[12]');
    store.reload();
    storage.setItem.mockImplementation(() => { throw new Error('blocked'); });
    expect(store.toggle(12)).toBe(false);
    expect(store.getSnapshot().ids).toEqual([12]);
    expect(store.getSnapshot().error).not.toBe('');
  });
  it('synchronizes changes read from another tab', () => {
    const { store, storage } = fixture('[12]');
    store.reload();
    storage.setItem(FAVORITES_KEY, '[14]');
    store.reload();
    expect(store.getSnapshot().ids).toEqual([14]);
  });
  it('handles invalid stored data without inventing favorites', () => {
    expect(parseFavoriteIds('broken')).toEqual([]);
    expect(parseFavoriteIds('[12,12,"14",null,-1]')).toEqual([12]);
  });
});