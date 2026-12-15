import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { chargingSummary, Parking } from '@/features/parking/model';
import { colors, font } from '@/theme/tokens';
import { Copy, styles } from './ui';

export function ParkingCard({ space }: { space: Parking }) {
  const charging = space.kind === 'charging' ? chargingSummary(space) : null;
  return <Pressable accessibilityRole="button" accessibilityLabel={`Ver ${space.name}`} onPress={() => router.push({ pathname: '/plaza/[id]', params: { id: space.id } })} style={styles.card}>
    <View style={styles.row}><Copy style={{ fontFamily: font.semibold, flex: 1 }}>{space.name}</Copy><Copy style={{ color: charging ? colors.charging : space.availability === 'available' ? colors.available : colors.danger, fontSize: 13 }}>{charging ? charging.bays : space.availability === 'available' ? 'Libre' : 'Ocupada'}</Copy></View>
    <Copy style={[styles.muted, { fontSize: 14 }]}>{space.address}</Copy>
    {charging && <Copy style={{ color: colors.charging, fontSize: 14 }}>{charging.connectors}</Copy>}
    <View style={styles.row}><Copy style={{ fontSize: 14 }}>{charging ? 'Recarga' : space.kind === 'street' ? 'En calle' : 'Parking'} · {space.price}</Copy><Copy style={{ fontSize: 14 }}>{space.minutes} min</Copy></View>
  </Pressable>;
}
