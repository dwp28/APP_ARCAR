import { emptyFavoriteData, FavoriteData, destinationPlaces } from '@/features/favorites/model';
import { destinationScore, knownDestinations, normalizeSearch, SearchDestination, searchDestinations } from './search';
export type ParkingKind = 'street' | 'parking' | 'charging';
export type Availability = 'available' | 'occupied';
export type Scenario = 'normal' | 'empty' | 'error';
type ChargingBay = { occupied: boolean; workingConnectors: number };
type ParkingLocation = {
  id: string; name: string; address: string;
  latitude: number; longitude: number; price: string; restrictions: string;
  minutes: number; availability: Availability; accessible?: boolean;
};
export type Parking = ParkingLocation & (
  | { kind: 'street' | 'parking' }
  | { kind: 'charging'; chargingBays: readonly ChargingBay[] }
);
export type Filters = { kind: 'all' | ParkingKind; availableOnly: boolean; maxMinutes?: number; accessibleOnly?: boolean; maxPrice?: number; preference?: 'near' | 'fast' | 'cheap' };
export type ParkingState = {
  destination: string; selectedId: string | null; completedId: string | null;
  scenario: Scenario; filters: Filters; favorites: string[]; spaces: Parking[]; favoriteData: FavoriteData;
};
export const catalogue: Parking[] = [
  { id: 'gran-via-32', name: 'Plaza en calle', address: 'Gran Vía, 32', kind: 'street', latitude: 40.4201, longitude: -3.7036, price: '1,30 €/h', restrictions: 'Zona SER azul · máx. 4 h. Consulta la señalización.', minutes: 3, availability: 'available' },
  { id: 'parking-callao', name: 'Parking Gran Vía', address: 'Calle Gran Vía, 28', kind: 'parking', latitude: 40.4200, longitude: -3.7052, price: '2,50 €/h', restrictions: 'Abierto 24 h · vigilancia · acceso adaptado.', minutes: 5, availability: 'available', accessible: true },
  { id: 'alcala-15', name: 'Plaza en calle', address: 'C/ Alcalá, 15', kind: 'street', latitude: 40.4183, longitude: -3.7013, price: '1,60 €/h', restrictions: 'Zona verde de pago · 1,60 €/h. Consulta la señalización.', minutes: 5, availability: 'available' },
  { id: 'parking-carmen', name: 'Parking del Carmen', address: 'Plaza del Carmen', kind: 'parking', latitude: 40.4194, longitude: -3.7032, price: '2,95 €/h', restrictions: 'Abierto 24 h · vigilancia · acceso adaptado.', minutes: 6, availability: 'available', accessible: true },
  { id: 'fuencarral-12', name: 'Plaza en calle', address: 'Calle de la Montera, 12', kind: 'street', latitude: 40.4215, longitude: -3.7014, price: '1,30 €/h', restrictions: 'Zona SER azul · máx. 4 h. Consulta la señalización.', minutes: 4, availability: 'available' },
  { id: 'ballesta-10', name: 'Plaza en calle', address: 'Calle de la Ballesta, 10', kind: 'street', latitude: 40.4222, longitude: -3.7037, price: '1,30 €/h', restrictions: 'Zona SER azul · máx. 4 h.', minutes: 4, availability: 'available' },
  { id: 'desengano-8', name: 'Plaza en calle', address: 'Calle del Desengaño, 8', kind: 'street', latitude: 40.4219, longitude: -3.7046, price: '1,30 €/h', restrictions: 'Zona SER azul · máx. 4 h.', minutes: 5, availability: 'available' },
  { id: 'silva-12', name: 'Plaza en calle', address: 'Calle de Silva, 12', kind: 'street', latitude: 40.4221, longitude: -3.7072, price: '1,30 €/h', restrictions: 'Zona SER azul · máx. 4 h.', minutes: 5, availability: 'available' },
  { id: 'barco-16', name: 'Plaza en calle', address: 'Calle del Barco, 16', kind: 'street', latitude: 40.4227, longitude: -3.7028, price: '1,30 €/h', restrictions: 'Zona SER azul · máx. 4 h.', minutes: 5, availability: 'available' },
  { id: 'valverde-5', name: 'Plaza en calle', address: 'Calle de Valverde, 5', kind: 'street', latitude: 40.4215, longitude: -3.7024, price: '1,30 €/h', restrictions: 'Zona SER azul · máx. 4 h.', minutes: 4, availability: 'available' },
  { id: 'parking-luna', name: 'Parking de la Luna', address: 'Plaza de la Luna', kind: 'parking', latitude: 40.4222, longitude: -3.7051, price: '2,80 €/h', restrictions: 'Parking de demostración · abierto 24 h.', minutes: 7, availability: 'available', accessible: true },
  { id: 'parking-tudescos', name: 'Parking Tudescos', address: 'Calle de Tudescos', kind: 'parking', latitude: 40.4218, longitude: -3.7062, price: '3,00 €/h', restrictions: 'Parking de demostración · abierto 24 h.', minutes: 8, availability: 'available', accessible: true },
  { id: 'recarga-gran-via', name: 'Recarga Gran Vía', address: 'Gran Vía, 48', kind: 'charging', latitude: 40.4208, longitude: -3.7066, price: '2,40 €/h', restrictions: 'Estacionamiento reservado para vehículos en recarga. Estación y tarifa de demostración.', minutes: 4, availability: 'available', chargingBays: [{ occupied: false, workingConnectors: 2 }, { occupied: false, workingConnectors: 2 }] },
  { id: 'recarga-callao', name: 'Recarga Callao', address: 'Plaza del Callao', kind: 'charging', latitude: 40.4203, longitude: -3.7058, price: '2,80 €/h', restrictions: 'Estacionamiento reservado para vehículos en recarga. Estación y tarifa de demostración.', minutes: 5, availability: 'available', chargingBays: [{ occupied: false, workingConnectors: 1 }, { occupied: true, workingConnectors: 2 }] },
  { id: 'barco-8', name: 'Barco · Plaza 8', address: 'Calle del Barco, 8 · Madrid', kind: 'street', latitude: 40.4221, longitude: -3.7033, price: '2,10 €/h', restrictions: 'Zona regulada. Consulta la señalización.', minutes: 6, availability: 'occupied' },
];

