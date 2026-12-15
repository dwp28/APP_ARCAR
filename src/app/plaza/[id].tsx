import { router, useLocalSearchParams } from 'expo-router';
import { Button, Card, Copy, Heading, Notice, Screen, styles } from '@/components/ui';
import { useParking } from '@/features/parking/context';
import { chargingSummary } from '@/features/parking/model';

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>(); const { state, dispatch } = useParking();
  const space = state.spaces.find(p => p.id === id);
  if (!space) return <Screen><Heading>Plaza no encontrada</Heading><Button title="Volver al mapa" onPress={() => router.replace('/mapa')} /></Screen>;
  const available = space.availability === 'available'; const favorite = state.favorites.includes(id);
  const charging = space.kind === 'charging' ? chargingSummary(space) : null;
  return <Screen><Heading>{space.name}</Heading><Copy style={styles.muted}>{space.address}</Copy><Notice>Ficha de demostración · Disponibilidad y precio simulados</Notice>
    <Card><Copy style={styles.section}>{charging ? 'Plazas con recarga' : space.kind === 'street' ? 'Plaza en calle' : 'Parking'}</Copy><Copy>{charging ? charging.bays : available ? 'Libre' : 'Ocupada'} · {space.minutes} min</Copy>{charging && <Copy>{charging.connectors} · Un coche por plaza de recarga.</Copy>}<Copy>{space.price}</Copy><Copy style={styles.muted}>{space.restrictions}</Copy></Card>
    <Button title={favorite ? 'Quitar de favoritos' : 'Guardar en favoritos'} secondary onPress={() => dispatch({ type: 'favorite', id })} />
    <Button title="Iniciar recorrido" disabled={!available} onPress={() => { dispatch({ type: 'select', id }); router.push({ pathname: '/ruta/[id]', params: { id } }); }} />
    {!available && <Button title="Buscar otra plaza" onPress={() => router.replace('/mapa')} />}
  </Screen>;
}
