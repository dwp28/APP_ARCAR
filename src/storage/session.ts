import { emptyFavoriteData, FavoriteData, destinationPlaces } from '@/features/favorites/model';
const VERSION = 1;
export const STORAGE_KEY = 'apparcar:preferences:v1';
export function encodePreferences(favorites: string[], favoriteData?: FavoriteData): string {
  return JSON.stringify({ version: VERSION, favorites, ...(favoriteData ? { favoriteData } : {}) });
}
export function decodeFavoriteData(value: string | null): FavoriteData {
  try {
    const data = JSON.parse(value ?? 'null');
    if (data?.version !== VERSION || !data.favoriteData) return emptyFavoriteData();
    const validRecord = (record: unknown, max: number) => record && typeof record === 'object' && !Array.isArray(record)
      ? Object.fromEntries(Object.entries(record).filter(([key, value]) => typeof value === 'string' && /^[a-z0-9-]+$/.test(key)).map(([key, value]) => [key, (value as string).slice(0, max)])) : {};
    return { destinations: Array.isArray(data.favoriteData.destinations) ? [...new Set<string>(data.favoriteData.destinations.filter((id: unknown) => typeof id === 'string' && destinationPlaces.some(p => p.id === id)))] : ['casa', 'trabajo'], notes: validRecord(data.favoriteData.notes, 1000), names: validRecord(data.favoriteData.names, 36) };
  } catch { return emptyFavoriteData(); }
}
export function decodePreferences(value: string | null): string[] {
  try {
    const data = JSON.parse(value ?? 'null');
    return data?.version === VERSION && Array.isArray(data.favorites) && data.favorites.every((id: unknown) => typeof id === 'string') ? [...new Set<string>(data.favorites)] : [];
  } catch { return []; }
}