const canCharge = (bay: ChargingBay) => !bay.occupied && bay.workingConnectors > 0;

export function chargingAvailability(place: Extract<Parking, { kind: 'charging' }>) {
  const usableBays = place.chargingBays.filter(canCharge);
  return {
    freeSpaces: usableBays.length,
    freeConnectors: usableBays.reduce((sum, bay) => sum + bay.workingConnectors, 0),
  };
}

export function chargingSummary(place: Extract<Parking, { kind: 'charging' }>) {
  const { freeSpaces, freeConnectors } = chargingAvailability(place);
  const bays = freeSpaces === 1 ? '1 plaza libre' : `${freeSpaces} plazas libres`;
  const connectors = freeConnectors === 1 ? '1 conector disponible' : `${freeConnectors} conectores disponibles`;
  return { bays, connectors };
}

function occupyParking(place: Parking, wholeLocation: boolean): Parking {
  if (place.kind !== 'charging') return { ...place, availability: 'occupied' };
  const nextBay = place.chargingBays.findIndex(canCharge);
  const chargingBays = place.chargingBays.map((bay, index) =>
    wholeLocation || index === nextBay ? { ...bay, occupied: true } : bay);
  return { ...place, chargingBays, availability: chargingBays.some(canCharge) ? 'available' : 'occupied' };
}

export const initialState: ParkingState = {
  destination: 'Calle Gran Vía, 32', selectedId: null, completedId: null, scenario: 'normal',
  filters: { kind: 'all', availableOnly: true }, favorites: [], spaces: catalogue.map(p => ({ ...p })), favoriteData: emptyFavoriteData(),
};
export type Action =
  | { type: 'search'; destination: string }
  | { type: 'scenario'; scenario: Scenario }
  | { type: 'filters'; filters: Filters }
  | { type: 'select'; id: string }
  | { type: 'occupy'; id: string }
  | { type: 'confirm'; id: string }
  | { type: 'favorite'; id: string }
  | { type: 'remove-favorite'; id: string }
  | { type: 'favorite-note'; id: string; note: string }
  | { type: 'favorite-name'; id: string; name: string }
  | { type: 'hydrate'; favorites: string[]; favoriteData?: FavoriteData }
  | { type: 'reset' };
