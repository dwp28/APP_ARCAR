import type { ParkingState } from '@/features/parking/model';

export type FavoriteData = { destinations: string[]; notes: Record<string, string>; names: Record<string, string> };
export const destinationPlaces = [
  { id: 'casa', name: 'Casa', address: 'Calle Mayor, 10 · Madrid', latitude: 40.4163, longitude: -3.7078 },
  { id: 'trabajo', name: 'Trabajo', address: 'Calle Gran Vía, 32 · Madrid', latitude: 40.4201, longitude: -3.7036 },
  { id: 'universidad', name: 'Universidad', address: 'Av. Arapiles · Madrid', latitude: 40.4304, longitude: -3.7080 },
];
export const emptyFavoriteData = (): FavoriteData => ({ destinations: ['casa', 'trabajo'], notes: {}, names: {} });
export function getFavoritePlace(state: ParkingState, id: string) {
  const place = destinationPlaces.find(p => p.id === id) ?? state.spaces.find(p => p.id === id);
  if (!place) return null;
  return { ...place, name: state.favoriteData.names[id] || place.name, note: state.favoriteData.notes[id] ?? '' };
}
export function favoriteIsSaved(state: ParkingState, id: string) {
  return state.favorites.includes(id) || state.favoriteData.destinations.includes(id);
}
export function favoriteShareText(place: { name: string; address: string; latitude: number; longitude: number; note: string }, includeNote: boolean) {
  const url = 'https://maps.apple.com/?ll=' + place.latitude + ',' + place.longitude + '&q=' + encodeURIComponent(place.address);
  return [place.name, place.address, url, includeNote && place.note ? 'Nota: ' + place.note : ''].filter(Boolean).join('\n');
}
