// Test unitaire exemple pour les calculs de mesures
import { ajusterMesuresPatron } from '../utils/calculsMesures';

test('ajusterMesuresPatron retourne les mesures inchangées par défaut', () => {
  const mesures = { tourPoitrine: 90 };
  const patron = { id: 'robe-simple' };
  expect(ajusterMesuresPatron(mesures, patron)).toEqual(mesures);
});