export function parkingReducer(state: ParkingState, action: Action): ParkingState {
  switch (action.type) {
    case 'search': return { ...state, destination: action.destination.trim(), selectedId: null, scenario: 'normal' };
    case 'scenario': return { ...state, scenario: action.scenario };
    case 'filters': return { ...state, filters: action.filters, scenario: state.scenario === 'empty' ? 'normal' : state.scenario };
    case 'select': return state.spaces.some(p => p.id === action.id && p.availability === 'available') ? { ...state, selectedId: action.id, completedId: null } : state;
    case 'occupy': return { ...state, spaces: state.spaces.map(p => p.id === action.id ? occupyParking(p, true) : p) };
    case 'confirm': {
      const space = state.spaces.find(p => p.id === action.id);
      if (state.selectedId !== action.id || state.completedId === action.id || space?.availability !== 'available') return state;
      return { ...state, completedId: action.id, spaces: state.spaces.map(p => p.id === action.id ? occupyParking(p, false) : p) };
    }
    case 'remove-favorite':
      return {
        ...state,
        favorites: state.favorites.filter(id => id !== action.id),
        favoriteData: { ...state.favoriteData, destinations: state.favoriteData.destinations.filter(id => id !== action.id) },
      };
    case 'favorite': {
      if (destinationPlaces.some(p => p.id === action.id)) return { ...state, favoriteData: { ...state.favoriteData, destinations: state.favoriteData.destinations.includes(action.id) ? state.favoriteData.destinations.filter(id => id !== action.id) : [...state.favoriteData.destinations, action.id] } };
      return catalogue.some(p => p.id === action.id) ? { ...state, favorites: state.favorites.includes(action.id) ? state.favorites.filter(id => id !== action.id) : [...state.favorites, action.id] } : state;
    }
    case 'favorite-note': return { ...state, favoriteData: { ...state.favoriteData, notes: { ...state.favoriteData.notes, [action.id]: action.note.slice(0, 1000) } } };
    case 'favorite-name': return { ...state, favoriteData: { ...state.favoriteData, names: { ...state.favoriteData.names, [action.id]: action.name.trim().slice(0, 36) } } };
    case 'hydrate': return { ...state, favorites: action.favorites.filter(id => catalogue.some(p => p.id === id)), favoriteData: action.favoriteData ?? emptyFavoriteData() };
    case 'reset': return { ...initialState, filters: { ...initialState.filters }, spaces: catalogue.map(p => ({ ...p })), favoriteData: emptyFavoriteData() };
  }
}
export function suggestionsFor(state: ParkingState, query: string, limit = 4) {
  const destinations: SearchDestination[] = [...knownDestinations, ...state.spaces.map(p => ({ id: p.id, title: p.kind === 'street' ? p.address : p.name, address: p.kind === 'street' ? 'Madrid · ' + p.minutes + ' min' : p.address, aliases: [p.address, p.name] }))];
  const seen = new Set<string>();
  const unique = destinations.filter(destination => { const key = normalizeSearch(destination.title).replace(/^(calle|c) /, ''); if (seen.has(key)) return false; seen.add(key); return true; });
  return searchDestinations(query, unique, limit);
}
export function getResults(state: ParkingState): Parking[] {
  if (state.scenario !== 'normal') return [];
  const category = normalizeSearch(state.destination);
  const parkingCategory = /^(parking[s]?|aparcamiento[s]?|park|garaje[s]?)$/.test(category);
  const streetCategory = /^(calle[s]?|zona[s]? azul|zona[s]? verde)$/.test(category);
  const chargingCategory = /^(recargas?|carga electrica|cargador(?:es)?|puntos? de (?:re)?carga)$/.test(category);
  if (!parkingCategory && !streetCategory && !chargingCategory && !suggestionsFor(state, state.destination).length) return [];
  if (!category) return [];
  const price = (p: Parking) => parseFloat(p.price.replace(',', '.'));
  const results = state.spaces.filter(p => (state.filters.kind === 'all' || state.filters.kind === p.kind)
    && (!parkingCategory || p.kind === 'parking') && (!streetCategory || p.kind === 'street')
    && (!chargingCategory || p.kind === 'charging')
    && (!state.filters.availableOnly || p.availability === 'available')
    && (!state.filters.maxMinutes || p.minutes <= state.filters.maxMinutes)
    && (!state.filters.accessibleOnly || p.accessible)
    && (!state.filters.maxPrice || price(p) <= state.filters.maxPrice));
  if (state.filters.preference === 'cheap') results.sort((a, b) => price(a) - price(b));
  if (state.filters.preference === 'near' || state.filters.preference === 'fast') results.sort((a, b) => a.minutes - b.minutes);
  if (!state.filters.preference && !parkingCategory && !streetCategory && !chargingCategory && !knownDestinations.some(d => destinationScore(category, d) >= 60)) results.sort((a, b) => destinationScore(category, { id: b.id, title: b.address, address: b.name }) - destinationScore(category, { id: a.id, title: a.address, address: a.name }));
  return results;
}
