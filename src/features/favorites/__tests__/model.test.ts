import { describe, expect, test } from '@jest/globals';
import { getFavoritePlace, favoriteShareText } from '../model';
import { initialState, parkingReducer } from '@/features/parking/model';
import { decodeFavoriteData, decodePreferences, encodePreferences } from '@/storage/session';

describe('favoritos y notas', () => {
  test('elimina solo el favorito elegido y repetir la confirmación no lo vuelve a guardar', () => {
    let state = parkingReducer(initialState, { type: 'favorite', id: 'gran-via-32' });
    state = parkingReducer(state, { type: 'remove-favorite', id: 'casa' });
    expect(state.favoriteData.destinations).toEqual(['trabajo']);
    expect(state.favorites).toContain('gran-via-32');
    state = parkingReducer(state, { type: 'remove-favorite', id: 'gran-via-32' });
    state = parkingReducer(state, { type: 'remove-favorite', id: 'gran-via-32' });
    expect(state.favorites).not.toContain('gran-via-32');
    expect(state.favoriteData.destinations).toEqual(['trabajo']);
    expect(state.spaces).toEqual(initialState.spaces);
  });
  test('guarda nombre y nota, recupera el formato anterior y respeta destinos eliminados', () => {
    let state = parkingReducer(initialState, { type: 'favorite-note', id: 'trabajo', note: 'Entrada por Montera' });
    state = parkingReducer(state, { type: 'favorite-name', id: 'trabajo', name: ' Oficina ' });
    state = parkingReducer(state, { type: 'favorite', id: 'casa' });
    const value = encodePreferences(state.favorites, state.favoriteData);
    const recovered = parkingReducer(initialState, { type: 'hydrate', favorites: decodePreferences(value), favoriteData: decodeFavoriteData(value) });
    expect(getFavoritePlace(recovered, 'trabajo')?.name).toBe('Oficina');
    expect(getFavoritePlace(recovered, 'trabajo')?.note).toBe('Entrada por Montera');
    expect(recovered.favoriteData.destinations).not.toContain('casa');
    expect(decodeFavoriteData(encodePreferences(['gran-via-32'])).destinations).toEqual(['casa', 'trabajo']);
  });
  test('la nota personal solo se incluye al seleccionarla al compartir', () => {
    const place = { name: 'Trabajo', address: 'Gran Vía, 32', latitude: 40.42, longitude: -3.7, note: 'Entrada privada' };
    expect(favoriteShareText(place, false)).not.toContain('Entrada privada');
    expect(favoriteShareText(place, true)).toContain('Entrada privada');
    expect(favoriteShareText(place, false)).toContain('https://maps.apple.com/');
  });
  test('tolera metadatos corruptos sin inventar favoritos ni ejecutar contenido', () => {
    const decoded = decodeFavoriteData(JSON.stringify({ version: 1, favoriteData: { destinations: ['casa', 'desconocido', 4], notes: { trabajo: 'a', casa: 42 }, names: [] } }));
    expect(decoded.destinations).toEqual(['casa']);
    expect(decoded.notes).toEqual({ trabajo: 'a' });
    expect(decoded.names).toEqual({});
    expect(decodeFavoriteData('{').destinations).toEqual(['casa', 'trabajo']);
  });
});
