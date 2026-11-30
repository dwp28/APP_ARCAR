import { describe, expect, test } from '@jest/globals';
import { getResults, initialState, parkingReducer, suggestionsFor } from '../model';
import { destinationScore } from '../search';

describe('búsqueda de palabras conocidas', () => {
  test.each(['GRAN VÍA', 'granvia', 'gra vi', 'garn via', 'callo', 'silva', 'MONTERA'])('reconoce variantes y errores cortos: %s', destination => {
    const state = parkingReducer(initialState, { type: 'search', destination });
    expect(getResults(state).length).toBeGreaterThan(0);
    expect(suggestionsFor(state, destination).length).toBeGreaterThan(0);
  });
  test('distingue lugares desconocidos, consultas vacías y categorías', () => {
    expect(getResults({ ...initialState, destination: 'Barcelona' })).toEqual([]);
    expect(getResults({ ...initialState, destination: '' })).toEqual([]);
    expect(suggestionsFor(initialState, 'plutón')).toEqual([]);
    expect(getResults({ ...initialState, destination: 'parkings' }).every(p => p.kind === 'parking')).toBe(true);
    expect(getResults({ ...initialState, destination: 'calle' }).every(p => p.kind === 'street')).toBe(true);
  });
  test('prioriza coincidencias exactas y conserva números de las direcciones', () => {
    expect(suggestionsFor(initialState, 'gran via 32')[0].id).toBe('trabajo');
    expect(destinationScore('gran via 999', { id: 'a', title: 'Gran Vía, 32', address: 'Madrid' })).toBe(0);
  });
});
