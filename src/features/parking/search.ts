export type SearchDestination = { id: string; title: string; address: string; aliases?: string[] };
export const normalizeSearch = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const ignored = new Set(['de', 'del', 'la', 'el', 'las', 'los', 'en', 'a', 'y']);
const words = (value: string) => normalizeSearch(value).split(' ').filter(word => word && !ignored.has(word));
function near(a: string, b: string) {
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) {
    const mismatches = [...a].map((c, i) => c === b[i] ? -1 : i).filter(i => i >= 0);
    return mismatches.length === 1 || (mismatches.length === 2 && mismatches[1] === mismatches[0] + 1 && a[mismatches[0]] === b[mismatches[1]] && a[mismatches[1]] === b[mismatches[0]]);
  }
  const shorter = a.length < b.length ? a : b, longer = a.length < b.length ? b : a;
  for (let i = 0; i < longer.length; i++) if (longer.slice(0, i) + longer.slice(i + 1) === shorter) return true;
  return false;
}
export function destinationScore(query: string, destination: SearchDestination) {
  const normalized = normalizeSearch(query);
  if (!normalized) return 1;
  const candidates = [destination.title, destination.address, ...(destination.aliases ?? [])].map(normalizeSearch);
  if (candidates.some(text => text === normalized)) return 100;
  if (candidates.some(text => text.replaceAll(' ', '').startsWith(normalized.replaceAll(' ', '')))) return 80;
  const tokens = words(query);
  if (!tokens.length) return 0;
  const target = candidates.flatMap(words);
  if (tokens.every(word => target.some(candidate => candidate === word || (word.length >= 2 && candidate.startsWith(word))))) return 60;
  if (tokens.every(word => target.some(candidate => candidate === word || (word.length >= 2 && candidate.startsWith(word)) || near(word, candidate)))) return 35;
  return 0;
}
export const knownDestinations: SearchDestination[] = [
  { id: 'trabajo', title: 'Calle Gran Vía, 32', address: 'Madrid · a 1,2 km', aliases: ['trabajo', 'granvia', 'gran via 32', 'oficina'] },
  { id: 'gran-via-14', title: 'Gran Vía, 14', address: 'Madrid · a 1,5 km' },
  { id: 'callao', title: 'Plaza del Callao', address: 'Madrid · a 1,3 km', aliases: ['callao'] },
  { id: 'universidad', title: 'Universidad', address: 'Av. Arapiles · Madrid', aliases: ['uni', 'facultad', 'arapiles'] },
  { id: 'casa', title: 'Casa', address: 'Calle Mayor, 10 · Madrid', aliases: ['hogar', 'mayor'] },
  { id: 'parkings', title: 'Parkings', address: 'Aparcamientos cerca de tu destino', aliases: ['aparcamiento', 'aparcamientos', 'garaje', 'garajes'] },
];
export function searchDestinations(query: string, destinations: SearchDestination[] = knownDestinations, limit = 4) {
  return destinations.map((destination, order) => ({ destination, score: destinationScore(query, destination), order }))
    .filter(result => result.score > 0).sort((a, b) => b.score - a.score || a.order - b.order).slice(0, limit).map(result => result.destination);
}
