import { describe, expect, test } from '@jest/globals';
import { chargingAvailability, getResults, initialState, parkingReducer, type Parking } from '../model';

function chargingStation(state = initialState, id = 'recarga-gran-via'): Extract<Parking, { kind: 'charging' }> {
  const place = state.spaces.find(space => space.id === id);
  if (place?.kind !== 'charging') throw new Error(`Estación de recarga ausente: ${id}`);
  return place;
}

describe('recorridos del catálogo de demostración', () => {
  test('consulta y filtra las mismas plazas para mapa y lista', () => {
    expect(getResults(initialState)).toHaveLength(14);
    const filtered = parkingReducer(initialState, { type: 'filters', filters: { kind: 'parking', availableOnly: true } });
    expect(getResults(filtered).map(p => p.id)).toEqual(['parking-callao', 'parking-carmen', 'parking-luna', 'parking-tudescos']);
    expect(getResults(parkingReducer(initialState, { type: 'search', destination: 'Gran Vía' }))).toHaveLength(14);
    expect(getResults(parkingReducer(initialState, { type: 'search', destination: 'Barcelona' }))).toHaveLength(0);
  });
  test('cambiar los filtros vuelve a consultar tras simular una búsqueda vacía', () => {
    const empty = parkingReducer(initialState, { type: 'scenario', scenario: 'empty' });
    expect(getResults(empty)).toEqual([]);
    const recovered = parkingReducer(empty, { type: 'filters', filters: { kind: 'parking', availableOnly: true } });
    expect(recovered.destination).toBe(empty.destination);
    expect(getResults(recovered)).toHaveLength(4);
    expect(getResults(recovered).every(space => space.kind === 'parking')).toBe(true);
  });
  test('reintentar conserva el destino', () => {
    const search = parkingReducer(initialState, { type: 'search', destination: 'Callao, Madrid' });
    const error = parkingReducer(search, { type: 'scenario', scenario: 'error' });
    expect(getResults(error)).toEqual([]);
    const recovered = parkingReducer(error, { type: 'scenario', scenario: 'normal' });
    expect(recovered.destination).toBe('Callao, Madrid');
    expect(getResults(recovered)).toHaveLength(14);
  });
  test('una plaza ocupada no se puede confirmar y permite seleccionar otra', () => {
    let state = parkingReducer(initialState, { type: 'select', id: 'gran-via-32' });
    state = parkingReducer(state, { type: 'occupy', id: 'gran-via-32' });
    expect(parkingReducer(state, { type: 'confirm', id: 'gran-via-32' }).completedId).toBeNull();
    state = parkingReducer(state, { type: 'select', id: 'fuencarral-12' });
    state = parkingReducer(state, { type: 'confirm', id: 'fuencarral-12' });
    expect(state.completedId).toBe('fuencarral-12');
    expect(state.destination).toBe(initialState.destination);
    expect(getResults(state).some(p => p.id === 'fuencarral-12')).toBe(false);
  });
  test('no permite confirmar una plaza distinta de la seleccionada', () => {
    const state = parkingReducer(initialState, { type: 'select', id: 'gran-via-32' });
    expect(parkingReducer(state, { type: 'confirm', id: 'parking-callao' }).completedId).toBeNull();
  });
  test('restablecer elimina cambios y favoritos de la sesión', () => {
    let state = parkingReducer(initialState, { type: 'favorite', id: 'gran-via-32' });
    state = parkingReducer(state, { type: 'occupy', id: 'gran-via-32' });
    state = parkingReducer(state, { type: 'reset' });
    expect(state.favorites).toEqual([]);
    expect(getResults(state)).toHaveLength(14);
    expect(initialState.spaces.find(p => p.id === 'gran-via-32')?.availability).toBe('available');
  });
  test('combina accesibilidad, distancia y precio sin cambiar el catálogo', () => {
    const state = parkingReducer(initialState, { type: 'filters', filters: { kind: 'all', availableOnly: true, maxMinutes: 5, accessibleOnly: true, maxPrice: 2.5 } });
    expect(getResults(state).map(p => p.id)).toEqual(['parking-callao']);
    expect(getResults(parkingReducer(state, { type: 'filters', filters: { ...state.filters, maxPrice: 2 } }))).toEqual([]);
    expect(getResults(initialState)).toHaveLength(14);
  });
  test('ordena por precio o proximidad', () => {
    const cheap = getResults(parkingReducer(initialState, { type: 'filters', filters: { kind: 'parking', availableOnly: true, preference: 'cheap' } }));
    expect(cheap.map(p => p.id)).toEqual(['parking-callao', 'parking-luna', 'parking-carmen', 'parking-tudescos']);
    const near = getResults(parkingReducer(initialState, { type: 'filters', filters: { kind: 'all', availableOnly: true, preference: 'near' } }));
    expect(near[0].id).toBe('gran-via-32');
    expect(near.at(-1)?.id).toBe('parking-tudescos');
  });
  test('cuenta una plaza por coche aunque tenga varios conectores', () => {
    expect(chargingAvailability(chargingStation())).toEqual({ freeSpaces: 2, freeConnectors: 4 });
    expect(chargingAvailability(chargingStation(initialState, 'recarga-callao'))).toEqual({ freeSpaces: 1, freeConnectors: 1 });
    expect(chargingAvailability({ ...chargingStation(), chargingBays: [{ occupied: false, workingConnectors: 0 }] }))
      .toEqual({ freeSpaces: 0, freeConnectors: 0 });
  });
  test('confirmar la llegada consume una plaza y sus conectores una sola vez', () => {
    const id = 'recarga-gran-via';
    const selected = parkingReducer(initialState, { type: 'select', id });
    const completed = parkingReducer(selected, { type: 'confirm', id });
    expect(completed.completedId).toBe(id);
    expect(chargingAvailability(chargingStation(completed))).toEqual({ freeSpaces: 1, freeConnectors: 2 });
    expect(getResults(completed).some(space => space.id === id)).toBe(true);
    expect(parkingReducer(completed, { type: 'confirm', id })).toBe(completed);

    const selectedAgain = parkingReducer(completed, { type: 'select', id });
    const full = parkingReducer(selectedAgain, { type: 'confirm', id });
    expect(chargingAvailability(chargingStation(full))).toEqual({ freeSpaces: 0, freeConnectors: 0 });
    expect(getResults(full).some(space => space.id === id)).toBe(false);
    expect(getResults({ ...full, filters: { kind: 'charging', availableOnly: false } }).map(space => space.id))
      .toContain(id);
    expect(chargingAvailability(chargingStation())).toEqual({ freeSpaces: 2, freeConnectors: 4 });
  });
  test('busca y filtra estaciones de recarga y permite simular una estación llena', () => {
    const search = parkingReducer(initialState, { type: 'search', destination: 'puntos de recarga' });
    expect(getResults(search).map(space => space.id)).toEqual(['recarga-gran-via', 'recarga-callao']);
    const filtered = parkingReducer(initialState, { type: 'filters', filters: { kind: 'charging', availableOnly: true, maxMinutes: 5, maxPrice: 3 } });
    expect(getResults(filtered).map(space => space.id)).toEqual(['recarga-gran-via', 'recarga-callao']);
    const full = parkingReducer(filtered, { type: 'occupy', id: 'recarga-gran-via' });
    expect(getResults(full).map(space => space.id)).toEqual(['recarga-callao']);
    expect(chargingAvailability(chargingStation(full))).toEqual({ freeSpaces: 0, freeConnectors: 0 });
  });
});
